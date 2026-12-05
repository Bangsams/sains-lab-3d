// Variasi format soal (Benar/Salah, pilih banyak, urutkan, pasangkan) dan versi pemula Kimia & Biologi dasar.
//
// PEMULA menggantikan seluruh soal topik Kimia dan Biologi dasar dengan soal paling dasar (untuk orang awam).
// Karena soalnya diganti, topik itu memakai progressKey baru (`<id>-dasar`) agar progres lama tidak tertukar.
//
// VARIASI ditaruh di belakang soal yang sudah ada, jadi nomor soal lama (dan progres tersimpan) tidak bergeser.

export const PEMULA = {
  'hidrogen-hijau': {
    summary: 'Mulai dari yang paling dasar: wujud air, rumus H₂O, dan bagaimana listrik bisa memecah air menjadi gas hidrogen dan oksigen.',
    questions: [
      { stem: 'S', type: 'mcq', prompt: 'Air bisa ditemukan dalam tiga wujud. Es batu termasuk wujud apa?', preset: {}, options: ['Padat', 'Cair', 'Gas', 'Plasma'], answer: 0, explain: 'Es batu adalah air yang membeku sehingga bentuknya tetap: wujud padat. Air minum berwujud cair, dan uap air berwujud gas.' },
      { stem: 'S', type: 'mcq', prompt: 'Saat air direbus sampai mendidih, air berubah menjadi…', preset: {}, options: ['Es', 'Uap air (gas)', 'Garam', 'Minyak'], answer: 1, explain: 'Panas membuat air menguap menjadi gas. Itulah asap putih yang terlihat di atas panci.' },
      { stem: 'S', type: 'tf', prompt: 'Rumus kimia air adalah H₂O.', preset: {}, answer: true, explain: 'H₂O artinya satu molekul air tersusun dari 2 atom hidrogen (H) dan 1 atom oksigen (O).' },
      { stem: 'S', type: 'mcq', prompt: 'Dalam rumus H₂O, huruf O adalah lambang unsur…', preset: {}, options: ['Emas', 'Oksigen', 'Besi', 'Karbon'], answer: 1, explain: 'O adalah lambang oksigen, gas yang juga kita hirup untuk bernapas.' },
      { stem: 'S', type: 'match', prompt: 'Pasangkan lambang unsur dengan namanya.', preset: {}, pairs: [['H', 'Hidrogen'], ['O', 'Oksigen'], ['C', 'Karbon'], ['N', 'Nitrogen']], explain: 'Lambang unsur biasanya diambil dari huruf awal nama latinnya. Keempat unsur ini paling banyak ada di tubuh makhluk hidup.' },
      { stem: 'M', type: 'num', integer: true, prompt: 'Satu molekul air (H₂O) terdiri dari 2 atom H dan 1 atom O. Berapa jumlah atom seluruhnya?', preset: {}, answer: 3, tolerance: 0, unit: 'atom', explain: '2 atom hidrogen + 1 atom oksigen = 3 atom.' },
      { stem: 'T', type: 'mcq', prompt: 'Proses memecah air menjadi gas hidrogen dan oksigen dengan listrik disebut…', preset: { I: 120 }, options: ['Elektrolisis', 'Penguapan', 'Pembekuan', 'Penyaringan'], answer: 0, explain: '“Elektro” berarti listrik dan “lisis” berarti memecah. Lihat gelembung gas di model 3D saat listrik dialirkan.' },
      { stem: 'E', type: 'tf', prompt: 'Gas hidrogen mudah terbakar, jadi tangki penyimpanannya harus dibuat kuat dan aman.', preset: {}, answer: true, explain: 'Hidrogen adalah bahan bakar. Karena itu tangki, pipa, dan katupnya dirancang khusus agar tidak bocor.' },
    ],
  },
  'emisi-bahan-bakar': {
    summary: 'Mulai dari yang paling dasar: apa yang dibutuhkan api, apa yang keluar dari knalpot, dan kenapa bahan bakar menghasilkan CO₂.',
    questions: [
      { stem: 'S', type: 'mcq', prompt: 'Agar api bisa menyala dibutuhkan bahan bakar, panas, dan…', preset: {}, options: ['Air', 'Oksigen', 'Garam', 'Pasir'], answer: 1, explain: 'Api butuh tiga hal: bahan bakar, panas, dan oksigen dari udara. Jika salah satunya hilang, api padam.' },
      { stem: 'S', type: 'tf', prompt: 'Lilin yang ditutup gelas akan padam karena oksigen di dalam gelas habis.', preset: {}, answer: true, explain: 'Tanpa udara segar, oksigen di dalam gelas habis terpakai dan api tidak bisa menyala lagi.' },
      { stem: 'S', type: 'mcq', prompt: 'Gas apa yang kita hembuskan saat bernapas dan juga keluar dari knalpot kendaraan?', preset: { fuel: 1, kg: 1 }, options: ['Oksigen', 'Karbon dioksida (CO₂)', 'Hidrogen', 'Helium'], answer: 1, explain: 'Tubuh kita dan mesin sama-sama “membakar” bahan yang mengandung karbon, lalu mengeluarkan CO₂.' },
      { stem: 'S', type: 'match', prompt: 'Pasangkan bahan bakar dengan wujudnya.', preset: {}, pairs: [['Kayu bakar', 'Padat'], ['Bensin', 'Cair'], ['Gas alam', 'Gas']], explain: 'Bahan bakar bisa berwujud padat, cair, atau gas. Semuanya melepas panas saat dibakar.' },
      { stem: 'M', type: 'num', prompt: 'Simulasi menunjukkan 1 kg bensin menghasilkan ±3,08 kg CO₂. Berapa kg CO₂ yang dihasilkan 2 kg bensin?', preset: { fuel: 1, kg: 2 }, answer: 6.16, tolerance: 0.03, unit: 'kg', explain: '2 × 3,08 = 6,16 kg CO₂. Atur massa bahan bakar ke 2 kg di simulasi untuk mengeceknya.' },
      { stem: 'S', type: 'mcq', prompt: 'Asap hitam pekat dari knalpot adalah tanda pembakaran yang…', preset: {}, options: ['Sempurna', 'Tidak sempurna karena kekurangan oksigen', 'Sangat hemat', 'Bebas polusi'], answer: 1, explain: 'Jika oksigen kurang, sebagian karbon tidak terbakar habis dan keluar sebagai jelaga hitam.' },
      { stem: 'E', type: 'tf', prompt: 'Mesin yang diservis rutin membakar bensin lebih sempurna sehingga lebih irit dan asapnya lebih bersih.', preset: {}, answer: true, explain: 'Filter udara yang bersih dan busi yang baik membuat campuran bensin dan udara terbakar lebih sempurna.' },
      { stem: 'T', type: 'mcq', prompt: 'Kendaraan mana yang sama sekali tidak membakar bensin?', preset: { fuel: 3 }, options: ['Motor bebek', 'Mobil listrik', 'Truk diesel', 'Bus solar'], answer: 1, explain: 'Mobil listrik memakai energi dari baterai, jadi tidak ada pembakaran dan tidak ada asap knalpot.' },
    ],
  },
  'baterai-ev': {
    summary: 'Mulai dari yang paling dasar: kutub baterai, volt, dan apa bedanya baterai disusun seri dan paralel.',
    questions: [
      { stem: 'S', type: 'mcq', prompt: 'Baterai menyimpan energi dalam bentuk…', preset: {}, options: ['Energi kimia', 'Energi angin', 'Energi bunyi', 'Energi cahaya'], answer: 0, explain: 'Di dalam baterai ada zat kimia yang bereaksi dan menghasilkan listrik saat dipakai.' },
      { stem: 'S', type: 'tf', prompt: 'Baterai punya dua kutub: positif (+) dan negatif (−).', preset: {}, answer: true, explain: 'Listrik mengalir dari satu kutub ke kutub lain melalui alat, misalnya lampu senter.' },
      { stem: 'S', type: 'mcq', prompt: 'Apa satuan tegangan listrik?', preset: {}, options: ['Meter', 'Volt', 'Kilogram', 'Liter'], answer: 1, explain: 'Tegangan diukur dalam volt (V). Baterai AA biasa bertegangan 1,5 V.' },
      { stem: 'T', type: 'match', prompt: 'Pasangkan alat dengan jenis baterainya.', preset: {}, pairs: [['Senter dan remote TV', 'Baterai kering AA/AAA'], ['Ponsel', 'Baterai litium isi ulang'], ['Mobil bensin (untuk menyalakan mesin)', 'Aki']], explain: 'Setiap alat memakai baterai yang sesuai dengan kebutuhan energinya.' },
      { stem: 'M', type: 'num', prompt: 'Dua baterai 1,5 V disusun seri (memanjang). Berapa volt tegangan totalnya? (V = s · V_sel)', preset: { s: 2, np: 1 }, answer: 3, tolerance: 0.01, unit: 'V', explain: 'Seri menjumlahkan tegangan: 2 × 1,5 = 3 V.' },
      { stem: 'M', type: 'num', prompt: 'Baterai ponsel tertulis 4.000 mAh. Berapa Ah kapasitasnya? (1 Ah = 1.000 mAh)', preset: {}, answer: 4, tolerance: 0.01, unit: 'Ah', explain: '4.000 mAh ÷ 1.000 = 4 Ah.' },
      { stem: 'E', type: 'tf', prompt: 'Baterai litium bekas boleh dibuang ke tempat sampah biasa atau dibakar.', preset: {}, answer: false, explain: 'Baterai litium bisa terbakar dan zat kimianya mencemari tanah. Serahkan ke tempat pengumpulan baterai bekas.' },
      { stem: 'T', type: 'mcq', prompt: 'Kebiasaan mana yang membuat baterai ponsel lebih awet?', preset: {}, options: ['Menjemur ponsel di bawah terik matahari', 'Menghindari ponsel dari panas berlebih', 'Membiarkan baterai sering habis sampai 0%', 'Mengisi daya sambil ditaruh di bawah bantal'], answer: 1, explain: 'Panas mempercepat kerusakan baterai litium. Simpan ponsel di tempat sejuk dan jangan menutupinya saat mengisi daya.' },
    ],
  },
  fotosintesis: {
    summary: 'Mulai dari yang paling dasar: bagian tumbuhan, daun hijau, dan bagaimana tumbuhan membuat makanan sambil melepas oksigen.',
    questions: [
      { stem: 'S', type: 'mcq', prompt: 'Bagian tumbuhan yang paling banyak membuat makanan adalah…', preset: { I: 1200 }, options: ['Akar', 'Daun', 'Batang', 'Biji'], answer: 1, explain: 'Daun menangkap cahaya matahari. Di sanalah tumbuhan membuat makanannya.' },
      { stem: 'S', type: 'mcq', prompt: 'Zat hijau pada daun disebut…', preset: {}, options: ['Klorofil', 'Garam', 'Gula', 'Lilin'], answer: 0, explain: 'Klorofil membuat daun berwarna hijau dan berfungsi menangkap energi cahaya.' },
      { stem: 'S', type: 'tf', prompt: 'Tumbuhan bisa membuat makanannya sendiri.', preset: {}, answer: true, explain: 'Proses membuat makanan dengan bantuan cahaya ini disebut fotosintesis. Hewan dan manusia tidak bisa melakukannya.' },
      { stem: 'S', type: 'mcq', prompt: 'Gas apa yang dilepas tumbuhan dan kita hirup untuk bernapas?', preset: {}, options: ['Oksigen', 'Karbon dioksida', 'Asap', 'Uap bensin'], answer: 0, explain: 'Saat fotosintesis, tumbuhan menyerap CO₂ dan melepas oksigen ke udara.' },
      { stem: 'S', type: 'match', prompt: 'Pasangkan bagian tumbuhan dengan tugasnya.', preset: {}, pairs: [['Akar', 'Menyerap air dari tanah'], ['Daun', 'Tempat membuat makanan'], ['Batang', 'Menyalurkan air dan makanan'], ['Bunga', 'Tempat terbentuknya buah dan biji']], explain: 'Setiap bagian tumbuhan punya tugas sendiri, seperti organ pada tubuh kita.' },
      { stem: 'M', type: 'num', integer: true, prompt: 'Lihat rumus 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Berapa molekul air (H₂O) yang dibutuhkan?', preset: {}, answer: 6, tolerance: 0, unit: 'molekul', explain: 'Angka di depan H₂O adalah 6, jadi dibutuhkan 6 molekul air.' },
      { stem: 'E', type: 'tf', prompt: 'Menanam pohon di sekitar rumah dan sekolah membuat udara lebih sejuk dan menambah oksigen.', preset: { trees: 50 }, answer: true, explain: 'Daun menaungi dari panas matahari dan melepas oksigen. Karena itu kota butuh taman dan pohon peneduh.' },
      { stem: 'T', type: 'mcq', prompt: 'Alat apa yang bisa menggantikan cahaya matahari untuk sayuran yang ditanam di dalam ruangan?', preset: { I: 600 }, options: ['Kipas angin', 'Lampu LED khusus tanaman', 'Kulkas', 'Radio'], answer: 1, explain: 'Lampu LED tanam memancarkan cahaya merah dan biru yang dipakai daun untuk fotosintesis.' },
    ],
  },
  mikroalga: {
    summary: 'Mulai dari yang paling dasar: makhluk hidup super kecil di air yang hijau, tumbuh cepat, dan bisa menjadi bahan bakar.',
    questions: [
      { stem: 'S', type: 'mcq', prompt: 'Mikroalga biasanya berwarna…', preset: { t: 20 }, options: ['Hijau', 'Hitam', 'Putih', 'Ungu'], answer: 0, explain: 'Seperti daun, mikroalga mengandung klorofil sehingga airnya tampak hijau. Lihat tabung di model 3D.' },
      { stem: 'S', type: 'tf', prompt: 'Mikroalga hidup di air.', preset: {}, answer: true, explain: 'Mikroalga hidup melayang di air tawar maupun air laut.' },
      { stem: 'S', type: 'mcq', prompt: 'Seperti tumbuhan, mikroalga membutuhkan cahaya untuk…', preset: {}, options: ['Tidur', 'Fotosintesis (membuat makanan)', 'Berenang', 'Berbunga'], answer: 1, explain: 'Mikroalga membuat makanannya sendiri dengan cahaya, air, dan CO₂.' },
      { stem: 'T', type: 'mcq', prompt: 'Alat apa yang dipakai untuk melihat sel mikroalga yang sangat kecil?', preset: {}, options: ['Teropong bintang', 'Mikroskop', 'Kaca spion', 'Kamera CCTV'], answer: 1, explain: 'Mikroskop memperbesar benda yang terlalu kecil untuk dilihat mata, seperti sel mikroalga.' },
      { stem: 'M', type: 'num', integer: true, prompt: 'Alga berlipat dua setiap 1 hari. Jika hari ini ada 1 gram, berapa gram setelah 2 hari?', preset: { r: 0.69, t: 2 }, answer: 4, tolerance: 0, unit: 'g', hint: '1 → 2 → …', explain: 'Hari ke-1: 2 g, hari ke-2: 4 g. Waktu penggandaannya 1 hari.' },
      { stem: 'E', type: 'mcq', prompt: 'Tabung budidaya mikroalga dibuat dari kaca atau plastik bening. Kenapa?', preset: {}, options: ['Agar murah saja', 'Agar cahaya bisa masuk untuk fotosintesis', 'Agar alga bisa melihat keluar', 'Agar air tidak panas'], answer: 1, explain: 'Tanpa cahaya, mikroalga tidak bisa tumbuh. Tabung bening membiarkan cahaya masuk.' },
      { stem: 'S', type: 'match', prompt: 'Pasangkan kelompok makhluk hidup dengan contohnya.', preset: {}, pairs: [['Mikroalga', 'Chlorella'], ['Jamur', 'Ragi roti'], ['Hewan air', 'Ikan lele']], explain: 'Chlorella adalah mikroalga hijau yang sering dijadikan suplemen. Ragi adalah jamur bersel satu.' },
      { stem: 'T', type: 'tf', prompt: 'Minyak dari sel mikroalga bisa diolah menjadi bahan bakar biodiesel.', preset: {}, answer: true, explain: 'Sel mikroalga menyimpan minyak. Setelah dipanen, minyak itu bisa diolah menjadi biodiesel.' },
    ],
  },
  bioetanol: {
    summary: 'Mulai dari yang paling dasar: ragi, gula, dan fermentasi yang dipakai untuk membuat tape, roti, sampai bahan bakar.',
    questions: [
      { stem: 'S', type: 'mcq', prompt: 'Ragi yang dipakai untuk membuat roti termasuk kelompok…', preset: {}, options: ['Jamur', 'Tumbuhan berbunga', 'Ikan', 'Batuan'], answer: 0, explain: 'Ragi adalah jamur bersel satu yang sangat kecil.' },
      { stem: 'S', type: 'tf', prompt: 'Ragi adalah makhluk hidup.', preset: {}, answer: true, explain: 'Ragi makan, tumbuh, dan berkembang biak. Karena itu ragi bisa mati jika terlalu panas.' },
      { stem: 'S', type: 'mcq', prompt: 'Apa “makanan” ragi saat fermentasi?', preset: { T: 32 }, options: ['Gula', 'Besi', 'Plastik', 'Pasir'], answer: 0, explain: 'Ragi memakan gula, lalu menghasilkan alkohol dan gas CO₂.' },
      { stem: 'S', type: 'mcq', prompt: 'Adonan roti mengembang karena gelembung gas…', preset: { T: 32 }, options: ['Oksigen', 'Karbon dioksida (CO₂) dari ragi', 'Hidrogen', 'Uap bensin'], answer: 1, explain: 'Gas CO₂ dari ragi terperangkap di adonan sehingga roti menjadi empuk dan mengembang.' },
      { stem: 'S', type: 'match', prompt: 'Pasangkan makanan fermentasi dengan bahan utamanya.', preset: {}, pairs: [['Tape', 'Singkong'], ['Tempe', 'Kedelai'], ['Yogurt', 'Susu']], explain: 'Ketiganya dibuat dengan bantuan mikroba yang mengubah bahan aslinya menjadi makanan baru.' },
      { stem: 'M', type: 'num', prompt: 'Rumusnya: m_etanol = m_glukosa × 0,511 × η. Dengan efisiensi 100%, berapa kg alkohol dari 2 kg gula?', preset: { kg: 2, eff: 100, T: 32, h: 72 }, answer: 1.02, tolerance: 0.03, unit: 'kg', explain: '2 × 0,511 × 1 ≈ 1,02 kg. Sisanya keluar sebagai gas CO₂.' },
      { stem: 'E', type: 'mcq', prompt: 'Agar ragi bekerja paling baik, suhu tangki fermentasi dijaga…', preset: { T: 32 }, options: ['Sangat dingin, sekitar 5 °C', 'Hangat, sekitar 30 °C', 'Sangat panas, sekitar 60 °C', 'Tidak perlu diatur'], answer: 1, explain: 'Ragi paling aktif di suhu hangat. Geser slider suhu di simulasi dan lihat aktivitas enzim ragi.' },
      { stem: 'T', type: 'tf', prompt: 'Bioetanol bisa dicampurkan ke bensin sebagai bahan bakar kendaraan.', preset: {}, answer: true, explain: 'Contohnya bensin E5: 5% bioetanol dari tebu dan 95% bensin.' },
    ],
  },
};

