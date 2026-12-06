import { mat, mesh, ground, label } from '../lib/helpers.js';

const calc = (p) => {
  const HM = 25 / p.H, VM = 1 - 0.003 * Math.abs(p.V - 75), DM = 0.82 + 4.5 / p.D, AM = 1 - 0.0032 * p.A;
  const RWL = 23 * HM * VM * DM * AM;
  return { HM, VM, DM, AM, RWL, LI: p.L / RWL };
};

export default {
  id: 'angkat-niosh',
  subject: 'industri',
  fresh: true,
  title: 'Ergonomi Angkat Beban (Rumus NIOSH)',
  tags: ['industri', 'sehari-hari'],
  summary: 'Berapa berat karung yang aman diangkat pekerja gudang? Hitung batas beban yang direkomendasikan (RWL) dan indeks angkat dengan rumus NIOSH.',
  story: `
    <p><strong>Studi kasus: Gudang beras di Karawang.</strong> Pekerja gudang mengangkat karung beras 25 kg dari lantai ke atas palet ratusan kali sehari. Banyak yang mengeluh sakit punggung bawah. Insinyur industri diminta menilai apakah cara angkatnya aman.</p>
    <p>Lembaga keselamatan kerja Amerika, <strong>NIOSH</strong>, membuat rumus <strong>RWL (Recommended Weight Limit)</strong>: berat maksimum yang aman diangkat hampir semua pekerja sehat. Titik awalnya 23 kg, lalu dikurangi oleh faktor-faktor pengali: seberapa jauh beban dari badan, seberapa rendah atau tinggi posisi tangan, seberapa jauh beban dipindah naik-turun, dan seberapa jauh badan memutar.</p>
    <p>Beban dibandingkan dengan RWL menghasilkan <strong>Lifting Index (LI)</strong>. LI di atas 1 berarti berisiko cedera.</p>`,
  concept: 'RWL = 23 · HM · VM · DM · AM &nbsp;·&nbsp; LI = Beban / RWL',
  conceptNote: 'Versi sederhana: faktor frekuensi (FM) dan pegangan (CM) dianggap 1. H, V, D dalam cm; A dalam derajat.',
  equations: [
    { f: 'RWL = 23 · HM · VM · DM · AM', meaning: 'Batas beban aman: 23 kg dikalikan faktor-faktor pengurang (masing-masing ≤ 1).', symbols: [['RWL', 'Batas beban yang direkomendasikan', 'kg'], ['23', 'Konstanta beban (kondisi ideal)', 'kg']] },
    { f: 'HM = 25 / H', meaning: 'Faktor jarak horizontal: beban makin jauh dari badan, makin berat bagi punggung.', symbols: [['H', 'Jarak tangan dari tengah pergelangan kaki', 'cm (25–63)']] },
    { f: 'VM = 1 − 0,003 · |V − 75|', meaning: 'Faktor tinggi tangan: ideal setinggi pinggang (75 cm).', symbols: [['V', 'Tinggi tangan dari lantai di awal angkat', 'cm']] },
    { f: 'DM = 0,82 + 4,5 / D &nbsp;·&nbsp; AM = 1 − 0,0032 · A', meaning: 'Faktor jarak pindah vertikal dan faktor putaran badan.', symbols: [['D', 'Jarak pindah vertikal', 'cm (≥ 25)'], ['A', 'Sudut putar badan', '°']] },
    { f: 'LI = Beban / RWL', meaning: 'Indeks angkat. LI ≤ 1 aman; LI > 1 berisiko; LI > 3 sangat berisiko.', symbols: [['LI', 'Lifting Index', 'tanpa satuan']] },
  ],
  params: [
    { key: 'L', label: 'Berat beban', min: 1, max: 40, step: 0.5, value: 25, unit: 'kg' },
    { key: 'H', label: 'Jarak horizontal H', min: 25, max: 63, step: 1, value: 40, unit: 'cm' },
    { key: 'V', label: 'Tinggi tangan awal V', min: 0, max: 175, step: 5, value: 20, unit: 'cm' },
    { key: 'D', label: 'Jarak pindah vertikal D', min: 25, max: 175, step: 5, value: 80, unit: 'cm' },
    { key: 'A', label: 'Sudut putar badan A', min: 0, max: 135, step: 5, value: 30, unit: '°' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'RWL (batas aman)', value: c.RWL, unit: 'kg', digits: 2, main: true },
      { label: 'Lifting Index', value: c.LI, unit: '', digits: 2 },
      { label: 'HM · VM · DM · AM', value: `${c.HM.toFixed(2)} · ${c.VM.toFixed(2)} · ${c.DM.toFixed(2)} · ${c.AM.toFixed(2)}`, unit: '', text: true },
      { label: 'Penilaian', value: c.LI <= 1 ? 'Aman' : c.LI <= 3 ? 'Berisiko, perlu perbaikan' : 'Sangat berisiko', unit: '', text: true },
    ];
  },
  view: { camera: [5, 3, 6], target: [0, 1, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xbfb6a6, size: 12 });
    const skin = mat(0xe0b48a), cloth = mat(0x2f6fd6);
    const body = new THREE.Group(); scene.add(body);
    const torso = mesh(new THREE.BoxGeometry(0.5, 0.75, 0.3), cloth); torso.geometry.translate(0, 0.37, 0);
    const hip = new THREE.Group(); hip.position.y = 0.95; hip.add(torso); body.add(hip);
    const head = mesh(new THREE.SphereGeometry(0.16, 20, 14), skin, { y: 0.92 }); torso.add(head);
    [-0.12, 0.12].forEach((z) => body.add(mesh(new THREE.BoxGeometry(0.16, 0.95, 0.16), mat(0x333a48), { z, y: 0.47 })));
    const sack = mesh(new THREE.BoxGeometry(0.5, 0.3, 0.4), mat(0xe8dcc0, { roughness: 1 }));
    scene.add(sack);
    const pallet = mesh(new THREE.BoxGeometry(1, 0.15, 1), mat(0x9a6a3a), { x: 0 });
    scene.add(pallet);
    const tag = label('', { size: 0.32 });
    tag.position.set(0, 2.4, 0);
    scene.add(tag);
    return {
      update(p, t) {
        const c = calc(p), u = (Math.sin(t * 1.2) + 1) / 2, h = p.H / 100, v0 = p.V / 100, v1 = v0 + p.D / 100;
        const y = v0 + (v1 - v0) * u, ang = (p.A * Math.PI / 180) * u;
        body.rotation.y = ang;
        hip.rotation.z = -Math.max(0, Math.min(1.2, (0.95 - y) * 1.3));
        sack.position.set(Math.cos(ang) * (0.15 + h), Math.max(0.15, y), -Math.sin(ang) * (0.15 + h));
        sack.rotation.y = ang;
        pallet.position.set(Math.cos(p.A * Math.PI / 180) * (0.15 + h) , Math.max(0.07, v1 - 0.22), -Math.sin(p.A * Math.PI / 180) * (0.15 + h));
        sack.material.color.setHex(c.LI > 1 ? 0xffb2a0 : 0xd4f0c8);
        tag.setText(`Beban ${p.L} kg · RWL ${c.RWL.toFixed(1)} kg · LI ${c.LI.toFixed(2)}`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Beban diangkat pada H = 50 cm, V = 75 cm, D = 25 cm, tanpa memutar badan (A = 0). Pakai RWL = 23 · HM · VM · DM · AM dengan HM = 25 / H. Berapa kg RWL-nya?', preset: { H: 50, V: 75, D: 25, A: 0 }, answer: 11.5, tolerance: 0.01, unit: 'kg', explain: 'HM = 25/50 = 0,5; VM = 1; DM = 0,82 + 4,5/25 = 1; AM = 1. RWL = 23 × 0,5 = 11,5 kg.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Pekerja mengangkat karung 15 kg pada kondisi dengan RWL = 10 kg. Pakai LI = Beban / RWL. Berapa Lifting Index-nya?', answer: 1.5, tolerance: 0.01, unit: '', explain: 'LI = 15 / 10 = 1,5 → di atas 1, berisiko cedera punggung.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Karung diangkat dari tinggi V = 25 cm (dekat lantai), dengan H = 25 cm, D = 25 cm, A = 0. Pakai VM = 1 − 0,003 · |V − 75| lalu RWL = 23 · HM · VM · DM · AM. Berapa kg RWL-nya?', preset: { H: 25, V: 25, D: 25, A: 0 }, answer: 19.55, tolerance: 0.01, unit: 'kg', explain: 'VM = 1 − 0,003 × 50 = 0,85. Faktor lain = 1. RWL = 23 × 0,85 = 19,55 kg.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Mengapa memegang beban jauh dari badan (H besar) membuat RWL turun?', options: ['Karena beban jadi lebih ringan', 'Karena momen (gaya × jarak) pada punggung bawah membesar, sehingga otot dan tulang belakang menahan beban lebih besar', 'Karena tangan jadi lebih panjang', 'Tidak ada pengaruhnya'], answer: 1, explain: 'Prinsip tuas: beban yang sama pada lengan lebih panjang menghasilkan momen lebih besar di pinggang.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Teknologi apa yang paling tepat untuk mengurangi risiko angkat karung berulang di gudang?', options: ['Vacuum lifter / alat bantu angkat dan meja pengangkat (lift table) setinggi pinggang', 'Karung berwarna cerah', 'Musik di gudang', 'Sepatu sandal'], answer: 0, explain: 'Alat bantu angkat menghilangkan beban dari punggung, dan lift table menjaga V dekat 75 cm sehingga VM ≈ 1.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Coba di simulasi: perubahan desain stasiun kerja mana yang paling menaikkan RWL untuk kondisi awal (H 40, V 20, D 80, A 30)?', options: ['Menambah sudut putar badan menjadi 90°', 'Menaruh palet di atas meja setinggi pinggang dan mendekatkan beban ke badan (H 25, V 75)', 'Menurunkan palet ke lantai', 'Menjauhkan palet'], answer: 1, explain: 'Dengan H = 25 dan V = 75, HM dan VM menjadi 1. RWL naik dari ±9,5 kg menjadi ±18 kg.' },
  ],
};
