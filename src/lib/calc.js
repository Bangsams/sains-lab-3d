// Kalkulator bergaya Excel: tulis ekspresi (12,5*4^2, SUM(A1:A3), akar, sin …), hasil tersimpan sebagai A1, A2, …
// Ekspresi diurai sendiri (tanpa eval). Koma = desimal, titik koma = pemisah argumen, seperti Excel Indonesia.
const FN = {
  sqrt: Math.sqrt, akar: Math.sqrt, abs: Math.abs, exp: Math.exp, ln: Math.log, log2: Math.log2, log10: Math.log10,
  log: (x, b = 10) => (b === 10 ? Math.log10(x) : Math.log(x) / Math.log(b)), power: (a, b) => a ** b, pangkat: (a, b) => a ** b,
  mod: (a, b) => a - b * Math.floor(a / b), ceil: Math.ceil, floor: Math.floor, int: Math.floor,
  round: (x, d = 0) => Math.round((x + Number.EPSILON * Math.sign(x)) * 10 ** d) / 10 ** d,
  sum: (...a) => a.reduce((s, x) => s + x, 0), average: (...a) => a.reduce((s, x) => s + x, 0) / a.length, min: Math.min, max: Math.max,
};
FN.jumlah = FN.sum; FN.rata = FN.average;
const TRIG = { sin: Math.sin, cos: Math.cos, tan: Math.tan }, ATRIG = { asin: Math.asin, acos: Math.acos, atan: Math.atan };
const SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
const fail = (m) => { throw new Error(m); };

