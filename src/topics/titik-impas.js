import { mat, mesh, ground, label } from '../lib/helpers.js';

const calc = (p) => {
  const mg = p.P - p.VC, FC = p.FC * 1e6;
  return { mg, FC, bep: mg > 0 ? FC / mg : Infinity, laba: p.Q * mg - FC };
};

export default {
  id: 'titik-impas',
  subject: 'industri',
  fresh: true,
  title: 'Titik Impas (BEP) Kedai Kopi',
  tags: ['industri', 'sehari-hari', 'ekonomi'],
  summary: 'Berapa cup kopi yang harus terjual agar usaha tidak rugi? Atur harga, biaya, dan penjualan, lalu lihat garis untung-rugi bertemu.',
  story: `
    <p><strong>Studi kasus: Kedai “Kopi Senja” di Yogyakarta.</strong> Sewa tempat, gaji barista, listrik, dan cicilan mesin espresso menghabiskan Rp 12 juta per bulan, laku atau tidak laku. Ini <strong>biaya tetap</strong>.</p>
    <p>Setiap cup es kopi susu dijual Rp 18.000. Bahan kopi, susu, gula, es, dan gelasnya Rp 8.000 per cup. Ini <strong>biaya variabel</strong>. Sisa Rp 10.000 per cup disebut <em>margin kontribusi</em>, dipakai untuk menutup biaya tetap.</p>
    <p>Titik saat total pendapatan tepat sama dengan total biaya disebut <strong>titik impas (Break-Even Point)</strong>. Di atasnya kedai mulai untung. Analisis ini dipakai insinyur industri untuk menilai kelayakan lini produk baru.</p>`,
  concept: 'BEP = FC / (P − VC) &nbsp;·&nbsp; Laba = Q · (P − VC) − FC',
  conceptNote: 'FC = biaya tetap per bulan, P = harga jual per unit, VC = biaya variabel per unit, Q = unit terjual. Di titik impas, laba = 0.',
  equations: [
    { f: 'BEP = FC / (P − VC)', meaning: 'Berapa unit yang harus terjual agar margin dari setiap unit cukup menutup seluruh biaya tetap.', symbols: [['FC', 'Biaya tetap per bulan', 'Rp'], ['P', 'Harga jual per unit', 'Rp'], ['VC', 'Biaya variabel per unit', 'Rp']] },
    { f: 'Laba = Q · (P − VC) − FC', meaning: 'Setiap unit tambahan di atas titik impas langsung menambah laba sebesar margin kontribusinya.', symbols: [['Q', 'Jumlah unit terjual', 'unit'], ['P − VC', 'Margin kontribusi per unit', 'Rp']] },
  ],
  params: [
    { key: 'FC', label: 'Biaya tetap per bulan', min: 2, max: 50, step: 0.5, value: 12, unit: 'juta Rp' },
    { key: 'P', label: 'Harga jual per cup', min: 5000, max: 50000, step: 500, value: 18000, unit: 'Rp' },
    { key: 'VC', label: 'Biaya bahan per cup', min: 2000, max: 40000, step: 500, value: 8000, unit: 'Rp' },
    { key: 'Q', label: 'Penjualan per bulan', min: 0, max: 5000, step: 50, value: 1500, unit: 'cup' },
  ],
  compute(p) {
    const c = calc(p), ok = Number.isFinite(c.bep);
    return [
      ok ? { label: 'Titik impas', value: Math.ceil(c.bep), unit: 'cup/bulan', digits: 0, main: true } : { label: 'Titik impas', value: 'Tidak tercapai (harga ≤ biaya bahan)', unit: '', text: true, main: true },
      { label: 'Titik impas per hari (30 hari)', value: ok ? c.bep / 30 : 0, unit: 'cup', digits: 1 },
      { label: 'Margin per cup', value: c.mg, unit: 'Rp', digits: 0 },
      { label: 'Laba bulan ini', value: c.laba, unit: 'Rp', digits: 0 },
      { label: 'Pendapatan', value: p.Q * p.P, unit: 'Rp', digits: 0 },
      { label: 'Status', value: c.laba >= 0 ? 'Untung' : 'Rugi', unit: '', text: true },
    ];
  },
  view: { camera: [1, 4, 13], target: [0, 2.4, 0] },
  scene({ THREE, scene }) {
    ground(scene, { color: 0xc9bfb0, size: 18 });
    const g = new THREE.Group();
    g.position.set(-5.5, 0.3, 0);
    scene.add(g);
    const W = 10, H = 5;
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, H, 0), new THREE.Vector3(0, 0, 0), new THREE.Vector3(W, 0, 0)]), new THREE.LineBasicMaterial({ color: 0x55605a })));
    const rev = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x86e0a8 }));
    const cost = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xff5a4a }));
    const fc = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineDashedMaterial({ color: 0xffa36b, dashSize: 0.2, gapSize: 0.12 }));
    const qbar = mesh(new THREE.BoxGeometry(0.08, 1, 0.08), new THREE.MeshBasicMaterial({ color: 0xf5d76e }), { shadow: false });
    qbar.geometry.translate(0, 0.5, 0);
    const zone = mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0x86e0a8, transparent: true, opacity: 0.18, side: THREE.DoubleSide }), { shadow: false });
    const dot = mesh(new THREE.SphereGeometry(0.16, 20, 14), mat(0xf5d76e, { emissive: 0x6a2a00 }));
    const lr = label('Pendapatan', { size: 0.3, color: '#86e0a8' }), lc = label('Total biaya', { size: 0.3, color: '#ffab96' }), lb = label('', { size: 0.34 });
    g.add(rev, cost, fc, qbar, zone, dot, lr, lc, lb);
    const head = label('', { size: 0.5 });
    head.position.set(0, 6.2, 0);
    const cups = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.12, 0.4, 14), mat(0xe9e1d0, { roughness: 0.6 }), 60);
    scene.add(head, cups);
    const dm = new THREE.Object3D();
    let key = '';
    return {
      update(p, t) {
        const c = calc(p), Ym = Math.max(p.P * 5000, c.FC + p.VC * 5000) * 1.05, sx = (q) => (q / 5000) * W, sy = (v) => (v / Ym) * H;
        const k = [p.FC, p.P, p.VC].join('|');
        if (k !== key) {
          key = k;
          const set = (line, a, b) => { line.geometry.dispose(); line.geometry = new THREE.BufferGeometry().setFromPoints([a, b]); };
          set(rev, new THREE.Vector3(0, 0, 0), new THREE.Vector3(W, sy(p.P * 5000), 0));
          set(cost, new THREE.Vector3(0, sy(c.FC), 0), new THREE.Vector3(W, sy(c.FC + p.VC * 5000), 0));
          set(fc, new THREE.Vector3(0, sy(c.FC), 0), new THREE.Vector3(W, sy(c.FC), 0)); fc.computeLineDistances();
          lr.position.set(W + 0.9, sy(p.P * 5000), 0);
          lc.position.set(W + 0.9, sy(c.FC + p.VC * 5000) - 0.3, 0);
          const inside = Number.isFinite(c.bep) && c.bep <= 5000;
          dot.visible = lb.visible = inside;
          if (inside) {
            dot.position.set(sx(c.bep), sy(c.bep * p.P), 0.01);
            lb.position.set(sx(c.bep), sy(c.bep * p.P) + 0.55, 0);
            lb.setText(`BEP ${Math.ceil(c.bep).toLocaleString('id-ID')} cup`);
          }
        }
        const x = sx(p.Q), yr = sy(p.Q * p.P), yc = sy(c.FC + p.Q * p.VC);
        qbar.position.set(x, 0, 0); qbar.scale.y = Math.max(yr, yc) + 0.2;
        zone.position.set(x, (yr + yc) / 2, -0.01); zone.scale.set(0.5, Math.max(0.01, Math.abs(yr - yc)), 1);
        zone.material.color.setHex(c.laba >= 0 ? 0x86e0a8 : 0xff5a4a);
        dot.scale.setScalar(1 + 0.15 * Math.sin(t * 4));
        const n = Math.min(60, Math.round(p.Q / 80));
        for (let i = 0; i < 60; i++) {
          dm.position.set(6 + (i % 5) * 0.4, 0.2 + Math.floor(i / 15) * 0.42, -1 + (Math.floor(i / 5) % 3) * 0.4);
          dm.scale.setScalar(i < n ? 1 : 0); dm.updateMatrix(); cups.setMatrixAt(i, dm.matrix);
        }
        cups.instanceMatrix.needsUpdate = true;
        head.setText(`${p.Q.toLocaleString('id-ID')} cup · ${c.laba >= 0 ? 'untung' : 'rugi'} Rp ${Math.abs(Math.round(c.laba)).toLocaleString('id-ID')}`);
      },
    };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Biaya tetap Kopi Senja Rp 12 juta per bulan, harga jual Rp 18.000 per cup, dan biaya bahan Rp 8.000 per cup. Berapa cup harus terjual per bulan agar impas?', preset: { FC: 12, P: 18000, VC: 8000 }, answer: 1200, tolerance: 0.01, unit: 'cup', explain: 'Margin = 18.000 − 8.000 = Rp 10.000. BEP = 12.000.000 / 10.000 = 1.200 cup per bulan, atau 40 cup per hari.' },
    { stem: 'S', type: 'multi', kind: 'Konsep', prompt: 'Pilih semua yang termasuk BIAYA TETAP kedai kopi.', preset: {}, options: ['Sewa tempat bulanan', 'Gaji barista bulanan', 'Biji kopi untuk setiap cup', 'Gelas plastik untuk setiap cup', 'Cicilan mesin espresso'], answer: [0, 1, 4], explain: 'Biaya tetap dibayar berapa pun jumlah cup yang terjual. Biji kopi dan gelas bertambah setiap ada cup terjual, jadi termasuk biaya variabel.' },
    { stem: 'E', type: 'tf', kind: 'Analisis', prompt: 'Jika harga jual dinaikkan (biaya tetap dan bahan sama), jumlah cup yang dibutuhkan untuk mencapai titik impas akan turun.', preset: { FC: 12, P: 22000, VC: 8000 }, answer: true, explain: 'Harga naik → margin per cup lebih besar → butuh lebih sedikit cup untuk menutup biaya tetap. Dengan harga Rp 22.000, BEP = 12 juta / 14.000 ≈ 857 cup. Risikonya: pembeli bisa berkurang.' },
    { stem: 'M', type: 'num', kind: 'Studi kasus', prompt: 'Bulan ini Kopi Senja menjual 1.500 cup (harga Rp 18.000, bahan Rp 8.000, biaya tetap Rp 12 juta). Berapa rupiah labanya?', preset: { FC: 12, P: 18000, VC: 8000, Q: 1500 }, answer: 3000000, tolerance: 0.01, unit: 'Rp', explain: 'Laba = 1.500 × 10.000 − 12.000.000 = Rp 3.000.000. Setiap cup di atas 1.200 menyumbang Rp 10.000 laba.' },
    { stem: 'E', type: 'order', kind: 'Keputusan', prompt: 'Pemilik ingin menurunkan titik impas. Urutkan skenario ini dari BEP TERENDAH ke TERTINGGI (data awal: FC 12 juta, harga 18.000, bahan 8.000).', preset: { FC: 12, P: 18000, VC: 8000 }, items: ['Naikkan harga ke Rp 23.000', 'Turunkan biaya tetap ke Rp 10 juta', 'Tanpa perubahan', 'Bahan naik ke Rp 10.000'], explain: 'BEP: harga 23.000 → 12 jt/15.000 = 800; FC 10 jt → 10 jt/10.000 = 1.000; tanpa perubahan → 1.200; bahan 10.000 → 12 jt/8.000 = 1.500. Uji tiap skenario di simulasi.' },
    { stem: 'T', type: 'mcq', kind: 'Teknologi', prompt: 'Kedai memakai aplikasi kasir digital (POS). Data apa dari aplikasi itu yang paling langsung dipakai untuk memantau apakah kedai sudah melewati titik impas bulan ini?', preset: {}, options: ['Jumlah cup terjual sejak awal bulan', 'Warna tema aplikasi', 'Jumlah karyawan yang login', 'Ukuran layar tablet kasir'], answer: 0, explain: 'Bandingkan jumlah cup terjual (Q) dengan BEP. Banyak aplikasi kasir bisa menampilkan penjualan harian sehingga pemilik tahu kapan target 40 cup per hari tercapai.' },
  ],
};
