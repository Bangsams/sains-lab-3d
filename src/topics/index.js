// Daftar topik. Untuk menambah topik baru: buat file di folder ini lalu tambahkan ke array di bawah.
import mesinPenilai from './mesin-penilai.js';
import deployVercel from './deploy-vercel.js';
import integrasiApi from './integrasi-api.js';
import unduhBertahap from './unduh-bertahap.js';
import fabrikasiWafer from './fabrikasi-wafer.js';
import transistorMosfet from './transistor-mosfet.js';
import fotolitografi from './fotolitografi.js';
import kataSandi from './kata-sandi.js';
import injeksiSql from './injeksi-sql.js';
import jaringanFirewall from './jaringan-firewall.js';
import keseimbanganPasar from './keseimbangan-pasar.js';
import pdbInflasi from './pdb-inflasi.js';
import pilihAset from './pilih-aset.js';
import analisisFundamental from './analisis-fundamental.js';
// Studi kasus Fisika, Kimia, Biologi, dan Teknik Roket (rumus dan metode baru)
import apungArchimedes from './apung-archimedes.js';
import pegasSuspensi from './pegas-suspensi.js';
import kalorPemanas from './kalor-pemanas.js';
import lensaKamera from './lensa-kamera.js';
import phAir from './ph-air.js';
import lajuReaksi from './laju-reaksi.js';
import gasIdeal from './gas-ideal.js';
import genetikaMendel from './genetika-mendel.js';
import giziEnergi from './gizi-energi.js';
import jantungOlahraga from './jantung-olahraga.js';
import maxQ from './max-q.js';
import transferHohmann from './transfer-hohmann.js';
import parasutKapsul from './parasut-kapsul.js';
import hukumKepler from './hukum-kepler.js';
import { LABELS, EXTRA } from './stem-extra.js';
import { BARU } from './soal-baru.js';
// Teknik Listrik: studi kasus baru (lab rangkaian lama tetap dipakai lewat src/labs)
import kapasitorKilat from './kapasitor-kilat.js';
import faktorDaya from './faktor-daya.js';
import pltaBendungan from './plta-bendungan.js';
// Teknik Industri: studi kasus baru
import angkatNiosh from './angkat-niosh.js';
import npvInvestasi from './npv-investasi.js';
import lokasiGudang from './lokasi-gudang.js';
import keandalanSistem from './keandalan-sistem.js';
import programLinear from './program-linear.js';
import kurvaBelajar from './kurva-belajar.js';
import hukumLittle from './hukum-little.js';
import penyusutanAset from './penyusutan-aset.js';
import mrpSepeda from './mrp-sepeda.js';
// Sejarah: bacaan santai (teks + soal pemahaman, tanpa hitungan)
import sejarahA from './sejarah-a-nusantara-kuno.js';
import sejarahB from './sejarah-b-kesultanan-islam.js';
import sejarahC from './sejarah-c-utsmani-mughal.js';
import sejarahD from './sejarah-d-asia-timur.js';
import sejarahE from './sejarah-e-amerika-afrika.js';
import sejarahF from './sejarah-f-sains-modern.js';
import sejarahG from './sejarah-g-pergerakan-nasional.js';
import sejarahH from './sejarah-h-ekonomi-dunia.js';

export const SUBJECTS = {
  fisika: { name: 'Fisika', short: 'FIS', icon: '⚡' },
  kimia: { name: 'Kimia', short: 'KIM', icon: '⚗️' },
  biologi: { name: 'Biologi', short: 'BIO', icon: '🌿' },
  aerospace: { name: 'Teknik Roket & Antariksa', short: 'AER', icon: '🚀' },
  coding: { name: 'Coding & Cloud', short: 'DEV', icon: '💻' },
  industri: { name: 'Teknik Industri', short: 'TI', icon: '🏭' },
  semikonduktor: { name: 'Semikonduktor & Chip', short: 'SEM', icon: '🔬' },
  siber: { name: 'Keamanan Siber', short: 'SIB', icon: '🛡️' },
  ekonomi: { name: 'Ekonomi Mikro & Makro', short: 'EKO', icon: '📈' },
  keuangan: { name: 'Pasar Keuangan & Investasi', short: 'FIN', icon: '💹' },
  listrik: { name: 'Teknik Listrik', short: 'LIS', icon: '🔌' },
  sejarah: { name: 'Sejarah Dunia Singkat', short: 'SEJ', icon: '🏛️' },
};