export const VARIASI = {
  'panel-surya': [
    { stem: 'S', type: 'tf', kind: 'Konsep', prompt: 'Panel surya tetap menghasilkan listrik pada malam hari, asalkan langit cerah.', preset: { G: 100 }, answer: false, explain: 'Panel surya mengubah cahaya matahari menjadi listrik. Malam hari tidak ada cahaya matahari, jadi listrik malam berasal dari baterai atau jaringan PLN.' },
    { stem: 'E', type: 'multi', kind: 'Studi kasus', prompt: 'Pilih semua kondisi yang MENURUNKAN listrik dari PLTS atap Bu Sari.', preset: { G: 400 }, options: ['Bayangan pohon menutupi sebagian panel', 'Debu tebal menumpuk di permukaan panel', 'Panel menghadap tegak lurus ke arah matahari', 'Panel sangat panas di siang terik'], answer: [0, 1, 3], explain: 'Bayangan dan debu mengurangi cahaya yang masuk; suhu tinggi menurunkan efisiensi sel. Panel yang tegak lurus matahari justru menghasilkan daya terbesar (cos θ = 1).' },
  ],
  'turbin-angin': [
    { stem: 'M', type: 'match', kind: 'Analisis', prompt: 'Pasangkan perubahan pada turbin dengan efeknya terhadap daya (P = ½ · ρ · A · v³ · Cp).', preset: {}, pairs: [['Bilah 2× lebih panjang', 'Daya 4×'], ['Angin 2× lebih kencang', 'Daya 8×'], ['Cp naik dari 0,30 ke 0,45', 'Daya 1,5×']], explain: 'P ∝ R² (luas sapuan), P ∝ v³, dan P ∝ Cp. Kecepatan angin paling berpengaruh.' },
    { stem: 'T', type: 'order', kind: 'Proses', prompt: 'Urutkan perubahan energi di turbin angin dari awal sampai ke rumah.', preset: { v: 10 }, items: ['Angin bergerak (energi kinetik)', 'Bilah dan rotor berputar', 'Generator mengubah putaran menjadi listrik', 'Listrik dialirkan ke jaringan PLN'], explain: 'Energi gerak udara → energi putar rotor → energi listrik di generator → disalurkan lewat trafo dan jaringan.' },
  ],
  'rem-regeneratif': [
    { stem: 'S', type: 'multi', kind: 'Konsep', prompt: 'Pilih semua kondisi yang membuat jarak pengereman LEBIH PANJANG (rumus s = v² / 2a).', preset: { v: 100, a: 2 }, options: ['Kecepatan awal lebih tinggi', 'Rem lemah sehingga perlambatan kecil', 'Jalan dan ban dalam kondisi kering', 'Jalan basah atau licin'], answer: [0, 1, 3], explain: 'Jarak ∝ v² dan ∝ 1/a. Jalan basah atau rem lemah menurunkan perlambatan a. Jalan kering justru memperpendek jarak.' },
    { stem: 'E', type: 'tf', kind: 'Rekayasa', prompt: 'Mobil yang punya rem regeneratif tidak memerlukan rem gesek (kampas) lagi.', preset: { v: 30 }, answer: false, explain: 'Rem regeneratif lemah pada kecepatan sangat rendah dan terbatas saat baterai penuh. Rem gesek tetap wajib untuk berhenti total dan pengereman darurat.' },
  ],
  'persamaan-roket': [
    { stem: 'E', type: 'order', kind: 'Proses', prompt: 'Urutkan tahapan peluncuran roket dua tingkat ke orbit.', preset: {}, items: ['Mesin tingkat 1 menyala dan roket lepas landas', 'Propelan tingkat 1 habis, tingkat 1 dilepas', 'Mesin tingkat 2 menyala', 'Satelit dilepas di orbit'], explain: 'Tingkat pertama yang berat dibuang begitu kosong, sehingga tingkat kedua hanya mendorong massa yang masih berguna.' },
    { stem: 'S', type: 'tf', kind: 'Konsep', prompt: 'Jika massa propelan digandakan, Δv roket juga pasti menjadi dua kali lipat.', preset: { prop: 400 }, answer: false, explain: 'Δv = Isp · g₀ · ln(m₀/mf). Logaritma membuat tambahan propelan makin lama makin kurang berpengaruh, apalagi propelan itu juga harus ikut didorong.' },
  ],
  'orbit-satelit': [
    { stem: 'T', type: 'match', kind: 'Konsep', prompt: 'Pasangkan jenis orbit dengan ketinggian dan contohnya.', preset: { h: 20200 }, pairs: [['LEO', '±400–2.000 km · ISS, Starlink'], ['MEO', '±20.000 km · satelit GPS'], ['GEO', '35.786 km · SATRIA-1, tampak diam']], explain: 'Coba atur ketinggian 20.200 km di simulasi: periodenya ±12 jam, khas satelit navigasi GPS.' },
    { stem: 'S', type: 'multi', kind: 'Analisis', prompt: 'Satelit dipindah ke orbit yang LEBIH TINGGI. Pilih semua yang terjadi.', preset: { h: 20000 }, options: ['Periode orbit menjadi lebih lama', 'Kecepatan orbit menjadi lebih lambat', 'Jeda sinyal internet menjadi lebih besar', 'Gravitasi Bumi di sana menjadi nol'], answer: [0, 1, 2], explain: 'Makin tinggi, v = √(GM/r) makin kecil dan T makin besar, serta jarak tempuh sinyal makin jauh. Gravitasi melemah tetapi tidak pernah nol.' },
  ],
  'gaya-dorong': [
    { stem: 'S', type: 'tf', kind: 'Konsep', prompt: 'Roket bisa naik karena mendorong udara di bawahnya, sehingga di ruang hampa mesin roket tidak bisa bekerja.', preset: {}, answer: false, explain: 'Roket bekerja dengan hukum Newton III: gas buang didorong ke belakang, roket terdorong ke depan. Tidak butuh udara; justru lebih efisien di ruang hampa.' },
    { stem: 'M', type: 'order', kind: 'Hitung', prompt: 'Urutkan roket dari rasio dorong-berat (TWR = F / m·g) TERKECIL ke TERBESAR. Cek tiap kombinasi di simulasi.', preset: { F: 7600, m: 549 }, items: ['549 ton, dorong 4.500 kN', '800 ton, dorong 9.000 kN', '549 ton, dorong 7.600 kN', '300 ton, dorong 7.600 kN'], explain: 'TWR: 4.500/5.384 = 0,84; 9.000/7.845 = 1,15; 7.600/5.384 = 1,41; 7.600/2.942 = 2,58. Roket pertama tidak akan terangkat.' },
  ],
};

