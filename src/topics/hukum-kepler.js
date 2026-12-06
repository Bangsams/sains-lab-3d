import { mat, mesh, label } from '../lib/helpers.js';

const calc = (p) => {
  const T = p.a ** 1.5;
  return { T, hari: T * 365.25, v: 29.78 / Math.sqrt(p.a), cahaya: 8.32 * p.a };
};
const PLANET = [[0.39, 'Merkurius'], [0.72, 'Venus'], [1, 'Bumi'], [1.52, 'Mars'], [5.2, 'Jupiter'], [9.54, 'Saturnus'], [19.2, 'Uranus'], [30.1, 'Neptunus']];
const terdekat = (a) => PLANET.reduce((b, x) => (Math.abs(Math.log(x[0] / a)) < Math.abs(Math.log(b[0] / a)) ? x : b))[1];

export default {
  id: 'hukum-kepler',
  subject: 'aerospace',
  fresh: true,
  title: 'Hukum Kepler III: Kalender Planet',
  tags: ['sehari-hari'],
  summary: 'Berapa lama satu tahun di Mars atau Jupiter? Geser jarak planet dari Matahari dan hitung periode, kecepatan orbit, dan waktu tempuh cahaya.',
  story: `
    <p><strong>Studi kasus: Merencanakan misi ke planet lain.</strong> Tim perencana misi antariksa harus tahu berapa lama sebuah planet mengelilingi Matahari, seberapa cepat ia bergerak, dan berapa lama sinyal radio sampai ke Bumi.</p>
    <p>Pada 1619 Johannes Kepler menemukan pola sederhana: <strong>kuadrat periode orbit sebanding dengan pangkat tiga jaraknya</strong>. Jika jarak diukur dalam <em>satuan astronomi</em> (1 AU = jarak Bumi–Matahari ±150 juta km) dan periode dalam tahun Bumi, rumusnya menjadi sangat sederhana: T² = a³.</p>
    <p>Planet yang jauh tidak hanya menempuh lintasan lebih panjang, tetapi juga bergerak lebih lambat, sehingga “tahunnya” jauh lebih lama.</p>`,
  concept: 'T² = a³ &nbsp;→&nbsp; T = a<sup>1,5</sup> &nbsp;·&nbsp; v = 29,78 / √a &nbsp;·&nbsp; t<sub>cahaya</sub> = 8,32 · a',
  conceptNote: 'a dalam AU, T dalam tahun Bumi, v dalam km/s (29,78 km/s = kecepatan Bumi), t cahaya dalam menit (8,32 menit dari Matahari ke Bumi).',
  equations: [
    { f: 'T² = a³ &nbsp;·&nbsp; T = a<sup>1,5</sup> &nbsp;·&nbsp; a = T<sup>2/3</sup>', meaning: 'Hukum Kepler III untuk benda yang mengelilingi Matahari.', symbols: [['T', 'Periode orbit', 'tahun'], ['a', 'Jarak rata-rata ke Matahari', 'AU']] },
    { f: 'v = 29,78 / √a', meaning: 'Kecepatan orbit: makin jauh, makin lambat.', symbols: [['v', 'Kecepatan orbit', 'km/s']] },
    { f: 't<sub>cahaya</sub> = 8,32 · a', meaning: 'Waktu cahaya (dan sinyal radio) dari Matahari ke planet.', symbols: [['t<sub>cahaya</sub>', 'Waktu tempuh cahaya', 'menit']] },
  ],
  params: [{ key: 'a', label: 'Jarak ke Matahari', min: 0.3, max: 40, step: 0.01, value: 1, unit: 'AU' }],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Periode orbit', value: c.T, unit: 'tahun', digits: 2, main: true },
      { label: 'Periode (hari)', value: c.hari, unit: 'hari', digits: 0 },
      { label: 'Kecepatan orbit', value: c.v, unit: 'km/s', digits: 2 },
      { label: 'Waktu cahaya dari Matahari', value: c.cahaya, unit: 'menit', digits: 1 },
      { label: 'Mirip planet', value: terdekat(p.a), unit: '', text: true },
    ];
  },
  view: { camera: [0, 12, 10], target: [0, 0, 0] },
  scene({ THREE, scene }) {
    const sun = mesh(new THREE.SphereGeometry(0.8, 32, 16), new THREE.MeshBasicMaterial({ color: 0xffd25a }), { shadow: false });
    const glow = mesh(new THREE.SphereGeometry(1.1, 32, 16), new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.25 }), { shadow: false });
    scene.add(sun, glow);
    const R = (a) => 1.4 + 2.2 * Math.sqrt(a);
    const ring = (col, op) => { const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 128 }, (_, i) => new THREE.Vector3(Math.cos((i / 128) * 6.283), 0, Math.sin((i / 128) * 6.283)))), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: op })); scene.add(l); return l; };
    const earthRing = ring(0x5fd6c4, 0.5); earthRing.scale.setScalar(R(1));
    const myRing = ring(0xf5d76e, 0.9);
    const earth = mesh(new THREE.SphereGeometry(0.16, 16, 10), mat(0x2a6fb0));
    const planet = mesh(new THREE.SphereGeometry(0.26, 20, 12), mat(0xc1440e));
    scene.add(earth, planet);
    const tag = label('', { size: 0.42 });
    tag.position.set(0, 2.2, 0);
    scene.add(tag);
    let th = 0, thE = 0;
    return {
      update(p, t, dt) {
        const c = calc(p), r = R(p.a);
        myRing.scale.setScalar(r);
        thE += dt * 0.6; th += (dt * 0.6) / c.T;
        earth.position.set(Math.cos(thE) * R(1), 0, -Math.sin(thE) * R(1));
        planet.position.set(Math.cos(th) * r, 0, -Math.sin(th) * r);
        glow.scale.setScalar(1 + 0.05 * Math.sin(t * 3));
        tag.setText(`${terdekat(p.a)}? · T = ${c.T.toFixed(2)} tahun`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Mars berjarak rata-rata 1,52 AU dari Matahari. Pakai T = a^1,5. Berapa tahun Bumi satu tahun di Mars?', preset: { a: 1.52 }, answer: 1.87, tolerance: 0.02, unit: 'tahun', explain: 'T = 1,52^1,5 = 1,52 × √1,52 ≈ 1,52 × 1,233 ≈ 1,87 tahun (±687 hari).' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Sebuah asteroid mengelilingi Matahari sekali setiap 8 tahun. Pakai a = T^(2/3). Berapa AU jaraknya?', preset: { a: 4 }, answer: 4, tolerance: 0.01, unit: 'AU', explain: 'a = 8^(2/3) = (∛8)² = 2² = 4 AU.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Jupiter berjarak 5,2 AU. Pakai t_cahaya = 8,32 · a. Berapa menit sinyal radio dari wahana di dekat Jupiter (anggap sejauh dari Matahari) sampai?', preset: { a: 5.2 }, answer: 43.3, tolerance: 0.02, unit: 'menit', explain: 't = 8,32 × 5,2 ≈ 43,3 menit.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Menurut hukum Kepler, planet yang lebih jauh dari Matahari…', options: ['Bergerak lebih cepat dan periodenya lebih singkat', 'Bergerak lebih lambat dan periodenya lebih lama', 'Bergerak sama cepat dengan Bumi', 'Tidak mengorbit Matahari'], answer: 1, explain: 'v = 29,78/√a mengecil dan T = a^1,5 membesar. Neptunus (30 AU) butuh ±165 tahun untuk satu putaran.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Misi dari Bumi ke Mars hanya bisa diluncurkan kira-kira setiap 26 bulan. Mengapa?', options: ['Karena roket harus diperbaiki', 'Karena posisi Bumi dan Mars harus tepat agar perjalanan hemat bahan bakar (jendela peluncuran)', 'Karena Mars berhenti berputar', 'Karena aturan internasional'], answer: 1, explain: 'Bumi dan Mars berputar dengan periode berbeda, sehingga posisi terbaik berulang setiap ±2,1 tahun.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Sinyal dari Mars butuh 3–22 menit untuk sampai ke Bumi. Bagaimana insinyur merancang rover Mars agar aman?', preset: { a: 1.52 }, options: ['Dikemudikan langsung dengan joystick secara real time', 'Diberi kemampuan navigasi otomatis (otonom) untuk menghindari batu sendiri', 'Tidak boleh bergerak', 'Dipasangi kabel panjang ke Bumi'], answer: 1, explain: 'Karena jeda sinyal, operator mengirim tujuan, lalu rover memakai kamera dan komputernya sendiri untuk mencari jalan aman.' },
  ],
};
