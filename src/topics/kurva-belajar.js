import { barScene, fmt } from '../lib/bar-scene.js';

const calc = (p) => {
  const b = Math.log(p.r / 100) / Math.log(2), T = (n) => p.T1 * Math.pow(n, b);
  let tot = 0;
  for (let i = 1; i <= p.n; i++) tot += T(i);
  return { b, Tn: T(p.n), tot, T };
};

export default {
  id: 'kurva-belajar',
  subject: 'industri',
  fresh: true,
  title: 'Kurva Belajar: Makin Sering, Makin Cepat',
  tags: ['industri'],
  summary: 'Unit pesawat pertama dirakit 100 ribu jam, unit ke-100 jauh lebih cepat. Hitung waktu unit ke-n dengan rumus kurva belajar Wright.',
  story: `
    <p><strong>Studi kasus: Perakitan pesawat N219 di Bandung.</strong> Saat sebuah pabrik pesawat mulai merakit tipe baru, unit pertama memakan waktu sangat lama: pekerja masih belajar, alat bantu belum sempurna, urutan kerja masih dicari.</p>
    <p>Pada 1936, insinyur <strong>T.P. Wright</strong> mengamati pola di pabrik pesawat: setiap kali jumlah unit yang diproduksi <strong>berlipat dua</strong>, waktu per unit turun menjadi persentase tetap, misalnya 80%. Inilah <strong>kurva belajar 80%</strong>.</p>
    <p>Jika unit ke-1 butuh 100 jam, unit ke-2 butuh 80 jam, unit ke-4 butuh 64 jam, unit ke-8 butuh 51,2 jam, dan seterusnya. Insinyur industri memakai kurva ini untuk menyusun jadwal, menghitung biaya, dan menawar kontrak.</p>`,
  concept: 'T<sub>n</sub> = T₁ · n<sup>b</sup> &nbsp;·&nbsp; b = log r / log 2',
  conceptNote: 'T₁ = waktu unit pertama, n = nomor unit, r = laju belajar (misalnya 0,8 untuk 80%). b selalu negatif.',
  equations: [
    { f: 'T<sub>n</sub> = T₁ · n<sup>b</sup>', meaning: 'Waktu yang dibutuhkan untuk membuat unit ke-n.', symbols: [['T<sub>n</sub>', 'Waktu unit ke-n', 'jam'], ['T₁', 'Waktu unit pertama', 'jam'], ['n', 'Nomor unit', '–']] },
    { f: 'b = log r / log 2', meaning: 'Eksponen belajar. r = 0,8 → b = −0,322; r = 0,9 → b = −0,152.', symbols: [['b', 'Eksponen kurva belajar', '–'], ['r', 'Laju belajar (desimal)', '–']] },
  ],
  params: [
    { key: 'T1', label: 'Waktu unit pertama T₁', min: 10, max: 500, step: 10, value: 100, unit: 'jam' },
    { key: 'r', label: 'Laju belajar r', min: 70, max: 100, step: 1, value: 80, unit: '%' },
    { key: 'n', label: 'Unit ke-n', min: 1, max: 64, step: 1, value: 8, unit: '' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Waktu unit ke-n', value: c.Tn, unit: 'jam', digits: 2, main: true },
      { label: 'Eksponen b', value: c.b, unit: '', digits: 3 },
      { label: 'Total waktu unit 1 s.d. n', value: c.tot, unit: 'jam', digits: 1 },
      { label: 'Rata-rata per unit', value: c.tot / p.n, unit: 'jam', digits: 1 },
    ];
  },
  view: { camera: [0, 4, 12], target: [0, 2, 0] },
  scene(ctx) {
    const units = [1, 2, 4, 8, 16, 32, 64];
    return barScene(ctx, {
      n: units.length,
      bars: (p) => { const c = calc(p); return units.map((u) => ({ name: `unit ${u}`, value: c.T(u), text: fmt(c.T(u), 1), h: c.T(u) / p.T1, color: u <= p.n ? 0x5fd6c4 : 0x55607a })); },
      head: (p) => `Laju ${p.r}%: unit ke-${p.n} = ${fmt(calc(p).Tn, 1)} jam`,
    });
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Unit pertama butuh 100 jam dengan kurva belajar 80%. Pakai T_n = T₁ · n^b dengan b = log 0,8 / log 2. Berapa jam untuk unit ke-2?', preset: { T1: 100, r: 80, n: 2 }, answer: 80, tolerance: 0.01, unit: 'jam', explain: 'b = −0,322; 2^(−0,322) = 0,8. T₂ = 100 × 0,8 = 80 jam.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Pakai b = log r / log 2. Berapa eksponen b untuk laju belajar 90% (r = 0,9)?', preset: { r: 90 }, answer: -0.152, tolerance: 0.02, unit: '', explain: 'b = log 0,9 / log 2 = −0,0458 / 0,3010 ≈ −0,152.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Perakitan sayap: T₁ = 100 jam, kurva belajar 80%. Pakai T_n = T₁ · n^b. Berapa jam untuk unit ke-8?', preset: { T1: 100, r: 80, n: 8 }, answer: 51.2, tolerance: 0.01, unit: 'jam', explain: '8 = 2³, jadi waktu turun 3 kali: 100 × 0,8³ = 51,2 jam.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Apa arti “kurva belajar 80%”?', options: ['Pekerja belajar 80% dari waktunya', 'Setiap kali jumlah produksi berlipat dua, waktu per unit menjadi 80% dari sebelumnya', 'Waktu turun 80% setiap unit', 'Hanya 80% produk yang lolos'], answer: 1, explain: 'Penurunan terjadi per penggandaan (1→2→4→8), bukan per unit.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Laju belajar r yang mendekati 100% (misalnya 95%) biasanya terjadi pada pekerjaan seperti apa?', options: ['Pekerjaan yang hampir seluruhnya dikerjakan mesin otomatis, sehingga sedikit yang bisa “dipelajari”', 'Perakitan manual yang rumit', 'Pekerjaan baru yang belum pernah dilakukan', 'Semua pekerjaan sama'], answer: 0, explain: 'Pekerjaan manual dan rumit (perakitan pesawat) punya r ±80%; pekerjaan otomatis berulang mendekati 100%.' },
    { stem: 'E', type: 'num', kind: 'Rekayasa', prompt: 'Insinyur menyusun jadwal produksi bodi bus: unit pertama 200 jam, laju belajar 85%. Pakai T_n = T₁ · n^b. Berapa jam untuk unit ke-4?', preset: { T1: 200, r: 85, n: 4 }, answer: 144.5, tolerance: 0.01, unit: 'jam', explain: '4 = 2², jadi T₄ = 200 × 0,85² = 200 × 0,7225 = 144,5 jam.' },
  ],
};
