import { barScene, fmt } from '../lib/bar-scene.js';

const calc = (p) => {
  const D = (p.C - p.S) / p.n, d = 2 / p.n;
  const sl = (t) => Math.max(p.S, p.C - Math.min(t, p.n) * D), db = (t) => p.C * Math.pow(1 - d, t);
  return { D, d, sl, db, BV: sl(p.t), DB: db(p.t) };
};

export default {
  id: 'penyusutan-aset',
  subject: 'industri',
  fresh: true,
  title: 'Penyusutan Aset: Truk Pengiriman Perusahaan',
  tags: ['industri', 'ekonomi'],
  summary: 'Truk seharga Rp 500 juta, berapa nilainya 3 tahun lagi? Bandingkan penyusutan garis lurus dan saldo menurun ganda.',
  story: `
    <p><strong>Studi kasus: Perusahaan ekspedisi di Surabaya.</strong> Perusahaan membeli truk boks seharga Rp 500 juta. Truk dipakai 8 tahun lalu dijual sebagai barang bekas seharga Rp 100 juta. Penurunan nilai Rp 400 juta itu dicatat sedikit demi sedikit setiap tahun sebagai <strong>biaya penyusutan</strong>.</p>
    <p>Metode <strong>garis lurus</strong> membagi penurunan nilai sama rata setiap tahun. Metode <strong>saldo menurun ganda</strong> (double declining balance) menyusutkan persentase tetap dari nilai buku, sehingga penyusutan besar di awal dan mengecil kemudian, seperti harga mobil bekas di dunia nyata.</p>
    <p>Insinyur industri memakai nilai buku untuk memutuskan kapan mesin atau kendaraan sebaiknya diganti.</p>`,
  concept: 'D = (C − S) / n &nbsp;·&nbsp; BV<sub>t</sub> = C − t · D &nbsp;·&nbsp; BV<sub>t</sub> = C · (1 − 2/n)<sup>t</sup>',
  conceptNote: 'C = harga beli, S = nilai sisa di akhir umur, n = umur ekonomis, t = tahun ke-. Rumus ketiga untuk saldo menurun ganda.',
  equations: [
    { f: 'D = (C − S) / n', meaning: 'Penyusutan garis lurus per tahun: sama besar setiap tahun.', symbols: [['D', 'Penyusutan per tahun', 'Rp'], ['C', 'Harga beli', 'Rp'], ['S', 'Nilai sisa', 'Rp'], ['n', 'Umur ekonomis', 'tahun']] },
    { f: 'BV<sub>t</sub> = C − t · D', meaning: 'Nilai buku garis lurus setelah t tahun.', symbols: [['BV<sub>t</sub>', 'Nilai buku tahun ke-t', 'Rp'], ['t', 'Tahun ke-', 'tahun']] },
    { f: 'BV<sub>t</sub> = C · (1 − 2/n)<sup>t</sup>', meaning: 'Nilai buku saldo menurun ganda: setiap tahun nilai turun 2/n dari nilai tahun sebelumnya.', symbols: [['2/n', 'Tarif penyusutan', 'per tahun']] },
  ],
  params: [
    { key: 'C', label: 'Harga beli C', min: 50, max: 1000, step: 10, value: 500, unit: 'juta Rp' },
    { key: 'S', label: 'Nilai sisa S', min: 0, max: 300, step: 10, value: 100, unit: 'juta Rp' },
    { key: 'n', label: 'Umur ekonomis n', min: 3, max: 10, step: 1, value: 8, unit: 'tahun' },
    { key: 't', label: 'Tahun yang dilihat t', min: 0, max: 10, step: 1, value: 3, unit: 'tahun' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Penyusutan garis lurus D', value: c.D, unit: 'juta Rp/th', digits: 2, main: true },
      { label: 'Nilai buku garis lurus (tahun t)', value: c.BV, unit: 'juta Rp', digits: 2 },
      { label: 'Nilai buku saldo menurun ganda (tahun t)', value: c.DB, unit: 'juta Rp', digits: 2 },
      { label: 'Tarif saldo menurun 2/n', value: c.d * 100, unit: '%', digits: 1 },
    ];
  },
  view: { camera: [0, 4, 12], target: [0, 2, 0] },
  scene(ctx) {
    return barScene(ctx, {
      n: 9,
      bars: (p) => { const c = calc(p); return Array.from({ length: 9 }, (_, t) => ({ name: `th ${t}`, value: c.sl(t), text: fmt(c.sl(t), 0), h: c.sl(t) / p.C, color: t === p.t ? 0xf5d76e : 0x5fd6c4 })); },
      head: (p) => { const c = calc(p); return `Tahun ${p.t}: garis lurus ${fmt(c.BV, 0)} · saldo menurun ${fmt(c.DB, 0)} juta`; },
    });
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Truk dibeli Rp 500 juta, nilai sisa Rp 100 juta, umur 8 tahun. Pakai D = (C − S) / n. Berapa juta penyusutan per tahun?', preset: { C: 500, S: 100, n: 8 }, answer: 50, tolerance: 0.01, unit: 'juta Rp', explain: 'D = (500 − 100) / 8 = 400 / 8 = 50 juta per tahun.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Dengan D = Rp 50 juta per tahun dan C = Rp 500 juta, pakai BV_t = C − t · D. Berapa juta nilai buku truk setelah 3 tahun?', preset: { C: 500, S: 100, n: 8, t: 3 }, answer: 350, tolerance: 0.01, unit: 'juta Rp', explain: 'BV₃ = 500 − 3 × 50 = 350 juta.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Mesin CNC dibeli Rp 500 juta, umur ekonomis 5 tahun, disusutkan dengan saldo menurun ganda. Pakai BV_t = C · (1 − 2/n)^t. Berapa juta nilai bukunya setelah 2 tahun?', preset: { C: 500, n: 5, t: 2 }, answer: 180, tolerance: 0.01, unit: 'juta Rp', explain: 'Tarif 2/5 = 40%. BV₂ = 500 × 0,6² = 500 × 0,36 = 180 juta.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Mengapa perusahaan mencatat penyusutan, bukan langsung mencatat Rp 500 juta sebagai biaya di tahun pembelian?', options: ['Agar pajak tidak perlu dibayar', 'Karena truk dipakai menghasilkan pendapatan selama bertahun-tahun, jadi biayanya dibagi ke tahun-tahun pemakaiannya', 'Karena dilarang membeli truk', 'Agar truk awet'], answer: 1, explain: 'Prinsip pencocokan: biaya dicatat pada periode saat aset membantu menghasilkan pendapatan.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Aset mana yang biasanya diberi umur ekonomis paling pendek karena teknologinya cepat usang?', options: ['Gedung kantor', 'Komputer dan laptop (sekitar 4 tahun)', 'Tanah', 'Jembatan beton'], answer: 1, explain: 'Komputer cepat tertinggal teknologinya. Tanah bahkan tidak disusutkan sama sekali.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Bandingkan di simulasi (C 500, S 100, n 8, t 2). Metode mana yang mencatat penyusutan lebih besar di tahun-tahun awal?', preset: { C: 500, S: 100, n: 8, t: 2 }, options: ['Garis lurus', 'Saldo menurun ganda', 'Keduanya sama', 'Tidak ada penyusutan di awal'], answer: 1, explain: 'Tahun ke-2: garis lurus 400 juta, saldo menurun 500 × 0,75² = 281 juta. Saldo menurun lebih cocok untuk aset yang cepat turun nilai.' },
  ],
};
