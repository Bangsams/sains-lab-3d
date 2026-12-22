import { Stage } from './lib/engine.js';
import { mountIde } from './lib/ide.js';
import { mountWiring } from './lib/wiring.js';
import { account, initAccount, isSolved, recordAnswer, logout, mountGoogleButton } from './lib/account.js';
import { mountCalc } from './lib/calc.js';
import { formulasFor } from './lib/formula-map.js';
import { TOPICS, SUBJECTS, TAGS, GROUPS, STEM } from './topics/index.js';
// Kunci penyimpanan progres soal: topik yang soalnya disusun ulang memakai progressKey baru.
const pk = (t) => t.progressKey || t.id;
// Nomor soal untuk progres: topik yang dipangkas menyimpan nomor aslinya di q.pi agar progres lama tetap cocok.
const pi = (t, i) => t.questions[i]?.pi ?? i;
const solved = (t, i) => isSolved(pk(t), pi(t, i));
const doneCount = (t) => t.questions.filter((q, i) => solved(t, i)).length;

const $ = (sel, el = document) => el.querySelector(sel);
const app = $('#app');
const fmt = (v, d = 0) => Number(v).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const IDE_KEY = 'sainslab3d.v1.ide';
const WIRE_KEY = 'sainslab3d.v1.wiring';

// ---------- penyimpanan kecil di peramban: bidang yang sedang dibuka di beranda ----------
const ui = (() => { try { return JSON.parse(localStorage.getItem('sainslab3d.ui')) || {}; } catch { return {}; } })();
const saveUi = () => { try { localStorage.setItem('sainslab3d.ui', JSON.stringify(ui)); } catch { /* abaikan */ } };
ui.open ||= {};

// ---------- satu kanvas 3D dipakai ulang ----------
const stageEl = document.createElement('div');
stageEl.className = 'stage-canvas';
let stage = null;
const getStage = () => (stage ||= new Stage(stageEl));

const filter = { tag: 'all', q: '' };
let current = null;
let params = {};

// Menu AI Journal dimuat hanya saat dibuka, supaya beranda tetap ringan.
let closeReader = null;
function openJournal(id) {
  current = null;
  if (stage) stage.paused = true;
  app.innerHTML = '<p class="empty">Membuka AI Journal…</p>';
  import('./journal.js').then((m) => {
    if (location.hash.slice(1) !== id) return;
    closeReader = m.closeReader;
    if (id === 'jurnal') m.renderSearch(app); else m.renderReader(app);
  }).catch(() => { app.innerHTML = '<p class="banner" role="alert">AI Journal gagal dimuat. Periksa koneksi lalu muat ulang halaman.</p>'; });
}

function route() {
  closeMenus();
  if (account.mode === 'login') return renderLogin();
  const id = location.hash.slice(1);
  closeReader?.();
  if (id === 'jurnal' || id === 'jurnal-baca') return openJournal(id);
  if (id === 'riwayat') return renderHistory();
  const topic = TOPICS.find((t) => t.id === id);
  if (topic) (topic.reading ? renderReading(topic) : renderTopic(topic)); else renderHome();
}
window.addEventListener('hashchange', route);

// ---------- kepala situs: menu belajar (dropdown) + akun ----------
function renderHeader() {
  const nav = $('#site-nav');
  const user = account.user;
  nav.innerHTML = `
    ${account.mode === 'login' ? '' : `
    <a class="menu-btn journal-link" href="#jurnal">AI Journal</a>
    <div class="menu">
      <button type="button" class="menu-btn" aria-expanded="false" aria-controls="learn-menu"><span>Menu<span class="long"> belajar</span></span> <span aria-hidden="true">▾</span></button>
      <div class="menu-pop learn-pop" id="learn-menu" hidden>
        ${GROUPS.map((g) => `
          <details class="menu-group">
            <summary>${esc(g.name)}</summary>
            ${g.subjects.map((k) => `
              <div class="menu-subj" data-subject="${k}">
                <span class="subj">${esc(SUBJECTS[k].name)}</span>
                ${TOPICS.filter((t) => t.subject === k).map((t) => `<a href="#${t.id}">${esc(t.title)}</a>`).join('')}
              </div>`).join('')}
          </details>`).join('')}
      </div>
    </div>`}
    ${user ? `
    <div class="menu">
      <button type="button" class="menu-btn user-btn" aria-expanded="false" aria-controls="user-menu">
        ${user.picture ? `<img src="${esc(user.picture)}" alt="" width="26" height="26" referrerpolicy="no-referrer">` : `<span class="avatar">${esc(user.name[0] || '?')}</span>`}
        <span class="user-name">${esc(user.name.split(' ')[0])}</span> <span aria-hidden="true">▾</span>
      </button>
      <div class="menu-pop user-pop" id="user-menu" hidden>
        <p class="user-mail">${esc(user.name)}<br><small>${esc(user.email)}</small></p>
        <a href="#riwayat">Riwayat soal</a>
        <button type="button" data-act="logout">Keluar</button>
      </div>
    </div>` : account.mode === 'guest' ? '<span class="guest-tag" title="' + esc(account.reason) + '">Mode tamu</span>' : ''}`;
  nav.querySelectorAll('button.menu-btn').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const pop = $('#' + b.getAttribute('aria-controls'));
    const open = pop.hidden;
    closeMenus();
    pop.hidden = !open; b.setAttribute('aria-expanded', open);
  }));
  nav.querySelectorAll('.menu-pop').forEach((p) => p.addEventListener('click', (e) => e.stopPropagation()));
  nav.querySelectorAll('.menu-pop a').forEach((a) => a.addEventListener('click', closeMenus));
  const lo = nav.querySelector('[data-act="logout"]');
  if (lo) lo.onclick = logout;
}
function closeMenus() {
  document.querySelectorAll('.menu-pop').forEach((p) => { p.hidden = true; });
  document.querySelectorAll('button.menu-btn').forEach((b) => b.setAttribute('aria-expanded', 'false'));
}
document.addEventListener('click', closeMenus);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenus(); });

