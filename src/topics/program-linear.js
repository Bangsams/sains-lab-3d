import { barScene, fmt } from '../lib/bar-scene.js';

// Meja (x): 4 m kayu, 2 jam. Kursi (y): 2 m kayu, 3 jam.
const calc = (p) => {
  const pts = [[0, 0], [p.K / 4, 0], [0, p.J / 3]];
  const det = 4 * 3 - 2 * 2, ix = (p.K * 3 - 2 * p.J) / det, iy = (4 * p.J - 2 * p.K) / det;
  if (ix >= 0 && iy >= 0) pts.push([ix, iy]);
  const ok = ([x, y]) => 4 * x + 2 * y <= p.K + 1e-9 && 2 * x + 3 * y <= p.J + 1e-9;
  let best = [0, 0], Z = 0;
  pts.filter(ok).forEach(([x, y]) => { const z = p.c1 * x + p.c2 * y; if (z > Z + 1e-9) { Z = z; best = [x, y]; } });
  return { x: best[0], y: best[1], Z, kayu: 4 * best[0] + 2 * best[1], jam: 2 * best[0] + 3 * best[1] };
};

export default {
  id: 'program-linear',
  subject: 'industri',
  fresh: true,
  title: 'Program Linear: Bauran Produk Mebel Jepara',
  tags: ['industri'],
  summary: 'Berapa meja dan kursi yang harus dibuat agar untung maksimum dengan kayu dan jam kerja terbatas? Selesaikan program linear dua variabel.',
  story: `
    <p><strong>Studi kasus: Bengkel mebel di Jepara.</strong> Bengkel membuat meja dan kursi jati. Satu meja butuh 4 m kayu dan 2 jam tukang; satu kursi butuh 2 m kayu dan 3 jam tukang. Setiap minggu hanya tersedia 100 m kayu dan 90 jam tukang.</p>
    <p>Untung per meja Rp 300 ribu, per kursi Rp 200 ribu. Pertanyaannya: berapa meja (x) dan kursi (y) yang dibuat agar untung total <strong>Z</strong> paling besar?</p>
    <p>Masalah seperti ini disebut <strong>program linear</strong>: fungsi tujuan dan batasannya berbentuk garis lurus. Daerah yang memenuhi semua batasan disebut <em>daerah layak</em>, dan solusi terbaik selalu berada di salah satu <strong>titik pojok</strong> daerah itu.</p>`,
  concept: 'Maks Z = c₁x + c₂y &nbsp;·&nbsp; 4x + 2y ≤ Kayu &nbsp;·&nbsp; 2x + 3y ≤ Jam',
  conceptNote: 'x = jumlah meja, y = jumlah kursi, c₁ dan c₂ = untung per unit (ribu Rp). x, y ≥ 0. Simulasi memeriksa semua titik pojok.',
  equations: [
    { f: 'Z = c₁x + c₂y', meaning: 'Fungsi tujuan: total untung yang ingin dimaksimumkan.', symbols: [['Z', 'Untung total', 'ribu Rp'], ['c₁, c₂', 'Untung per meja / per kursi', 'ribu Rp'], ['x, y', 'Jumlah meja / kursi', 'unit']] },
    { f: '4x + 2y ≤ Kayu', meaning: 'Batasan kayu: kayu yang dipakai tidak boleh melebihi persediaan.', symbols: [['Kayu', 'Persediaan kayu per minggu', 'm']] },
    { f: '2x + 3y ≤ Jam', meaning: 'Batasan jam tukang per minggu.', symbols: [['Jam', 'Jam tukang tersedia', 'jam']] },
  ],
  params: [
    { key: 'K', label: 'Persediaan kayu', min: 40, max: 200, step: 2, value: 100, unit: 'm' },
    { key: 'J', label: 'Jam tukang', min: 30, max: 180, step: 3, value: 90, unit: 'jam' },
    { key: 'c1', label: 'Untung per meja c₁', min: 50, max: 800, step: 10, value: 300, unit: 'ribu Rp' },
    { key: 'c2', label: 'Untung per kursi c₂', min: 50, max: 800, step: 10, value: 200, unit: 'ribu Rp' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Untung maksimum Z', value: c.Z, unit: 'ribu Rp', digits: 0, main: true },
      { label: 'Produksi optimal', value: `${fmt(c.x, 1)} meja, ${fmt(c.y, 1)} kursi`, unit: '', text: true },
      { label: 'Kayu terpakai', value: c.kayu, unit: 'm', digits: 1 },
      { label: 'Jam tukang terpakai', value: c.jam, unit: 'jam', digits: 1 },
    ];
  },
  view: { camera: [0, 4, 10], target: [0, 2, 0] },
  scene(ctx) {
    return barScene(ctx, {
      n: 4,
      floor: 0xb59a78,
      bars: (p) => {
        const c = calc(p);
        return [
          { name: 'Meja', value: c.x, text: fmt(c.x, 1), h: c.x / 50 }, { name: 'Kursi', value: c.y, text: fmt(c.y, 1), h: c.y / 60 },
          { name: 'Kayu %', value: c.kayu, text: `${fmt((c.kayu / p.K) * 100, 0)}%`, h: c.kayu / p.K }, { name: 'Jam %', value: c.jam, text: `${fmt((c.jam / p.J) * 100, 0)}%`, h: c.jam / p.J },
        ];
      },
      head: (p) => `Z maks = Rp ${fmt(calc(p).Z, 0)} ribu`,
    });
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Bengkel membuat 10 meja dan 5 kursi, dengan c₁ = 300 dan c₂ = 200 (ribu Rp). Pakai Z = c₁x + c₂y. Berapa ribu rupiah untungnya?', answer: 4000, tolerance: 0.01, unit: 'ribu Rp', explain: 'Z = 300 × 10 + 200 × 5 = 3.000 + 1.000 = 4.000 ribu (Rp 4 juta).' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Rencana produksi 15 meja dan 20 kursi. Pakai 4x + 2y ≤ Kayu. Berapa meter kayu yang dipakai?', answer: 100, tolerance: 0.01, unit: 'm', explain: '4 × 15 + 2 × 20 = 60 + 40 = 100 m, tepat sama dengan persediaan.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Kayu 100 m, jam tukang 90 jam, c₁ = 300, c₂ = 200. Periksa titik pojok (25, 0), (0, 30), dan (15, 20) dengan Z = c₁x + c₂y. Berapa ribu rupiah untung maksimumnya?', preset: { K: 100, J: 90, c1: 300, c2: 200 }, answer: 8500, tolerance: 0.01, unit: 'ribu Rp', explain: 'Z(25,0) = 7.500; Z(0,30) = 6.000; Z(15,20) = 4.500 + 4.000 = 8.500 → maksimum di 15 meja, 20 kursi.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Menurut teori program linear, di mana solusi optimal selalu ditemukan?', options: ['Di tengah daerah layak', 'Di salah satu titik pojok daerah layak', 'Di luar daerah layak', 'Selalu di (0, 0)'], answer: 1, explain: 'Garis untung yang digeser sejauh mungkin akan menyentuh daerah layak terakhir kali di sebuah titik pojok.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Untuk masalah dengan ratusan produk dan batasan, alat apa yang dipakai insinyur?', options: ['Menggambar grafik dengan tangan', 'Solver komputer dengan metode simpleks (misalnya Excel Solver atau perangkat lunak optimasi)', 'Menebak', 'Kalkulator ilmiah biasa'], answer: 1, explain: 'Metode simpleks menelusuri titik-titik pojok secara otomatis, bahkan untuk ribuan variabel.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Tren pasar membuat untung kursi naik menjadi Rp 500 ribu (c₂ = 500), sementara c₁ tetap 300. Coba di simulasi. Apa produksi optimalnya sekarang?', preset: { K: 100, J: 90, c1: 300, c2: 500 }, options: ['25 meja, 0 kursi', '15 meja, 20 kursi', '0 meja, 30 kursi', '10 meja, 10 kursi'], answer: 2, explain: 'Z(0,30) = 15.000 > Z(15,20) = 14.500 > Z(25,0) = 7.500. Optimal beralih ke titik pojok lain saat harga berubah.' },
  ],
};
