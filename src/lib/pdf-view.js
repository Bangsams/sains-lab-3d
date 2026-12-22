// Penampil PDF: zoom tajam (dirender ulang di setiap tingkat zoom), teks bisa disalin, dan stabilo yang dicari dari kutipan.
const CDN = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38';
let lib = null;
const getLib = () => (lib ||= import(`${CDN}/legacy/build/pdf.min.mjs`).then((m) => { m.GlobalWorkerOptions.workerSrc = `${CDN}/legacy/build/pdf.worker.min.mjs`; return m; }).catch((e) => { lib = null; throw e; }));

// Teks dibandingkan tanpa spasi, tanda baca, tanda hubung akhir baris, ligatur, dan huruf besar/kecil.
const fold = (s) => s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
export function buildIndex(items) {
  let text = ''; const at = [];
  items.forEach((it, k) => { let c = 0; for (const ch of it.str) { const f = fold(ch); for (let j = 0; j < f.length; j++) at.push([k, c]); text += f; c += ch.length; } });
  return { text, at };
}
// Mencari kutipan: persis di halaman yang disebut, lalu halaman lain, lalu menyambung antarhalaman, lalu potongan terpanjang (≥ 50%).
export function findQuote(index, quote, page) {
  const q = fold(quote || '');
  if (q.length < 12) return null;
  const order = index.map((_, i) => i).sort((a, b) => Math.abs(a - page) - Math.abs(b - page));
  for (const p of order) { const i = index[p].text.indexOf(q); if (i >= 0) return { exact: true, parts: [[p, i, i + q.length]] }; }
  for (const p of order) {
    if (p + 1 >= index.length) continue;
    const a = index[p].text, i = (a + index[p + 1].text).indexOf(q);
    if (i >= 0 && i < a.length) return { exact: true, parts: [[p, i, a.length], [p + 1, 0, i + q.length - a.length]] };
  }
  const min = Math.max(20, Math.ceil(q.length * 0.5)), step = Math.max(1, Math.round(q.length / 40));
  for (let len = q.length - step; len >= min; len -= step) {
    for (let s = 0; s + len <= q.length; s += step) {
      const sub = q.slice(s, s + len);
      for (const p of order) { const i = index[p].text.indexOf(sub); if (i >= 0) return { exact: false, parts: [[p, i, i + len]] }; }
    }
  }
  return null;
}

export class PdfView {
  constructor(el, { onPage, onZoom, onMark } = {}) {
    Object.assign(this, { el, onPage, onZoom, onMark, pages: [], scale: 1, marks: [] });
    this.dead = false;
    this.io = new IntersectionObserver((es) => es.forEach((e) => { const p = this.pages[Number(e.target.dataset.p)]; if (!p) return; p.near = e.isIntersecting; if (p.near) this.render(p); else this.drop(p); }), { root: el, rootMargin: '700px 200px' });
    el.addEventListener('scroll', () => { cancelAnimationFrame(this.raf); this.raf = requestAnimationFrame(() => this.report()); }, { passive: true });
    el.addEventListener('wheel', (e) => { if (!e.ctrlKey) return; e.preventDefault(); this.zoom(this.scale * Math.exp(-e.deltaY / 400), e.clientX, e.clientY); }, { passive: false });
    // Cubit untuk zoom di layar sentuh.
    let pinch = null;
    const gap = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    el.addEventListener('touchstart', (e) => { if (e.touches.length === 2) pinch = { d: gap(e.touches), s: this.scale }; }, { passive: true });
    el.addEventListener('touchmove', (e) => {
      if (!pinch || e.touches.length !== 2) return;
      e.preventDefault();
      this.zoom(pinch.s * (gap(e.touches) / pinch.d), (e.touches[0].clientX + e.touches[1].clientX) / 2, (e.touches[0].clientY + e.touches[1].clientY) / 2);
    }, { passive: false });
    el.addEventListener('touchend', () => { pinch = null; }, { passive: true });
    this.ro = new ResizeObserver(() => { if (this.fitted && this.pages.length) this.fit(); });
    this.ro.observe(el);
  }

