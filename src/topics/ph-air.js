import { mat, mesh, ground, label, particles } from '../lib/helpers.js';

const calc = (p) => {
  const H1 = 10 ** -p.pH0, H2 = (H1 * p.V1) / (p.V1 + p.Vw), pH2 = -Math.log10(H2);
  return { H1, H2, pH2, pOH: 14 - pH2 };
};
// Warna indikator universal kira-kira mengikuti pH.
const COLORS = [0xd7263d, 0xe8432b, 0xf07a2b, 0xf7a325, 0xf5d23a, 0xd4e03a, 0x8fd14f, 0x3fbf6f, 0x2fb5a8, 0x2f8fd6, 0x3b5bd6, 0x5a3fd6, 0x7a32c4, 0x8f2ab0, 0x9a1f9e];

export default {
  id: 'ph-air',
  subject: 'kimia',
  fresh: true,
  title: 'pH Air Kolam & Pengenceran',
  tags: ['sehari-hari', 'keberlanjutan'],
  summary: 'Seberapa asam air kolam ikan? Hitung pH dari konsentrasi ion H⁺, lalu lihat bagaimana pengenceran mengubah pH dan warna indikator.',
  story: `
    <p><strong>Studi kasus: Kolam lele Pak Joko.</strong> Setelah musim hujan, ikan lele Pak Joko di Boyolali kurang nafsu makan. Penyuluh perikanan mengukur air kolam dengan kertas indikator: warnanya jingga, pH sekitar 5. Padahal lele hidup nyaman di pH 6,5–8.</p>
    <p>pH adalah ukuran keasaman. Larutan asam mengandung banyak ion hidrogen (H⁺). Karena konsentrasinya bisa sangat kecil (misalnya 0,00001 mol/L), para kimiawan memakai <strong>skala logaritma</strong>: pH = −log[H⁺]. Turun 1 angka pH berarti 10 kali lebih asam.</p>
    <p>Menambah air ke larutan asam membuat jumlah ion H⁺ tersebar di volume yang lebih besar. Ini disebut <strong>pengenceran</strong>, dan jumlah zat terlarutnya tetap: M₁V₁ = M₂V₂.</p>`,
  concept: 'pH = −log[H⁺] &nbsp;·&nbsp; [H⁺] = 10<sup>−pH</sup> &nbsp;·&nbsp; M₁ · V₁ = M₂ · V₂ &nbsp;·&nbsp; pH + pOH = 14',
  conceptNote: '[H⁺] dalam mol/L. Pada pengenceran, V₂ = V₁ + volume air yang ditambahkan. Berlaku pada suhu 25 °C.',
  equations: [
    { f: 'pH = −log[H⁺] &nbsp;·&nbsp; [H⁺] = 10<sup>−pH</sup>', meaning: 'pH adalah “pangkat” konsentrasi ion hidrogen. pH 3 berarti [H⁺] = 10⁻³ = 0,001 mol/L.', symbols: [['pH', 'Derajat keasaman (0–14)', 'tanpa satuan'], ['[H⁺]', 'Konsentrasi ion hidrogen', 'mol/L']] },
    { f: 'M₁ · V₁ = M₂ · V₂', meaning: 'Pengenceran: jumlah zat terlarut sebelum dan sesudah ditambah air tetap sama.', symbols: [['M₁, M₂', 'Konsentrasi sebelum dan sesudah diencerkan', 'mol/L'], ['V₁, V₂', 'Volume sebelum dan sesudah diencerkan', 'mL']] },
    { f: 'pH + pOH = 14', meaning: 'Pada 25 °C, keasaman dan kebasaan saling melengkapi. pH 7 netral, di bawah 7 asam, di atas 7 basa.', symbols: [['pOH', 'Ukuran kebasaan = −log[OH⁻]', 'tanpa satuan']] },
  ],
  params: [
    { key: 'pH0', label: 'pH larutan awal', min: 1, max: 6.5, step: 0.1, value: 3, unit: '' },
    { key: 'V1', label: 'Volume larutan awal', min: 10, max: 500, step: 10, value: 100, unit: 'mL' },
    { key: 'Vw', label: 'Air yang ditambahkan', min: 0, max: 5000, step: 10, value: 900, unit: 'mL' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'pH setelah diencerkan', value: c.pH2, unit: '', digits: 2, main: true },
      { label: '[H⁺] awal', value: c.H1 * 1e6, unit: 'µmol/L', digits: 2 },
      { label: '[H⁺] akhir', value: c.H2 * 1e6, unit: 'µmol/L', digits: 3 },
      { label: 'pOH', value: c.pOH, unit: '', digits: 2 },
      { label: 'Sifat', value: c.pH2 < 6.5 ? 'Asam' : c.pH2 <= 7.5 ? 'Mendekati netral' : 'Basa', unit: '', text: true },
    ];
  },
  view: { camera: [3, 3, 7], target: [0, 1.4, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xc9cfd6, size: 12 });
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, roughness: 0.05, side: THREE.DoubleSide });
    scene.add(mesh(new THREE.CylinderGeometry(1.3, 1.3, 3, 40, 1, true), glass, { y: 1.5, shadow: false }));
    const liq = mesh(new THREE.CylinderGeometry(1.25, 1.25, 1, 40), mat(0xe8432b, { transparent: true, opacity: 0.85 }), { shadow: false });
    scene.add(liq);
    const jug = mesh(new THREE.CylinderGeometry(0.35, 0.45, 0.9, 20), mat(0x93b6ff, { metalness: 0.3 }), { x: 1.8, y: 3.6 });
    jug.rotation.z = 0.9;
    const drops = particles(40, 0x93d0ff, 0.05, 0.8);
    scene.add(jug, drops);
    const tag = label('', { size: 0.42 });
    tag.position.set(0, 3.6, 0);
    scene.add(tag);
    const c1 = new THREE.Color(), c2 = new THREE.Color();
    return {
      update(p, t) {
        const c = calc(p), u = Math.min(1, (t % 6) / 4.5), V = p.V1 + p.Vw * u, H = (10 ** -p.pH0 * p.V1) / V, pH = -Math.log10(H);
        const h = 0.4 + 2.4 * Math.min(1, V / 5500);
        liq.scale.y = h; liq.position.y = h / 2;
        const i = Math.max(0, Math.min(13.99, pH)), a = Math.floor(i);
        liq.material.color.copy(c1.setHex(COLORS[a])).lerp(c2.setHex(COLORS[Math.min(14, a + 1)]), i - a);
        const pouring = p.Vw > 0 && u < 1;
        jug.visible = p.Vw > 0;
        for (let k = 0; k < 40; k++) { const y = (t * 2 + k / 40) % 1; drops.setAt(k, 1.4 - y * 0.6, 3.3 - y * 2.2, 0, pouring ? 1 : 0); }
        drops.instanceMatrix.needsUpdate = true;
        tag.setText(`pH ${pH.toFixed(2)} → akhir ${c.pH2.toFixed(2)}`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Larutan memiliki [H⁺] = 0,001 mol/L (= 10⁻³). Pakai pH = −log[H⁺]. Berapa pH-nya?', preset: { pH0: 3, Vw: 0 }, answer: 3, tolerance: 0.01, unit: '', explain: 'pH = −log(10⁻³) = 3.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Pakai [H⁺] = 10^−pH. Larutan pH 4 mengandung ion H⁺ berapa kali lebih banyak daripada larutan pH 6?', answer: 100, tolerance: 0.01, unit: 'kali', explain: '[H⁺] pH 4 = 10⁻⁴, pH 6 = 10⁻⁶. 10⁻⁴ / 10⁻⁶ = 10² = 100 kali.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: '100 mL larutan pH 3 diencerkan dengan 900 mL air. Pakai [H⁺] = 10^−pH, M₁ · V₁ = M₂ · V₂, lalu pH = −log[H⁺]. Berapa pH akhirnya?', preset: { pH0: 3, V1: 100, Vw: 900 }, answer: 4, tolerance: 0.01, unit: '', explain: '[H⁺]₁ = 10⁻³. [H⁺]₂ = 10⁻³ × 100 / 1.000 = 10⁻⁴. pH = 4. Pengenceran 10 kali menaikkan pH sebesar 1.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Air perasan jeruk nipis memiliki pH sekitar 2. Larutan ini bersifat…', options: ['Asam kuat', 'Netral', 'Basa', 'Garam'], answer: 0, explain: 'pH di bawah 7 asam; makin kecil makin asam. Sabun bersifat basa (pH > 7), air murni netral (pH 7).' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Alat apa yang dipakai penyuluh untuk mengukur pH air kolam dengan cepat dan teliti di lapangan?', options: ['Termometer', 'pH meter digital atau kertas indikator universal', 'Barometer', 'Anemometer'], answer: 1, explain: 'pH meter digital memakai elektroda kaca yang peka terhadap ion H⁺; kertas indikator berubah warna sesuai pH.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Air kolam terlalu asam (pH 5) setelah hujan. Bahan apa yang ditaburkan petambak untuk menaikkan pH secara aman?', options: ['Cuka', 'Kapur pertanian (kalsium karbonat, CaCO₃)', 'Garam dapur', 'Gula pasir'], answer: 1, explain: 'Kapur bersifat basa dan menetralkan asam, sehingga pH naik ke kisaran aman untuk ikan.' },
  ],
};
