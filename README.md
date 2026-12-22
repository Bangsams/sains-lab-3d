# Sams Lab

Aplikasi web pembelajaran **STEM** (Sains, Teknologi, Engineering, Matematika): **Fisika, Kimia, Biologi, Teknik Roket & Antariksa, Coding & Cloud, Teknik Industri, Teknik Listrik, Semikonduktor & Chip, Keamanan Siber, Ekonomi Mikro & Makro, Pasar Keuangan, dan Sejarah Dunia Singkat**. Pengguna masuk dengan **akun Google**, dan progres serta riwayat soal tersimpan per akun. Soal-soalnya berangkat dari kehidupan sehari-hari, industri, energi, dan keberlanjutan di Indonesia.

Setiap topik berisi:

- **Simulasi 3D interaktif** (Three.js). Parameternya bisa diubah dengan slider, dan hasil hitungannya langsung diperbarui.
- **Cerita / studi kasus** beserta rumus konsep.
- **Soal** yang tampil satu per satu (tombol nomor soal di atas), dalam sepuluh format: *pilihan ganda* (`mcq`), *isian angka* (`num`), *Benar/Salah* (`tf`, `answer: true/false`), *pilih semua yang benar* (`multi`, `answer: [indeks…]`), *urutkan* (`order`, `items` dalam urutan benar), *pasangkan* (`match`, `pairs: [[kiri, kanan], …]`), *isian kata* (`fill`, `answer: ['jawaban', 'sinonim']`), *kelompokkan* (`group`, `groups` + `items: [[butir, indeksKelompok], …]`), *lengkapi kalimat* (`cloze`, `text` dengan `[[benar|pengecoh|…]]`), dan *tantangan simulasi* (`sim`, `target: { label, min, max }` atau `{ label, equals }`, opsional `need`, wajib `solution`; `npm run check` memastikan solusinya mencapai target dan nilai awal belum). Setiap soal punya tombol **"Lihat di 3D"** yang mengatur model 3D sesuai kondisi soal, lalu menampilkan pembahasan setelah jawaban diperiksa.

| Bidang | Topik |
|---|---|
| Fisika | Kapal Feri & Hukum Archimedes · Suspensi Motor & Hukum Hooke · Pemanas Air & Kalor · Lensa Kamera HP & Kacamata |
| Kimia | pH Air Kolam & Pengenceran · Makanan Basi & Laju Reaksi (Q₁₀) · Ban & Tabung Gas: Hukum Gas Ideal |
| Biologi | Warna Bunga & Hukum Mendel · Gizi & Energi Tubuh (BMI, BMR) · Jantung & Zona Latihan |
| Teknik Roket | Max-Q: Tekanan Dinamis · Transfer Hohmann · Parasut Kapsul & Kecepatan Terminal · Hukum Kepler III |
| Coding & Cloud | Membuat Kode Mesin Penilai Otomatis · Konfigurasi & Deploy ke Vercel · Integrasi Google Sheets & Drive API · API Unduhan PDF Bertahap |
| Teknik Industri | Ergonomi Angkat Beban (NIOSH) · Kelayakan Investasi (NPV & Payback) · Lokasi Gudang (Pusat Gravitasi) · Keandalan Sistem Seri/Paralel · Program Linear Bauran Produk · Kurva Belajar · Hukum Little (WIP) · Penyusutan Aset · MRP & Struktur Produk |
| Teknik Listrik | Kapasitor: Lampu Kilat & Defibrilator · Faktor Daya & Listrik 3 Fasa · PLTA Bendungan (semua dengan Lab Rangkaian seret & sambung; percobaannya ada di `src/labs/`) |
| Ekonomi | Permintaan, Penawaran & Harga (mikro) · PDB, Inflasi & Multiplier (makro) |
| Pasar Keuangan | Memilih Aset Terbaik (rata-rata, σ, Sharpe, CAPM, CAGR) · Analisis Fundamental Saham (EPS, PER, PBV, ROE, DER, margin of safety) |
| Semikonduktor | Pembuatan Chip: Wafer, Die & Yield · Cara Kerja Transistor MOSFET · Fotolitografi |
| Keamanan Siber | Kekuatan Kata Sandi & Hashing · SQL Injection & Validasi Input · Audit Jaringan: Pemindaian Port & Firewall (semua dengan Lab Kode + uji keamanan otomatis) |

