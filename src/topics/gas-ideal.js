import { mat, mesh, ground, label, particles } from '../lib/helpers.js';

const R = 8.314;
const calc = (p) => {
  const TK = p.T + 273.15, P = (p.n * R * TK) / (p.V / 1000);
  return { TK, P, kPa: P / 1000, bar: P / 1e5, psi: P / 6894.76 };
};

export default {
  id: 'gas-ideal',
  subject: 'kimia',
  fresh: true,
  title: 'Ban & Tabung Gas: Hukum Gas Ideal',
  tags: ['sehari-hari', 'industri'],
  summary: 'Kenapa tekanan ban naik setelah perjalanan jauh dan tabung gas tidak boleh dijemur? Atur jumlah gas, volume, dan suhu lalu lihat tekanannya.',
  story: `
    <p><strong>Studi kasus: Mudik lewat tol Trans Jawa.</strong> Sebelum berangkat, Pak Hadi memompa ban mobilnya pada pagi hari yang sejuk. Setelah 3 jam di jalan tol yang panas, sensor tekanan ban menunjukkan angka lebih tinggi. Padahal tidak ada udara yang ditambahkan.</p>
    <p>Gas tersusun dari partikel yang terus bergerak dan menabrak dinding wadah. Tabrakan itulah yang kita rasakan sebagai <strong>tekanan</strong>. Makin banyak partikel, makin kecil wadah, atau makin panas gasnya, makin besar tekanannya. Hubungan ini dirangkum dalam <strong>persamaan gas ideal PV = nRT</strong>.</p>
    <p>Rumus gas selalu memakai suhu mutlak dalam <strong>kelvin</strong>: T(K) = T(°C) + 273.</p>`,
  concept: 'P · V = n · R · T &nbsp;·&nbsp; P₁/T₁ = P₂/T₂ (V tetap) &nbsp;·&nbsp; P₁ · V₁ = P₂ · V₂ (T tetap)',
  conceptNote: 'R = 8,314 J/mol·K. V dalam m³ (1 L = 0,001 m³), T dalam kelvin. 1 bar = 100 kPa ≈ 14,5 psi. Tekanan di sini tekanan mutlak.',
  equations: [
    { f: 'P · V = n · R · T', meaning: 'Persamaan gas ideal: tekanan dikali volume sebanding dengan jumlah partikel gas dan suhunya.', symbols: [['P', 'Tekanan gas', 'Pa'], ['V', 'Volume wadah', 'm³'], ['n', 'Jumlah gas', 'mol'], ['R', 'Tetapan gas = 8,314', 'J/mol·K'], ['T', 'Suhu mutlak', 'K']] },
    { f: 'P₁ / T₁ = P₂ / T₂ &nbsp;(V tetap)', meaning: 'Hukum Gay-Lussac: wadah kaku yang dipanaskan tekanannya naik sebanding dengan suhu mutlaknya.', symbols: [['T(K)', 'Suhu dalam kelvin = T(°C) + 273', 'K']] },
    { f: 'P₁ · V₁ = P₂ · V₂ &nbsp;(T tetap)', meaning: 'Hukum Boyle: gas yang dimampatkan menjadi setengah volumenya, tekanannya menjadi dua kali.', symbols: [['P₁, V₁', 'Keadaan awal', 'bar, L'], ['P₂, V₂', 'Keadaan akhir', 'bar, L']] },
  ],
  params: [
    { key: 'n', label: 'Jumlah gas', min: 0.5, max: 20, step: 0.1, value: 2, unit: 'mol' },
    { key: 'V', label: 'Volume wadah', min: 5, max: 50, step: 1, value: 20, unit: 'L' },
    { key: 'T', label: 'Suhu gas', min: 0, max: 80, step: 1, value: 27, unit: '°C' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Tekanan', value: c.kPa, unit: 'kPa', digits: 1, main: true },
      { label: 'Tekanan (bar)', value: c.bar, unit: 'bar', digits: 2 },
      { label: 'Tekanan (psi)', value: c.psi, unit: 'psi', digits: 1 },
      { label: 'Suhu mutlak', value: c.TK, unit: 'K', digits: 1 },
    ];
  },
  view: { camera: [3, 3, 7], target: [0, 1.6, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xc9cfd6, size: 12 });
    scene.add(mesh(new THREE.CylinderGeometry(1.25, 1.25, 4, 40, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.15, roughness: 0.05, side: THREE.DoubleSide }), { y: 2, shadow: false }));
    scene.add(mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.1, 40), mat(0x3a4250, { metalness: 0.6 }), { y: 0.05 }));
    const piston = mesh(new THREE.CylinderGeometry(1.22, 1.22, 0.25, 40), mat(0xd0d6e0, { metalness: 0.8, roughness: 0.3 }));
    const rod = mesh(new THREE.CylinderGeometry(0.12, 0.12, 2, 16), mat(0xd0d6e0, { metalness: 0.8 }));
    scene.add(piston, rod);
    const MAX = 200, gas = particles(MAX, 0x93b6ff, 0.06);
    scene.add(gas);
    const seeds = Array.from({ length: MAX }, (_, i) => [((i * 97) % 100) / 100, ((i * 61) % 100) / 100, ((i * 37) % 100) / 100]);
    const tag = label('', { size: 0.42 });
    scene.add(tag);
    const cool = new THREE.Color(0x93b6ff), warm = new THREE.Color(0xff5a4a);
    let clock = 0;
    return {
      update(p, t, dt) {
        const c = calc(p), h = 0.6 + 3 * ((p.V - 5) / 45), n = Math.round(Math.min(MAX, p.n * 10));
        clock += dt * Math.sqrt(c.TK / 300);
        piston.position.y = 0.1 + h + 0.12; rod.position.y = piston.position.y + 1.1;
        gas.material.color.copy(cool).lerp(warm, p.T / 80);
        const tri = (x) => Math.abs(((x % 2) + 2) % 2 - 1);
        for (let i = 0; i < MAX; i++) { const [a, b, d] = seeds[i], ang = (a + clock * (0.3 + b) * 0.6) * 6.28, rr = 1.1 * Math.sqrt(d); gas.setAt(i, Math.cos(ang) * rr, 0.15 + tri(clock * (0.8 + a) + b * 2) * (h - 0.1), Math.sin(ang) * rr, i < n ? 1 : 0); }
        gas.instanceMatrix.needsUpdate = true;
        tag.position.set(0, piston.position.y + 2.5, 0);
        tag.setText(`${c.kPa.toFixed(0)} kPa · ${c.bar.toFixed(2)} bar · ${c.TK.toFixed(0)} K`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Ban berisi 2 mol udara dengan volume 20 L (0,02 m³) pada 27 °C (300 K). Pakai P = n · R · T / V (R = 8,314). Berapa kPa tekanannya?', preset: { n: 2, V: 20, T: 27 }, answer: 249.4, tolerance: 0.01, unit: 'kPa', explain: 'P = 2 × 8,314 × 300 / 0,02 = 249.420 Pa ≈ 249,4 kPa (±2,5 bar).' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Tekanan ban 250 kPa saat 27 °C (300 K). Setelah perjalanan, suhu udara di ban naik menjadi 57 °C (330 K), volume dianggap tetap. Pakai P₁/T₁ = P₂/T₂. Berapa kPa tekanannya sekarang?', preset: { n: 2, V: 20, T: 57 }, answer: 275, tolerance: 0.01, unit: 'kPa', explain: 'P₂ = P₁ × T₂ / T₁ = 250 × 330 / 300 = 275 kPa. Karena itu ban sebaiknya diukur saat masih dingin.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Gas 2 bar dalam pompa bervolume 10 L ditekan menjadi 4 L pada suhu tetap. Pakai P₁ · V₁ = P₂ · V₂. Berapa bar tekanannya?', answer: 5, tolerance: 0.01, unit: 'bar', explain: 'P₂ = 2 × 10 / 4 = 5 bar.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Dalam rumus gas, suhu 27 °C harus diubah menjadi berapa kelvin?', options: ['27 K', '300 K', '246 K', '0 K'], answer: 1, explain: 'T(K) = 27 + 273 = 300 K. Pada 0 K (−273 °C) partikel gas berhenti bergerak, jadi skala kelvin dimulai dari sana.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Banyak mobil baru memiliki TPMS. Apa fungsinya?', options: ['Mengatur suhu AC', 'Memantau tekanan setiap ban dan memberi peringatan jika terlalu rendah atau tinggi', 'Mengukur sisa bensin', 'Mengunci pintu otomatis'], answer: 1, explain: 'TPMS (Tire Pressure Monitoring System) memakai sensor di dalam ban yang mengirim data tekanan lewat radio.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Mengapa tabung LPG tidak boleh dijemur atau diletakkan dekat sumber panas?', preset: { n: 15, V: 10, T: 80 }, options: ['Agar warnanya tidak pudar', 'Suhu naik membuat tekanan gas di dalam tabung naik (P ∝ T) sehingga katup bisa bocor atau tabung pecah', 'Agar gas tidak berubah warna', 'Karena gas menjadi lebih berat'], answer: 1, explain: 'Wadahnya kaku (V tetap), jadi P₁/T₁ = P₂/T₂: suhu naik, tekanan ikut naik. Tabung dirancang dengan batas tekanan tertentu.' },
  ],
};
