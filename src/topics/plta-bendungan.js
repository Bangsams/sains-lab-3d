import { mat, mesh, ground, label, particles } from '../lib/helpers.js';
import transmisi from '../labs/wiring-transmisi.js';

const calc = (p) => {
  const P = (p.eta / 100) * 1000 * 9.81 * p.Q * p.h;
  return { P: P / 1e6, E: (P / 1e6) * 8760 * (p.cf / 100) };
};

export default {
  id: 'plta-bendungan',
  subject: 'listrik',
  fresh: true,
  title: 'PLTA: Listrik dari Air Terjun Bendungan',
  tags: ['energi', 'keberlanjutan', 'industri'],
  summary: 'Berapa listrik yang dihasilkan air yang jatuh dari bendungan? Atur debit, tinggi jatuh, dan efisiensi turbin pada pembangkit listrik tenaga air.',
  story: `
    <p><strong>Studi kasus: PLTA Cirata, Jawa Barat.</strong> Waduk Cirata di Sungai Citarum menampung air dalam jumlah raksasa. Air dialirkan melalui pipa pesat (penstock) ke turbin di bawah bendungan dan memutar generator berkapasitas total ±1.000 MW.</p>
    <p>Energi berasal dari <strong>energi potensial</strong> air di ketinggian. Saat jatuh setinggi h, setiap kilogram air memberi energi m·g·h. Jika setiap detik mengalir Q meter kubik air (debit), dayanya sebanding dengan Q dan h.</p>
    <p>PLTA tidak selalu bekerja penuh karena air tergantung musim. Perbandingan produksi nyata dengan kapasitas penuhnya disebut <strong>faktor kapasitas</strong>.</p>`,
  concept: 'P = η · ρ · g · Q · h &nbsp;·&nbsp; E<sub>tahun</sub> = P · 8760 · CF',
  conceptNote: 'ρ air = 1000 kg/m³, g = 9,81 m/s². Q dalam m³/s, h dalam meter, P dalam watt (1 MW = 10⁶ W). 1 tahun = 8.760 jam.',
  equations: [
    { f: 'P = η · ρ · g · Q · h', meaning: 'Daya listrik dari air yang jatuh: makin banyak air per detik dan makin tinggi jatuhnya, makin besar dayanya.', symbols: [['P', 'Daya listrik', 'W'], ['η', 'Efisiensi turbin + generator', '%'], ['ρ', 'Massa jenis air = 1000', 'kg/m³'], ['Q', 'Debit air', 'm³/s'], ['h', 'Tinggi jatuh air (head)', 'm']] },
    { f: 'E<sub>tahun</sub> = P · 8760 · CF', meaning: 'Energi setahun dengan memperhitungkan faktor kapasitas (berapa persen waktu pembangkit bekerja penuh).', symbols: [['E', 'Energi per tahun', 'MWh'], ['CF', 'Faktor kapasitas', '%']] },
  ],
  params: [
    { key: 'Q', label: 'Debit air', min: 1, max: 200, step: 1, value: 50, unit: 'm³/s' },
    { key: 'h', label: 'Tinggi jatuh', min: 10, max: 200, step: 1, value: 80, unit: 'm' },
    { key: 'eta', label: 'Efisiensi turbin + generator', min: 60, max: 95, step: 1, value: 85, unit: '%' },
    { key: 'cf', label: 'Faktor kapasitas', min: 20, max: 80, step: 1, value: 50, unit: '%' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Daya listrik', value: c.P, unit: 'MW', digits: 2, main: true },
      { label: 'Energi per tahun', value: c.E, unit: 'MWh', digits: 0 },
      { label: 'Setara rumah (1.800 kWh/thn)', value: (c.E * 1000) / 1800, unit: 'rumah', digits: 0 },
      { label: 'Jenis turbin cocok', value: p.h > 150 ? 'Pelton (head tinggi)' : p.h > 30 ? 'Francis (head sedang)' : 'Kaplan (head rendah)', unit: '', text: true },
    ];
  },
  view: { camera: [8, 5, 10], target: [0, 2, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0x8ea86a, size: 18 });
    scene.add(mesh(new THREE.BoxGeometry(1, 5, 8), mat(0xb0b7c3, { roughness: 0.9 }), { x: -1, y: 2.5 }));
    const res = mesh(new THREE.BoxGeometry(6, 1, 8), new THREE.MeshStandardMaterial({ color: 0x2a6fb0, transparent: true, opacity: 0.7 }), { x: -4.5, shadow: false });
    scene.add(res);
    const pipe = mesh(new THREE.CylinderGeometry(0.25, 0.25, 5, 16), mat(0x5a6070, { metalness: 0.6 }));
    pipe.rotation.z = Math.PI / 4; pipe.position.set(1, 2, 0); scene.add(pipe);
    scene.add(mesh(new THREE.BoxGeometry(2, 1.6, 2.4), mat(0xe8eef9), { x: 3.2, y: 0.8 }));
    const rotor = new THREE.Group(); rotor.position.set(3.2, 1.9, 1.3);
    for (let k = 0; k < 6; k++) { const b = mesh(new THREE.BoxGeometry(0.08, 0.7, 0.2), mat(0xf5d76e, { metalness: 0.6 })); b.geometry.translate(0, 0.35, 0); b.rotation.z = (k * Math.PI) / 3; rotor.add(b); }
    scene.add(rotor);
    const fall = particles(80, 0x8fd0ff, 0.07, 0.8);
    scene.add(fall);
    const tag = label('', { size: 0.45 });
    tag.position.set(1, 5.6, 0);
    scene.add(tag);
    return {
      update(p, t, dt) {
        const c = calc(p), lvl = 0.5 + (p.h / 200) * 4.2;
        res.scale.y = lvl; res.position.y = lvl / 2;
        const n = Math.round(Math.min(80, 10 + p.Q * 0.4));
        for (let i = 0; i < 80; i++) { const u = (t * 0.9 + i / 80) % 1; fall.setAt(i, -0.4 + u * 3, lvl - u * (lvl - 0.4), Math.sin(i * 1.7) * 0.15, i < n ? 1 : 0); }
        fall.instanceMatrix.needsUpdate = true;
        rotor.rotation.z -= dt * (1 + c.P / 15);
        tag.setText(`${c.P.toFixed(1)} MW · ${Math.round(c.E).toLocaleString('id-ID')} MWh/tahun`);
      },
    };
  },
  wiring: transmisi.wiring,
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'PLTA kecil dengan debit 20 m³/s, tinggi jatuh 100 m, dan efisiensi 90%. Pakai P = η · ρ · g · Q · h. Berapa MW dayanya?', preset: { Q: 20, h: 100, eta: 90 }, answer: 17.66, tolerance: 0.01, unit: 'MW', explain: 'P = 0,9 × 1000 × 9,81 × 20 × 100 = 17.658.000 W ≈ 17,66 MW.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Sebuah PLTA 10 MW memiliki faktor kapasitas 50%. Pakai E = P · 8760 · CF. Berapa MWh energinya per tahun?', answer: 43800, tolerance: 0.01, unit: 'MWh', explain: 'E = 10 × 8.760 × 0,5 = 43.800 MWh.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Insinyur ingin daya 50 MW dari tinggi jatuh 100 m dengan efisiensi 85%. Pakai P = η · ρ · g · Q · h untuk mencari Q. Berapa m³/s debit yang dibutuhkan?', preset: { h: 100, eta: 85, Q: 60 }, answer: 60, tolerance: 0.02, unit: 'm³/s', explain: 'Q = P / (η · ρ · g · h) = 50.000.000 / (0,85 × 1000 × 9,81 × 100) ≈ 60 m³/s.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Urutan perubahan energi pada PLTA yang benar adalah…', options: ['Listrik → gerak → potensial', 'Energi potensial air → energi kinetik air → energi putar turbin → energi listrik', 'Panas → cahaya → listrik', 'Kimia → listrik'], answer: 1, explain: 'Air di ketinggian punya energi potensial; saat jatuh menjadi kinetik, memutar turbin, lalu generator mengubahnya menjadi listrik.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'PLTA di Waduk Cirata juga memakai teknologi “pumped storage” di beberapa negara lain. Apa maksud PLTA pumped storage?', options: ['PLTA yang memompa air ke waduk atas saat listrik berlebih, lalu melepasnya lagi saat beban puncak', 'PLTA yang memakai bensin', 'PLTA tanpa turbin', 'PLTA yang hanya bekerja malam hari'], answer: 0, explain: 'Pumped storage bekerja seperti baterai raksasa: menyimpan energi sebagai air di ketinggian dan menghasilkan listrik saat dibutuhkan.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Sebuah lokasi di pegunungan punya tinggi jatuh sangat tinggi (300 m) tetapi debit kecil. Jenis turbin apa yang paling cocok?', preset: { h: 200, Q: 5 }, options: ['Kaplan', 'Pelton', 'Turbin angin', 'Francis untuk head rendah'], answer: 1, explain: 'Turbin Pelton memakai semburan air bertekanan tinggi yang menghantam mangkuk-mangkuk, cocok untuk head tinggi dan debit kecil. Kaplan cocok untuk head rendah dan debit besar.' },
  ],
};
