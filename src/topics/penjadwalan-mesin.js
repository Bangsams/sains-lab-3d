import { mat, mesh, ground, label } from '../lib/helpers.js';

// Empat pesanan datang berurutan A, B, C, D. Batas waktu (due date) tetap; waktu proses bisa diubah.
const JOBS = [
  { id: 'A', key: 'pA', due: 8, col: 0x93b6ff },
  { id: 'B', key: 'pB', due: 6, col: 0xef9fdc },
  { id: 'C', key: 'pC', due: 18, col: 0x9ade8b },
  { id: 'D', key: 'pD', due: 15, col: 0xffa36b },
];
const RULES = ['FCFS (datang duluan)', 'SPT (waktu proses tersingkat)', 'EDD (batas waktu terdekat)'];

function schedule(p) {
  const list = JOBS.map((j, i) => ({ ...j, i, p: p[j.key] }));
  if (p.rule === 1) list.sort((a, b) => a.p - b.p || a.i - b.i);
  if (p.rule === 2) list.sort((a, b) => a.due - b.due || a.i - b.i);
  let t = 0;
  for (const j of list) { j.start = t; t += j.p; j.C = t; j.late = Math.max(0, j.C - j.due); }
  const n = list.length;
  return { list, flow: list.reduce((s, j) => s + j.C, 0) / n, tard: list.reduce((s, j) => s + j.late, 0), nLate: list.filter((j) => j.late > 0).length, span: t };
}

