// Pemeriksaan struktur semua topik. Jalankan: npm run check
// three.js tidak dimuat; hanya data dan fungsi compute yang diuji.
import { FORMULA_MAP } from '../src/lib/formula-map.js';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import FIGS from '../src/lib/figures-data.js';
import { build } from 'esbuild';
import { PARTS, boardFrom, runner } from '../src/lib/circuit.js';

const out = await build({
  stdin: { contents: "export * from './src/topics/index.js';", resolveDir: '.', loader: 'js' },
  bundle: true, format: 'esm', write: false, platform: 'node', logLevel: 'error',
  plugins: [{ name: 'stub-three', setup(b) { b.onResolve({ filter: /^three/ }, () => ({ path: 'three', namespace: 'stub' })); b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: 'export default {}; export const MeshStandardMaterial = class {};' })); } }],
});
const mod = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));
const { TOPICS, SUBJECTS, TAGS, GROUPS, STEM } = mod;
const errors = [];
// Format soal baru: isian kata, kelompokkan, lengkapi kalimat.
const checkNew = (q, w) => {
  if (q.type === 'fill' && !(Array.isArray(q.answer) && q.answer.length && q.answer.every((x) => typeof x === 'string' && x.trim()))) errors.push(`${w}: isian kata butuh daftar jawaban`);
  if (q.type === 'group' && !(q.groups?.length >= 2 && q.items?.length >= 3 && q.items.every(([x, g]) => x && g >= 0 && g < q.groups.length) && q.groups.every((g, k) => q.items.some((it) => it[1] === k)))) errors.push(`${w}: soal kelompokkan butuh ≥2 kelompok, ≥3 butir, dan setiap kelompok terpakai`);
  if (q.type === 'cloze' && !(/\[\[.+?\|.+?\]\]/.test(q.text || ''))) errors.push(`${w}: kalimat rumpang butuh [[benar|pengecoh]]`);
};
const ids = new Set();
const files = readdirSync('src/topics').filter((f) => !['index.js', 'stem-extra.js', 'soal-baru.js'].includes(f));
if (files.length !== TOPICS.length) errors.push(`Ada ${files.length} file topik tetapi ${TOPICS.length} terdaftar di index.js`);
for (const t of TOPICS) {
  const where = `[${t.id}]`;
  if (ids.has(t.id)) errors.push(`${where} id ganda`);
  if (t.questions.length > 6) errors.push(`${where} maksimal 6 soal per topik (sekarang ${t.questions.length})`);
  ids.add(t.id);
  if (!/^[a-z0-9-]+$/.test(t.id)) errors.push(`${where} id hanya boleh huruf kecil, angka, dan tanda hubung`);
  if (!SUBJECTS[t.subject]) errors.push(`${where} subject tidak dikenal: ${t.subject}`);
  t.tags.forEach((g) => TAGS[g] || errors.push(`${where} tag tidak dikenal: ${g}`));
  if (t.reading) {
    if (!t.article || !t.period || !t.minutes) errors.push(`${where} bacaan: article, period, dan minutes wajib diisi`);
    if (t.params?.length || t.equations?.length || t.scene) errors.push(`${where} bacaan tidak boleh berisi rumus, parameter, atau simulasi`);
    t.questions.forEach((q, i) => {
      if (!['mcq', 'tf', 'multi', 'order', 'match', 'fill', 'group', 'cloze'].includes(q.type)) errors.push(`${where} soal ${i + 1}: bacaan hanya boleh soal dari teks (tanpa hitungan)`);
      if (q.type === 'mcq' && !(q.answer >= 0 && q.answer < q.options.length)) errors.push(`${where} soal ${i + 1}: indeks jawaban salah`);
      if (q.type === 'tf' && typeof q.answer !== 'boolean') errors.push(`${where} soal ${i + 1}: jawaban Benar/Salah harus true/false`);
      if (q.type === 'multi' && !(Array.isArray(q.answer) && q.answer.every((k) => k >= 0 && k < q.options.length))) errors.push(`${where} soal ${i + 1}: jawaban pilih-banyak tidak valid`);
      if (q.type === 'order' && !(q.items?.length >= 3)) errors.push(`${where} soal ${i + 1}: soal urutkan butuh minimal 3 butir`);
      if (q.type === 'match' && !(q.pairs?.length >= 3 && new Set(q.pairs.map((x) => x[1])).size === q.pairs.length)) errors.push(`${where} soal ${i + 1}: soal pasangkan butuh minimal 3 pasangan unik`);
      checkNew(q, `${where} soal ${i + 1}`);
      if (!q.explain) errors.push(`${where} soal ${i + 1}: pembahasan kosong`);
    });
    if (t.questions.length < 3) errors.push(`${where} bacaan butuh minimal 3 soal`);
    continue;
  }
  if (!t.equations?.length) errors.push(`${where} equations (rumus + artinya) wajib ada`);
  (t.equations || []).forEach((e, i) => {
    if (!e.f || !e.meaning || !e.symbols?.length) errors.push(`${where} rumus ${i + 1}: f, meaning, dan symbols wajib diisi`);
  });
  if (typeof t.scene !== 'function') errors.push(`${where} scene() wajib ada`);
  if (t.lab) {
    const n = t.lab.code.split('\n').length;
    if (n > 100) errors.push(`${where} Lab Kode ${n} baris, maksimal 100`);
    if (!t.lab.file || !t.lab.tasks?.length || !t.lab.source) errors.push(`${where} lab: file, tasks, dan source wajib diisi`);
  }
  if (t.wiring) {
    for (const task of t.wiring.tasks) {
      const w = `${where} lab rangkaian "${task.id}"`;
      const ids = new Set(task.parts.map((p) => p.id));
      task.parts.forEach((p) => PARTS[p.type] || errors.push(`${w}: komponen ${p.type} tidak dikenal`));
      for (const s of task.steps) for (const k of [s.a, s.b]) {
        const [cid, tid] = k.split('.');
        const part = task.parts.find((p) => p.id === cid);
        if (!ids.has(cid) || !PARTS[part.type].terminals.some((x) => x.id === tid)) errors.push(`${w}: terminal ${k} tidak ada`);
      }
      // rangkaian contoh harus lulus, papan kosong harus gagal
      const sol = boardFrom({ parts: task.parts, solution: task.steps.map((s) => [s.a, s.b]) });
      const good = task.check(runner(sol, { cmd: true }), sol);
      if (!good.ok) errors.push(`${w}: rangkaian contoh tidak lulus pemeriksaan: ${good.msg}`);
      const empty = { comps: sol.comps, wires: [] };
      if (task.check(runner(empty, { cmd: true }), empty).ok) errors.push(`${w}: papan tanpa kabel ikut lulus`);
    }
  }
  const keys = new Set(t.params.map((p) => p.key));
  for (const p of t.params) {
    if (p.type !== 'select' && (p.value < p.min || p.value > p.max)) errors.push(`${where} nilai awal ${p.key} di luar rentang`);
  }
  const defaults = Object.fromEntries(t.params.map((p) => [p.key, p.value]));
  const rows = t.compute(defaults);
  rows.forEach((r) => !r.text && !Number.isFinite(r.value) && errors.push(`${where} keluaran "${r.label}" bukan angka`));
  t.questions.forEach((q, i) => {
    const w = `${where} soal ${i + 1}`;
    Object.keys(q.preset || {}).forEach((k) => keys.has(k) || errors.push(`${w}: preset ${k} bukan parameter`));
    for (const [k, v] of Object.entries(q.preset || {})) {
      const p = t.params.find((x) => x.key === k);
      if (p && p.type !== 'select' && (v < p.min || v > p.max)) errors.push(`${w}: preset ${k}=${v} di luar rentang slider`);
    }
    if (q.type === 'mcq' && !(q.answer >= 0 && q.answer < q.options.length)) errors.push(`${w}: indeks jawaban salah`);
    if (!['mcq', 'num', 'tf', 'multi', 'order', 'match', 'fill', 'group', 'cloze', 'sim'].includes(q.type)) errors.push(`${w}: tipe soal tidak dikenal: ${q.type}`);
    if (q.type === 'tf' && typeof q.answer !== 'boolean') errors.push(`${w}: jawaban Benar/Salah harus true/false`);
    if (q.type === 'multi' && !(Array.isArray(q.answer) && q.answer.length && q.answer.every((k) => k >= 0 && k < q.options.length) && new Set(q.answer).size === q.answer.length)) errors.push(`${w}: jawaban pilih-banyak harus daftar indeks yang valid`);
    if (q.type === 'order' && !(q.items?.length >= 3 && new Set(q.items).size === q.items.length)) errors.push(`${w}: soal urutkan butuh minimal 3 butir unik`);
    if (q.type === 'match' && !(q.pairs?.length >= 3 && q.pairs.every((x) => x.length === 2 && x[0] && x[1]) && new Set(q.pairs.map((x) => x[1])).size === q.pairs.length)) errors.push(`${w}: soal pasangkan butuh minimal 3 pasangan dengan jawaban unik`);

    if (q.type === 'num' && !(Number.isFinite(q.answer) && q.tolerance >= 0)) errors.push(`${w}: jawaban/toleransi angka tidak valid`);
    checkNew(q, w);
    if (q.type === 'sim') {
      const ok = (pp) => { const r = t.compute(pp).find((x) => x.label === q.target?.label); if (!r) return null; const v = r.text ? r.value : Number(r.value); const need = Object.entries(q.need || {}).every(([k, x]) => pp[k] === x); return need && (q.target.equals ? v === q.target.equals : v >= q.target.min && v <= q.target.max); };
      const solved = ok({ ...defaults, ...q.solution });
      if (solved === null) errors.push(`${w}: target simulasi "${q.target?.label}" tidak ada di keluaran`);
      else if (!solved) errors.push(`${w}: solution tidak mencapai target simulasi`);
      else if (ok(defaults)) errors.push(`${w}: nilai awal sudah mencapai target, tantangan terlalu mudah`);
      Object.keys(q.solution || {}).forEach((k) => keys.has(k) || errors.push(`${w}: solution ${k} bukan parameter`));
    }
    if (!q.explain) errors.push(`${w}: pembahasan kosong`);
    if (!STEM[q.stem]) errors.push(`${w}: label STEM (S/T/E/M) wajib diisi`);
  });
}
Object.keys(SUBJECTS).forEach((k) => GROUPS.some((g) => g.subjects.includes(k)) || errors.push(`bidang ${k} belum masuk GROUPS`));
TOPICS.filter((t) => !t.reading).forEach((t) => { const have = new Set(t.questions.map((q) => q.stem)); ['S', 'T', 'E', 'M'].forEach((k) => have.has(k) || errors.push(`[${t.id}] belum punya soal ${STEM[k].name}`)); });
// Setiap soal isian angka wajib punya rumus acuan, dan setiap acuan harus menunjuk rumus yang ada.
TOPICS.forEach((t) => t.questions.forEach((q, i) => { if (q.type === 'num' && !FORMULA_MAP[t.id]?.[i]) errors.push(`[${t.id}] soal ${i + 1}: rumus acuan belum ada di formula-map.js`); }));
for (const [id, m] of Object.entries(FORMULA_MAP)) {
  const t = TOPICS.find((x) => x.id === id);
  if (!t) { errors.push(`formula-map: topik ${id} tidak ada`); continue; }
  for (const [i, ref] of Object.entries(m)) if (!t.questions[i] || !ref.length || ref.some((x) => typeof x === 'number' && !t.equations[x])) errors.push(`formula-map: ${id} soal ${Number(i) + 1} tidak valid`);
}
for (const [k, f] of Object.entries(FIGS)) {
  if (!existsSync(f.src)) errors.push(`gambar sejarah ${k}: file ${f.src} tidak ada`);
  if (!f.license || !f.page) errors.push(`gambar sejarah ${k}: lisensi dan sumber wajib diisi`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: ${TOPICS.length} topik (${TOPICS.filter((t) => t.reading).length} bacaan sejarah), ${TOPICS.reduce((n, t) => n + t.questions.length, 0)} soal, ${TOPICS.filter((t) => t.lab).length} lab kode, ${TOPICS.reduce((n, t) => n + (t.wiring?.tasks.length || 0), 0)} percobaan lab rangkaian.`);