// ---------- gerbang login ----------
function renderLogin() {
  if (stage) stage.paused = true;
  document.title = 'Masuk · Sams Lab';
  const total = TOPICS.reduce((n, t) => n + t.questions.length, 0);
  app.innerHTML = `
    <section class="login">
      <p class="eyebrow">Sains · Teknologi · Engineering · Matematika</p>
      <h1>Masuk untuk mulai belajar</h1>
      <p class="lede">Gunakan akun Google kamu. Setiap soal yang kamu kerjakan dan riwayat jawabannya tersimpan di akunmu, jadi bisa dilanjutkan dari perangkat mana saja.</p>
      <div class="login-btn" id="gbtn"></div>
      <p class="login-err" id="login-err" role="alert" hidden></p>
      <dl class="stats">
        <div><dt>Simulasi 3D</dt><dd>${TOPICS.filter((t) => !t.reading).length}</dd></div>
        <div><dt>Soal</dt><dd>${total}</dd></div>
        <div><dt>Bidang</dt><dd>${Object.keys(SUBJECTS).length}</dd></div>
      </dl>
      <p class="note">Kami hanya memakai nama, email, dan foto profil akun Google untuk menandai progresmu.</p>
    </section>`;
  const err = $('#login-err');
  mountGoogleButton($('#gbtn'), () => { renderHeader(); route(); }, (m) => { err.hidden = false; err.textContent = `Gagal masuk: ${m}`; });
}

// ---------- beranda: setiap bidang adalah dropdown yang bisa dibuka-tutup ----------
function renderHome() {
  current = null;
  if (stage) stage.paused = true;
  document.title = 'Sams Lab';
  const total = TOPICS.reduce((n, t) => n + t.questions.length, 0);
  const done = TOPICS.reduce((n, t) => n + doneCount(t), 0);
  const hello = account.user ? `Halo, ${esc(account.user.name.split(' ')[0])}. ` : '';
  app.innerHTML = `
    ${account.mode === 'guest' && account.reason ? `<p class="banner">${esc(account.reason)}</p>` : ''}
    <section class="hero">
      <div class="hero-text">
        <p class="eyebrow">Sains · Teknologi · Engineering · Matematika</p>
        <h1>Belajar STEM dari kapal feri, roket, jantung, chip, listrik, pasar, keamanan siber, sampai sejarah dunia.</h1>
        <p class="lede">${hello}Pilih bidang di bawah untuk membuka daftar topiknya. Setiap topik STEM punya simulasi 3D, studi kasus dari Indonesia, dan soal berlabel S, T, E, atau M. Bidang Sejarah Dunia Singkat berisi bacaan santai dengan soal pemahaman.</p>
      </div>
      <dl class="stats">
        <div><dt>Simulasi 3D</dt><dd>${TOPICS.filter((t) => !t.reading).length}</dd></div>
        <div><dt>Soal</dt><dd>${total}</dd></div>
        <div><dt>Soal kamu jawab benar</dt><dd>${done}</dd></div>
      </dl>
    </section>
    ${ui.seenNews === NEWS ? '' : `
    <section class="news" aria-label="Yang baru">
      <div><p class="news-title">✨ Yang baru: AI Journal, rumus acuan, dan kalkulator</p>
        <ul>
          <li><a href="#jurnal"><strong>AI Journal</strong></a>: cari jurnal nasional (SINTA) dan internasional, baca dan unduh PDF aslinya, lalu ringkas dengan AI. Poin ringkasan menyorot kalimat aslinya di PDF.</li>
          <li><strong>Rumus acuan</strong> tampil di samping setiap soal hitungan, beserta arti simbolnya.</li>
          <li><strong>Kalkulator</strong> ala Excel di soal yang sama. Hasilnya bisa langsung dipakai sebagai jawaban.</li>
        </ul></div>
      <button type="button" class="ghost sm" id="news-close">Mengerti</button>
    </section>`}
    <section class="filters" aria-label="Saring topik">
      <label class="field"><span>Cari topik</span><input type="search" id="f-q" placeholder="mis. chip, antrian, saham, piramida" value="${esc(filter.q)}"></label>
      <label class="field"><span>Konteks</span>
        <select id="f-tag"><option value="all">Semua konteks</option>${Object.entries(TAGS).map(([k, s]) => `<option value="${k}"${filter.tag === k ? ' selected' : ''}>${esc(s)}</option>`).join('')}</select></label>
      <span class="filter-actions">
        <button type="button" class="ghost" data-all="open">Buka semua</button>
        <button type="button" class="ghost" data-all="close">Tutup semua</button>
      </span>
    </section>
    <div id="groups"></div>`;
  const nc = $('#news-close');
  if (nc) nc.onclick = () => { ui.seenNews = NEWS; saveUi(); $('.news').remove(); };
  $('#f-q').addEventListener('input', (e) => { filter.q = e.target.value; drawGroups(); });
  $('#f-tag').addEventListener('change', (e) => { filter.tag = e.target.value; drawGroups(); });
  app.querySelectorAll('[data-all]').forEach((b) => b.addEventListener('click', () => {
    const open = b.dataset.all === 'open';
    Object.keys(SUBJECTS).forEach((k) => { ui.open[k] = open; });
    saveUi(); drawGroups();
  }));
  drawGroups();
  window.scrollTo(0, 0);
}

