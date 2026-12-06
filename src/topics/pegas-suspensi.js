import { mat, mesh, ground, label } from '../lib/helpers.js';

const G = 9.81;
const calc = (p) => {
  const F = p.m * G, x = F / p.k, T = 2 * Math.PI * Math.sqrt(p.m / p.k);
  return { F, x, T, f: 1 / T, Ep: 0.5 * p.k * x * x };
};

export default {
  id: 'pegas-suspensi',
  subject: 'fisika',
  fresh: true,
  title: 'Suspensi Motor & Hukum Hooke',
  tags: ['sehari-hari', 'industri'],
  summary: 'Pegas shockbreaker menahan beban motor dan penumpang. Hitung pemendekan pegas, energi yang disimpan, dan seberapa cepat motor bergoyang.',
  story: `
    <p><strong>Studi kasus: Bengkel suspensi ojol.</strong> Pak Rudi, montir di Yogyakarta, sering diminta mengganti pegas shockbreaker motor ojol yang setiap hari membawa penumpang dan barang. Pegas yang terlalu lembut membuat motor “ambles” dan bergoyang lama; pegas yang terlalu keras membuat badan pegal.</p>
    <p>Perilaku pegas dijelaskan <strong>hukum Hooke</strong>: gaya yang dibutuhkan untuk menekan pegas sebanding dengan pemendekannya. Angka kekakuan pegas disebut <em>konstanta pegas k</em>.</p>
    <p>Beban di atas pegas juga bergetar naik-turun dengan <strong>periode</strong> tertentu. Insinyur suspensi menyetel k dan peredam agar goyangan nyaman, biasanya sekitar 1–2 getaran per detik.</p>`,
  concept: 'F = k · x &nbsp;·&nbsp; E<sub>p</sub> = ½ · k · x² &nbsp;·&nbsp; T = 2π · √(m / k)',
  conceptNote: 'Beban yang ditahan satu pegas: F = m · g, dengan g = 9,81 m/s². f = 1 / T adalah jumlah getaran per detik.',
  equations: [
    { f: 'F = k · x &nbsp;·&nbsp; F = m · g', meaning: 'Hukum Hooke: makin besar gaya, makin besar pemendekan pegas. Pegas yang kaku (k besar) hanya memendek sedikit.', symbols: [['F', 'Gaya yang menekan pegas', 'N'], ['k', 'Konstanta pegas (kekakuan)', 'N/m'], ['x', 'Pemendekan pegas', 'm'], ['m', 'Massa yang ditahan pegas', 'kg']] },
    { f: 'E<sub>p</sub> = ½ · k · x²', meaning: 'Energi yang tersimpan di pegas yang tertekan. Energi ini dilepas lagi saat pegas memanjang.', symbols: [['E<sub>p</sub>', 'Energi potensial pegas', 'J']] },
    { f: 'T = 2π · √(m / k) &nbsp;·&nbsp; f = 1 / T', meaning: 'Waktu satu kali getaran naik-turun. Beban berat dan pegas lembut membuat getaran lambat.', symbols: [['T', 'Periode getaran', 's'], ['f', 'Frekuensi (getaran per detik)', 'Hz']] },
  ],
  params: [
    { key: 'k', label: 'Konstanta pegas k', min: 5000, max: 60000, step: 500, value: 20000, unit: 'N/m' },
    { key: 'm', label: 'Massa yang ditahan', min: 50, max: 300, step: 5, value: 150, unit: 'kg' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Pemendekan pegas', value: c.x * 100, unit: 'cm', digits: 2, main: true },
      { label: 'Gaya pada pegas', value: c.F, unit: 'N', digits: 0 },
      { label: 'Energi tersimpan', value: c.Ep, unit: 'J', digits: 1 },
      { label: 'Periode getaran', value: c.T, unit: 's', digits: 3 },
      { label: 'Frekuensi', value: c.f, unit: 'Hz', digits: 2 },
    ];
  },
  view: { camera: [4, 3.5, 7], target: [0, 1.6, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xb9c0cc, size: 12 });
    scene.add(mesh(new THREE.BoxGeometry(2.4, 0.3, 1.6), mat(0x3a4250, { metalness: 0.6 }), { y: 0.15 }));
    const coils = new THREE.Group();
    const ringGeo = new THREE.TorusGeometry(0.45, 0.06, 10, 32), ringMat = mat(0xff5a4a, { metalness: 0.5, roughness: 0.3 });
    const rings = Array.from({ length: 9 }, () => { const r = mesh(ringGeo, ringMat); r.rotation.x = Math.PI / 2; coils.add(r); return r; });
    scene.add(coils);
    const rod = mesh(new THREE.CylinderGeometry(0.12, 0.12, 1, 16), mat(0xd0d6e0, { metalness: 0.8 }));
    const load = mesh(new THREE.BoxGeometry(1.8, 0.7, 1.3), mat(0x2f6fd6, { metalness: 0.3 }));
    scene.add(rod, load);
    const tag = label('', { size: 0.35 });
    scene.add(tag);
    const free = 2.6;
    return {
      update(p, t) {
        const c = calc(p), sag = Math.min(free * 0.8, c.x * 12), wob = 0.25 * Math.exp(-((t % 4) / 1.2)) * Math.cos((2 * Math.PI * (t % 4)) / Math.max(c.T * 2.5, 0.3));
        const len = free - sag + wob, top = 0.3 + len;
        rings.forEach((r, i) => { r.position.y = 0.3 + (len * (i + 0.5)) / rings.length; });
        rod.scale.y = len; rod.position.y = 0.3 + len / 2;
        load.position.y = top + 0.35;
        tag.position.set(0, top + 1.2, 0);
        tag.setText(`x = ${(c.x * 100).toFixed(1)} cm · T = ${c.T.toFixed(2)} s`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Pegas memendek 5 cm (0,05 m) saat menahan beban 100 kg. Pakai F = m · g dan F = k · x. Berapa N/m konstanta pegasnya?', preset: { m: 100, k: 19500 }, answer: 19620, tolerance: 0.01, unit: 'N/m', explain: 'F = 100 × 9,81 = 981 N. k = F / x = 981 / 0,05 = 19.620 N/m.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Pegas k = 40.000 N/m menahan 200 kg. Pakai F = m · g lalu x = F / k. Berapa cm pemendekannya?', preset: { m: 200, k: 40000 }, answer: 4.91, tolerance: 0.02, unit: 'cm', explain: 'F = 200 × 9,81 = 1.962 N. x = 1.962 / 40.000 = 0,049 m ≈ 4,91 cm.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Beban 100 kg di atas pegas k = 25.000 N/m. Pakai T = 2π · √(m / k). Berapa detik periode getarannya?', preset: { m: 100, k: 25000 }, answer: 0.397, tolerance: 0.02, unit: 's', explain: 'm / k = 0,004. √0,004 = 0,0632. T = 2π × 0,0632 ≈ 0,397 s, atau ±2,5 getaran per detik.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Pegas diganti dengan yang lebih kaku (k lebih besar), beban sama. Apa yang terjadi?', preset: { k: 50000 }, options: ['Pegas memendek lebih jauh dan getaran lebih lambat', 'Pegas memendek lebih sedikit dan getaran lebih cepat', 'Tidak ada perubahan', 'Pegas memanjang'], answer: 1, explain: 'x = F / k mengecil, dan T = 2π√(m/k) mengecil sehingga getaran lebih cepat (lebih “keras”).' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Di dalam shockbreaker ada komponen selain pegas yang membuat motor tidak terus memantul setelah melewati lubang. Apa itu?', options: ['Peredam berisi oli (damper)', 'Lampu rem', 'Rantai motor', 'Busi'], answer: 0, explain: 'Oli yang dipaksa melewati lubang kecil mengubah energi getaran menjadi panas, sehingga pantulan cepat berhenti.' },
    { stem: 'E', type: 'num', kind: 'Rekayasa', prompt: 'Pegas k = 20.000 N/m ditekan 5 cm (0,05 m) oleh lubang jalan. Pakai E_p = ½ · k · x². Berapa joule energi yang disimpan pegas?', preset: { k: 20000 }, answer: 25, tolerance: 0.01, unit: 'J', explain: 'E_p = ½ × 20.000 × 0,05² = ½ × 20.000 × 0,0025 = 25 J.' },
  ],
};
