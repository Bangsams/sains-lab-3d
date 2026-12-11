import { fig } from '../lib/figures.js';

export default {
  id: 'sejarah-kesultanan-islam',
  subject: 'sejarah',
  reading: true,
  fresh: true,
  title: 'Kesultanan Islam Nusantara',
  period: 'abad ke-13 – 17',
  minutes: 4,
  tags: ['sejarah'],
  summary: 'Samudra Pasai, Demak dan Walisongo, kejayaan Aceh, Sultan Baabullah, dan Sultan Hasanuddin melawan VOC.',
  article: `
    <h2>Islam datang lewat perdagangan</h2>
    <p>Islam masuk ke Nusantara terutama melalui <strong>pedagang</strong> dari Gujarat (India), Arab, dan Persia yang singgah di pelabuhan-pelabuhan. Mereka berdagang, menikah dengan penduduk setempat, dan berdakwah dengan damai. Kerajaan Islam pertama yang dikenal adalah <strong>Samudra Pasai</strong> di Aceh. Batu nisan rajanya, <strong>Sultan Malik as-Saleh</strong>, bertahun 1297 M.</p>

    <h2>Demak dan Walisongo</h2>
    <p>Di Jawa, <strong>Kesultanan Demak</strong> berdiri pada akhir abad ke-15 dengan raja pertama <strong>Raden Patah</strong>. Penyebaran Islam di Jawa dikenal lewat <strong>Walisongo</strong> (sembilan wali). Mereka memakai budaya setempat: Sunan Kalijaga berdakwah lewat <strong>wayang</strong> dan tembang, Sunan Bonang lewat gamelan. <strong>Masjid Agung Demak</strong> konon dibangun bersama para wali; salah satu tiangnya disebut <em>saka tatal</em> karena tersusun dari serpihan kayu.</p>
    ${fig('demak', 'Masjid Agung Demak, salah satu masjid tertua di Jawa, dengan atap tumpang bersusun tiga.')}

    <h2>Aceh, sang serambi Mekah</h2>
    <p>Setelah Portugis merebut Malaka pada 1511, banyak pedagang Muslim pindah ke <strong>Aceh</strong>. Kesultanan Aceh mencapai puncak kejayaan di bawah <strong>Sultan Iskandar Muda (1607–1636)</strong>. Aceh menguasai perdagangan <strong>lada</strong> dan menjalin hubungan dengan Kesultanan Utsmani di Turki.</p>
    ${fig('baiturrahman', 'Masjid Raya Baiturrahman di Banda Aceh, sekitar 1905. Foto C.J. Kleingrothe.')}

    <h2>Maluku dan Makassar melawan penjajah</h2>
    <p>Rempah-rempah Maluku (cengkih dan pala) diperebutkan bangsa Eropa. <strong>Sultan Baabullah</strong> dari Ternate berhasil <strong>mengusir Portugis</strong> dari Ternate pada 1575. Di Sulawesi Selatan, <strong>Kesultanan Gowa-Tallo</strong> menjadi pelabuhan bebas yang ramai di Makassar. <strong>Sultan Hasanuddin</strong> menentang monopoli dagang VOC dengan gigih sehingga dijuluki <strong>“Ayam Jantan dari Timur”</strong>. Setelah perang panjang, Gowa terpaksa menandatangani <strong>Perjanjian Bongaya (1667)</strong> yang sangat merugikan.</p>
    <div class="fact"><strong>Tahukah kamu?</strong> Hikayat, syair, dan huruf <strong>Arab-Melayu (Jawi)</strong> berkembang pesat pada masa kesultanan. Bahasa Melayu sebagai bahasa dagang inilah cikal bakal bahasa Indonesia.</div>`,
  questions: [
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Menurut bacaan, melalui jalur apa Islam terutama masuk ke Nusantara?', options: ['Penaklukan militer', 'Perdagangan, pernikahan, dan dakwah damai', 'Perintah VOC', 'Siaran radio'], answer: 1, explain: 'Pedagang Gujarat, Arab, dan Persia singgah di pelabuhan dan menyebarkan Islam dengan damai.' },
    { type: 'match', kind: 'Pasangkan', prompt: 'Pasangkan sultan dengan peristiwanya.', pairs: [['Sultan Iskandar Muda', 'Puncak kejayaan Aceh'], ['Sultan Baabullah', 'Mengusir Portugis dari Ternate'], ['Sultan Hasanuddin', 'Perjanjian Bongaya']], explain: 'Ketiganya tokoh besar dari Aceh, Ternate, dan Gowa.' },
    { type: 'tf', kind: 'Benar/Salah', prompt: 'Sunan Kalijaga menyebarkan Islam memakai wayang dan tembang.', answer: true, explain: 'Walisongo memakai budaya setempat agar ajaran mudah diterima.' },
    { type: 'fill', kind: 'Isian', prompt: 'Julukan Sultan Hasanuddin adalah “Ayam Jantan dari …”', answer: ['Timur'], explain: 'Julukan ini diberikan karena keberaniannya melawan VOC.' },
    { type: 'order', kind: 'Urutkan', prompt: 'Urutkan peristiwa dari yang PALING AWAL.', items: ['Nisan Sultan Malik as-Saleh (1297)', 'Portugis merebut Malaka (1511)', 'Baabullah mengusir Portugis dari Ternate (1575)', 'Perjanjian Bongaya (1667)'], explain: '1297 → 1511 → 1575 → 1667.' },
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Mengapa Aceh menjadi ramai setelah 1511?', options: ['Karena ditemukan emas', 'Karena pedagang Muslim pindah dari Malaka yang direbut Portugis', 'Karena VOC membangun pelabuhan di sana', 'Karena gunung meletus'], answer: 1, explain: 'Jatuhnya Malaka ke Portugis memindahkan arus dagang ke Aceh.' },
  ],
};
