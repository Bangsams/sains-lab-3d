import { mat, mesh, label } from '../lib/helpers.js';

const BODIES = [
  { name: 'Bulan', GM: 4902.8, R: 1737.4, col: 0xbdbdbd },
  { name: 'Mars', GM: 42828, R: 3389.5, col: 0xc1440e },
  { name: 'Bumi', GM: 398600, R: 6371, col: 0x2a6fb0 },
  { name: 'Jupiter', GM: 126686534, R: 69911, col: 0xd8a777 },
];
const calc = (p) => {
  const b = BODIES[p.body], r = b.R + p.h, vc = Math.sqrt(b.GM / r);
  return { b, r, vc, ve: Math.SQRT2 * vc, g: (b.GM / b.R ** 2) * 1000 };
};
const fate = (p, c) => (p.v >= c.ve ? 'Lepas ke luar angkasa' : p.v >= c.vc * 0.995 ? 'Mengorbit' : 'Jatuh kembali');

export default {
  id: 'kecepatan-lepas',
  subject: 'aerospace',
  fresh: true,
  title: 'Kecepatan Lepas Antarplanet',
  tags: ['industri'],
  summary: 'Seberapa cepat roket harus melaju untuk mengorbit atau lepas dari Bulan, Mars, Bumi, dan Jupiter? Luncurkan dan lihat lintasannya.',
  story: `
    <p><strong>Cerita: Misi pulang dari Bulan.</strong> Roket Saturn V setinggi 110 m dibutuhkan untuk berangkat dari Bumi, tetapi untuk pulang dari Bulan astronaut Apollo hanya memakai modul kecil setinggi beberapa meter. Kenapa?</p>
    <p>Jawabannya ada di <strong>kecepatan lepas</strong>: kecepatan minimum agar benda terbang menjauh dan tidak pernah jatuh kembali. Makin besar massa planet dan makin kecil jari-jarinya, makin besar kecepatan lepasnya.</p>
    <p>Jika kecepatan mendatar roket berada di antara kecepatan orbit dan kecepatan lepas, roket akan <em>mengorbit</em> dengan lintasan elips.</p>`,
  concept: 'v<sub>orbit</sub> = √(GM / r) &nbsp;·&nbsp; v<sub>lepas</sub> = √(2GM / r) = √2 · v<sub>orbit</sub>',
  conceptNote: 'Simulasi meluncurkan roket mendatar dari ketinggian h, tanpa atmosfer. GM dalam km³/s², r = R + h.',
  equations: [
    { f: 'v<sub>lepas</sub> = √(2GM / r)', meaning: 'Kecepatan minimum agar energi gerak roket cukup untuk melawan tarikan gravitasi sampai tak terhingga.', symbols: [['GM', 'Konstanta gravitasi × massa planet', 'km³/s²'], ['r', 'Jarak dari pusat planet = R + h', 'km']] },
    { f: 'v<sub>orbit</sub> = √(GM / r)', meaning: 'Kecepatan mendatar agar roket terus “jatuh” mengelilingi planet pada lingkaran.', symbols: [['v<sub>orbit</sub>', 'Kecepatan orbit lingkaran', 'km/s']] },
    { f: 'g = GM / R² &nbsp;·&nbsp; W = m · g', meaning: 'Percepatan gravitasi di permukaan planet, dan berat benda bermassa m di sana.', symbols: [['g', 'Gravitasi permukaan', 'm/s²'], ['R', 'Jari-jari planet', 'km'], ['W', 'Berat', 'N']] },
  ],
  params: [
    { key: 'body', label: 'Benda langit', type: 'select', value: 2, options: BODIES.map((b, i) => ({ value: i, label: b.name })) },
    { key: 'h', label: 'Ketinggian peluncuran', min: 0, max: 2000, step: 10, value: 0, unit: 'km' },
    { key: 'v', label: 'Kecepatan mendatar roket', min: 0, max: 70, step: 0.1, value: 8, unit: 'km/s' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Kecepatan lepas', value: c.ve, unit: 'km/s', digits: 2, main: true },
      { label: 'Kecepatan orbit', value: c.vc, unit: 'km/s', digits: 2 },
      { label: 'Gravitasi permukaan', value: c.g, unit: 'm/s²', digits: 2 },
      { label: 'Berat astronaut 80 kg', value: 80 * c.g, unit: 'N', digits: 0 },
      { label: 'Nasib roket', value: fate(p, c), unit: '', text: true },
    ];
  },
  view: { camera: [0, 9, 14], target: [0, 0, 0] },
  scene({ THREE, scene }) {
    const planet = mesh(new THREE.SphereGeometry(2, 64, 32), mat(0x2a6fb0, { roughness: 0.85 }));
    const halo = mesh(new THREE.SphereGeometry(2.12, 48, 24), new THREE.MeshBasicMaterial({ color: 0x8fc8ff, transparent: true, opacity: 0.12 }), { shadow: false });
    const path = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xf5d76e }));
    const rocket = mesh(new THREE.ConeGeometry(0.12, 0.4, 12), mat(0xffffff, { emissive: 0x666666 }));
    const head = label('', { size: 0.5 });
    head.position.set(0, 3.4, 0);
    const starPos = Array.from({ length: 1500 }, (_, i) => (((i * 7919) % 1000) / 1000 - 0.5) * 200);
    const stars = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3)), new THREE.PointsMaterial({ color: 0x9aa7b4, size: 0.4 }));
    scene.add(planet, halo, path, rocket, head, stars);
    const up = new THREE.Vector3(0, 1, 0);
    let key = '', pts = [], ix = 0;
    return {
      update(p, t, dt) {
        const c = calc(p), k = `${p.body}|${p.h}|${p.v}`;
        if (k !== key) {
          key = k;
          planet.material.color.setHex(c.b.col);
          // Lintasan kerucut (conic) untuk peluncuran mendatar: r(θ) = p / (1 + e·cos θ)
          const semi = (c.r * c.r * p.v * p.v) / c.b.GM, e = (c.r * p.v * p.v) / c.b.GM - 1, S = 2.2 / c.b.R;
          pts = [];
          for (let i = 0; i <= 720; i++) {
            const th = (i / 720) * 2 * Math.PI, den = 1 + e * Math.cos(th);
            if (den <= 1e-6) break;
            const rr = semi / den;
            if (i > 0 && rr < c.b.R * 0.995) { pts.push(new THREE.Vector3(Math.cos(th) * 2.2, 0, -Math.sin(th) * 2.2)); break; }
            if (rr * S > 14) break;
            pts.push(new THREE.Vector3(Math.cos(th) * rr * S, 0, -Math.sin(th) * rr * S));
          }
          if (pts.length < 2) pts = [new THREE.Vector3(c.r * S, 0, 0), new THREE.Vector3(2.2, 0, 0)];
          path.geometry.dispose(); path.geometry = new THREE.BufferGeometry().setFromPoints(pts);
          ix = 0;
          head.setText(`${c.b.name} · v lepas ${c.ve.toFixed(1)} km/s · ${fate(p, c).toLowerCase()}`);
        }
        ix = (ix + dt * 60) % (pts.length + 30);
        const a = pts[Math.min(pts.length - 1, Math.floor(ix))], b = pts[Math.min(pts.length - 1, Math.floor(ix) + 1)];
        rocket.position.copy(a);
        if (b && !b.equals(a)) rocket.quaternion.setFromUnitVectors(up, b.clone().sub(a).normalize());
        planet.rotation.y += dt * 0.1;
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Hitung kecepatan lepas dari permukaan Bumi (GM = 398.600 km³/s², R = 6.371 km).', preset: { body: 2, h: 0, v: 11.2 }, answer: 11.2, tolerance: 0.02, unit: 'km/s', explain: 'v = √(2 × 398.600 / 6.371) = √125,1 ≈ 11,2 km/s, atau sekitar 40.000 km/jam.' },
    { stem: 'S', type: 'order', kind: 'Analisis', prompt: 'Urutkan benda langit dari kecepatan lepas TERKECIL ke TERBESAR. Cek dengan memilih tiap benda di simulasi.', preset: { body: 0 }, items: ['Bulan', 'Mars', 'Bumi', 'Jupiter'], explain: 'Bulan ±2,4 km/s, Mars ±5,0 km/s, Bumi ±11,2 km/s, Jupiter ±60 km/s. Karena itu modul Apollo yang kecil cukup untuk lepas landas dari Bulan.' },
    { stem: 'S', type: 'tf', kind: 'Konsep', prompt: 'Roket yang lebih berat membutuhkan kecepatan lepas yang lebih besar.', preset: {}, answer: false, explain: 'Massa roket tidak ada dalam rumus v = √(2GM/r). Roket berat butuh lebih banyak energi dan bahan bakar, tetapi kecepatan targetnya sama.' },
    { stem: 'E', type: 'match', kind: 'Simulasi', prompt: 'Roket diluncurkan mendatar dari permukaan Bumi (tanpa atmosfer). Pasangkan kecepatannya dengan nasibnya. Coba di simulasi!', preset: { body: 2, h: 0, v: 5 }, pairs: [['5 km/s', 'Jatuh kembali ke Bumi'], ['7,9 km/s', 'Mengorbit melingkar dekat permukaan'], ['9,5 km/s', 'Mengorbit dengan lintasan elips lonjong'], ['11,5 km/s', 'Lepas dari Bumi selamanya']], explain: 'v orbit Bumi ≈ 7,9 km/s dan v lepas ≈ 11,2 km/s. Di antara keduanya, orbit berbentuk elips yang makin lonjong.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Astronaut bermassa 80 kg mendarat di Mars (GM = 42.828 km³/s², R = 3.389,5 km, sehingga g ≈ 3,73 m/s²). Berapa newton beratnya di Mars?', preset: { body: 1, h: 0 }, answer: 298, tolerance: 0.02, unit: 'N', explain: 'W = m × g = 80 × 3,73 ≈ 298 N, kira-kira 38% dari beratnya di Bumi (785 N). Massanya tetap 80 kg.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Banyak bandar antariksa dibangun dekat khatulistiwa dan meluncurkan roket ke arah timur. Apa keuntungannya?', preset: { body: 2, v: 7.9 }, options: ['Udara di khatulistiwa lebih tipis', 'Roket mendapat “tambahan” kecepatan ±0,46 km/s dari putaran Bumi ke timur', 'Gravitasi di khatulistiwa nol', 'Tidak ada keuntungan, hanya tradisi'], answer: 1, explain: 'Permukaan Bumi di khatulistiwa sudah bergerak ±465 m/s ke timur. Roket yang searah putaran Bumi butuh Δv lebih kecil untuk mencapai kecepatan orbit.' },
  ],
};
