import { mat, mesh, ground, label } from '../lib/helpers.js';

const ACT = [{ f: 1.2, label: 'Jarang bergerak (×1,2)' }, { f: 1.375, label: 'Olahraga ringan 1–3×/minggu (×1,375)' }, { f: 1.55, label: 'Olahraga sedang 3–5×/minggu (×1,55)' }, { f: 1.725, label: 'Olahraga berat 6–7×/minggu (×1,725)' }];
const calc = (p) => {
  const hm = p.h / 100, bmi = p.m / (hm * hm);
  const bmr = 10 * p.m + 6.25 * p.h - 5 * p.u + (p.sex === 0 ? 5 : -161);
  return { bmi, bmr, tdee: bmr * ACT[p.act].f };
};
const kategori = (b) => (b < 18.5 ? 'Kurus' : b <= 25 ? 'Normal' : b <= 27 ? 'Gemuk' : 'Obesitas');

export default {
  id: 'gizi-energi',
  subject: 'biologi',
  fresh: true,
  title: 'Gizi & Energi Tubuh: BMI dan BMR',
  tags: ['sehari-hari'],
  summary: 'Berapa kalori yang dibutuhkan tubuhmu setiap hari? Hitung Indeks Massa Tubuh, laju metabolisme basal, dan kebutuhan energi sesuai aktivitas.',
  story: `
    <p><strong>Studi kasus: Program sehat karyawan pabrik.</strong> Sebuah pabrik garmen di Bandung mengadakan cek kesehatan. Petugas gizi menimbang berat dan tinggi setiap karyawan, lalu menghitung <strong>Indeks Massa Tubuh (BMI)</strong> untuk melihat apakah berat badannya ideal.</p>
    <p>Tubuh tetap memakai energi walau sedang tidur: untuk bernapas, memompa darah, dan menjaga suhu. Energi minimum ini disebut <strong>BMR (Basal Metabolic Rate)</strong>. Rumus Mifflin–St Jeor memperkirakannya dari berat, tinggi, usia, dan jenis kelamin.</p>
    <p>Kebutuhan energi harian (TDEE) adalah BMR dikali <strong>faktor aktivitas</strong>. Jika makan lebih banyak dari TDEE, kelebihannya disimpan sebagai lemak.</p>`,
  concept: 'BMI = m / h² &nbsp;·&nbsp; BMR = 10m + 6,25h − 5u + s &nbsp;·&nbsp; TDEE = BMR × faktor aktivitas',
  conceptNote: 'm dalam kg, h untuk BMI dalam meter, h untuk BMR dalam cm, u = usia (tahun). s = +5 untuk laki-laki, −161 untuk perempuan. Kategori BMI Kemenkes: <18,5 kurus, 18,5–25 normal, 25,1–27 gemuk, >27 obesitas.',
  equations: [
    { f: 'BMI = m / h²', meaning: 'Indeks Massa Tubuh: berat dibagi kuadrat tinggi. Dipakai untuk menilai apakah berat badan sesuai dengan tinggi.', symbols: [['m', 'Berat badan', 'kg'], ['h', 'Tinggi badan', 'm']] },
    { f: 'BMR = 10 · m + 6,25 · h − 5 · u + s', meaning: 'Rumus Mifflin–St Jeor: energi yang dipakai tubuh saat istirahat total dalam sehari.', symbols: [['BMR', 'Laju metabolisme basal', 'kkal/hari'], ['h', 'Tinggi badan', 'cm'], ['u', 'Usia', 'tahun'], ['s', '+5 (laki-laki) atau −161 (perempuan)', 'kkal']] },
    { f: 'TDEE = BMR × faktor aktivitas', meaning: 'Total energi harian. Makin aktif, makin besar faktornya (1,2 sampai 1,725).', symbols: [['TDEE', 'Kebutuhan energi harian total', 'kkal/hari']] },
  ],
  params: [
    { key: 'sex', label: 'Jenis kelamin', type: 'select', value: 0, options: [{ value: 0, label: 'Laki-laki' }, { value: 1, label: 'Perempuan' }] },
    { key: 'm', label: 'Berat badan', min: 30, max: 150, step: 1, value: 60, unit: 'kg' },
    { key: 'h', label: 'Tinggi badan', min: 140, max: 200, step: 1, value: 165, unit: 'cm' },
    { key: 'u', label: 'Usia', min: 10, max: 80, step: 1, value: 20, unit: 'tahun' },
    { key: 'act', label: 'Tingkat aktivitas', type: 'select', value: 1, options: ACT.map((a, i) => ({ value: i, label: a.label })) },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Kebutuhan energi harian (TDEE)', value: c.tdee, unit: 'kkal', digits: 0, main: true },
      { label: 'BMI', value: c.bmi, unit: 'kg/m²', digits: 1 },
      { label: 'Kategori BMI', value: kategori(c.bmi), unit: '', text: true },
      { label: 'BMR (istirahat)', value: c.bmr, unit: 'kkal', digits: 0 },
      { label: 'Setara piring nasi (±350 kkal)', value: c.tdee / 350, unit: 'piring', digits: 1 },
    ];
  },
  view: { camera: [3, 3, 7], target: [0, 1.5, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xc9cfd6, size: 12 });
    const skin = mat(0xd9a77a, { roughness: 0.7 }), shirt = mat(0x2f6fd6);
    const body = new THREE.Group();
    const torso = mesh(new THREE.CapsuleGeometry(0.4, 1, 8, 16), shirt);
    const head = mesh(new THREE.SphereGeometry(0.28, 20, 14), skin);
    const legs = [-0.18, 0.18].map((x) => { const l = mesh(new THREE.CapsuleGeometry(0.13, 0.9, 6, 12), mat(0x3a4250)); l.position.x = x; return l; });
    body.add(torso, head, ...legs);
    body.position.x = -1.3;
    scene.add(body);
    const plates = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.32, 0.25, 0.1, 24), mat(0xf4f4f4), 12);
    const rice = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 14, 10), mat(0xfff8e0), 12);
    scene.add(plates, rice);
    const dm = new THREE.Object3D();
    const tag = label('', { size: 0.38 });
    tag.position.set(0, 3.6, 0);
    scene.add(tag);
    return {
      update(p, t) {
        const c = calc(p), H = (p.h / 170) * 1.0, W = Math.max(0.6, Math.min(2.2, c.bmi / 22));
        legs.forEach((l) => { l.scale.set(W, H, W); l.position.y = 0.58 * H; });
        torso.scale.set(W, H, W); torso.position.y = 1.15 * H + 0.75 * H;
        head.position.y = 2.15 * H + 0.55; body.position.y = 0;
        body.rotation.y = Math.sin(t * 0.6) * 0.3;
        const n = Math.min(12, Math.round(c.tdee / 350));
        for (let i = 0; i < 12; i++) {
          dm.position.set(1 + (i % 3) * 0.75, 0.06 + Math.floor(i / 3) * 0.12, -0.6 + Math.floor(i / 3) * 0.3); dm.scale.setScalar(i < n ? 1 : 0); dm.updateMatrix(); plates.setMatrixAt(i, dm.matrix);
          dm.position.y += 0.12; dm.scale.set(i < n ? 1 : 0, i < n ? 0.5 : 0, i < n ? 1 : 0); dm.updateMatrix(); rice.setMatrixAt(i, dm.matrix);
        }
        plates.instanceMatrix.needsUpdate = rice.instanceMatrix.needsUpdate = true;
        tag.setText(`BMI ${c.bmi.toFixed(1)} (${kategori(c.bmi)}) · ${Math.round(c.tdee)} kkal/hari`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Karyawan berberat 72 kg dan tinggi 1,70 m. Pakai BMI = m / h². Berapa BMI-nya?', preset: { m: 72, h: 170 }, answer: 24.9, tolerance: 0.01, unit: 'kg/m²', explain: 'BMI = 72 / (1,70 × 1,70) = 72 / 2,89 ≈ 24,9 (kategori normal, mendekati batas gemuk).' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Laki-laki 70 kg, tinggi 175 cm, usia 25 tahun. Pakai BMR = 10m + 6,25h − 5u + 5. Berapa kkal BMR-nya?', preset: { sex: 0, m: 70, h: 175, u: 25 }, answer: 1674, tolerance: 0.01, unit: 'kkal', explain: 'BMR = 700 + 1.093,75 − 125 + 5 = 1.673,75 ≈ 1.674 kkal/hari.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'BMR seorang karyawan 1.500 kkal dan ia berolahraga sedang 3–5 kali seminggu (faktor 1,55). Pakai TDEE = BMR × faktor aktivitas. Berapa kkal kebutuhan hariannya?', preset: { act: 2 }, answer: 2325, tolerance: 0.01, unit: 'kkal', explain: 'TDEE = 1.500 × 1,55 = 2.325 kkal per hari.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Zat gizi apa yang menjadi sumber energi utama dalam nasi, roti, dan singkong?', options: ['Karbohidrat', 'Vitamin', 'Mineral', 'Air'], answer: 0, explain: 'Karbohidrat menyumbang ±4 kkal per gram. Lemak ±9 kkal per gram, protein ±4 kkal per gram.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Jam tangan pintar memperkirakan kalori yang terbakar terutama dari…', options: ['Warna kulit', 'Detak jantung dan gerakan tubuh (sensor akselerometer)', 'Suhu udara', 'Lama layar menyala'], answer: 1, explain: 'Sensor cahaya membaca detak jantung, akselerometer membaca langkah dan gerakan; keduanya digabung dengan data berat, tinggi, dan usia.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Ahli gizi merancang program turun berat badan yang aman. Kekurangan (defisit) energi yang umum disarankan adalah…', options: ['Tidak makan sama sekali', 'Sekitar 500 kkal per hari di bawah TDEE (±0,5 kg per minggu)', '3.000 kkal per hari', 'Makan dua kali lipat TDEE'], answer: 1, explain: '1 kg lemak setara ±7.700 kkal. Defisit 500 kkal/hari → ±3.500 kkal/minggu → ±0,5 kg per minggu, tanpa membahayakan tubuh.' },
  ],
};
