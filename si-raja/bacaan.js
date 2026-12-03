/*
 * Bank bacaan Game Si Raja (Simak, Rangkum, Jawab) — SD N Bugangin.
 * Semua bacaan dan soal ditulis khusus untuk sekolah ini (orisinal). Nama tokoh dan tempat rekaan.
 *
 * Bentuk satu bacaan:
 *   { id, fase: 'A'|'B'|'C', minggu, judul, teks: ['paragraf 1', 'paragraf 2'],
 *     soal: [{ jenis: 'Siapa'|'Apa'|'Di mana'|'Kapan'|'Mengapa'|'Bagaimana', tanya, jawab, kutip }] }
 * "kutip" = potongan kalimat di bacaan yang ditandai stabilo saat pembahasan (harus sama persis dengan teks).
 * Fase A: 1 kalimat, 4 soal. Fase B: 2–4 kalimat, 5 soal. Fase C: 1–2 paragraf, 6 soal (boleh Mengapa/Bagaimana).
 */
window.BACAAN_SIRAJA = [
  {
    id: 'A-01-1', fase: 'A', minggu: 1, judul: 'Dina dan Bunga Mawar',
    teks: ['Pagi ini, Dina menyiram bunga mawar di halaman rumah.'],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang menyiram bunga?', jawab: 'Dina', kutip: 'Dina' },
      { jenis: 'Apa', tanya: 'Apa yang disiram Dina?', jawab: 'Bunga mawar', kutip: 'bunga mawar' },
      { jenis: 'Kapan', tanya: 'Kapan Dina menyiram bunga?', jawab: 'Pagi ini', kutip: 'Pagi ini' },
      { jenis: 'Di mana', tanya: 'Di mana bunga mawar itu?', jawab: 'Di halaman rumah', kutip: 'di halaman rumah' }
    ]
  },
  {
    id: 'B-01-1', fase: 'B', minggu: 1, judul: 'Ke Pasar dengan Tas Kain',
    teks: ['Hari Sabtu, Raka dan ayahnya pergi ke pasar dekat alun-alun. Mereka membeli sayur bayam dan ikan bandeng untuk makan siang. Raka membawa tas kain dari rumah supaya tidak memakai kantong plastik.'],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang pergi ke pasar?', jawab: 'Raka dan ayahnya', kutip: 'Raka dan ayahnya' },
      { jenis: 'Kapan', tanya: 'Kapan mereka pergi ke pasar?', jawab: 'Hari Sabtu', kutip: 'Hari Sabtu' },
      { jenis: 'Di mana', tanya: 'Di mana letak pasar itu?', jawab: 'Dekat alun-alun', kutip: 'dekat alun-alun' },
      { jenis: 'Apa', tanya: 'Apa saja yang mereka beli?', jawab: 'Sayur bayam dan ikan bandeng', kutip: 'sayur bayam dan ikan bandeng' },
      { jenis: 'Apa', tanya: 'Apa yang dibawa Raka dari rumah?', jawab: 'Tas kain', kutip: 'tas kain' }
    ]
  },
  {
    id: 'C-01-1', fase: 'C', minggu: 1, judul: 'Kerja Bakti Sebelum Musim Hujan',
    teks: [
      'Minggu pagi, warga Desa Sumbersari bergotong royong membersihkan saluran air di sepanjang jalan desa. Kegiatan itu dilakukan karena musim hujan sudah dekat. Tahun lalu, saluran yang tersumbat sampah membuat air meluap ke halaman rumah warga.',
      'Pak Kepala Desa membagi warga menjadi tiga kelompok. Kelompok pertama mengangkat lumpur, kelompok kedua mengumpulkan sampah plastik, dan kelompok ketiga menanam pohon di tepi saluran. Anak-anak ikut membantu dengan membawakan air minum. Setelah selesai, saluran menjadi bersih dan air dapat mengalir dengan lancar.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan warga desa bergotong royong?', jawab: 'Minggu pagi', kutip: 'Minggu pagi' },
      { jenis: 'Apa', tanya: 'Apa yang dibersihkan warga?', jawab: 'Saluran air di sepanjang jalan desa', kutip: 'saluran air di sepanjang jalan desa' },
      { jenis: 'Mengapa', tanya: 'Mengapa kerja bakti dilakukan saat itu?', jawab: 'Karena musim hujan sudah dekat', kutip: 'karena musim hujan sudah dekat' },
      { jenis: 'Siapa', tanya: 'Siapa yang membagi warga menjadi beberapa kelompok?', jawab: 'Pak Kepala Desa', kutip: 'Pak Kepala Desa' },
      { jenis: 'Bagaimana', tanya: 'Bagaimana cara anak-anak ikut membantu?', jawab: 'Dengan membawakan air minum', kutip: 'membawakan air minum' },
      { jenis: 'Apa', tanya: 'Apa hasil kerja bakti itu?', jawab: 'Saluran menjadi bersih dan air dapat mengalir dengan lancar', kutip: 'saluran menjadi bersih dan air dapat mengalir dengan lancar' }
    ]
  }
];
