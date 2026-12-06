// Set soal baru (maksimal 6 per topik) yang menggantikan seluruh soal lama topik tersebut.
// Topik di sini memakai progressKey baru (`<id>-v3`), jadi soal yang sudah dikerjakan tidak muncul lagi.
// Aturan: setiap soal hitungan hanya memakai rumus yang tercantum di `equations` topiknya.

export const BARU = {
  // ===================== KIMIA: dari atom (untuk orang sangat awam) =====================
  'hidrogen-hijau': {
    beginner: true,
    summary: 'Mulai dari nol: semua benda tersusun dari atom. Kenali proton, elektron, dan atom hidrogen, lalu lihat listrik memecah air.',
    questions: [
      { stem: 'S', type: 'mcq', prompt: 'Semua benda di sekitar kita (air, udara, batu, tubuh kita) tersusun dari partikel sangat kecil yang disebut…', options: ['Atom', 'Debu', 'Sel', 'Pasir'], answer: 0, explain: 'Atom sangat kecil: satu tetes air berisi miliaran miliar atom. Atom adalah “batu bata” penyusun semua benda.' },
      { stem: 'S', type: 'match', prompt: 'Atom tersusun dari bagian yang lebih kecil lagi. Pasangkan bagian atom dengan muatannya.', pairs: [['Proton', 'Positif (+)'], ['Elektron', 'Negatif (−)'], ['Neutron', 'Tidak bermuatan (netral)']], explain: 'Proton dan neutron berada di inti atom, sedangkan elektron bergerak mengelilingi inti.' },
      { stem: 'S', type: 'tf', prompt: 'Atom hidrogen adalah atom paling kecil dan paling ringan di alam semesta.', answer: true, explain: 'Atom hidrogen hanya punya 1 proton dan 1 elektron. Karena ringan, gas hidrogen dipakai mengisi balon udara zaman dulu.' },
      { stem: 'M', type: 'num', integer: true, prompt: 'Satu atom hidrogen punya 1 elektron. Molekul gas hidrogen (H₂) terdiri dari 2 atom hidrogen. Berapa elektron dalam satu molekul H₂?', answer: 2, tolerance: 0, unit: 'elektron', explain: '2 atom × 1 elektron = 2 elektron. Angka kecil “2” pada H₂ menunjukkan jumlah atomnya.' },
      { stem: 'T', type: 'mcq', prompt: 'Saat listrik memecah air di alat elektrolisis, yang sebenarnya mengalir melalui kabel adalah…', preset: { I: 120 }, options: ['Air', 'Elektron', 'Udara', 'Cahaya'], answer: 1, explain: 'Arus listrik adalah aliran elektron. Di kutub negatif, elektron diberikan ke air sehingga terbentuk gas hidrogen.' },
      { stem: 'E', type: 'tf', prompt: 'Tangki hidrogen harus dibuat sangat rapat karena molekul hidrogen sangat kecil sehingga mudah merembes dan bocor.', answer: true, explain: 'Karena molekulnya paling kecil, hidrogen bisa merembes lewat celah yang sangat halus. Insinyur memakai bahan dan sambungan khusus.' },
    ],
  },
  'emisi-bahan-bakar': {
    beginner: true,
    summary: 'Mulai dari nol: atom bergabung menjadi molekul. Lihat bagaimana molekul bahan bakar bereaksi dengan oksigen menjadi CO₂ dan air.',
    questions: [
      { stem: 'S', type: 'mcq', prompt: 'Gabungan dua atom atau lebih yang saling terikat disebut…', options: ['Molekul', 'Planet', 'Sel', 'Kristal es'], answer: 0, explain: 'Contohnya molekul air (H₂O) yang terdiri dari 2 atom hidrogen dan 1 atom oksigen. Lihat model molekul 3D di simulasi.' },
      { stem: 'S', type: 'mcq', prompt: 'Molekul karbon dioksida (CO₂) terdiri dari atom…', preset: { fuel: 1 }, options: ['1 karbon dan 2 oksigen', '2 karbon dan 1 oksigen', '1 hidrogen dan 2 oksigen', '2 hidrogen saja'], answer: 0, explain: 'C = karbon, O = oksigen. Angka kecil 2 di belakang O berarti ada dua atom oksigen.' },
      { stem: 'S', type: 'tf', prompt: 'Dalam reaksi kimia (misalnya pembakaran), atom tidak hilang; atom hanya disusun ulang menjadi zat baru.', answer: true, explain: 'Atom karbon dari bensin tidak lenyap. Ia bergabung dengan oksigen udara dan keluar dari knalpot sebagai CO₂.' },
      { stem: 'M', type: 'num', integer: true, prompt: 'Berapa jumlah atom seluruhnya dalam satu molekul CO₂?', answer: 3, tolerance: 0, unit: 'atom', explain: '1 atom karbon + 2 atom oksigen = 3 atom.' },
      { stem: 'T', type: 'match', prompt: 'Pasangkan nama zat dengan rumus kimianya.', pairs: [['Air', 'H₂O'], ['Karbon dioksida', 'CO₂'], ['Gas oksigen', 'O₂'], ['Metana (gas alam)', 'CH₄']], explain: 'Rumus kimia menunjukkan atom apa saja dan berapa jumlahnya dalam satu molekul.' },
      { stem: 'E', type: 'mcq', prompt: 'Agar bahan bakar di mesin terbakar sempurna (asap sedikit dan irit), mesin harus mendapat cukup…', options: ['Oksigen dari udara', 'Air', 'Garam', 'Pasir'], answer: 0, explain: 'Pembakaran butuh oksigen. Filter udara yang kotor membuat oksigen kurang sehingga pembakaran tidak sempurna dan muncul asap hitam.' },
    ],
  },
  'baterai-ev': {
    beginner: true,
    summary: 'Mulai dari nol: listrik adalah aliran elektron. Kenali konduktor, isolator, dan cara sel baterai dirangkai.',
    questions: [
      { stem: 'S', type: 'mcq', prompt: 'Partikel bermuatan negatif yang mengalir di kabel saat listrik menyala disebut…', options: ['Proton', 'Elektron', 'Neutron', 'Molekul air'], answer: 1, explain: 'Arus listrik adalah aliran elektron. Baterai “mendorong” elektron dari kutub negatif melewati alat menuju kutub positif.' },
      { stem: 'S', type: 'tf', prompt: 'Muatan positif dan muatan negatif saling tarik-menarik.', answer: true, explain: 'Muatan berbeda tarik-menarik, muatan sama tolak-menolak. Gaya inilah yang membuat elektron mengalir di rangkaian.' },
      { stem: 'S', type: 'match', prompt: 'Pasangkan bahan dengan sifat listriknya.', pairs: [['Tembaga', 'Konduktor (menghantarkan listrik)'], ['Plastik dan karet', 'Isolator (tidak menghantarkan listrik)'], ['Silikon', 'Semikonduktor (bahan chip)']], explain: 'Kabel listrik dibuat dari tembaga yang dibungkus plastik, sedangkan chip komputer dibuat dari silikon.' },
      { stem: 'M', type: 'num', prompt: 'Tiga sel litium 3,6 V disusun seri. Berapa volt tegangan totalnya? (V_pack = s · V_sel)', preset: { vc: 3.6, s: 3, np: 1 }, answer: 10.8, tolerance: 0.01, unit: 'V', explain: 'V_pack = 3 × 3,6 = 10,8 V. Lihat “Tegangan paket” di simulasi.' },
      { stem: 'T', type: 'mcq', prompt: 'Mengapa kabel listrik di rumah dibungkus plastik?', options: ['Agar warnanya menarik', 'Plastik adalah isolator, jadi mencegah kita tersengat listrik', 'Agar listrik lebih cepat', 'Agar kabel lebih berat'], answer: 1, explain: 'Plastik tidak menghantarkan listrik, sehingga aman disentuh dan mencegah korsleting antarkabel.' },
      { stem: 'E', type: 'mcq', prompt: 'Insinyur memilih logam litium untuk baterai ponsel dan mobil listrik. Apa alasan utamanya?', options: ['Litium berwarna mengilap', 'Atom litium sangat ringan, sehingga baterai ringan tetapi menyimpan banyak energi', 'Litium tidak pernah habis di bumi', 'Litium kebal panas'], answer: 1, explain: 'Litium adalah logam paling ringan. Karena itu baterai litium jauh lebih ringan daripada aki timbal dengan energi yang sama.' },
    ],
  },

  // ===================== BIOLOGI: dari sel (untuk orang sangat awam) =====================
  fotosintesis: {
    beginner: true,
    summary: 'Mulai dari nol: semua makhluk hidup tersusun dari sel. Kenali bagian sel tumbuhan dan kloroplas, tempat fotosintesis.',
    questions: [
      { stem: 'S', type: 'mcq', prompt: 'Bagian terkecil penyusun tubuh makhluk hidup disebut…', options: ['Sel', 'Tulang', 'Daun', 'Darah'], answer: 0, explain: 'Tubuh manusia tersusun dari triliunan sel; daun juga tersusun dari banyak sel kecil.' },
      { stem: 'S', type: 'match', prompt: 'Pasangkan bagian sel tumbuhan dengan tugasnya.', pairs: [['Dinding sel', 'Melindungi dan membuat sel kaku'], ['Kloroplas', 'Tempat fotosintesis'], ['Inti sel', 'Mengatur kegiatan sel'], ['Membran sel', 'Mengatur zat yang keluar-masuk sel']], explain: 'Kloroplas berisi klorofil hijau yang menangkap cahaya matahari.' },
      { stem: 'S', type: 'tf', prompt: 'Sel manusia dan hewan tidak memiliki kloroplas, sehingga kita tidak bisa membuat makanan sendiri dari cahaya.', answer: true, explain: 'Karena itu manusia dan hewan harus makan tumbuhan atau hewan lain untuk mendapat energi.' },
      { stem: 'M', type: 'num', integer: true, prompt: 'Lihat rumus 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Satu molekul glukosa (C₆H₁₂O₆) mengandung berapa atom karbon (C)?', answer: 6, tolerance: 0, unit: 'atom', explain: 'Angka kecil di belakang C adalah 6. Atom karbon itu berasal dari 6 molekul CO₂ yang diserap daun.' },
      { stem: 'T', type: 'mcq', prompt: 'Alat apa yang dipakai untuk melihat sel-sel daun?', options: ['Teropong bintang', 'Mikroskop', 'Termometer', 'Kompas'], answer: 1, explain: 'Sel terlalu kecil untuk dilihat mata. Mikroskop memperbesarnya ratusan kali.' },
      { stem: 'E', type: 'tf', prompt: 'Petani di rumah kaca bisa menambah cahaya dan CO₂ agar sayuran tumbuh lebih cepat.', preset: { I: 1600, co2: 800 }, answer: true, explain: 'Cahaya dan CO₂ adalah bahan fotosintesis. Coba naikkan keduanya di simulasi dan lihat lajunya naik.' },
    ],
  },
  mikroalga: {
    beginner: true,
    summary: 'Mulai dari nol: ada makhluk hidup yang tubuhnya hanya satu sel. Kenali mikroalga dan cara sel membelah diri.',
    questions: [
      { stem: 'S', type: 'mcq', prompt: 'Makhluk hidup yang tubuhnya hanya terdiri dari SATU sel disebut…', options: ['Bersel satu (uniseluler)', 'Bersel banyak', 'Benda mati', 'Fosil'], answer: 0, explain: 'Mikroalga, bakteri, dan ragi adalah contoh makhluk bersel satu.' },
      { stem: 'S', type: 'tf', prompt: 'Manusia adalah makhluk hidup bersel satu.', answer: false, explain: 'Tubuh manusia tersusun dari sekitar 30 triliun sel. Manusia termasuk makhluk bersel banyak.' },
      { stem: 'S', type: 'match', prompt: 'Pasangkan makhluk hidup dengan kelompoknya.', pairs: [['Chlorella', 'Alga'], ['Ragi roti', 'Jamur'], ['E. coli', 'Bakteri'], ['Ikan lele', 'Hewan']], explain: 'Chlorella adalah mikroalga hijau bersel satu yang sering dijadikan suplemen.' },
      { stem: 'M', type: 'num', integer: true, prompt: 'Satu sel mikroalga membelah menjadi 2 setiap hari (waktu penggandaan 1 hari). Mulai dari 1 sel, berapa sel setelah 4 hari?', preset: { r: 0.69, t: 4 }, answer: 16, tolerance: 0, unit: 'sel', hint: '1 → 2 → 4 → …', explain: 'Hari 1: 2, hari 2: 4, hari 3: 8, hari 4: 16 sel. Karena itu alga bisa tumbuh sangat cepat.' },
      { stem: 'T', type: 'tf', prompt: 'Spirulina dan Chlorella dijual sebagai suplemen makanan bergizi.', answer: true, explain: 'Sel mikroalga kaya protein dan vitamin, sehingga diolah menjadi tablet atau bubuk.' },
      { stem: 'E', type: 'mcq', prompt: 'Tabung budidaya mikroalga diberi gelembung udara yang mengandung CO₂. Apa gunanya?', preset: { t: 10 }, options: ['Agar air berbusa', 'Memberi CO₂ untuk fotosintesis dan mengaduk agar semua sel kebagian cahaya', 'Agar alga mati', 'Agar air menjadi dingin'], answer: 1, explain: 'CO₂ adalah bahan fotosintesis, dan adukan gelembung membuat alga tidak mengendap di dasar tabung.' },
    ],
  },
  bioetanol: {
    beginner: true,
    summary: 'Mulai dari nol: mikroba adalah makhluk hidup super kecil. Kenali ragi dan bakteri baik yang membuat tape, tempe, dan bioetanol.',
    questions: [
      { stem: 'S', type: 'mcq', prompt: 'Makhluk hidup sangat kecil yang hanya bisa dilihat dengan mikroskop disebut…', options: ['Mikroba (mikroorganisme)', 'Serangga', 'Burung', 'Mineral'], answer: 0, explain: 'Mikroba meliputi bakteri, ragi, dan jamur kecil lainnya.' },
      { stem: 'S', type: 'tf', prompt: 'Semua mikroba berbahaya dan menyebabkan penyakit.', answer: false, explain: 'Banyak mikroba bermanfaat, misalnya ragi untuk roti dan bakteri baik di usus kita.' },
      { stem: 'S', type: 'match', prompt: 'Pasangkan mikroba dengan manfaatnya.', pairs: [['Ragi', 'Membuat roti dan tape'], ['Bakteri asam laktat', 'Membuat yogurt'], ['Jamur Rhizopus', 'Membuat tempe']], explain: 'Proses mikroba mengubah bahan makanan seperti ini disebut fermentasi.' },
      { stem: 'M', type: 'num', prompt: 'Rumusnya: m_etanol = m_glukosa × 0,511 × η. Berapa kg etanol dari 4 kg gula dengan efisiensi 50%?', preset: { kg: 4, eff: 50, T: 32, h: 72 }, answer: 1.02, tolerance: 0.03, unit: 'kg', explain: 'm_etanol = 4 × 0,511 × 0,5 ≈ 1,02 kg.' },
      { stem: 'T', type: 'mcq', prompt: 'Alat apa yang dipakai untuk memantau suhu tangki fermentasi?', preset: { T: 32 }, options: ['Termometer', 'Penggaris', 'Kompas', 'Timbangan'], answer: 0, explain: 'Suhu harus dijaga hangat (±30 °C) agar ragi bekerja baik, jadi dipantau dengan termometer.' },
      { stem: 'E', type: 'tf', prompt: 'Tangki fermentasi di pabrik perlu sistem pendingin karena fermentasi menghasilkan panas.', preset: { T: 40 }, answer: true, explain: 'Jika suhu naik terlalu tinggi, ragi melemah. Geser suhu ke 40 °C di simulasi dan lihat aktivitas ragi turun.' },
    ],
  },

  // ===================== FISIKA =====================
  'panel-surya': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Empat panel 1,9 m² dengan efisiensi 20% disinari tegak lurus (cos θ = 1) dengan iradiasi 800 W/m². Berapa watt dayanya? (P = G · A · n · η · cos θ)', preset: { G: 800, n: 4, eta: 20, alpha: 75, beta: 15 }, answer: 1216, tolerance: 0.02, unit: 'W', explain: 'P = 800 × 1,9 × 4 × 0,20 × 1 = 1.216 W.' },
      { stem: 'M', type: 'num', prompt: 'Lima panel 1,9 m², η = 20%, PSH = 4 jam, PR = 0,8. Berapa kWh energi per hari? (E = n · A · η · PSH · PR)', preset: { n: 5, eta: 20, psh: 4 }, answer: 6.08, tolerance: 0.02, unit: 'kWh', explain: 'E = 5 × 1,9 × 0,20 × 4 × 0,8 = 6,08 kWh per hari.' },
      { stem: 'M', type: 'order', prompt: 'Sinar tegak lurus, η = 20%. Urutkan dari daya TERKECIL ke TERBESAR.', preset: { alpha: 75, beta: 15 }, items: ['2 panel, iradiasi 1000 W/m²', '4 panel, iradiasi 600 W/m²', '10 panel, iradiasi 300 W/m²', '8 panel, iradiasi 900 W/m²'], explain: 'P ∝ G × n: 2.000; 2.400; 3.000; 7.200 (dikali 1,9 × 0,2) → 760 W, 912 W, 1.140 W, 2.736 W.' },
      { stem: 'S', type: 'tf', prompt: 'Dengan cahaya yang sama, panel berefisiensi 25% menghasilkan daya lebih besar daripada panel berefisiensi 15%.', preset: { eta: 25 }, answer: true, explain: 'P sebanding dengan η. Efisiensi menunjukkan berapa bagian cahaya yang menjadi listrik.' },
      { stem: 'T', type: 'match', prompt: 'Pasangkan komponen PLTS atap dengan fungsinya.', pairs: [['Panel surya', 'Mengubah cahaya menjadi listrik DC'], ['Inverter', 'Mengubah DC menjadi AC 220 V'], ['Baterai', 'Menyimpan listrik untuk malam hari'], ['Meter ekspor-impor', 'Mencatat listrik yang dijual ke dan dibeli dari PLN']], explain: 'Keempatnya membentuk sistem PLTS atap yang tersambung ke jaringan PLN.' },
      { stem: 'E', type: 'multi', prompt: 'Pilih semua langkah perawatan yang menjaga produksi listrik PLTS tetap tinggi.', options: ['Membersihkan debu secara rutin', 'Memangkas dahan pohon yang menaungi panel', 'Memeriksa kabel dan sambungan agar tidak longgar', 'Mengecat permukaan panel'], answer: [0, 1, 2], explain: 'Debu dan bayangan mengurangi cahaya; sambungan longgar menambah rugi. Cat justru menutup sel surya.' },
    ],
  },
  'turbin-angin': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Turbin berjari-jari 20 m menerima angin 10 m/s dengan Cp = 0,4 dan ρ = 1,2 kg/m³. Berapa kW dayanya? (A = π · R², P = ½ · ρ · A · v³ · Cp)', preset: { R: 20, v: 10, cp: 0.4 }, answer: 301.6, tolerance: 0.02, unit: 'kW', explain: 'A = π × 20² = 1.256,6 m². P = ½ × 1,2 × 1.256,6 × 10³ × 0,4 ≈ 301.600 W ≈ 301,6 kW.' },
      { stem: 'M', type: 'num', integer: true, prompt: 'Jika kecepatan angin menjadi 3 kali lipat (turbin sama), daya menjadi berapa kali? (P ∝ v³)', preset: { v: 12 }, answer: 27, tolerance: 0, unit: 'kali', explain: '3³ = 27 kali. Inilah sebabnya lokasi berangin kencang sangat dicari.' },
      { stem: 'S', type: 'mcq', prompt: 'Angin terjadi karena…', options: ['Bumi berhenti berputar', 'Matahari memanaskan udara tidak merata, sehingga udara bergerak dari tekanan tinggi ke rendah', 'Gerakan ikan di laut', 'Pohon yang bergoyang'], answer: 1, explain: 'Udara panas naik dan udara dingin mengisi tempatnya. Jadi energi angin sebenarnya berasal dari matahari.' },
      { stem: 'T', type: 'tf', prompt: 'Sistem yaw memutar kepala turbin (nacelle) agar rotor selalu menghadap arah angin.', answer: true, explain: 'Sensor arah angin di atas nacelle memberi tahu motor yaw ke mana harus berputar.' },
      { stem: 'E', type: 'order', prompt: 'Cp sama. Urutkan desain turbin dari daya TERKECIL ke TERBESAR. Cek di simulasi.', preset: { cp: 0.45 }, items: ['Bilah 30 m, angin 8 m/s', 'Bilah 50 m, angin 6 m/s', 'Bilah 20 m, angin 12 m/s', 'Bilah 40 m, angin 10 m/s'], explain: 'P ∝ R² × v³: 900×512 = 460.800; 2.500×216 = 540.000; 400×1.728 = 691.200; 1.600×1.000 = 1.600.000.' },
      { stem: 'S', type: 'match', prompt: 'Pasangkan bagian turbin angin dengan fungsinya.', pairs: [['Bilah', 'Menangkap energi angin'], ['Gearbox', 'Menaikkan kecepatan putar untuk generator'], ['Generator', 'Mengubah putaran menjadi listrik'], ['Menara', 'Mengangkat rotor ke angin yang lebih kencang']], explain: 'Makin tinggi menara, makin kencang dan stabil anginnya.' },
    ],
  },
  'rem-regeneratif': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Mobil 2.000 kg melaju 54 km/jam (= 15 m/s). Berapa kJ energi kinetiknya? (Eₖ = ½ · m · v²)', preset: { m: 2000, v: 54 }, answer: 225, tolerance: 0.01, unit: 'kJ', explain: 'Eₖ = ½ × 2.000 × 15² = 225.000 J = 225 kJ.' },
      { stem: 'M', type: 'num', prompt: 'Dari energi 225 kJ itu, rem regeneratif mengembalikan 60%. Berapa Wh yang masuk ke baterai? (E_kembali = η · Eₖ, 1 Wh = 3600 J)', preset: { m: 2000, v: 54, eta: 60 }, answer: 37.5, tolerance: 0.02, unit: 'Wh', explain: 'E_kembali = 0,6 × 225.000 = 135.000 J ÷ 3600 = 37,5 Wh.' },
      { stem: 'M', type: 'num', prompt: 'Mobil melaju 108 km/jam (= 30 m/s) lalu mengerem dengan perlambatan 6 m/s². Berapa meter jarak pengeremannya? (s = v² / 2a)', preset: { v: 108, a: 6 }, answer: 75, tolerance: 0.02, unit: 'm', explain: 's = 30² / (2 × 6) = 900 / 12 = 75 m.' },
      { stem: 'S', type: 'tf', prompt: 'Jika kecepatan menjadi 2 kali lipat (perlambatan sama), jarak pengereman juga hanya menjadi 2 kali lipat.', preset: { v: 100 }, answer: false, explain: 's = v² / 2a, jadi kecepatan 2× membuat jarak 4×. Itulah alasan ngebut sangat berbahaya.' },
      { stem: 'T', type: 'match', prompt: 'Pasangkan tahap rem regeneratif dengan bentuk energinya.', pairs: [['Mobil melaju', 'Energi gerak (kinetik)'], ['Motor bekerja sebagai generator', 'Energi listrik'], ['Baterai terisi', 'Energi kimia'], ['Rem kampas bergesekan', 'Energi panas']], explain: 'Energi tidak hilang, hanya berubah bentuk. Rem regeneratif menyelamatkan sebagiannya ke baterai.' },
      { stem: 'E', type: 'mcq', prompt: 'Kendaraan mana yang paling diuntungkan oleh rem regeneratif?', options: ['Bus kota yang sering berhenti di halte', 'Mobil yang melaju konstan di jalan tol', 'Mobil yang diparkir seharian', 'Kapal laut'], answer: 0, explain: 'Setiap kali mengerem, energi bisa dipulihkan. Kendaraan yang sering berhenti-jalan mendapat paling banyak.' },
    ],
  },
  'gerak-parabola': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Bola dilempar 30 m/s pada sudut 30°. Berapa kecepatan tegak awalnya? (v_y = v · sin θ, sin 30° = 0,5)', preset: { v: 30, th: 30 }, answer: 15, tolerance: 0.02, unit: 'm/s', explain: 'v_y = 30 × 0,5 = 15 m/s. Lihat “Kecepatan tegak awal” di simulasi.' },
      { stem: 'M', type: 'num', prompt: 'Bola ditendang 14 m/s pada sudut 45° dari tanah (g = 9,8 m/s²). Berapa meter jarak jatuhnya? (R = v² · sin 2θ / g)', preset: { v: 14, th: 45, h0: 0, g: 9.8 }, answer: 20, tolerance: 0.02, unit: 'm', explain: 'R = 196 × 1 / 9,8 = 20 m.' },
      { stem: 'M', type: 'num', prompt: 'Bola dilempar 20 m/s pada sudut 30° (g = 9,8 m/s²). Berapa meter tinggi maksimumnya? (H = (v · sin θ)² / 2g)', preset: { v: 20, th: 30, h0: 0, g: 9.8 }, answer: 5.1, tolerance: 0.02, unit: 'm', explain: 'v · sin θ = 10 m/s. H = 10² / 19,6 ≈ 5,1 m.' },
      { stem: 'S', type: 'mcq', prompt: 'Mengapa lemparan yang sama jatuh jauh lebih jauh di Bulan daripada di Bumi?', preset: { g: 1.6 }, options: ['Karena di Bulan tidak ada tanah', 'Karena gravitasi Bulan jauh lebih kecil (±1,6 m/s²)', 'Karena bola menjadi lebih ringan massanya', 'Karena di Bulan selalu malam'], answer: 1, explain: 'R berbanding terbalik dengan g. Gravitasi Bulan ±1/6 Bumi, jadi jarak jatuhnya ±6 kali lebih jauh.' },
      { stem: 'E', type: 'order', prompt: 'Kecepatan 20 m/s dari tanah. Urutkan sudut dari tinggi puncak TERENDAH ke TERTINGGI.', preset: { v: 20, h0: 0, g: 9.8 }, items: ['Sudut 15°', 'Sudut 30°', 'Sudut 45°', 'Sudut 75°'], explain: 'H ∝ sin² θ: 0,07; 0,25; 0,50; 0,93. Makin tegak, makin tinggi.' },
      { stem: 'T', type: 'tf', prompt: 'Penyiram rumput (sprinkler) di lapangan bola diatur sudut nosel dan tekanan airnya untuk mengatur jangkauan semprotan, sesuai prinsip gerak parabola.', answer: true, explain: 'Sudut dan kecepatan air menentukan jarak jatuh, persis seperti rumus R = v² · sin 2θ / g.' },
    ],
  },

  // ===================== TEKNIK ROKET =====================
  'persamaan-roket': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Roket bermassa kering 20 t, propelan 150 t, dan muatan 10 t. Berapa ton massa awalnya? (m₀ = m_kering + m_propelan + m_muatan)', preset: { dry: 20, prop: 150, pay: 10 }, answer: 180, tolerance: 0.01, unit: 'ton', explain: 'm₀ = 20 + 150 + 10 = 180 ton.' },
      { stem: 'M', type: 'num', prompt: 'Untuk roket yang sama, berapa rasio massa m₀/m_f? (m_f = m_kering + m_muatan)', preset: { dry: 20, prop: 150, pay: 10 }, answer: 6, tolerance: 0.01, unit: '', explain: 'm_f = 20 + 10 = 30 t. m₀/m_f = 180 / 30 = 6.' },
      { stem: 'M', type: 'num', prompt: 'Mesin ber-Isp 320 s dan rasio massa 5 (ln 5 ≈ 1,609). Berapa Δv? (Δv = Isp · g₀ · ln(m₀/m_f), g₀ = 9,81)', preset: { isp: 320, dry: 20, pay: 5, prop: 100 }, answer: 5051, tolerance: 0.02, unit: 'm/s', explain: 'Δv = 320 × 9,81 × 1,609 ≈ 5.051 m/s.' },
      { stem: 'S', type: 'tf', prompt: 'Mesin dengan impuls spesifik (Isp) lebih tinggi lebih irit propelan.', preset: { isp: 450 }, answer: true, explain: 'Isp tinggi berarti setiap kilogram propelan menghasilkan perubahan kecepatan lebih besar.' },
      { stem: 'E', type: 'multi', prompt: 'Pilih semua cara yang MENAIKKAN Δv roket.', options: ['Memakai mesin ber-Isp lebih tinggi', 'Membuat tangki dan badan roket lebih ringan', 'Membawa muatan yang lebih ringan', 'Mengecat roket warna putih'], answer: [0, 1, 2], explain: 'Isp lebih tinggi atau m_f lebih kecil sama-sama menaikkan Δv. Warna cat tidak ada di rumus.' },
      { stem: 'T', type: 'match', prompt: 'Pasangkan jenis propelan dengan penggunaannya.', pairs: [['Kerosin + oksigen cair', 'Tahap pertama banyak roket (dorongan besar)'], ['Hidrogen + oksigen cair', 'Tahap atas (Isp sangat tinggi)'], ['Propelan padat', 'Booster samping yang tidak bisa dimatikan']], explain: 'Insinyur memilih propelan sesuai kebutuhan tiap tahap: dorongan besar di bawah, irit di atas.' },
    ],
  },
  'orbit-satelit': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Satelit berada 1.000 km di atas permukaan Bumi (R_Bumi = 6.371 km). Berapa km jaraknya dari pusat Bumi? (r = R_Bumi + h)', preset: { h: 1000 }, answer: 7371, tolerance: 0.001, unit: 'km', explain: 'r = 6.371 + 1.000 = 7.371 km.' },
      { stem: 'M', type: 'num', prompt: 'Berapa kecepatan orbit satelit pada r = 7.371 km? (v = √(GM / r), GM = 398.600 km³/s²)', preset: { h: 1000 }, answer: 7.35, tolerance: 0.01, unit: 'km/s', explain: 'v = √(398.600 / 7.371) = √54,08 ≈ 7,35 km/s.' },
      { stem: 'M', type: 'num', prompt: 'Satelit GPS berada pada ketinggian 20.200 km. Berapa milidetik jeda sinyal pulang-pergi minimumnya? (jeda = 2h / c, c = 299.792 km/s)', preset: { h: 20200 }, answer: 134.8, tolerance: 0.02, unit: 'ms', explain: 'Jeda = 40.400 / 299.792 ≈ 0,1348 s = 134,8 ms.' },
      { stem: 'S', type: 'tf', prompt: 'Satelit geostasioner (GEO) mengelilingi Bumi sekali dalam sekitar satu hari, sama dengan waktu Bumi berputar.', preset: { h: 35786 }, answer: true, explain: 'Karena periodenya sama dengan putaran Bumi, satelit GEO tampak diam dari permukaan.' },
      { stem: 'E', type: 'order', prompt: 'Urutkan satelit dari periode orbit TERCEPAT ke TERLAMBAT. Cek ketinggiannya di simulasi.', preset: { h: 400 }, items: ['ISS (400 km)', 'Starlink (550 km)', 'GPS (20.200 km)', 'SATRIA-1 (35.786 km)'], explain: 'Makin tinggi orbit, makin panjang periodenya: ±92 menit, ±95 menit, ±12 jam, ±24 jam.' },
      { stem: 'T', type: 'mcq', prompt: 'Satelit milik Indonesia yang diluncurkan untuk menyediakan internet bagi sekolah dan puskesmas di daerah terpencil adalah…', preset: { h: 35786 }, options: ['SATRIA-1', 'Sputnik', 'Hubble', 'ISS'], answer: 0, explain: 'SATRIA-1 adalah satelit GEO untuk akses internet publik di wilayah yang sulit dijangkau kabel.' },
    ],
  },
  'gaya-dorong': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Roket bermassa 100 ton. Berapa kN beratnya? (W = m · g, g = 9,81 m/s²)', preset: { m: 100 }, answer: 981, tolerance: 0.01, unit: 'kN', explain: 'W = 100.000 × 9,81 = 981.000 N = 981 kN.' },
      { stem: 'M', type: 'num', prompt: 'Roket 100 ton dengan gaya dorong 1.500 kN. Berapa TWR-nya? (TWR = F / (m · g))', preset: { F: 1500, m: 100 }, answer: 1.53, tolerance: 0.02, unit: '', explain: 'TWR = 1.500 / 981 ≈ 1,53. Lebih dari 1, jadi roket terangkat.' },
      { stem: 'M', type: 'num', prompt: 'Roket 100 ton dengan gaya dorong 2.000 kN. Berapa percepatan bersihnya? (a = F/m − g)', preset: { F: 2000, m: 100 }, answer: 10.19, tolerance: 0.02, unit: 'm/s²', explain: 'a = 2.000.000 / 100.000 − 9,81 = 20 − 9,81 = 10,19 m/s².' },
      { stem: 'S', type: 'mcq', prompt: 'Hukum Newton mana yang menjelaskan roket terdorong ke atas karena menyemburkan gas ke bawah?', options: ['Hukum I (kelembaman)', 'Hukum II (F = m · a)', 'Hukum III (aksi-reaksi)', 'Hukum gravitasi'], answer: 2, explain: 'Aksi: gas didorong ke bawah. Reaksi: roket didorong ke atas dengan gaya yang sama besar.' },
      { stem: 'E', type: 'tf', prompt: 'Saat propelan terbakar, massa roket berkurang sehingga percepatannya bertambah walaupun gaya dorongnya tetap.', preset: { F: 7600, m: 349 }, answer: true, explain: 'a = F/m − g. Jika m mengecil dan F tetap, a membesar. Bandingkan m = 549 t dan m = 349 t di simulasi.' },
      { stem: 'T', type: 'match', prompt: 'Pasangkan bagian mesin roket dengan fungsinya.', pairs: [['Ruang bakar', 'Tempat propelan bereaksi'], ['Nosel', 'Mempercepat gas buang keluar'], ['Gimbal', 'Memiringkan mesin untuk mengatur arah'], ['Turbopompa', 'Memompa propelan ke ruang bakar']], explain: 'Bentuk nosel yang mengerucut lalu melebar membuat gas buang melaju sangat cepat.' },
    ],
  },
  'kecepatan-lepas': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Berapa kecepatan orbit di permukaan Bulan? (v_orbit = √(GM / r), GM = 4.902,8 km³/s², r = 1.737,4 km)', preset: { body: 0, h: 0 }, answer: 1.68, tolerance: 0.02, unit: 'km/s', explain: 'v = √(4.902,8 / 1.737,4) = √2,822 ≈ 1,68 km/s.' },
      { stem: 'M', type: 'num', prompt: 'Berapa kecepatan lepas dari permukaan Mars? (v_lepas = √(2GM / r), GM = 42.828 km³/s², r = 3.389,5 km)', preset: { body: 1, h: 0 }, answer: 5.03, tolerance: 0.02, unit: 'km/s', explain: 'v = √(85.656 / 3.389,5) = √25,27 ≈ 5,03 km/s.' },
      { stem: 'M', type: 'num', prompt: 'Berapa gravitasi permukaan Bulan dalam m/s²? (g = GM / R², GM = 4.902,8 km³/s², R = 1.737,4 km; hasil km/s² dikali 1000)', preset: { body: 0 }, answer: 1.62, tolerance: 0.02, unit: 'm/s²', explain: 'g = 4.902,8 / 1.737,4² ≈ 0,00162 km/s² = 1,62 m/s², sekitar 1/6 gravitasi Bumi.' },
      { stem: 'S', type: 'tf', prompt: 'Pada ketinggian yang sama, kecepatan lepas selalu √2 (±1,41) kali kecepatan orbit.', preset: { body: 2 }, answer: true, explain: 'v_lepas = √(2GM/r) = √2 · √(GM/r) = √2 · v_orbit. Bandingkan kedua angka di simulasi.' },
      { stem: 'E', type: 'mcq', prompt: 'Para insinyur ingin membuat propelan di Bulan untuk misi ke Mars. Mengapa meluncurkan dari Bulan lebih hemat?', preset: { body: 0 }, options: ['Karena di Bulan tidak ada matahari', 'Karena kecepatan lepas Bulan hanya ±2,4 km/s, jauh lebih kecil dari Bumi (±11,2 km/s)', 'Karena Bulan lebih dekat ke Mars daripada ke Bumi', 'Karena roket di Bulan tidak butuh mesin'], answer: 1, explain: 'Kecepatan lepas yang kecil berarti butuh Δv dan propelan jauh lebih sedikit untuk meninggalkan Bulan.' },
      { stem: 'T', type: 'mcq', prompt: 'Teknik “gravity assist” (ketapel gravitasi) dipakai wahana antariksa untuk…', options: ['Mengerem di atmosfer', 'Menambah kecepatan dengan melintas dekat planet tanpa membakar banyak propelan', 'Membuat gravitasi buatan', 'Mengisi ulang baterai'], answer: 1, explain: 'Wahana Voyager memakai gravitasi Jupiter dan Saturnus untuk melesat ke luar tata surya.' },
    ],
  },

  // ===================== TEKNIK LISTRIK: rumus persis seperti di bagian "Rumus" =====================
  'rangkaian-lampu': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Lampu berlabel 12 V 4 W. Pakai rumus R_lampu = V_r² / P_r. Berapa ohm hambatannya?', preset: { V: 12, Pr: 4 }, answer: 36, tolerance: 0.01, unit: 'Ω', explain: 'R_lampu = V_r² / P_r = 12² / 4 = 144 / 4 = 36 Ω.' },
      { stem: 'M', type: 'num', prompt: 'Dua lampu 12 V 6 W dirangkai SERI pada baterai 12 V. Pakai R_lampu = V_r² / P_r, lalu R_total = n · R, lalu I = V / R. Berapa ampere arusnya?', preset: { mode: 0, n: 2, V: 12, Pr: 6 }, answer: 0.25, tolerance: 0.02, unit: 'A', explain: 'R_lampu = 12² / 6 = 24 Ω. R_total = 2 × 24 = 48 Ω. I = V / R = 12 / 48 = 0,25 A.' },
      { stem: 'M', type: 'num', prompt: 'Empat lampu 12 V 6 W dirangkai PARALEL pada baterai 12 V. Pakai R_lampu = V_r² / P_r, lalu R_total = R / n, lalu I = V / R. Berapa ampere arus total?', preset: { mode: 1, n: 4, V: 12, Pr: 6 }, answer: 2, tolerance: 0.02, unit: 'A', explain: 'R_lampu = 24 Ω. R_total = 24 / 4 = 6 Ω. I = V / R = 12 / 6 = 2 A.' },
      { stem: 'E', type: 'num', prompt: 'Lampu 20 W menyala 10 jam. Pakai E = P · t, lalu Biaya = E_kWh × tarif dengan tarif Rp 1.500/kWh. Berapa rupiah biayanya?', answer: 300, tolerance: 0.01, unit: 'Rp', explain: 'E = P · t = 20 × 10 = 200 Wh = 0,2 kWh. Biaya = 0,2 × 1.500 = Rp 300.' },
      { stem: 'S', type: 'mcq', prompt: 'Menurut rumus rangkaian paralel (V_lampu = V), berapa tegangan setiap lampu jika sumbernya 12 V?', preset: { mode: 1, n: 3, V: 12 }, options: ['12 V, sama dengan sumber', '4 V, dibagi rata', '36 V, dijumlahkan', '0 V'], answer: 0, explain: 'Pada paralel, setiap lampu tersambung langsung ke sumber, jadi V_lampu = V = 12 V. Pada seri, V_lampu = V / n.' },
      { stem: 'T', type: 'mcq', prompt: 'Alat apa yang dipakai teknisi untuk mengukur tegangan, arus, dan hambatan sekaligus?', options: ['Multimeter', 'Termometer', 'Obeng biasa', 'Kompas'], answer: 0, explain: 'Multimeter bisa diatur ke mode V (volt), A (ampere), atau Ω (ohm).' },
    ],
  },
  'transmisi-tegangan-tinggi': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Daya 200 MW dikirim pada tegangan 500 kV. Pakai rumus I = P / V. Berapa ampere arusnya?', preset: { P: 200, kV: 500 }, answer: 400, tolerance: 0.01, unit: 'A', explain: 'I = P / V = 200.000.000 W / 500.000 V = 400 A.' },
      { stem: 'M', type: 'num', prompt: 'Arus 400 A mengalir di kawat berhambatan 5 Ω. Pakai rumus P_rugi = I² · R. Berapa MW daya yang hilang?', answer: 0.8, tolerance: 0.02, unit: 'MW', explain: 'P_rugi = I² · R = 400² × 5 = 800.000 W = 0,8 MW.' },
      { stem: 'M', type: 'num', prompt: 'Kawat aluminium (ρ = 2,82 × 10⁻⁸ Ω·m) panjang 100 km, penampang 500 mm². Pakai rumus R = ρ · L / A. Berapa ohm hambatannya?', preset: { L: 100, A: 500 }, answer: 5.64, tolerance: 0.02, unit: 'Ω', explain: 'L = 100.000 m, A = 500 × 10⁻⁶ = 5 × 10⁻⁴ m². R = 2,82 × 10⁻⁸ × 100.000 / 5 × 10⁻⁴ = 5,64 Ω.' },
      { stem: 'E', type: 'num', prompt: 'Saluran mengirim 100 MW dan kehilangan 2 MW. Pakai rumus η = (P − P_rugi) / P. Berapa persen efisiensinya?', answer: 98, tolerance: 0.01, unit: '%', explain: 'η = (100 − 2) / 100 = 0,98 = 98%.' },
      { stem: 'T', type: 'num', prompt: 'Trafo distribusi menurunkan 20.000 V menjadi 400 V. Kumparan primernya 2.000 lilitan. Pakai rumus Vs / Vp = Ns / Np. Berapa lilitan kumparan sekundernya?', answer: 40, tolerance: 0.01, unit: 'lilitan', explain: 'Ns = Np × Vs / Vp = 2.000 × 400 / 20.000 = 40 lilitan.' },
      { stem: 'S', type: 'mcq', prompt: 'Berdasarkan rumus I = P / V dan P_rugi = I² · R, mengapa listrik dikirim jarak jauh dengan tegangan sangat tinggi?', preset: { kV: 500 }, options: ['Agar listrik lebih cepat sampai', 'Tegangan tinggi membuat arus kecil, sehingga rugi I² · R menjadi kecil', 'Agar kawat tidak perlu tiang', 'Agar tagihan pelanggan naik'], answer: 1, explain: 'Daya sama, tegangan naik → arus turun. Karena rugi sebanding dengan I², rugi turun sangat banyak.' },
    ],
  },
  'motor-iot': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Catu daya 24 V diberi PWM dengan duty cycle 75%. Pakai rumus V_rata = D · V. Berapa volt tegangan rata-ratanya?', preset: { V: 24, D: 75 }, answer: 18, tolerance: 0.01, unit: 'V', explain: 'V_rata = D · V = 0,75 × 24 = 18 V.' },
      { stem: 'M', type: 'num', prompt: 'Motor berputar 1000 rpm pada 12 V. Tegangan rata-ratanya kini 9 V. Pakai rumus n = n_rating · V_rata / V_rating. Berapa rpm kecepatannya?', preset: { V: 12, D: 75 }, answer: 750, tolerance: 0.01, unit: 'rpm', explain: 'n = 1000 × 9 / 12 = 750 rpm.' },
      { stem: 'M', type: 'num', prompt: 'Motor berputar 600 rpm. Pakai rumus ω = 2π · n / 60. Berapa rad/s kecepatan sudutnya?', answer: 62.83, tolerance: 0.01, unit: 'rad/s', explain: 'ω = 2 × 3,1416 × 600 / 60 = 62,83 rad/s.' },
      { stem: 'E', type: 'num', prompt: 'Motor 12 V menarik arus 2 A dan menghasilkan daya mekanik P_out = τ · ω = 20,94 W (τ = 0,2 N·m pada 1000 rpm). Pakai P_in = V · I dan η = P_out / P_in. Berapa persen efisiensinya?', preset: { V: 12, D: 100, I: 2, tau: 0.2 }, answer: 87.3, tolerance: 0.01, unit: '%', explain: 'P_in = V · I = 12 × 2 = 24 W. η = P_out / P_in = 20,94 / 24 ≈ 0,873 = 87,3%. Sama dengan angka “Efisiensi” di simulasi.' },
      { stem: 'T', type: 'num', prompt: 'Aki cadangan berkapasitas 12 Ah dipakai motor yang menarik arus 3 A. Pakai rumus t = C / I. Berapa jam aki bertahan?', preset: { I: 3 }, answer: 4, tolerance: 0.01, unit: 'jam', explain: 't = C / I = 12 / 3 = 4 jam.' },
      { stem: 'S', type: 'mcq', prompt: 'Motor listrik mengubah energi listrik menjadi energi…', options: ['Gerak (mekanik)', 'Cahaya', 'Kimia', 'Bunyi saja'], answer: 0, explain: 'Daya masuk P_in = V · I adalah listrik; daya keluar P_out = τ · ω adalah gerak putar.' },
    ],
  },

  // ===================== SEJARAH: semua jawaban ada di bacaan =====================
  'sejarah-awal-manusia': {
    questions: [
      { type: 'mcq', prompt: 'Menurut bacaan, untuk apa nenek moyang kita memakai api?', options: ['Untuk memasak dan menghangatkan diri', 'Untuk menulis', 'Untuk berlayar', 'Untuk melebur logam'], answer: 0, explain: 'Bacaan menyebut api dipakai untuk memasak serta menghangatkan diri.' },
      { type: 'tf', prompt: 'Homo floresiensis ditemukan pada 2003 oleh tim peneliti Indonesia–Australia.', answer: true, explain: 'Kerangkanya ditemukan di gua Liang Bua, Flores.' },
      { type: 'mcq', prompt: 'Mengapa Nusantara disebut “jembatan” perjalanan manusia?', options: ['Karena ada jembatan batu purba', 'Karena jalan menuju Australia melewati kepulauan yang kini menjadi Indonesia', 'Karena manusia pertama lahir di Jawa', 'Karena Nusantara dekat dengan Eropa'], answer: 1, explain: 'Manusia yang menyebar dari Afrika ke Australia melewati kepulauan Nusantara.' },
      { type: 'match', prompt: 'Pasangkan tempat dengan temuannya.', pairs: [['Jebel Irhoud, Maroko', 'Fosil Homo sapiens tertua'], ['Trinil, Jawa', 'Fosil “Manusia Jawa”'], ['Liang Bua, Flores', 'Kerangka Homo floresiensis'], ['Leang Tedongnge, Sulawesi', 'Lukisan babi kutil']], explain: 'Ketiga situs di Indonesia menunjukkan pentingnya Nusantara dalam sejarah manusia purba.' },
      { type: 'multi', prompt: 'Menurut bacaan, pekerjaan apa saja yang muncul setelah ada kelebihan makanan?', options: ['Pembuat tembikar', 'Pedagang', 'Pendeta', 'Pilot pesawat'], answer: [0, 1, 2], explain: 'Bacaan menyebut pembuat tembikar, pedagang, pendeta, dan pemimpin.' },
      { type: 'mcq', prompt: 'Desa-desa awal yang disebut di bacaan adalah…', options: ['Yerikho dan Çatalhöyük', 'Roma dan Athena', 'Ur dan Uruk', 'Harappa dan Mohenjo-daro'], answer: 0, explain: 'Yerikho dan Çatalhöyük muncul ketika manusia mulai menetap untuk bertani.' },
    ],
  },
  'sejarah-peradaban-sungai': {
    questions: [
      { type: 'mcq', prompt: 'Awalnya, bangsa Sumeria memakai tulisan paku untuk mencatat…', options: ['Gandum dan ternak', 'Lagu kerajaan', 'Peta bintang', 'Resep obat'], answer: 0, explain: 'Baru kemudian tulisan dipakai untuk surat, hukum, dan cerita seperti Epos Gilgamesh.' },
      { type: 'tf', prompt: 'Hieroglif berhasil dipecahkan oleh Jean-François Champollion pada 1822.', answer: true, explain: 'Ia membandingkan teks hieroglif dan Yunani pada Batu Rosetta.' },
      { type: 'match', prompt: 'Pasangkan peradaban atau bangunan dengan lokasinya.', pairs: [['Bangsa Sumeria', 'Wilayah yang kini Irak'], ['Harappa dan Mohenjo-daro', 'Pakistan dan India barat laut'], ['Dinasti Shang', 'Sepanjang Sungai Kuning'], ['Piramida Agung Khufu', 'Giza, Mesir']], explain: 'Semuanya tumbuh di dekat sungai besar.' },
      { type: 'mcq', prompt: 'Bagaimana para peramal Dinasti Shang membaca jawaban leluhur?', options: ['Melihat bintang', 'Memanaskan tulang atau cangkang kura-kura lalu membaca retakannya', 'Melempar dadu', 'Membaca daun teh'], answer: 1, explain: 'Tulisan pada tulang ramalan itu menjadi cikal bakal aksara Tionghoa.' },
      { type: 'multi', prompt: 'Pilih semua hal yang sudah dikenal bangsa Sumeria menurut bacaan.', options: ['Roda', 'Bilangan berbasis 60', 'Tulisan paku', 'Kertas papirus'], answer: [0, 1, 2], explain: 'Papirus dipakai orang Mesir, bukan Sumeria.' },
      { type: 'order', prompt: 'Urutkan peristiwa berikut dari yang PALING AWAL.', items: ['Bangsa Sumeria menciptakan tulisan paku', 'Batu Rosetta ditemukan', 'Champollion memecahkan hieroglif'], explain: 'Sekitar 3200 SM → 1799 → 1822.' },
    ],
  },
  'sejarah-zaman-klasik': {
    questions: [
      { type: 'mcq', prompt: 'Apa arti “polis” dalam sejarah Yunani kuno?', options: ['Polisi', 'Negara-kota', 'Kuil', 'Pasar'], answer: 1, explain: 'Yunani kuno terdiri dari banyak polis seperti Athena dan Sparta.' },
      { type: 'tf', prompt: 'Pesta olahraga Olimpiade diadakan untuk menghormati Dewa Zeus.', answer: true, explain: 'Bacaan menyebut Olimpiade diadakan untuk menghormati Zeus.' },
      { type: 'match', prompt: 'Pasangkan hal berikut dengan asal atau pembuatnya.', pairs: [['Demokrasi', 'Athena'], ['Angka nol', 'Matematikawan India masa Gupta'], ['Jalur Sutra', 'Dinasti Han'], ['Tentara Terakota', 'Makam Qin Shi Huang']], explain: 'Zaman Klasik melahirkan gagasan dan karya yang masih dikenal sampai sekarang.' },
      { type: 'mcq', prompt: 'Apa saja yang diseragamkan oleh Qin Shi Huang?', options: ['Tulisan, ukuran, dan mata uang', 'Agama dan bahasa Yunani', 'Pakaian dan makanan', 'Nama-nama sungai'], answer: 0, explain: 'Penyeragaman ini membantu menyatukan Tiongkok.' },
      { type: 'multi', prompt: 'Pilih semua yang berpindah antarbenua melalui Jalur Sutra menurut bacaan.', options: ['Sutra', 'Rempah', 'Agama dan gagasan', 'Mesin uap'], answer: [0, 1, 2], explain: 'Mesin uap baru muncul ribuan tahun kemudian, pada Revolusi Industri.' },
      { type: 'mcq', prompt: 'Bukti bahwa Nusantara sudah ikut berdagang jarak jauh pada Zaman Klasik adalah…', options: ['Kapal VOC', 'Nekara perunggu kebudayaan Dong Son', 'Candi Borobudur', 'Uang kertas'], answer: 1, explain: 'Nekara Dong Son dari Vietnam utara ditemukan di banyak pulau Indonesia.' },
    ],
  },
  'sejarah-abad-pertengahan': {
    questions: [
      { type: 'mcq', prompt: 'Dalam sistem feodal, petani menggarap tanah sebagai imbalan atas…', options: ['Gaji emas', 'Perlindungan', 'Pendidikan gratis', 'Rumah di kota'], answer: 1, explain: 'Raja memberi tanah kepada bangsawan, dan petani menggarapnya sebagai imbalan perlindungan.' },
      { type: 'tf', prompt: 'Wabah Hitam adalah penyakit pes yang dibawa kutu tikus melalui jalur dagang.', answer: true, explain: 'Wabah ini melanda Eropa pada 1347–1351.' },
      { type: 'mcq', prompt: 'Perang Salib (1096–1291) terjadi untuk memperebutkan…', options: ['Konstantinopel', 'Yerusalem', 'Baghdad', 'Venesia'], answer: 1, explain: 'Bacaan menyebut Perang Salib memperebutkan Yerusalem.' },
      { type: 'match', prompt: 'Pasangkan tokoh dengan perannya.', pairs: [['Jenghis Khan', 'Menyatukan suku-suku Mongol'], ['Marco Polo', 'Pedagang Venesia yang berkelana ke Tiongkok'], ['I-Tsing', 'Biksu Tiongkok yang belajar di Sriwijaya'], ['Raden Wijaya', 'Pendiri Majapahit']], explain: 'Semua tokoh ini hidup pada Abad Pertengahan.' },
      { type: 'multi', prompt: 'Pilih semua kerajaan atau peninggalan di Nusantara yang disebut bacaan.', options: ['Sriwijaya', 'Candi Borobudur', 'Candi Prambanan', 'Bayt al-Hikmah'], answer: [0, 1, 2], explain: 'Bayt al-Hikmah berada di Baghdad.' },
      { type: 'mcq', prompt: 'Candi Prambanan bercorak agama…', options: ['Buddha', 'Hindu', 'Islam', 'Kristen'], answer: 1, explain: 'Borobudur bercorak Buddha, sedangkan Prambanan bercorak Hindu.' },
    ],
  },
  'sejarah-renaisans-penjelajahan': {
    questions: [
      { type: 'mcq', prompt: 'Renaisans mulai berkembang di kota-kota Italia seperti…', options: ['Firenze', 'Paris', 'London', 'Lisbon'], answer: 0, explain: 'Bacaan menyebut Firenze sebagai contoh kota tempat Renaisans tumbuh.' },
      { type: 'tf', prompt: 'Mesin cetak Gutenberg membuat buku bisa dicetak ratusan eksemplar, bukan lagi disalin tangan berbulan-bulan.', answer: true, explain: 'Karena itu gagasan baru menyebar jauh lebih cepat.' },
      { type: 'mcq', prompt: 'Pada masa itu, cengkih hanya tumbuh di…', options: ['Pulau-pulau kecil Maluku Utara', 'Pulau Jawa', 'India', 'Kepulauan Karibia'], answer: 0, explain: 'Pala hanya tumbuh di Kepulauan Banda, cengkih di Maluku Utara.' },
      { type: 'multi', prompt: 'Menurut bacaan, rempah dipakai untuk apa saja?', options: ['Mengawetkan dan membumbui makanan', 'Obat', 'Lambang kekayaan', 'Bahan bakar kapal'], answer: [0, 1, 2], explain: 'Karena kegunaan dan kelangkaannya, harga rempah di Eropa sangat mahal.' },
      { type: 'match', prompt: 'Pasangkan barang dengan arah perpindahannya.', pairs: [['Jagung, kentang, tomat, cabai', 'Dari Amerika ke seluruh dunia'], ['Penyakit cacar', 'Dibawa orang Eropa ke Amerika'], ['Cengkih dan pala', 'Dari Maluku ke Eropa']], explain: 'Pelayaran antarbenua memindahkan tanaman, hewan, dan penyakit.' },
      { type: 'mcq', prompt: 'Kota yang dijadikan pusat VOC di Nusantara adalah…', options: ['Malaka', 'Batavia (Jakarta)', 'Ambon', 'Surabaya'], answer: 1, explain: 'VOC menjadikan Batavia sebagai pusatnya.' },
    ],
  },
  'sejarah-zaman-revolusi': {
    questions: [
      { type: 'mcq', prompt: 'Siapa yang menyempurnakan mesin uap sehingga jauh lebih hemat batu bara?', options: ['James Watt', 'Isaac Newton', 'Napoleon', 'Multatuli'], answer: 0, explain: 'Mesin uap James Watt kemudian menggerakkan pabrik, kapal, dan kereta api.' },
      { type: 'tf', prompt: 'Kereta api umum pertama mulai beroperasi di Inggris pada 1825.', answer: true, explain: 'Bacaan menyebut tahun 1825.' },
      { type: 'mcq', prompt: 'Mengapa tiga belas koloni Inggris di Amerika Utara memberontak?', options: ['Mereka ingin menjadi bagian Prancis', 'Mereka menolak membayar pajak tanpa diberi wakil di parlemen', 'Mereka kekurangan makanan', 'Mereka ingin menjajah Inggris'], answer: 1, explain: 'Penolakan ini berujung pada Deklarasi Kemerdekaan 4 Juli 1776.' },
      { type: 'match', prompt: 'Pasangkan tokoh dengan perannya.', pairs: [['Napoleon Bonaparte', 'Menaklukkan sebagian besar Eropa, termasuk Belanda'], ['Van den Bosch', 'Memberlakukan Tanam Paksa'], ['Multatuli', 'Menulis novel Max Havelaar'], ['Pangeran Diponegoro', 'Memimpin Perang Jawa']], explain: 'Peristiwa di Eropa ikut memengaruhi nasib Nusantara.' },
      { type: 'multi', prompt: 'Tanaman apa saja yang wajib ditanam petani pada masa Tanam Paksa menurut bacaan?', options: ['Kopi', 'Tebu', 'Nila', 'Gandum'], answer: [0, 1, 2], explain: 'Tanaman ekspor itu memperkaya Belanda, sedangkan banyak petani Jawa jatuh miskin.' },
      { type: 'mcq', prompt: 'Apa manfaat Terusan Suez yang dibuka pada 1869?', options: ['Mengairi gurun Mesir', 'Memperpendek pelayaran Eropa–Asia', 'Menghubungkan Amerika dan Eropa', 'Menjadi pelabuhan VOC'], answer: 1, explain: 'Kapal tidak perlu lagi mengitari Afrika.' },
    ],
  },
  'sejarah-perang-dunia': {
    questions: [
      { type: 'multi', prompt: 'Senjata apa saja yang membuat Perang Dunia I jauh lebih mematikan menurut bacaan?', options: ['Senapan mesin', 'Gas beracun', 'Tank dan pesawat', 'Bom atom'], answer: [0, 1, 2], explain: 'Bom atom baru dipakai pada akhir Perang Dunia II (1945).' },
      { type: 'tf', prompt: 'Jepang menyerah pada 15 Agustus 1945, setelah bom atom dijatuhkan di Hiroshima dan Nagasaki.', answer: true, explain: 'Penyerahan Jepang menciptakan kekosongan kekuasaan di Indonesia.' },
      { type: 'mcq', prompt: 'Di mana Proklamasi Kemerdekaan Indonesia dibacakan?', options: ['Lapangan Ikada', 'Jalan Pegangsaan Timur 56, Jakarta', 'Gedung Merdeka, Bandung', 'Rengasdengklok'], answer: 1, explain: 'Soekarno dan Hatta membacakannya di Jalan Pegangsaan Timur 56.' },
      { type: 'multi', prompt: 'Apa saja yang terjadi akibat Depresi Besar (1929) menurut bacaan?', options: ['Pabrik tutup', 'Jutaan orang menganggur', 'Pemimpin otoriter naik ke kekuasaan', 'PBB didirikan'], answer: [0, 1, 2], explain: 'PBB baru didirikan pada Oktober 1945, setelah Perang Dunia II.' },
      { type: 'match', prompt: 'Pasangkan tahun dengan peristiwanya.', pairs: [['1942', 'Belanda menyerah kepada Jepang'], ['1945', 'PBB didirikan'], ['1947', 'India merdeka'], ['1955', 'Konferensi Asia-Afrika di Bandung']], explain: 'Setelah perang, gelombang dekolonisasi melanda Asia dan Afrika.' },
      { type: 'mcq', prompt: 'Semangat Konferensi Asia-Afrika kemudian melahirkan…', options: ['NATO', 'Gerakan Non-Blok', 'VOC', 'Uni Soviet'], answer: 1, explain: 'Negara-negara baru merdeka menolak dipaksa memihak dua kekuatan besar dunia.' },
    ],
  },
  'sejarah-dunia-modern': {
    questions: [
      { type: 'mcq', prompt: 'Dalam Perang Dingin, Amerika Serikat dan Uni Soviet berbeda paham. Masing-masing berpaham…', options: ['Kapitalis dan komunis', 'Feodal dan demokrasi', 'Kerajaan dan republik', 'Buddha dan Hindu'], answer: 0, explain: 'Amerika Serikat kapitalis, Uni Soviet komunis.' },
      { type: 'tf', prompt: 'Yuri Gagarin adalah manusia pertama yang mengorbit Bumi.', answer: true, explain: 'Ia terbang pada 1961 untuk Uni Soviet.' },
      { type: 'mcq', prompt: 'Kapan Tembok Berlin dibangun?', options: ['1945', '1961', '1989', '1991'], answer: 1, explain: 'Dibangun pada 1961 dan diruntuhkan warga pada 9 November 1989.' },
      { type: 'match', prompt: 'Pasangkan masa pemerintahan Indonesia dengan cirinya.', pairs: [['Orde Lama', 'Dipimpin Soekarno'], ['Orde Baru', 'Dipimpin Soeharto, kebebasan politik dibatasi'], ['Reformasi', 'Kebebasan pers dan pemilu lebih demokratis']], explain: 'Reformasi dimulai setelah Soeharto mengundurkan diri pada Mei 1998.' },
      { type: 'multi', prompt: 'Di negara mana saja terjadi perang “di negara ketiga” selama Perang Dingin menurut bacaan?', options: ['Korea', 'Vietnam', 'Australia', 'Kanada'], answer: [0, 1], explain: 'Bacaan menyebut Korea dan Vietnam.' },
      { type: 'mcq', prompt: 'Sejak tahun berapa presiden Indonesia dipilih langsung oleh rakyat?', options: ['1945', '1998', '2004', '2020'], answer: 2, explain: 'Pemilihan presiden secara langsung dimulai pada 2004.' },
    ],
  },
};
