// Menu AI Journal: cari jurnal nyata (OpenAlex, cadangan DOAJ) → baca PDF → ringkasan Claude yang terhubung ke stabilo di PDF.
import { PdfView } from './lib/pdf-view.js';
import { KATEGORI, SYSTEM, pagesToText, cleanSummary } from './lib/journal-prompt.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const clean = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const web = (u) => (/^https?:\/\//i.test(u || '') ? u : null);
const PAGE = 50, BATCH = 12;
const YEAR = new Date().getFullYear();
// Penerbit yang menolak pengambilan PDF otomatis; jurnalnya tetap tampil, dibuka di situs penerbit.
const LOCKED = /(tandfonline|springer|sciencedirect|elsevier|wiley|sagepub|oup|science|acs|researchgate|emerald|ssrn|jstor|ncbi\.nlm\.nih|europepmc)\.(com|org|net|gov)$/i;
const isLocked = (u) => { try { return LOCKED.test(new URL(u).hostname); } catch { return true; } };

const st = { scope: 'nasional', q: '', years: 5, sort: 'baru', items: [], shown: BATCH, page: 0, total: 0, source: '', busy: false, error: '', open: null };
let reader = null;

// ---------- pencarian ----------
const SINTA = [1, 2, 3, 4, 5, 6].map((n) => `sinta-s${n}`).join('|');
const INTL = 'doaj|norway-1|norway-2|jufo-1|jufo-2|jufo-3';
function trust(src, scope) {
  const l = src?.listed_in || [];
  if (scope === 'nasional') { const n = Number(l.find((x) => /^sinta-s\d$/.test(x))?.slice(-1)); return n ? { score: 8 - n, label: `SINTA ${n}` } : { score: 0, label: 'Terindeks DOAJ' }; }
  if (l.some((x) => ['norway-2', 'jufo-2', 'jufo-3'].includes(x))) return { score: 3, label: 'Sangat bereputasi' };
  if (l.some((x) => ['norway-1', 'jufo-1'].includes(x))) return { score: 2, label: 'Bereputasi' };
  return { score: 1, label: 'Terindeks DOAJ' };
}
function unpack(inv) {
  if (!inv) return '';
  const w = [];
  for (const [k, ps] of Object.entries(inv)) for (const p of ps) w[p] = k;
  return clean(w.join(' '));
}
async function openAlex(page) {
  const words = st.q.replace(/[,|:!&"()]+/g, ' ').trim();
  const f = [`title_and_abstract.search:${words}`, 'has_pdf_url:true', 'is_retracted:false', 'type:article|review',
    st.scope === 'nasional' ? `primary_location.source.country_code:ID,primary_location.source.listed_in:${SINTA}` : `primary_location.source.country_code:!ID,primary_location.source.listed_in:${INTL}`];
  if (st.years) f.push(`from_publication_date:${YEAR - st.years + 1}-01-01`);
  f.push(`to_publication_date:${new Date().toISOString().slice(0, 10)}`);
  const p = new URLSearchParams({ filter: f.join(','), 'per-page': PAGE, page, select: 'id,doi,title,publication_year,publication_date,cited_by_count,authorships,primary_location,locations,abstract_inverted_index' });
  if (st.sort === 'tanggal') p.set('sort', 'publication_date:desc');
  if (st.sort === 'sitasi') p.set('sort', 'cited_by_count:desc');
  const r = await fetch(`https://api.openalex.org/works?${p}`, { referrerPolicy: 'no-referrer' });
  if (!r.ok) throw new Error(`OpenAlex ${r.status}`);
  const j = await r.json();
  const items = j.results.filter((w) => w.title && !w.primary_location?.source?.is_suspected_hijacked).map((w) => {
    const src = w.primary_location?.source, urls = [...new Set([w.primary_location?.pdf_url, ...(w.locations || []).map((l) => l.pdf_url)].filter(web))].sort((a, b) => isLocked(a) - isLocked(b));
    const land = web(w.primary_location?.landing_page_url) || web(w.doi);
    return {
      id: w.id, title: clean(w.title), year: w.publication_year, date: w.publication_date, cited: w.cited_by_count || 0, journal: clean(src?.display_name), publisher: clean(src?.host_organization_name),
      authors: (w.authorships || []).map((a) => clean(a.author?.display_name)).filter(Boolean), abstract: unpack(w.abstract_inverted_index), site: web(w.doi) || land,
      ready: urls.some((u) => !isLocked(u)), urls: [...urls, land].filter(Boolean).slice(0, 4), trust: trust(src, st.scope),
    };
  });
  return { items, total: j.meta.count, source: 'OpenAlex' };
}
async function doaj(page) {
  const words = st.q.replace(/[^\p{L}\p{N}\s-]+/gu, ' ').trim();
  const q = `(${words.split(/\s+/).map((w) => `"${w}"`).join(' AND ')}) AND ${st.scope === 'nasional' ? '' : 'NOT '}bibjson.journal.country:ID${st.years ? ` AND bibjson.year:[${YEAR - st.years + 1} TO ${YEAR}]` : ''}`;
  const r = await fetch(`https://doaj.org/api/search/articles/${encodeURIComponent(q)}?pageSize=${PAGE}&page=${page}`, { referrerPolicy: 'no-referrer' });
  if (!r.ok) throw new Error(`DOAJ ${r.status}`);
  const j = await r.json();
  return {
    total: j.total, source: 'DOAJ',
    items: j.results.map(({ id, bibjson: b }) => {
      const doi = b.identifier?.find((x) => x.type === 'doi')?.id, link = web(b.link?.find((x) => x.type === 'fulltext')?.url);
      return { id, title: clean(b.title), year: Number(b.year) || 0, date: `${b.year}-${String(b.month || 1).padStart(2, '0')}`, cited: null, journal: clean(b.journal?.title), publisher: clean(b.journal?.publisher), authors: (b.author || []).map((a) => clean(a.name)), abstract: clean(b.abstract), site: doi ? `https://doi.org/${doi}` : link, ready: !!link && !isLocked(link), urls: [link].filter(Boolean), trust: { score: 1, label: 'Terindeks DOAJ' } };
    }),
  };
}
const order = (a, b) => (st.sort === 'sitasi' ? (b.cited ?? 0) - (a.cited ?? 0) : st.sort === 'tanggal' ? b.date.localeCompare(a.date)
  : b.year - a.year || b.ready - a.ready || b.trust.score - a.trust.score || (b.cited ?? 0) - (a.cited ?? 0));

let ticket = 0;
async function search(more = false) {
  const my = ++ticket;
  st.busy = true; st.error = '';
  if (!more) Object.assign(st, { items: [], page: 0, total: 0, shown: BATCH, source: '' });
  drawList();
  try {
    const page = st.page + 1;
    let r;
    if (more && st.source === 'DOAJ') r = await doaj(page);
    else { try { r = await openAlex(page); } catch (e) { if (more) throw e; r = await doaj(page); } }
    if (my !== ticket) return;
    const have = new Set(st.items.map((x) => x.id));
    st.items.push(...r.items.filter((x) => !have.has(x.id)).sort(order));
    Object.assign(st, { page, total: r.total, source: r.source });
  } catch { if (my === ticket) st.error = 'Pencarian gagal. Periksa koneksi internet lalu coba lagi.'; }
  if (my !== ticket) return;
  st.busy = false; drawList();
}

// ---------- halaman pencarian ----------
let app = null;
const $ = (s, el = app) => el.querySelector(s);
const pdfNote = (x) => (!x.ready ? 'PDF hanya di situs jurnal' : x.checked ? 'PDF siap dibaca' : 'Memeriksa PDF…');
// Memastikan PDF tiap kartu yang tampil benar-benar bisa dibuka, maksimal 4 sekaligus.
let checking = 0;
function checkPdfs() {
  for (const x of st.items.slice(0, st.shown)) {
    if (checking >= 4) return;
    if (!x.ready || x.checked || x.wait) continue;
    x.wait = true; checking++;
    (async () => {
      let ok = false;
      for (const u of x.urls.filter((v) => !isLocked(v)).slice(0, 2)) {
        const r = await fetch(`/api/journal-pdf?check=1&u=${encodeURIComponent(u)}`).catch(() => null);
        if (r?.ok) { ok = true; x.urls = [u, ...x.urls.filter((v) => v !== u)]; break; }
      }
      x.ready = ok; x.checked = true;
    })().finally(() => {
      checking--; x.wait = false;
      const i = st.items.indexOf(x), el = i >= 0 && document.querySelector(`.jr-card[data-i="${i}"]`);
      if (el) { el.querySelector('.jr-pdf').textContent = pdfNote(x); if (!x.ready) el.querySelector('[data-read]')?.remove(); }
      if (document.querySelector('#jr-list')) checkPdfs();
    });
  }
}
function card(x, i) {
  const who = x.authors.slice(0, 3).join(', ') + (x.authors.length > 3 ? `, +${x.authors.length - 3} lainnya` : '');
  return `<article class="jr-card" data-i="${i}">
    <div class="jr-meta"><span class="jr-year">${x.year}</span><span class="jr-trust" data-s="${x.trust.score >= (st.scope === 'nasional' ? 5 : 2) ? 'hi' : 'ok'}">✓ ${esc(x.trust.label)}</span>${x.cited ? `<span>Dikutip ${x.cited}×</span>` : ''}<span class="jr-pdf">${pdfNote(x)}</span></div>
    <h3>${esc(x.title)}</h3>
    <p class="jr-src"><em>${esc(x.journal)}</em>${x.publisher ? ` · ${esc(x.publisher)}` : ''}<br>${esc(who)}</p>
    ${x.abstract ? `<details class="jr-abs"><summary>Abstrak</summary><p>${esc(x.abstract)}</p></details>` : ''}
    <div class="jr-act">${x.ready ? `<button type="button" class="primary sm" data-read="${i}">Baca PDF & ringkas AI</button>` : ''}${x.site ? `<a class="ghost sm btn" href="${esc(x.site)}" target="_blank" rel="noopener noreferrer">Situs jurnal ↗</a>` : ''}</div>
  </article>`;
}
function drawList() {
  const box = $('#jr-list');
  if (!box) return;
  const list = st.items.slice(0, st.shown), more = st.shown < st.items.length || (st.page * PAGE < st.total && st.items.length);
  box.setAttribute('aria-busy', st.busy);
  box.innerHTML = `
    ${st.items.length ? `<p class="note">${st.total.toLocaleString('id-ID')} jurnal ${st.scope} ditemukan untuk “${esc(st.q)}”. Sumber data: ${st.source}.</p>` : ''}
    <div class="jr-grid">${list.map(card).join('')}</div>
    ${st.busy ? '<p class="jr-wait"><span class="spin"></span> Mencari jurnal…</p>' : ''}
    ${st.error ? `<p class="banner" role="alert">${esc(st.error)}</p>` : ''}
    ${!st.busy && !st.error && st.q && !st.items.length ? `<p class="empty">Tidak ada jurnal ${st.scope} yang cocok. Coba kata kunci yang lebih pendek, rentang tahun lebih panjang${st.scope === 'nasional' ? ', atau istilah bahasa Indonesia' : ', atau istilah bahasa Inggris'}.</p>` : ''}
    ${!st.busy && more ? '<button type="button" class="ghost" id="jr-more">Tampilkan lebih banyak</button>' : ''}`;
  box.querySelectorAll('[data-read]').forEach((b) => { b.onclick = () => openItem(st.items[Number(b.dataset.read)]); });
  checkPdfs();
  const m = $('#jr-more');
  if (m) m.onclick = () => { if (st.shown < st.items.length) { st.shown += BATCH; drawList(); } else { st.shown += BATCH; search(true); } };
}
function openItem(item, file = null) {
  st.open = { item, file };
  try { file ? sessionStorage.removeItem('sainslab3d.jurnal') : sessionStorage.setItem('sainslab3d.jurnal', JSON.stringify(item)); } catch { /* abaikan */ }
  location.hash = '#jurnal-baca';
}
export function renderSearch(root) {
  app = root;
  document.title = 'AI Journal · Sams Lab';
  const seg = (k, t) => `<label class="seg"><input type="radio" name="scope" value="${k}"${st.scope === k ? ' checked' : ''}><span>${t}</span></label>`;
  const opt = (list, v) => list.map(([k, t]) => `<option value="${k}"${String(v) === String(k) ? ' selected' : ''}>${t}</option>`).join('');
  app.innerHTML = `
    <nav class="crumbs"><a href="#">← Beranda</a><span>AI Journal</span></nav>
    <header class="topic-head" style="--c: var(--accent)"><h1>AI Journal</h1><p>Cari jurnal ilmiah asli, baca PDF-nya di sini, lalu minta AI meringkas. Setiap poin ringkasan menunjuk kalimat aslinya di PDF.</p></header>
    <form class="jr-form" id="jr-form" role="search">
      <div class="segs" role="radiogroup" aria-label="Jenis jurnal">${seg('nasional', 'Nasional')}${seg('internasional', 'Internasional')}</div>
      <div class="jr-bar"><input type="search" id="jr-q" aria-label="Kata kunci jurnal" enterkeyhint="search" value="${esc(st.q)}" required maxlength="200"><button type="submit" class="primary">Cari</button></div>
      <div class="jr-opts">
        <label>Tahun <select id="jr-years">${opt([[3, '3 tahun terakhir'], [5, '5 tahun terakhir'], [10, '10 tahun terakhir'], [0, 'Semua tahun']], st.years)}</select></label>
        <label>Urutkan <select id="jr-sort">${opt([['baru', 'Terbaru & paling kredibel'], ['tanggal', 'Tanggal terbit terbaru'], ['sitasi', 'Paling banyak dikutip']], st.sort)}</select></label>
        <label class="ghost sm btn">Buka PDF sendiri<input type="file" id="jr-file" accept="application/pdf,.pdf" class="sr"></label>
      </div>
      <p class="note" id="jr-note"></p>
    </form>
    <section id="jr-list" aria-label="Hasil pencarian" aria-live="polite"></section>`;
  const note = () => {
    $('#jr-note').textContent = st.scope === 'nasional' ? 'Hanya jurnal terbitan Indonesia yang terakreditasi SINTA (1 tertinggi, 6 terendah).' : 'Hanya jurnal terbitan luar Indonesia yang terdaftar di DOAJ atau daftar jurnal bereputasi Norwegia dan Finlandia.';
    $('#jr-q').placeholder = st.scope === 'nasional' ? 'mis. penjadwalan produksi' : 'mis. lean manufacturing';
  };
  note(); drawList();
  const go = () => { st.q = $('#jr-q').value.trim(); if (st.q) search(); };
  $('#jr-form').onsubmit = (e) => { e.preventDefault(); $('#jr-q').blur(); go(); };
  app.querySelectorAll('[name="scope"]').forEach((r) => { r.onchange = () => { st.scope = r.value; note(); go(); }; });
  $('#jr-years').onchange = (e) => { st.years = Number(e.target.value); go(); };
  $('#jr-sort').onchange = (e) => { st.sort = e.target.value; go(); };
  $('#jr-file').onchange = (e) => { const f = e.target.files[0]; if (f) openItem({ title: f.name.replace(/\.pdf$/i, ''), urls: [], authors: [] }, f); };
  window.scrollTo(0, 0);
}

// ---------- halaman baca: PDF di kiri, ringkasan di kanan ----------
export function closeReader() { reader?.close(); reader = null; document.body.classList.remove('reader-on'); }

async function download(urls, onStep, signal) {
  let last = 'PDF tidak tersedia';
  for (const u of urls) {
    try {
      const r = await fetch(`/api/journal-pdf?u=${encodeURIComponent(u)}`, { signal });
      if (!r.ok) { last = (await r.json().catch(() => ({}))).error || `Kode ${r.status}`; if (r.status === 401) break; continue; }
      const total = Number(r.headers.get('content-length')) || 0, parts = [], rd = r.body.getReader();
      let n = 0;
      for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onStep(n, total); }
      return new Blob(parts, { type: 'application/pdf' });
    } catch (e) { if (signal.aborted) throw e; last = 'Koneksi terputus saat mengambil PDF'; }
  }
  throw new Error(last);
}

export function renderReader(root) {
  app = root;
  if (!st.open) { try { const it = JSON.parse(sessionStorage.getItem('sainslab3d.jurnal')); if (it?.title) st.open = { item: it, file: null }; } catch { /* abaikan */ } }
  if (!st.open) { location.replace('#jurnal'); return; }
  const { item, file } = st.open, ctl = new AbortController();
  document.title = `${item.title} · AI Journal`;
  document.body.classList.add('reader-on');
  app.innerHTML = `
    <div class="rd">
      <section class="rd-pdf" aria-label="PDF jurnal">
        <div class="rd-bar"><a class="ghost sm btn" href="#jurnal" aria-label="Kembali ke hasil pencarian">←</a>
          <span class="rd-page" id="rd-page"></span>
          <span class="rd-zoom"><button type="button" class="ghost sm" id="z-out" aria-label="Perkecil">−</button><button type="button" class="ghost sm" id="z-fit" title="Pas lebar">100%</button><button type="button" class="ghost sm" id="z-in" aria-label="Perbesar">+</button></span>
          <button type="button" class="primary sm" id="rd-dl" disabled>Unduh<span class="long"> PDF</span></button></div>
        <div class="rd-view" id="rd-view" tabindex="0"><div class="rd-msg" id="rd-msg"><span class="spin"></span><p>Mengambil PDF asli dari situs jurnal…</p></div></div>
      </section>
      <section class="rd-ai" id="rd-ai" aria-label="Ringkasan AI" tabindex="0">
        <h1>${esc(item.title)}</h1>
        <p class="jr-src">${item.journal ? `<em>${esc(item.journal)}</em> · ${item.year}<br>` : ''}${esc((item.authors || []).slice(0, 4).join(', '))}${item.site ? ` <a href="${esc(item.site)}" target="_blank" rel="noopener noreferrer">Halaman asli ↗</a>` : ''}</p>
        <div id="ai-box"></div>
        ${item.abstract ? `<details class="eq-details" id="rd-abs" open><summary>Abstrak asli</summary><p>${esc(item.abstract)}</p></details>` : ''}
      </section>
    </div>`;
  const pane = $('#rd-ai'), box = $('#ai-box'), view = $('#rd-view');
  let points = [], active = -1, status = null, urlObj = null, hold = 0;
  const pdf = new PdfView(view, {
    onPage: (n, all) => { const el = $('#rd-page'); if (el) el.textContent = `Hal. ${n}/${all}`; },
    onZoom: (s) => { const el = $('#z-fit'); if (el) el.textContent = `${Math.round(s * 100)}%`; },
    onMark: (k) => activate(k, true),
  });
  const alive = () => !ctl.signal.aborted;
  reader = { close() { ctl.abort(); pdf.destroy(); if (urlObj) URL.revokeObjectURL(urlObj); } };
  $('#z-in').onclick = () => pdf.zoom(pdf.scale * 1.25);
  $('#z-out').onclick = () => pdf.zoom(pdf.scale / 1.25);
  $('#z-fit').onclick = () => pdf.fit();
  view.onkeydown = (e) => { if (e.key === '+' || e.key === '=') pdf.zoom(pdf.scale * 1.25); else if (e.key === '-') pdf.zoom(pdf.scale / 1.25); };

  // Poin yang sedang dibaca → PDF di kiri ikut bergulir ke kalimat aslinya.
  function activate(k, fromPdf = false) {
    if (!points[k]) return;
    active = k;
    pane.querySelectorAll('.pt').forEach((el, i) => { el.classList.toggle('on', i === k); if (i === k) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current'); });
    pdf.focus(k, points[k].halaman);
    if (fromPdf) { hold = Date.now() + 900; const el = pane.querySelectorAll('.pt')[k]; pane.scrollTo({ top: el.offsetTop - pane.clientHeight * 0.3, behavior: 'smooth' }); }
  }
  pane.addEventListener('scroll', () => {
    if (!points.length || Date.now() < hold) return;
    // Garis baca bergerak dari atas ke bawah layar mengikuti posisi gulir, jadi poin pertama dan terakhir juga terjangkau.
    const t = pane.scrollTop / Math.max(1, pane.scrollHeight - pane.clientHeight), y = pane.scrollTop + pane.clientHeight * t;
    let best = 0, gap = Infinity;
    pane.querySelectorAll('.pt').forEach((el, i) => { const d = Math.max(el.offsetTop - y, y - el.offsetTop - el.offsetHeight, 0); if (d < gap) { gap = d; best = i; } });
    if (best !== active) activate(best);
  }, { passive: true });

  function showSummary(data) {
    points = data.poin; active = -1;
    const found = pdf.mark(points), miss = found.filter((x) => !x).length;
    const abs = $('#rd-abs'); if (abs) abs.open = false;
    box.innerHTML = `
      <div class="ai-core"><p class="ai-tag">✨ Inti jurnal</p><p>${esc(data.inti)}</p></div>
      <p class="note">Gulir atau ketuk poin: PDF berpindah ke kalimat yang distabilo. AI bisa keliru, jadi cocokkan dengan teks aslinya.${miss ? ` ${miss} kutipan tidak ditemukan di PDF dan diberi tanda.` : ''}</p>
      <ol class="pts">${points.map((p, i) => `<li class="pt" tabindex="0" data-cat="${KATEGORI.indexOf(p.kategori)}"><p class="pt-head"><span class="pt-no">${i + 1}</span><span class="pt-cat">${esc(p.kategori)}</span><span class="pt-ref ${found[i] ? 'ok' : 'no'}">${found[i] ? `${found[i].status === 'exact' ? '✓ Sesuai PDF' : '≈ Mirip di PDF'} · hal. ${found[i].page + 1}` : `⚠ Tidak ditemukan · cek hal. ${p.halaman}`}</span></p>
        <h2>${esc(p.judul)}</h2><p>${esc(p.penjelasan)}</p>${p.kutipan ? `<blockquote>${esc(p.kutipan)}</blockquote>` : ''}</li>`).join('')}</ol>`;
    box.querySelectorAll('.pt').forEach((el, i) => { el.onclick = () => { if (!String(getSelection())) { hold = Date.now() + 900; activate(i); } }; el.onkeydown = (e) => { if (e.key === 'Enter') activate(i); }; });
    pane.scrollTop = 0; hold = Date.now() + 200; activate(0);
  }

  async function texts() {
    const t = await pdf.readText((i, n) => { const el = $('#ai-step'); if (el) el.textContent = `Membaca teks halaman ${i} dari ${n}…`; });
    if (t.join('').trim().length < 400) throw new Error('PDF ini tidak berisi teks yang bisa dibaca (kemungkinan hasil scan), jadi tidak bisa diringkas dan distabilo.');
    return t;
  }
  const wait = (m) => { box.innerHTML = `<div class="ai-wait" role="status"><span class="spin"></span><p id="ai-step">${esc(m)}</p></div>`; };

  async function summarize() {
    const t0 = Date.now();
    wait('Membaca teks PDF…');
    let clock = 0;
    try {
      const pages = await texts();
      if (!alive()) return;
      let phase = 'Claude sedang membaca jurnal';
      const tick = () => { const el = $('#ai-step'); if (el) el.textContent = `${phase}… ${Math.round((Date.now() - t0) / 1000)} detik`; };
      clock = setInterval(tick, 1000); tick();
      const r = await fetch('/api/journal-summary', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pages }), signal: ctl.signal });
      if (!r.ok) { const e = await r.json().catch(() => ({})); throw Object.assign(new Error(e.error || (r.status === 413 ? 'Dokumen ini terlalu panjang untuk diringkas' : `Kode ${r.status}`)), { code: e.code }); }
      const rd = r.body.pipeThrough(new TextDecoderStream()).getReader();
      let buf = '', data = null;
      for (;;) {
        const { done, value } = await rd.read();
        buf += value || '';
        const lines = buf.split('\n'); buf = lines.pop();
        for (const l of lines) { if (!l) continue; const m = JSON.parse(l); if (m.t === 'error') throw new Error(m.error); if (m.t === 'tick' && m.chars) phase = 'Claude sedang menulis ringkasan'; if (m.t === 'done') data = m.data; }
        if (done) break;
      }
      if (!data) throw new Error('Sambungan terputus sebelum ringkasan selesai. Coba lagi.');
      if (alive()) showSummary(data);
    } catch (e) { if (alive()) (e.code === 'no-key' ? manual() : start(e.message)); } finally { clearInterval(clock); }
  }

  // Tanpa kunci API: pakai akun claude.ai milik pengguna, lalu tempel jawabannya agar tetap terhubung ke stabilo.
  function manual() {
    box.innerHTML = `
      <div class="ai-core"><p class="ai-tag">✨ Ringkas dengan akun Claude kamu</p>
        <p>Ringkasan otomatis belum aktif karena server belum punya kunci API Claude. Sementara itu, pakai akun claude.ai kamu:</p>
        <ol class="ai-steps">
          <li><button type="button" class="primary sm" id="m-copy">Salin teks jurnal & perintah</button></li>
          <li><a class="ghost sm btn" href="https://claude.ai/new" target="_blank" rel="noopener noreferrer">Buka Claude ↗</a> lalu tempel dan kirim.</li>
          <li><label for="m-in">Salin seluruh jawaban Claude, tempel di sini:</label><textarea id="m-in" rows="4" spellcheck="false"></textarea><button type="button" class="primary sm" id="m-go">Tampilkan ringkasan</button></li>
        </ol><p class="note" id="m-msg" role="status"></p></div>`;
    const msg = (t) => { const el = $('#m-msg'); if (el) el.textContent = t; };
    $('#m-copy').onclick = async () => {
      try {
        msg('Membaca teks PDF…');
        const p = `${SYSTEM}\n\nJawab HANYA dengan satu blok JSON berbentuk {"inti": string, "poin": [{"kategori": salah satu dari ${KATEGORI.join(' | ')}, "judul": string, "penjelasan": string, "kutipan": string, "halaman": angka}]}.\n\n${pagesToText(await texts())}`;
        try { await navigator.clipboard.writeText(p); msg('Tersalin. Lanjut ke langkah 2.'); } catch { msg('Teks sudah siap. Ketuk tombol salin sekali lagi.'); }
      } catch (e) { msg(e.message); }
    };
    $('#m-go').onclick = async () => {
      const s = $('#m-in').value;
      try {
        await texts();
        const d = cleanSummary(JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)), pdf.pages.length);
        if (!d) throw new Error();
        showSummary(d);
      } catch { msg('Jawaban belum terbaca. Pastikan seluruh blok JSON dari Claude ikut tersalin.'); }
    };
  }

  function start(err = '') {
    box.innerHTML = `${err ? `<p class="banner" role="alert">${esc(err)}</p>` : ''}
      <button type="button" class="primary ai-go" id="ai-go">✨ Ringkas dengan AI</button>
      <p class="note">Claude membaca seluruh isi PDF lalu menulis poin pentingnya.${status?.ready ? ` Sisa hari ini: ${status.left} dari ${status.daily} ringkasan.` : ''}</p>`;
    $('#ai-go').onclick = () => (status && !status.ready ? manual() : summarize());
  }

  (async () => {
    try {
      const blob = file || await download(item.urls || [], (n, all) => { const p = $('#rd-msg p'); if (p) p.textContent = `Mengunduh PDF… ${(n / 1e6).toFixed(1).replace('.', ',')}${all ? ` dari ${(all / 1e6).toFixed(1).replace('.', ',')}` : ''} MB`; }, ctl.signal);
      if (!alive()) return;
      urlObj = URL.createObjectURL(blob);
      const dl = $('#rd-dl');
      dl.disabled = false;
      dl.onclick = () => { const a = document.createElement('a'); a.href = urlObj; a.download = `${item.title.replace(/[^\p{L}\p{N} _-]+/gu, '').trim().slice(0, 90) || 'jurnal'}.pdf`; a.click(); };
      await pdf.open(new Uint8Array(await blob.arrayBuffer()));
      if (!alive()) return;
      status = await fetch('/api/journal-summary', { signal: ctl.signal }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
      if (alive()) start();
    } catch (e) {
      if (!alive()) return;
      view.innerHTML = `<div class="rd-msg"><p><strong>PDF belum bisa ditampilkan.</strong><br>${esc(e.message)}.</p>
        ${item.site ? `<p>Buka situs jurnal, unduh PDF-nya, lalu buka di sini agar tetap bisa diringkas.</p><a class="primary sm btn" href="${esc(item.site)}" target="_blank" rel="noopener noreferrer">Situs jurnal ↗</a>` : ''}
        <label class="ghost sm btn">Buka PDF dari perangkat<input type="file" accept="application/pdf,.pdf" class="sr" id="rd-file"></label></div>`;
      $('#rd-file').onchange = (ev) => { const f = ev.target.files[0]; if (f) { closeReader(); st.open = { item, file: f }; renderReader(root); } };
    }
  })();
  window.scrollTo(0, 0);
}
