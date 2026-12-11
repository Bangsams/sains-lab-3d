import { fig, pair } from '../lib/figures.js';

export default {
  id: 'sejarah-pergerakan-nasional',
  subject: 'sejarah',
  reading: true,
  fresh: true,
  title: 'Organisasi Pergerakan Nasional Indonesia',
  period: '1908 – 1928',
  minutes: 4,
  tags: ['sejarah'],
  summary: 'Budi Utomo, Sarekat Islam, Muhammadiyah, Taman Siswa, NU, PNI, dan Sumpah Pemuda: perjuangan lewat organisasi, sekolah, dan pena.',
  article: `
    <h2>Dari perlawanan daerah ke organisasi</h2>
    <p>Sebelum abad ke-20, perlawanan terhadap Belanda bersifat kedaerahan dan dipimpin raja atau ulama setempat, seperti Diponegoro dan Teuku Umar. Setelah Belanda menjalankan <strong>Politik Etis</strong> (1901) yang membuka sekolah bagi sebagian pribumi, muncul kaum terpelajar yang berjuang dengan cara baru: <strong>organisasi modern</strong>.</p>

    <h2>Budi Utomo dan Sarekat Islam</h2>
    <p><strong>Budi Utomo</strong> didirikan oleh pelajar STOVIA (sekolah dokter) di Batavia pada <strong>20 Mei 1908</strong>, terinspirasi oleh dr. Wahidin Sudirohusodo, dengan Sutomo sebagai ketua pertama. Tanggal ini diperingati sebagai <strong>Hari Kebangkitan Nasional</strong>.</p>
    <p><strong>Sarekat Islam</strong> (1912) berawal dari Sarekat Dagang Islam yang didirikan <strong>Haji Samanhudi</strong> untuk membela pedagang batik. Di bawah <strong>H.O.S. Tjokroaminoto</strong>, anggotanya mencapai ratusan ribu orang, menjadikannya organisasi massa terbesar saat itu. Rumah Tjokroaminoto di Surabaya menjadi tempat belajar tokoh-tokoh muda, termasuk Soekarno.</p>
    ${fig('tjokro', 'H.O.S. Tjokroaminoto, pemimpin Sarekat Islam.')}

    <h2>Pendidikan dan agama</h2>
    <p>Pada <strong>18 November 1912</strong>, <strong>K.H. Ahmad Dahlan</strong> mendirikan <strong>Muhammadiyah</strong> di Yogyakarta. Muhammadiyah membangun sekolah, rumah sakit, dan panti asuhan. <strong>Ki Hajar Dewantara</strong> mendirikan <strong>Taman Siswa</strong> pada <strong>3 Juli 1922</strong>, sekolah untuk rakyat biasa dengan semboyan <em>“Ing ngarsa sung tuladha, ing madya mangun karsa, tut wuri handayani”</em>. Hari lahir Ki Hajar, 2 Mei, kini diperingati sebagai Hari Pendidikan Nasional. Pada <strong>31 Januari 1926</strong>, <strong>K.H. Hasyim Asy'ari</strong> mendirikan <strong>Nahdlatul Ulama (NU)</strong> di Surabaya yang berakar di pesantren.</p>
    ${pair(fig('dahlan', 'K.H. Ahmad Dahlan, pendiri Muhammadiyah.'), fig('dewantara', 'Ki Hajar Dewantara berpidato di hadapan keluarga Taman Siswa.'))}

    <h2>Menuju satu bangsa</h2>
    <p><strong>Soekarno</strong> mendirikan <strong>Partai Nasional Indonesia (PNI)</strong> pada <strong>4 Juli 1927</strong> dengan tujuan tegas: Indonesia merdeka. Setahun kemudian, para pemuda dari Jong Java, Jong Sumatranen Bond, Jong Celebes, Jong Ambon, dan lainnya berkumpul di Batavia dan mengikrarkan <strong>Sumpah Pemuda (28 Oktober 1928)</strong>: satu tanah air, satu bangsa, dan menjunjung bahasa persatuan, bahasa Indonesia. Pada kongres itu pula lagu <strong>Indonesia Raya</strong> karya W.R. Supratman pertama kali diperdengarkan.</p>
    ${fig('sumpah', 'Naskah putusan Kongres Pemuda 27–28 Oktober 1928 yang memuat ikrar Sumpah Pemuda, dipajang di Museum Sumpah Pemuda, Jakarta.')}
    <div class="fact"><strong>Tahukah kamu?</strong> Organisasi pemuda sebelum 1928 masih bersifat kedaerahan (“Jong” berarti muda). Sumpah Pemuda mengubah semangat daerah menjadi semangat kebangsaan.</div>`,
  questions: [
    { type: 'match', kind: 'Pasangkan', prompt: 'Pasangkan organisasi dengan pendirinya.', pairs: [['Muhammadiyah', 'K.H. Ahmad Dahlan'], ['Taman Siswa', 'Ki Hajar Dewantara'], ['Nahdlatul Ulama', "K.H. Hasyim Asy'ari"], ['PNI', 'Soekarno']], explain: 'Muhammadiyah 1912, Taman Siswa 1922, NU 1926, PNI 1927.' },
    { type: 'fill', kind: 'Isian', prompt: 'Tanggal berdirinya Budi Utomo, 20 Mei, diperingati sebagai Hari … Nasional.', answer: ['Kebangkitan'], explain: 'Budi Utomo berdiri 20 Mei 1908.' },
    { type: 'order', kind: 'Urutkan', prompt: 'Urutkan dari yang PALING AWAL.', items: ['Budi Utomo (1908)', 'Taman Siswa (1922)', 'Nahdlatul Ulama (1926)', 'Sumpah Pemuda (1928)'], explain: '1908 → 1922 → 1926 → 1928.' },
    { type: 'tf', kind: 'Benar/Salah', prompt: 'Sarekat Islam berawal dari organisasi yang membela pedagang batik.', answer: true, explain: 'Sarekat Dagang Islam didirikan Haji Samanhudi.' },
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Apa beda utama perjuangan setelah 1908 dibandingkan sebelumnya?', options: ['Tidak ada perjuangan sama sekali', 'Berjuang lewat organisasi modern yang dipimpin kaum terpelajar, bukan perlawanan kedaerahan', 'Hanya lewat perang besar', 'Dipimpin oleh Belanda'], answer: 1, explain: 'Politik Etis melahirkan kaum terpelajar yang mendirikan organisasi.' },
    { type: 'cloze', kind: 'Kalimat rumpang', prompt: 'Lengkapi kalimat berikut.', text: 'Pada Sumpah Pemuda 1928, lagu [[Indonesia Raya|Bagimu Negeri]] karya [[W.R. Supratman|Ismail Marzuki]] pertama kali diperdengarkan.', explain: 'W.R. Supratman memainkan lagu itu dengan biola di Kongres Pemuda II.' },
  ],
};
