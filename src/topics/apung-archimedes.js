import { mat, mesh, label } from '../lib/helpers.js';

const G = 9.81;
const calc = (p) => {
  const V = (p.m * 1000) / p.rho, d = V / (p.L * p.B);
  return { V, d, FA: (p.m * 1000 * G) / 1e6, free: p.H - d };
};

export default {
  id: 'apung-archimedes',
  subject: 'fisika',
  fresh: true,
  title: 'Kapal Feri & Hukum Archimedes',
  tags: ['industri', 'sehari-hari'],
  summary: 'Kenapa kapal baja ribuan ton bisa mengapung? Hitung gaya apung, volume yang tercelup, dan seberapa dalam lambung kapal masuk ke air.',
  story: `
    <p><strong>Studi kasus: Feri Merak–Bakauheni.</strong> Setiap hari feri ro-ro mengangkut ratusan truk dan mobil menyeberangi Selat Sunda. Nakhoda harus tahu seberapa dalam lambung kapal tenggelam (<em>sarat air</em>) agar kapal tidak kandas di pelabuhan dan tidak kelebihan muatan.</p>
    <p>Kuncinya adalah <strong>hukum Archimedes</strong>: benda yang tercelup di air mendapat gaya ke atas sebesar berat air yang dipindahkannya. Kapal mengapung karena bentuknya berongga, sehingga bisa memindahkan air yang beratnya sama dengan berat kapal dan muatannya.</p>
    <p>Air laut sedikit lebih rapat (±1025 kg/m³) daripada air tawar (1000 kg/m³). Karena itu kapal yang sama tenggelam sedikit lebih dalam saat masuk ke sungai.</p>`,
  concept: 'F<sub>A</sub> = ρ · g · V<sub>celup</sub> &nbsp;·&nbsp; mengapung: F<sub>A</sub> = W = m · g &nbsp;·&nbsp; d = V<sub>celup</sub> / (L · B)',
  conceptNote: 'Lambung kapal dimodelkan sebagai kotak dengan panjang L dan lebar B. g = 9,81 m/s².',
  equations: [
    { f: 'F<sub>A</sub> = ρ · g · V<sub>celup</sub>', meaning: 'Gaya apung sama dengan berat air yang dipindahkan oleh bagian benda yang tercelup.', symbols: [['F<sub>A</sub>', 'Gaya apung (gaya ke atas)', 'N'], ['ρ', 'Massa jenis air (tawar 1000, laut 1025)', 'kg/m³'], ['V<sub>celup</sub>', 'Volume bagian kapal yang berada di bawah air', 'm³']] },
    { f: 'Mengapung: F<sub>A</sub> = W = m · g &nbsp;→&nbsp; V<sub>celup</sub> = m / ρ', meaning: 'Saat mengapung diam, gaya apung tepat menahan berat kapal. Jadi volume tercelup = massa kapal dibagi massa jenis air.', symbols: [['W', 'Berat kapal dan muatan', 'N'], ['m', 'Massa kapal dan muatan', 'kg']] },
    { f: 'd = V<sub>celup</sub> / (L · B) &nbsp;·&nbsp; lambung bebas = H − d', meaning: 'Sarat air d adalah kedalaman lambung yang tenggelam. Sisa tinggi lambung di atas air (lambung bebas) harus cukup agar ombak tidak masuk.', symbols: [['d', 'Sarat air (kedalaman tercelup)', 'm'], ['L, B', 'Panjang dan lebar lambung', 'm'], ['H', 'Tinggi lambung', 'm']] },
  ],
  params: [
    { key: 'm', label: 'Massa kapal + muatan', min: 500, max: 8000, step: 50, value: 3000, unit: 'ton' },
    { key: 'L', label: 'Panjang lambung', min: 40, max: 120, step: 1, value: 100, unit: 'm' },
    { key: 'B', label: 'Lebar lambung', min: 10, max: 25, step: 0.5, value: 20, unit: 'm' },
    { key: 'H', label: 'Tinggi lambung', min: 2, max: 15, step: 0.5, value: 8, unit: 'm' },
    { key: 'rho', label: 'Jenis air', type: 'select', value: 1025, options: [{ value: 1025, label: 'Air laut (1025 kg/m³)' }, { value: 1000, label: 'Air tawar/sungai (1000 kg/m³)' }] },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Sarat air (d)', value: c.d, unit: 'm', digits: 2, main: true },
      { label: 'Gaya apung', value: c.FA, unit: 'MN', digits: 2 },
      { label: 'Volume tercelup', value: c.V, unit: 'm³', digits: 0 },
      { label: 'Lambung bebas', value: c.free, unit: 'm', digits: 2 },
      { label: 'Status', value: c.free <= 0 ? 'Tenggelam!' : c.free < 1 ? 'Berbahaya (lambung bebas < 1 m)' : 'Aman', unit: '', text: true },
    ];
  },
  view: { camera: [10, 7, 14], target: [0, 0.5, 0] },
  scene({ THREE, scene }) {
    const water = mesh(new THREE.BoxGeometry(40, 4, 24), new THREE.MeshStandardMaterial({ color: 0x2a6fb0, transparent: true, opacity: 0.55, roughness: 0.2 }), { y: -2, shadow: false });
    scene.add(water);
    const ship = new THREE.Group();
    const hull = mesh(new THREE.BoxGeometry(1, 1, 1), mat(0xe8eef9, { metalness: 0.3 }));
    const stripe = mesh(new THREE.BoxGeometry(1.002, 0.06, 1.002), mat(0xff5a4a));
    const bridge = mesh(new THREE.BoxGeometry(1, 1, 1), mat(0x93b6ff, { metalness: 0.3 }));
    ship.add(hull, stripe, bridge);
    const boxes = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.45, 0.4), mat(0xffa36b), 60);
    ship.add(boxes);
    scene.add(ship);
    const dm = new THREE.Object3D();
    const tag = label('', { size: 0.5 });
    scene.add(tag);
    return {
      update(p, t) {
        const c = calc(p), s = 10 / 120, L = p.L * s, B = p.B * s, H = p.H * s * 1.4, d = Math.min(c.d, p.H + 0.5) * s * 1.4;
        hull.scale.set(L, H, B); hull.position.y = H / 2;
        stripe.scale.set(L, 1, B); stripe.position.y = Math.min(d, H);
        bridge.scale.set(L * 0.18, H * 0.6, B * 0.8); bridge.position.set(-L * 0.35, H + H * 0.3, 0);
        const n = Math.min(60, Math.round(p.m / 130));
        for (let i = 0; i < 60; i++) {
          dm.position.set(-L * 0.18 + (i % 10) * (L * 0.06), H + 0.23 + Math.floor(i / 30) * 0.46, -B * 0.35 + (Math.floor(i / 10) % 3) * (B * 0.35));
          dm.scale.setScalar(i < n ? 1 : 0); dm.updateMatrix(); boxes.setMatrixAt(i, dm.matrix);
        }
        boxes.instanceMatrix.needsUpdate = true;
        ship.position.y = -d + 0.04 * Math.sin(t * 1.5);
        ship.rotation.z = 0.01 * Math.sin(t * 1.1);
        tag.position.set(0, H + 2.2 - d, 0);
        tag.setText(c.free <= 0 ? 'Tenggelam!' : `sarat ${c.d.toFixed(2)} m · bebas ${c.free.toFixed(2)} m`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Feri bermassa total 3.000 ton mengapung diam. Pakai F_A = W = m · g (g = 9,81). Berapa MN gaya apungnya?', preset: { m: 3000 }, answer: 29.43, tolerance: 0.01, unit: 'MN', explain: 'F_A = 3.000.000 × 9,81 = 29.430.000 N = 29,43 MN.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Kapal 2.050 ton mengapung di air laut (ρ = 1025 kg/m³). Pakai V_celup = m / ρ. Berapa m³ volume yang tercelup?', preset: { m: 2050, rho: 1025 }, answer: 2000, tolerance: 0.01, unit: 'm³', explain: 'V = 2.050.000 / 1025 = 2.000 m³.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Feri 4.000 ton (L = 100 m, B = 20 m) berlayar di sungai (ρ = 1000). Pakai V_celup = m / ρ lalu d = V_celup / (L · B). Berapa meter sarat airnya?', preset: { m: 4000, L: 100, B: 20, rho: 1000 }, answer: 2, tolerance: 0.01, unit: 'm', explain: 'V = 4.000.000 / 1000 = 4.000 m³. d = 4.000 / (100 × 20) = 2 m.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Kapal yang sama berlayar dari laut masuk ke sungai (air tawar). Apa yang terjadi pada sarat airnya?', preset: { rho: 1000 }, options: ['Kapal naik sedikit lebih tinggi', 'Kapal tenggelam sedikit lebih dalam karena air tawar kurang rapat', 'Tidak berubah sama sekali', 'Kapal langsung tenggelam'], answer: 1, explain: 'V_celup = m / ρ. ρ lebih kecil → volume tercelup lebih besar → sarat lebih dalam. Coba ganti jenis air di simulasi.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Di lambung kapal ada garis tanda yang disebut garis Plimsoll (load line). Apa fungsinya?', options: ['Hiasan nama kapal', 'Menandai batas sarat air maksimum yang aman untuk berbagai jenis air dan musim', 'Tempat menambatkan tali', 'Penanda kecepatan kapal'], answer: 1, explain: 'Jika garis Plimsoll tenggelam, kapal kelebihan muatan. Tandanya berbeda untuk air laut, air tawar, dan musim.' },
    { stem: 'E', type: 'num', kind: 'Rekayasa', prompt: 'Ponton (L = 50 m, B = 10 m, tinggi H = 3 m) di air tawar harus punya lambung bebas minimal 1 m, jadi d maksimal 2 m. Pakai d = V_celup / (L · B) dan V_celup = m / ρ. Berapa ton muatan total maksimumnya?', preset: { L: 50, B: 10, H: 3, rho: 1000, m: 1000 }, answer: 1000, tolerance: 0.01, unit: 'ton', explain: 'V maks = 2 × 50 × 10 = 1.000 m³. m = ρ · V = 1000 × 1.000 = 1.000.000 kg = 1.000 ton.' },
  ],
};
