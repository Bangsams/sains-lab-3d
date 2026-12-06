import { mat, mesh, label } from '../lib/helpers.js';

const calc = (p) => {
  const inv = 1 / p.f - 1 / p.s, si = inv === 0 ? Infinity : 1 / inv, M = si / p.s;
  return { si, M, hi: M * p.h, D: 100 / p.f };
};

export default {
  id: 'lensa-kamera',
  subject: 'fisika',
  fresh: true,
  title: 'Lensa Kamera HP & Kacamata',
  tags: ['sehari-hari'],
  summary: 'Di mana bayangan terbentuk, seberapa besar, dan berapa “minus” kacamata? Geser benda di depan lensa cembung dan lihat sinarnya.',
  story: `
    <p><strong>Studi kasus: Foto produk UMKM dan kacamata baru.</strong> Dina memotret produk kerajinan untuk toko daring memakai kamera ponsel. Saat benda didekatkan, gambarnya kabur sampai kamera “mencari fokus”. Sementara itu adiknya baru diperiksa di optik dan diberi resep kacamata −2.</p>
    <p>Keduanya dijelaskan oleh <strong>rumus lensa tipis</strong>. Lensa cembung mengumpulkan cahaya ke titik fokus f. Jarak benda s dan jarak bayangan s' saling berhubungan, dan perbandingannya menentukan <strong>perbesaran</strong>.</p>
    <p>Kekuatan lensa kacamata dinyatakan dalam <strong>dioptri</strong>, yaitu kebalikan jarak fokus dalam meter. Lensa cekung (minus) dipakai penderita rabun jauh.</p>`,
  concept: '1/f = 1/s + 1/s\' &nbsp;·&nbsp; M = s\' / s = h\' / h &nbsp;·&nbsp; P = 100 / f(cm)',
  conceptNote: 'Semua jarak dalam cm. s\' positif berarti bayangan nyata dan terbalik di belakang lensa. Jika s < f, bayangan maya.',
  equations: [
    { f: '1/f = 1/s + 1/s\'', meaning: 'Hubungan jarak benda, jarak bayangan, dan jarak fokus lensa.', symbols: [['f', 'Jarak fokus lensa', 'cm'], ['s', 'Jarak benda ke lensa', 'cm'], ['s\'', 'Jarak bayangan ke lensa', 'cm']] },
    { f: 'M = s\' / s &nbsp;·&nbsp; h\' = M · h', meaning: 'Perbesaran: berapa kali bayangan lebih besar (M > 1) atau lebih kecil (M < 1) dari bendanya.', symbols: [['M', 'Perbesaran', 'kali'], ['h, h\'', 'Tinggi benda dan tinggi bayangan', 'cm']] },
    { f: 'P = 1 / f(m) = 100 / f(cm)', meaning: 'Kekuatan lensa dalam dioptri. Lensa cembung bernilai plus, lensa cekung bernilai minus.', symbols: [['P', 'Kekuatan lensa', 'dioptri (D)']] },
  ],
  params: [
    { key: 'f', label: 'Jarak fokus lensa', min: 2, max: 50, step: 0.5, value: 10, unit: 'cm' },
    { key: 's', label: 'Jarak benda', min: 5, max: 200, step: 0.5, value: 30, unit: 'cm' },
    { key: 'h', label: 'Tinggi benda', min: 1, max: 20, step: 0.5, value: 5, unit: 'cm' },
  ],
  compute(p) {
    const c = calc(p), real = c.si > 0 && Number.isFinite(c.si);
    return [
      { label: 'Jarak bayangan s\'', value: Number.isFinite(c.si) ? c.si : 9999, unit: 'cm', digits: 1, main: true },
      { label: 'Perbesaran M', value: Number.isFinite(c.M) ? Math.abs(c.M) : 9999, unit: 'kali', digits: 2 },
      { label: 'Tinggi bayangan', value: Number.isFinite(c.hi) ? Math.abs(c.hi) : 9999, unit: 'cm', digits: 2 },
      { label: 'Kekuatan lensa', value: c.D, unit: 'dioptri', digits: 2 },
      { label: 'Sifat bayangan', value: !Number.isFinite(c.si) ? 'Tak terhingga (benda di titik fokus)' : real ? `Nyata, terbalik, ${Math.abs(c.M) > 1 ? 'diperbesar' : Math.abs(c.M) < 1 ? 'diperkecil' : 'sama besar'}` : 'Maya, tegak, diperbesar (seperti lup)', unit: '', text: true },
    ];
  },
  view: { camera: [0, 2, 11], target: [0, 0.5, 0] },
  scene({ THREE, scene }) {
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-9, 0, 0), new THREE.Vector3(9, 0, 0)]), new THREE.LineBasicMaterial({ color: 0x55605a })));
    const lens = mesh(new THREE.SphereGeometry(1, 40, 20), new THREE.MeshPhysicalMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.45, roughness: 0.05 }), { shadow: false });
    lens.scale.set(0.18, 2.2, 1.2);
    scene.add(lens);
    const mkArrow = (col) => { const g = new THREE.Group(); const b = mesh(new THREE.BoxGeometry(0.12, 1, 0.12), mat(col)); b.geometry.translate(0, 0.5, 0); const h = mesh(new THREE.ConeGeometry(0.22, 0.4, 16), mat(col)); g.add(b, h); g.userData = { b, h }; return g; };
    const obj = mkArrow(0xffa36b), img = mkArrow(0x5fd6c4);
    scene.add(obj, img);
    const setArrow = (a, x, hh) => { a.position.x = x; a.userData.b.scale.y = Math.abs(hh) || 0.001; a.userData.b.position.y = hh < 0 ? hh : 0; a.userData.h.position.y = hh; a.userData.h.rotation.z = hh < 0 ? Math.PI : 0; };
    const fp = [-1, 1].map((sgn) => { const m = mesh(new THREE.SphereGeometry(0.09, 12, 8), new THREE.MeshBasicMaterial({ color: 0xf5d76e }), { shadow: false }); scene.add(m); return m; });
    const rays = [0, 1, 2].map(() => { const l = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xf5d76e, transparent: true, opacity: 0.8 })); scene.add(l); return l; });
    const tag = label('', { size: 0.4 });
    tag.position.set(0, 3.1, 0);
    scene.add(tag);
    let key = '';
    return {
      update(p) {
        const k = `${p.f}|${p.s}|${p.h}`;
        if (k === key) return;
        key = k;
        const c = calc(p), S = 8 / Math.max(p.s, Math.abs(Number.isFinite(c.si) ? c.si : 0), p.f * 2, 1), H = 2 / Math.max(p.h, Math.abs(c.hi) || 0, 1);
        const xo = -p.s * S, ho = p.h * H, xi = Number.isFinite(c.si) ? c.si * S : 9, hi = Number.isFinite(c.hi) ? -c.hi * H : 0;
        setArrow(obj, xo, ho); setArrow(img, Math.max(-9, Math.min(9, xi)), Math.max(-3, Math.min(3, hi)));
        img.visible = Number.isFinite(c.si);
        fp[0].position.x = -p.f * S; fp[1].position.x = p.f * S;
        const P = (x, y) => new THREE.Vector3(x, y, 0.01), far = 9;
        const slope1 = -ho / (p.f * S);
        rays[0].geometry.dispose(); rays[0].geometry = new THREE.BufferGeometry().setFromPoints([P(xo, ho), P(0, ho), P(far, ho + slope1 * far)]);
        // sinar lewat pusat lensa tidak dibelokkan
        rays[1].geometry.dispose(); rays[1].geometry = new THREE.BufferGeometry().setFromPoints([P(xo, ho), P(far, (ho / xo) * far)]);
        // sinar lewat fokus depan keluar sejajar sumbu
        const yLens = p.s !== p.f ? (-ho * p.f) / (p.s - p.f) : -9, yc = Math.max(-4, Math.min(4, yLens));
        rays[2].geometry.dispose(); rays[2].geometry = new THREE.BufferGeometry().setFromPoints([P(xo, ho), P(0, yc), P(far, yc)]);
        tag.setText(Number.isFinite(c.si) ? `s' = ${c.si.toFixed(1)} cm · M = ${Math.abs(c.M).toFixed(2)}× · ${c.si > 0 ? 'nyata' : 'maya'}` : 'benda tepat di titik fokus');
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Lensa cembung f = 5 cm, benda berada 15 cm di depannya. Pakai 1/f = 1/s + 1/s\'. Berapa cm jarak bayangannya?', preset: { f: 5, s: 15 }, answer: 7.5, tolerance: 0.01, unit: 'cm', explain: '1/s\' = 1/5 − 1/15 = 3/15 − 1/15 = 2/15. s\' = 7,5 cm.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Lensa f = 10 cm, benda setinggi 3 cm berada 15 cm di depannya. Pakai 1/f = 1/s + 1/s\', lalu M = s\'/s dan h\' = M · h. Berapa cm tinggi bayangannya?', preset: { f: 10, s: 15, h: 3 }, answer: 6, tolerance: 0.01, unit: 'cm', explain: '1/s\' = 1/10 − 1/15 = 1/30 → s\' = 30 cm. M = 30/15 = 2. h\' = 2 × 3 = 6 cm.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Lensa baca (lensa plus) memiliki jarak fokus 50 cm. Pakai P = 100 / f(cm). Berapa dioptri kekuatannya?', preset: { f: 50 }, answer: 2, tolerance: 0.01, unit: 'dioptri', explain: 'P = 100 / 50 = +2 dioptri. Kacamata baca untuk rabun dekat memakai lensa plus seperti ini.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Saat memotret pemandangan yang jauh (s jauh lebih besar dari f), bayangan di sensor kamera bersifat…', preset: { f: 5, s: 200 }, options: ['Maya, tegak, diperbesar', 'Nyata, terbalik, diperkecil', 'Nyata, tegak, sama besar', 'Tidak terbentuk bayangan'], answer: 1, explain: 'Untuk s > 2f, bayangan lensa cembung nyata, terbalik, dan lebih kecil. Prosesor kamera membalikkan gambarnya lagi.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Fitur autofocus di kamera ponsel membuat foto benda dekat tetap tajam dengan cara…', options: ['Mengganti sensor kamera', 'Menggeser lensa sedikit maju-mundur agar jarak bayangan tepat jatuh di sensor', 'Menambah cahaya flash', 'Memperbesar file foto'], answer: 1, explain: 'Saat s berubah, s\' juga berubah. Motor kecil (voice coil) menggeser lensa sampai bayangan jatuh tepat di sensor.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Penderita rabun jauh (miopi) tidak bisa melihat jelas benda jauh. Lensa kacamata apa yang dirancang untuknya?', options: ['Lensa cembung (plus)', 'Lensa cekung (minus)', 'Kaca datar biasa', 'Lensa berwarna'], answer: 1, explain: 'Mata miopi memfokuskan cahaya terlalu di depan retina. Lensa cekung (dioptri negatif) menyebarkan cahaya sedikit sehingga fokus mundur tepat ke retina.' },
  ],
};
