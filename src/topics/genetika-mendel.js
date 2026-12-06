import { mat, mesh, ground, label } from '../lib/helpers.js';

const GENO = ['MM', 'Mm', 'mm'];
const pM = [1, 0.5, 0];
const calc = (p) => {
  const a = pM[p.p1], b = pM[p.p2], MM = a * b, mm = (1 - a) * (1 - b), Mm = 1 - MM - mm;
  return { MM, Mm, mm, merah: MM + Mm, putih: mm };
};

export default {
  id: 'genetika-mendel',
  subject: 'biologi',
  fresh: true,
  title: 'Warna Bunga & Hukum Mendel',
  tags: ['sehari-hari', 'keberlanjutan'],
  summary: 'Kenapa dua bunga merah bisa punya anak berbunga putih? Silangkan genotipe induk dan lihat peluang sifat keturunannya di kotak Punnett.',
  story: `
    <p><strong>Studi kasus: Kebun bunga kertas Bu Wati.</strong> Bu Wati di Batu, Malang, menyilangkan dua tanaman berbunga merah. Ternyata sebagian benihnya tumbuh menjadi bunga putih. Ia penasaran: dari mana warna putih itu datang?</p>
    <p>Jawabannya ditemukan Gregor Mendel, biarawan yang meneliti kacang ercis pada 1860-an. Setiap sifat diatur oleh sepasang <strong>gen (alel)</strong>, satu dari induk jantan dan satu dari induk betina. Alel <strong>dominan</strong> (M, merah) menutupi alel <strong>resesif</strong> (m, putih). Bunga baru berwarna putih jika menerima dua alel m.</p>
    <p>Peluang keturunan dihitung dengan <strong>kotak Punnett</strong>: gabungkan setiap gamet ayah dengan setiap gamet ibu.</p>`,
  concept: 'P(genotipe) = P(gamet induk 1) × P(gamet induk 2) &nbsp;·&nbsp; Mm × Mm → 1 MM : 2 Mm : 1 mm → fenotipe 3 merah : 1 putih',
  conceptNote: 'MM dan Mm berbunga merah (M dominan); hanya mm berbunga putih. Jumlah harapan = peluang × jumlah keturunan.',
  equations: [
    { f: 'P(genotipe) = P(gamet induk 1) × P(gamet induk 2)', meaning: 'Setiap induk menurunkan satu dari dua alelnya secara acak (peluang ½ masing-masing untuk Mm). Peluang gabungan adalah hasil kalinya.', symbols: [['P', 'Peluang', '0–1 atau %'], ['Gamet', 'Sel kelamin yang membawa satu alel', '—']] },
    { f: 'Mm × Mm → MM : Mm : mm = 1 : 2 : 1 &nbsp;·&nbsp; fenotipe 3 : 1', meaning: 'Persilangan dua heterozigot menghasilkan ¾ berbunga merah dan ¼ berbunga putih.', symbols: [['Genotipe', 'Susunan alel (MM, Mm, mm)', '—'], ['Fenotipe', 'Sifat yang tampak (merah/putih)', '—']] },
    { f: 'Jumlah harapan = P × n', meaning: 'Perkiraan banyaknya keturunan dengan sifat tertentu dari n keturunan.', symbols: [['n', 'Jumlah keturunan', 'tanaman']] },
  ],
  params: [
    { key: 'p1', label: 'Genotipe induk 1', type: 'select', value: 1, options: GENO.map((g, i) => ({ value: i, label: `${g} (${i < 2 ? 'merah' : 'putih'})` })) },
    { key: 'p2', label: 'Genotipe induk 2', type: 'select', value: 1, options: GENO.map((g, i) => ({ value: i, label: `${g} (${i < 2 ? 'merah' : 'putih'})` })) },
    { key: 'n', label: 'Jumlah keturunan', min: 4, max: 400, step: 4, value: 100, unit: 'tanaman' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Peluang bunga merah', value: c.merah * 100, unit: '%', digits: 1, main: true },
      { label: 'Peluang bunga putih', value: c.putih * 100, unit: '%', digits: 1 },
      { label: 'Harapan bunga merah', value: c.merah * p.n, unit: 'tanaman', digits: 0 },
      { label: 'Harapan bunga putih', value: c.putih * p.n, unit: 'tanaman', digits: 0 },
      { label: 'Genotipe MM : Mm : mm', value: `${c.MM * 4} : ${c.Mm * 4} : ${c.mm * 4}`, unit: '(per 4)', text: true },
    ];
  },
  view: { camera: [0, 6, 9], target: [0, 0.6, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0x8ea86a, size: 14 });
    const flower = (x, z) => {
      const g = new THREE.Group();
      g.add(mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.9, 8), mat(0x3f8f3a), { y: 0.45 }));
      const pm = mat(0xd7263d, { roughness: 0.5 });
      for (let k = 0; k < 5; k++) { const pe = mesh(new THREE.SphereGeometry(0.16, 12, 8), pm, { x: Math.cos(k * 1.257) * 0.17, y: 0.95, z: Math.sin(k * 1.257) * 0.17 }); pe.scale.set(1, 0.4, 1); g.add(pe); }
      g.add(mesh(new THREE.SphereGeometry(0.08, 10, 8), mat(0xf5d76e), { y: 0.97 }));
      g.position.set(x, 0, z); scene.add(g); return { g, pm };
    };
    const grid = [[-0.9, -0.2], [0.9, -0.2], [-0.9, 1.6], [0.9, 1.6]].map(([x, z]) => flower(x, z));
    scene.add(mesh(new THREE.BoxGeometry(3.8, 0.04, 3.8), mat(0x2b2f38), { y: 0.02, z: 0.7, shadow: false }));
    const parents = [flower(-3.2, -2), flower(3.2, -2)];
    const field = Array.from({ length: 40 }, (_, i) => flower(-4.5 + (i % 10), 3.6 + Math.floor(i / 10) * 0.8));
    const labels = grid.map(() => { const l = label('', { size: 0.3 }); scene.add(l); return l; });
    const pl = [label('', { size: 0.34 }), label('', { size: 0.34 })];
    pl[0].position.set(-3.2, 1.8, -2); pl[1].position.set(3.2, 1.8, -2); scene.add(...pl);
    const RED = 0xd7263d, WHITE = 0xf4f4f4;
    let key = '';
    return {
      update(p, t) {
        const k = `${p.p1}|${p.p2}`;
        if (k !== key) {
          key = k;
          const g1 = GENO[p.p1], g2 = GENO[p.p2];
          parents[0].pm.color.setHex(p.p1 < 2 ? RED : WHITE); parents[1].pm.color.setHex(p.p2 < 2 ? RED : WHITE);
          pl[0].setText(`Induk 1: ${g1}`); pl[1].setText(`Induk 2: ${g2}`);
          [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(([i, j], q) => {
            // satu alel dari tiap induk; jumlah alel M menentukan genotipe anak
            const nM = [g1[i], g2[j]].filter((x) => x === 'M').length, geno = ['mm', 'Mm', 'MM'][nM];
            grid[q].pm.color.setHex(nM ? RED : WHITE);
            labels[q].position.set(grid[q].g.position.x, 1.5, grid[q].g.position.z); labels[q].setText(geno);
          });
          const c = calc(p), nWhite = Math.round(c.putih * 40);
          field.forEach((f, i) => f.pm.color.setHex(((i * 17) % 40) < nWhite ? WHITE : RED));
        }
        grid.forEach((f, i) => { f.g.rotation.y = Math.sin(t + i) * 0.2; });
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Dua bunga merah bergenotipe Mm disilangkan. Pakai kotak Punnett (P = P(gamet 1) × P(gamet 2)). Berapa persen peluang keturunannya berbunga putih (mm)?', preset: { p1: 1, p2: 1 }, answer: 25, tolerance: 0.01, unit: '%', explain: 'P(m dari induk 1) × P(m dari induk 2) = ½ × ½ = ¼ = 25%.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Bu Wati menyilangkan Mm (merah) dengan mm (putih) dan mendapat 200 benih. Pakai jumlah harapan = P × n. Berapa tanaman yang diharapkan berbunga merah?', preset: { p1: 1, p2: 2, n: 200 }, answer: 100, tolerance: 0.01, unit: 'tanaman', explain: 'Peluang Mm = ½ × 1 = ½. Harapan = ½ × 200 = 100 tanaman merah.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'MM (merah galur murni) disilangkan dengan mm (putih). Berapa persen keturunannya berbunga merah?', preset: { p1: 0, p2: 2 }, answer: 100, tolerance: 0.01, unit: '%', explain: 'Semua keturunan menerima M dari induk 1 dan m dari induk 2, jadi semuanya Mm dan berbunga merah.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Sifat yang muncul dan menutupi sifat pasangannya disebut…', options: ['Resesif', 'Dominan', 'Mutasi', 'Fenotipe'], answer: 1, explain: 'Alel dominan (huruf besar, M) menutupi alel resesif (huruf kecil, m). Sifat resesif hanya tampak jika dua alelnya resesif.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Tes PCR yang dipakai luas saat pandemi COVID-19 bekerja dengan cara…', options: ['Memotret virus dengan kamera biasa', 'Memperbanyak potongan materi genetik (DNA/RNA) berjuta-juta kali sampai bisa dideteksi', 'Mengukur suhu tubuh', 'Menghitung detak jantung'], answer: 1, explain: 'PCR (Polymerase Chain Reaction) menggandakan potongan gen dalam siklus panas-dingin. Teknik yang sama dipakai untuk tes DNA dan pemuliaan tanaman.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Pemulia tanaman ingin benih padi yang SEMUA keturunannya pasti tahan hama. Sifat tahan hama itu resesif (r). Induk mana yang harus disilangkan?', options: ['RR × RR', 'Rr × Rr', 'rr × rr', 'Rr × rr'], answer: 2, explain: 'Hanya rr × rr yang pasti menghasilkan 100% rr. Pemulia mencari induk galur murni seperti ini untuk benih unggul.' },
  ],
};
