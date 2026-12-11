import { fig, pair } from '../lib/figures.js';

export default {
  id: 'sejarah-ekonomi-dunia',
  subject: 'sejarah',
  reading: true,
  fresh: true,
  title: 'Sejarah Ekonomi Dunia Modern',
  period: '1929 – 2008',
  minutes: 4,
  tags: ['sejarah'],
  summary: 'Depresi Besar, Bretton Woods, Marshall Plan, OPEC dan krisis minyak, ASEAN, WTO, euro, sampai krisis keuangan 2008.',
  article: `
    <h2>Depresi Besar</h2>
    <p>Pada Oktober <strong>1929</strong>, harga saham di bursa New York anjlok. Bank-bank bangkrut, pabrik tutup, dan di Amerika seperempat pekerja kehilangan pekerjaan. Krisis ini menyebar ke seluruh dunia dan disebut <strong>Depresi Besar</strong> (Malaise). Di Hindia Belanda, harga gula dan karet jatuh sehingga petani dan buruh perkebunan sangat menderita.</p>
    ${pair(fig('wallstreet', 'Kerumunan di depan Bursa Efek New York saat saham anjlok, Oktober 1929.'), fig('migrant', '“Migrant Mother”: ibu pekerja tani miskin di California pada masa Depresi Besar. Foto Dorothea Lange, 1936.'))}

    <h2>Menata dunia setelah perang</h2>
    <p>Agar krisis seperti itu tidak terulang, wakil 44 negara bertemu di <strong>Bretton Woods</strong>, Amerika, pada <strong>1944</strong>. Mereka mendirikan <strong>IMF</strong> (Dana Moneter Internasional) untuk menjaga kestabilan mata uang dan <strong>Bank Dunia</strong> untuk membiayai pembangunan. Nilai dolar Amerika dikaitkan dengan emas, dan mata uang lain dikaitkan dengan dolar.</p>
    ${fig('brettonwoods', 'Gold Room di Hotel Mount Washington, Bretton Woods, tempat perjanjian 1944 ditandatangani.')}
    <p>Eropa yang hancur akibat Perang Dunia II dibangun kembali lewat <strong>Marshall Plan (1948)</strong>, bantuan Amerika senilai sekitar 13 miliar dolar. Dalam beberapa tahun, ekonomi Eropa Barat pulih dengan cepat.</p>

    <h2>Minyak dan kerja sama kawasan</h2>
    <p>Negara-negara penghasil minyak mendirikan <strong>OPEC</strong> di Baghdad pada <strong>1960</strong> agar bisa menentukan harga minyak bersama. Indonesia bergabung pada 1962. Pada <strong>1973</strong>, negara-negara Arab menghentikan ekspor minyak ke negara pendukung Israel. Harga minyak naik empat kali lipat: inilah <strong>krisis minyak</strong>. Indonesia sebagai pengekspor minyak justru mendapat “bonanza minyak” yang membiayai pembangunan sekolah dan jalan.</p>
    <p>Di Asia Tenggara, lima negara (<strong>Indonesia, Malaysia, Filipina, Singapura, dan Thailand</strong>) mendirikan <strong>ASEAN</strong> melalui Deklarasi Bangkok pada <strong>8 Agustus 1967</strong>.</p>

    <h2>Globalisasi dan krisis</h2>
    <p><strong>WTO</strong> (Organisasi Perdagangan Dunia) berdiri pada <strong>1995</strong> untuk mengatur perdagangan antarnegara. Pada <strong>1999</strong>, sebelas negara Eropa mulai memakai mata uang bersama, <strong>euro</strong>; uang kertas dan koinnya beredar sejak 2002.</p>
    <p>Dunia juga mengalami krisis: <strong>krisis moneter Asia 1997–1998</strong> membuat rupiah jatuh dari sekitar Rp 2.500 menjadi lebih dari Rp 15.000 per dolar. Pada <strong>2008</strong>, runtuhnya bank Lehman Brothers akibat kredit perumahan macet di Amerika memicu <strong>krisis keuangan global</strong>.</p>
    <div class="fact"><strong>Tahukah kamu?</strong> Sistem dolar-emas Bretton Woods berakhir pada 1971 ketika Amerika berhenti menukar dolar dengan emas. Sejak itu nilai mata uang dunia ditentukan pasar.</div>`,
  questions: [
    { type: 'mcq', kind: 'Pemahaman bacaan', prompt: 'Lembaga apa yang didirikan dalam pertemuan Bretton Woods 1944?', options: ['OPEC dan ASEAN', 'IMF dan Bank Dunia', 'WTO dan euro', 'PBB dan NATO'], answer: 1, explain: 'IMF menjaga kestabilan mata uang; Bank Dunia membiayai pembangunan.' },
    { type: 'multi', kind: 'Pilih semua', prompt: 'Pilih semua negara pendiri ASEAN.', options: ['Indonesia', 'Vietnam', 'Singapura', 'Thailand', 'Brunei'], answer: [0, 2, 3], explain: 'Pendirinya Indonesia, Malaysia, Filipina, Singapura, dan Thailand. Vietnam dan Brunei bergabung kemudian.' },
    { type: 'order', kind: 'Urutkan', prompt: 'Urutkan dari yang PALING AWAL.', items: ['Depresi Besar (1929)', 'Marshall Plan (1948)', 'Krisis minyak (1973)', 'WTO berdiri (1995)'], explain: '1929 → 1948 → 1973 → 1995.' },
    { type: 'tf', kind: 'Benar/Salah', prompt: 'Krisis minyak 1973 merugikan Indonesia karena Indonesia pengimpor minyak.', answer: false, explain: 'Saat itu Indonesia pengekspor minyak sehingga justru mendapat “bonanza minyak”.' },
    { type: 'fill', kind: 'Isian', prompt: 'Bantuan Amerika untuk membangun kembali Eropa pada 1948 disebut … Plan.', answer: ['Marshall'], explain: 'Marshall Plan bernilai sekitar 13 miliar dolar.' },
    { type: 'group', kind: 'Kelompokkan', prompt: 'Kelompokkan peristiwa berikut.', groups: ['Krisis ekonomi', 'Kerja sama / lembaga ekonomi'], items: [['Depresi Besar 1929', 0], ['Krisis moneter Asia 1997', 0], ['Krisis keuangan 2008', 0], ['Bretton Woods 1944', 1], ['ASEAN 1967', 1], ['WTO 1995', 1]], explain: 'Kerja sama dan lembaga ekonomi dibentuk antara lain untuk mencegah dan meredam krisis.' },
  ],
};
