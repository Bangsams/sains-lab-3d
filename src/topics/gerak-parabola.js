import { mat, mesh, ground, label } from '../lib/helpers.js';

const calc = (p) => {
  const a = (p.th * Math.PI) / 180, vx = p.v * Math.cos(a), vy = p.v * Math.sin(a);
  const T = (vy + Math.sqrt(vy * vy + 2 * p.g * p.h0)) / p.g;
  return { vx, vy, T, R: vx * T, H: p.h0 + (vy * vy) / (2 * p.g) };
};

export default {
  id: 'gerak-parabola',
  subject: 'fisika',
  fresh: true,
  title: 'Gerak Parabola: Lemparan & Semprotan Air',
  tags: ['sehari-hari'],
  summary: 'Bola yang ditendang, lemparan, dan semprotan air pemadam semuanya membentuk lintasan parabola. Atur sudut dan kecepatannya.',
  story: `
    <p><strong>Cerita: Latihan tim damkar.</strong> Petugas pemadam kebakaran harus mengarahkan selang agar air jatuh tepat di titik api. Jika sudutnya terlalu rendah, air jatuh terlalu dekat; terlalu tinggi, air melambung lalu jatuh dekat juga.</p>
    <p>Gerakan ini bisa dipisah menjadi dua: ke samping dengan kecepatan tetap, dan ke atas-bawah yang diperlambat lalu dipercepat oleh gravitasi. Gabungan keduanya membentuk <strong>parabola</strong>.</p>
    <p>Model ini mengabaikan hambatan udara, jadi hasilnya sedikit lebih jauh daripada kenyataan.</p>`,
  concept: 'R = v² · sin 2θ / g &nbsp;·&nbsp; H<sub>maks</sub> = (v · sin θ)² / 2g',
  conceptNote: 'Rumus R berlaku jika titik lempar dan titik jatuh sama tinggi. Simulasi juga menghitung lemparan dari tempat yang lebih tinggi.',
  equations: [
    { f: 'v<sub>x</sub> = v · cos θ &nbsp;·&nbsp; v<sub>y</sub> = v · sin θ', meaning: 'Kecepatan awal dipecah menjadi dua: bagian mendatar dan bagian tegak.', symbols: [['v', 'Kecepatan awal', 'm/s'], ['θ', 'Sudut lemparan terhadap tanah', '°']] },
    { f: 'R = v² · sin 2θ / g', meaning: 'Jarak jatuh. Paling jauh saat 2θ = 90°, yaitu θ = 45°.', symbols: [['R', 'Jarak jangkau mendatar', 'm'], ['g', 'Percepatan gravitasi (Bumi 9,8)', 'm/s²']] },
    { f: 'H<sub>maks</sub> = (v · sin θ)² / 2g', meaning: 'Tinggi puncak hanya ditentukan oleh bagian kecepatan yang mengarah ke atas.', symbols: [['H<sub>maks</sub>', 'Tinggi maksimum', 'm']] },
  ],
  params: [
    { key: 'v', label: 'Kecepatan awal', min: 5, max: 40, step: 0.5, value: 20, unit: 'm/s' },
    { key: 'th', label: 'Sudut lemparan', min: 5, max: 85, step: 1, value: 45, unit: '°' },
    { key: 'h0', label: 'Tinggi titik lempar', min: 0, max: 20, step: 0.5, value: 0, unit: 'm' },
    { key: 'g', label: 'Gravitasi (Bulan 1,6 · Bumi 9,8)', min: 1.6, max: 24.8, step: 0.1, value: 9.8, unit: 'm/s²' },
  ],
  compute(p) {
    const r = calc(p);
    return [
      { label: 'Jarak jangkau', value: r.R, unit: 'm', digits: 1, main: true },
      { label: 'Tinggi maksimum', value: r.H, unit: 'm', digits: 1 },
      { label: 'Waktu terbang', value: r.T, unit: 's', digits: 2 },
      { label: 'Kecepatan mendatar', value: r.vx, unit: 'm/s', digits: 1 },
      { label: 'Kecepatan tegak awal', value: r.vy, unit: 'm/s', digits: 1 },
    ];
  },
  view: { camera: [0, 5, 16], target: [0, 2.5, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xa6c48a, size: 22 });
    const tower = mesh(new THREE.BoxGeometry(1, 1, 1), mat(0x8a8f99), { x: -7 });
    const base = mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.4, 20), mat(0x444444, { metalness: 0.5 }), { x: -7 });
    const barrel = new THREE.Group();
    barrel.position.x = -7;
    const tube = mesh(new THREE.CylinderGeometry(0.14, 0.2, 1.3, 16), mat(0x2f6fd6, { metalness: 0.6 }));
    tube.geometry.translate(0, 0.65, 0);
    barrel.add(tube);
    const path = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineDashedMaterial({ color: 0xf5d76e, dashSize: 0.25, gapSize: 0.15 }));
    const ball = mesh(new THREE.SphereGeometry(0.22, 20, 14), mat(0xffa36b, { roughness: 0.4, emissive: 0x442200 }));
    const ring = mesh(new THREE.RingGeometry(0.3, 0.5, 32), new THREE.MeshBasicMaterial({ color: 0x5fd6c4, side: THREE.DoubleSide }), { shadow: false });
    ring.rotation.x = -Math.PI / 2;
    const peak = label('', { size: 0.38 }), land = label('', { size: 0.4 });
    scene.add(tower, base, barrel, path, ball, ring, peak, land);
    let key = '', pts = [new THREE.Vector3()];
    return {
      update(p, t) {
        const k = [p.v, p.th, p.h0, p.g].join('|');
        if (k !== key) {
          key = k;
          const r = calc(p), sc = Math.min(0.5, 14 / Math.max(r.R, 1), 7 / Math.max(r.H, 1)), y0 = p.h0 * sc;
          tower.scale.set(1, Math.max(0.001, y0), 1); tower.position.y = y0 / 2;
          base.position.y = y0 + 0.2; barrel.position.y = y0 + 0.4;
          barrel.rotation.z = -((90 - p.th) * Math.PI) / 180;
          pts = [];
          for (let i = 0; i <= 80; i++) {
            const tt = (r.T * i) / 80;
            pts.push(new THREE.Vector3(-7 + r.vx * tt * sc, 0.4 + (p.h0 + r.vy * tt - 0.5 * p.g * tt * tt) * sc, 0));
          }
          path.geometry.dispose(); path.geometry = new THREE.BufferGeometry().setFromPoints(pts); path.computeLineDistances();
          ring.position.set(-7 + r.R * sc, 0.03, 0);
          peak.position.set(-7 + r.vx * (r.vy / p.g) * sc, 0.4 + r.H * sc + 0.6, 0); peak.setText(`puncak ${r.H.toFixed(1)} m`);
          land.position.set(-7 + r.R * sc, 1.1, 0); land.setText(`${r.R.toFixed(1)} m`);
        }
        const u = Math.min(1, (t % 3.2) / 2.4);
        ball.position.copy(pts[Math.round(u * (pts.length - 1))]);
        ring.scale.setScalar(u >= 1 ? 1 + 0.3 * Math.sin(t * 10) : 1);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Bola ditendang dari tanah dengan kecepatan 20 m/s pada sudut 45°. Abaikan hambatan udara (g = 9,8 m/s²). Berapa meter jarak jatuhnya?', preset: { v: 20, th: 45, h0: 0, g: 9.8 }, answer: 40.8, tolerance: 0.02, unit: 'm', hint: 'sin 90° = 1.', explain: 'R = v² · sin 2θ / g = 400 × 1 / 9,8 ≈ 40,8 m.' },
    { stem: 'S', type: 'tf', kind: 'Konsep', prompt: 'Dengan kecepatan yang sama dan dari tanah, lemparan bersudut 30° dan 60° jatuh di jarak yang sama.', preset: { v: 20, th: 30, h0: 0, g: 9.8 }, answer: true, explain: 'sin(2 × 30°) = sin 60° dan sin(2 × 60°) = sin 120°, nilainya sama (0,866). Sudut 60° hanya melambung lebih tinggi dan lebih lama di udara. Coba bandingkan di simulasi.' },
    { stem: 'M', type: 'order', kind: 'Analisis', prompt: 'Kecepatan 20 m/s dari tanah. Urutkan sudut lemparan dari jarak jatuh TERDEKAT ke TERJAUH.', preset: { v: 20, h0: 0, g: 9.8 }, items: ['Sudut 10°', 'Sudut 75°', 'Sudut 30°', 'Sudut 45°'], explain: 'Jarak ∝ sin 2θ: 10° → 0,34; 75° → 0,50; 30° → 0,87; 45° → 1,00.' },
    { stem: 'E', type: 'multi', kind: 'Rekayasa', prompt: 'Petugas damkar ingin semburan air (sudut 45°) mencapai titik api yang lebih jauh. Pilih semua cara yang berhasil (tanpa hambatan udara).', preset: { v: 25, th: 45, h0: 5, g: 9.8 }, options: ['Menaikkan tekanan pompa agar air keluar lebih cepat', 'Menyemprot dari atas tangga mobil damkar yang lebih tinggi', 'Memakai selang yang lebih berat', 'Mengubah sudut dari 45° menjadi 80°'], answer: [0, 1], explain: 'Kecepatan awal lebih besar dan titik semprot lebih tinggi menambah jarak. Berat selang tidak ada di rumus, dan sudut 80° justru membuat air jatuh dekat.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Sistem pelacak bola di siaran olahraga (seperti teknologi “Hawk-Eye”) menebak titik jatuh bola dari beberapa posisi awalnya. Model apa yang dipakai?', preset: { v: 30, th: 20 }, options: ['Bola dianggap bergerak lurus tanpa gravitasi', 'Lintasan parabola dari posisi dan kecepatan awal, ditambah koreksi hambatan udara', 'Bola selalu jatuh tepat di tengah lapangan', 'Arah angin saja'], answer: 1, explain: 'Kamera mengukur posisi bola beberapa kali, lalu komputer menghitung kecepatan awal dan melanjutkan lintasan parabolanya untuk memprediksi titik jatuh.' },
    { stem: 'S', type: 'match', kind: 'Konsep', prompt: 'Pasangkan besaran saat bola berada di titik PUNCAK lintasan dengan nilainya.', preset: { v: 20, th: 45 }, pairs: [['Kecepatan tegak (v_y)', 'Nol'], ['Kecepatan mendatar (v_x)', 'Sama seperti saat dilempar'], ['Percepatan', 'Tetap g = 9,8 m/s² ke bawah']], explain: 'Di puncak bola berhenti naik (v_y = 0), tetapi tetap bergerak ke samping dengan v_x yang tidak berubah, dan gravitasi tetap menarik ke bawah.' },
  ],
};
