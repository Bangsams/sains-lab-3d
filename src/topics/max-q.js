import { mat, mesh, ground, label, particles } from '../lib/helpers.js';

const RHO0 = 1.225, HS = 8.5;
const calc = (p) => {
  const rho = RHO0 * Math.exp(-p.h / HS), q = 0.5 * rho * p.v * p.v;
  return { rho, q, kPa: q / 1000 };
};

export default {
  id: 'max-q',
  subject: 'aerospace',
  fresh: true,
  title: 'Max-Q: Tekanan Udara Saat Roket Menembus Atmosfer',
  tags: ['industri'],
  summary: 'Roket makin cepat tetapi udara makin tipis. Hitung tekanan dinamis dan temukan titik Max-Q, saat badan roket menerima beban aerodinamis terbesar.',
  story: `
    <p><strong>Studi kasus: Satu menit setelah lepas landas.</strong> Dalam siaran peluncuran sering terdengar pengumuman “Max-Q”. Itu adalah detik ketika badan roket menerima tekanan udara paling besar, biasanya sekitar satu menit setelah lepas landas pada ketinggian ±11–14 km.</p>
    <p>Tekanan udara yang menghantam roket disebut <strong>tekanan dinamis q</strong>. Besarnya bergantung pada kerapatan udara dan kuadrat kecepatan. Di dekat tanah roket masih lambat; di ketinggian roket sangat cepat tetapi udaranya sangat tipis. Di antaranya ada puncak: <strong>Max-Q</strong>.</p>
    <p>Kerapatan udara turun hampir secara eksponensial terhadap ketinggian, dengan “tinggi skala” sekitar 8,5 km: setiap naik 8,5 km, udara menjadi ±2,7 kali lebih tipis.</p>`,
  concept: 'q = ½ · ρ · v² &nbsp;·&nbsp; ρ(h) = ρ₀ · e<sup>−h/H</sup>',
  conceptNote: 'ρ₀ = 1,225 kg/m³ (kerapatan udara di permukaan laut), H = 8,5 km. q dalam pascal (Pa); 1 kPa = 1000 Pa.',
  equations: [
    { f: 'q = ½ · ρ · v²', meaning: 'Tekanan dinamis: “dorongan” udara ke badan roket. Kecepatan 2× membuat q menjadi 4×.', symbols: [['q', 'Tekanan dinamis', 'Pa'], ['ρ', 'Kerapatan udara', 'kg/m³'], ['v', 'Kecepatan roket', 'm/s']] },
    { f: 'ρ(h) = ρ₀ · e<sup>−h/H</sup>', meaning: 'Kerapatan udara pada ketinggian h. Setiap naik sejauh H, kerapatan dibagi e (±2,718).', symbols: [['ρ₀', 'Kerapatan di permukaan laut = 1,225', 'kg/m³'], ['h', 'Ketinggian', 'km'], ['H', 'Tinggi skala atmosfer = 8,5', 'km']] },
  ],
  params: [
    { key: 'h', label: 'Ketinggian', min: 0, max: 40, step: 0.5, value: 11, unit: 'km' },
    { key: 'v', label: 'Kecepatan roket', min: 0, max: 1500, step: 10, value: 450, unit: 'm/s' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Tekanan dinamis q', value: c.kPa, unit: 'kPa', digits: 2, main: true },
      { label: 'Kerapatan udara', value: c.rho, unit: 'kg/m³', digits: 3 },
      { label: 'Udara dibanding permukaan', value: (c.rho / RHO0) * 100, unit: '%', digits: 1 },
      { label: 'Status struktur', value: c.kPa > 35 ? 'Melebihi batas desain (35 kPa)!' : c.kPa > 25 ? 'Mendekati Max-Q' : 'Aman', unit: '', text: true },
    ];
  },
  view: { camera: [8, 5, 12], target: [0, 4, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xc9cfd6, size: 20 });
    for (let i = 0; i < 8; i++) scene.add(mesh(new THREE.CylinderGeometry(7, 7, 0.02, 40), new THREE.MeshBasicMaterial({ color: 0x8fc8ff, transparent: true, opacity: 0.12 * Math.exp(-i / 2) }), { y: 0.5 + i * 1.1, shadow: false }));
    const rocket = new THREE.Group(), white = mat(0xf2f2f2, { metalness: 0.2 });
    rocket.add(mesh(new THREE.CylinderGeometry(0.35, 0.35, 3, 24), white, { y: 1.5 }), mesh(new THREE.ConeGeometry(0.35, 0.9, 24), white, { y: 3.45 }));
    const shock = mesh(new THREE.ConeGeometry(0.9, 2.2, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd6a0, transparent: true, opacity: 0, side: THREE.DoubleSide }), { y: 3.1, shadow: false });
    rocket.add(shock);
    scene.add(rocket);
    const flame = particles(80, 0xffa040, 0.1, 0.85);
    scene.add(flame);
    const tag = label('', { size: 0.42 });
    scene.add(tag);
    return {
      update(p, t) {
        const c = calc(p), y = 0.3 + (p.h / 40) * 8;
        rocket.position.y = y;
        shock.material.opacity = Math.min(0.75, c.kPa / 45);
        shock.scale.setScalar(1 + 0.03 * Math.sin(t * 30) * (c.kPa / 35));
        for (let i = 0; i < 80; i++) { const u = (t * 2.2 + i / 80) % 1; flame.setAt(i, Math.cos(i * 2.4) * u * 0.3, y - u * (0.6 + p.v / 600), Math.sin(i * 2.4) * u * 0.3, p.v > 0 ? 1 - u * 0.7 : 0); }
        flame.instanceMatrix.needsUpdate = true;
        tag.position.set(1.8, y + 4, 0);
        tag.setText(`q = ${c.kPa.toFixed(1)} kPa · ρ = ${c.rho.toFixed(3)}`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Roket melaju 100 m/s di dekat permukaan laut (ρ = 1,225 kg/m³). Pakai q = ½ · ρ · v². Berapa kPa tekanan dinamisnya?', preset: { h: 0, v: 100 }, answer: 6.13, tolerance: 0.02, unit: 'kPa', explain: 'q = ½ × 1,225 × 100² = 6.125 Pa ≈ 6,13 kPa.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Pakai ρ(h) = ρ₀ · e^(−h/H) dengan ρ₀ = 1,225 dan H = 8,5 km. Berapa kerapatan udara pada ketinggian 8,5 km? (e ≈ 2,718)', preset: { h: 8.5 }, answer: 0.451, tolerance: 0.02, unit: 'kg/m³', explain: 'ρ = 1,225 × e⁻¹ = 1,225 / 2,718 ≈ 0,451 kg/m³, sekitar 37% kerapatan di permukaan.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Pada ketinggian yang sama, kecepatan roket naik dari 300 m/s menjadi 600 m/s. Pakai q = ½ · ρ · v². Tekanan dinamisnya menjadi berapa kali?', preset: { h: 11, v: 600 }, answer: 4, tolerance: 0.01, integer: true, unit: 'kali', explain: 'q ∝ v². Kecepatan 2× → q = 2² = 4 kali.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Mengapa tekanan dinamis punya titik puncak (Max-Q) lalu turun lagi walaupun roket terus makin cepat?', options: ['Karena mesin dimatikan', 'Karena udara menipis secara eksponensial lebih cepat daripada kenaikan v², sehingga q akhirnya turun', 'Karena roket berbalik arah', 'Karena gravitasi bertambah'], answer: 1, explain: 'Awalnya kenaikan v² lebih besar, jadi q naik. Di ketinggian, ρ turun sangat cepat sehingga hasil kalinya mengecil.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Saat mendekati Max-Q, banyak roket seperti Falcon 9…', options: ['Membuka parasut', 'Menurunkan gaya dorong mesin sementara (throttle down) agar struktur tidak terlalu tertekan', 'Menambah kecepatan maksimal', 'Melepas satelit'], answer: 1, explain: 'Mengurangi kecepatan sejenak menurunkan q. Setelah melewati Max-Q, mesin kembali ke daya penuh.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Mengapa ujung roket (nose cone) dan pelindung muatan (fairing) dirancang runcing dan mulus?', options: ['Agar tampak keren', 'Untuk mengurangi hambatan dan beban aerodinamis saat menembus udara dengan cepat', 'Agar lebih berat', 'Untuk menampung bahan bakar'], answer: 1, explain: 'Bentuk aerodinamis memperkecil gaya udara pada roket, terutama di sekitar Max-Q, sehingga struktur bisa lebih ringan.' },
  ],
};