// Pengelompokan bidang untuk menu dropdown di beranda dan kepala situs.
export const GROUPS = [
  { name: 'Sains dasar', subjects: ['fisika', 'kimia', 'biologi'] },
  { name: 'Teknologi & rekayasa', subjects: ['aerospace', 'coding'] },
  { name: 'Teknik industri', subjects: ['industri'] },
  { name: 'Teknik listrik', subjects: ['listrik'] },
  { name: 'Ekonomi & keuangan', subjects: ['ekonomi', 'keuangan'] },
  { name: 'Semikonduktor', subjects: ['semikonduktor'] },
  { name: 'Keamanan siber', subjects: ['siber'] },
  { name: 'Sejarah dunia', subjects: ['sejarah'] },
];

// Setiap soal berlabel satu huruf STEM.
export const STEM = {
  S: { name: 'Sains' },
  T: { name: 'Teknologi' },
  E: { name: 'Engineering' },
  M: { name: 'Matematika' },
};

export const TAGS = {
  'sehari-hari': 'Kehidupan sehari-hari',
  industri: 'Industri',
  energi: 'Energi',
  keberlanjutan: 'Keberlanjutan',
  web: 'Aplikasi web',
  ekonomi: 'Ekonomi & keuangan',
  sejarah: 'Sejarah & peradaban',
};

const ALL = [
  apungArchimedes, pegasSuspensi, kalorPemanas, lensaKamera,
  phAir, lajuReaksi, gasIdeal,
  genetikaMendel, giziEnergi, jantungOlahraga,
  maxQ, transferHohmann, parasutKapsul, hukumKepler,
  mesinPenilai, deployVercel, integrasiApi, unduhBertahap,
  angkatNiosh, npvInvestasi, lokasiGudang, keandalanSistem, programLinear, kurvaBelajar, hukumLittle, penyusutanAset, mrpSepeda,
  kapasitorKilat, faktorDaya, pltaBendungan,
  keseimbanganPasar, pdbInflasi, pilihAset, analisisFundamental,
  fabrikasiWafer, transistorMosfet, fotolitografi,
  kataSandi, injeksiSql, jaringanFirewall,
  sejarahA, sejarahB, sejarahC, sejarahD, sejarahE, sejarahF, sejarahG, sejarahH,
];

// Soal lama diberi label STEM, lalu soal STEM tambahan ditaruh di belakang (indeks lama tetap).
for (const t of ALL) {
  const labels = LABELS[t.id] || [];
  t.questions = [
    ...t.questions.map((q, i) => ({ ...q, stem: q.stem || labels[i] })),
    ...(EXTRA[t.id] || []),
  ];
}

// Maksimal 6 soal per topik.
// - Topik di BARU mendapat 6 soal baru dan progressKey baru (`<id>-v<PUTARAN>`), jadi soal lama yang sudah dikerjakan hilang.
//   Naikkan PUTARAN setiap kali BARU diisi set soal (dan pengetahuan) yang baru.
// - Topik lain yang lebih dari 6 soal dipangkas; nomor asli soal disimpan di q.pi agar progres lama tetap cocok.
export const MAX_SOAL = 6;
export const PUTARAN = 5;
const KIND = { S: 'Konsep', T: 'Teknologi', E: 'Rekayasa', M: 'Hitung' };
for (const t of ALL) {
  const baru = BARU[t.id];
  if (baru) {
    if (baru.summary) t.summary = baru.summary;
    if (baru.beginner) t.beginner = true;
    t.newSet = PUTARAN; // ditampilkan sebagai label "Soal baru" di beranda
    if (baru.extra) { t.article += baru.extra; t.minutes += 2; }
    t.questions = baru.questions.map((q) => ({ kind: t.reading ? 'Pemahaman bacaan' : baru.beginner ? 'Dasar' : KIND[q.stem], preset: {}, ...q }));
    t.progressKey = `${t.id}-v${PUTARAN}`;
  } else if (t.questions.length > MAX_SOAL) {
    const qs = t.questions.map((q, i) => ({ ...q, pi: q.pi ?? i }));
    const keep = new Set();
    if (!t.reading) for (const k of ['S', 'T', 'E', 'M']) { const at = qs.findIndex((q) => q.stem === k); if (at >= 0) keep.add(at); }
    for (let i = 0; keep.size < MAX_SOAL && i < qs.length; i++) keep.add(i);
    t.questions = qs.filter((q, i) => keep.has(i));
  }
}

export const TOPICS = ALL;