**Sejarah Dunia Singkat** berbeda dari bidang lain: isinya bacaan santai (tanpa simulasi 3D, rumus, atau hitungan) dengan soal pilihan ganda yang jawabannya ada di teks. Ada 8 bacaan: Kerajaan Awal Nusantara · Kesultanan Islam Nusantara · Kekaisaran Utsmani & Mughal · Asia Timur Bangkit · Kemerdekaan Amerika Latin & Afrika · Penemuan yang Mengubah Dunia · Organisasi Pergerakan Nasional · Sejarah Ekonomi Dunia Modern. Soalnya beragam (pilihan ganda, benar/salah, pasangkan, urutkan, isian, kelompokkan, kalimat rumpang). Setiap bacaan dilengkapi gambar asli (foto, lukisan, prasasti, dokumen) dari Wikimedia Commons berlisensi domain publik, CC0, CC BY, atau CC BY-SA. Gambar disimpan di `img/sejarah/`, dan kredit pembuat, lisensi, serta tautan sumbernya ada di `src/lib/figures-data.js` dan ditampilkan di bawah setiap gambar. Bacaan didefinisikan dengan `reading: true`, `period`, `minutes`, dan `article` (HTML) di `src/topics/sejarah-*.js`.

Setiap soal STEM berlabel **S / T / E / M**, dan setiap topik punya keempat jenis soal. Soal STEM tambahan untuk topik lama ada di `src/topics/stem-extra.js`.

Setiap topik berisi **maksimal 6 soal** (diperiksa oleh `npm run check`). Studi kasus Fisika, Kimia, Biologi, Teknik Roket, Teknik Industri, Teknik Listrik, dan Sejarah diganti dengan topik baru (id baru, sehingga progres lama tidak terbawa); `src/topics/soal-baru.js` saat ini kosong. Topik eksakta baru (rumus dan metode baru), masing-masing dengan 6 soal STEM. Setiap kali set itu diganti, isinya harus pengetahuan baru (bukan soal lama yang diulang) dan `PUTARAN` di `src/topics/index.js` dinaikkan, sehingga progres memakai kunci baru `<id>-v<PUTARAN>`. Bacaan Sejarah mendapat bagian baru (`extra`) yang ditempel di akhir bacaan, dan soalnya diambil dari bagian itu. Soal hitung Teknik Listrik menyebut rumus persis seperti di bagian "Rumus". Topik lain yang lebih dari 6 soal dipangkas; nomor asli soal disimpan di `q.pi` agar progres lama tetap cocok.

Soal yang sudah dijawab benar disembunyikan dari daftar soal (kotak centang *Sembunyikan soal yang sudah benar*, aktif secara bawaan), sehingga pengguna langsung melihat soal yang belum dikerjakan.

Di beranda, setiap bidang tampil sebagai dropdown yang bisa dibuka-tutup, dan kepala situs punya **Menu belajar** untuk lompat langsung ke topik mana pun.

Topik Coding & Cloud memakai studi kasus **Datmin Automation APP** (monitoring & simulasi keadilan penilaian Statistika 2): struktur kode, `vercel.json`, environment variable, service account Google, kuota API, dan pengunduhan PDF per potongan.

Setiap topik Coding & Cloud juga punya **Lab Kode**: IDE mini (nomor baris, pewarnaan sintaks, konsol, maksimal 100 baris) yang berisi potongan **kode asli** proyek penilaian otomatis, beserta tantangan untuk diubah dan dijalankan. Kode dijalankan di iframe sandbox tanpa akses jaringan. Server, Google API, dan tanda tangan RSA diganti tiruan. Kode lab ada di `src/labs/*.code.js` (dibuat dari sumber asli) dan `src/labs/*.js` (tantangan + server tiruan), sedangkan mesin IDE ada di `src/lib/ide.js`.

