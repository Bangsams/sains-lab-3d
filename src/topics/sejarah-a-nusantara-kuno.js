import { fig } from '../lib/figures.js';

export default {
  id: 'sejarah-nusantara-kuno',
  subject: 'sejarah',
  reading: true,
  fresh: true,
  title: 'Kerajaan Awal Nusantara: Kutai sampai Sriwijaya',
  period: 'abad ke-4 – 11 M',
  minutes: 4,
  tags: ['sejarah'],
  summary: 'Prasasti Yupa, telapak kaki Purnawarman, keadilan Ratu Shima, dan Sriwijaya sang penguasa Selat Malaka.',
  article: `
    <h2>Kutai: tulisan tertua di Nusantara</h2>
    <p>Sejarah Indonesia dalam arti tertulis dimulai di tepi Sungai Mahakam, Kalimantan Timur, sekitar <strong>abad ke-4 Masehi</strong>. Di sana ditemukan tujuh tiang batu yang disebut <strong>Yupa</strong>. Tulisannya memakai huruf <strong>Pallawa</strong> dan bahasa <strong>Sanskerta</strong> dari India. Yupa menceritakan Raja <strong>Mulawarman</strong> dari Kerajaan <strong>Kutai</strong> yang memberikan 20.000 ekor sapi kepada para brahmana. Dengan ditemukannya Yupa, Indonesia resmi memasuki masa sejarah.</p>
    ${fig('yupa', 'Prasasti-prasasti Yupa dari Kutai di Museum Nasional Indonesia, Jakarta.')}

    <h2>Tarumanegara: raja dan saluran air</h2>
    <p>Di Jawa Barat berdiri <strong>Tarumanegara</strong> pada abad ke-5. Raja terkenalnya <strong>Purnawarman</strong>. Di <strong>Prasasti Ciaruteun</strong> (Bogor) terpahat sepasang telapak kakinya, disamakan dengan telapak kaki Dewa Wisnu sebagai lambang kekuasaan. <strong>Prasasti Tugu</strong> (Jakarta Utara) mencatat pekerjaan besar: penggalian Sungai Gomati sepanjang kira-kira 11 km untuk pengairan dan pencegahan banjir. Jadi, proyek pengendalian banjir di Jakarta sudah ada sejak 1.500 tahun lalu!</p>
    ${fig('ciaruteun', 'Prasasti Ciaruteun di Bogor dengan pahatan sepasang telapak kaki Purnawarman.')}

    <h2>Kalingga: ratu yang adil</h2>
    <p>Catatan Tiongkok menyebut kerajaan <strong>Holing</strong> atau <strong>Kalingga</strong> di Jawa Tengah pada abad ke-7. Pemimpinnya <strong>Ratu Shima</strong> terkenal sangat tegas dan adil. Menurut kisahnya, sebuah kantong emas sengaja ditaruh di jalan dan tidak ada yang berani mengambilnya selama bertahun-tahun. Saat kaki putra mahkota tidak sengaja menyentuhnya, Ratu Shima tetap menjatuhkan hukuman.</p>
    <div class="fact"><strong>Tahukah kamu?</strong> Hampir semua kerajaan awal ini bercorak <strong>Hindu-Buddha</strong>, hasil hubungan dagang dengan India yang membawa agama, huruf, dan bahasa.</div>

    <h2>Sriwijaya: kerajaan maritim</h2>
    <p>Pada abad ke-7 muncul <strong>Sriwijaya</strong> yang berpusat di sekitar Palembang. <strong>Prasasti Kedukan Bukit</strong> (682 M) mencatat perjalanan suci rajanya. Sriwijaya menguasai <strong>Selat Malaka</strong>, jalur dagang tersibuk antara India dan Tiongkok, dan memungut pajak dari kapal-kapal yang lewat. Sriwijaya juga pusat belajar agama <strong>Buddha</strong>: biksu Tiongkok <strong>I-Tsing</strong> singgah di sana pada 671 M untuk belajar bahasa Sanskerta sebelum melanjutkan ke India.</p>
    ${fig('kedukan', 'Prasasti Kedukan Bukit (682 M), peninggalan Sriwijaya, di Museum Nasional Indonesia.')}
    <p>Kekuatan Sriwijaya melemah setelah diserang Kerajaan Chola dari India Selatan pada 1025 M. Meski begitu, Sriwijaya dikenang sebagai bukti bahwa Nusantara sejak dulu adalah bangsa pelaut yang menguasai perdagangan laut.</p>`,
  questions: [
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Peninggalan apa yang menandai Indonesia memasuki masa sejarah (mengenal tulisan)?', options: ['Candi Borobudur', 'Tujuh Yupa dari Kerajaan Kutai', 'Prasasti Kedukan Bukit', 'Kitab Negarakertagama'], answer: 1, explain: 'Yupa dari abad ke-4 adalah tulisan tertua yang ditemukan di Nusantara.' },
    { type: 'match', kind: 'Pasangkan', prompt: 'Pasangkan tokoh dengan kerajaannya.', pairs: [['Mulawarman', 'Kutai'], ['Purnawarman', 'Tarumanegara'], ['Ratu Shima', 'Kalingga']], explain: 'Mulawarman di Kalimantan Timur, Purnawarman di Jawa Barat, Ratu Shima di Jawa Tengah.' },
    { type: 'tf', kind: 'Benar/Salah', prompt: 'Prasasti Tugu mencatat penggalian saluran sungai untuk pengairan dan pencegahan banjir.', answer: true, explain: 'Sungai Gomati digali sepanjang kira-kira 11 km pada masa Purnawarman.' },
    { type: 'fill', kind: 'Isian', prompt: 'Selat yang dikuasai Sriwijaya sebagai jalur dagang India–Tiongkok adalah Selat …', answer: ['Malaka', 'Malacca'], explain: 'Sriwijaya memungut pajak dari kapal-kapal yang melewati Selat Malaka.' },
    { type: 'order', kind: 'Urutkan', prompt: 'Urutkan dari yang PALING AWAL.', items: ['Yupa Kutai (abad ke-4)', 'Prasasti Ciaruteun Tarumanegara (abad ke-5)', 'Prasasti Kedukan Bukit Sriwijaya (682 M)', 'Serangan Chola ke Sriwijaya (1025 M)'], explain: 'Kutai → Tarumanegara → Sriwijaya bangkit → Sriwijaya melemah.' },
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Mengapa biksu I-Tsing singgah di Sriwijaya?', options: ['Untuk berdagang lada', 'Untuk belajar bahasa Sanskerta dan agama Buddha sebelum ke India', 'Untuk menyerang Sriwijaya', 'Untuk membangun candi'], answer: 1, explain: 'Sriwijaya adalah pusat pembelajaran Buddha yang terkenal di Asia.' },
  ],
};
