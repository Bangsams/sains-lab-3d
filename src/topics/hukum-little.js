import { mat, mesh, ground, label } from '../lib/helpers.js';

const calc = (p) => ({ WIP: p.TH * p.CT });

export default {
  id: 'hukum-little',
  subject: 'industri',
  fresh: true,
  title: 'Hukum Little: Barang Setengah Jadi di Lini Jahit',
  tags: ['industri'],
  summary: 'Berapa banyak barang yang menumpuk di lantai pabrik? Hubungkan WIP, throughput, dan waktu siklus dengan Hukum Little.',
  story: `
    <p><strong>Studi kasus: Pabrik garmen di Bandung.</strong> Lini jahit kemeja menghasilkan 20 kemeja per jam. Manajer melihat ratusan potongan kain menumpuk di antara mesin jahit, dan setiap kemeja butuh berhari-hari dari kain dipotong sampai selesai.</p>
    <p>Tiga besaran saling terkait: <strong>throughput (TH)</strong>, yaitu berapa unit selesai per jam; <strong>waktu siklus (CT)</strong>, yaitu berapa lama satu unit berada di dalam sistem; dan <strong>WIP</strong> (work in process), jumlah barang setengah jadi di dalam sistem.</p>
    <p>Pada 1961, John Little membuktikan hubungan sederhana yang berlaku di hampir semua sistem stabil (pabrik, restoran, rumah sakit, antrean bank): <strong>WIP = TH × CT</strong>.</p>`,
  concept: 'WIP = TH × CT',
  conceptNote: 'Satuan waktu harus sama: TH dalam unit/jam → CT dalam jam. Berlaku untuk sistem yang rata-rata stabil (tidak terus menumpuk).',
  equations: [
    { f: 'WIP = TH × CT', meaning: 'Jumlah barang di dalam sistem = laju keluar × lama tinggal. Bisa dibalik: CT = WIP / TH dan TH = WIP / CT.', symbols: [['WIP', 'Barang setengah jadi di sistem', 'unit'], ['TH', 'Throughput (laju keluar)', 'unit/jam'], ['CT', 'Waktu siklus (lama di sistem)', 'jam']] },
  ],
  params: [
    { key: 'TH', label: 'Throughput TH', min: 1, max: 60, step: 1, value: 20, unit: 'unit/jam' },
    { key: 'CT', label: 'Waktu siklus CT', min: 0.5, max: 8, step: 0.5, value: 3, unit: 'jam' },
  ],
  compute(p) {
    const c = calc(p);
    return [
      { label: 'WIP di lantai pabrik', value: c.WIP, unit: 'unit', digits: 1, main: true },
      { label: 'CT dalam menit', value: p.CT * 60, unit: 'menit', digits: 0 },
      { label: 'Produksi per 8 jam', value: p.TH * 8, unit: 'unit', digits: 0 },
    ];
  },
  view: { camera: [0, 5, 10], target: [0, 0.8, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xb9c0cc, size: 14 });
    const belt = mesh(new THREE.BoxGeometry(10, 0.2, 1.4), mat(0x333a48), { y: 0.5 });
    scene.add(belt);
    [-4, -1.3, 1.3, 4].forEach((x) => scene.add(mesh(new THREE.BoxGeometry(0.8, 1.2, 0.8), mat(0x7fa8ff), { x, y: 0.6, z: -1.3 })));
    const N = 240, box = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 0.12, 0.25), mat(0xf5d76e), N), d = new THREE.Object3D();
    scene.add(box);
    const tag = label('', { size: 0.42 });
    tag.position.set(0, 3, 0);
    scene.add(tag);
    return {
      update(p, t) {
        const w = Math.min(N, Math.round(calc(p).WIP)), perCol = 6, cols = Math.ceil(w / perCol);
        for (let i = 0; i < N; i++) {
          if (i < w) {
            const col = Math.floor(i / perCol), row = i % perCol, x = -4.8 + ((col + 0.5) / Math.max(cols, 1)) * 9.6 + ((t * 0.3) % 1) * (9.6 / Math.max(cols, 1));
            d.position.set(Math.min(4.8, x), 0.66 + Math.floor(row / 3) * 0.13, -0.4 + (row % 3) * 0.4);
            d.scale.setScalar(1);
          } else d.scale.setScalar(0);
          d.updateMatrix(); box.setMatrixAt(i, d.matrix);
        }
        box.instanceMatrix.needsUpdate = true;
        tag.setText(`WIP ${calc(p).WIP.toFixed(0)} unit = ${p.TH}/jam × ${p.CT} jam`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Lini jahit menghasilkan 20 kemeja per jam dan setiap kemeja berada di lini selama 3 jam. Pakai WIP = TH × CT. Berapa kemeja setengah jadi di lini?', preset: { TH: 20, CT: 3 }, answer: 60, tolerance: 0.01, unit: 'unit', explain: 'WIP = 20 × 3 = 60 kemeja.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Di gudang perakitan ada 120 unit WIP dan throughput 30 unit per jam. Pakai WIP = TH × CT (CT = WIP / TH). Berapa jam waktu siklusnya?', preset: { TH: 30, CT: 4 }, answer: 4, tolerance: 0.01, unit: 'jam', explain: 'CT = 120 / 30 = 4 jam.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Rata-rata ada 40 pelanggan di dalam restoran cepat saji, dan 80 pelanggan datang (dan pergi) setiap jam. Pakai WIP = TH × CT. Berapa menit rata-rata seorang pelanggan berada di restoran?', answer: 30, tolerance: 0.01, unit: 'menit', explain: 'CT = 40 / 80 = 0,5 jam = 30 menit. Hukum Little berlaku untuk orang, bukan hanya barang.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Jika throughput tetap tetapi WIP dikurangi setengahnya, apa yang terjadi pada waktu siklus?', options: ['Tetap', 'Ikut turun setengahnya', 'Naik dua kali lipat', 'Menjadi nol'], answer: 1, explain: 'CT = WIP / TH. Mengurangi tumpukan barang tanpa menurunkan output membuat barang lebih cepat selesai.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Sistem apa yang dipakai Toyota untuk membatasi WIP di lantai pabrik?', options: ['Kanban: kartu sinyal yang membatasi jumlah barang yang boleh dibuat di setiap pos', 'Lembur tanpa batas', 'Menambah gudang', 'Mengecat lantai'], answer: 0, explain: 'Kanban adalah alat sistem tarik (pull). Pos hanya membuat barang bila ada kartu kosong, sehingga WIP terkendali.' },
    { stem: 'E', type: 'num', kind: 'Rekayasa', prompt: 'Pelanggan menuntut waktu siklus paling lama 2 jam, dan lini menghasilkan 25 unit per jam. Pakai WIP = TH × CT. Berapa batas WIP maksimum yang harus ditetapkan?', preset: { TH: 25, CT: 2 }, answer: 50, tolerance: 0.01, unit: 'unit', explain: 'WIP maks = 25 × 2 = 50 unit. Batas inilah yang dipakai untuk menentukan jumlah kartu kanban.' },
  ],
};