## Lab Rangkaian (Teknik Listrik)

Topik Teknik Listrik punya **Lab Rangkaian**: komponen (baterai, PLN 220 V, generator 11 kV, saklar, MCB/PMT, lampu, motor, trafo, saluran transmisi, modul step-down, ESP32, relay) diseret dari kotak komponen ke papan, lalu kabel ditarik dari terminal ke terminal (atau ketuk terminal pertama lalu terminal kedua). Setiap perubahan langsung disimulasikan dengan analisis nodal (`src/lib/circuit.js`): lampu menyala sesuai daya, motor berputar, MCB trip saat arus berlebih, lampu putus jika tegangannya terlalu tinggi, dan GPIO ESP32 memberi peringatan jika arusnya > 40 mA. Panel **Petunjuk wiring** mencentang sambungan yang sudah benar, tombol *Tunjukkan langkah berikutnya* menyorot terminal yang harus disambung, dan *Periksa rangkaian* menguji rangkaian dengan beberapa keadaan (saklar ON/OFF, perintah IoT ON/OFF, satu lampu putus). UI lab ada di `src/lib/wiring.js`; percobaan didefinisikan di properti `wiring` setiap topik. `npm run check` memastikan rangkaian contoh setiap percobaan lulus dan papan kosong gagal.

## Aturan soal

Setiap soal hitungan hanya boleh memakai rumus yang tercantum di `equations` topiknya (tampil di "Apa arti rumus ini?" dan "Rumus dan artinya"), termasuk konversi satuan dan rumus bantu seperti n = m/Mr.

## Akun Google & riwayat soal

- Frontend memakai **Google Identity Services** (tombol "Sign in with Google").
- `api/session.js` memverifikasi ID token Google lalu membuat cookie sesi HttpOnly bertanda tangan HMAC.
- `api/progress.js` menyimpan progres dan riwayat jawaban sebagai satu file JSON **privat** per akun di **Vercel Blob** (store `sams-lab-progress`).
- Progres lama di `localStorage` otomatis dipindahkan ke akun saat pertama kali masuk.

Variabel lingkungan di Vercel:

| Nama | Isi |
|---|---|
| `GOOGLE_CLIENT_ID` | OAuth Client ID (Web application) dari Google Cloud Console. Authorized JavaScript origin: `https://sains-lab-3d.vercel.app`. Selama belum diisi, aplikasi berjalan dalam mode tamu. |
| `BLOB_READ_WRITE_TOKEN` | Dibuat otomatis saat Blob store dihubungkan ke proyek. |
| `SESSION_SECRET` | Opsional. Jika kosong, kunci sesi diturunkan dari token Blob. |

## Menjalankan secara lokal

Situs statis tanpa langkah build (three.js dimuat dari CDN lewat import map), ditambah fungsi di folder `api/`.

```bash
npm install
npm run dev        # http://localhost:5173 · login lokal tanpa Google, progres disimpan di memori
npm run check      # validasi semua topik, soal, dan label STEM
```

## Deploy ke Vercel

