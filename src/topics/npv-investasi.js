import { barScene, fmt } from '../lib/bar-scene.js';

const calc = (p) => {
  const r = p.r / 100, pv = [];
  for (let t = 1; t <= 8; t++) pv.push(t <= p.n ? p.CF / Math.pow(1 + r, t) : 0);
  const sum = pv.reduce((a, b) => a + b, 0);
  return { pv, NPV: sum - p.I, PB: p.I / p.CF };
};

export default {
  id: 'npv-investasi',
  subject: 'industri',
  fresh: true,
  title: 'Kelayakan Investasi Mesin (NPV & Payback)',
  tags: ['industri', 'ekonomi'],
  summary: 'Layakkah pabrik membeli mesin baru? Hitung nilai sekarang arus kas, Net Present Value, dan periode pengembalian modal.',
  story: `
    <p><strong>Studi kasus: Mesin pengemas otomatis di pabrik keripik Malang.</strong> Pabrik keripik ingin membeli mesin pengemas seharga Rp 100 juta. Mesin ini menghemat upah dan bahan sehingga menambah arus kas Rp 30 juta per tahun selama 5 tahun.</p>
    <p>Total penghematannya Rp 150 juta, tetapi uang yang diterima <em>nanti</em> tidak senilai uang <em>sekarang</em>, karena uang sekarang bisa ditabung atau diputar dan menghasilkan bunga. Konsep ini disebut <strong>nilai waktu uang</strong>.</p>
    <p>Insinyur industri “menarik” setiap arus kas masa depan ke nilai sekarang (present value) memakai tingkat diskonto r, lalu menjumlahkannya dan mengurangi modal awal. Hasilnya <strong>NPV</strong>. Jika NPV positif, investasi layak.</p>`,
  concept: 'PV = CF / (1 + r)<sup>t</sup> &nbsp;·&nbsp; NPV = ΣPV − I &nbsp;·&nbsp; Payback = I / CF',
  conceptNote: 'I = investasi awal, CF = arus kas per tahun, r = tingkat diskonto (biaya modal), t = tahun ke-, n = umur proyek. Payback sederhana untuk arus kas tahunan yang sama.',
  equations: [
    { f: 'PV = CF / (1 + r)<sup>t</sup>', meaning: 'Nilai sekarang dari uang yang diterima t tahun lagi.', symbols: [['PV', 'Nilai sekarang', 'Rp'], ['CF', 'Arus kas pada tahun t', 'Rp'], ['r', 'Tingkat diskonto', '% per tahun'], ['t', 'Tahun ke-', 'tahun']] },
    { f: 'NPV = ΣPV − I', meaning: 'Jumlah nilai sekarang semua arus kas dikurangi investasi awal. NPV > 0 → layak.', symbols: [['NPV', 'Net Present Value', 'Rp'], ['I', 'Investasi awal', 'Rp']] },
    { f: 'Payback = I / CF', meaning: 'Berapa tahun sampai modal kembali (tanpa memperhitungkan nilai waktu uang).', symbols: [['Payback', 'Periode pengembalian', 'tahun']] },
  ],
  params: [
    { key: 'I', label: 'Investasi awal', min: 10, max: 300, step: 5, value: 100, unit: 'juta Rp' },
    { key: 'CF', label: 'Arus kas per tahun', min: 5, max: 100, step: 1, value: 30, unit: 'juta Rp' },
    { key: 'r', label: 'Tingkat diskonto', min: 0, max: 25, step: 0.5, value: 10, unit: '%' },
    { key: 'n', label: 'Umur proyek', min: 1, max: 8, step: 1, value: 5, unit: 'tahun' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'NPV', value: c.NPV, unit: 'juta Rp', digits: 2, main: true },
      { label: 'Total PV arus kas', value: c.NPV + p.I, unit: 'juta Rp', digits: 2 },
      { label: 'Payback', value: c.PB, unit: 'tahun', digits: 2 },
      { label: 'Keputusan', value: c.NPV >= 0 ? 'Layak (NPV ≥ 0)' : 'Tidak layak (NPV < 0)', unit: '', text: true },
    ];
  },
  view: { camera: [0, 4, 12], target: [0, 2, 0] },
  scene(ctx) {
    return barScene(ctx, {
      n: 9,
      bars: (p) => {
        const c = calc(p);
        return [...c.pv.map((v, i) => ({ name: `Th ${i + 1}`, value: v, text: v ? fmt(v, 1) : '–' })), { name: 'NPV', value: c.NPV, color: c.NPV >= 0 ? 0x86e0a8 : 0xff5a4a, text: fmt(c.NPV, 1) }];
      },
      head: (p) => { const c = calc(p); return `NPV Rp ${fmt(c.NPV, 1)} juta · payback ${fmt(c.PB, 1)} tahun`; },
    });
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Uang Rp 121 juta akan diterima 2 tahun lagi. Dengan r = 10%, pakai PV = CF / (1 + r)^t. Berapa juta nilai sekarangnya?', answer: 100, tolerance: 0.01, unit: 'juta Rp', explain: 'PV = 121 / 1,1² = 121 / 1,21 = 100 juta.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Mesin seharga Rp 100 juta menghemat Rp 25 juta per tahun. Pakai Payback = I / CF. Berapa tahun modalnya kembali?', preset: { I: 100, CF: 25 }, answer: 4, tolerance: 0.01, unit: 'tahun', explain: 'Payback = 100 / 25 = 4 tahun.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Mesin pengemas: I = Rp 100 juta, CF = Rp 30 juta/tahun selama 5 tahun, r = 10%. Pakai NPV = ΣPV − I. Berapa juta NPV-nya?', preset: { I: 100, CF: 30, r: 10, n: 5 }, answer: 13.72, tolerance: 0.01, unit: 'juta Rp', explain: 'ΣPV = 27,27 + 24,79 + 22,54 + 20,49 + 18,63 = 113,72. NPV = 113,72 − 100 = 13,72 juta → layak.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Mengapa Rp 30 juta yang diterima 5 tahun lagi bernilai kurang dari Rp 30 juta hari ini?', options: ['Karena uang kertas rusak', 'Karena uang hari ini bisa diinvestasikan atau ditabung dan menghasilkan bunga, serta ada inflasi dan risiko', 'Karena pajak selalu naik 50%', 'Nilainya sebenarnya sama'], answer: 1, explain: 'Itulah nilai waktu uang (time value of money), dasar dari PV dan NPV.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Di spreadsheet (Excel/Google Sheets), fungsi apa yang langsung menghitung nilai sekarang deretan arus kas?', options: ['=SUM()', '=NPV(rate; arus kas)', '=VLOOKUP()', '=TODAY()'], answer: 1, explain: 'Fungsi NPV mendiskontokan arus kas tahun 1 dst.; investasi awal di tahun 0 lalu dikurangkan terpisah.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Coba di simulasi: dengan I = 100 dan CF = 30 selama 5 tahun, pada tingkat diskonto berapa NPV mendekati nol (investasi tidak lagi menarik)?', preset: { I: 100, CF: 30, n: 5, r: 15 }, options: ['Sekitar 2%', 'Sekitar 15%', 'Sekitar 40%', 'NPV tidak pernah nol'], answer: 1, explain: 'Pada r ≈ 15,2% NPV = 0. Tingkat ini disebut IRR (Internal Rate of Return).' },
  ],
};
