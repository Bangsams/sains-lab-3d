import { mat, mesh, ground, label, particles } from '../lib/helpers.js';
import motor from '../labs/wiring-motor.js';

const calc = (p) => {
  const S = Math.sqrt(3) * p.V * p.I, P = S * p.pf, Q = Math.sqrt(Math.max(0, S * S - P * P));
  return { S: S / 1000, P: P / 1000, Q: Q / 1000 };
};

export default {
  id: 'faktor-daya',
  subject: 'listrik',
  fresh: true,
  title: 'Faktor Daya & Listrik 3 Fasa di Pabrik',
  tags: ['industri', 'energi'],
  summary: 'Pabrik dengan banyak motor sering kena denda karena faktor daya rendah. Hitung daya nyata, daya semu, dan daya reaktif listrik 3 fasa.',
  story: `
    <p><strong>Studi kasus: Pabrik tekstil di Pekalongan.</strong> Tagihan listrik sebuah pabrik tekstil mencantumkan denda “kVARh”. Penyebabnya puluhan motor induksi penggerak mesin tenun yang membuat <strong>faktor daya</strong> pabrik turun ke 0,75.</p>
    <p>Pada listrik bolak-balik ada tiga jenis daya. <strong>Daya nyata P</strong> (kW) benar-benar menjadi kerja. <strong>Daya reaktif Q</strong> (kVAR) hanya bolak-balik untuk membentuk medan magnet motor. <strong>Daya semu S</strong> (kVA) adalah gabungan keduanya yang harus disediakan jaringan. Ketiganya membentuk <em>segitiga daya</em>.</p>
    <p>Faktor daya cos φ = P/S. Makin rendah, makin besar arus yang mengalir untuk kerja yang sama, sehingga kabel lebih panas dan PLN mengenakan denda.</p>`,
  concept: 'S = √3 · V · I &nbsp;·&nbsp; P = √3 · V · I · cos φ &nbsp;·&nbsp; S² = P² + Q²',
  conceptNote: 'V = tegangan antarfasa (umumnya 380 V di Indonesia), I = arus per fasa, cos φ = faktor daya. √3 ≈ 1,732.',
  equations: [
    { f: 'S = √3 · V · I', meaning: 'Daya semu sistem 3 fasa: daya total yang harus disediakan jaringan.', symbols: [['S', 'Daya semu', 'VA'], ['V', 'Tegangan antarfasa', 'V'], ['I', 'Arus per fasa', 'A']] },
    { f: 'P = √3 · V · I · cos φ &nbsp;·&nbsp; cos φ = P / S', meaning: 'Daya nyata: bagian yang benar-benar menjadi kerja (putaran mesin, panas, cahaya).', symbols: [['P', 'Daya nyata', 'W'], ['cos φ', 'Faktor daya (0–1)', 'tanpa satuan']] },
    { f: 'S² = P² + Q²', meaning: 'Segitiga daya: daya reaktif Q adalah sisi tegak, daya nyata P sisi datar, daya semu S sisi miring.', symbols: [['Q', 'Daya reaktif', 'VAR']] },
  ],
  params: [
    { key: 'V', label: 'Tegangan antarfasa', min: 220, max: 400, step: 10, value: 380, unit: 'V' },
    { key: 'I', label: 'Arus per fasa', min: 10, max: 500, step: 5, value: 100, unit: 'A' },
    { key: 'pf', label: 'Faktor daya cos φ', min: 0.5, max: 1, step: 0.01, value: 0.75, unit: '' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Daya nyata P', value: c.P, unit: 'kW', digits: 1, main: true },
      { label: 'Daya semu S', value: c.S, unit: 'kVA', digits: 1 },
      { label: 'Daya reaktif Q', value: c.Q, unit: 'kVAR', digits: 1 },
      { label: 'Status PLN', value: p.pf < 0.85 ? 'Kena denda kVARh (cos φ < 0,85)' : 'Aman', unit: '', text: true },
    ];
  },
  view: { camera: [2, 4, 9], target: [0, 1.5, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xb9c0cc, size: 14 });
    const cols = [0xff5a4a, 0xf5d76e, 0x5a9bff];
    const waves = cols.map((c, k) => { const m = particles(40, c, 0.06); scene.add(m); scene.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 6, 8), mat(0x444444), { x: -1, y: 0.6 + k * 0.5, shadow: false })).children; return m; });
    scene.children.filter((o) => o.geometry?.type === 'CylinderGeometry' && o.position.x === -1).forEach((o) => { o.rotation.z = Math.PI / 2; });
    const motorBody = mesh(new THREE.CylinderGeometry(0.6, 0.6, 1.4, 24), mat(0x2f6fd6, { metalness: 0.4 }), { x: 2.6, y: 1.1 });
    motorBody.rotation.z = Math.PI / 2;
    const shaft = mesh(new THREE.BoxGeometry(0.15, 0.8, 0.15), mat(0xd0d6e0, { metalness: 0.8 }), { x: 3.5, y: 1.1 });
    scene.add(motorBody, shaft);
    const tri = new THREE.Group(); tri.position.set(-3.2, 2.4, 0); scene.add(tri);
    const line = (c) => { const l = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: c })); tri.add(l); return l; };
    const lp = line(0x5fd6c4), lq = line(0xffa36b), ls = line(0xf5f5f5);
    const tp = label('P', { size: 0.3, color: '#5fd6c4' }), tq = label('Q', { size: 0.3, color: '#ffa36b' }), ts = label('S', { size: 0.3 });
    tri.add(tp, tq, ts);
    const tag = label('', { size: 0.4 });
    tag.position.set(0, 3.8, 0);
    scene.add(tag);
    return {
      update(p, t) {
        const c = calc(p), k = 2.2 / Math.max(c.S, 1);
        waves.forEach((m, j) => { for (let i = 0; i < 40; i++) { const x = -4 + (i / 40) * 6; m.setAt(i, x, 0.6 + j * 0.5 + 0.15 * Math.sin(x * 2 - t * 6 + j * 2.09), 0, 1); } m.instanceMatrix.needsUpdate = true; });
        shaft.rotation.x = t * (2 + 8 * p.pf);
        const P = c.P * k, Q = c.Q * k;
        lp.geometry.dispose(); lp.geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(P, 0, 0)]);
        lq.geometry.dispose(); lq.geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(P, 0, 0), new THREE.Vector3(P, Q, 0)]);
        ls.geometry.dispose(); ls.geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(P, Q, 0)]);
        tp.position.set(P / 2, -0.25, 0); tq.position.set(P + 0.3, Q / 2, 0); ts.position.set(P / 2 - 0.2, Q / 2 + 0.25, 0);
        tag.setText(`P ${c.P.toFixed(1)} kW · S ${c.S.toFixed(1)} kVA · cos φ ${p.pf.toFixed(2)}`);
      },
    };
  },
  wiring: motor.wiring,
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Motor 3 fasa bekerja pada 380 V, arus 50 A, dan cos φ = 0,8. Pakai P = √3 · V · I · cos φ (√3 ≈ 1,732). Berapa kW daya nyatanya?', preset: { V: 380, I: 50, pf: 0.8 }, answer: 26.3, tolerance: 0.01, unit: 'kW', explain: 'P = 1,732 × 380 × 50 × 0,8 ≈ 26.327 W ≈ 26,3 kW.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Panel pabrik 380 V mengalirkan 100 A per fasa. Pakai S = √3 · V · I. Berapa kVA daya semunya?', preset: { V: 380, I: 100 }, answer: 65.8, tolerance: 0.01, unit: 'kVA', explain: 'S = 1,732 × 380 × 100 ≈ 65.818 VA ≈ 65,8 kVA.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Sebuah gedung memakai daya nyata 40 kW dari daya semu 50 kVA. Pakai cos φ = P / S. Berapa faktor dayanya?', answer: 0.8, tolerance: 0.01, unit: '', explain: 'cos φ = 40 / 50 = 0,8. Daya reaktifnya Q = √(50² − 40²) = 30 kVAR.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Faktor daya pabrik rendah (misalnya 0,7) biasanya disebabkan oleh…', options: ['Lampu pijar', 'Banyak motor induksi yang membutuhkan daya reaktif untuk membentuk medan magnet', 'Pemanas listrik (heater)', 'Panel surya'], answer: 1, explain: 'Beban resistif (pemanas, lampu pijar) punya cos φ ≈ 1. Motor dan trafo menarik daya reaktif sehingga cos φ turun.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Peralatan apa yang dipasang pabrik untuk menaikkan faktor daya dan menghindari denda kVARh?', options: ['Genset tambahan', 'Kapasitor bank', 'Lampu LED', 'Kabel yang lebih panjang'], answer: 1, explain: 'Kapasitor bank menyediakan daya reaktif secara lokal, sehingga jaringan PLN tidak perlu memasoknya. Coba naikkan cos φ ke 0,95 di simulasi.' },
    { stem: 'E', type: 'num', kind: 'Rekayasa', prompt: 'Pabrik butuh daya nyata 100 kW pada 380 V dengan cos φ = 0,8. Pakai P = √3 · V · I · cos φ untuk mencari I. Berapa ampere arus per fasanya (untuk memilih ukuran kabel)?', answer: 190, tolerance: 0.02, unit: 'A', explain: 'I = P / (√3 · V · cos φ) = 100.000 / (1,732 × 380 × 0,8) ≈ 190 A. Dengan cos φ = 0,95, arusnya turun ke ±160 A.' },
  ],
};