function num(s) {
  const [m, e] = s.split(/e/i);
  let v = m;
  if (v.includes(',')) { if (v.split(',').length > 2) fail('Pakai titik koma (;) untuk memisahkan angka, misalnya SUM(1;2)'); v = v.replace(/\./g, '').replace(',', '.'); }
  else if (v.split('.').length > 2) v = v.replace(/\./g, '');
  const r = Number(v + (e ? `e${e}` : ''));
  return Number.isFinite(r) ? r : fail(`Angka "${s}" tidak terbaca`);
}
function tokens(src) {
  const s = src.replace(/^\s*=/, '').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => `^${[...m].map((c) => SUP[c]).join('')}`)
    .replace(/(\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, '$1').replace(/[×·∙]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/\*\*/g, '^').replace(/([\d)])\s*[xX]\s*(?=[\d(.,])/g, '$1*');
  const out = [], re = /\s*(?:((?:\d[\d.,]*|[.,]\d+)(?:[eE][+-]?\d+)?)|([A-Za-z]+\d*|π)|([-+*/^%();:√]))/y;
  let at = 0;
  while (s.slice(at).trim()) {
    re.lastIndex = at;
    const m = re.exec(s);
    if (!m) fail(`Tanda "${s.slice(at).trim()[0]}" tidak dikenal`);
    if (m[1]) out.push({ n: num(m[1]) }); else if (m[2]) out.push(/^x$/i.test(m[2]) ? { o: '*' } : { id: m[2].toLowerCase() }); else out.push({ o: m[3] });
    at = re.lastIndex;
  }
  return out;
}
export function evaluate(src, { cells = [], deg = true } = {}) {
  const t = tokens(src);
  let i = 0;
  const is = (o) => t[i]?.o === o, eat = (o) => (is(o) ? (i++, true) : false);
  const cell = (id) => { const v = cells[Number(id.slice(1)) - 1]; return v === undefined ? fail(`${id.toUpperCase()} belum ada`) : v; };
  const expr = () => { let v = term(); for (;;) { if (eat('+')) v += term(); else if (eat('-')) v -= term(); else return v; } };
  const term = () => {
    let v = unary();
    for (;;) {
      if (eat('*')) v *= unary();
      else if (eat('/')) { const d = unary(); if (d === 0) fail('Tidak bisa dibagi nol'); v /= d; }
      else if (t[i] && (t[i].id || is('(') || is('√'))) v *= power(); // 2π, 3(4+5)
      else return v;
    }
  };
  const unary = () => (eat('-') ? -unary() : eat('+') ? unary() : power());
  const power = () => { const b = post(); return eat('^') ? b ** unary() : b; };
  const post = () => { let v = atom(); while (eat('%')) v /= 100; return v; };
  const args = () => {
    const a = [];
    if (eat(')')) return a;
    do {
      if (/^a\d+$/.test(t[i]?.id) && t[i + 1]?.o === ':' && /^a\d+$/.test(t[i + 2]?.id)) {
        const p = Number(t[i].id.slice(1)), q = Number(t[i + 2].id.slice(1)); i += 3;
        if (Math.abs(q - p) > 500) fail('Rentang terlalu besar');
        for (let k = Math.min(p, q); k <= Math.max(p, q); k++) a.push(cell(`a${k}`));
      } else a.push(expr());
    } while (eat(';'));
    if (!eat(')') && t[i]) fail('Kurung belum ditutup');
    return a;
  };
  const atom = () => {
    const k = t[i++];
    if (!k) fail('Rumus belum lengkap');
    if (k.n !== undefined) return k.n;
    if (k.o === '(') { const v = expr(); if (!eat(')') && t[i]) fail('Kurung belum ditutup'); return v; }
    if (k.o === '√') return Math.sqrt(post());
    if (k.id) {
      if (k.id === 'pi' || k.id === 'π') { if (is('(') && t[i + 1]?.o === ')') i += 2; return Math.PI; }
      if (k.id === 'e') return Math.E;
      if (/^a\d+$/.test(k.id)) return cell(k.id);
      const known = Object.hasOwn(FN, k.id) || Object.hasOwn(TRIG, k.id) || Object.hasOwn(ATRIG, k.id);
      if (!known) fail(`"${k.id}" tidak dikenal`);
      if (!eat('(')) fail(`Tulis ${k.id}( … )`);
      const a = args();
      if (!a.length) fail(`${k.id}( ) butuh angka`);
      if (Object.hasOwn(TRIG, k.id)) { const v = TRIG[k.id](deg ? (a[0] * Math.PI) / 180 : a[0]); return Math.abs(v) < 1e-15 ? 0 : v; }
      if (Object.hasOwn(ATRIG, k.id)) { const v = ATRIG[k.id](a[0]); return deg ? (v * 180) / Math.PI : v; }
      return FN[k.id](...a);
    }
    return fail('Rumus belum lengkap');
  };
  const v = expr();
  if (i < t.length) fail(t[i].n !== undefined ? 'Tanda operasi di antara dua angka belum ada' : `Tanda "${t[i].o || t[i].id}" tidak pada tempatnya`);
  return Number.isFinite(v) ? v : fail('Hasilnya bukan bilangan nyata');
}
// Angka untuk dibaca (spasi pemisah ribuan) dan untuk diisikan ke kolom jawaban (tanpa pemisah).
const plain = (v) => { const r = Number(v.toPrecision(12)); return r !== 0 && (Math.abs(r) >= 1e15 || Math.abs(r) < 1e-6) ? String(Number(r.toPrecision(7)).toExponential()) : String(r); };
export const toInput = (v) => plain(v).replace('.', ',');
export const show = (v) => { const [a, ...b] = toInput(v).split(','); return [/e/.test(a) ? a : a.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'), ...b].join(','); };

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// Baris hitungan bertahan selama halaman terbuka, jadi tidak hilang saat pindah soal.
const mem = { rows: [], deg: true, draft: '' };
const KEYS = [['(', '('], [')', ')'], ['x²', '^2'], ['xʸ', '^'], ['√', '√('], ['7'], ['8'], ['9'], ['÷'], ['⌫', 'del'], ['4'], ['5'], ['6'], ['×'], ['C', 'clr'], ['1'], ['2'], ['3'], ['−'], ['%'], ['0'], [','], ['×10ⁿ', 'E'], ['+'], ['=', 'eq']];
const MORE = [['π'], ['e'], ['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['ln', 'ln('], ['log', 'log('], ['SUM', 'SUM('], ['rata²', 'AVERAGE('], [';']];

export function mountCalc(el, { onUse } = {}) {
  const touch = matchMedia('(pointer: coarse)').matches;
  const key = ([label, v = label]) => `<button type="button" data-k="${esc(v)}" class="${/^[\d,]$/.test(v) ? 'k-num' : v === 'eq' ? 'k-eq' : 'k-op'}"${v === 'del' ? ' aria-label="Hapus satu"' : v === 'clr' ? ' aria-label="Kosongkan"' : ''}>${label}</button>`;
  el.innerHTML = `
    <div class="calc-rows" aria-label="Riwayat hitungan"></div>
    <div class="calc-line"><span class="calc-cell"></span><input class="calc-in" type="text" ${touch ? 'inputmode="none"' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ketik hitungan" placeholder="mis. 2*(3+4)^2"></div>
    <p class="calc-live" aria-live="polite"></p>
    <div class="calc-keys">${KEYS.map(key).join('')}</div>
    <details class="calc-more"><summary>Fungsi lain</summary><div class="calc-keys">${MORE.map(key).join('')}</div>
      <p class="note">Hasil sebelumnya bisa dipakai lagi, misalnya <code>A1*2</code> atau <code>SUM(A1:A3)</code>. Koma untuk desimal.</p></details>
    <div class="calc-foot"><button type="button" class="ghost sm" data-k="deg"></button><button type="button" class="ghost sm" data-k="wipe">Hapus riwayat</button>${onUse ? '<button type="button" class="primary sm" data-k="use">Pakai hasil ↓</button>' : ''}</div>`;
  const $ = (s) => el.querySelector(s), inp = $('.calc-in'), live = $('.calc-live'), rows = $('.calc-rows');
  const run = () => evaluate(inp.value, { cells: mem.rows.map((r) => r.v), deg: mem.deg });
  const refresh = () => {
    mem.draft = inp.value;
    $('.calc-cell').textContent = `A${mem.rows.length + 1}`;
    $('[data-k="deg"]').textContent = mem.deg ? 'Sudut: derajat' : 'Sudut: radian';
    live.className = 'calc-live';
    if (!inp.value.trim()) { live.textContent = mem.rows.length ? `Hasil terakhir: ${show(mem.rows.at(-1).v)}` : 'Hasil muncul di sini'; return; }
    try { live.textContent = `= ${show(run())}`; live.classList.add('ok'); } catch (e) { live.textContent = e.message; }
  };
  const draw = () => {
    rows.innerHTML = mem.rows.map((r, i) => `<button type="button" class="calc-row" data-ref="A${i + 1}" title="Pakai A${i + 1} dalam hitungan"><b>A${i + 1}</b><span>${esc(r.s)}</span><strong>${show(r.v)}</strong></button>`).join('');
    rows.scrollTop = rows.scrollHeight; refresh();
  };
  const put = (s) => {
    if (!inp.value && mem.rows.length && /^[×÷−+*/^%]/.test(s) && s !== '−') s = `A${mem.rows.length}${s}`;
    const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? a;
    inp.setRangeText(s, a, b, 'end'); inp.focus({ preventScroll: true }); inp.scrollLeft = inp.scrollWidth; refresh();
  };
  const commit = () => {
    if (!inp.value.trim()) return mem.rows.at(-1)?.v;
    try { const v = run(); mem.rows.push({ s: inp.value.trim(), v }); inp.value = ''; draw(); return v; } catch (e) { live.textContent = e.message; live.classList.add('err'); return undefined; }
  };
  el.addEventListener('click', (e) => {
    const r = e.target.closest('[data-ref]');
    if (r) return put(r.dataset.ref);
    const k = e.target.closest('[data-k]')?.dataset.k;
    if (!k) return undefined;
    if (k === 'eq') { commit(); inp.focus({ preventScroll: true }); }
    else if (k === 'clr') { inp.value = ''; refresh(); }
    else if (k === 'wipe') { mem.rows = []; inp.value = ''; draw(); }
    else if (k === 'deg') { mem.deg = !mem.deg; refresh(); }
    else if (k === 'use') { const v = commit(); if (v !== undefined) onUse(toInput(v)); }
    else if (k === 'del') {
      const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? a;
      if (a !== b) inp.setRangeText('', a, b, 'end'); else if (a > 0) inp.setRangeText('', a - 1, a, 'end');
      inp.focus({ preventScroll: true }); refresh();
    } else put(k);
    return undefined;
  });
  inp.addEventListener('input', refresh);
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); commit(); } else if (e.key === 'Escape') { inp.value = ''; refresh(); } });
  inp.value = mem.draft; draw();
}
