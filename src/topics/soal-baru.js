// Set soal (maksimal 6 per topik) yang menggantikan seluruh soal lama topik tersebut.
// Setiap kali set diganti, kunci progres naik (PUTARAN di index.js) dan isinya harus pengetahuan BARU,
// bukan soal lama yang diulang. Topik bacaan Sejarah juga mendapat bagian bacaan baru (`extra`).
// Aturan: soal hitungan hanya memakai rumus di `equations` topiknya. Tipe soal:
// mcq, num, tf, multi, order, match, fill (isian kata), group (kelompokkan), cloze (lengkapi kalimat [[benar|pengecoh]]),
// sim (tantangan simulasi: geser slider sampai keluaran mencapai target).

export const BARU = {
  // ===================== KIMIA (dasar sekali) =====================
  'hidrogen-hijau': {
    beginner: true,
    summary: 'Dari nol: unsur, tabel periodik, nomor atom, dan atom hidrogen, lalu tantang dirimu membuat hidrogen di simulasi elektrolisis.',
    questions: [
      { stem: 'S', type: 'fill', prompt: 'Daftar semua unsur kimia yang disusun berurutan menurut nomor atomnya disebut tabel …', answer: ['periodik', 'tabel periodik'], explain: 'Tabel periodik disusun Dmitri Mendeleev pada 1869. Hidrogen menempati kotak nomor 1.' },
      { stem: 'S', type: 'group', prompt: 'Unsur tersusun dari satu jenis atom; senyawa tersusun dari beberapa jenis atom. Kelompokkan zat berikut.', groups: ['Unsur', 'Senyawa'], items: [['Gas oksigen (O₂)', 0], ['Emas (Au)', 0], ['Besi (Fe)', 0], ['Air (H₂O)', 1], ['Garam dapur (NaCl)', 1], ['Gula pasir (C₁₂H₂₂O₁₁)', 1]], explain: 'O₂ hanya berisi atom oksigen, jadi tetap unsur walau atomnya dua. Air berisi hidrogen dan oksigen, jadi senyawa.' },
      { stem: 'S', type: 'cloze', prompt: 'Lengkapi kalimat tentang nomor atom.', text: 'Nomor atom menunjukkan jumlah [[proton|neutron|molekul]] di inti atom. Nomor atom hidrogen adalah [[1|2|8]], sedangkan oksigen [[8|1|16]].', explain: 'Setiap unsur punya nomor atom sendiri: H = 1, He = 2, C = 6, N = 7, O = 8.' },
      { stem: 'M', type: 'num', integer: true, prompt: 'Atom yang netral (tidak bermuatan) punya jumlah elektron sama dengan jumlah protonnya. Atom oksigen punya 8 proton. Berapa elektronnya?', answer: 8, tolerance: 0, unit: 'elektron', explain: '8 proton (+) diimbangi 8 elektron (−), sehingga atomnya netral.' },
      { stem: 'T', type: 'sim', prompt: 'Tantangan: atur arus, waktu, dan efisiensi elektroliser agar menghasilkan 50–60 gram hidrogen.', target: { label: 'Massa H₂', min: 50, max: 60 }, solution: { I: 100, t: 14, eta: 100 }, explain: 'Contoh: 100 A selama 14 jam dengan efisiensi 100% menghasilkan ±52,6 g H₂. Makin besar arus dan makin lama waktunya, makin banyak hidrogen.' },
      { stem: 'E', type: 'mcq', prompt: 'Mobil hidrogen menyimpan gas hidrogennya dalam tangki bertekanan sangat tinggi. Kira-kira berapa tekanannya?', options: ['Sama dengan tekanan ban sepeda', 'Sekitar 700 kali tekanan udara (700 bar)', 'Lebih rendah dari tekanan udara', 'Tidak bertekanan sama sekali'], answer: 1, explain: 'Hidrogen sangat ringan, jadi harus dipadatkan hingga ±700 bar agar cukup banyak yang muat. Tangkinya dibuat dari serat karbon yang sangat kuat.' },
    ],
  },
  'emisi-bahan-bakar': {
    beginner: true,
    summary: 'Dari nol: beda perubahan fisika dan kimia, tanda reaksi kimia, dan hukum kekekalan massa dalam pembakaran.',
    questions: [
      { stem: 'S', type: 'group', prompt: 'Perubahan fisika tidak membentuk zat baru; perubahan kimia membentuk zat baru. Kelompokkan peristiwa berikut.', groups: ['Perubahan fisika', 'Perubahan kimia'], items: [['Es mencair', 0], ['Gula larut dalam teh', 0], ['Kaca pecah', 0], ['Kertas terbakar', 1], ['Besi berkarat', 1], ['Nasi menjadi basi', 1]], explain: 'Es yang mencair masih air. Kertas yang terbakar berubah menjadi abu, CO₂, dan uap air: zat baru.' },
      { stem: 'S', type: 'multi', prompt: 'Pilih semua tanda bahwa sebuah reaksi kimia sedang terjadi.', options: ['Muncul gelembung gas', 'Warnanya berubah', 'Timbul panas atau cahaya', 'Bendanya hanya berubah bentuk'], answer: [0, 1, 2], explain: 'Gas, perubahan warna, panas, cahaya, dan endapan adalah tanda zat baru terbentuk. Berubah bentuk saja (misalnya kertas dilipat) bukan reaksi kimia.' },
      { stem: 'S', type: 'fill', prompt: 'Dalam reaksi kimia, zat di awal disebut reaktan. Zat baru yang terbentuk disebut …', answer: ['produk', 'hasil reaksi'], explain: 'Pada pembakaran, bahan bakar dan oksigen adalah reaktan; CO₂ dan air adalah produk. Lihat label “Reaktan” dan “Produk” di model 3D.' },
      { stem: 'M', type: 'cloze', prompt: 'Hitung atom hidrogen di kedua sisi reaksi pembakaran metana.', text: 'Pada reaksi CH₄ + 2O₂ → CO₂ + 2H₂O, jumlah atom H di kiri ada [[4|2|8]] dan di kanan ada [[4|2|6]]. Jumlahnya sama karena atom [[tidak hilang dalam reaksi|selalu bertambah|berubah menjadi energi]].', explain: 'Kiri: CH₄ punya 4 H. Kanan: 2H₂O punya 2 × 2 = 4 H. Ini hukum kekekalan massa dari Antoine Lavoisier.' },
      { stem: 'T', type: 'mcq', prompt: 'Alat di knalpot mobil modern yang mengubah gas beracun karbon monoksida (CO) menjadi CO₂ disebut…', options: ['Konverter katalitik', 'Radiator', 'Aki', 'Karburator'], answer: 0, explain: 'Konverter katalitik berisi logam platina dan paladium yang mempercepat reaksi gas beracun menjadi gas yang lebih aman.' },
      { stem: 'E', type: 'sim', prompt: 'Tantangan: pilih bahan bakar TANPA CO₂ (hidrogen), lalu atur massanya agar energi panas yang dilepas 95–105 MJ.', target: { label: 'Energi panas dilepas', min: 95, max: 105 }, need: { fuel: 3 }, solution: { fuel: 3, kg: 0.83 }, explain: 'Hidrogen melepas ±120 MJ per kg, jadi ±0,83 kg sudah cukup dan CO₂-nya nol. Untuk energi yang sama, bensin perlu ±2,25 kg dan menghasilkan ±7 kg CO₂.' },
    ],
  },
  'baterai-ev': {
    beginner: true,
    summary: 'Dari nol: anoda dan katoda, baterai dari buah, baterai sekali pakai vs isi ulang, dan merakit paket baterai mobil listrik.',
    questions: [
      { stem: 'S', type: 'fill', prompt: 'Saat baterai dipakai, kutub positifnya disebut katoda dan kutub negatifnya disebut …', answer: ['anoda', 'anode'], explain: 'Elektron keluar dari anoda, mengalir lewat alat (misalnya lampu), lalu masuk ke katoda.' },
      { stem: 'S', type: 'tf', prompt: 'Jeruk atau kentang yang ditusuk paku seng dan koin tembaga bisa menjadi baterai sederhana; beberapa buah yang dirangkai mampu menyalakan lampu LED kecil.', answer: true, explain: 'Dua logam berbeda di dalam cairan asam menghasilkan reaksi kimia yang mengalirkan elektron. Satu buah hanya ±0,9 V, jadi beberapa buah dirangkai seri.' },
      { stem: 'S', type: 'group', prompt: 'Kelompokkan baterai berikut.', groups: ['Sekali pakai', 'Bisa diisi ulang'], items: [['Baterai senter alkaline AA', 0], ['Baterai kancing jam tangan biasa', 0], ['Baterai ponsel litium', 1], ['Aki motor', 1], ['Baterai mobil listrik', 1]], explain: 'Reaksi kimia di baterai isi ulang bisa dibalik dengan mengalirkan listrik saat mengisi daya.' },
      { stem: 'M', type: 'num', prompt: 'Paket 10s2p memakai sel 3,6 V 2,5 Ah. Pakai V_pack = s · V_sel, Ah_pack = p · Ah_sel, dan E = V · Ah. Berapa Wh energinya?', preset: { vc: 3.6, ah: 2.5, s: 10, np: 2 }, answer: 180, tolerance: 0.01, unit: 'Wh', explain: 'V = 10 × 3,6 = 36 V. Ah = 2 × 2,5 = 5 Ah. E = 36 × 5 = 180 Wh.' },
      { stem: 'T', type: 'sim', prompt: 'Tantangan: atur jumlah sel seri dan tegangan sel agar tegangan paket 350–420 V, seperti mobil listrik pada umumnya.', target: { label: 'Tegangan paket', min: 350, max: 420 }, solution: { s: 100, vc: 3.6 }, explain: 'Contoh: 100 sel × 3,6 V = 360 V. Tegangan ratusan volt membuat arus lebih kecil untuk daya yang sama.' },
      { stem: 'E', type: 'mcq', prompt: 'Mengapa paket baterai mobil listrik dilengkapi sistem pendingin?', options: ['Agar mobil terasa sejuk', 'Karena sel litium cepat rusak dan berisiko terbakar bila terlalu panas', 'Agar baterai lebih berat', 'Karena baterai menghasilkan es'], answer: 1, explain: 'Saat diisi cepat atau dipakai keras, sel memanas. Cairan pendingin menjaga suhu sel tetap di kisaran aman (±20–40 °C).' },
    ],
  },

  // ===================== BIOLOGI (dasar sekali) =====================
  fotosintesis: {
    beginner: true,
    summary: 'Dari nol: produsen dan konsumen, rantai makanan, stomata pada daun, lalu tantang dirimu mempercepat fotosintesis.',
    questions: [
      { stem: 'S', type: 'group', prompt: 'Kelompokkan makhluk hidup menurut perannya di alam.', groups: ['Produsen (membuat makanan sendiri)', 'Konsumen (memakan makhluk lain)', 'Pengurai'], items: [['Padi', 0], ['Rumput', 0], ['Belalang', 1], ['Ular', 1], ['Jamur', 2], ['Bakteri tanah', 2]], explain: 'Tumbuhan adalah produsen karena berfotosintesis. Pengurai mengubah makhluk mati menjadi zat hara bagi tumbuhan.' },
      { stem: 'S', type: 'order', prompt: 'Susun rantai makanan di sawah, dari yang dimakan PERTAMA.', items: ['Padi', 'Tikus', 'Ular sawah', 'Elang'], explain: 'Energi dari matahari ditangkap padi, lalu berpindah ke tikus, ular, dan elang.' },
      { stem: 'S', type: 'fill', prompt: 'Pori-pori sangat kecil di permukaan daun, tempat CO₂ masuk dan oksigen keluar, disebut …', answer: ['stomata', 'mulut daun'], explain: 'Stomata bisa membuka dan menutup. Saat sangat panas, stomata menutup agar daun tidak kehilangan banyak air.' },
      { stem: 'M', type: 'num', integer: true, prompt: 'Glukosa hasil fotosintesis berumus C₆H₁₂O₆. Berapa jumlah atom seluruhnya dalam satu molekul glukosa?', answer: 24, tolerance: 0, unit: 'atom', explain: '6 karbon + 12 hidrogen + 6 oksigen = 24 atom.' },
      { stem: 'T', type: 'sim', prompt: 'Tantangan: atur cahaya, CO₂, dan suhu agar laju fotosintesis mencapai minimal 115% dari acuan.', target: { label: 'Laju relatif thd. acuan', min: 115, max: 1000 }, solution: { I: 1500, co2: 600, T: 30 }, explain: 'Contoh: cahaya 1.500, CO₂ 600 ppm, suhu 30 °C memberi laju ±124%. Ketiga faktor harus cukup; jika satu kurang, ia menjadi faktor pembatas.' },
      { stem: 'E', type: 'tf', prompt: 'Dengan hidroponik, sayuran bisa ditanam tanpa tanah memakai air yang diberi nutrisi.', answer: true, explain: 'Akar mendapat nutrisi langsung dari air. Cara ini banyak dipakai di kota dan kebun vertikal.' },
    ],
  },
  mikroalga: {
    beginner: true,
    summary: 'Dari nol: fitoplankton penghasil oksigen, makhluk bersel satu dan bersel banyak, ledakan alga, dan waktu panen terbaik.',
    questions: [
      { stem: 'S', type: 'tf', prompt: 'Sekitar separuh oksigen di Bumi dihasilkan oleh fitoplankton (termasuk mikroalga) di laut.', answer: true, explain: 'Fitoplankton sangat kecil tetapi jumlahnya luar biasa banyak di seluruh lautan.' },
      { stem: 'S', type: 'group', prompt: 'Kelompokkan makhluk hidup berikut.', groups: ['Bersel satu', 'Bersel banyak'], items: [['Chlorella', 0], ['Amoeba', 0], ['Paramecium', 0], ['Rumput laut', 1], ['Jamur tiram', 1], ['Ikan nila', 1]], explain: 'Amoeba dan Paramecium hidup di air kolam dan hanya terlihat dengan mikroskop.' },
      { stem: 'S', type: 'fill', prompt: 'Ledakan jumlah alga yang membuat air danau hijau pekat dan bisa membuat ikan mati disebut algal …', answer: ['bloom', 'blooming'], explain: 'Algal bloom dipicu pupuk dan limbah yang masuk ke air. Saat alga mati dan membusuk, oksigen di air habis.' },
      { stem: 'M', type: 'num', prompt: 'Laju pertumbuhan alga r = 0,35 per hari. Pakai rumus t_ganda = ln 2 / r (ln 2 ≈ 0,693). Berapa hari waktu penggandaannya?', preset: { r: 0.35 }, answer: 1.98, tolerance: 0.02, unit: 'hari', explain: 't_ganda = 0,693 / 0,35 ≈ 1,98 hari.' },
      { stem: 'T', type: 'sim', prompt: 'Tantangan: atur hari panen agar biomassa sudah mencapai minimal 95% dari daya dukung K.', target: { label: 'Persentase dari K', min: 95, max: 100 }, solution: { t: 12 }, explain: 'Dengan pengaturan awal, hari ke-12 sudah ±98% dari K. Memanen jauh setelah itu hanya membuang waktu karena alga hampir tidak bertambah.' },
      { stem: 'E', type: 'cloze', prompt: 'Lengkapi rencana insinyur budidaya alga.', text: 'Untuk biodiesel, insinyur memilih alga dengan kandungan [[minyak (lipid)|gula|garam]] tinggi dan memanennya saat kurva pertumbuhan [[mulai mendatar dekat K|baru dimulai|turun ke nol]].', explain: 'Saat mendekati K, jumlah biomassa sudah hampir maksimal sehingga hasil panen paling banyak.' },
    ],
  },
  bioetanol: {
    beginner: true,
    summary: 'Dari nol: enzim, makanan fermentasi khas Indonesia, penemuan Louis Pasteur, dan pemanfaatan ampas tebu.',
    questions: [
      { stem: 'S', type: 'fill', prompt: 'Protein di dalam ragi yang mempercepat perubahan gula menjadi alkohol disebut …', answer: ['enzim'], explain: 'Enzim bekerja seperti “gunting” kimia. Karena enzim adalah protein, ia rusak bila terlalu panas.' },
      { stem: 'S', type: 'group', prompt: 'Kelompokkan makanan berikut.', groups: ['Dibuat dengan fermentasi', 'Tidak difermentasi'], items: [['Kecap', 0], ['Tempe', 0], ['Oncom', 0], ['Nasi putih', 1], ['Telur rebus', 1], ['Jus jeruk segar', 1]], explain: 'Kecap dibuat dari kedelai yang difermentasi jamur, oncom dari ampas kacang yang difermentasi kapang.' },
      { stem: 'S', type: 'tf', prompt: 'Louis Pasteur membuktikan bahwa fermentasi disebabkan oleh makhluk hidup (mikroba).', answer: true, explain: 'Pasteur juga menemukan pasteurisasi: memanaskan susu secukupnya untuk membunuh mikroba berbahaya.' },
      { stem: 'M', type: 'num', prompt: 'Pakai rumus m_etanol = m_glukosa × 0,511 × η. Berapa kg etanol dari 20 kg gula dengan efisiensi 80%?', preset: { kg: 20, eff: 80, T: 32, h: 72 }, answer: 8.18, tolerance: 0.02, unit: 'kg', explain: 'm_etanol = 20 × 0,511 × 0,8 ≈ 8,18 kg.' },
      { stem: 'T', type: 'sim', prompt: 'Tantangan: atur waktu fermentasi agar minimal 99% gula sudah terfermentasi.', target: { label: 'Gula terfermentasi', min: 99, max: 100 }, solution: { h: 60 }, explain: 'Pada suhu 32 °C, sekitar 60 jam sudah cukup untuk memfermentasi ≥ 99% gula.' },
      { stem: 'E', type: 'mcq', prompt: 'Ampas tebu (bagas) sisa pabrik gula biasanya dimanfaatkan untuk…', options: ['Bahan bakar boiler yang menghasilkan uap dan listrik untuk pabrik', 'Dibuang ke sungai', 'Dijadikan gula lagi', 'Dicampur ke bensin langsung'], answer: 0, explain: 'Banyak pabrik gula membakar bagas untuk energinya sendiri, sehingga hampir tidak perlu bahan bakar dari luar.' },
    ],
  },

  // ===================== FISIKA =====================
  'panel-surya': {
    questions: [
      { stem: 'S', type: 'fill', prompt: 'Bahan utama sel surya, sama seperti chip komputer, adalah …', answer: ['silikon', 'silicon'], explain: 'Silikon dibuat dari pasir kuarsa yang dimurnikan.' },
      { stem: 'S', type: 'tf', prompt: 'Albert Einstein mendapat Hadiah Nobel Fisika karena menjelaskan efek fotolistrik, yaitu dasar cara kerja sel surya.', answer: true, explain: 'Nobel 1921 itu bukan untuk teori relativitas, melainkan efek fotolistrik: cahaya bisa melepaskan elektron dari bahan.' },
      { stem: 'T', type: 'mcq', prompt: 'PLTS terapung terbesar di Asia Tenggara, diresmikan 2023, berada di…', options: ['Waduk Cirata, Jawa Barat', 'Danau Toba, Sumatra Utara', 'Pantai Kuta, Bali', 'Sungai Musi, Palembang'], answer: 0, explain: 'PLTS Terapung Cirata berkapasitas ±145 MW. Panel di atas air juga lebih dingin sehingga lebih efisien.' },
      { stem: 'M', type: 'sim', prompt: 'Tantangan: atur iradiasi, jumlah panel, efisiensi, dan sudut agar daya sesaat 3.000–3.200 W.', target: { label: 'Daya sesaat', min: 3000, max: 3200 }, solution: { G: 1000, n: 8, eta: 20, alpha: 75, beta: 15 }, explain: 'Contoh: 1000 W/m², 8 panel, η 20%, sinar tegak lurus → P = 1000 × 1,9 × 8 × 0,2 × 1 = 3.040 W.' },
      { stem: 'E', type: 'group', prompt: 'Kelompokkan kondisi berikut menurut pengaruhnya pada PLTS atap.', groups: ['Menurunkan produksi', 'Tidak menurunkan / membantu'], items: [['Hujan seharian', 0], ['Kotoran burung di panel', 0], ['Panel sangat panas (70 °C)', 0], ['Angin sepoi-sepoi mendinginkan panel', 1], ['Langit cerah tengah hari', 1]], explain: 'Sel surya bekerja lebih baik saat dingin, jadi angin justru membantu.' },
      { stem: 'M', type: 'num', prompt: '10 panel 1,9 m², η = 22%, PSH = 5 jam, PR = 0,8. Pakai E = n · A · η · PSH · PR. Berapa kWh per hari?', preset: { n: 10, eta: 22, psh: 5 }, answer: 16.72, tolerance: 0.02, unit: 'kWh', explain: 'E = 10 × 1,9 × 0,22 × 5 × 0,8 = 16,72 kWh.' },
    ],
  },
  'turbin-angin': {
    questions: [
      { stem: 'S', type: 'cloze', prompt: 'Lengkapi kalimat tentang rumus daya angin.', text: 'Daya angin sebanding dengan kecepatan angin pangkat [[tiga|dua|satu]] dan dengan panjang bilah pangkat [[dua|tiga|satu]].', explain: 'P = ½ · ρ · A · v³ · Cp dan A = π · R², jadi P ∝ v³ dan P ∝ R².' },
      { stem: 'T', type: 'mcq', prompt: 'Selain PLTB Sidrap, PLTB besar lain di Sulawesi Selatan yang beroperasi sejak 2019 adalah…', options: ['PLTB Tolo, Jeneponto', 'PLTB Cirata, Jawa Barat', 'PLTB Kamojang, Garut', 'PLTB Saguling, Bandung'], answer: 0, explain: 'PLTB Tolo di Jeneponto berkapasitas ±72 MW. Kamojang dan Saguling adalah pembangkit panas bumi dan air.' },
      { stem: 'S', type: 'fill', prompt: 'Alat untuk mengukur kecepatan angin disebut …', answer: ['anemometer'], explain: 'Anemometer di atas nacelle memberi tahu turbin kapan harus mulai berputar dan kapan harus berhenti saat badai.' },
      { stem: 'M', type: 'sim', prompt: 'Tantangan: atur angin, bilah, dan Cp agar daya satu turbin 2,4–2,6 MW (kapasitas turbin Sidrap).', target: { label: 'Daya listrik', min: 2.4, max: 2.6 }, solution: { v: 10, R: 57, cp: 0.41 }, explain: 'Contoh: R = 57 m, v = 10 m/s, Cp = 0,41 → P ≈ 2,51 MW.' },
      { stem: 'E', type: 'tf', prompt: 'Turbin angin lepas pantai (offshore) dipasang di laut karena angin di laut lebih kencang dan stabil.', answer: true, explain: 'Di laut tidak ada bukit dan gedung yang menghalangi angin, sehingga produksinya lebih tinggi.' },
      { stem: 'S', type: 'group', prompt: 'Kelompokkan sumber energi berikut.', groups: ['Terbarukan', 'Tidak terbarukan'], items: [['Angin', 0], ['Matahari', 0], ['Panas bumi', 0], ['Batu bara', 1], ['Minyak bumi', 1], ['Gas alam', 1]], explain: 'Energi terbarukan selalu tersedia lagi secara alami; bahan bakar fosil butuh jutaan tahun untuk terbentuk.' },
    ],
  },
  'rem-regeneratif': {
    questions: [
      { stem: 'S', type: 'fill', prompt: 'Energi tidak dapat diciptakan atau dimusnahkan, hanya berubah bentuk. Ini disebut hukum kekekalan …', answer: ['energi'], explain: 'Rem regeneratif tidak “membuat” energi; ia hanya menyelamatkan sebagian energi gerak sebelum berubah menjadi panas.' },
      { stem: 'T', type: 'mcq', prompt: 'Sistem rem yang mencegah roda terkunci saat rem mendadak sehingga mobil tetap bisa dibelokkan disebut…', options: ['ABS (Anti-lock Braking System)', 'GPS', 'Turbo', 'Airbag'], answer: 0, explain: 'ABS mengendurkan dan mengencangkan rem berkali-kali per detik agar ban tidak tergelincir.' },
      { stem: 'M', type: 'num', prompt: 'Mobil 72 km/jam (= 20 m/s) mengerem dengan perlambatan 8 m/s². Pakai s = v² / (2a). Berapa meter jarak pengeremannya?', preset: { v: 72, a: 8 }, answer: 25, tolerance: 0.02, unit: 'm', explain: 's = 20² / (2 × 8) = 400 / 16 = 25 m.' },
      { stem: 'S', type: 'cloze', prompt: 'Lengkapi kalimat tentang rem biasa.', text: 'Pada rem kampas biasa, energi [[kinetik|nuklir|kimia]] mobil berubah menjadi energi [[panas|listrik|cahaya]] karena gesekan.', explain: 'Karena itu cakram rem bisa sangat panas setelah turun gunung.' },
      { stem: 'E', type: 'sim', prompt: 'Tantangan: atur kecepatan awal 90 km/jam, lalu atur perlambatan agar mobil berhenti dalam jarak 35–45 m.', target: { label: 'Jarak pengereman', min: 35, max: 45 }, need: { v: 90 }, solution: { v: 90, a: 8 }, explain: 'v = 25 m/s. Dengan a = 8 m/s², s = 625 / 16 ≈ 39 m.' },
      { stem: 'T', type: 'group', prompt: 'Kelompokkan kendaraan berikut.', groups: ['Memakai rem regeneratif', 'Tidak memakai'], items: [['Mobil listrik', 0], ['Kereta KRL', 0], ['Bus listrik', 0], ['Sepeda biasa', 1], ['Mobil bensin biasa', 1], ['Becak', 1]], explain: 'KRL mengembalikan listrik ke jaringan saat mengerem, sehingga lebih hemat energi.' },
    ],
  },
  'gerak-parabola': {
    questions: [
      { stem: 'S', type: 'fill', prompt: 'Ilmuwan Italia yang pertama menunjukkan bahwa lintasan benda yang dilempar berbentuk parabola adalah Galileo …', answer: ['galilei', 'galileo galilei'], explain: 'Galileo meneliti bola yang menggelinding di bidang miring pada awal 1600-an.' },
      { stem: 'S', type: 'tf', prompt: 'Dalam kehidupan nyata, hambatan udara membuat bola jatuh lebih dekat daripada hasil rumus R = v² · sin 2θ / g.', answer: true, explain: 'Udara memperlambat bola sepanjang lintasannya. Rumus di simulasi mengabaikan hambatan udara.' },
      { stem: 'M', type: 'sim', prompt: 'Tantangan: di Bumi (g = 9,8) dari tanah (tinggi 0 m), atur kecepatan dan sudut agar bola jatuh 48–52 m.', target: { label: 'Jarak jangkau', min: 48, max: 52 }, need: { h0: 0, g: 9.8 }, solution: { v: 22.5, th: 45, h0: 0, g: 9.8 }, explain: 'Contoh: 22,5 m/s pada 45° → R = 506,25 / 9,8 ≈ 51,7 m.' },
      { stem: 'M', type: 'num', prompt: 'Bola dilempar 20 m/s pada sudut 45° (sin 45° ≈ 0,707). Pakai v_y = v · sin θ. Berapa m/s kecepatan tegak awalnya?', preset: { v: 20, th: 45 }, answer: 14.14, tolerance: 0.02, unit: 'm/s', explain: 'v_y = 20 × 0,707 ≈ 14,14 m/s.' },
      { stem: 'T', type: 'mcq', prompt: 'Atlet tolak peluru biasanya melempar pada sudut ±37–42°, bukan 45°. Mengapa?', options: ['Karena aturan lomba melarang 45°', 'Karena peluru dilepas dari ketinggian bahu dan otot lebih kuat mendorong pada sudut rendah', 'Karena peluru lebih ringan', 'Karena angin selalu dari depan'], answer: 1, explain: 'Titik lepas yang tinggi dan kecepatan lempar yang lebih besar pada sudut rendah membuat sudut terbaik sedikit di bawah 45°.' },
      { stem: 'E', type: 'group', prompt: 'Abaikan hambatan udara. Kelompokkan gerakan berikut.', groups: ['Lintasan parabola', 'Bukan parabola'], items: [['Bola basket yang ditembakkan ke ring', 0], ['Air dari selang yang diarahkan miring', 0], ['Batu dilempar mendatar dari tebing', 0], ['Lift yang naik', 1], ['Bola dijatuhkan lurus dari atas', 1], ['Satelit mengelilingi Bumi', 1]], explain: 'Parabola terjadi bila benda punya kecepatan menyamping sambil ditarik gravitasi. Benda yang jatuh lurus bergerak lurus, dan satelit mengorbit.' },
    ],
  },

  // ===================== TEKNIK ROKET =====================
  'persamaan-roket': {
    questions: [
      { stem: 'S', type: 'fill', prompt: 'Persamaan roket ditemukan oleh seorang guru sekolah dari Rusia bernama Konstantin …', answer: ['tsiolkovsky', 'tsiolkovskii', 'ciolkovsky'], explain: 'Konstantin Tsiolkovsky menerbitkannya pada 1903, jauh sebelum roket pertama mencapai angkasa.' },
      { stem: 'T', type: 'mcq', prompt: 'Roket Falcon 9 bisa dipakai ulang karena tahap pertamanya…', options: ['Mendarat kembali tegak di landasan atau kapal di laut', 'Dibuang ke laut lalu dipungut nelayan', 'Terbang sampai ke Bulan', 'Dibuat dari kertas'], answer: 0, explain: 'Tahap pertama menyalakan mesin lagi untuk mengerem dan mendarat tegak, sehingga bisa diterbangkan belasan kali.' },
      { stem: 'M', type: 'sim', prompt: 'Tantangan: pakai mesin Isp 450 s, massa kering 5 t, muatan 1 t, lalu atur propelan agar Δv mencapai 9.400–9.800 m/s.', target: { label: 'Δv', min: 9400, max: 9800 }, need: { isp: 450, dry: 5, pay: 1 }, solution: { isp: 450, dry: 5, pay: 1, prop: 45 }, explain: 'Propelan 45 t → m₀/m_f = 51 / 6 = 8,5 → Δv = 450 × 9,81 × ln 8,5 ≈ 9.444 m/s.' },
      { stem: 'M', type: 'num', prompt: 'Mesin ber-Isp 300 s dengan rasio massa ±7,39 (ln = 2). Pakai Δv = Isp · g₀ · ln(m₀/m_f), g₀ = 9,81. Berapa m/s Δv-nya?', answer: 5886, tolerance: 0.01, unit: 'm/s', explain: 'Δv = 300 × 9,81 × 2 = 5.886 m/s.' },
      { stem: 'S', type: 'cloze', prompt: 'Lengkapi kalimat tentang persamaan roket.', text: 'Δv bergantung pada [[logaritma|kuadrat|akar]] rasio massa, sehingga setiap tambahan propelan memberi tambahan Δv yang makin [[kecil|besar|tetap]].', explain: 'Karena logaritma tumbuh lambat, roket dibuat bertingkat alih-alih sekadar diperbesar tangkinya.' },
      { stem: 'E', type: 'group', prompt: 'Kelompokkan bagian roket ke dalam rumus massa.', groups: ['Massa kering', 'Propelan', 'Muatan'], items: [['Tangki', 0], ['Mesin', 0], ['Oksigen cair', 1], ['Kerosin', 1], ['Satelit komunikasi', 2], ['Kapsul astronaut', 2]], explain: 'm₀ = massa kering + propelan + muatan; m_f = massa kering + muatan.' },
    ],
  },
  'orbit-satelit': {
    questions: [
      { stem: 'S', type: 'fill', prompt: 'Pecahan roket, satelit mati, dan serpihan lain yang mengorbit Bumi disebut sampah …', answer: ['antariksa', 'luar angkasa', 'angkasa'], explain: 'Puluhan ribu serpihan dipantau. Satelit dan ISS sesekali harus bermanuver menghindarinya.' },
      { stem: 'S', type: 'tf', prompt: 'Johannes Kepler menemukan bahwa lintasan planet mengelilingi Matahari berbentuk elips, bukan lingkaran sempurna.', answer: true, explain: 'Hukum Kepler berlaku juga untuk satelit. Orbit melingkar hanyalah elips yang sangat bulat.' },
      { stem: 'M', type: 'sim', prompt: 'Tantangan: atur ketinggian orbit agar periodenya 120–130 menit.', target: { label: 'Periode orbit', min: 120, max: 130 }, solution: { h: 1700 }, explain: 'Pada ±1.700 km, r ≈ 8.071 km dan T = 2π √(r³/GM) ≈ 120 menit.' },
      { stem: 'M', type: 'num', prompt: 'Satelit berada 2.000 km di atas Bumi (R = 6.371 km). Pakai r = R + h dan v = √(GM / r), GM = 398.600. Berapa km/s kecepatannya?', preset: { h: 2000 }, answer: 6.9, tolerance: 0.01, unit: 'km/s', explain: 'r = 8.371 km. v = √(398.600 / 8.371) = √47,62 ≈ 6,90 km/s.' },
      { stem: 'T', type: 'group', prompt: 'Kelompokkan satelit menurut jenis orbitnya.', groups: ['LEO', 'MEO', 'GEO'], items: [['ISS', 0], ['Starlink', 0], ['GPS', 1], ['Galileo (navigasi Eropa)', 1], ['Himawari (satelit cuaca)', 2], ['SATRIA-1', 2]], explain: 'Satelit navigasi ada di MEO (±20.000 km); satelit cuaca dan komunikasi tetap di GEO.' },
      { stem: 'E', type: 'mcq', prompt: 'Satelit di orbit rendah (LEO) lama-lama turun lalu terbakar jika tidak didorong. Mengapa?', options: ['Karena gravitasi tiba-tiba bertambah', 'Karena sisa atmosfer yang sangat tipis tetap menggesek dan memperlambatnya', 'Karena ditabrak burung', 'Karena kehabisan baterai'], answer: 1, explain: 'Hambatan atmosfer tipis menurunkan orbit sedikit demi sedikit. ISS harus menyalakan mesin secara berkala untuk naik lagi.' },
    ],
  },
  'gaya-dorong': {
    questions: [
      { stem: 'S', type: 'fill', prompt: 'Satuan gaya, termasuk gaya dorong roket, adalah …', answer: ['newton', 'n'], explain: 'Diberi nama untuk menghormati Isaac Newton. 1 N kira-kira berat sebuah apel kecil.' },
      { stem: 'T', type: 'mcq', prompt: 'Lembaga yang meneruskan riset roket dan satelit LAPAN sejak 2021 adalah…', options: ['BRIN (Badan Riset dan Inovasi Nasional)', 'BMKG', 'PLN', 'Basarnas'], answer: 0, explain: 'LAPAN dilebur ke BRIN pada 2021. Riset roket dan satelit Indonesia kini berada di bawah BRIN.' },
      { stem: 'M', type: 'num', prompt: 'Roket 549 ton dengan gaya dorong 6.000 kN. Pakai TWR = F / (m · g), g = 9,81. Berapa TWR-nya?', preset: { F: 6000, m: 549 }, answer: 1.11, tolerance: 0.02, unit: '', explain: 'm · g = 549.000 × 9,81 ≈ 5.386 kN. TWR = 6.000 / 5.386 ≈ 1,11.' },
      { stem: 'M', type: 'sim', prompt: 'Tantangan: untuk roket 549 ton, atur gaya dorong agar TWR 1,2–1,3 (rentang umum roket sungguhan saat lepas landas).', target: { label: 'Rasio dorong-berat', min: 1.2, max: 1.3 }, need: { m: 549 }, solution: { F: 6700, m: 549 }, explain: 'F ≈ 6.700 kN → TWR ≈ 1,24.' },
      { stem: 'S', type: 'group', prompt: 'Kelompokkan contoh berikut menurut hukum Newton.', groups: ['Hukum I (kelembaman)', 'Hukum II (F = m · a)', 'Hukum III (aksi-reaksi)'], items: [['Penumpang terdorong ke depan saat bus mengerem', 0], ['Bola diam tetap diam sampai ditendang', 0], ['Mobil berat butuh gaya lebih besar untuk dipercepat', 1], ['Roket menyemburkan gas ke bawah lalu naik', 2], ['Mendayung: dayung mendorong air ke belakang', 2]], explain: 'Ketiga hukum Newton bekerja bersamaan saat roket lepas landas.' },
      { stem: 'E', type: 'tf', prompt: 'Astronaut merasakan tubuhnya seperti beberapa kali lebih berat (g-force) saat roket berakselerasi kencang.', answer: true, explain: 'Kursi astronaut dirancang telentang agar darah tetap mengalir ke otak saat menahan 3–4 g.' },
    ],
  },
  'kecepatan-lepas': {
    questions: [
      { stem: 'S', type: 'fill', prompt: 'Benda langit yang kecepatan lepasnya melebihi kecepatan cahaya, sehingga cahaya pun tidak bisa keluar, disebut lubang …', answer: ['hitam'], explain: 'Foto pertama lubang hitam (di galaksi M87) diumumkan pada 2019.' },
      { stem: 'S', type: 'tf', prompt: 'Bulan hampir tidak punya atmosfer karena gravitasinya lemah sehingga gas mudah lepas ke angkasa.', answer: true, explain: 'Molekul gas yang panas bergerak cukup cepat untuk melampaui kecepatan lepas Bulan yang hanya ±2,4 km/s.' },
      { stem: 'M', type: 'sim', prompt: 'Tantangan: pilih Mars, lalu atur kecepatan mendatar roket agar ia MENGORBIT (tidak jatuh, tidak lepas).', target: { label: 'Nasib roket', equals: 'Mengorbit' }, need: { body: 1 }, solution: { body: 1, h: 0, v: 4 }, explain: 'Di permukaan Mars, v_orbit ≈ 3,55 km/s dan v_lepas ≈ 5,03 km/s. Kecepatan di antaranya, misalnya 4 km/s, menghasilkan orbit elips.' },
      { stem: 'M', type: 'num', prompt: 'Pakai v_lepas = √(2GM / r) dengan GM Jupiter = 126.686.534 km³/s² dan r = 69.911 km. Berapa km/s kecepatan lepasnya?', preset: { body: 3, h: 0 }, answer: 60.2, tolerance: 0.02, unit: 'km/s', explain: 'v = √(253.373.068 / 69.911) = √3.624 ≈ 60,2 km/s.' },
      { stem: 'T', type: 'match', prompt: 'Pasangkan wahana antariksa dengan tujuannya.', pairs: [['Apollo 11', 'Bulan'], ['Perseverance', 'Mars'], ['Juno', 'Jupiter'], ['Voyager 1', 'Ruang antarbintang']], explain: 'Voyager 1 (1977) kini menjadi benda buatan manusia yang paling jauh dari Bumi.' },
      { stem: 'E', type: 'mcq', prompt: 'Roket yang membawa satelit ke orbit rendah hanya perlu ±7,8 km/s, bukan 11,2 km/s. Mengapa?', options: ['Karena satelit tidak perlu meninggalkan Bumi, cukup mencapai kecepatan orbit', 'Karena satelit lebih ringan dari udara', 'Karena atmosfer mendorong roket', 'Karena gravitasi hilang di atas 100 km'], answer: 0, explain: 'Kecepatan lepas hanya dibutuhkan untuk pergi selamanya, misalnya ke Mars. Untuk mengorbit, cukup kecepatan orbit.' },
    ],
  },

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