function drawGroups() {
  const q = filter.q.trim().toLowerCase();
  const searching = !!q || filter.tag !== 'all';
  const match = (t) => (filter.tag === 'all' || t.tags.includes(filter.tag))
    && (!q || `${t.title} ${t.summary} ${SUBJECTS[t.subject].name}`.toLowerCase().includes(q));
  let shown = 0;
  $('#groups').innerHTML = GROUPS.map((g) => {
    const blocks = g.subjects.map((k) => {
      const list = TOPICS.filter((t) => t.subject === k && match(t));
      if (!list.length) return '';
      shown += list.length;
      const all = TOPICS.filter((t) => t.subject === k);
      const n = all.reduce((s, t) => s + t.questions.length, 0), d = all.reduce((s, t) => s + doneCount(t), 0);
      const open = searching || ui.open[k];
      return `
        <details class="subject" data-subject="${k}"${open ? ' open' : ''}>
          <summary>
            <span class="subj-name"><span class="subj-ico" aria-hidden="true">${SUBJECTS[k].icon || ''}</span>${esc(SUBJECTS[k].name)}</span>
            <span class="subj-meta">${list.length} topik · ${d}/${n} soal benar</span>
            <span class="progress" aria-hidden="true"><span style="width:${n ? (d / n) * 100 : 0}%"></span></span>
          </summary>
          <div class="grid">${list.map(card).join('')}</div>
        </details>`;
    }).join('');
    return blocks ? `<section class="group"><h2 class="group-title">${esc(g.name)}</h2>${blocks}</section>` : '';
  }).join('') || '<p class="empty">Tidak ada topik yang cocok. Ubah kata kunci atau konteks.</p>';
  $('#groups').querySelectorAll('details.subject').forEach((d) => d.addEventListener('toggle', () => {
    if (searching) return;
    ui.open[d.dataset.subject] = d.open; saveUi();
  }));
}

function card(t, ix = 0) {
  const s = doneCount(t), n = t.questions.length;
  return `
    <a class="card${s >= n ? ' done' : ''}" href="#${t.id}" data-subject="${t.subject}" style="--i:${ix}">
      <span class="pills">${s >= n ? '<span class="pill done">Tuntas ✓</span>' : ''}${t.newSet && s < n ? '<span class="pill new">✨ 6 soal baru</span>' : t.fresh && s < n ? '<span class="pill new">Topik baru</span>' : ''}${t.beginner ? '<span class="pill">Ramah pemula</span>' : ''}</span>
      <h3>${esc(t.title)}</h3>
      <p>${esc(t.summary)}</p>
      <span class="tags">${t.tags.map((g) => `<span>${TAGS[g]}</span>`).join('')}${t.lab ? '<span class="lab-tag">Lab kode</span>' : ''}${t.wiring ? '<span class="lab-tag">Lab rangkaian</span>' : ''}${t.reading ? `<span class="read-tag">Bacaan ${t.minutes} menit</span>` : ''}</span>
      ${t.newSet ? `<span class="qtypes" title="Jenis soal di topik ini">${[...new Set(t.questions.map((q) => q.type))].filter((x) => NEWTYPES.includes(x)).map((x) => `<span>${QICON[x]} ${QTYPES[x]}</span>`).join('')}</span>` : ''}
      <span class="progress" aria-label="${s} dari ${n} soal benar"><span style="width:${(s / n) * 100}%"></span></span>
      <span class="progress-text">${s}/${n} soal benar</span>
    </a>`;
}

// ---------- riwayat soal per akun ----------
function renderHistory() {
  current = null;
  if (stage) stage.paused = true;
  document.title = 'Riwayat soal · Sams Lab';
  const hist = [...account.record.history].reverse();
  const byTopic = Object.fromEntries(TOPICS.map((t) => [pk(t), t]));
  const byOldId = Object.fromEntries(TOPICS.filter((t) => pk(t) !== t.id).map((t) => [t.id, t]));
  const tried = hist.length, right = hist.filter((h) => h.ok).length;
  const stemDone = Object.fromEntries(Object.keys(STEM).map((k) => [k, [0, 0]]));
  TOPICS.forEach((t) => t.questions.forEach((q, i) => { if (!q.stem) return; stemDone[q.stem][1]++; if (solved(t, i)) stemDone[q.stem][0]++; }));
  app.innerHTML = `
    <nav class="crumbs"><a href="#">← Beranda</a><span>Riwayat soal</span></nav>
    <header class="topic-head"><h1>Riwayat soal${account.user ? ` · ${esc(account.user.name)}` : ''}</h1>
      <p>${account.mode === 'account' ? 'Tersimpan di akun Google kamu.' : 'Mode tamu: riwayat hanya untuk sesi ini.'} ${tried} kali menjawab, ${right} benar${tried ? ` (${Math.round((right / tried) * 100)}%)` : ''}.</p></header>
    <dl class="stats stem-stats">${Object.entries(STEM).map(([k, s]) => `<div data-stem="${k}"><dt>${s.name}</dt><dd>${stemDone[k][0]}/${stemDone[k][1]}</dd></div>`).join('')}</dl>
    ${hist.length ? `
    <div class="table-wrap"><table class="hist">
      <thead><tr><th>Waktu</th><th>Topik</th><th>Soal</th><th>STEM</th><th>Jawaban</th><th>Hasil</th></tr></thead>
      <tbody>${hist.slice(0, 300).map((h) => {
        const t = byTopic[h.topic] || byOldId[h.topic], q = byTopic[h.topic]?.questions.find((x, k) => (x.pi ?? k) === h.q);
        return `<tr>
          <td>${new Date(h.at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</td>
          <td>${t ? `<a href="#${t.id}">${esc(t.title)}</a>` : esc(h.topic)}</td>
          <td>${h.q + 1}${q ? ` · ${esc(q.kind)}` : ''}</td>
          <td>${q?.stem ? `<span class="stem-badge" data-stem="${q.stem}">${q.stem}</span>` : q ? 'Bacaan' : ''}</td>
          <td class="ans">${esc(h.answer)}</td>
          <td class="${h.ok ? 'ok' : 'no'}">${h.ok ? 'Benar' : 'Salah'}</td></tr>`;
      }).join('')}</tbody></table></div>` : '<p class="empty">Belum ada soal yang dikerjakan. Buka salah satu topik lalu jawab soalnya.</p>'}`;
  window.scrollTo(0, 0);
}

