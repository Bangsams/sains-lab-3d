import { fig } from '../lib/figures.js';

export default {
  id: 'sejarah-utsmani-mughal',
  subject: 'sejarah',
  reading: true,
  fresh: true,
  title: 'Kekaisaran Utsmani & Mughal',
  period: '1299 – 1922',
  minutes: 4,
  tags: ['sejarah'],
  summary: 'Jatuhnya Konstantinopel, Süleyman sang pembuat hukum, toleransi Akbar, dan Taj Mahal sebagai monumen cinta.',
  article: `
    <h2>Kekaisaran Utsmani (Ottoman)</h2>
    <p>Sekitar tahun <strong>1299</strong>, seorang pemimpin suku Turki bernama <strong>Osman</strong> mendirikan kerajaan kecil di Anatolia (Turki sekarang). Namanya menjadi nama kekaisaran: <strong>Utsmani</strong> atau Ottoman. Kekaisaran ini bertahan lebih dari 600 tahun.</p>
    <p>Peristiwa terbesarnya terjadi pada <strong>1453</strong>, ketika <strong>Sultan Mehmed II</strong> (Al-Fatih) yang baru berusia 21 tahun menaklukkan <strong>Konstantinopel</strong>, ibu kota Kekaisaran Romawi Timur (Bizantium) yang telah berdiri seribu tahun. Ia memakai meriam raksasa dan bahkan memindahkan kapal lewat darat untuk melewati rantai penghalang pelabuhan. Kota itu kemudian dikenal sebagai <strong>Istanbul</strong>.</p>
    ${fig('hagia', 'Hagia Sophia di Istanbul. Dibangun sebagai gereja Bizantium, lalu dijadikan masjid setelah 1453.')}
    <p>Kejayaan puncak dicapai di bawah <strong>Sultan Süleyman (1520–1566)</strong>. Orang Eropa menjulukinya “yang Agung”, sedangkan rakyatnya menyebutnya <strong>Kanuni</strong>, artinya “pembuat hukum”, karena ia menyusun undang-undang untuk seluruh kekaisaran. Wilayah Utsmani membentang dari Eropa Tenggara, Timur Tengah, sampai Afrika Utara.</p>
    ${fig('suleyman', 'Potret Sultan Süleyman, lukisan bengkel Titian (sekitar 1530).')}
    <p>Kekaisaran melemah pada abad ke-19 dan kalah dalam Perang Dunia I. Kesultanan dihapus pada 1922, dan pada <strong>1923</strong> <strong>Mustafa Kemal Atatürk</strong> mendirikan Republik Turki.</p>
    <div class="fact"><strong>Tahukah kamu?</strong> Kesultanan Aceh pernah meminta bantuan Utsmani pada abad ke-16. Utsmani mengirim meriam dan ahli senjata untuk melawan Portugis.</div>

    <h2>Kekaisaran Mughal di India</h2>
    <p>Pada <strong>1526</strong>, <strong>Babur</strong>, keturunan Timur Lenk dan Jenghis Khan, menang dalam Pertempuran Panipat dan mendirikan <strong>Kekaisaran Mughal</strong> di India. Cucunya, <strong>Akbar (berkuasa 1556–1605)</strong>, dianggap kaisar terbesar. Akbar terkenal karena <strong>toleransi beragama</strong>: ia mengundang ulama, pendeta Hindu, Jain, dan Kristen untuk berdiskusi, serta menghapus pajak khusus bagi warga non-Muslim.</p>
    <p>Kaisar <strong>Shah Jahan</strong> membangun <strong>Taj Mahal</strong> di Agra sebagai makam istri tercintanya, <strong>Mumtaz Mahal</strong>. Pembangunannya memakan waktu sekitar 20 tahun dan melibatkan ribuan pekerja. Kini Taj Mahal menjadi salah satu bangunan paling terkenal di dunia. Mughal melemah pada abad ke-18 dan akhirnya digantikan kekuasaan Inggris pada 1857.</p>
    ${fig('tajmahal', 'Taj Mahal di Agra, India, makam Mumtaz Mahal yang dibangun Shah Jahan.')}`,
  questions: [
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Kota Konstantinopel yang ditaklukkan Mehmed II pada 1453 sekarang bernama…', options: ['Ankara', 'Istanbul', 'Kairo', 'Agra'], answer: 1, explain: 'Konstantinopel, ibu kota Bizantium, menjadi Istanbul.' },
    { type: 'fill', kind: 'Isian', prompt: 'Sultan Süleyman dijuluki rakyatnya “…”, artinya pembuat hukum.', answer: ['Kanuni', 'Kanunî'], explain: 'Ia menyusun undang-undang untuk seluruh kekaisaran.' },
    { type: 'group', kind: 'Kelompokkan', prompt: 'Kelompokkan tokoh berikut menurut kekaisarannya.', groups: ['Utsmani', 'Mughal'], items: [['Osman', 0], ['Mehmed II', 0], ['Süleyman', 0], ['Babur', 1], ['Akbar', 1], ['Shah Jahan', 1]], explain: 'Utsmani di Turki, Mughal di India.' },
    { type: 'tf', kind: 'Benar/Salah', prompt: 'Taj Mahal dibangun oleh Akbar sebagai istana pemerintahan.', answer: false, explain: 'Taj Mahal dibangun Shah Jahan sebagai makam istrinya, Mumtaz Mahal.' },
    { type: 'order', kind: 'Urutkan', prompt: 'Urutkan dari yang PALING AWAL.', items: ['Osman mendirikan kerajaan (±1299)', 'Jatuhnya Konstantinopel (1453)', 'Babur mendirikan Mughal (1526)', 'Republik Turki berdiri (1923)'], explain: '1299 → 1453 → 1526 → 1923.' },
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Apa yang membuat Kaisar Akbar terkenal menurut bacaan?', options: ['Membangun Taj Mahal', 'Toleransi beragama dan menghapus pajak khusus non-Muslim', 'Menaklukkan Konstantinopel', 'Mendirikan Republik Turki'], answer: 1, explain: 'Akbar mengundang tokoh berbagai agama untuk berdiskusi.' },
  ],
};
