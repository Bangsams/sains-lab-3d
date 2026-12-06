// Set soal (maksimal 6 per topik) yang menggantikan seluruh soal lama topik tersebut.
// Setiap kali set diganti, kunci progres naik (PUTARAN di index.js) dan isinya harus pengetahuan BARU,
// bukan soal lama yang diulang. Topik bacaan Sejarah juga mendapat bagian bacaan baru (`extra`).
// Aturan: soal hitungan hanya memakai rumus di `equations` topiknya. Tipe soal:
// mcq, num, tf, multi, order, match, fill (isian kata), group (kelompokkan), cloze (lengkapi kalimat [[benar|pengecoh]]),
// sim (tantangan simulasi: geser slider sampai keluaran mencapai target).

export const BARU = {
  // ===================== BIOLOGI (dasar sekali) =====================
  // ===================== TEKNIK ROKET =====================
  // ===================== TEKNIK LISTRIK (rumus persis seperti di bagian "Rumus") =====================
  'rangkaian-lampu': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Lampu berlabel 12 V 12 W. Pakai rumus R_lampu = V_r² / P_r. Berapa ohm hambatannya?', preset: { V: 12, Pr: 12 }, answer: 12, tolerance: 0.01, unit: 'Ω', explain: 'R_lampu = 12² / 12 = 144 / 12 = 12 Ω.' },
      { stem: 'M', type: 'num', prompt: 'Tiga lampu 12 V 12 W dirangkai SERI pada 12 V. Pakai R_lampu = V_r² / P_r, R_total = n · R, lalu I = V / R. Berapa ampere arusnya?', preset: { mode: 0, n: 3, V: 12, Pr: 12 }, answer: 0.33, tolerance: 0.02, unit: 'A', explain: 'R_lampu = 12 Ω. R_total = 3 × 12 = 36 Ω. I = V / R = 12 / 36 ≈ 0,33 A.' },
      { stem: 'M', type: 'sim', prompt: 'Tantangan: atur jenis rangkaian, jumlah lampu, tegangan, dan daya lampu agar arus total dari sumber 1,4–1,6 A.', target: { label: 'Arus total dari sumber', min: 1.4, max: 1.6 }, solution: { mode: 1, n: 3, V: 12, Pr: 6 }, explain: 'Contoh: 3 lampu 6 W paralel pada 12 V → R_lampu = 24 Ω, R_total = R / n = 8 Ω, I = V / R = 1,5 A.' },
      { stem: 'E', type: 'cloze', prompt: 'Lengkapi kalimat tentang lampu yang putus.', text: 'Pada rangkaian [[seri|paralel]], jika satu lampu putus maka semua lampu padam. Pada rangkaian [[paralel|seri]], lampu yang lain tetap menyala.', explain: 'Rangkaian seri hanya punya satu jalur arus; paralel punya jalur sendiri untuk setiap lampu.' },
      { stem: 'S', type: 'fill', prompt: 'Satuan hambatan listrik (R) adalah …', answer: ['ohm', 'Ω'], explain: 'Diberi nama dari Georg Simon Ohm, penemu hubungan V = I · R.' },
      { stem: 'T', type: 'group', prompt: 'Di instalasi rumah, kelompokkan cara pemasangan komponen berikut.', groups: ['Dipasang paralel dengan beban lain', 'Dipasang seri dengan bebannya'], items: [['Lampu kamar', 0], ['Kulkas', 0], ['Televisi', 0], ['Saklar lampu', 1], ['MCB', 1], ['Sekring', 1]], explain: 'Beban dipasang paralel agar mendapat 220 V penuh. Saklar dan pengaman dipasang seri agar bisa memutus arus ke bebannya.' },
    ],
  },
  'transmisi-tegangan-tinggi': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Daya 300 MW dikirim pada 150 kV. Pakai rumus I = P / V. Berapa ampere arusnya?', preset: { P: 300, kV: 150 }, answer: 2000, tolerance: 0.01, unit: 'A', explain: 'I = P / V = 300.000.000 / 150.000 = 2.000 A.' },
      { stem: 'M', type: 'sim', prompt: 'Tantangan: daya 100 MW, kawat 100 km, penampang 400 mm². Pilih tegangan transmisi agar efisiensinya minimal 99%.', target: { label: 'Efisiensi transmisi', min: 99, max: 100 }, need: { P: 100, L: 100, A: 400 }, solution: { P: 100, L: 100, A: 400, kV: 500 }, explain: 'Pada 500 kV, I = P / V = 200 A dan P_rugi = I² · R ≈ 0,28 MW, sehingga η ≈ 99,7%. Pada 150 kV, η hanya ±96,9%.' },
      { stem: 'M', type: 'num', prompt: 'Arus 1.000 A mengalir di kawat berhambatan 3 Ω. Pakai rumus P_rugi = I² · R. Berapa MW rugi dayanya?', answer: 3, tolerance: 0.01, unit: 'MW', explain: 'P_rugi = 1.000² × 3 = 3.000.000 W = 3 MW.' },
      { stem: 'E', type: 'fill', prompt: 'Jaringan 500 kV di Jawa–Bali disebut SUTET, singkatan dari Saluran Udara Tegangan …', answer: ['ekstra tinggi', 'extra tinggi'], explain: 'Di bawahnya ada SUTT (Tegangan Tinggi, 150 kV) dan jaringan distribusi 20 kV.' },
      { stem: 'S', type: 'cloze', prompt: 'Lengkapi kalimat tentang trafo (Vs / Vp = Ns / Np).', text: 'Trafo step-[[up|down]] menaikkan tegangan di pembangkit karena lilitan sekundernya [[lebih banyak|lebih sedikit]]. Dekat rumah, trafo step-[[down|up]] menurunkannya ke 220 V.', explain: 'Vs / Vp = Ns / Np: lilitan sekunder lebih banyak → tegangan keluar lebih tinggi.' },
      { stem: 'T', type: 'group', prompt: 'Kelompokkan komponen jaringan listrik menurut letaknya.', groups: ['Di pembangkit', 'Di jalur transmisi', 'Dekat rumah'], items: [['Generator', 0], ['Trafo step-up', 0], ['Menara SUTET', 1], ['Isolator piring kaca', 1], ['Trafo tiang distribusi', 2], ['kWh meter', 2]], explain: 'Listrik berjalan dari generator → dinaikkan → dikirim → diturunkan → dihitung di meteran rumah.' },
    ],
  },
  'motor-iot': {
    questions: [
      { stem: 'M', type: 'num', prompt: 'Catu 12 V diberi PWM dengan duty cycle 40%. Pakai rumus V_rata = D · V. Berapa volt tegangan rata-ratanya?', preset: { V: 12, D: 40 }, answer: 4.8, tolerance: 0.01, unit: 'V', explain: 'V_rata = 0,40 × 12 = 4,8 V.' },
      { stem: 'M', type: 'sim', prompt: 'Tantangan: dengan catu 12 V, atur duty cycle agar motor berputar 450–550 rpm.', target: { label: 'Kecepatan putar', min: 450, max: 550 }, need: { V: 12 }, solution: { V: 12, D: 50 }, explain: 'D = 50% → V_rata = 6 V → n = 1000 × 6 / 12 = 500 rpm.' },
      { stem: 'M', type: 'num', prompt: 'Motor berputar 1.500 rpm. Pakai rumus ω = 2π · n / 60. Berapa rad/s kecepatan sudutnya?', preset: { V: 18, D: 100 }, answer: 157.08, tolerance: 0.01, unit: 'rad/s', explain: 'ω = 2 × 3,1416 × 1.500 / 60 ≈ 157,08 rad/s.' },
      { stem: 'E', type: 'num', prompt: 'Aki cadangan 20 Ah dipakai motor yang menarik 4 A. Pakai rumus t = C / I. Berapa jam aki bertahan?', preset: { I: 4 }, answer: 5, tolerance: 0.01, unit: 'jam', explain: 't = C / I = 20 / 4 = 5 jam.' },
      { stem: 'S', type: 'fill', prompt: 'Sinyal yang menyalakan dan mematikan listrik sangat cepat untuk mengatur kecepatan motor disingkat …', answer: ['pwm', 'pulse width modulation'], explain: 'PWM = Pulse Width Modulation. Makin lama bagian ON (duty cycle), makin tinggi tegangan rata-ratanya.' },
      { stem: 'T', type: 'group', prompt: 'Kelompokkan komponen IoT berikut.', groups: ['Sensor (membaca keadaan)', 'Aktuator (melakukan aksi)'], items: [['Sensor suhu DHT22', 0], ['Sensor jarak ultrasonik', 0], ['Tombol tekan', 0], ['Motor DC', 1], ['Relay', 1], ['Buzzer', 1]], explain: 'ESP32 membaca sensor, lalu memerintah aktuator. Itulah pola dasar setiap sistem IoT.' },
    ],
  },

  // ===================== SEJARAH: bagian bacaan baru + soal dari teks =====================
  'sejarah-awal-manusia': {
    extra: `
    <section class="more">
    <h2>Lebih jauh: Zaman Batu dan Batu Besar</h2>
    <p>Para ahli membagi Zaman Batu menjadi tiga. <strong>Paleolitikum</strong> (batu tua) adalah masa pemburu-pengumpul dengan kapak genggam yang dipukul kasar. <strong>Mesolitikum</strong> (batu tengah) adalah masa peralihan, ketika sebagian manusia mulai tinggal di gua dan tepi pantai. <strong>Neolitikum</strong> (batu baru) dimulai ketika manusia bertani dan membuat alat batu yang diasah halus, seperti kapak persegi yang banyak ditemukan di Jawa dan Sumatra serta kapak lonjong yang banyak ditemukan di Papua.</p>
    <p>Setelah itu muncul tradisi <strong>Megalitikum</strong> (batu besar): menhir (tugu batu tegak untuk memuja arwah leluhur), dolmen (meja batu), dan punden berundak. Tradisi ini masih hidup di Indonesia, misalnya lompat batu di Nias dan kubur batu di Sumba.</p>
    </section>`,
    questions: [
      { type: 'order', prompt: 'Urutkan pembagian Zaman Batu dari yang PALING TUA.', items: ['Paleolitikum (batu tua)', 'Mesolitikum (batu tengah)', 'Neolitikum (batu baru)'], explain: 'Paleo = tua, meso = tengah, neo = baru. Megalitikum (batu besar) muncul setelahnya.' },
      { type: 'fill', prompt: 'Tugu batu tegak yang didirikan untuk memuja arwah leluhur disebut …', answer: ['menhir'], explain: 'Menhir termasuk peninggalan Megalitikum, bersama dolmen dan punden berundak.' },
      { type: 'group', prompt: 'Kelompokkan peninggalan berikut menurut zamannya.', groups: ['Paleolitikum', 'Neolitikum', 'Megalitikum'], items: [['Kapak genggam yang dipukul kasar', 0], ['Kapak persegi yang diasah halus', 1], ['Kapak lonjong', 1], ['Menhir', 2], ['Dolmen (meja batu)', 2]], explain: 'Alat yang diasah halus menandai Neolitikum; bangunan batu besar menandai Megalitikum.' },
      { type: 'tf', prompt: 'Tradisi lompat batu di Nias dan kubur batu di Sumba adalah tradisi Megalitikum yang masih hidup sampai sekarang.', answer: true, explain: 'Bacaan menyebut keduanya sebagai contoh tradisi batu besar yang masih dijalankan.' },
      { type: 'cloze', prompt: 'Lengkapi kalimat tentang Neolitikum.', text: 'Neolitikum berarti zaman batu [[baru|tua|tengah]]. Pada masa ini manusia mulai [[bertani|berburu saja|berlayar ke Eropa]] dan membuat alat batu yang [[diasah halus|dipukul kasar|dicetak logam]].', explain: 'Neolitikum bersamaan dengan revolusi pertanian.' },
      { type: 'mcq', prompt: 'Menurut bacaan, kapak lonjong banyak ditemukan di…', options: ['Papua', 'Jawa Barat', 'Eropa', 'Mesir'], answer: 0, explain: 'Kapak persegi banyak di Jawa dan Sumatra, kapak lonjong banyak di Papua.' },
    ],
  },
  'sejarah-peradaban-sungai': {
    extra: `
    <section class="more">
    <h2>Lebih jauh: Penemuan dari dunia kuno</h2>
    <p>Orang Mesir kuno menyusun <strong>kalender 365 hari</strong> dengan mengamati banjir Sungai Nil dan munculnya bintang Sirius. Mereka juga membuat <strong>mumi</strong>, yaitu mengawetkan jenazah firaun dengan garam natron dan kain linen, karena percaya jasad dibutuhkan di kehidupan setelah mati.</p>
    <p>Di Mesopotamia, bangsa Sumeria membangun <strong>ziggurat</strong>, kuil bertingkat seperti piramida bertangga dari bata lumpur. Di Lembah Indus, kota pelabuhan Lothal memiliki kolam galangan kapal yang termasuk tertua di dunia. Di Tiongkok, para pengrajin Dinasti Shang mahir mencetak bejana dari <strong>perunggu</strong> untuk upacara.</p>
    </section>`,
    questions: [
      { type: 'fill', prompt: 'Kuil bertingkat dari bata lumpur yang dibangun bangsa Sumeria disebut …', answer: ['ziggurat', 'zigurat'], explain: 'Ziggurat berbentuk seperti piramida bertangga.' },
      { type: 'group', prompt: 'Kelompokkan penemuan berikut menurut peradabannya.', groups: ['Mesir', 'Mesopotamia', 'Lembah Indus', 'Tiongkok (Shang)'], items: [['Kalender 365 hari', 0], ['Mumi', 0], ['Ziggurat', 1], ['Galangan kapal di Lothal', 2], ['Bejana perunggu untuk upacara', 3]], explain: 'Setiap peradaban sungai punya kepandaiannya sendiri.' },
      { type: 'tf', prompt: 'Kalender 365 hari orang Mesir disusun dengan mengamati banjir Sungai Nil dan bintang Sirius.', answer: true, explain: 'Bacaan menyebut keduanya sebagai dasar kalender Mesir.' },
      { type: 'cloze', prompt: 'Lengkapi kalimat tentang mumi.', text: 'Mumi dibuat untuk [[mengawetkan jenazah|menyimpan gandum|menulis hukum]] firaun memakai garam [[natron|dapur|laut biasa]] dan kain linen.', explain: 'Orang Mesir percaya jasad dibutuhkan di kehidupan setelah mati.' },
      { type: 'mcq', prompt: 'Apa keistimewaan kota Lothal di Lembah Indus menurut bacaan?', options: ['Punya kolam galangan kapal yang termasuk tertua di dunia', 'Tempat piramida terbesar', 'Ibu kota Dinasti Shang', 'Tempat ditemukannya Batu Rosetta'], answer: 0, explain: 'Lothal adalah kota pelabuhan; galangan kapalnya menunjukkan perdagangan laut yang ramai.' },
      { type: 'multi', prompt: 'Pilih semua hal yang dibuat orang Mesir kuno menurut bacaan.', options: ['Kalender 365 hari', 'Mumi', 'Piramida', 'Ziggurat'], answer: [0, 1, 2], explain: 'Ziggurat dibangun bangsa Sumeria di Mesopotamia.' },
    ],
  },
  'sejarah-zaman-klasik': {
    extra: `
    <section class="more">
    <h2>Lebih jauh: Ilmuwan dan bangunan zaman klasik</h2>
    <p>Di kota Alexandria, Mesir, berdiri perpustakaan besar dan <strong>Mercusuar Alexandria</strong>, salah satu tujuh keajaiban dunia kuno. Ilmuwan Eratosthenes yang bekerja di sana mengukur <strong>keliling Bumi</strong> dengan membandingkan bayangan matahari di dua kota, dan hasilnya hampir tepat.</p>
    <p>Di Sirakusa, Archimedes menemukan bahwa benda yang dicelupkan ke air mendapat gaya angkat. Menurut cerita, ia berteriak <strong>“Eureka!”</strong> (“Aku menemukannya!”). Di Athena berdiri kuil Parthenon untuk Dewi Athena, sedangkan di Roma dibangun <strong>Colosseum</strong>, arena raksasa untuk pertunjukan gladiator.</p>
    </section>`,
    questions: [
      { type: 'fill', prompt: 'Menurut cerita, Archimedes berteriak “…!” saat menemukan gaya angkat air. Artinya “Aku menemukannya!”.', answer: ['eureka', 'heureka'], explain: 'Penemuan ini kini disebut hukum Archimedes.' },
      { type: 'match', prompt: 'Pasangkan tokoh dengan peran atau penemuannya.', pairs: [['Archimedes', 'Gaya angkat pada benda di dalam air'], ['Eratosthenes', 'Mengukur keliling Bumi dengan bayangan matahari'], ['Aleksander Agung', 'Murid Aristoteles yang menaklukkan wilayah sampai India']], explain: 'Ketiganya berasal dari dunia Yunani kuno.' },
      { type: 'tf', prompt: 'Eratosthenes mengukur keliling Bumi dengan membandingkan bayangan matahari di dua kota, dan hasilnya hampir tepat.', answer: true, explain: 'Ini menunjukkan orang Yunani kuno sudah tahu Bumi itu bulat.' },
      { type: 'group', prompt: 'Kelompokkan bangunan berikut menurut kotanya.', groups: ['Roma', 'Alexandria', 'Athena'], items: [['Colosseum', 0], ['Mercusuar Alexandria', 1], ['Perpustakaan besar', 1], ['Parthenon', 2]], explain: 'Mercusuar Alexandria termasuk tujuh keajaiban dunia kuno.' },
      { type: 'cloze', prompt: 'Lengkapi kalimat tentang Colosseum.', text: 'Colosseum adalah arena raksasa di kota [[Roma|Athena|Alexandria]] untuk pertunjukan [[gladiator|Olimpiade|drama Yunani]].', explain: 'Colosseum masih berdiri di Roma hingga hari ini.' },
      { type: 'mcq', prompt: 'Mercusuar Alexandria terkenal sebagai…', options: ['Salah satu tujuh keajaiban dunia kuno', 'Makam kaisar Tiongkok', 'Kuil untuk Dewi Athena', 'Arena gladiator'], answer: 0, explain: 'Mercusuar itu menuntun kapal masuk ke pelabuhan Alexandria.' },
    ],
  },
  'sejarah-abad-pertengahan': {
    extra: `
    <section class="more">
    <h2>Lebih jauh: Penjelajah dan pusat ilmu</h2>
    <p>Pengembara Maroko <strong>Ibnu Battuta</strong> menempuh puluhan ribu kilometer pada abad ke-14 dan singgah di Kesultanan <strong>Samudra Pasai</strong> di Aceh, salah satu kerajaan Islam awal di Nusantara. Di Fez, Maroko, Fatima al-Fihri mendirikan <strong>Al-Qarawiyyin</strong> pada 859, yang dianggap sebagai universitas tertua yang masih beroperasi. Di Kairo, Ibnu al-Haytham meneliti cahaya dan cara mata melihat.</p>
    <p>Pada 1405–1433, Laksamana <strong>Cheng Ho</strong> (Zheng He) dari Dinasti Ming memimpin armada kapal raksasa ke Asia Tenggara, India, sampai Afrika Timur. Ia singgah di Jawa; Kelenteng Sam Poo Kong di Semarang dibangun untuk mengenangnya.</p>
    </section>`,
    questions: [
      { type: 'fill', prompt: 'Laksamana Dinasti Ming yang memimpin armada raksasa dan singgah di Semarang adalah …', answer: ['cheng ho', 'zheng he', 'ceng ho'], explain: 'Kelenteng Sam Poo Kong di Semarang dibangun untuk mengenang Cheng Ho.' },
      { type: 'match', prompt: 'Pasangkan tokoh dengan perannya.', pairs: [['Ibnu Battuta', 'Pengembara Maroko yang singgah di Samudra Pasai'], ['Fatima al-Fihri', 'Pendiri Al-Qarawiyyin di Fez'], ['Ibnu al-Haytham', 'Meneliti cahaya dan cara mata melihat'], ['Cheng Ho', 'Laksamana armada Dinasti Ming']], explain: 'Semua tokoh ini disebut di bagian “Lebih jauh”.' },
      { type: 'tf', prompt: 'Al-Qarawiyyin di Fez, Maroko, dianggap sebagai universitas tertua yang masih beroperasi.', answer: true, explain: 'Didirikan pada 859 oleh Fatima al-Fihri.' },
      { type: 'group', prompt: 'Kelompokkan tempat berikut menurut wilayahnya.', groups: ['Nusantara', 'Afrika Utara'], items: [['Samudra Pasai', 0], ['Kelenteng Sam Poo Kong', 0], ['Universitas Al-Qarawiyyin', 1], ['Kota Kairo', 1]], explain: 'Fez dan Kairo berada di Afrika Utara.' },
      { type: 'cloze', prompt: 'Lengkapi kalimat tentang Samudra Pasai.', text: 'Samudra Pasai terletak di [[Aceh|Jawa Timur|Maluku]] dan merupakan salah satu kerajaan [[Islam|Hindu|Buddha]] awal di Nusantara.', explain: 'Ibnu Battuta mencatat kunjungannya ke kerajaan ini.' },
      { type: 'order', prompt: 'Urutkan peristiwa berikut dari yang PALING AWAL.', items: ['Al-Qarawiyyin didirikan di Fez', 'Majapahit didirikan Raden Wijaya', 'Armada Cheng Ho mulai berlayar'], explain: '859 → 1293 → 1405.' },
    ],
  },
  'sejarah-renaisans-penjelajahan': {
    extra: `
    <section class="more">
    <h2>Lebih jauh: Seni, Ternate, dan Pulau Run</h2>
    <p>Leonardo da Vinci melukis <strong>Mona Lisa</strong>, sedangkan Michelangelo melukis langit-langit <strong>Kapel Sistina</strong> di Vatikan. Galileo yang mendukung gagasan Copernicus dihukum tahanan rumah oleh gereja pada 1633.</p>
    <p>Di Maluku, Kesultanan Ternate dan Tidore menguasai perdagangan cengkih. Pada 1575, <strong>Sultan Baabullah</strong> dari Ternate berhasil mengusir Portugis dari bentengnya. Belanda kemudian menguasai Kepulauan Banda. Dalam <strong>Perjanjian Breda</strong> (1667), Inggris menyerahkan klaimnya atas Pulau Run, pulau kecil penghasil pala, kepada Belanda, sedangkan Belanda menyerahkan Nieuw Amsterdam di Amerika, yang kini menjadi New York.</p>
    </section>`,
    questions: [
      { type: 'fill', prompt: 'Sultan Ternate yang mengusir Portugis pada 1575 adalah Sultan …', answer: ['baabullah', 'babullah'], explain: 'Sultan Baabullah membuat Ternate menjadi kerajaan terkuat di Maluku pada masanya.' },
      { type: 'tf', prompt: 'Dalam Perjanjian Breda (1667), Belanda mendapat Pulau Run penghasil pala, sedangkan Inggris mendapat Nieuw Amsterdam yang kini menjadi New York.', answer: true, explain: 'Saat itu pala begitu berharga sehingga sebuah pulau kecil di Banda ditukar dengan wilayah yang kelak menjadi kota terbesar di Amerika.' },
      { type: 'match', prompt: 'Pasangkan tokoh dengan karyanya.', pairs: [['Leonardo da Vinci', 'Mona Lisa'], ['Michelangelo', 'Langit-langit Kapel Sistina'], ['Johannes Gutenberg', 'Mesin cetak huruf logam']], explain: 'Renaisans memadukan seni, sains, dan teknik.' },
      { type: 'order', prompt: 'Urutkan peristiwa berikut dari yang PALING AWAL.', items: ['Sultan Baabullah mengusir Portugis dari Ternate', 'Belanda mendirikan VOC', 'Galileo dihukum tahanan rumah', 'Perjanjian Breda'], explain: '1575 → 1602 → 1633 → 1667.' },
      { type: 'cloze', prompt: 'Lengkapi kalimat tentang rempah Maluku.', text: 'Kesultanan Ternate dan Tidore menguasai perdagangan [[cengkih|kopi|teh]], sedangkan pala berasal dari Kepulauan [[Banda|Seribu|Riau]].', explain: 'Keduanya adalah rempah paling dicari bangsa Eropa.' },
      { type: 'mcq', prompt: 'Mengapa Galileo dihukum tahanan rumah pada 1633?', options: ['Karena mendukung gagasan Copernicus bahwa Bumi mengelilingi Matahari', 'Karena mencuri teleskop', 'Karena berperang melawan Spanyol', 'Karena menolak membayar pajak'], answer: 0, explain: 'Gagasan itu bertentangan dengan pandangan gereja saat itu.' },
    ],
  },
  'sejarah-zaman-revolusi': {
    extra: `
    <section class="more">
    <h2>Lebih jauh: Penemuan dan kebangkitan</h2>
    <p>Akhir abad ke-19 penuh penemuan. Alexander Graham Bell mematenkan <strong>telepon</strong> pada 1876. Thomas Edison membuat <strong>lampu pijar</strong> yang praktis pada 1879. Louis Pasteur menguji <strong>vaksin rabies</strong> pada manusia pada 1885. Sementara itu, pada 1883 Gunung <strong>Krakatau</strong> di Selat Sunda meletus dahsyat; suaranya terdengar ribuan kilometer jauhnya, dan abunya membuat langit di banyak negara berwarna merah selama berbulan-bulan.</p>
    <p>Di Jawa, R.A. <strong>Kartini</strong> (lahir 1879) memperjuangkan pendidikan bagi perempuan. Surat-suratnya kemudian dibukukan dan dikenal sebagai <em>Habis Gelap Terbitlah Terang</em>. Pada 1908 berdiri <strong>Budi Utomo</strong>, organisasi modern yang menandai awal Kebangkitan Nasional.</p>
    </section>`,
    questions: [
      { type: 'fill', prompt: 'Gunung di Selat Sunda yang meletus dahsyat pada 1883 adalah …', answer: ['krakatau', 'krakatoa'], explain: 'Abu letusannya membuat langit di banyak negara berwarna merah selama berbulan-bulan.' },
      { type: 'match', prompt: 'Pasangkan tokoh dengan penemuan atau perjuangannya.', pairs: [['Alexander Graham Bell', 'Telepon'], ['Thomas Edison', 'Lampu pijar yang praktis'], ['Louis Pasteur', 'Vaksin rabies'], ['R.A. Kartini', 'Pendidikan bagi perempuan']], explain: 'Penemuan-penemuan ini masih memengaruhi hidup kita hari ini.' },
      { type: 'order', prompt: 'Urutkan peristiwa berikut dari yang PALING AWAL.', items: ['Telepon dipatenkan', 'Lampu pijar Edison', 'Letusan Krakatau', 'Vaksin rabies diuji pada manusia', 'Budi Utomo berdiri'], explain: '1876 → 1879 → 1883 → 1885 → 1908.' },
      { type: 'tf', prompt: 'Surat-surat Kartini dibukukan dan dikenal dengan judul “Habis Gelap Terbitlah Terang”.', answer: true, explain: 'Surat itu berisi gagasan Kartini tentang pendidikan dan kemajuan perempuan.' },
      { type: 'cloze', prompt: 'Lengkapi kalimat tentang Budi Utomo.', text: 'Budi Utomo berdiri pada tahun [[1908|1945|1830]] dan menandai awal [[Kebangkitan Nasional|Tanam Paksa|Perang Jawa]].', explain: 'Hari berdirinya diperingati sebagai Hari Kebangkitan Nasional.' },
      { type: 'mcq', prompt: 'Menurut bacaan, apa salah satu dampak letusan Krakatau 1883 di luar Indonesia?', options: ['Langit di banyak negara berwarna merah selama berbulan-bulan', 'Terusan Suez tertutup', 'Kereta api berhenti di Inggris', 'Belanda bangkrut'], answer: 0, explain: 'Abu halus menyebar ke seluruh dunia dan membiaskan cahaya matahari.' },
    ],
  },
  'sejarah-perang-dunia': {
    extra: `
    <section class="more">
    <h2>Lebih jauh: Pemuda, pahlawan, dan penisilin</h2>
    <p>Jauh sebelum Proklamasi, para pemuda berikrar dalam <strong>Sumpah Pemuda</strong> pada 28 Oktober 1928: bertumpah darah satu, tanah air Indonesia; berbangsa satu, bangsa Indonesia; dan menjunjung bahasa persatuan, bahasa Indonesia. Di kongres yang sama, W.R. <strong>Supratman</strong> memperdengarkan lagu <em>Indonesia Raya</em>. Pada tahun yang sama, Alexander Fleming di London menemukan <strong>penisilin</strong>, antibiotik pertama yang kelak menyelamatkan jutaan nyawa.</p>
    <p>Setelah Proklamasi, pasukan Sekutu datang ke Surabaya. Pertempuran besar pecah pada <strong>10 November 1945</strong>, dibakar semangatnya oleh pidato Bung Tomo; tanggal itu kini diperingati sebagai Hari Pahlawan. Pengakuan kedaulatan akhirnya diperoleh lewat <strong>Konferensi Meja Bundar</strong> di Den Haag, Belanda, pada 1949.</p>
    </section>`,
    questions: [
      { type: 'fill', prompt: 'Pencipta lagu Indonesia Raya yang memperdengarkannya pada Kongres Pemuda 1928 adalah W.R. …', answer: ['supratman', 'soepratman', 'wage rudolf supratman'], explain: 'Lagu itu kemudian menjadi lagu kebangsaan Indonesia.' },
      { type: 'order', prompt: 'Urutkan peristiwa berikut dari yang PALING AWAL.', items: ['Sumpah Pemuda', 'Proklamasi Kemerdekaan', 'Pertempuran Surabaya', 'Konferensi Meja Bundar'], explain: '28 Oktober 1928 → 17 Agustus 1945 → 10 November 1945 → 1949.' },
      { type: 'tf', prompt: 'Tanggal 10 November diperingati sebagai Hari Pahlawan untuk mengenang Pertempuran Surabaya.', answer: true, explain: 'Pidato Bung Tomo membakar semangat arek-arek Surabaya.' },
      { type: 'match', prompt: 'Pasangkan tokoh dengan perannya.', pairs: [['Bung Tomo', 'Membakar semangat lewat pidato di Surabaya'], ['W.R. Supratman', 'Pencipta lagu Indonesia Raya'], ['Alexander Fleming', 'Penemu penisilin']], explain: 'Fleming menemukan penisilin pada tahun yang sama dengan Sumpah Pemuda, 1928.' },
      { type: 'cloze', prompt: 'Lengkapi isi Sumpah Pemuda.', text: 'Bertumpah darah satu, [[tanah air|pulau|kota]] Indonesia; berbangsa satu, bangsa Indonesia; menjunjung [[bahasa persatuan|lagu kebangsaan|bendera pusaka]], bahasa Indonesia.', explain: 'Sumpah Pemuda diikrarkan pada 28 Oktober 1928.' },
      { type: 'mcq', prompt: 'Di kota mana Konferensi Meja Bundar 1949 diadakan?', options: ['Den Haag, Belanda', 'Jakarta', 'Bandung', 'New York'], answer: 0, explain: 'Hasilnya, Belanda mengakui kedaulatan Indonesia pada akhir 1949.' },
    ],
  },
  'sejarah-dunia-modern': {
    extra: `
    <section class="more">
    <h2>Lebih jauh: Indonesia di panggung dunia</h2>
    <p>Indonesia menyelenggarakan <strong>pemilu pertama</strong> pada 1955. Pada 1962 Jakarta menjadi tuan rumah <strong>Asian Games</strong> dan membangun Gelora Bung Karno untuk acara itu; Asian Games kembali digelar di Jakarta–Palembang pada 2018. Pada 1995 pesawat <strong>N250 Gatotkaca</strong> rancangan B.J. Habibie dan insinyur IPTN terbang perdana di Bandung.</p>
    <p>Pada 26 Desember 2004, gempa besar di Samudra Hindia memicu <strong>tsunami Aceh</strong> yang menewaskan lebih dari 160.000 orang di Indonesia. Bencana itu mendorong dibangunnya sistem peringatan dini tsunami di Samudra Hindia. Di dunia teknologi, ponsel pintar layar sentuh menjadi populer setelah iPhone pertama diluncurkan pada 2007.</p>
    </section>`,
    questions: [
      { type: 'fill', prompt: 'Pesawat N250 Gatotkaca yang terbang perdana pada 1995 dirancang di bawah pimpinan B.J. …', answer: ['habibie'], explain: 'B.J. Habibie adalah insinyur pesawat yang kemudian menjadi Presiden RI ke-3.' },
      { type: 'order', prompt: 'Urutkan peristiwa berikut dari yang PALING AWAL.', items: ['Pemilu pertama Indonesia', 'Asian Games di Jakarta', 'N250 terbang perdana', 'Tsunami Aceh', 'Asian Games Jakarta–Palembang'], explain: '1955 → 1962 → 1995 → 2004 → 2018.' },
      { type: 'group', prompt: 'Kelompokkan peristiwa berikut menurut masa pemerintahannya.', groups: ['Orde Lama', 'Orde Baru', 'Reformasi'], items: [['Pemilu pertama 1955', 0], ['Asian Games 1962', 0], ['Satelit Palapa A1 (1976)', 1], ['N250 terbang (1995)', 1], ['Pemilihan presiden langsung (2004)', 2], ['Asian Games 2018', 2]], explain: 'Orde Lama sampai 1966, Orde Baru 1966–1998, Reformasi sejak 1998.' },
      { type: 'tf', prompt: 'Gelora Bung Karno dibangun untuk Asian Games 1962 di Jakarta.', answer: true, explain: 'Kompleks olahraga ini masih dipakai hingga sekarang, termasuk untuk Asian Games 2018.' },
      { type: 'cloze', prompt: 'Lengkapi kalimat tentang tsunami Aceh.', text: 'Tsunami Aceh terjadi pada tahun [[2004|1998|2018]] dan mendorong dibangunnya sistem [[peringatan dini tsunami|satelit komunikasi|jalan tol]] di Samudra Hindia.', explain: 'Lebih dari 160.000 orang di Indonesia menjadi korban.' },
      { type: 'mcq', prompt: 'Menurut bacaan, ponsel pintar layar sentuh menjadi populer setelah…', options: ['iPhone pertama diluncurkan pada 2007', 'Sputnik diluncurkan', 'Tembok Berlin runtuh', 'Pemilu 1955'], answer: 0, explain: 'Sejak itu ponsel pintar mengubah cara orang belajar, bekerja, dan berkomunikasi.' },
    ],
  },
};