// ---------- halaman topik ----------
function renderTopic(t) {
  current = t;
  document.title = `${t.title} · Sams Lab`;
  params = Object.fromEntries(t.params.map((p) => [p.key, p.value]));
  const idx = TOPICS.indexOf(t);
  const next = TOPICS[(idx + 1) % TOPICS.length];
  app.innerHTML = `
    <nav class="crumbs"><a href="#">← Semua topik</a><span>${SUBJECTS[t.subject].name}</span></nav>
    <header class="topic-head" data-subject="${t.subject}">
      <h1>${esc(t.title)}</h1>
      <p>${esc(t.summary)}</p>
    </header>
    <div class="topic">
      <div class="stage" id="stage-slot">
        <div class="stage-tools">
          <button type="button" id="pause">Jeda</button>
          <button type="button" id="recam">Atur ulang<span class="long"> kamera</span></button>
          <button type="button" id="goquiz" class="m-only">Soal ↓</button>
        </div>
        <p class="stage-hint">Seret untuk memutar · cubit atau gulir untuk zoom</p>
      </div>
      <div class="panel">
        <div class="tabs" role="tablist">
          <button role="tab" id="tab-sim" aria-selected="true" aria-controls="pane-sim">Simulasi</button>
          <button role="tab" id="tab-story" aria-selected="false" aria-controls="pane-story">Cerita &amp; konsep</button>
          <button role="tab" id="tab-quiz" aria-selected="false" aria-controls="pane-quiz">Soal (${t.questions.length})</button>
        </div>
        <section role="tabpanel" id="pane-sim" aria-labelledby="tab-sim">
          <div class="formula">${t.concept}</div>
          <details class="eq-details">
            <summary>Apa arti rumus ini?</summary>
            ${equationsHtml(t)}
          </details>
          <div class="outputs" id="outputs"></div>
          <details class="eq-details" open><summary>Atur parameter</summary>
            <form class="controls" id="controls" autocomplete="off"></form>
          </details>
          <button type="button" class="ghost" id="reset">Kembalikan nilai awal</button>
          ${t.lab ? '<button type="button" class="primary" data-go="ide">Buka Lab Kode ↓</button>' : ''}
          ${t.wiring ? '<button type="button" class="primary" data-go="wiring">Buka Lab Rangkaian ↓</button>' : ''}
        </section>
        <section role="tabpanel" id="pane-story" aria-labelledby="tab-story" hidden>
          <div class="story">${t.story}</div>
          <details class="eq-details"><summary>Rumus dan artinya</summary>${equationsHtml(t)}</details>
          <p class="note">${t.conceptNote}</p>
          <button type="button" class="primary" data-go="quiz">Kerjakan soal →</button>
          ${t.lab ? '<button type="button" class="ghost" data-go="ide">Coba kodenya di Lab Kode ↓</button>' : ''}
          ${t.wiring ? '<button type="button" class="ghost" data-go="wiring">Rakit di Lab Rangkaian ↓</button>' : ''}
        </section>
        <section role="tabpanel" id="pane-quiz" aria-labelledby="tab-quiz" hidden>
          <label class="field stem-filter"><span>Tampilkan soal</span>
            <select id="stem-filter"><option value="all">Semua (S·T·E·M)</option>${Object.entries(STEM).map(([k, s]) => `<option value="${k}">${k} · ${s.name}</option>`).join('')}</select></label>
          <div class="quiz" id="quiz"></div>
          <a class="next" href="#${next.id}">Topik berikutnya: ${esc(next.title)} →</a>
        </section>
      </div>
    </div>
    ${t.lab ? '<section class="ide" id="ide" aria-label="Lab kode"></section>' : ''}
    ${t.wiring ? '<section class="wiring" id="wiring" aria-label="Lab rangkaian"></section>' : ''}`;
  $('#stage-slot').prepend(stageEl);
  const st = getStage();
  st.paused = false;
  st.load(t, params);
  $('#pause').onclick = (e) => { st.paused = !st.paused; e.target.textContent = st.paused ? 'Putar' : 'Jeda'; };
  $('#recam').onclick = () => { st.load(t, params); };
  $('#reset').onclick = () => { setParams(Object.fromEntries(t.params.map((p) => [p.key, p.value]))); };
  const tabs = ['sim', 'story', 'quiz'];
  const show = (name) => tabs.forEach((n) => {
    $(`#tab-${n}`).setAttribute('aria-selected', n === name);
    $(`#pane-${n}`).hidden = n !== name;
  });
  tabs.forEach((n) => ($(`#tab-${n}`).onclick = () => show(n)));
  $('[data-go="quiz"]').onclick = () => show('quiz');
  $('#goquiz').onclick = () => { show('quiz'); $('.panel').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  if (t.lab) {
    mountIde($('#ide'), t.lab, `${IDE_KEY}.${t.id}`);
    app.querySelectorAll('[data-go="ide"]').forEach((b) => { b.onclick = () => $('#ide').scrollIntoView({ behavior: 'smooth' }); });
  }
  if (t.wiring) {
    mountWiring($('#wiring'), t.wiring, `${WIRE_KEY}.${t.id}`);
    app.querySelectorAll('[data-go="wiring"]').forEach((b) => { b.onclick = () => $('#wiring').scrollIntoView({ behavior: 'smooth' }); });
  }
  buildControls(t);
  buildQuiz(t);
  updateOutputs();
  window.scrollTo(0, 0);
}

// ---------- halaman bacaan (sejarah): teks santai + soal pemahaman dari teks ----------
function renderReading(t) {
  current = t;
  if (stage) stage.paused = true;
  document.title = `${t.title} · Sams Lab`;
  const list = TOPICS.filter((x) => x.subject === t.subject);
  const idx = list.indexOf(t);
  const prev = list[idx - 1], next = list[idx + 1];
  app.innerHTML = `
    <nav class="crumbs"><a href="#">← Semua topik</a><span>${SUBJECTS[t.subject].name} · bacaan ${idx + 1} dari ${list.length}</span></nav>
    <header class="topic-head" data-subject="${t.subject}">
      <p class="eyebrow">${esc(t.period)} · ±${t.minutes} menit membaca</p>
      <h1>${esc(t.title)}</h1>
      <p>${esc(t.summary)}</p>
    </header>
    <div class="reading-wrap" data-subject="${t.subject}">
      <article class="reading story">${t.article}</article>
      <section class="reading-quiz" aria-labelledby="rq-title">
        <h2 id="rq-title">Cek pemahaman</h2>
        <p class="note">Semua jawaban ada di bacaan di atas. Tidak ada hitungan.</p>
        <div class="quiz" id="quiz"></div>
      </section>
      <nav class="reading-nav">
        ${prev ? `<a href="#${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
        ${next ? `<a href="#${next.id}">${esc(next.title)} →</a>` : '<a href="#">Kembali ke beranda →</a>'}
      </nav>
    </div>`;
  buildQuiz(t);
  window.scrollTo(0, 0);
}

// Setiap rumus ditampilkan bersama penjelasan bahasa sehari-hari dan daftar simbolnya.
function equationsHtml(t) {
  return `<div class="eq-list">${(t.equations || []).map((e) => `
    <div class="eq">
      <div class="formula">${e.f}</div>
      <p class="eq-meaning"><strong>Artinya:</strong> ${e.meaning}</p>
      <dl class="symbols">${e.symbols.map(([sym, text, unit]) => `
        <div><dt>${sym}</dt><dd>${text} <span class="sym-unit">${unit}</span></dd></div>`).join('')}
      </dl>
    </div>`).join('')}</div>`;
}

// Kolom di samping kanan soal hitungan: rumus untuk soal itu dan kalkulator.
function helperHtml(ref) {
  if (!ref) return '';
  const syms = [...new Map(ref.eqs.flatMap((e) => e.symbols).map((x) => [x[0], x])).values()];
  return `<aside class="q-side" aria-label="Rumus acuan dan kalkulator">
    <div class="ref"><p class="ref-title">Rumus untuk soal ini</p>
      ${[...ref.direct, ...ref.eqs.map((e) => e.f)].map((x) => `<div class="formula">${x}</div>`).join('')}
      ${syms.length ? `<details><summary>Arti simbol</summary><dl class="symbols">${syms.map(([a, b, c]) => `<div><dt>${a}</dt><dd>${b} <span class="sym-unit">${c}</span></dd></div>`).join('')}</dl></details>` : ''}
      ${ref.rest.length ? `<details><summary>Rumus lain di topik ini</summary>${ref.rest.map((e) => `<div class="formula">${e.f}</div>`).join('')}</details>` : ''}
    </div>
    <details class="calc-box"><summary>Kalkulator</summary><div class="calc"></div></details>
  </aside>`;
}

function buildControls(t) {
  const form = $('#controls');
  form.innerHTML = t.params.map((p) => {
    const id = `p-${p.key}`;
    if (p.type === 'select') {
      return `<label class="ctl" for="${id}"><span class="ctl-label">${p.label}</span>
        <select id="${id}" data-key="${p.key}">${p.options.map((o) => `<option value="${o.value}">${esc(o.label)}</option>`).join('')}</select></label>`;
    }
    return `<label class="ctl" for="${id}"><span class="ctl-label">${p.label}</span>
      <output id="${id}-out"></output>
      <input type="range" id="${id}" data-key="${p.key}" min="${p.min}" max="${p.max}" step="${p.step}">
      <span class="range-ends"><span>${fmt(p.min, dec(p.step))}</span><span>${fmt(p.max, dec(p.step))} ${p.unit}</span></span></label>`;
  }).join('');
  form.addEventListener('input', (e) => {
    const key = e.target.dataset.key;
    if (!key) return;
    params = { ...params, [key]: Number(e.target.value) };
    syncControls(); updateOutputs(); stage.setParams(params);
  });
  form.addEventListener('submit', (e) => e.preventDefault());
  syncControls();
}

const dec = (step) => (String(step).split('.')[1] || '').length;

function syncControls() {
  current.params.forEach((p) => {
    const el = $(`#p-${p.key}`);
    if (!el) return;
    el.value = params[p.key];
    const out = $(`#p-${p.key}-out`);
    if (out) out.textContent = `${fmt(params[p.key], dec(p.step))} ${p.unit}`;
  });
}

