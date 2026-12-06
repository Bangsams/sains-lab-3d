import { mat, mesh, label } from '../lib/helpers.js';

const G = 9.81, RHO = 1.225;
const calc = (p) => {
  const A = p.n * Math.PI * (p.D / 2) ** 2, vt = Math.sqrt((2 * p.m * G) / (RHO * p.cd * A));
  return { A, vt, Ek: 0.5 * p.m * vt * vt, kmh: vt * 3.6 };
};

export default {
  id: 'parasut-kapsul',
  subject: 'aerospace',
  fresh: true,
  title: 'Parasut Kapsul Antariksa & Kecepatan Terminal',
  tags: ['industri'],
  summary: 'Seberapa besar parasut yang dibutuhkan agar kapsul astronaut mendarat pelan di laut? Hitung luas parasut, gaya hambat, dan kecepatan terminal.',
  story: `
    <p><strong>Studi kasus: Kapsul kembali dari orbit.</strong> Setelah perisai panas memperlambat kapsul di atmosfer, kapsul masih jatuh ratusan km/jam. Di ketinggian beberapa kilometer, parasut pengarah (drogue) dibuka, lalu tiga parasut utama mengembang dan kapsul turun ke laut dengan kecepatan ±7–9 m/s.</p>
    <p>Benda yang jatuh di udara makin cepat sampai <strong>gaya hambat udara sama dengan beratnya</strong>. Setelah itu percepatannya nol dan kecepatannya tetap: inilah <strong>kecepatan terminal</strong>. Parasut memperbesar luas hambat A sehingga kecepatan terminal menjadi kecil.</p>
    <p><em>Koefisien hambat</em> C<sub>d</sub> menyatakan seberapa “menangkap udara” bentuk sebuah benda; parasut kubah punya C<sub>d</sub> sekitar 0,8–1,3.</p>`,
  concept: 'F<sub>d</sub> = ½ · ρ · v² · C<sub>d</sub> · A &nbsp;·&nbsp; v<sub>t</sub> = √(2 · m · g / (ρ · C<sub>d</sub> · A)) &nbsp;·&nbsp; A = n · π · (D/2)²',
  conceptNote: 'ρ udara dekat laut = 1,225 kg/m³, g = 9,81 m/s². n = jumlah parasut, D = diameter satu parasut.',
  equations: [
    { f: 'F<sub>d</sub> = ½ · ρ · v² · C<sub>d</sub> · A', meaning: 'Gaya hambat udara. Makin cepat dan makin lebar benda, makin besar hambatannya.', symbols: [['F<sub>d</sub>', 'Gaya hambat', 'N'], ['C<sub>d</sub>', 'Koefisien hambat', 'tanpa satuan'], ['A', 'Luas penampang hambat', 'm²']] },
    { f: 'v<sub>t</sub> = √(2 · m · g / (ρ · C<sub>d</sub> · A))', meaning: 'Kecepatan terminal: kecepatan saat F_d = m · g sehingga benda tidak lagi bertambah cepat.', symbols: [['v<sub>t</sub>', 'Kecepatan terminal', 'm/s'], ['m', 'Massa kapsul', 'kg']] },
    { f: 'A = n · π · (D/2)²', meaning: 'Luas total parasut berbentuk lingkaran.', symbols: [['n', 'Jumlah parasut', 'buah'], ['D', 'Diameter satu parasut', 'm']] },
  ],
  params: [
    { key: 'm', label: 'Massa kapsul', min: 500, max: 10000, step: 50, value: 3000, unit: 'kg' },
    { key: 'D', label: 'Diameter satu parasut', min: 5, max: 40, step: 0.5, value: 25, unit: 'm' },
    { key: 'cd', label: 'Koefisien hambat Cd', min: 0.5, max: 1.5, step: 0.05, value: 0.8, unit: '' },
    { key: 'n', label: 'Jumlah parasut', min: 1, max: 4, step: 1, value: 3, unit: 'buah' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Kecepatan terminal', value: c.vt, unit: 'm/s', digits: 2, main: true },
      { label: 'Kecepatan terminal (km/jam)', value: c.kmh, unit: 'km/jam', digits: 1 },
      { label: 'Luas parasut total', value: c.A, unit: 'm²', digits: 0 },
      { label: 'Energi saat menyentuh air', value: c.Ek / 1000, unit: 'kJ', digits: 0 },
      { label: 'Pendaratan', value: c.vt <= 9 ? 'Aman (≤ 9 m/s)' : c.vt <= 12 ? 'Keras' : 'Berbahaya!', unit: '', text: true },
    ];
  },
  view: { camera: [7, 5, 11], target: [0, 4, 0] },
  scene({ THREE, scene }) {
    scene.add(mesh(new THREE.CircleGeometry(25, 64), new THREE.MeshStandardMaterial({ color: 0x1f5f9a, roughness: 0.3 }), { shadow: false }).rotateX(-Math.PI / 2));
    const cap = new THREE.Group();
    cap.add(mesh(new THREE.ConeGeometry(0.9, 1.3, 32), mat(0xd0d6e0, { metalness: 0.5 }), { y: 0.65 }), mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.15, 32), mat(0x5a4632), { y: 0.03 }));
    scene.add(cap);
    const chutes = [0, 1, 2, 3].map((i) => {
      const g = new THREE.Group();
      const dome = mesh(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: i % 2 ? 0xffffff : 0xff6a3d, side: THREE.DoubleSide, roughness: 0.8 }));
      g.add(dome);
      const lines = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xdddddd }));
      g.add(lines); g.userData = { dome, lines };
      scene.add(g); return g;
    });
    const tag = label('', { size: 0.45 });
    scene.add(tag);
    return {
      update(p, t) {
        const c = calc(p), drop = 8 - ((t * Math.min(6, c.vt / 2)) % 8), y = 0.3 + drop, r = 0.4 + p.D * 0.05;
        cap.position.y = y; cap.rotation.y = t * 0.2;
        chutes.forEach((g, i) => {
          g.visible = i < p.n;
          const ang = (i / p.n) * Math.PI * 2, off = p.n > 1 ? r * 0.9 : 0;
          g.position.set(Math.cos(ang) * off, y + 3.2, Math.sin(ang) * off);
          g.userData.dome.scale.set(r, r * 0.6, r);
          const pts = []; for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r), new THREE.Vector3(-Math.cos(ang) * off, -2.0, -Math.sin(ang) * off)); }
          g.userData.lines.geometry.dispose(); g.userData.lines.geometry = new THREE.BufferGeometry().setFromPoints(pts);
        });
        tag.position.set(2.8, y + 2, 0);
        tag.setText(`v_t = ${c.vt.toFixed(1)} m/s (${c.kmh.toFixed(0)} km/jam)`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Satu parasut berdiameter 20 m. Pakai A = n · π · (D/2)² (π ≈ 3,1416). Berapa m² luasnya?', preset: { D: 20, n: 1 }, answer: 314.2, tolerance: 0.01, unit: 'm²', explain: 'A = 1 × 3,1416 × 10² ≈ 314,2 m².' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Kapsul 1.000 kg memakai satu parasut A = 314,2 m² dengan C_d = 0,8 (ρ = 1,225). Pakai v_t = √(2 · m · g / (ρ · C_d · A)). Berapa m/s kecepatan terminalnya?', preset: { m: 1000, D: 20, cd: 0.8, n: 1 }, answer: 7.98, tolerance: 0.02, unit: 'm/s', explain: '2 × 1.000 × 9,81 = 19.620. ρ · C_d · A = 1,225 × 0,8 × 314,2 ≈ 307,9. v_t = √(19.620 / 307,9) = √63,7 ≈ 7,98 m/s.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Insinyur menggandakan diameter parasut (D menjadi 2×), massa tetap. Pakai A = π · (D/2)² dan v_t ∝ 1/√A. Kecepatan terminalnya menjadi berapa kali semula?', preset: { m: 1000, D: 40, cd: 0.8, n: 1 }, answer: 0.5, tolerance: 0.01, unit: 'kali', explain: 'D 2× → A 4×. v_t ∝ 1/√A = 1/√4 = ½. Kecepatan turun menjadi setengahnya.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Kecepatan terminal tercapai ketika…', options: ['Mesin kapsul dinyalakan', 'Gaya hambat udara sama besar dengan berat kapsul, sehingga percepatannya nol', 'Kapsul menyentuh air', 'Gravitasi hilang'], answer: 1, explain: 'Selama F_d < m · g kapsul makin cepat. Saat F_d = m · g, gaya total nol dan kecepatan tetap.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Sebelum parasut utama mengembang, kapsul lebih dulu membuka parasut kecil (drogue). Apa gunanya?', options: ['Sebagai hiasan', 'Menstabilkan kapsul dan memperlambatnya agar parasut utama tidak robek saat mengembang', 'Mengirim sinyal radio', 'Mendinginkan perisai panas'], answer: 1, explain: 'Jika parasut utama dibuka pada kecepatan terlalu tinggi, gaya hambatnya sangat besar dan kainnya bisa robek.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Kapsul memakai 3 parasut utama walaupun 2 parasut sebenarnya sudah cukup untuk pendaratan yang selamat. Prinsip rekayasa apa ini?', preset: { n: 2 }, options: ['Penghematan biaya', 'Redundansi: jika satu parasut gagal, sisanya tetap menjamin pendaratan aman', 'Agar kapsul lebih berat', 'Agar turun lebih cepat'], answer: 1, explain: 'Coba ubah jumlah parasut dari 3 ke 2 di simulasi: kecepatan naik, tetapi masih dalam batas aman. Itulah gunanya cadangan.' },
  ],
};
