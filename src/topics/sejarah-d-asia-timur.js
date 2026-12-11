import { fig } from '../lib/figures.js';

export default {
  id: 'sejarah-asia-timur',
  subject: 'sejarah',
  reading: true,
  fresh: true,
  title: 'Asia Timur Bangkit: Tiongkok & Jepang',
  period: '1839 – 1953',
  minutes: 4,
  tags: ['sejarah'],
  summary: 'Perang Candu, Restorasi Meiji, Revolusi Xinhai, dan bagaimana Jepang serta Tiongkok menempuh jalan berbeda menuju modern.',
  article: `
    <h2>Tiongkok dan Perang Candu</h2>
    <p>Pada awal abad ke-19, Inggris membeli banyak teh dan sutra dari Tiongkok, tetapi Tiongkok tidak mau membeli barang Inggris. Untuk menyeimbangkan dagang, pedagang Inggris menyelundupkan <strong>candu (opium)</strong> dari India. Jutaan orang Tiongkok kecanduan. Ketika pejabat Tiongkok Lin Zexu memusnahkan candu, Inggris menyerang. Inilah <strong>Perang Candu (1839–1842)</strong>.</p>
    <p>Tiongkok kalah dan dipaksa menandatangani <strong>Perjanjian Nanjing (1842)</strong>: membuka pelabuhan bagi pedagang asing dan menyerahkan <strong>Hong Kong</strong> kepada Inggris. Hong Kong baru dikembalikan pada 1997. Orang Tiongkok menyebut masa ini “abad penghinaan”.</p>
    ${fig('nemesis', 'Kapal uap besi Inggris Nemesis menghancurkan kapal-kapal perang Tiongkok, 1841. Lukisan Edward Duncan (1843).')}

    <h2>Jepang memilih modernisasi</h2>
    <p>Jepang selama lebih dari 200 tahun menutup diri dari dunia luar. Pada 1853, kapal perang Amerika pimpinan Komodor <strong>Matthew Perry</strong> datang dan memaksa Jepang membuka pelabuhan. Melihat nasib Tiongkok, para pemimpin muda Jepang memutuskan belajar dari Barat secepat mungkin.</p>
    ${fig('perry', 'Cetakan kayu Jepang tahun 1854 yang menggambarkan kapal-kapal hitam dan Komodor Perry.')}
    <p>Pada <strong>1868</strong> kekuasaan dikembalikan kepada Kaisar dalam peristiwa <strong>Restorasi Meiji</strong>. Jepang mengirim pelajar ke Eropa dan Amerika, membangun rel kereta, pabrik, sekolah wajib, serta tentara modern. Hanya dalam 40 tahun, Jepang mengalahkan Rusia dalam perang 1904–1905, kemenangan pertama negara Asia atas kekuatan Eropa di zaman modern.</p>
    <div class="fact"><strong>Tahukah kamu?</strong> Kemenangan Jepang atas Rusia ikut membangkitkan semangat kaum terpelajar di Hindia Belanda bahwa bangsa Asia juga mampu maju.</div>

    <h2>Revolusi Xinhai dan Tiongkok baru</h2>
    <p>Dinasti Qing yang lemah akhirnya digulingkan oleh <strong>Revolusi Xinhai (1911)</strong>. Tokohnya, <strong>Sun Yat-sen</strong>, dikenal sebagai Bapak Tiongkok Modern. Pada 1912 berdiri <strong>Republik Tiongkok</strong>, mengakhiri lebih dari 2.000 tahun pemerintahan kaisar. Setelah perang saudara panjang, <strong>Mao Zedong</strong> memproklamasikan Republik Rakyat Tiongkok pada 1949.</p>
    ${fig('sunyatsen', 'Sun Yat-sen di Guangzhou, 1924.')}
    <p>Semenanjung Korea yang dijajah Jepang sejak 1910 dibagi dua setelah 1945. <strong>Perang Korea (1950–1953)</strong> berakhir dengan gencatan senjata, dan Korea Utara serta Korea Selatan masih terpisah sampai sekarang.</p>`,
  questions: [
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Apa pemicu utama Perang Candu?', options: ['Tiongkok menyerang India', 'Inggris menyelundupkan candu ke Tiongkok dan Tiongkok memusnahkannya', 'Jepang menyerang Tiongkok', 'Perebutan Korea'], answer: 1, explain: 'Inggris membalas ketika Lin Zexu memusnahkan candu selundupan.' },
    { type: 'cloze', kind: 'Kalimat rumpang', prompt: 'Lengkapi kalimat berikut.', text: 'Lewat Perjanjian [[Nanjing|Versailles]] tahun 1842, Tiongkok menyerahkan [[Hong Kong|Taiwan]] kepada Inggris.', explain: 'Hong Kong baru dikembalikan ke Tiongkok pada 1997.' },
    { type: 'tf', kind: 'Benar/Salah', prompt: 'Restorasi Meiji 1868 membuat Jepang membangun rel kereta, pabrik, dan sekolah modern.', answer: true, explain: 'Jepang belajar dari Barat secepat mungkin agar tidak bernasib seperti Tiongkok.' },
    { type: 'match', kind: 'Pasangkan', prompt: 'Pasangkan tokoh dengan perannya.', pairs: [['Matthew Perry', 'Memaksa Jepang membuka pelabuhan'], ['Sun Yat-sen', 'Bapak Tiongkok Modern'], ['Mao Zedong', 'Memproklamasikan Republik Rakyat Tiongkok']], explain: 'Perry (1853), Sun Yat-sen (1911), Mao (1949).' },
    { type: 'order', kind: 'Urutkan', prompt: 'Urutkan dari yang PALING AWAL.', items: ['Perang Candu dimulai (1839)', 'Restorasi Meiji (1868)', 'Revolusi Xinhai (1911)', 'Republik Rakyat Tiongkok (1949)'], explain: '1839 → 1868 → 1911 → 1949.' },
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Mengapa kemenangan Jepang atas Rusia (1904–1905) dianggap penting bagi bangsa Asia?', options: ['Karena Jepang mendapat Hong Kong', 'Karena itu kemenangan pertama negara Asia atas kekuatan Eropa di zaman modern', 'Karena Rusia menjadi bagian Jepang', 'Karena perang itu terjadi di Indonesia'], answer: 1, explain: 'Kemenangan ini membangkitkan semangat bangsa-bangsa Asia, termasuk kaum terpelajar di Hindia Belanda.' },
  ],
};
