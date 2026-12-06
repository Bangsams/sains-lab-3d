import { barScene, fmt } from '../lib/bar-scene.js';

const calc = (p) => {
  const netRangka = Math.max(0, p.D - p.sR), brutoRoda = 2 * p.D, netRoda = Math.max(0, brutoRoda - p.sW);
  const brutoJari = 32 * netRoda, netJari = Math.max(0, brutoJari - p.sJ);
  return { netRangka, brutoRoda, netRoda, brutoJari, netJari };
};

export default {
  id: 'mrp-sepeda',
  subject: 'industri',
  fresh: true,
  title: 'MRP & Struktur Produk: Pabrik Sepeda',
  tags: ['industri'],
  summary: 'Pesanan 100 sepeda masuk. Berapa rangka, roda, dan jari-jari yang harus dibeli? Uraikan struktur produk (BOM) dan hitung kebutuhan bersih.',
  story: `
    <p><strong>Studi kasus: Pabrik sepeda lipat di Bekasi.</strong> Sebuah toko memesan 100 sepeda lipat. Bagian PPIC harus menentukan komponen apa saja yang dibeli atau dibuat, dan berapa jumlahnya.</p>
    <p>Daftar komponen tersusun bertingkat dalam <strong>Bill of Materials (BOM)</strong>: 1 sepeda = 1 rangka + 2 roda; 1 roda = 32 jari-jari. Kebutuhan komponen <em>bergantung</em> pada jumlah sepeda yang dibuat, sehingga disebut permintaan dependen.</p>
    <p><strong>MRP (Material Requirements Planning)</strong> menghitung kebutuhan setiap tingkat: kebutuhan kotor dikurangi stok di gudang menghasilkan <strong>kebutuhan bersih</strong>, yang menjadi dasar untuk tingkat di bawahnya.</p>`,
  concept: 'Kotor = Kebutuhan induk × Jumlah per induk &nbsp;·&nbsp; Bersih = Kotor − Stok',
  conceptNote: 'BOM: 1 sepeda → 1 rangka, 2 roda; 1 roda → 32 jari-jari. Jika stok melebihi kebutuhan kotor, kebutuhan bersih = 0.',
  equations: [
    { f: 'Kotor = Kebutuhan induk × Jumlah per induk', meaning: 'Kebutuhan kotor komponen dihitung dari kebutuhan bersih barang induknya.', symbols: [['Jumlah per induk', 'Dari BOM (misal 2 roda per sepeda)', 'unit']] },
    { f: 'Bersih = Kotor − Stok', meaning: 'Kebutuhan bersih: yang benar-benar harus dibeli atau dibuat (minimal 0).', symbols: [['Stok', 'Persediaan di gudang', 'unit']] },
  ],
  params: [
    { key: 'D', label: 'Pesanan sepeda', min: 10, max: 500, step: 10, value: 100, unit: 'unit' },
    { key: 'sR', label: 'Stok rangka', min: 0, max: 300, step: 10, value: 30, unit: 'unit' },
    { key: 'sW', label: 'Stok roda', min: 0, max: 500, step: 10, value: 50, unit: 'unit' },
    { key: 'sJ', label: 'Stok jari-jari', min: 0, max: 5000, step: 100, value: 800, unit: 'batang' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Bersih jari-jari', value: c.netJari, unit: 'batang', digits: 0, main: true },
      { label: 'Bersih rangka', value: c.netRangka, unit: 'unit', digits: 0 },
      { label: 'Kotor roda', value: c.brutoRoda, unit: 'unit', digits: 0 },
      { label: 'Bersih roda', value: c.netRoda, unit: 'unit', digits: 0 },
      { label: 'Kotor jari-jari', value: c.brutoJari, unit: 'batang', digits: 0 },
    ];
  },
  view: { camera: [0, 4, 11], target: [0, 2, 0] },
  scene(ctx) {
    return barScene(ctx, {
      n: 5,
      bars: (p) => {
        const c = calc(p);
        return [
          { name: 'Sepeda', value: p.D, text: fmt(p.D), h: p.D / 500 }, { name: 'Rangka', value: c.netRangka, text: fmt(c.netRangka), h: c.netRangka / 500 },
          { name: 'Roda kotor', value: c.brutoRoda, text: fmt(c.brutoRoda), h: c.brutoRoda / 1000 }, { name: 'Roda bersih', value: c.netRoda, text: fmt(c.netRoda), h: c.netRoda / 1000 },
          { name: 'Jari-jari', value: c.netJari, text: fmt(c.netJari), h: c.netJari / 32000 },
        ];
      },
      head: (p) => `Pesanan ${p.D} sepeda → beli ${fmt(calc(p).netJari)} jari-jari`,
    });
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Pesanan 100 sepeda, stok rangka 30. Setiap sepeda butuh 1 rangka. Pakai Bersih = Kotor − Stok. Berapa rangka yang harus dibuat?', preset: { D: 100, sR: 30 }, answer: 70, tolerance: 0.01, unit: 'unit', explain: 'Kotor = 100 × 1 = 100; Bersih = 100 − 30 = 70 rangka.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Pesanan 100 sepeda, setiap sepeda 2 roda, stok roda 50. Pakai Kotor = Kebutuhan induk × Jumlah per induk, lalu Bersih = Kotor − Stok. Berapa roda bersih yang dibutuhkan?', preset: { D: 100, sW: 50 }, answer: 150, tolerance: 0.01, unit: 'unit', explain: 'Kotor = 100 × 2 = 200; Bersih = 200 − 50 = 150 roda.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Lanjutan: 150 roda harus dirakit, setiap roda butuh 32 jari-jari, dan stok jari-jari 800 batang. Berapa batang jari-jari yang harus dibeli?', preset: { D: 100, sW: 50, sJ: 800 }, answer: 4000, tolerance: 0.01, unit: 'batang', explain: 'Kotor = 150 × 32 = 4.800; Bersih = 4.800 − 800 = 4.000 batang. Perhatikan: dihitung dari roda BERSIH, bukan roda kotor.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Mengapa kebutuhan jari-jari disebut “permintaan dependen”?', options: ['Karena jumlahnya ditentukan pasar secara acak', 'Karena jumlahnya bergantung pada jumlah roda (dan sepeda) yang akan dibuat', 'Karena jari-jari dijual terpisah', 'Karena tidak ada stok'], answer: 1, explain: 'Permintaan sepeda dari toko bersifat independen (diramalkan); komponen di bawahnya dihitung, bukan diramalkan.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Di pabrik besar dengan ribuan komponen, perhitungan MRP dijalankan oleh…', options: ['Sistem ERP (misalnya SAP, Odoo) yang menyimpan BOM, stok, dan pesanan', 'Papan tulis', 'Mesin bubut', 'Kamera CCTV'], answer: 0, explain: 'ERP menguraikan BOM bertingkat secara otomatis setiap kali pesanan atau stok berubah.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Roda harus siap di minggu ke-10, dan pemasok butuh waktu tunggu (lead time) 2 minggu. Kapan pesanan roda harus dikirim ke pemasok?', options: ['Minggu ke-12', 'Minggu ke-10', 'Minggu ke-8', 'Minggu ke-1'], answer: 2, explain: 'MRP melakukan “lead time offset”: pesan 2 minggu lebih awal, yaitu minggu ke-8.' },
  ],
};
