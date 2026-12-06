import { barScene, fmt } from '../lib/bar-scene.js';

const calc = (p) => {
  const r1 = p.R1 / 100, r2 = p.R2 / 100, r3 = p.R3 / 100, par2 = 1 - (1 - r2) * (1 - r2);
  return { seri: r1 * r2 * r3 * 100, par2: par2 * 100, red: r1 * par2 * r3 * 100 };
};

export default {
  id: 'keandalan-sistem',
  subject: 'industri',
  fresh: true,
  title: 'Keandalan Sistem: Seri, Paralel & Cadangan',
  tags: ['industri'],
  summary: 'Mengapa rumah sakit punya genset cadangan dan server punya dua hard disk? Hitung keandalan rangkaian seri dan paralel.',
  story: `
    <p><strong>Studi kasus: Instalasi pengolahan air PDAM.</strong> Air bersih melewati tiga tahap berurutan: pompa intake dari sungai, unit penyaring, lalu pompa distribusi. Jika satu tahap saja mati, kota tidak mendapat air. Susunan seperti ini disebut <strong>seri</strong>.</p>
    <p><strong>Keandalan R</strong> adalah peluang sebuah komponen bekerja tanpa gagal selama periode tertentu, misalnya 95% dalam setahun. Pada susunan seri, keandalan total adalah hasil kali semuanya, sehingga selalu <em>lebih kecil</em> dari komponen paling lemah.</p>
    <p>Solusinya <strong>redundansi</strong>: memasang dua unit secara <strong>paralel</strong>. Sistem paralel hanya gagal jika <em>semua</em> unit gagal bersamaan, sehingga keandalannya naik tajam.</p>`,
  concept: 'R<sub>seri</sub> = R₁ · R₂ · R₃ &nbsp;·&nbsp; R<sub>paralel</sub> = 1 − (1 − R₁)(1 − R₂)',
  conceptNote: 'R ditulis sebagai desimal (0,95) atau persen (95%). Simulasi menghitung tahap 2 bila dipasang 2 unit paralel.',
  equations: [
    { f: 'R<sub>seri</sub> = R₁ · R₂ · R₃', meaning: 'Semua komponen harus bekerja. Keandalan total = hasil kali keandalan masing-masing.', symbols: [['R', 'Keandalan (peluang bekerja)', '0–1']] },
    { f: 'R<sub>paralel</sub> = 1 − (1 − R₁)(1 − R₂)', meaning: 'Cukup salah satu bekerja. (1 − R) adalah peluang gagal; sistem gagal hanya jika keduanya gagal.', symbols: [['1 − R', 'Peluang gagal', '0–1']] },
  ],
  params: [
    { key: 'R1', label: 'Keandalan pompa intake R₁', min: 50, max: 99.9, step: 0.1, value: 95, unit: '%' },
    { key: 'R2', label: 'Keandalan penyaring R₂', min: 50, max: 99.9, step: 0.1, value: 80, unit: '%' },
    { key: 'R3', label: 'Keandalan pompa distribusi R₃', min: 50, max: 99.9, step: 0.1, value: 95, unit: '%' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Keandalan seri (1 unit per tahap)', value: c.seri, unit: '%', digits: 2, main: true },
      { label: 'Tahap 2 jika 2 unit paralel', value: c.par2, unit: '%', digits: 2 },
      { label: 'Sistem dengan tahap 2 redundan', value: c.red, unit: '%', digits: 2 },
      { label: 'Peluang gagal (seri)', value: 100 - c.seri, unit: '%', digits: 2 },
    ];
  },
  view: { camera: [0, 4, 11], target: [0, 2, 0] },
  scene(ctx) {
    return barScene(ctx, {
      n: 5,
      bars: (p) => {
        const c = calc(p);
        return [
          { name: 'R₁', value: p.R1, text: `${fmt(p.R1, 1)}%` }, { name: 'R₂', value: p.R2, text: `${fmt(p.R2, 1)}%` }, { name: 'R₃', value: p.R3, text: `${fmt(p.R3, 1)}%` },
          { name: 'Seri', value: c.seri, text: `${fmt(c.seri, 1)}%`, color: 0xff8a6b }, { name: '+ cadangan', value: c.red, text: `${fmt(c.red, 1)}%`, color: 0x86e0a8 },
        ];
      },
      head: (p) => `Sistem seri ${fmt(calc(p).seri, 1)}% → dengan cadangan ${fmt(calc(p).red, 1)}%`,
    });
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Tiga tahap seri punya keandalan 90%, 95%, dan 98%. Pakai R_seri = R₁ · R₂ · R₃. Berapa persen keandalan sistem?', preset: { R1: 90, R2: 95, R3: 98 }, answer: 83.79, tolerance: 0.01, unit: '%', explain: 'R = 0,90 × 0,95 × 0,98 = 0,8379 = 83,79%. Lebih rendah dari komponen terlemah (90%).' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Rumah sakit memasang dua genset paralel, masing-masing keandalan 90%. Pakai R_paralel = 1 − (1 − R₁)(1 − R₂). Berapa persen keandalannya?', preset: { R2: 90 }, answer: 99, tolerance: 0.01, unit: '%', explain: 'R = 1 − 0,1 × 0,1 = 1 − 0,01 = 0,99 = 99%.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'PDAM: R₁ = 95%, R₂ = 80%, R₃ = 95%. Penyaring (tahap 2) dipasang 2 unit paralel. Pakai R_paralel untuk tahap 2, lalu R_seri. Berapa persen keandalan sistem baru?', preset: { R1: 95, R2: 80, R3: 95 }, answer: 86.64, tolerance: 0.01, unit: '%', explain: 'Tahap 2: 1 − 0,2² = 0,96. Sistem: 0,95 × 0,96 × 0,95 = 0,8664 = 86,64% (sebelumnya 72,2%).' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Mengapa keandalan rangkaian seri selalu lebih rendah dari komponen paling lemahnya?', options: ['Karena dikalikan dengan bilangan ≤ 1 lainnya, sehingga hasilnya makin kecil', 'Karena dijumlahkan', 'Karena komponen seri saling memperbaiki', 'Itu tidak benar'], answer: 0, explain: 'Setiap perkalian dengan angka di bawah 1 memperkecil hasil. Makin banyak tahap seri, makin rendah keandalan.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Teknologi RAID 1 pada server menyimpan data yang sama di dua hard disk. Ini contoh…', options: ['Rangkaian seri', 'Redundansi paralel: data aman selama salah satu disk masih hidup', 'Kompresi data', 'Enkripsi'], answer: 1, explain: 'Sama seperti dua genset: sistem gagal hanya bila kedua disk rusak bersamaan.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Anggaran hanya cukup untuk menggandakan satu tahap. Dengan R₁ = 95%, R₂ = 80%, R₃ = 95%, tahap mana yang paling efektif digandakan?', options: ['Tahap 1 (95%)', 'Tahap 2 (80%), komponen paling lemah', 'Tahap 3 (95%)', 'Semua sama saja'], answer: 1, explain: 'Menggandakan komponen terlemah memberi kenaikan terbesar: 72,2% → 86,6%. Menggandakan tahap 1 hanya menaikkan ke ±75,8%.' },
  ],
};