  async open(bytes) {
    const m = this.m = await getLib();
    this.doc = await m.getDocument({ data: bytes, cMapUrl: `${CDN}/cmaps/`, cMapPacked: true, standardFontDataUrl: `${CDN}/standard_fonts/`, isEvalSupported: false }).promise;
    if (this.dead) return;
    const first = await this.doc.getPage(1), v0 = first.getViewport({ scale: 1 });
    this.el.innerHTML = '';
    for (let i = 0; i < this.doc.numPages; i++) {
      const div = document.createElement('div');
      div.className = 'pdf-page'; div.dataset.p = i;
      div.innerHTML = '<div class="pdf-marks"></div><div class="pdf-text"></div>';
      this.pages.push({ i, div, w: v0.width, h: v0.height, near: false, done: 0 });
      this.el.append(div);
    }
    this.fit();
    this.pages.forEach((p) => this.io.observe(p.div));
    this.report();
  }

  // Teks setiap halaman: untuk ringkasan AI dan untuk mencari letak stabilo.
  async readText(onStep) {
    if (this.texts) return this.texts;
    const out = [];
    this.index = [];
    for (const p of this.pages) {
      const page = await this.doc.getPage(p.i + 1), c = await page.getTextContent();
      if (this.dead) return out;
      p.items = c.items.filter((x) => x.str !== undefined);
      this.size(p, page);
      this.index.push(buildIndex(p.items));
      out.push(p.items.map((x) => x.str + (x.hasEOL ? '\n' : '')).join('').replace(/[ \t]+/g, ' ').trim());
      onStep?.(p.i + 1, this.pages.length);
    }
    return (this.texts = out);
  }

  size(p, page) {
    p.page = page;
    const v = page.getViewport({ scale: 1 });
    if (v.width !== p.w || v.height !== p.h) { p.w = v.width; p.h = v.height; this.layout(p); }
  }
  layout(p) { p.div.style.width = `${p.w * this.scale}px`; p.div.style.height = `${p.h * this.scale}px`; p.div.style.setProperty('--scale-factor', this.scale); }
  fit() { const w = Math.max(...this.pages.map((p) => p.w)); this.zoom((this.el.clientWidth - 24) / w); this.fitted = true; }

  // Zoom dengan titik yang ditunjuk tetap di tempatnya.
  zoom(s, cx, cy) {
    s = Math.min(6, Math.max(0.25, s));
    if (!this.pages.length || !Number.isFinite(s)) return;
    this.fitted = false;
    const box = this.el.getBoundingClientRect(), x = (cx ?? box.left + box.width / 2) - box.left, y = (cy ?? box.top + box.height / 2) - box.top;
    const p = this.pageAt(this.el.scrollTop + y), fx = (this.el.scrollLeft + x - p.div.offsetLeft) / p.div.offsetWidth || 0, fy = (this.el.scrollTop + y - p.div.offsetTop) / p.div.offsetHeight || 0;
    this.scale = s;
    this.pages.forEach((q) => this.layout(q));
    this.el.scrollLeft = p.div.offsetLeft + fx * p.div.offsetWidth - x;
    this.el.scrollTop = p.div.offsetTop + fy * p.div.offsetHeight - y;
    this.onZoom?.(s);
    clearTimeout(this.zt);
    this.zt = setTimeout(() => this.pages.forEach((q) => q.near && this.render(q)), 160);
  }

  async render(p) {
    const s = this.scale;
    if (this.dead || p.done === s || p.busy === s) return;
    p.busy = s; p.task?.cancel();
    try {
      const page = p.page || await this.doc.getPage(p.i + 1);
      if (this.dead || p.busy !== s) return;
      this.size(p, page);
      const px = Math.min((window.devicePixelRatio || 1) * s, Math.sqrt(16e6 / (p.w * p.h))); // batas kanvas ponsel
      const vp = page.getViewport({ scale: px }), cv = document.createElement('canvas');
      cv.width = Math.floor(vp.width); cv.height = Math.floor(vp.height);
      p.task = page.render({ canvasContext: cv.getContext('2d', { alpha: false }), viewport: vp });
      await p.task.promise;
      if (this.dead || p.busy !== s || !p.near) return;
      p.cv?.remove(); p.cv = cv; p.div.prepend(cv); p.done = s;
      if (!p.textOn) {
        p.textOn = true;
        const t = p.div.querySelector('.pdf-text');
        await new this.m.TextLayer({ textContentSource: page.streamTextContent(), container: t, viewport: page.getViewport({ scale: s }) }).render();
      }
    } catch (e) { if (e?.name !== 'RenderingCancelledException') console.warn('render PDF', e); } finally { if (p.busy === s) p.busy = 0; }
  }
  drop(p) { p.task?.cancel(); p.busy = 0; p.done = 0; if (p.cv) { p.cv.width = 0; p.cv.remove(); p.cv = null; } }

