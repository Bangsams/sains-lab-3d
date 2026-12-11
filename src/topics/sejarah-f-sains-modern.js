import { fig } from '../lib/figures.js';

export default {
  id: 'sejarah-sains-modern',
  subject: 'sejarah',
  reading: true,
  fresh: true,
  title: 'Penemuan yang Mengubah Dunia',
  period: '1858 – 1928',
  minutes: 4,
  tags: ['sejarah'],
  summary: 'Darwin dan Wallace dari Maluku, vaksin Pasteur, dua Nobel Marie Curie, pesawat Wright bersaudara, Einstein, dan penisilin.',
  article: `
    <h2>Evolusi: surat dari Ternate</h2>
    <p>Naturalis Inggris <strong>Charles Darwin</strong> berlayar dengan kapal <em>Beagle</em> dan mengamati burung-burung di Kepulauan Galápagos yang paruhnya berbeda-beda di setiap pulau. Ia menyimpulkan bahwa makhluk hidup berubah perlahan melalui <strong>seleksi alam</strong>.</p>
    <p>Pada saat yang hampir sama, <strong>Alfred Russel Wallace</strong> sedang meneliti di Nusantara. Dari <strong>Ternate</strong> pada 1858 ia mengirim surat kepada Darwin berisi gagasan yang sama. Gagasan keduanya diumumkan bersama, lalu Darwin menerbitkan buku <strong><em>On the Origin of Species</em> (1859)</strong>. Wallace juga menemukan garis batas hewan Asia dan Australia di Indonesia, yang kini disebut <strong>Garis Wallace</strong>.</p>
    ${fig('darwin', 'Charles Darwin difoto Julia Margaret Cameron, sekitar 1868.')}

    <h2>Melawan kuman</h2>
    <p>Ilmuwan Prancis <strong>Louis Pasteur</strong> membuktikan bahwa banyak penyakit dan pembusukan disebabkan <strong>mikroba</strong>. Ia menemukan <strong>pasteurisasi</strong>, yaitu memanaskan susu secukupnya untuk membunuh kuman, dan pada 1885 berhasil menyelamatkan anak yang digigit anjing gila dengan <strong>vaksin rabies</strong>. Pada <strong>1928</strong>, <strong>Alexander Fleming</strong> secara tidak sengaja menemukan <strong>penisilin</strong> dari jamur yang mengontaminasi cawan bakterinya, antibiotik pertama yang menyelamatkan jutaan nyawa.</p>

    <h2>Marie Curie</h2>
    <p><strong>Marie Curie</strong>, ilmuwan kelahiran Polandia, meneliti <strong>radioaktivitas</strong> dan menemukan unsur polonium dan radium. Ia menjadi perempuan pertama penerima Nobel (<strong>Fisika, 1903</strong>) dan satu-satunya orang yang memenangi Nobel di dua bidang sains berbeda (<strong>Kimia, 1911</strong>).</p>
    ${fig('curie', 'Marie Curie, sekitar 1920.')}

    <h2>1903 dan 1905: terbang dan relativitas</h2>
    <p>Pada <strong>17 Desember 1903</strong>, <strong>Wright bersaudara</strong> (Orville dan Wilbur), pemilik toko sepeda di Amerika, menerbangkan pesawat bermesin pertama di Kitty Hawk. Penerbangan pertama hanya 12 detik sejauh 37 meter, tetapi membuka zaman penerbangan.</p>
    ${fig('wright', 'Penerbangan pertama Wright Flyer, 17 Desember 1903, di Kitty Hawk. Orville di kemudi, Wilbur berlari di samping.')}
    <p>Dua tahun kemudian, pegawai kantor paten berusia 26 tahun, <strong>Albert Einstein</strong>, menerbitkan empat makalah pada <strong>1905</strong>, termasuk <strong>teori relativitas khusus</strong> dengan rumus terkenal <strong>E = mc²</strong>. Tahun itu disebut “tahun keajaiban” fisika.</p>
    ${fig('einstein', 'Albert Einstein pada 1921, difoto Ferdinand Schmutzer.')}
    <div class="fact"><strong>Tahukah kamu?</strong> Einstein menerima Nobel 1921 bukan untuk relativitas, melainkan untuk penjelasan efek fotolistrik, dasar teknologi panel surya dan kamera digital.</div>`,
  questions: [
    { type: 'match', kind: 'Pasangkan', prompt: 'Pasangkan ilmuwan dengan penemuannya.', pairs: [['Louis Pasteur', 'Vaksin rabies dan pasteurisasi'], ['Alexander Fleming', 'Penisilin'], ['Marie Curie', 'Radium dan polonium'], ['Albert Einstein', 'Teori relativitas khusus']], explain: 'Pasteur (1885), Fleming (1928), Curie (1898–1911), Einstein (1905).' },
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Dari kota mana Wallace mengirim surat tentang seleksi alam kepada Darwin?', options: ['London', 'Ternate', 'Galápagos', 'Paris'], answer: 1, explain: 'Wallace sedang meneliti di Nusantara dan mengirim surat dari Ternate pada 1858.' },
    { type: 'tf', kind: 'Benar/Salah', prompt: 'Marie Curie adalah satu-satunya orang yang memenangi Nobel di dua bidang sains berbeda.', answer: true, explain: 'Fisika 1903 dan Kimia 1911.' },
    { type: 'cloze', kind: 'Kalimat rumpang', prompt: 'Lengkapi kalimat berikut.', text: 'Penerbangan pertama Wright bersaudara pada [[1903|1923]] hanya berlangsung [[12 detik|12 menit]].', explain: '17 Desember 1903 di Kitty Hawk, sejauh 37 meter.' },
    { type: 'order', kind: 'Urutkan', prompt: 'Urutkan dari yang PALING AWAL.', items: ['Origin of Species terbit (1859)', 'Vaksin rabies Pasteur (1885)', 'Pesawat Wright terbang (1903)', 'Penisilin ditemukan (1928)'], explain: '1859 → 1885 → 1903 → 1928.' },
    { type: 'fill', kind: 'Isian', prompt: 'Garis batas hewan Asia dan Australia di Indonesia disebut Garis …', answer: ['Wallace'], explain: 'Dinamai menurut Alfred Russel Wallace.' },
  ],
};
