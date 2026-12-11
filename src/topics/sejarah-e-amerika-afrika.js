import { fig, pair } from '../lib/figures.js';

export default {
  id: 'sejarah-amerika-afrika',
  subject: 'sejarah',
  reading: true,
  fresh: true,
  title: 'Kemerdekaan Amerika Latin & Afrika',
  period: '1791 – 1994',
  minutes: 4,
  tags: ['sejarah'],
  summary: 'Revolusi budak Haiti, Simón Bolívar sang pembebas, perebutan Afrika di Berlin, kemenangan Adwa, dan perjuangan Nelson Mandela.',
  article: `
    <h2>Haiti: revolusi para budak</h2>
    <p>Di pulau Hispaniola, Karibia, Prancis memiliki koloni gula terkaya di dunia bernama Saint-Domingue. Kekayaan itu dihasilkan ratusan ribu orang Afrika yang diperbudak. Pada <strong>1791</strong> mereka memberontak. Pemimpinnya, <strong>Toussaint Louverture</strong>, mantan budak yang cerdas dalam strategi perang. Setelah perjuangan panjang, <strong>Haiti merdeka pada 1804</strong>, menjadi negara pertama di dunia yang didirikan oleh bekas budak.</p>

    <h2>Simón Bolívar, sang pembebas</h2>
    <p>Di Amerika Selatan, sebagian besar wilayah dijajah Spanyol selama 300 tahun. <strong>Simón Bolívar</strong>, bangsawan kelahiran Venezuela, memimpin perang kemerdekaan yang membebaskan <strong>Venezuela, Kolombia, Ekuador, Peru, dan Bolivia</strong>. Negara Bolivia bahkan dinamai menurut namanya. Ia dijuluki <strong>El Libertador</strong> (Sang Pembebas). Bolívar bermimpi menyatukan Amerika Selatan menjadi satu negara besar, tetapi mimpi itu tidak terwujud.</p>
    ${pair(fig('toussaint', 'Toussaint Louverture, pemimpin revolusi Haiti.'), fig('bolivar', 'Simón Bolívar, lukisan José Gil de Castro (sekitar 1823).'))}

    <h2>Perebutan Afrika</h2>
    <p>Pada <strong>Konferensi Berlin (1884–1885)</strong>, negara-negara Eropa membagi-bagi benua Afrika di atas peta tanpa mengundang satu pun pemimpin Afrika. Garis batas ditarik lurus memotong suku dan kerajaan. Dalam 30 tahun, hampir seluruh Afrika dijajah.</p>
    <p>Hanya <strong>Ethiopia</strong> dan Liberia yang tetap merdeka. Ethiopia di bawah Kaisar Menelik II mengalahkan tentara Italia dalam <strong>Pertempuran Adwa (1896)</strong>, kemenangan yang menjadi kebanggaan seluruh Afrika.</p>
    ${fig('adwa', 'Lukisan tradisional Etiopia tentang Pertempuran Adwa, 1896.')}
    <div class="fact"><strong>Tahukah kamu?</strong> <strong>Konferensi Asia Afrika di Bandung (1955)</strong> memberi semangat bagi gerakan kemerdekaan Afrika. Dua tahun kemudian, <strong>Ghana (1957)</strong> menjadi negara pertama di Afrika sub-Sahara yang merdeka dari penjajah, dipimpin Kwame Nkrumah.</div>

    <h2>Mandela dan akhir apartheid</h2>
    <p>Di Afrika Selatan, pemerintah kulit putih menjalankan <strong>apartheid</strong>: pemisahan ras yang melarang warga kulit hitam memilih, tinggal di kawasan tertentu, atau bersekolah di sekolah yang sama. <strong>Nelson Mandela</strong> melawan sistem ini dan dipenjara selama <strong>27 tahun</strong>. Setelah dibebaskan pada 1990, ia memilih jalan rekonsiliasi, bukan balas dendam. Pada <strong>1994</strong>, dalam pemilu pertama untuk semua ras, Mandela terpilih sebagai presiden kulit hitam pertama Afrika Selatan.</p>
    ${fig('mandela', 'Nelson Mandela pada 1994, tahun ia menjadi presiden Afrika Selatan.')}`,
  questions: [
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Apa yang istimewa dari kemerdekaan Haiti pada 1804?', options: ['Negara pertama di Asia yang merdeka', 'Negara pertama di dunia yang didirikan oleh bekas budak', 'Negara pertama yang dijajah Prancis', 'Negara terbesar di Amerika'], answer: 1, explain: 'Revolusi dipimpin Toussaint Louverture, mantan budak.' },
    { type: 'multi', kind: 'Pilih semua', prompt: 'Pilih semua negara yang dibebaskan Simón Bolívar menurut bacaan.', options: ['Venezuela', 'Bolivia', 'Brasil', 'Peru', 'Meksiko'], answer: [0, 1, 3], explain: 'Bolívar membebaskan Venezuela, Kolombia, Ekuador, Peru, dan Bolivia. Brasil dan Meksiko merdeka lewat jalur lain.' },
    { type: 'tf', kind: 'Benar/Salah', prompt: 'Pemimpin-pemimpin Afrika diundang dalam Konferensi Berlin 1884–1885.', answer: false, explain: 'Tidak satu pun pemimpin Afrika diundang; benua mereka dibagi di atas peta oleh bangsa Eropa.' },
    { type: 'fill', kind: 'Isian', prompt: 'Ethiopia mengalahkan Italia dalam Pertempuran … (1896).', answer: ['Adwa', 'Adowa'], explain: 'Kemenangan Adwa membuat Ethiopia tetap merdeka.' },
    { type: 'order', kind: 'Urutkan', prompt: 'Urutkan dari yang PALING AWAL.', items: ['Kemerdekaan Haiti (1804)', 'Konferensi Berlin (1884–1885)', 'Kemerdekaan Ghana (1957)', 'Mandela menjadi presiden (1994)'], explain: '1804 → 1884 → 1957 → 1994.' },
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Apa sikap Nelson Mandela setelah keluar dari penjara?', options: ['Membalas dendam kepada pemerintah lama', 'Memilih rekonsiliasi dan pemilu untuk semua ras', 'Pindah ke luar negeri', 'Mendukung apartheid'], answer: 1, explain: 'Mandela memilih rekonsiliasi dan terpilih menjadi presiden pada 1994.' },
  ],
};
