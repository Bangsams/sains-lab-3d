// Set soal (maksimal 6 per topik) yang menggantikan seluruh soal lama topik tersebut.
// Setiap kali set diganti, kunci progres naik (PUTARAN di index.js) dan isinya harus pengetahuan BARU,
// bukan soal lama yang diulang. Topik bacaan Sejarah juga mendapat bagian bacaan baru (`extra`).
// Aturan: soal hitungan hanya memakai rumus di `equations` topiknya. Tipe soal:
// mcq, num, tf, multi, order, match, fill (isian kata), group (kelompokkan), cloze (lengkapi kalimat [[benar|pengecoh]]),
// sim (tantangan simulasi: geser slider sampai keluaran mencapai target).

// Saat ini kosong: Teknik Listrik, Teknik Industri, dan Sejarah sudah diganti topik (studi kasus) baru.
export const BARU = {};