function setParams(next) {
  params = { ...params, ...next };
  syncControls(); updateOutputs(); stage.setParams(params);
}

function updateOutputs() {
  const rows = current.compute(params);
  $('#outputs').innerHTML = rows.map((r) => `
    <div class="out${r.main ? ' main' : ''}">
      <span class="out-label">${r.label}</span>
      <span class="out-value">${r.text ? esc(r.value) : fmt(r.value, r.digits)}${r.unit ? ` <small>${r.unit}</small>` : ''}</span>
    </div>`).join('');
}

// ---------- soal: satu soal per layar, dengan enam format ----------
const QTYPES = { mcq: 'Pilihan ganda', num: 'Isian angka', tf: 'Benar / Salah', multi: 'Pilih semua yang benar', order: 'Urutkan', match: 'Pasangkan', fill: 'Isian kata', group: 'Kelompokkan', cloze: 'Lengkapi kalimat', sim: 'Tantangan simulasi' };
// Kata dibandingkan tanpa huruf besar/kecil, tanda baca, dan aksen.
const norm = (x) => String(x).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim();
// Kalimat rumpang ditulis dengan [[benar|pengecoh|…]]; pilihan pertama adalah jawabannya.
const clozeParts = (q) => q.text.split(/\[\[(.+?)\]\]/g);
const LETTER = 'ABCDEFGH';
// Naikkan setiap ada pembaruan konten agar kotak "Yang baru" muncul lagi.
const NEWS = 7;
const NEWTYPES = ['fill', 'group', 'cloze', 'sim', 'order', 'match', 'tf', 'multi'];
const QICON = { fill: '✍️', group: '🗂️', cloze: '🧩', sim: '🎯', order: '🔢', match: '🔗', tf: '✅', multi: '☑️' };
// Acakan tetap (bukan Math.random) agar urutan pilihan sama setiap kali soal dibuka.
function shuffled(n, seed) {
  const a = [...Array(n).keys()];
  let s = (seed * 9301 + 49297) % 233280 + 1;
  for (let i = n - 1; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  if (n > 1 && a.every((v, i) => v === i)) a.reverse();
  return a;
}
// Teks kunci jawaban untuk pembahasan.
function answerText(q) {
  if (q.type === 'num') return `${fmt(q.answer, q.answer % 1 ? 2 : 0)} ${q.unit || ''}`;
  if (q.type === 'fill') return q.answer[0];
  if (q.type === 'group') return q.items.map(([x, g]) => `${x} → ${q.groups[g]}`).join('; ');
  if (q.type === 'cloze') return clozeParts(q).map((x, k) => (k % 2 ? `[${x.split('|')[0]}]` : x)).join('');
  if (q.type === 'sim') return q.target.equals ? `${q.target.label} = ${q.target.equals}` : `${q.target.label} antara ${fmt(q.target.min, 2)} dan ${fmt(q.target.max, 2)}`;
  if (q.type === 'tf') return q.answer ? 'Benar' : 'Salah';
  if (q.type === 'multi') return q.answer.map((i) => `${LETTER[i]}. ${q.options[i]}`).join('; ');
  if (q.type === 'order') return q.items.join(' → ');
  if (q.type === 'match') return q.pairs.map(([l, r]) => `${l} → ${r}`).join('; ');
  return `${LETTER[q.answer]}. ${q.options[q.answer]}`;
}

function answerBody(q, i, t) {
  if (q.type === 'mcq' || q.type === 'tf' || q.type === 'multi') {
    const opts = q.type === 'tf' ? ['Benar', 'Salah'] : q.options, multi = q.type === 'multi';
    return `<fieldset class="opts${q.type === 'tf' ? ' tf' : ''}"><legend class="sr">Pilihan jawaban</legend>
      ${multi ? '<p class="multi-note">Bisa lebih dari satu jawaban.</p>' : ''}
      ${opts.map((o, k) => `<label class="opt"><input type="${multi ? 'checkbox' : 'radio'}" name="q${i}" value="${k}"><span class="opt-key">${q.type === 'tf' ? (k ? '✗' : '✓') : LETTER[k]}</span><span>${esc(o)}</span></label>`).join('')}
    </fieldset>`;
  }
  if (q.type === 'order') {
    return `<p class="multi-note">Susun dengan tombol ↑ ↓, lalu periksa.</p>
      <ol class="olist">${shuffled(q.items.length, i + t.id.length).map((k) => `
        <li data-i="${k}"><span class="o-txt">${esc(q.items[k])}</span><span class="o-btns"><button type="button" class="o-up" aria-label="Naikkan">↑</button><button type="button" class="o-dn" aria-label="Turunkan">↓</button></span></li>`).join('')}</ol>`;
  }
  if (q.type === 'match') {
    const o = shuffled(q.pairs.length, i + 3);
    return `<p class="multi-note">Pilih pasangan yang tepat untuk setiap baris.</p>
      <div class="mlist">${q.pairs.map(([l], k) => `<label class="mrow"><span class="m-l">${esc(l)}</span>
        <select data-i="${k}"><option value="">Pilih…</option>${o.map((j) => `<option value="${j}">${esc(q.pairs[j][1])}</option>`).join('')}</select></label>`).join('')}</div>`;
  }
  if (q.type === 'fill') {
    return `<label class="num fill" for="q${i}-in"><span class="sr">Jawaban</span><input id="q${i}-in" placeholder="Ketik jawabanmu" autocapitalize="off" required></label>`;
  }
  if (q.type === 'group') {
    return `<p class="multi-note">Pilih kelompok untuk setiap butir.</p>
      <div class="mlist">${q.items.map(([x], k) => `<label class="mrow"><span class="m-l">${esc(x)}</span>
        <select data-i="${k}"><option value="">Pilih kelompok…</option>${q.groups.map((g, j) => `<option value="${j}">${esc(g)}</option>`).join('')}</select></label>`).join('')}</div>`;
  }
  if (q.type === 'cloze') {
    return `<p class="cloze">${clozeParts(q).map((x, k) => {
      if (k % 2 === 0) return esc(x);
      const opts = x.split('|'), b = (k - 1) / 2;
      return `<select data-b="${b}" aria-label="Rumpang ${b + 1}"><option value="">…</option>${shuffled(opts.length, i + k).map((j) => `<option value="${j}">${esc(opts[j])}</option>`).join('')}</select>`;
    }).join('')}</p>`;
  }
  if (q.type === 'sim') {
    return `<div class="sim-task"><p class="multi-note">Buka tab <strong>Simulasi</strong>, geser slider sampai target tercapai, lalu kembali ke sini dan tekan Periksa.</p>
      <p class="sim-target">🎯 Target: <strong>${esc(answerText(q))}</strong>${q.need ? ` · syarat: ${esc(Object.entries(q.need).map(([k, v]) => { const p = t.params.find((x) => x.key === k); return `${p.label} = ${p.type === 'select' ? p.options.find((o) => o.value === v).label : `${fmt(v, dec(p.step))} ${p.unit}`}`; }).join(', '))}` : ''}</p>
      <button type="button" class="ghost sm go-sim">Buka tab Simulasi ↑</button></div>`;
  }
  return `<label class="num" for="q${i}-in"><span class="sr">Jawaban</span>
    <input id="q${i}-in" inputmode="decimal" placeholder="Jawabanmu" required><span class="unit">${esc(q.unit || '')}</span></label>`;
}

// Menilai jawaban; mengembalikan { correct, given } atau { msg } jika belum lengkap.
function grade(q, f, t) {
  const clsAll = (els, fn) => els.forEach((el, k) => { const r = fn(el, k); el.classList.toggle('right', r === true); el.classList.toggle('wrong', r === false); });
  if (q.type === 'mcq' || q.type === 'tf' || q.type === 'multi') {
    const picked = [...f.querySelectorAll('input:checked')].map((x) => Number(x.value));
    if (!picked.length) return { msg: 'Pilih jawaban dulu.' };
    const opts = [...f.querySelectorAll('.opt')];
    if (q.type === 'multi') {
      const key = new Set(q.answer);
      const correct = picked.length === key.size && picked.every((x) => key.has(x));
      clsAll(opts, (o, k) => (picked.includes(k) ? key.has(k) : null));
      return { correct, given: picked.map((k) => LETTER[k]).join(',') };
    }
    const key = q.type === 'tf' ? (q.answer ? 0 : 1) : q.answer, correct = picked[0] === key;
    clsAll(opts, (o, k) => (correct && k === key ? true : !correct && k === picked[0] ? false : null));
    return { correct, given: q.type === 'tf' ? (picked[0] ? 'Salah' : 'Benar') : LETTER[picked[0]] };
  }
  if (q.type === 'order') {
    const lis = [...f.querySelectorAll('.olist li')];
    clsAll(lis, (li, k) => Number(li.dataset.i) === k);
    return { correct: lis.every((li, k) => Number(li.dataset.i) === k), given: lis.map((li) => Number(li.dataset.i) + 1).join('-') };
  }
  if (q.type === 'match') {
    const sel = [...f.querySelectorAll('select')];
    if (sel.some((s) => s.value === '')) return { msg: 'Lengkapi semua pasangan dulu.' };
    clsAll(sel, (s) => Number(s.value) === Number(s.dataset.i));
    return { correct: sel.every((s) => Number(s.value) === Number(s.dataset.i)), given: sel.map((s) => q.pairs[s.value][1]).join(' | ') };
  }
  if (q.type === 'fill') {
    const inp = f.querySelector('input'), raw = inp.value;
    if (!norm(raw)) return { msg: 'Ketik jawabanmu dulu.' };
    const correct = q.answer.some((a) => norm(a) === norm(raw));
    inp.classList.toggle('right', correct); inp.classList.toggle('wrong', !correct);
    return { correct, given: raw.trim() };
  }
  if (q.type === 'group') {
    const sel = [...f.querySelectorAll('select')];
    if (sel.some((x) => x.value === '')) return { msg: 'Pilih kelompok untuk semua butir dulu.' };
    clsAll(sel, (x) => Number(x.value) === q.items[x.dataset.i][1]);
    return { correct: sel.every((x) => Number(x.value) === q.items[x.dataset.i][1]), given: sel.map((x) => q.groups[x.value]).join(' | ') };
  }
  if (q.type === 'cloze') {
    const sel = [...f.querySelectorAll('select')];
    if (sel.some((x) => x.value === '')) return { msg: 'Isi semua bagian yang rumpang dulu.' };
    clsAll(sel, (x) => x.value === '0');
    return { correct: sel.every((x) => x.value === '0'), given: sel.map((x) => x.selectedOptions[0].textContent).join(' | ') };
  }
  if (q.type === 'sim') {
    const row = t.compute(params).find((r) => r.label === q.target.label);
    const needOk = Object.entries(q.need || {}).every(([k, v]) => params[k] === v);
    const val = row.text ? row.value : Number(row.value);
    const hit = q.target.equals ? val === q.target.equals : val >= q.target.min && val <= q.target.max;
    const shown = row.text ? val : `${fmt(val, row.digits ?? 2)} ${row.unit || ''}`;
    return { correct: needOk && hit, given: `${q.target.label} = ${shown}`, note: `Nilai di simulasi sekarang: ${q.target.label} = ${shown}${needOk ? '' : ' (syarat belum terpenuhi)'}.` };
  }
  const inp = f.querySelector('input'), raw = inp.value, v = parseNumber(raw);
  if (Number.isNaN(v)) return { msg: 'Tulis jawaban berupa angka, misalnya 2280 atau 3,08.' };
  const correct = q.integer ? Math.round(v) === q.answer : Math.abs(v - q.answer) <= Math.abs(q.answer) * q.tolerance + 1e-9;
  inp.classList.toggle('right', correct); inp.classList.toggle('wrong', !correct);
  return { correct, given: raw.trim() };
}

function buildQuiz(t) {
  const box = $('#quiz');
  const all = t.questions.map((q, i) => i);
  // Soal yang sudah dijawab benar disembunyikan (bisa ditampilkan lagi lewat kotak centang).
  if (ui.hideDone === undefined) ui.hideDone = true;
  const sf = $('#stem-filter');
  const pool = () => all.filter((i) => (!sf || sf.value === 'all' || t.questions[i].stem === sf.value) && !(ui.hideDone && solved(t, i)));
  let shown = pool(), cur = shown[0] ?? 0;
  const go = (i, apply = true) => {
    shown = pool();
    if (!shown.includes(i)) i = shown[0];
    cur = i ?? 0; draw();
    if (apply && i !== undefined && !t.reading) setParams(t.questions[i].preset || {});
  };
  if (sf) sf.addEventListener('change', () => go(cur, false));
  function bar() {
    const done = all.filter((i) => solved(t, i)).length;
    $('.qscore', box).innerHTML = `<b>${done}</b>/${all.length} benar`;
    $('.qprog span', box).style.width = `${(done / all.length) * 100}%`;
  }
  function draw() {
    const doneN = all.filter((k) => solved(t, k)).length;
    const toggle = `<label class="hide-done"><input type="checkbox" id="hide-done"${ui.hideDone ? ' checked' : ''}> Sembunyikan soal yang sudah benar${doneN ? ` (${doneN})` : ''}</label>`;
    const bindToggle = () => { $('#hide-done', box).onchange = (e) => { ui.hideDone = e.target.checked; saveUi(); go(cur, false); }; };
    if (!shown.length) {
      box.innerHTML = `${toggle}<div class="all-done"><p class="all-done-big">🎉 Semua soal di sini sudah kamu kerjakan.</p><p class="note">${doneN}/${all.length} soal benar. Hapus centang di atas untuk melihat soal yang sudah dikerjakan, atau lanjut ke topik lain.</p></div>`;
      bindToggle(); return;
    }
    const i = cur, q = t.questions[i], pos = shown.indexOf(i), ref = formulasFor(t, i);
    box.innerHTML = `${toggle}
      <div class="qbar"><div class="qdots" role="group" aria-label="Pilih soal">${shown.map((k) => `<button type="button" class="qdot${k === i ? ' on' : ''}${solved(t, k) ? ' ok' : ''}" data-j="${k}" aria-current="${k === i}" title="${QTYPES[t.questions[k].type]}" aria-label="Soal ${k + 1}, ${QTYPES[t.questions[k].type]}${solved(t, k) ? ', sudah benar' : ''}">${solved(t, k) ? '✓' : k + 1}</button>`).join('')}</div>
        <span class="qscore"></span></div>
      <div class="qprog"><span></span></div>
      <article class="q${ref ? ' calcq' : ''}" data-stem="${q.stem}">
        <div class="q-head"><span class="q-no">Soal ${i + 1}/${all.length}</span>${q.stem ? `<span class="stem-badge" data-stem="${q.stem}" title="${STEM[q.stem].name}">${q.stem}</span>` : ''}<span class="kind">${esc(q.kind)}</span><span class="qtype">${QTYPES[q.type]}</span>${solved(t, i) ? '<span class="ok-badge">✓ Benar</span>' : ''}
          ${t.reading ? '' : '<button type="button" class="chip-btn show3d" title="Atur model 3D sesuai soal ini">◈ Lihat di 3D</button>'}</div>
        <div class="q-ask"><p class="q-prompt">${esc(q.prompt)}</p>
        ${q.hint ? `<details class="hint"><summary>Petunjuk</summary><p>${esc(q.hint)}</p></details>` : ''}</div>
        ${helperHtml(ref)}
        <div class="q-do"><form class="answer" autocomplete="off">${answerBody(q, i, t)}<button type="submit" class="primary">Periksa</button></form>
        <div class="feedback" aria-live="polite" hidden></div></div>
      </article>
      <div class="qnav"><button type="button" class="ghost sm" data-step="-1"${pos <= 0 ? ' disabled' : ''}>← Sebelumnya</button><button type="button" class="ghost sm" data-step="1"${pos >= shown.length - 1 ? ' disabled' : ''}>Berikutnya →</button></div>`;
    bar(); bindToggle();
    box.querySelectorAll('.qdot').forEach((b) => { b.onclick = () => go(Number(b.dataset.j)); });
    box.querySelectorAll('[data-step]').forEach((b) => { b.onclick = () => go(shown[pos + Number(b.dataset.step)]); });
    const goSim = $('.go-sim', box);
    if (goSim) goSim.onclick = () => { $('#tab-sim')?.click(); $('#stage-slot').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    const show3d = $('.show3d', box);
    if (show3d) show3d.onclick = () => { setParams(q.preset || {}); $('#stage-slot').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
    const f = $('.answer', box), fb = $('.feedback', box), art = $('.q', box);
    if (ref) {
      const inp = q.type === 'num' ? $('.num input', f) : null, d = $('.calc-box', art);
      mountCalc($('.calc', art), { onUse: inp && ((v) => { inp.value = v; clear(); inp.focus({ preventScroll: true }); f.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }) });
      // Di layar lebar kalkulator langsung terbuka; di HP dibuka dengan satu ketukan dan pilihan itu diingat.
      d.open = ui.calc ?? matchMedia('(min-width: 901px)').matches;
      $('summary', d).onclick = () => { ui.calc = !d.open; saveUi(); };
    }
    const clear = () => f.querySelectorAll('.right, .wrong').forEach((x) => x.classList.remove('right', 'wrong'));
    // menyentuh soal langsung menyesuaikan model 3D dengan kondisi soal
    if (!t.reading) f.addEventListener('focusin', () => setParams(q.preset || {}), { once: true });
    f.addEventListener('change', clear);
    f.addEventListener('click', (e) => {
      const b = e.target.closest('.o-up, .o-dn');
      if (!b) return;
      const li = b.closest('li'), up = b.classList.contains('o-up'), sib = up ? li.previousElementSibling : li.nextElementSibling;
      if (!sib) return;
      if (up) li.parentNode.insertBefore(li, sib); else li.parentNode.insertBefore(sib, li);
      clear(); li.classList.remove('moved'); void li.offsetWidth; li.classList.add('moved'); b.focus();
    });
    const say = (ok, html) => { fb.hidden = false; fb.className = `feedback ${ok === true ? 'good' : ok === false ? 'bad' : ''}`; fb.innerHTML = html; };
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const r = grade(q, f, t);
      if (r.msg) return say(null, esc(r.msg));
      recordAnswer(pk(t), pi(t, i), r.correct, r.given);
      art.classList.remove('shake', 'pop'); void art.offsetWidth; art.classList.add(r.correct ? 'pop' : 'shake');
      if (!r.correct) return say(false, q.type === 'sim' ? `<strong>Belum tercapai.</strong> ${esc(r.note)} Geser slider lagi lalu periksa ulang.` : `<strong>Belum tepat.</strong> Jawaban yang benar: ${esc(answerText(q))}. ${esc(q.explain)}`);
      burst($('button[type="submit"]', f));
      const dot = box.querySelector(`.qdot[data-j="${i}"]`);
      if (dot) { dot.classList.add('ok'); dot.textContent = '✓'; }
      if (!$('.ok-badge', art)) $('.qtype', art).insertAdjacentHTML('afterend', '<span class="ok-badge">✓ Benar</span>');
      bar();
      const left = all.filter((k) => !solved(t, k) && (!sf || sf.value === 'all' || t.questions[k].stem === sf.value)), nx = left.find((k) => k > i) ?? left[0];
      say(true, `<strong>${left.length ? 'Benar!' : 'Sempurna! Semua soal di sini sudah benar 🎉'}</strong> ${esc(q.explain)}${nx !== undefined ? `<br><button type="button" class="primary sm next-q">Lanjut ke soal ${nx + 1} →</button>` : ''}`);
      const nb = $('.next-q', fb);
      if (nb) nb.onclick = () => go(nx);
    });
  }
  draw();
}

// Ledakan konfeti kecil saat jawaban benar.
function burst(el) {
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const cols = ['#5fd6c4', '#93b6ff', '#ef9fdc', '#9ade8b', '#ffa36b', '#ffe066'];
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('i'), ang = Math.random() * Math.PI * 2, dist = 50 + Math.random() * 90;
    p.className = 'confetti';
    p.style.cssText = `left:${cx}px;top:${cy}px;background:${cols[i % 6]};--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist - 50}px;--r:${Math.random() * 720 - 360}deg`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1000);
  }
}

// "3,08" dan "3.08" sama-sama dibaca 3,08; "1.250,5" dibaca 1250,5.
function parseNumber(raw) {
  let s = raw.replace(/\s/g, '');
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if ((s.match(/\./g) || []).length > 1) s = s.replace(/\./g, '');
  return parseFloat(s);
}

initAccount().then(() => { renderHeader(); route(); });