1. Impor repositori ini di [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Other**. Build command: kosong. Output directory: `.` (root).
3. Klik **Deploy**. Setiap `git push` ke branch utama akan otomatis men-deploy ulang.

## Menambah atau memperbarui topik

Semua konten ada di `src/topics/`. Satu file berisi satu topik:

```js
export default {
  id: 'nama-topik',               // huruf kecil dan tanda hubung, dipakai di URL (#nama-topik)
  subject: 'fisika',              // fisika | kimia | biologi | aerospace | coding | industri | listrik | semikonduktor | siber | ekonomi | keuangan
  title: 'Judul Topik',
  tags: ['energi', 'industri'],   // sehari-hari | industri | energi | keberlanjutan | web | ekonomi
  summary: 'Ringkasan satu kalimat.',
  story: '<p>Cerita atau studi kasus (HTML).</p>',
  concept: 'Rumus utama (HTML)',
  conceptNote: 'Catatan tambahan.',
  equations: [                    // setiap rumus + artinya dalam bahasa mudah
    { f: 's = v · t', meaning: 'Jarak = kecepatan dikali waktu.', symbols: [['s', 'Jarak', 'm'], ['v', 'Kecepatan', 'm/s'], ['t', 'Waktu', 's']] },
  ],
  params: [{ key: 'v', label: 'Kecepatan', min: 0, max: 10, step: 0.1, value: 5, unit: 'm/s' }],
  compute(p) { return [{ label: 'Hasil', value: p.v * 2, unit: 'm', digits: 1, main: true }]; },
  view: { camera: [6, 4, 8], target: [0, 1, 0] },
  scene({ THREE, scene }) {
    // susun objek 3D di sini
    return { update(p, t, dt) { /* animasi per frame */ } };
  },
  questions: [
    { stem: 'M', type: 'num', kind: 'Hitung', prompt: '…', preset: { v: 3 }, answer: 6, tolerance: 0.02, unit: 'm', explain: '…' },
    { stem: 'S', type: 'mcq', kind: 'Konsep', prompt: '…', options: ['A', 'B'], answer: 1, explain: '…' },
  ],
};
```

Lalu daftarkan di `src/topics/index.js` dan jalankan `npm run check`. Fungsi bantu 3D (label, partikel, panah, material) tersedia di `src/lib/helpers.js`.

`npm run build:single` membuat `dist/standalone.html`, versi satu file yang bisa dibuka atau dibagikan tanpa server.

## Catatan

Angka memakai model yang disederhanakan untuk pembelajaran (misalnya faktor emisi jaringan 0,85 kg CO₂/kWh dan nilai kalor bawah bahan bakar). Progres soal disimpan per akun Google (atau di `localStorage` saat mode tamu).

## AI Journal (`#jurnal`)

- Pencarian memakai data terbuka OpenAlex langsung dari peramban, dengan DOAJ sebagai cadangan. **Nasional** = jurnal terbitan Indonesia yang terakreditasi SINTA 1–6. **Internasional** = terbitan luar Indonesia yang ada di DOAJ atau daftar jurnal Norwegia/Finlandia.
- `api/journal-pdf.js` mengambil PDF dari situs jurnal (login wajib, maksimal 40 MB, hanya berkas PDF, alamat jaringan internal ditolak). Penerbit yang menolak pengambilan otomatis dibuka di situsnya, lalu PDF bisa dibuka lewat tombol "Buka PDF".
- `api/journal-summary.js` meringkas dengan Claude (`claude-opus-5-6`). Setiap poin membawa kutipan persis; `src/lib/pdf-view.js` mencarinya di PDF untuk distabilo dan memberi tanda bila tidak ditemukan. Jurnal yang sama tidak ditagih dua kali.
- Tanpa kunci API, pengguna bisa menyalin perintah ke claude.ai lalu menempel jawabannya.

| Variabel | Wajib | Isi |
|---|---|---|
| `ANTHROPIC_API_KEY` | untuk ringkasan otomatis | Kunci dari Claude Console. Isi di Vercel → Settings → Environment Variables, lalu redeploy. Jangan ditulis di kode. |
| `AI_DAILY_LIMIT` | tidak | Batas ringkasan per akun per hari (bawaan 15). |
| `AI_ALLOWED_EMAILS` | tidak | Daftar email yang boleh memakai ringkasan AI, dipisah koma. Kosong = semua akun yang login. |

## Rumus acuan & kalkulator

Setiap soal `num` wajib punya rumus acuan di `src/lib/formula-map.js` (diperiksa `npm run check`). Kalkulator ada di `src/lib/calc.js` dan diuji `scripts/check-calc.mjs`.
