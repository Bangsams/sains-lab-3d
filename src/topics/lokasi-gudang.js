import { mat, mesh, ground, label } from '../lib/helpers.js';

const TOKO = [{ n: 'Bekasi', x: 10, y: 40 }, { n: 'Bogor', x: 50, y: 10 }, { n: 'Tangerang', x: 40, y: 60 }];
const calc = (p) => {
  const w = [p.wA, p.wB, p.wC], W = w[0] + w[1] + w[2];
  const X = TOKO.reduce((s, t, i) => s + t.x * w[i], 0) / W, Y = TOKO.reduce((s, t, i) => s + t.y * w[i], 0) / W;
  const tk = TOKO.reduce((s, t, i) => s + w[i] * Math.hypot(t.x - X, t.y - Y), 0);
  return { X, Y, W, tk };
};

export default {
  id: 'lokasi-gudang',
  subject: 'industri',
  fresh: true,
  title: 'Memilih Lokasi Gudang (Metode Pusat Gravitasi)',
  tags: ['industri'],
  summary: 'Di mana gudang distribusi sebaiknya dibangun agar ongkos kirim ke semua toko paling hemat? Pakai metode pusat gravitasi (center of gravity).',
  story: `
    <p><strong>Studi kasus: Distributor air minum kemasan di Jabodetabek.</strong> Sebuah distributor memasok tiga wilayah: Bekasi, Bogor, dan Tangerang. Setiap bulan masing-masing butuh ratusan ton air kemasan. Perusahaan ingin membangun satu gudang pusat.</p>
    <p>Gudang sebaiknya dekat wilayah yang permintaannya paling besar. <strong>Metode pusat gravitasi</strong> menghitung titik rata-rata koordinat semua tujuan, ditimbang dengan volume kirimnya, seperti mencari titik seimbang papan yang diberi beban berbeda-beda.</p>
    <p>Koordinat wilayah ditaruh di peta berpetak (km). Hasilnya titik awal yang baik, lalu disesuaikan dengan jalan tol, harga tanah, dan izin.</p>`,
  concept: 'X = Σ(x · w) / Σw &nbsp;·&nbsp; Y = Σ(y · w) / Σw',
  conceptNote: 'Koordinat (km): Bekasi (10, 40), Bogor (50, 10), Tangerang (40, 60). w = volume kirim per bulan (ton).',
  equations: [
    { f: 'X = Σ(x · w) / Σw', meaning: 'Koordinat X gudang: rata-rata koordinat x tujuan, ditimbang volume.', symbols: [['x', 'Koordinat x tujuan', 'km'], ['w', 'Volume kirim', 'ton/bulan']] },
    { f: 'Y = Σ(y · w) / Σw', meaning: 'Koordinat Y gudang dengan cara yang sama.', symbols: [['y', 'Koordinat y tujuan', 'km'], ['X, Y', 'Lokasi gudang usulan', 'km']] },
  ],
  params: [
    { key: 'wA', label: 'Volume Bekasi (10, 40)', min: 10, max: 500, step: 10, value: 200, unit: 'ton' },
    { key: 'wB', label: 'Volume Bogor (50, 10)', min: 10, max: 500, step: 10, value: 100, unit: 'ton' },
    { key: 'wC', label: 'Volume Tangerang (40, 60)', min: 10, max: 500, step: 10, value: 100, unit: 'ton' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'Koordinat X gudang', value: c.X, unit: 'km', digits: 2, main: true },
      { label: 'Koordinat Y gudang', value: c.Y, unit: 'km', digits: 2 },
      { label: 'Total volume', value: c.W, unit: 'ton/bulan', digits: 0 },
      { label: 'Beban angkut (ton × km lurus)', value: c.tk, unit: 'ton·km', digits: 0 },
    ];
  },
  view: { camera: [0, 9, 8], target: [0, 0, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0x9fb48a, size: 12 });
    const grid = new THREE.GridHelper(7, 7, 0x55605a, 0x55605a); grid.position.set(0, 0.02, 0); scene.add(grid);
    const map = (x, y) => [(x - 30) / 10, -(y - 35) / 10];
    const towers = TOKO.map((t, i) => {
      const [x, z] = map(t.x, t.y);
      const m = mesh(new THREE.CylinderGeometry(0.3, 0.3, 1, 20), mat([0x5fd6c4, 0xf5d76e, 0xff8a6b][i]), { x, z });
      m.geometry.translate(0, 0.5, 0);
      const l = label(t.n, { size: 0.3 }); scene.add(m, l);
      return { m, l, x, z };
    });
    const wh = mesh(new THREE.BoxGeometry(0.7, 0.5, 0.7), mat(0xe8eef9, { emissive: 0x223355 }));
    const lines = towers.map(() => { const l = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xffffff })); scene.add(l); return l; });
    const tag = label('', { size: 0.4 }); scene.add(wh, tag);
    return {
      update(p, t) {
        const c = calc(p), w = [p.wA, p.wB, p.wC], [gx, gz] = map(c.X, c.Y);
        towers.forEach((o, i) => { o.m.scale.y = 0.2 + w[i] / 150; o.l.position.set(o.x, o.m.scale.y + 0.4, o.z); });
        wh.position.set(gx, 0.25 + Math.abs(Math.sin(t * 2)) * 0.1, gz);
        lines.forEach((l, i) => { l.geometry.dispose(); l.geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(gx, 0.1, gz), new THREE.Vector3(towers[i].x, 0.1, towers[i].z)]); });
        tag.position.set(gx, 1.3, gz);
        tag.setText(`Gudang (${c.X.toFixed(1)}, ${c.Y.toFixed(1)})`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Jika ketiga wilayah sama-sama butuh 100 ton, pakai X = Σ(x · w) / Σw dengan x Bekasi 10, Bogor 50, Tangerang 40. Berapa km koordinat X gudang?', preset: { wA: 100, wB: 100, wC: 100 }, answer: 33.33, tolerance: 0.01, unit: 'km', explain: 'X = (10·100 + 50·100 + 40·100) / 300 = 10.000 / 300 = 33,33 km.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Volume Bekasi 200 ton, Bogor 100 ton, Tangerang 100 ton. Pakai Y = Σ(y · w) / Σw dengan y Bekasi 40, Bogor 10, Tangerang 60. Berapa km koordinat Y?', preset: { wA: 200, wB: 100, wC: 100 }, answer: 37.5, tolerance: 0.01, unit: 'km', explain: 'Y = (40·200 + 10·100 + 60·100) / 400 = 15.000 / 400 = 37,5 km.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Dua pabrik berada di satu jalan lurus: pabrik A di km 0 mengirim 300 ton, pabrik B di km 100 mengirim 100 ton. Pakai X = Σ(x · w) / Σw. Di km berapa gudang sebaiknya dibangun?', answer: 25, tolerance: 0.01, unit: 'km', explain: 'X = (0·300 + 100·100) / 400 = 25 km, lebih dekat ke A yang volumenya 3× lebih besar.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Coba naikkan volume Bogor di simulasi. Apa yang terjadi pada lokasi gudang dan mengapa?', options: ['Gudang menjauh dari Bogor', 'Gudang bergeser mendekati Bogor karena bobotnya dalam rata-rata tertimbang bertambah', 'Gudang tidak bergerak', 'Gudang pindah ke luar peta'], answer: 1, explain: 'Seperti titik seimbang papan: beban yang lebih berat menarik titik seimbang mendekatinya.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Teknologi apa yang dipakai perusahaan logistik untuk menyempurnakan hasil pusat gravitasi dengan jarak jalan sebenarnya?', options: ['Sistem informasi geografis (GIS) dan API peta yang menghitung jarak dan waktu tempuh jalan', 'Mesin ketik', 'Kalkulator saku saja', 'Radio AM'], answer: 0, explain: 'Metode pusat gravitasi memakai garis lurus; GIS menambahkan jaringan jalan, kemacetan, dan tol.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Titik hasil hitungan ternyata jatuh di kawasan permukiman padat. Apa langkah insinyur yang paling tepat?', options: ['Tetap membangun di sana apa pun izinnya', 'Mencari beberapa lahan industri terdekat di sekitar titik itu, lalu membandingkan total biaya (angkut + tanah + akses tol)', 'Membatalkan gudang', 'Memilih lokasi acak'], answer: 1, explain: 'Pusat gravitasi adalah titik awal. Keputusan akhir mempertimbangkan biaya total dan kelayakan lahan.' },
  ],
};
