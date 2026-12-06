import { mat, mesh, label } from '../lib/helpers.js';

const GM = 398600, RE = 6371;
const calc = (p) => {
  const r1 = RE + p.h1, r2 = RE + p.h2, a = (r1 + r2) / 2;
  const v1 = Math.sqrt(GM / r1), v2 = Math.sqrt(GM / r2);
  const vp = Math.sqrt(GM * (2 / r1 - 1 / a)), va = Math.sqrt(GM * (2 / r2 - 1 / a));
  const dv1 = vp - v1, dv2 = v2 - va, t = Math.PI * Math.sqrt(a ** 3 / GM);
  return { r1, r2, a, v1, v2, vp, va, dv1, dv2, dv: Math.abs(dv1) + Math.abs(dv2), t };
};

export default {
  id: 'transfer-hohmann',
  subject: 'aerospace',
  fresh: true,
  title: 'Transfer Hohmann: Pindah Orbit Hemat Bahan Bakar',
  tags: ['industri'],
  summary: 'Bagaimana satelit pindah dari orbit rendah ke orbit geostasioner dengan bahan bakar paling hemat? Hitung dua pembakaran mesin dan lama perjalanannya.',
  story: `
    <p><strong>Studi kasus: Satelit komunikasi menuju GEO.</strong> Roket biasanya tidak langsung mengantar satelit ke ketinggian 35.786 km. Satelit dilepas di orbit yang lebih rendah, lalu harus “naik kelas” sendiri. Caranya yang paling hemat ditemukan insinyur Jerman Walter Hohmann pada 1925.</p>
    <p><strong>Transfer Hohmann</strong> memakai sebuah orbit elips yang menyinggung orbit awal (di titik terdekat, perigee) dan orbit tujuan (di titik terjauh, apogee). Mesin dinyalakan dua kali: pembakaran pertama di perigee untuk masuk ke elips, pembakaran kedua di apogee untuk membulatkan orbit.</p>
    <p>Kecepatan di setiap titik orbit dihitung dengan <strong>persamaan vis-viva</strong>.</p>`,
  concept: 'a = (r₁ + r₂)/2 &nbsp;·&nbsp; v = √(GM · (2/r − 1/a)) &nbsp;·&nbsp; Δv₁ = v<sub>p</sub> − v₁ &nbsp;·&nbsp; t = π · √(a³ / GM)',
  conceptNote: 'GM Bumi = 398.600 km³/s², R Bumi = 6.371 km, r = R + h. Kecepatan orbit lingkaran v = √(GM / r).',
  equations: [
    { f: 'a = (r₁ + r₂) / 2', meaning: 'Setengah sumbu panjang elips transfer: rata-rata jarak orbit awal dan orbit tujuan dari pusat Bumi.', symbols: [['a', 'Setengah sumbu panjang', 'km'], ['r₁, r₂', 'Jari-jari orbit awal dan tujuan (R + h)', 'km']] },
    { f: 'v = √(GM · (2/r − 1/a))', meaning: 'Persamaan vis-viva: kecepatan di titik berjarak r pada orbit dengan setengah sumbu a. Untuk orbit lingkaran (a = r) menjadi v = √(GM/r).', symbols: [['v<sub>p</sub>', 'Kecepatan di perigee elips transfer', 'km/s'], ['v<sub>a</sub>', 'Kecepatan di apogee elips transfer', 'km/s']] },
    { f: 'Δv₁ = v<sub>p</sub> − v₁ &nbsp;·&nbsp; Δv₂ = v₂ − v<sub>a</sub>', meaning: 'Dua pembakaran mesin: satu untuk masuk ke elips, satu untuk membulatkan orbit di tujuan.', symbols: [['Δv', 'Perubahan kecepatan dari mesin', 'km/s']] },
    { f: 't = π · √(a³ / GM)', meaning: 'Lama perjalanan transfer: setengah periode orbit elips.', symbols: [['t', 'Waktu transfer', 's']] },
  ],
  params: [
    { key: 'h1', label: 'Ketinggian orbit awal', min: 200, max: 2000, step: 10, value: 300, unit: 'km' },
    { key: 'h2', label: 'Ketinggian orbit tujuan', min: 2500, max: 40000, step: 50, value: 35800, unit: 'km' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Δv total', value: c.dv, unit: 'km/s', digits: 2, main: true },
      { label: 'Δv₁ (di perigee)', value: c.dv1, unit: 'km/s', digits: 2 },
      { label: 'Δv₂ (di apogee)', value: c.dv2, unit: 'km/s', digits: 2 },
      { label: 'Setengah sumbu a', value: c.a, unit: 'km', digits: 0 },
      { label: 'Waktu transfer', value: c.t / 3600, unit: 'jam', digits: 2 },
    ];
  },
  view: { camera: [0, 14, 9], target: [0, 0, 0] },
  scene({ THREE, scene }) {
    const earth = mesh(new THREE.SphereGeometry(1, 48, 24), mat(0x2a6fb0, { roughness: 0.8 }));
    scene.add(earth);
    const ring = (col) => { const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 128 }, (_, i) => new THREE.Vector3(Math.cos((i / 128) * 6.283), 0, Math.sin((i / 128) * 6.283)))), new THREE.LineBasicMaterial({ color: col })); scene.add(l); return l; };
    const o1 = ring(0x5fd6c4), o2 = ring(0x93b6ff);
    const tr = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineDashedMaterial({ color: 0xf5d76e, dashSize: 0.2, gapSize: 0.12 }));
    scene.add(tr);
    const sat = mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), mat(0xd9c26a, { metalness: 0.7 }));
    scene.add(sat);
    const burn = mesh(new THREE.SphereGeometry(0.18, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0 }), { shadow: false });
    scene.add(burn);
    const tag = label('', { size: 0.45 });
    tag.position.set(0, 2.2, 0);
    scene.add(tag);
    let key = '', S = 1, A = 1, e = 0;
    return {
      update(p, t) {
        const c = calc(p);
        const k = `${p.h1}|${p.h2}`;
        if (k !== key) {
          key = k; S = 6.5 / c.r2;
          o1.scale.setScalar(c.r1 * S); o2.scale.setScalar(c.r2 * S); earth.scale.setScalar(RE * S < 0.35 ? 0.35 : RE * S);
          A = c.a * S; e = (c.r2 - c.r1) / (c.r2 + c.r1);
          const pts = []; for (let i = 0; i <= 64; i++) { const th = (i / 64) * Math.PI, r = (A * (1 - e * e)) / (1 + e * Math.cos(th)); pts.push(new THREE.Vector3(r * Math.cos(th), 0, -r * Math.sin(th))); }
          tr.geometry.dispose(); tr.geometry = new THREE.BufferGeometry().setFromPoints(pts); tr.computeLineDistances();
          tag.setText(`Δv ${c.dv.toFixed(2)} km/s · ${(c.t / 3600).toFixed(1)} jam`);
        }
        const u = (t % 9) / 9;
        let x, z, b = 0;
        if (u < 0.25) { const th = -Math.PI / 2 + (u / 0.25) * (Math.PI / 2), r = c.r1 * S; x = r * Math.cos(th); z = -r * Math.sin(th); if (u > 0.22) b = 1; }
        else if (u < 0.65) { const th = ((u - 0.25) / 0.4) * Math.PI, r = (A * (1 - e * e)) / (1 + e * Math.cos(th)); x = r * Math.cos(th); z = -r * Math.sin(th); if (u > 0.62) b = 1; }
        else { const th = Math.PI + ((u - 0.65) / 0.35) * Math.PI, r = c.r2 * S; x = r * Math.cos(th); z = -r * Math.sin(th); }
        sat.position.set(x, 0, z); burn.position.set(x, 0, z); burn.material.opacity = b * 0.8;
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Satelit pindah dari orbit 300 km ke 35.786 km (R Bumi = 6.371 km). Pakai r = R + h lalu a = (r₁ + r₂) / 2. Berapa km setengah sumbu panjang elips transfernya?', preset: { h1: 300, h2: 35800 }, answer: 24414, tolerance: 0.01, unit: 'km', explain: 'r₁ = 6.671 km, r₂ = 42.157 km. a = (6.671 + 42.157) / 2 = 24.414 km.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Di orbit awal satelit melaju v₁ = 7,73 km/s. Pada perigee elips transfer kecepatan yang dibutuhkan v_p = 10,16 km/s. Pakai Δv₁ = v_p − v₁. Berapa km/s pembakaran pertamanya?', preset: { h1: 300, h2: 35800 }, answer: 2.43, tolerance: 0.02, unit: 'km/s', explain: 'Δv₁ = 10,16 − 7,73 = 2,43 km/s.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Untuk a = 24.414 km, pakai t = π · √(a³ / GM) dengan GM = 398.600 km³/s². Berapa jam waktu transfernya?', preset: { h1: 300, h2: 35800 }, answer: 5.27, tolerance: 0.02, unit: 'jam', explain: 'a³ / GM ≈ 3,651 × 10⁷. Akarnya ≈ 6.042 s. t = π × 6.042 ≈ 18.982 s ≈ 5,27 jam.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Mengapa transfer Hohmann dianggap cara paling hemat untuk pindah antara dua orbit lingkaran?', options: ['Karena mesin menyala terus-menerus', 'Karena hanya butuh dua pembakaran singkat pada orbit elips yang menyinggung kedua orbit', 'Karena satelit didorong angin matahari', 'Karena tidak memakai gravitasi'], answer: 1, explain: 'Elips transfer memanfaatkan gravitasi Bumi: setelah pembakaran pertama, satelit “meluncur” tanpa mesin sampai apogee.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Orbit elips perantara tempat roket melepas satelit komunikasi sebelum satelit naik ke GEO disebut…', options: ['GTO (Geostationary Transfer Orbit)', 'ISS', 'LEO', 'Orbit kutub'], answer: 0, explain: 'Satelit di GTO memakai mesinnya sendiri (kimia atau listrik/ion) untuk melakukan pembakaran di apogee dan membulatkan orbit di GEO.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Pada transfer Hohmann, di titik mana pembakaran kedua (Δv₂) harus dilakukan?', options: ['Di perigee (titik terdekat ke Bumi)', 'Di apogee (titik terjauh), saat satelit mencapai ketinggian orbit tujuan', 'Di tengah perjalanan', 'Tidak perlu pembakaran kedua'], answer: 1, explain: 'Di apogee satelit paling lambat (v_a). Menambah Δv₂ = v₂ − v_a membuatnya melaju dengan kecepatan orbit lingkaran tujuan.' },
  ],
};
