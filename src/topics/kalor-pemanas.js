import { mat, mesh, ground, label, particles } from '../lib/helpers.js';

const C_AIR = 4200, TARIF = 1445;
const calc = (p) => {
  const Q = p.m * C_AIR * (p.T1 - p.T0), t = Q / ((p.eta / 100) * p.P), kwh = (p.P * t) / 3.6e6;
  return { Q, t, kwh, biaya: kwh * TARIF };
};

export default {
  id: 'kalor-pemanas',
  subject: 'fisika',
  fresh: true,
  title: 'Pemanas Air & Kalor',
  tags: ['sehari-hari', 'energi'],
  summary: 'Berapa lama dan berapa biaya merebus air atau memanaskan air mandi? Hitung kalor, waktu pemanasan, dan pengaruh efisiensi pemanas.',
  story: `
    <p><strong>Studi kasus: Kedai kopi dan water heater kos.</strong> Mas Bayu membuka kedai kopi tubruk dan merebus air dengan ketel listrik setiap pagi. Di kosnya, pemilik kos ingin memasang water heater 30 liter. Keduanya bertanya: berapa lama air panasnya siap, dan berapa tagihan listriknya?</p>
    <p>Energi panas yang dibutuhkan disebut <strong>kalor</strong>. Besarnya bergantung pada massa air, kenaikan suhu, dan <em>kalor jenis</em> air: 4200 joule untuk menaikkan 1 kg air sebesar 1 °C. Air butuh kalor jauh lebih banyak daripada minyak atau logam, sehingga lambat panas dan lambat dingin.</p>
    <p>Tidak semua listrik masuk ke air; sebagian bocor ke udara. Bagian yang benar-benar dipakai disebut <strong>efisiensi</strong> pemanas.</p>`,
  concept: 'Q = m · c · ΔT &nbsp;·&nbsp; t = Q / (η · P) &nbsp;·&nbsp; E = P · t',
  conceptNote: 'c air = 4200 J/kg·°C. 1 liter air ≈ 1 kg. 1 kWh = 3.600.000 J. Tarif listrik ±Rp 1.445/kWh.',
  equations: [
    { f: 'Q = m · c · ΔT', meaning: 'Kalor yang dibutuhkan untuk menaikkan suhu benda.', symbols: [['Q', 'Kalor', 'J'], ['m', 'Massa air', 'kg'], ['c', 'Kalor jenis air = 4200', 'J/kg·°C'], ['ΔT', 'Kenaikan suhu = T_akhir − T_awal', '°C']] },
    { f: 't = Q / (η · P)', meaning: 'Waktu pemanasan. Pemanas berdaya besar dan efisien memanaskan lebih cepat.', symbols: [['t', 'Waktu pemanasan', 's'], ['η', 'Efisiensi pemanas', '%'], ['P', 'Daya listrik pemanas', 'W']] },
    { f: 'E = P · t &nbsp;·&nbsp; Biaya = E<sub>kWh</sub> × tarif', meaning: 'Energi listrik yang ditagih PLN selama pemanas menyala.', symbols: [['E', 'Energi listrik', 'J atau kWh']] },
  ],
  params: [
    { key: 'm', label: 'Massa air', min: 0.5, max: 50, step: 0.5, value: 2, unit: 'kg' },
    { key: 'T0', label: 'Suhu awal', min: 10, max: 40, step: 1, value: 27, unit: '°C' },
    { key: 'T1', label: 'Suhu akhir', min: 40, max: 100, step: 1, value: 100, unit: '°C' },
    { key: 'P', label: 'Daya pemanas', min: 300, max: 3000, step: 50, value: 1000, unit: 'W' },
    { key: 'eta', label: 'Efisiensi pemanas', min: 50, max: 100, step: 1, value: 80, unit: '%' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Waktu pemanasan', value: c.t / 60, unit: 'menit', digits: 1, main: true },
      { label: 'Kalor dibutuhkan', value: c.Q / 1000, unit: 'kJ', digits: 0 },
      { label: 'Energi listrik', value: c.kwh, unit: 'kWh', digits: 3 },
      { label: 'Biaya sekali panas', value: c.biaya, unit: 'Rp', digits: 0 },
    ];
  },
  view: { camera: [3.5, 3.5, 6], target: [0, 1.3, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xc9bfb0, size: 12 });
    scene.add(mesh(new THREE.BoxGeometry(2.6, 0.5, 2.6), mat(0x3a4250, { metalness: 0.5 }), { y: 0.25 }));
    const coil = mesh(new THREE.TorusGeometry(0.8, 0.08, 10, 40), mat(0x552211, { emissive: 0x000000 }), { y: 0.55 });
    coil.rotation.x = Math.PI / 2;
    const pot = mesh(new THREE.CylinderGeometry(1.1, 1, 1.8, 40, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xdfe8ff, metalness: 0.7, roughness: 0.25, side: THREE.DoubleSide }), { y: 1.5 });
    const water = mesh(new THREE.CylinderGeometry(1.02, 0.95, 1.4, 40), mat(0x3a8fd6, { transparent: true, opacity: 0.85 }), { y: 1.35, shadow: false });
    const bubbles = particles(80, 0xffffff, 0.05, 0.8), steam = particles(60, 0xffffff, 0.12, 0.25);
    scene.add(coil, pot, water, bubbles, steam);
    const tag = label('', { size: 0.4 });
    tag.position.set(0, 3.4, 0);
    scene.add(tag);
    const cold = new THREE.Color(0x3a8fd6), hot = new THREE.Color(0xff5a4a);
    return {
      update(p, t) {
        const c = calc(p), cyc = 8, u = Math.min(1, (t % cyc) / (cyc * 0.8)), T = p.T0 + (p.T1 - p.T0) * u, heat = (T - 10) / 90;
        water.material.color.copy(cold).lerp(hot, Math.max(0, Math.min(1, heat)));
        coil.material.emissive.setHex(u < 1 ? 0xff5500 : 0x000000);
        const boil = T >= 95 ? 1 : T >= 70 ? 0.4 : 0;
        for (let i = 0; i < 80; i++) { const y = ((t * 0.8 + i * 0.137) % 1); bubbles.setAt(i, Math.cos(i * 2.4) * 0.8 * ((i * 0.37) % 1), 0.7 + y * 1.3, Math.sin(i * 2.4) * 0.8 * ((i * 0.37) % 1), i < 80 * boil ? 1 : 0); }
        for (let i = 0; i < 60; i++) { const y = ((t * 0.3 + i / 60) % 1); steam.setAt(i, Math.cos(i * 1.7) * (0.3 + y), 2.4 + y * 1.6, Math.sin(i * 1.7) * (0.3 + y), i < 60 * boil ? 1 - y : 0); }
        bubbles.instanceMatrix.needsUpdate = steam.instanceMatrix.needsUpdate = true;
        tag.setText(`${T.toFixed(0)} °C · siap dalam ${(c.t / 60).toFixed(1)} menit`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: '1 kg air dipanaskan dari 25 °C sampai 100 °C. Pakai Q = m · c · ΔT (c = 4200). Berapa kJ kalor yang dibutuhkan?', preset: { m: 1, T0: 25, T1: 100 }, answer: 315, tolerance: 0.01, unit: 'kJ', explain: 'Q = 1 × 4200 × 75 = 315.000 J = 315 kJ.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Kalor 315.000 J diberikan oleh ketel 1.500 W dengan efisiensi 100%. Pakai t = Q / (η · P). Berapa detik waktunya?', preset: { m: 1, T0: 25, T1: 100, P: 1500, eta: 100 }, answer: 210, tolerance: 0.01, unit: 's', explain: 't = 315.000 / (1 × 1.500) = 210 s = 3,5 menit.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Water heater kos berisi 30 kg air, dipanaskan dari 25 °C ke 45 °C oleh pemanas 2.000 W berefisiensi 90%. Pakai Q = m · c · ΔT lalu t = Q / (η · P). Berapa menit waktunya?', preset: { m: 30, T0: 25, T1: 45, P: 2000, eta: 90 }, answer: 23.3, tolerance: 0.02, unit: 'menit', explain: 'Q = 30 × 4200 × 20 = 2.520.000 J. t = 2.520.000 / (0,9 × 2.000) = 1.400 s ≈ 23,3 menit.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Mengapa memanaskan air butuh energi jauh lebih banyak daripada memanaskan minyak goreng dengan massa sama?', options: ['Karena air lebih berat', 'Karena kalor jenis air sangat besar (±4200 J/kg·°C), lebih dari dua kali minyak', 'Karena minyak tidak bisa panas', 'Karena air mengandung garam'], answer: 1, explain: 'Kalor jenis tinggi membuat air lambat panas dan lambat dingin. Itulah sebabnya laut membuat iklim pantai lebih sejuk.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Pemanas air tenaga surya (solar water heater) di atap rumah bekerja dengan cara…', options: ['Mengubah cahaya menjadi listrik lalu memanaskan air', 'Kolektor berwarna gelap menyerap panas matahari dan memanaskan air yang mengalir di pipanya', 'Membakar gas di atap', 'Memakai es untuk mendinginkan air'], answer: 1, explain: 'Permukaan gelap menyerap panas; air panas naik ke tangki berinsulasi tanpa perlu listrik.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Insinyur ingin water heater lebih hemat listrik tanpa mengurangi air panas. Langkah paling tepat adalah…', preset: { eta: 95 }, options: ['Mengecat tangki warna terang', 'Menambah lapisan isolasi tangki agar panas tidak bocor (efisiensi naik)', 'Menaikkan suhu target ke 100 °C', 'Memakai kabel lebih panjang'], answer: 1, explain: 't = Q / (η · P): efisiensi lebih tinggi berarti listrik lebih sedikit untuk kalor yang sama.' },
  ],
};
