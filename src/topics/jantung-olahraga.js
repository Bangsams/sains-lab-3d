import { mat, mesh, ground, label, particles } from '../lib/helpers.js';

const calc = (p) => {
  const CO = (p.HR * p.SV) / 1000, HRmax = 220 - p.u, pct = (p.HR / HRmax) * 100;
  return { CO, HRmax, pct, day: CO * 1440 };
};
const zona = (x) => (x < 50 ? 'Istirahat' : x < 60 ? 'Pemanasan' : x < 70 ? 'Pembakaran lemak' : x < 80 ? 'Aerobik (daya tahan)' : x < 90 ? 'Anaerobik' : 'Maksimal');

export default {
  id: 'jantung-olahraga',
  subject: 'biologi',
  fresh: true,
  title: 'Jantung & Zona Latihan Olahraga',
  tags: ['sehari-hari'],
  summary: 'Berapa liter darah yang dipompa jantungmu tiap menit, dan di zona latihan mana kamu sedang berolahraga? Atur denyut, volume sekuncup, dan usia.',
  story: `
    <p><strong>Studi kasus: Persiapan lari 10K.</strong> Rani, mahasiswi di Semarang, ingin ikut lomba lari 10 km. Pelatihnya menyuruh Rani berlatih di “zona aerobik” berdasarkan denyut jantung, bukan sekadar berlari secepat mungkin.</p>
    <p>Jantung adalah pompa empat ruang. Setiap detak, bilik kiri memompa sejumlah darah yang disebut <strong>volume sekuncup</strong> (stroke volume). Banyaknya darah yang dipompa per menit disebut <strong>curah jantung</strong> (cardiac output).</p>
    <p>Denyut jantung maksimum diperkirakan dengan <strong>220 − usia</strong>. Zona latihan dinyatakan sebagai persentase denyut maksimum itu.</p>`,
  concept: 'CO = HR × SV &nbsp;·&nbsp; HR<sub>maks</sub> = 220 − usia &nbsp;·&nbsp; intensitas = HR / HR<sub>maks</sub> × 100%',
  conceptNote: 'HR = denyut per menit (bpm), SV dalam mL per detak. CO dalam L/menit (bagi 1000). Zona: 60–70% pembakaran lemak, 70–80% aerobik, 80–90% anaerobik.',
  equations: [
    { f: 'CO = HR × SV', meaning: 'Curah jantung: volume darah yang dipompa jantung setiap menit.', symbols: [['CO', 'Curah jantung', 'L/menit'], ['HR', 'Denyut jantung', 'kali/menit (bpm)'], ['SV', 'Volume sekuncup (darah per detak)', 'mL']] },
    { f: 'HR<sub>maks</sub> = 220 − usia', meaning: 'Perkiraan denyut jantung tertinggi yang aman untuk usia tertentu.', symbols: [['HR<sub>maks</sub>', 'Denyut maksimum', 'bpm']] },
    { f: 'HR<sub>target</sub> = % zona × HR<sub>maks</sub>', meaning: 'Denyut yang dituju saat latihan pada zona tertentu.', symbols: [['% zona', 'Persentase intensitas latihan', '%']] },
  ],
  params: [
    { key: 'u', label: 'Usia', min: 10, max: 80, step: 1, value: 20, unit: 'tahun' },
    { key: 'HR', label: 'Denyut jantung', min: 40, max: 200, step: 1, value: 70, unit: 'bpm' },
    { key: 'SV', label: 'Volume sekuncup', min: 40, max: 150, step: 1, value: 70, unit: 'mL' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Curah jantung', value: c.CO, unit: 'L/menit', digits: 2, main: true },
      { label: 'Denyut maksimum', value: c.HRmax, unit: 'bpm', digits: 0 },
      { label: 'Intensitas', value: c.pct, unit: '% HR maks', digits: 0 },
      { label: 'Zona latihan', value: zona(c.pct), unit: '', text: true },
      { label: 'Darah dipompa per hari', value: c.day, unit: 'L', digits: 0 },
    ];
  },
  view: { camera: [0, 2.5, 7.5], target: [0, 1.6, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xc9cfd6, size: 12 });
    const red = mat(0xc0233a, { roughness: 0.45, emissive: 0x220000 });
    const heart = new THREE.Group();
    heart.add(mesh(new THREE.SphereGeometry(0.55, 24, 18), red, { x: -0.38, y: 0.25 }), mesh(new THREE.SphereGeometry(0.55, 24, 18), red, { x: 0.38, y: 0.25 }));
    const tip = mesh(new THREE.ConeGeometry(0.78, 1.2, 24), red, { y: -0.5 });
    tip.rotation.z = Math.PI;
    heart.add(tip);
    heart.position.y = 1.7;
    scene.add(heart);
    const loop = new THREE.TorusGeometry(2, 0.05, 8, 80), tube = mesh(loop, mat(0x93b6ff, { transparent: true, opacity: 0.35 }), { y: 1.7, shadow: false });
    scene.add(tube);
    const N = 70, blood = particles(N, 0xff4a5a, 0.08);
    scene.add(blood);
    const tag = label('', { size: 0.4 });
    tag.position.set(0, 4.1, 0);
    scene.add(tag);
    let phase = 0, flow = 0;
    return {
      update(p, t, dt) {
        const c = calc(p);
        phase += dt * (p.HR / 60) * 0.6;
        const beat = Math.max(0, Math.sin(phase * Math.PI * 2)) ** 6;
        heart.scale.setScalar(1 + 0.12 * beat);
        flow += dt * c.CO * 0.08;
        for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2 + flow; blood.setAt(i, Math.cos(a) * 2, 1.7 + Math.sin(a) * 2, 0, 1); }
        blood.instanceMatrix.needsUpdate = true;
        tag.setText(`${p.HR} bpm · ${c.CO.toFixed(1)} L/menit · ${zona(c.pct)}`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Denyut jantung 75 bpm dan volume sekuncup 80 mL. Pakai CO = HR × SV. Berapa L/menit curah jantungnya?', preset: { HR: 75, SV: 80 }, answer: 6, tolerance: 0.01, unit: 'L/menit', explain: 'CO = 75 × 80 = 6.000 mL/menit = 6 L/menit. Hampir seluruh darah tubuh (±5 L) beredar setiap menit.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Pelari berusia 30 tahun. Pakai HR_maks = 220 − usia. Berapa bpm denyut maksimumnya?', preset: { u: 30 }, answer: 190, tolerance: 0.01, unit: 'bpm', explain: 'HR_maks = 220 − 30 = 190 bpm.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Rani berusia 20 tahun dan ingin berlatih di 70% denyut maksimum. Pakai HR_maks = 220 − usia lalu HR_target = % zona × HR_maks. Berapa bpm targetnya?', preset: { u: 20, HR: 140 }, answer: 140, tolerance: 0.01, unit: 'bpm', explain: 'HR_maks = 200 bpm. HR_target = 0,7 × 200 = 140 bpm (awal zona aerobik).' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Ruang jantung mana yang memompa darah kaya oksigen ke seluruh tubuh?', options: ['Serambi kanan', 'Bilik kiri', 'Bilik kanan', 'Serambi kiri'], answer: 1, explain: 'Bilik (ventrikel) kiri memiliki dinding otot paling tebal karena harus memompa darah ke seluruh tubuh. Bilik kanan memompa darah ke paru-paru.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Alat di rumah sakit yang merekam aktivitas listrik jantung dalam bentuk grafik disebut…', options: ['EKG (elektrokardiogram)', 'Rontgen', 'Termometer', 'Stetoskop digital'], answer: 0, explain: 'Setiap detak dipicu sinyal listrik dari simpul SA. EKG merekamnya lewat elektroda yang ditempel di kulit.' },
    { stem: 'E', type: 'mcq', kind: 'Analisis', prompt: 'Atlet terlatih punya denyut istirahat rendah (misalnya 50 bpm) tetapi curah jantungnya tetap cukup. Mengapa?', preset: { HR: 50, SV: 100 }, options: ['Jantungnya lebih kecil', 'Volume sekuncupnya lebih besar, sehingga CO = HR × SV tetap cukup walau HR kecil', 'Darahnya lebih sedikit', 'Ia tidak membutuhkan oksigen'], answer: 1, explain: 'Latihan rutin membuat otot jantung lebih kuat. 50 × 100 mL = 5 L/menit, sama dengan orang biasa pada 70 × 70 mL.' },
  ],
};
