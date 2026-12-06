import { mat, mesh, ground, label, particles } from '../lib/helpers.js';
import lampu from '../labs/wiring-lampu.js';

const calc = (p) => {
  const C = p.C * 1e-6, R = p.R * 1000;
  return { Q: C * p.V, E: 0.5 * C * p.V * p.V, tau: R * C };
};

export default {
  id: 'kapasitor-kilat',
  subject: 'listrik',
  fresh: true,
  title: 'Kapasitor: Lampu Kilat Kamera & Defibrilator',
  tags: ['sehari-hari', 'energi'],
  summary: 'Bagaimana lampu kilat dan alat kejut jantung melepas energi besar dalam sekejap? Hitung muatan, energi, dan waktu pengisian kapasitor.',
  story: `
    <p><strong>Studi kasus: AED di stasiun MRT.</strong> Di stasiun dan bandara kini tersedia AED (defibrilator otomatis) untuk menolong orang yang jantungnya berhenti. Alat ini mengisi <strong>kapasitor</strong> selama beberapa detik dari baterai, lalu melepas seluruh energinya ke jantung dalam beberapa milidetik. Lampu kilat kamera bekerja dengan prinsip yang sama.</p>
    <p>Kapasitor terdiri dari dua pelat logam yang dipisahkan bahan isolator. Saat diisi, muatan positif menumpuk di satu pelat dan muatan negatif di pelat lain. Kemampuannya menyimpan muatan disebut <strong>kapasitansi C</strong> (satuan farad).</p>
    <p>Kapasitor tidak terisi seketika. Kecepatan pengisiannya ditentukan <strong>konstanta waktu τ = R·C</strong>; setelah ±5τ kapasitor praktis penuh.</p>`,
  concept: 'Q = C · V &nbsp;·&nbsp; E = ½ · C · V² &nbsp;·&nbsp; τ = R · C',
  conceptNote: '1 µF = 10⁻⁶ F, 1 kΩ = 1000 Ω. Kapasitor terisi ±63% setelah τ dan ±99% setelah 5τ.',
  equations: [
    { f: 'Q = C · V', meaning: 'Muatan yang tersimpan sebanding dengan kapasitansi dan tegangan pengisian.', symbols: [['Q', 'Muatan listrik', 'C (coulomb)'], ['C', 'Kapasitansi', 'F (farad)'], ['V', 'Tegangan', 'V']] },
    { f: 'E = ½ · C · V²', meaning: 'Energi yang tersimpan. Tegangan 2× membuat energi 4×, karena itu alat kejut memakai tegangan ribuan volt.', symbols: [['E', 'Energi tersimpan', 'J']] },
    { f: 'τ = R · C', meaning: 'Konstanta waktu pengisian lewat resistor R. Makin besar R atau C, makin lama mengisi.', symbols: [['τ', 'Konstanta waktu', 's'], ['R', 'Hambatan pengisi', 'Ω']] },
  ],
  params: [
    { key: 'C', label: 'Kapasitansi', min: 10, max: 2000, step: 10, value: 470, unit: 'µF' },
    { key: 'V', label: 'Tegangan pengisian', min: 5, max: 400, step: 5, value: 300, unit: 'V' },
    { key: 'R', label: 'Hambatan pengisi', min: 0.1, max: 100, step: 0.1, value: 10, unit: 'kΩ' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Energi tersimpan', value: c.E, unit: 'J', digits: 2, main: true },
      { label: 'Muatan', value: c.Q * 1000, unit: 'mC', digits: 1 },
      { label: 'Konstanta waktu τ', value: c.tau, unit: 's', digits: 2 },
      { label: 'Waktu hampir penuh (5τ)', value: 5 * c.tau, unit: 's', digits: 1 },
    ];
  },
  view: { camera: [3, 3, 7], target: [0, 1.4, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xc9cfd6, size: 12 });
    const plateM = mat(0xc9d3e6, { metalness: 0.8, roughness: 0.3 });
    const p1 = mesh(new THREE.BoxGeometry(0.1, 2, 1.6), plateM, { x: -0.6, y: 1.4 }), p2 = mesh(new THREE.BoxGeometry(0.1, 2, 1.6), plateM, { x: 0.6, y: 1.4 });
    scene.add(p1, p2, mesh(new THREE.BoxGeometry(1.1, 1.9, 1.5), new THREE.MeshPhysicalMaterial({ color: 0x93b6ff, transparent: true, opacity: 0.12 }), { y: 1.4, shadow: false }));
    const plus = particles(60, 0xff5a4a, 0.07), minus = particles(60, 0x5a9bff, 0.07);
    scene.add(plus, minus);
    const bulb = mesh(new THREE.SphereGeometry(0.35, 24, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x000000 }), { x: 2.2, y: 1.8 });
    scene.add(bulb, mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.4, 16), mat(0x8f9bb0, { metalness: 0.7 }), { x: 2.2, y: 1.35 }));
    const tag = label('', { size: 0.4 });
    tag.position.set(0, 3.2, 0);
    scene.add(tag);
    return {
      update(p, t) {
        const c = calc(p), cyc = 6, u = t % cyc, charge = u < 5 ? 1 - Math.exp(-u / 1) : 0, n = Math.round(60 * charge * Math.min(1, c.Q / 0.2 + 0.2));
        for (let i = 0; i < 60; i++) { const y = 0.6 + ((i * 0.618) % 1) * 1.6, z = -0.65 + ((i * 0.37) % 1) * 1.3; plus.setAt(i, -0.5, y, z, i < n ? 1 : 0); minus.setAt(i, 0.5, y, z, i < n ? 1 : 0); }
        plus.instanceMatrix.needsUpdate = minus.instanceMatrix.needsUpdate = true;
        const flash = u >= 5 ? Math.max(0, 1 - (u - 5) * 4) : 0;
        bulb.material.emissive.setRGB(flash, flash * 0.95, flash * 0.7);
        bulb.scale.setScalar(1 + flash * 0.4);
        tag.setText(u < 5 ? `mengisi… ${Math.round(charge * 100)}% · E = ${c.E.toFixed(1)} J` : `KILAT! ${c.E.toFixed(1)} J dilepas`);
      },
    };
  },
  wiring: lampu.wiring,
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Kapasitor 1.000 µF diisi sampai 12 V. Pakai Q = C · V. Berapa mC muatannya?', preset: { C: 1000, V: 12 }, answer: 12, tolerance: 0.01, unit: 'mC', explain: 'Q = 0,001 F × 12 V = 0,012 C = 12 mC.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Lampu kilat memakai kapasitor 100 µF yang diisi sampai 300 V. Pakai E = ½ · C · V². Berapa joule energinya?', preset: { C: 100, V: 300 }, answer: 4.5, tolerance: 0.01, unit: 'J', explain: 'E = ½ × 0,0001 × 300² = ½ × 0,0001 × 90.000 = 4,5 J.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Kapasitor 470 µF diisi lewat resistor 10 kΩ. Pakai τ = R · C. Berapa detik konstanta waktunya?', preset: { C: 470, R: 10 }, answer: 4.7, tolerance: 0.01, unit: 's', explain: 'τ = 10.000 × 0,00047 = 4,7 s. Kapasitor hampir penuh setelah 5τ ≈ 23,5 s.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Apa beda utama cara kapasitor dan baterai menyimpan energi?', options: ['Kapasitor menyimpan energi dalam medan listrik di antara dua pelat; baterai menyimpannya lewat reaksi kimia', 'Keduanya sama persis', 'Kapasitor memakai bahan bakar', 'Baterai menyimpan energi dalam medan magnet'], answer: 0, explain: 'Karena tidak perlu reaksi kimia, kapasitor bisa melepas energinya jauh lebih cepat daripada baterai.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Mengapa AED (defibrilator) memakai kapasitor, bukan langsung baterainya?', options: ['Agar lebih murah', 'Kapasitor bisa melepas energi besar (±150–200 J) dalam beberapa milidetik, yang tidak bisa dilakukan baterai', 'Agar alatnya berwarna', 'Karena baterai tidak bisa diisi'], answer: 1, explain: 'Baterai mengisi kapasitor perlahan selama beberapa detik, lalu kapasitor melepasnya sekaligus sebagai kejutan.' },
    { stem: 'E', type: 'num', kind: 'Rekayasa', prompt: 'Insinyur merancang defibrilator yang menyimpan 200 J pada tegangan 2.000 V. Pakai E = ½ · C · V². Berapa µF kapasitansi yang dibutuhkan?', answer: 100, tolerance: 0.01, unit: 'µF', explain: 'C = 2E / V² = 400 / 4.000.000 = 0,0001 F = 100 µF.' },
  ],
};