  pageAt(y) { return this.pages.find((p) => p.div.offsetTop + p.div.offsetHeight + 12 > y) || this.pages.at(-1); }
  report() { if (this.pages.length) this.onPage?.(this.pageAt(this.el.scrollTop + this.el.clientHeight * 0.4).i + 1, this.pages.length); }
  goto(n) { const p = this.pages[Math.min(Math.max(1, n), this.pages.length) - 1]; if (p) this.el.scrollTo({ top: p.div.offsetTop - 8, behavior: 'smooth' }); }

  // Kotak stabilo dalam persen halaman, jadi tetap pas di semua tingkat zoom.
  boxes([pi, from, to]) {
    const p = this.pages[pi], { at } = this.index[pi], spans = new Map();
    for (let i = from; i < to; i++) { const [k, c] = at[i], s = spans.get(k); if (s) s[1] = c + 1; else spans.set(k, [c, c + 1]); }
    const vp = p.page.getViewport({ scale: 1 }), out = [];
    for (const [k, [a, b]] of spans) {
      const it = p.items[k], [m0, m1, m2, m3, e, f] = it.transform, n = it.str.length || 1, wl = Math.hypot(m0, m1) || 1, hl = Math.hypot(m2, m3) || it.height || 8;
      const ux = m0 / wl, uy = m1 / wl, vx = m2 / hl, vy = m3 / hl;
      const pt = (t, h) => vp.convertToViewportPoint(e + ux * it.width * t + vx * hl * h, f + uy * it.width * t + vy * hl * h);
      const c = [pt(a / n, -0.22), pt(b / n, -0.22), pt(a / n, 0.92), pt(b / n, 0.92)], xs = c.map((q) => q[0]), ys = c.map((q) => q[1]);
      const r = { l: Math.min(...xs), t: Math.min(...ys), r: Math.max(...xs), b: Math.max(...ys) }, last = out.at(-1);
      if (last && Math.abs(last.t - r.t) < 3 && r.l - last.r < 14 && r.l >= last.l - 1) { last.r = Math.max(last.r, r.r); last.t = Math.min(last.t, r.t); last.b = Math.max(last.b, r.b); } else out.push(r);
    }
    return out.map((r) => ({ l: (r.l / p.w) * 100, t: (r.t / p.h) * 100, w: ((r.r - r.l) / p.w) * 100, h: ((r.b - r.t) / p.h) * 100 }));
  }

  // quotes: [{kutipan, halaman}] → mengembalikan status tiap kutipan ('exact' | 'near' | null) dan menggambar stabilonya.
  mark(quotes) {
    this.pages.forEach((p) => { p.div.querySelector('.pdf-marks').innerHTML = ''; });
    this.marks = quotes.map((q, k) => {
      const hit = findQuote(this.index, q.kutipan, q.halaman - 1);
      if (!hit) return null;
      const parts = hit.parts.map((x) => ({ p: x[0], b: this.boxes(x) }));
      for (const { p, b } of parts) for (const r of b) {
        const d = document.createElement('div');
        d.className = 'hl'; d.dataset.k = k; d.title = `Poin ${k + 1}`;
        d.style.cssText = `left:${r.l}%;top:${r.t}%;width:${r.w}%;height:${r.h}%`;
        d.onclick = () => this.onMark?.(k);
        this.pages[p].div.querySelector('.pdf-marks').append(d);
      }
      return { page: parts[0].p, top: parts[0].b[0]?.t ?? 0, left: parts[0].b[0]?.l ?? 0, status: hit.exact ? 'exact' : 'near' };
    });
    return this.marks;
  }
  focus(k, page) {
    this.el.querySelectorAll('.hl').forEach((d) => d.classList.toggle('on', Number(d.dataset.k) === k));
    const m = this.marks[k];
    if (!m) { this.goto(page); return; }
    const d = this.pages[m.page].div, x = d.offsetLeft + (m.left / 100) * d.offsetWidth;
    const left = d.offsetWidth > this.el.clientWidth ? Math.max(0, x - 24) : 0;
    this.el.scrollTo({ top: d.offsetTop + (m.top / 100) * d.offsetHeight - this.el.clientHeight * 0.3, left, behavior: 'smooth' });
  }
  destroy() { this.dead = true; clearTimeout(this.zt); this.io.disconnect(); this.ro.disconnect(); this.pages.forEach((p) => this.drop(p)); this.doc?.destroy(); }
}