export default {
  id: 'penjadwalan-mesin',
  subject: 'industri',
  fresh: true,
  title: 'Penjadwalan Mesin: FCFS, SPT, atau EDD?',
  tags: ['industri'],
  summary: 'Empat pesanan antre di satu mesin. Urutan pengerjaan menentukan berapa lama pelanggan menunggu dan berapa pesanan terlambat.',
  story: `
    <p><strong>Studi kasus: Bengkel bubut di Pasuruan.</strong> Hari Senin, empat pesanan datang berurutan ke satu mesin CNC: <strong>A</strong> (6 hari, harus selesai hari ke-8), <strong>B</strong> (2 hari, batas hari ke-6), <strong>C</strong> (8 hari, batas hari ke-18), dan <strong>D</strong> (3 hari, batas hari ke-15).</p>
    <p>Kepala produksi bisa memakai beberapa aturan urutan: <em>FCFS</em> (yang datang duluan dikerjakan duluan), <em>SPT</em> (waktu proses tersingkat duluan), atau <em>EDD</em> (batas waktu terdekat duluan). Setiap aturan unggul di ukuran kinerja yang berbeda.</p>
    <p>Ukuran yang dipakai: <strong>waktu alir rata-rata</strong> (rata-rata hari sampai pesanan selesai) dan <strong>keterlambatan</strong> (berapa hari melewati batas waktu).</p>`,
  concept: 'C<sub>j</sub> = p<sub>1</sub> + … + p<sub>j</sub> &nbsp;·&nbsp; F̄ = ΣC<sub>j</sub> / n &nbsp;·&nbsp; T<sub>j</sub> = maks(0, C<sub>j</sub> − d<sub>j</sub>)',
  conceptNote: 'Semua pesanan sudah ada sejak hari ke-0, jadi waktu alir sama dengan waktu selesai C. Waktu dalam hari.',
  equations: [
    { f: 'C<sub>j</sub> = p<sub>1</sub> + p<sub>2</sub> + … + p<sub>j</sub>', meaning: 'Pesanan ke-j selesai setelah semua pesanan sebelumnya dan dirinya sendiri selesai dikerjakan.', symbols: [['C<sub>j</sub>', 'Waktu selesai pesanan ke-j dalam urutan', 'hari'], ['p', 'Waktu proses pesanan', 'hari']] },
    { f: 'F̄ = (C<sub>1</sub> + C<sub>2</sub> + … + C<sub>n</sub>) / n', meaning: 'Rata-rata lama pelanggan menunggu sampai pesanannya selesai.', symbols: [['F̄', 'Waktu alir rata-rata', 'hari'], ['n', 'Jumlah pesanan', 'pesanan']] },
    { f: 'T<sub>j</sub> = maks(0, C<sub>j</sub> − d<sub>j</sub>)', meaning: 'Keterlambatan: berapa hari pesanan selesai melewati batas waktunya. Jika selesai tepat waktu, nilainya 0.', symbols: [['T<sub>j</sub>', 'Keterlambatan pesanan j', 'hari'], ['d<sub>j</sub>', 'Batas waktu (due date)', 'hari ke-']] },
  ],
  params: [
    { key: 'rule', label: 'Aturan urutan', type: 'select', value: 0, options: RULES.map((r, i) => ({ value: i, label: r })) },
    { key: 'pA', label: 'Waktu proses A (batas hari ke-8)', min: 1, max: 12, step: 1, value: 6, unit: 'hari' },
    { key: 'pB', label: 'Waktu proses B (batas hari ke-6)', min: 1, max: 12, step: 1, value: 2, unit: 'hari' },
    { key: 'pC', label: 'Waktu proses C (batas hari ke-18)', min: 1, max: 12, step: 1, value: 8, unit: 'hari' },
    { key: 'pD', label: 'Waktu proses D (batas hari ke-15)', min: 1, max: 12, step: 1, value: 3, unit: 'hari' },
  ],
  compute(p) {
    const s = schedule(p);
    return [
      { label: 'Waktu alir rata-rata', value: s.flow, unit: 'hari', digits: 2, main: true },
      { label: 'Urutan pengerjaan', value: s.list.map((j) => j.id).join(' → '), unit: '', text: true },
      { label: 'Total keterlambatan', value: s.tard, unit: 'hari', digits: 0 },
      { label: 'Pesanan terlambat', value: s.nLate, unit: 'pesanan', digits: 0 },
      { label: 'Semua selesai (makespan)', value: s.span, unit: 'hari', digits: 0 },
    ];
  },
  view: { camera: [0, 6, 12], target: [0, 1, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xb9c0cc, size: 18 });
    scene.add(mesh(new THREE.BoxGeometry(16, 0.2, 1.6), mat(0x2b2f38, { roughness: 0.9 }), { y: 0.1 }));
    const machMat = mat(0x3a4a68, { metalness: 0.5, roughness: 0.35 });
    const machine = mesh(new THREE.BoxGeometry(2.2, 2.4, 2.2), machMat, { y: 1.4, z: -1.6 });
    const lamp = mesh(new THREE.SphereGeometry(0.2, 16, 12), new THREE.MeshBasicMaterial({ color: 0x86e0a8 }), { y: 2.85, z: -1.6, shadow: false });
    scene.add(machine, lamp);
    const crates = JOBS.map((j) => {
      const m = mat(j.col, { roughness: 0.5 });
      const c = mesh(new THREE.BoxGeometry(1, 1, 1), m);
      const tag = label(j.id, { size: 0.42 });
      scene.add(c, tag);
      return { c, m, tag, base: new THREE.Color(j.col) };
    });
    const head = label('', { size: 0.48 });
    head.position.set(0, 4.4, 0);
    scene.add(head);
    const red = new THREE.Color(0xff5a4a);
    return {
      update(p, t) {
        const s = schedule(p), cyc = s.span * 0.5 + 2, day = Math.min(s.span, ((t % cyc) / cyc) * (s.span + 4) - 1);
        let q = 0, d = 0;
        for (const j of s.list) {
          const cr = crates[j.i], h = 0.35 + j.p * 0.12;
          cr.c.scale.set(1, h, 1);
          let x, y = 0.2 + h / 2;
          if (day < j.start) { x = -2.2 - q * 1.3; q++; }
          else if (day < j.C) { x = 0; y += 0.15 * Math.abs(Math.sin(t * 8)); }
          else { x = 2.2 + d * 1.3; d++; }
          cr.c.position.set(x, y, 0);
          const done = day >= j.C, late = done && j.late > 0;
          cr.m.color.copy(late ? red : cr.base);
          cr.m.emissive.setHex(late ? 0x440000 : 0);
          cr.tag.position.set(x, y + h / 2 + 0.45, 0);
          cr.tag.setText(late ? `${j.id} telat ${j.late} hr` : `${j.id} · ${j.p} hr`);
        }
        const busy = s.list.some((j) => day >= j.start && day < j.C);
        machMat.emissive.setHex(busy ? 0x113322 : 0);
        lamp.material.color.setHex(busy ? 0x86e0a8 : 0x667085);
        head.setText(`${RULES[p.rule].split(' ')[0]} · hari ke-${Math.max(0, Math.floor(day))} · rata-rata ${s.flow.toFixed(2)} hari`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Dengan aturan FCFS (urutan A → B → C → D; waktu proses 6, 2, 8, 3 hari), berapa hari waktu alir rata-ratanya?', preset: { rule: 0, pA: 6, pB: 2, pC: 8, pD: 3 }, answer: 12.25, tolerance: 0.01, unit: 'hari', hint: 'Hitung dulu waktu selesai C setiap pesanan: 6, 8, …', explain: 'C = 6, 8, 16, 19. F̄ = (6 + 8 + 16 + 19) / 4 = 49 / 4 = 12,25 hari.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Aturan SPT (waktu proses tersingkat dulu) paling unggul untuk ukuran kinerja apa?', preset: { rule: 1 }, options: ['Meminimalkan waktu alir rata-rata', 'Menjamin tidak ada pesanan terlambat', 'Mempercepat selesainya semua pesanan (makespan)', 'Mendahulukan pelanggan yang datang pertama'], answer: 0, explain: 'Mengerjakan pesanan pendek dulu membuat banyak pelanggan cepat selesai, sehingga rata-rata waktu tunggu paling kecil. Makespan sama untuk semua aturan (2 + 3 + 6 + 8 = 19 hari).' },
    { stem: 'E', type: 'order', kind: 'Penerapan', prompt: 'Susun urutan pengerjaan menurut aturan SPT (waktu proses A = 6, B = 2, C = 8, D = 3 hari).', preset: { rule: 1, pA: 6, pB: 2, pC: 8, pD: 3 }, items: ['Pesanan B (2 hari)', 'Pesanan D (3 hari)', 'Pesanan A (6 hari)', 'Pesanan C (8 hari)'], explain: 'SPT mengurutkan dari waktu proses terkecil: B (2) → D (3) → A (6) → C (8). Pilih aturan SPT di simulasi untuk melihatnya.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Dengan aturan EDD (urutan B → A → D → C), berapa hari total keterlambatan semua pesanan?', preset: { rule: 2, pA: 6, pB: 2, pC: 8, pD: 3 }, answer: 1, tolerance: 0, integer: true, unit: 'hari', explain: 'C: B = 2 (batas 6), A = 8 (batas 8), D = 11 (batas 15), C = 19 (batas 18). Hanya C terlambat 19 − 18 = 1 hari.' },
    { stem: 'T', type: 'match', kind: 'Konsep', prompt: 'Pasangkan aturan penjadwalan dengan cara kerjanya.', preset: {}, pairs: [['FCFS', 'Pesanan yang datang lebih dulu dikerjakan lebih dulu'], ['SPT', 'Pesanan dengan waktu proses tersingkat dikerjakan lebih dulu'], ['EDD', 'Pesanan dengan batas waktu terdekat dikerjakan lebih dulu']], explain: 'Software penjadwalan (APS/MES) di pabrik bisa menghitung ketiga aturan ini otomatis lalu menampilkan perbandingan kinerjanya.' },
    { stem: 'E', type: 'tf', kind: 'Analisis', prompt: 'Pada kasus bengkel ini, aturan SPT menghasilkan jumlah pesanan terlambat paling sedikit.', preset: { rule: 1, pA: 6, pB: 2, pC: 8, pD: 3 }, answer: false, explain: 'SPT: 2 pesanan terlambat (A 3 hari, C 1 hari). EDD: hanya 1 pesanan terlambat (C 1 hari). SPT unggul di waktu alir rata-rata (9,25 hari), EDD unggul di ketepatan waktu.' },
  ],
};