// Soal tambahan Fisika dan Sejarah (ditaruh di belakang soal lama, jadi nomor soal lama tidak bergeser).
export const TAMBAHAN = {
  'panel-surya': [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Satu panel 1,9 m² dengan efisiensi 20% disinari tegak lurus (cos θ = 1) dengan iradiasi 1000 W/m². Berapa watt dayanya? (P = G · A · n · η · cos θ)', preset: { G: 1000, n: 1, eta: 20, alpha: 75, beta: 15 }, answer: 380, tolerance: 0.02, unit: 'W', explain: 'P = 1000 × 1,9 × 1 × 0,20 × 1 = 380 W.' },
    { stem: 'S', type: 'match', kind: 'Konsep', prompt: 'Pasangkan besaran dengan satuannya.', preset: {}, pairs: [['Daya listrik', 'watt (W)'], ['Energi listrik sehari', 'kilowatt-jam (kWh)'], ['Iradiasi matahari', 'W/m²'], ['Luas panel', 'm²']], explain: 'Daya adalah seberapa cepat energi dihasilkan; energi adalah daya dikali lama waktu.' },
    { stem: 'E', type: 'tf', kind: 'Analisis', prompt: 'Jika jumlah panel ditambah dari 4 menjadi 8 (kondisi lain sama), daya listriknya menjadi dua kali lipat.', preset: { n: 8 }, answer: true, explain: 'P sebanding dengan n. Geser slider jumlah panel dari 4 ke 8 dan lihat dayanya berlipat dua.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Panel surya mengubah energi … menjadi energi listrik.', preset: {}, options: ['Panas bumi', 'Cahaya matahari', 'Angin', 'Gerak air'], answer: 1, explain: 'Sel surya menangkap cahaya (foton) dan mengubahnya langsung menjadi listrik.' },
  ],
  'turbin-angin': [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Bilah turbin kecil panjangnya 10 m. Berapa luas lingkaran yang disapu bilah? (A = π · R², π ≈ 3,14)', preset: { R: 10 }, answer: 314, tolerance: 0.01, unit: 'm²', explain: 'A = 3,14 × 10² = 314 m².' },
    { stem: 'S', type: 'tf', kind: 'Konsep', prompt: 'Turbin angin tetap menghasilkan listrik walaupun tidak ada angin sama sekali.', preset: { v: 2 }, answer: false, explain: 'Tanpa angin, v = 0 sehingga P = 0. Karena itu listrik turbin selalu digabung dengan sumber lain atau baterai.' },
    { stem: 'E', type: 'mcq', kind: 'Rekayasa', prompt: 'Kenapa ladang turbin angin biasanya dibangun di perbukitan atau pantai?', preset: { v: 10 }, options: ['Agar dekat pemukiman', 'Karena angin di sana lebih kencang dan stabil', 'Karena tanahnya lebih murah saja', 'Agar terlihat indah'], answer: 1, explain: 'Daya ∝ v³, jadi sedikit tambahan kecepatan angin menaikkan daya jauh lebih besar.' },
    { stem: 'S', type: 'multi', kind: 'Konsep', prompt: 'Pilih semua perubahan yang MENAIKKAN daya turbin.', preset: { v: 12, R: 60 }, options: ['Angin lebih kencang', 'Bilah lebih panjang', 'Koefisien daya Cp lebih tinggi', 'Menara dicat merah'], answer: [0, 1, 2], explain: 'Ketiganya ada di rumus P = ½ · ρ · A · v³ · Cp. Warna cat tidak berpengaruh.' },
  ],
  'rem-regeneratif': [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Mobil 1.000 kg melaju 36 km/jam (= 10 m/s). Berapa joule energi kinetiknya? (Ek = ½ · m · v²)', preset: { m: 1000, v: 36 }, answer: 50000, tolerance: 0.01, unit: 'J', explain: 'Ek = ½ × 1.000 × 10² = 50.000 J = 50 kJ.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Energi yang dimiliki benda karena bergerak disebut…', preset: {}, options: ['Energi potensial', 'Energi kinetik', 'Energi kimia', 'Energi nuklir'], answer: 1, explain: 'Kinetik berasal dari bahasa Yunani “kinesis” yang berarti gerak.' },
    { stem: 'S', type: 'tf', kind: 'Konsep', prompt: 'Pada kecepatan yang sama, mobil yang lebih berat memiliki energi kinetik lebih besar.', preset: { m: 3000, v: 60 }, answer: true, explain: 'Ek sebanding dengan massa m. Massa 2× berarti energi geraknya juga 2×.' },
    { stem: 'M', type: 'order', kind: 'Analisis', prompt: 'Urutkan kendaraan dari energi kinetik TERKECIL ke TERBESAR. Cek di simulasi.', preset: { m: 150, v: 40 }, items: ['Motor 150 kg, 40 km/jam', 'Mobil 1.500 kg, 40 km/jam', 'Mobil 1.500 kg, 80 km/jam', 'Bus 13.000 kg, 50 km/jam'], explain: 'Ek: motor ±9 kJ, mobil 40 km/jam ±93 kJ, mobil 80 km/jam ±370 kJ, bus ±1.254 kJ.' },
  ],
  'gerak-parabola': [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Bola dilempar 20 m/s pada sudut 60°. Berapa kecepatan mendatarnya? (vₓ = v · cos θ, cos 60° = 0,5)', preset: { v: 20, th: 60 }, answer: 10, tolerance: 0.02, unit: 'm/s', explain: 'vₓ = 20 × 0,5 = 10 m/s. Lihat “Kecepatan mendatar” di simulasi.' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: 'Gaya apa yang membuat bola yang dilempar ke atas selalu turun kembali?', preset: {}, options: ['Gaya magnet', 'Gaya gravitasi', 'Gaya gesek', 'Gaya pegas'], answer: 1, explain: 'Gravitasi Bumi menarik semua benda ke bawah dengan percepatan ±9,8 m/s².' },
    { stem: 'S', type: 'tf', kind: 'Konsep', prompt: 'Tanpa hambatan udara, bola berat dan bola ringan yang dilempar dengan kecepatan dan sudut sama akan jatuh di tempat yang sama.', preset: { v: 15, th: 45 }, answer: true, explain: 'Massa tidak ada di rumus R = v² · sin 2θ / g. Galileo terkenal dengan pengamatan bahwa benda jatuh tidak bergantung beratnya.' },
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: 'Astronaut melempar batu di Bulan (g = 1,6 m/s²) dengan kecepatan 10 m/s pada sudut 45°. Berapa meter jarak jatuhnya? (R = v² · sin 2θ / g)', preset: { v: 10, th: 45, h0: 0, g: 1.6 }, answer: 62.5, tolerance: 0.02, unit: 'm', explain: 'R = 100 × 1 / 1,6 = 62,5 m, sekitar 6 kali lebih jauh daripada di Bumi (±10,2 m).' },
  ],

  // ---------- Sejarah: semua jawaban ada di bacaan ----------
  'sejarah-awal-manusia': [
    { type: 'tf', kind: 'Pemahaman bacaan', prompt: 'Situs Sangiran di Jawa Tengah diakui UNESCO sebagai Warisan Dunia karena menyimpan sangat banyak fosil.', answer: true, explain: 'Bacaan menyebut Sangiran menyimpan begitu banyak fosil sehingga diakui UNESCO.' },
    { type: 'order', kind: 'Urutan peristiwa', prompt: 'Urutkan peristiwa berikut dari yang PALING AWAL.', items: ['Homo sapiens muncul di Afrika', 'Manusia mulai menyebar keluar Afrika', 'Lukisan babi kutil di Leang Tedongnge dibuat', 'Revolusi pertanian dimulai di Bulan Sabit Subur'], explain: '±300.000 tahun lalu → 70.000–60.000 tahun lalu → setidaknya 45.000 tahun lalu → sekitar 10.000 SM.' },
    { type: 'match', kind: 'Pemahaman bacaan', prompt: 'Pasangkan tanaman pertanian awal dengan wilayah asalnya menurut bacaan.', pairs: [['Gandum dan jelai', 'Bulan Sabit Subur'], ['Padi dan jewawut', 'Tiongkok'], ['Jagung', 'Meksiko'], ['Talas dan pisang', 'Dataran tinggi Papua']], explain: 'Pertanian ditemukan secara terpisah di beberapa tempat, termasuk Papua.' },
    { type: 'multi', kind: 'Pemahaman bacaan', prompt: 'Menurut bacaan, masalah baru apa saja yang dibawa pertanian?', options: ['Kerja menjadi lebih berat', 'Penyakit menular lebih mudah menyebar di permukiman padat', 'Muncul perebutan tanah', 'Manusia lupa cara membuat api'], answer: [0, 1, 2], explain: 'Bacaan menyebut kerja lebih berat, penyakit menular, dan perebutan tanah.' },
  ],
  'sejarah-peradaban-sungai': [
    { type: 'match', kind: 'Pemahaman bacaan', prompt: 'Pasangkan peradaban dengan tulisannya.', pairs: [['Sumeria', 'Tulisan paku (kuneiform)'], ['Mesir', 'Hieroglif'], ['Dinasti Shang', 'Tulisan pada tulang ramalan'], ['Lembah Indus', 'Tulisan yang belum bisa dibaca']], explain: 'Tulisan tulang ramalan Shang menjadi cikal bakal aksara Tionghoa, sedangkan tulisan Indus belum terpecahkan.' },
    { type: 'tf', kind: 'Pemahaman bacaan', prompt: 'Kebiasaan 60 menit dalam satu jam berasal dari sistem bilangan berbasis 60 milik bangsa Sumeria.', answer: true, explain: 'Bacaan menyebut jejak bilangan berbasis 60 masih kita pakai: 60 menit dalam satu jam.' },
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Mengapa Mesir disebut “hadiah Sungai Nil”?', options: ['Karena Sungai Nil penuh emas', 'Karena luapan Nil setiap tahun meninggalkan lumpur hitam yang subur', 'Karena firaun menghadiahkan sungai itu', 'Karena Nil adalah sungai terpendek'], answer: 1, explain: 'Lumpur subur dari banjir tahunan membuat pertanian Mesir berhasil.' },
    { type: 'multi', kind: 'Pemahaman bacaan', prompt: 'Pilih semua ciri kota Harappa dan Mohenjo-daro menurut bacaan.', options: ['Jalan lurus berpola kotak', 'Rumah dari bata berukuran seragam', 'Saluran pembuangan air yang tertutup', 'Piramida untuk makam raja'], answer: [0, 1, 2], explain: 'Piramida adalah ciri Mesir, bukan Lembah Indus.' },
  ],
  'sejarah-zaman-klasik': [
    { type: 'order', kind: 'Urutan peristiwa', prompt: 'Urutkan peristiwa berikut dari yang PALING AWAL.', items: ['Athena mulai menjalankan demokrasi', 'Qin Shi Huang menyatukan Tiongkok', 'Kekaisaran Romawi Barat runtuh'], explain: 'Sekitar 508 SM → 221 SM → 476 M.' },
    { type: 'match', kind: 'Pemahaman bacaan', prompt: 'Pasangkan tokoh dengan perannya.', pairs: [['Augustus', 'Kaisar pertama Roma'], ['Qin Shi Huang', 'Kaisar pertama Tiongkok'], ['Cai Lun', 'Menyempurnakan pembuatan kertas'], ['Aleksander Agung', 'Menaklukkan wilayah dari Yunani sampai India']], explain: 'Semua tokoh ini disebut di bacaan Zaman Klasik.' },
    { type: 'tf', kind: 'Pemahaman bacaan', prompt: 'Dalam demokrasi Athena, perempuan dan budak sudah boleh ikut sidang rakyat.', answer: false, explain: 'Hanya warga laki-laki dewasa; perempuan, budak, dan pendatang belum diberi hak itu.' },
    { type: 'multi', kind: 'Pemahaman bacaan', prompt: 'Pilih semua karya teknik bangsa Romawi yang disebut di bacaan.', options: ['Jalan batu', 'Akuaduk (saluran air)', 'Beton', 'Tentara Terakota'], answer: [0, 1, 2], explain: 'Tentara Terakota adalah patung di makam Qin Shi Huang, Tiongkok.' },
  ],
  'sejarah-abad-pertengahan': [
    { type: 'match', kind: 'Pemahaman bacaan', prompt: 'Pasangkan karya atau peninggalan dengan pembuatnya.', pairs: [['Candi Borobudur', 'Wangsa Syailendra'], ['Kitab Negarakertagama', 'Mpu Prapanca'], ['Kitab Sutasoma', 'Mpu Tantular'], ['Ensiklopedia kedokteran', 'Ibnu Sina']], explain: 'Semboyan Bhinneka Tunggal Ika berasal dari kitab Sutasoma karya Mpu Tantular.' },
    { type: 'order', kind: 'Urutan peristiwa', prompt: 'Urutkan peristiwa berikut dari yang PALING AWAL.', items: ['Sriwijaya mulai berkuasa dari Palembang', 'Candi Borobudur dibangun', 'Jenghis Khan menyatukan suku-suku Mongol', 'Raden Wijaya mendirikan Majapahit', 'Wabah Hitam melanda Eropa'], explain: 'Abad ke-7 → abad ke-8–9 → awal abad ke-13 → 1293 → 1347–1351.' },
    { type: 'tf', kind: 'Pemahaman bacaan', prompt: 'Semboyan Bhinneka Tunggal Ika berasal dari kitab Negarakertagama.', answer: false, explain: 'Semboyan itu dari kitab Sutasoma karya Mpu Tantular. Negarakertagama karya Mpu Prapanca mencatat wilayah Majapahit.' },
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Apa yang dilakukan di Bayt al-Hikmah (Rumah Kebijaksanaan) di Baghdad?', options: ['Menyimpan harta khalifah', 'Menerjemahkan dan mengembangkan karya Yunani, Persia, dan India', 'Melatih pasukan berkuda', 'Membangun kapal dagang'], answer: 1, explain: 'Bayt al-Hikmah menjadi pusat ilmu pada zaman keemasan Islam.' },
  ],
  'sejarah-renaisans-penjelajahan': [
    { type: 'order', kind: 'Urutan peristiwa', prompt: 'Urutkan peristiwa berikut dari yang PALING AWAL.', items: ['Konstantinopel direbut Kesultanan Utsmaniyah', 'Columbus tiba di kepulauan Karibia', 'Vasco da Gama tiba di India', 'Portugis merebut Malaka', 'Belanda mendirikan VOC'], explain: '1453 → 1492 → 1498 → 1511 → 1602.' },
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Pelayaran pertama yang mengelilingi bumi dilakukan oleh ekspedisi…', options: ['Vasco da Gama', 'Christopher Columbus', 'Ferdinand Magelhaens yang diselesaikan Juan Sebastián Elcano', 'Johannes Gutenberg'], answer: 2, explain: 'Ekspedisi itu berlangsung 1519–1522.' },
    { type: 'tf', kind: 'Pemahaman bacaan', prompt: 'Sebelum cabai dari Amerika tiba, rasa pedas di Nusantara didapat dari lada dan cabai jawa.', answer: true, explain: 'Cabai baru tiba di Nusantara kira-kira 500 tahun lalu.' },
    { type: 'match', kind: 'Pemahaman bacaan', prompt: 'Pasangkan ilmuwan dengan sumbangannya.', pairs: [['Nicolaus Copernicus', 'Bumi dan planet mengelilingi Matahari'], ['Galileo Galilei', 'Mengamati bulan-bulan Jupiter dengan teleskop'], ['Isaac Newton', 'Menjelaskan gerak dan gravitasi'], ['Johannes Gutenberg', 'Mesin cetak dengan huruf logam']], explain: 'Mereka mengubah cara orang memahami alam dan menyebarkan pengetahuan.' },
  ],
  'sejarah-zaman-revolusi': [
    { type: 'order', kind: 'Urutan peristiwa', prompt: 'Urutkan peristiwa berikut dari yang PALING AWAL.', items: ['Deklarasi Kemerdekaan Amerika', 'Rakyat Paris menyerbu penjara Bastille', 'Tanam Paksa mulai diberlakukan', 'Novel Max Havelaar terbit', 'Terusan Suez dibuka'], explain: '1776 → 1789 → 1830 → 1860 → 1869.' },
    { type: 'tf', kind: 'Pemahaman bacaan', prompt: 'Jalan Raya Pos dari Anyer sampai Panarukan dibangun atas perintah Daendels.', answer: true, explain: 'Daendels dikirim Napoleon ke Jawa; pembangunan jalan itu memakan banyak korban pekerja paksa.' },
    { type: 'match', kind: 'Pemahaman bacaan', prompt: 'Pasangkan semboyan Revolusi Prancis dengan artinya.', pairs: [['Liberté', 'Kebebasan'], ['Égalité', 'Persamaan'], ['Fraternité', 'Persaudaraan']], explain: 'Semboyan ini menyebar ke banyak negara dan memengaruhi gagasan hak warga.' },
    { type: 'multi', kind: 'Pemahaman bacaan', prompt: 'Pilih semua akibat Revolusi Industri yang disebut di bacaan.', options: ['Orang desa pindah ke kota untuk bekerja di pabrik', 'Barang menjadi murah dan banyak', 'Lahir serikat buruh dan aturan kerja modern', 'Anak-anak langsung dilarang bekerja sejak awal'], answer: [0, 1, 2], explain: 'Bacaan justru menyebut anak-anak ikut bekerja dalam kondisi keras; aturan kerja baru lahir kemudian.' },
  ],
  'sejarah-perang-dunia': [
    { type: 'order', kind: 'Urutan peristiwa', prompt: 'Urutkan peristiwa berikut dari yang PALING AWAL.', items: ['Franz Ferdinand ditembak di Sarajevo', 'Pasar saham New York jatuh (Depresi Besar)', 'Jerman menyerbu Polandia', 'Jepang menyerang Pearl Harbor', 'Proklamasi Kemerdekaan Indonesia', 'Konferensi Asia-Afrika di Bandung'], explain: '1914 → 1929 → 1939 → 1941 → 1945 → 1955.' },
    { type: 'match', kind: 'Pemahaman bacaan', prompt: 'Pasangkan tokoh dengan perannya pada Proklamasi 1945.', pairs: [['Sayuti Melik', 'Mengetik naskah Proklamasi'], ['Fatmawati', 'Menjahit bendera Merah Putih'], ['Soekarno dan Mohammad Hatta', 'Membacakan Proklamasi']], explain: 'Proklamasi dibacakan di Jalan Pegangsaan Timur 56, Jakarta.' },
    { type: 'tf', kind: 'Pemahaman bacaan', prompt: 'Belanda langsung mengakui kedaulatan Indonesia pada 17 Agustus 1945.', answer: false, explain: 'Belanda mencoba kembali berkuasa; pengakuan kedaulatan baru terjadi pada akhir 1949.' },
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Apa itu romusha?', options: ['Tentara Belanda', 'Rakyat yang dipaksa menjadi pekerja pada masa pendudukan Jepang', 'Pemuda yang membacakan Proklamasi', 'Nama kapal perang Jepang'], answer: 1, explain: 'Selama tiga setengah tahun pendudukan Jepang, banyak rakyat dipaksa menjadi romusha.' },
  ],
  'sejarah-dunia-modern': [
    { type: 'order', kind: 'Urutan peristiwa', prompt: 'Urutkan peristiwa berikut dari yang PALING AWAL.', items: ['Uni Soviet meluncurkan Sputnik', 'Yuri Gagarin mengorbit Bumi', 'Neil Armstrong menjejakkan kaki di Bulan', 'Indonesia meluncurkan satelit Palapa A1', 'Tembok Berlin diruntuhkan', 'Uni Soviet bubar'], explain: '1957 → 1961 → 1969 → 1976 → 1989 → 1991.' },
    { type: 'tf', kind: 'Pemahaman bacaan', prompt: 'Amerika Serikat dan Uni Soviet pernah berperang langsung satu sama lain selama Perang Dingin.', answer: false, explain: 'Keduanya tidak pernah berperang langsung; persaingan terjadi lewat senjata nuklir, mata-mata, dan perang di negara ketiga.' },
    { type: 'match', kind: 'Pemahaman bacaan', prompt: 'Pasangkan nama dengan penjelasannya.', pairs: [['ARPANET', 'Jaringan komputer di Amerika (1969)'], ['World Wide Web', 'Diciptakan Tim Berners-Lee di CERN'], ['Palapa A1', 'Satelit komunikasi Indonesia (1976)']], explain: 'Nama Palapa diambil dari Sumpah Palapa Gajah Mada.' },
    { type: 'multi', kind: 'Pemahaman bacaan', prompt: 'Menurut bacaan, tantangan bersama apa yang dihadapi dunia sekarang?', options: ['Perubahan iklim', 'Pandemi seperti COVID-19', 'Bagaimana teknologi dipakai dengan adil', 'Perlombaan membangun piramida'], answer: [0, 1, 2], explain: 'Ketiganya disebut di paragraf terakhir bacaan.' },
  ],
};
