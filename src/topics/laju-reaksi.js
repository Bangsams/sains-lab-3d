import { mat, mesh, ground, label, particles } from '../lib/helpers.js';

const T_REF = 30;
const calc = (p) => {
  const k = p.Q10 ** ((p.T - T_REF) / 10);
  return { k, tahan: p.tref / k };
};

export default {
  id: 'laju-reaksi',
  subject: 'kimia',
  fresh: true,
  title: 'Makanan Basi & Laju Reaksi',
  tags: ['sehari-hari', 'industri'],
  summary: 'Kenapa nasi cepat basi di suhu panas tapi awet di kulkas? Hitung bagaimana suhu mempercepat reaksi dengan aturan Q₁₀.',
  story: `
    <p><strong>Studi kasus: Katering nasi kotak.</strong> Bu Ani menyiapkan 500 nasi kotak untuk acara siang hari. Di ruangan 30 °C, nasi mulai basi sekitar 8 jam. Ia bertanya: kalau disimpan di ruangan ber-AC atau kulkas, berapa lama nasinya awet?</p>
    <p>Pembusukan adalah rangkaian <strong>reaksi kimia</strong> (dibantu enzim dan bakteri). Menurut <strong>teori tumbukan</strong>, reaksi terjadi ketika partikel saling bertumbukan dengan energi cukup. Makin panas, partikel bergerak makin cepat sehingga tumbukan makin sering dan makin kuat.</p>
    <p>Di banyak proses biologis dan pangan berlaku pendekatan <strong>aturan Q₁₀</strong>: setiap kenaikan suhu 10 °C, laju reaksi menjadi Q₁₀ kali (biasanya 2–3 kali).</p>`,
  concept: 'r(T) = r₀ · Q₁₀<sup>(T − T₀)/10</sup> &nbsp;·&nbsp; t<sub>tahan</sub>(T) = t₀ / Q₁₀<sup>(T − T₀)/10</sup>',
  conceptNote: 'Suhu acuan T₀ = 30 °C. t₀ adalah lama makanan bertahan pada suhu acuan.',
  equations: [
    { f: 'r(T) = r₀ · Q₁₀<sup>(T − T₀)/10</sup>', meaning: 'Laju reaksi pada suhu T dibanding laju pada suhu acuan. Naik 10 °C → laju dikali Q₁₀; turun 10 °C → laju dibagi Q₁₀.', symbols: [['r', 'Laju reaksi', 'relatif'], ['Q₁₀', 'Kelipatan laju setiap 10 °C', 'kali'], ['T₀', 'Suhu acuan = 30', '°C']] },
    { f: 't<sub>tahan</sub> = t₀ / Q₁₀<sup>(T − T₀)/10</sup>', meaning: 'Daya tahan makanan berbanding terbalik dengan laju pembusukan.', symbols: [['t<sub>tahan</sub>', 'Lama makanan tetap layak', 'jam'], ['t₀', 'Lama tahan pada 30 °C', 'jam']] },
  ],
  params: [
    { key: 'T', label: 'Suhu penyimpanan', min: -5, max: 45, step: 1, value: 30, unit: '°C' },
    { key: 'tref', label: 'Lama tahan pada 30 °C', min: 2, max: 48, step: 1, value: 8, unit: 'jam' },
    { key: 'Q10', label: 'Koefisien suhu Q₁₀', min: 1.5, max: 4, step: 0.5, value: 2, unit: '' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Daya tahan makanan', value: c.tahan, unit: 'jam', digits: 1, main: true },
      { label: 'Laju relatif thd. 30 °C', value: c.k, unit: 'kali', digits: 2 },
      { label: 'Daya tahan (hari)', value: c.tahan / 24, unit: 'hari', digits: 1 },
    ];
  },
  view: { camera: [3, 3, 7], target: [0, 1.4, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xc9cfd6, size: 12 });
    const box = mesh(new THREE.BoxGeometry(3, 2.4, 2), new THREE.MeshPhysicalMaterial({ color: 0xdfe8ff, transparent: true, opacity: 0.15, roughness: 0.05, side: THREE.DoubleSide }), { y: 1.4, shadow: false });
    scene.add(box);
    const N = 70, A = particles(N, 0x93b6ff, 0.09), B = particles(N, 0xffa36b, 0.09), flash = particles(20, 0xfff2a0, 0.16, 0.8);
    scene.add(A, B, flash);
    const seeds = Array.from({ length: N * 2 }, (_, i) => [((i * 97) % 100) / 100, ((i * 61) % 100) / 100, ((i * 37) % 100) / 100, ((i * 53) % 100) / 100 * 6.28]);
    const thermo = mesh(new THREE.CylinderGeometry(0.08, 0.08, 1, 12), mat(0xff5a4a, { emissive: 0x330000 }), { x: 2, shadow: false });
    scene.add(mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.4, 12), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.3 }), { x: 2, y: 1.4, shadow: false }), thermo);
    const tag = label('', { size: 0.4 });
    tag.position.set(0, 3.3, 0);
    scene.add(tag);
    let clock = 0;
    return {
      update(p, t, dt) {
        const c = calc(p), sp = 0.3 + Math.min(4, c.k) * 0.6;
        clock += dt * sp;
        const tri = (x) => Math.abs(((x % 2) + 2) % 2 - 1) * 2 - 1;
        [A, B].forEach((m, j) => { for (let i = 0; i < N; i++) { const [a, b, d, ph] = seeds[i + j * N]; m.setAt(i, tri(clock * (0.4 + a) + ph) * 1.35, 1.4 + tri(clock * (0.5 + b) + ph * 1.3) * 1.05, tri(clock * (0.3 + d) + ph * 0.7) * 0.85); } m.instanceMatrix.needsUpdate = true; });
        const nf = Math.round(Math.min(20, c.k * 4));
        for (let i = 0; i < 20; i++) { const ph = (t * 1.7 + i * 0.37) % 1; flash.setAt(i, Math.cos(i * 2.1) * 1.1, 1.4 + Math.sin(i * 1.3) * 0.8, Math.sin(i * 2.1) * 0.7, i < nf ? 1 - ph : 0); }
        flash.instanceMatrix.needsUpdate = true;
        const h = 0.1 + 2.2 * ((p.T + 5) / 50);
        thermo.scale.y = h; thermo.position.y = 0.2 + h / 2;
        tag.setText(`${p.T} °C · laju ×${c.k.toFixed(2)} · tahan ${c.tahan.toFixed(1)} jam`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Q₁₀ = 2. Suhu naik dari 30 °C ke 40 °C. Pakai r(T) = r₀ · Q₁₀^((T − T₀)/10). Laju reaksinya menjadi berapa kali?', preset: { T: 40, Q10: 2 }, answer: 2, tolerance: 0.01, unit: 'kali', explain: 'Pangkat = (40 − 30) / 10 = 1. Laju = 2¹ = 2 kali.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Nasi tahan 8 jam pada 30 °C. Disimpan di kulkas 0 °C dengan Q₁₀ = 2. Pakai t_tahan = t₀ / Q₁₀^((T − T₀)/10). Berapa jam nasinya awet?', preset: { T: 0, tref: 8, Q10: 2 }, answer: 64, tolerance: 0.01, unit: 'jam', explain: 'Pangkat = (0 − 30) / 10 = −3. Q₁₀⁻³ = 1/8. t = 8 / (1/8) = 64 jam (±2,7 hari).' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Q₁₀ = 3. Berapa kali lebih cepat reaksi pada 30 °C dibanding pada 10 °C? (Pakai r(T) = r₀ · Q₁₀^((T − T₀)/10).)', preset: { T: 10, Q10: 3 }, answer: 9, tolerance: 0.01, unit: 'kali', explain: 'Selisih 20 °C → pangkat 2. 3² = 9 kali.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Menurut teori tumbukan, mengapa reaksi berlangsung lebih cepat saat suhu naik?', options: ['Partikel menjadi lebih besar', 'Partikel bergerak lebih cepat sehingga tumbukan lebih sering dan lebih bertenaga', 'Jumlah atom bertambah', 'Warna zat berubah'], answer: 1, explain: 'Selain suhu, laju juga naik jika konsentrasi lebih tinggi, permukaan lebih luas (dipotong kecil), atau ada katalis.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Nelayan dan pabrik ikan memakai teknologi apa agar ikan tetap segar berhari-hari?', options: ['Menjemur ikan di bawah matahari', 'Pembekuan cepat (blast freezer) dan rantai dingin (cold chain)', 'Menyimpan ikan di dalam air hangat', 'Memberi lampu terang'], answer: 1, explain: 'Suhu sangat rendah membuat laju reaksi pembusukan dan pertumbuhan bakteri hampir berhenti.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Di pabrik, insinyur kimia menambahkan katalis ke reaktor. Apa itu katalis?', options: ['Zat yang mempercepat reaksi tanpa ikut habis', 'Zat yang selalu menghentikan reaksi', 'Bahan bakar tambahan', 'Pewarna produk'], answer: 0, explain: 'Katalis menurunkan energi yang dibutuhkan untuk bereaksi. Contohnya enzim di tubuh dan nikel pada pembuatan margarin.' },
  ],
};
