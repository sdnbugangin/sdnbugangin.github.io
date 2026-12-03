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
    teks: [
      'Pagi ini, Dina menyiram bunga mawar di halaman rumah.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang menyiram bunga?', jawab: 'Dina', kutip: 'Dina' },
      { jenis: 'Apa', tanya: 'Apa yang disiram Dina?', jawab: 'Bunga mawar', kutip: 'bunga mawar' },
      { jenis: 'Kapan', tanya: 'Kapan Dina menyiram bunga?', jawab: 'Pagi ini', kutip: 'Pagi ini' },
      { jenis: 'Di mana', tanya: 'Di mana bunga mawar itu?', jawab: 'Di halaman rumah', kutip: 'di halaman rumah' }
    ]
  },
  {
    id: 'A-01-2', fase: 'A', minggu: 1, judul: 'Kucing Bimo',
    teks: [
      'Sore hari, Bimo memberi makan kucingnya di dapur.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang memberi makan kucing?', jawab: 'Bimo', kutip: 'Bimo' },
      { jenis: 'Apa', tanya: 'Apa yang diberi makan Bimo?', jawab: 'Kucingnya', kutip: 'kucingnya' },
      { jenis: 'Kapan', tanya: 'Kapan Bimo memberi makan kucing?', jawab: 'Sore hari', kutip: 'Sore hari' },
      { jenis: 'Di mana', tanya: 'Di mana Bimo memberi makan kucing?', jawab: 'Di dapur', kutip: 'di dapur' }
    ]
  },
  {
    id: 'A-01-3', fase: 'A', minggu: 1, judul: 'Bersepeda ke Sekolah',
    teks: [
      'Setiap pagi, Sari berangkat ke sekolah naik sepeda bersama kakaknya.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang berangkat ke sekolah?', jawab: 'Sari', kutip: 'Sari' },
      { jenis: 'Kapan', tanya: 'Kapan Sari berangkat ke sekolah?', jawab: 'Setiap pagi', kutip: 'Setiap pagi' },
      { jenis: 'Apa', tanya: 'Sari naik apa ke sekolah?', jawab: 'Sepeda', kutip: 'naik sepeda' },
      { jenis: 'Siapa', tanya: 'Sari berangkat bersama siapa?', jawab: 'Kakaknya', kutip: 'kakaknya' }
    ]
  },
  {
    id: 'A-02-1', fase: 'A', minggu: 2, judul: 'Ayah Mencuci Mobil',
    teks: [
      'Hari Minggu, Ayah mencuci mobil di depan rumah.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang mencuci mobil?', jawab: 'Ayah', kutip: 'Ayah' },
      { jenis: 'Kapan', tanya: 'Kapan Ayah mencuci mobil?', jawab: 'Hari Minggu', kutip: 'Hari Minggu' },
      { jenis: 'Apa', tanya: 'Apa yang dicuci Ayah?', jawab: 'Mobil', kutip: 'mobil' },
      { jenis: 'Di mana', tanya: 'Di mana Ayah mencuci mobil?', jawab: 'Di depan rumah', kutip: 'di depan rumah' }
    ]
  },
  {
    id: 'A-02-2', fase: 'A', minggu: 2, judul: 'Sayur Sop Buatan Ibu',
    teks: [
      'Ibu memasak sayur sop di dapur untuk makan siang.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang memasak?', jawab: 'Ibu', kutip: 'Ibu' },
      { jenis: 'Apa', tanya: 'Apa yang dimasak Ibu?', jawab: 'Sayur sop', kutip: 'sayur sop' },
      { jenis: 'Di mana', tanya: 'Di mana Ibu memasak?', jawab: 'Di dapur', kutip: 'di dapur' },
      { jenis: 'Kapan', tanya: 'Sayur sop itu dimasak untuk kapan?', jawab: 'Untuk makan siang', kutip: 'makan siang' }
    ]
  },
  {
    id: 'A-02-3', fase: 'A', minggu: 2, judul: 'Buku Cerita Rina',
    teks: [
      'Tadi malam, Rina membaca buku cerita di kamarnya.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang membaca buku?', jawab: 'Rina', kutip: 'Rina' },
      { jenis: 'Kapan', tanya: 'Kapan Rina membaca buku?', jawab: 'Tadi malam', kutip: 'Tadi malam' },
      { jenis: 'Apa', tanya: 'Apa yang dibaca Rina?', jawab: 'Buku cerita', kutip: 'buku cerita' },
      { jenis: 'Di mana', tanya: 'Di mana Rina membaca?', jawab: 'Di kamarnya', kutip: 'di kamarnya' }
    ]
  },
  {
    id: 'A-03-1', fase: 'A', minggu: 3, judul: 'Bermain Bola',
    teks: [
      'Pagi itu, Dodi dan Anton bermain bola di lapangan desa.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang bermain bola?', jawab: 'Dodi dan Anton', kutip: 'Dodi dan Anton' },
      { jenis: 'Kapan', tanya: 'Kapan mereka bermain?', jawab: 'Pagi itu', kutip: 'Pagi itu' },
      { jenis: 'Apa', tanya: 'Apa yang mereka mainkan?', jawab: 'Bola', kutip: 'bola' },
      { jenis: 'Di mana', tanya: 'Di mana mereka bermain?', jawab: 'Di lapangan desa', kutip: 'di lapangan desa' }
    ]
  },
  {
    id: 'A-03-2', fase: 'A', minggu: 3, judul: 'Kakek dan Masjid',
    teks: [
      'Setelah salat subuh, Kakek menyapu halaman masjid.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang menyapu?', jawab: 'Kakek', kutip: 'Kakek' },
      { jenis: 'Kapan', tanya: 'Kapan Kakek menyapu?', jawab: 'Setelah salat subuh', kutip: 'Setelah salat subuh' },
      { jenis: 'Apa', tanya: 'Apa yang disapu Kakek?', jawab: 'Halaman masjid', kutip: 'halaman masjid' },
      { jenis: 'Apa', tanya: 'Apa yang dilakukan Kakek?', jawab: 'Menyapu', kutip: 'menyapu' }
    ]
  },
  {
    id: 'A-03-3', fase: 'A', minggu: 3, judul: 'Menanam Cabai',
    teks: [
      'Hari Senin, Bu Guru mengajak murid kelas satu menanam cabai di kebun sekolah.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang mengajak murid menanam?', jawab: 'Bu Guru', kutip: 'Bu Guru' },
      { jenis: 'Kapan', tanya: 'Kapan mereka menanam?', jawab: 'Hari Senin', kutip: 'Hari Senin' },
      { jenis: 'Apa', tanya: 'Apa yang ditanam?', jawab: 'Cabai', kutip: 'cabai' },
      { jenis: 'Di mana', tanya: 'Di mana mereka menanam?', jawab: 'Di kebun sekolah', kutip: 'di kebun sekolah' }
    ]
  },
  {
    id: 'A-04-1', fase: 'A', minggu: 4, judul: 'Segelas Susu',
    teks: [
      'Siang tadi, Adik minum segelas susu di ruang makan.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang minum susu?', jawab: 'Adik', kutip: 'Adik' },
      { jenis: 'Kapan', tanya: 'Kapan Adik minum susu?', jawab: 'Siang tadi', kutip: 'Siang tadi' },
      { jenis: 'Apa', tanya: 'Apa yang diminum Adik?', jawab: 'Segelas susu', kutip: 'segelas susu' },
      { jenis: 'Di mana', tanya: 'Di mana Adik minum susu?', jawab: 'Di ruang makan', kutip: 'di ruang makan' }
    ]
  },
  {
    id: 'A-04-2', fase: 'A', minggu: 4, judul: 'Memetik Mangga',
    teks: [
      'Paman memetik buah mangga di kebun Nenek pada sore hari.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang memetik mangga?', jawab: 'Paman', kutip: 'Paman' },
      { jenis: 'Apa', tanya: 'Apa yang dipetik Paman?', jawab: 'Buah mangga', kutip: 'buah mangga' },
      { jenis: 'Di mana', tanya: 'Di mana Paman memetik mangga?', jawab: 'Di kebun Nenek', kutip: 'di kebun Nenek' },
      { jenis: 'Kapan', tanya: 'Kapan Paman memetik mangga?', jawab: 'Sore hari', kutip: 'sore hari' }
    ]
  },
  {
    id: 'A-04-3', fase: 'A', minggu: 4, judul: 'Bekal Lala',
    teks: [
      'Hari Rabu, Lala membawa bekal nasi dan telur ke sekolah.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang membawa bekal?', jawab: 'Lala', kutip: 'Lala' },
      { jenis: 'Kapan', tanya: 'Kapan Lala membawa bekal?', jawab: 'Hari Rabu', kutip: 'Hari Rabu' },
      { jenis: 'Apa', tanya: 'Apa bekal Lala?', jawab: 'Nasi dan telur', kutip: 'nasi dan telur' },
      { jenis: 'Di mana', tanya: 'Ke mana Lala membawa bekal?', jawab: 'Ke sekolah', kutip: 'ke sekolah' }
    ]
  },
  {
    id: 'A-05-1', fase: 'A', minggu: 5, judul: 'Ayam Tono',
    teks: [
      'Setiap sore, Tono memberi makan ayam di kandang belakang rumah.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang memberi makan ayam?', jawab: 'Tono', kutip: 'Tono' },
      { jenis: 'Kapan', tanya: 'Kapan Tono memberi makan ayam?', jawab: 'Setiap sore', kutip: 'Setiap sore' },
      { jenis: 'Apa', tanya: 'Apa yang diberi makan Tono?', jawab: 'Ayam', kutip: 'ayam' },
      { jenis: 'Di mana', tanya: 'Di mana kandang ayam itu?', jawab: 'Di belakang rumah', kutip: 'kandang belakang rumah' }
    ]
  },
  {
    id: 'A-05-2', fase: 'A', minggu: 5, judul: 'Sepatu Baru',
    teks: [
      'Kemarin, Nisa dan ibunya membeli sepatu baru di toko dekat pasar.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang membeli sepatu?', jawab: 'Nisa dan ibunya', kutip: 'Nisa dan ibunya' },
      { jenis: 'Kapan', tanya: 'Kapan mereka membeli sepatu?', jawab: 'Kemarin', kutip: 'Kemarin' },
      { jenis: 'Apa', tanya: 'Apa yang mereka beli?', jawab: 'Sepatu baru', kutip: 'sepatu baru' },
      { jenis: 'Di mana', tanya: 'Di mana mereka membeli sepatu?', jawab: 'Di toko dekat pasar', kutip: 'di toko dekat pasar' }
    ]
  },
  {
    id: 'A-05-3', fase: 'A', minggu: 5, judul: 'Bulan Purnama',
    teks: [
      'Malam ini, kami melihat bulan purnama dari teras rumah.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang melihat bulan?', jawab: 'Kami', kutip: 'kami' },
      { jenis: 'Kapan', tanya: 'Kapan kami melihat bulan?', jawab: 'Malam ini', kutip: 'Malam ini' },
      { jenis: 'Apa', tanya: 'Apa yang kami lihat?', jawab: 'Bulan purnama', kutip: 'bulan purnama' },
      { jenis: 'Di mana', tanya: 'Dari mana kami melihat bulan?', jawab: 'Dari teras rumah', kutip: 'dari teras rumah' }
    ]
  },
  {
    id: 'A-06-1', fase: 'A', minggu: 6, judul: 'Kelas Bersih',
    teks: [
      'Hari Jumat, murid kelas dua membersihkan ruang kelas bersama Pak Guru.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang membersihkan ruang kelas?', jawab: 'Murid kelas dua', kutip: 'murid kelas dua' },
      { jenis: 'Kapan', tanya: 'Kapan mereka membersihkan kelas?', jawab: 'Hari Jumat', kutip: 'Hari Jumat' },
      { jenis: 'Apa', tanya: 'Apa yang dibersihkan?', jawab: 'Ruang kelas', kutip: 'ruang kelas' },
      { jenis: 'Siapa', tanya: 'Mereka membersihkan bersama siapa?', jawab: 'Pak Guru', kutip: 'Pak Guru' }
    ]
  },
  {
    id: 'A-06-2', fase: 'A', minggu: 6, judul: 'Rudi Suka Menolong',
    teks: [
      'Pagi tadi, Rudi menolong nenek menyeberang jalan di depan sekolah.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang menolong?', jawab: 'Rudi', kutip: 'Rudi' },
      { jenis: 'Siapa', tanya: 'Siapa yang ditolong Rudi?', jawab: 'Nenek', kutip: 'nenek' },
      { jenis: 'Kapan', tanya: 'Kapan Rudi menolong?', jawab: 'Pagi tadi', kutip: 'Pagi tadi' },
      { jenis: 'Di mana', tanya: 'Di mana Rudi menolong nenek?', jawab: 'Di depan sekolah', kutip: 'di depan sekolah' }
    ]
  },
  {
    id: 'A-06-3', fase: 'A', minggu: 6, judul: 'Payung Kuning',
    teks: [
      'Saat hujan turun, Maya memakai payung kuning ke rumah temannya.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang memakai payung?', jawab: 'Maya', kutip: 'Maya' },
      { jenis: 'Kapan', tanya: 'Kapan Maya memakai payung?', jawab: 'Saat hujan turun', kutip: 'Saat hujan turun' },
      { jenis: 'Apa', tanya: 'Apa yang dipakai Maya?', jawab: 'Payung kuning', kutip: 'payung kuning' },
      { jenis: 'Di mana', tanya: 'Ke mana Maya pergi?', jawab: 'Ke rumah temannya', kutip: 'ke rumah temannya' }
    ]
  },
  {
    id: 'B-01-1', fase: 'B', minggu: 1, judul: 'Ke Pasar dengan Tas Kain',
    teks: [
      'Hari Sabtu, Raka dan ayahnya pergi ke pasar dekat alun-alun. Mereka membeli sayur bayam dan ikan bandeng untuk makan siang. Raka membawa tas kain dari rumah supaya tidak memakai kantong plastik.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang pergi ke pasar?', jawab: 'Raka dan ayahnya', kutip: 'Raka dan ayahnya' },
      { jenis: 'Kapan', tanya: 'Kapan mereka pergi ke pasar?', jawab: 'Hari Sabtu', kutip: 'Hari Sabtu' },
      { jenis: 'Di mana', tanya: 'Di mana letak pasar itu?', jawab: 'Dekat alun-alun', kutip: 'dekat alun-alun' },
      { jenis: 'Apa', tanya: 'Apa saja yang mereka beli?', jawab: 'Sayur bayam dan ikan bandeng', kutip: 'sayur bayam dan ikan bandeng' },
      { jenis: 'Apa', tanya: 'Apa yang dibawa Raka dari rumah?', jawab: 'Tas kain', kutip: 'tas kain' }
    ]
  },
  {
    id: 'B-01-2', fase: 'B', minggu: 1, judul: 'Lomba Kebersihan Kelas',
    teks: [
      'Pada hari Kamis, sekolah mengadakan lomba kebersihan kelas. Murid kelas empat menghias kelas dengan tanaman dalam pot. Pak Kepala Sekolah menilai setiap kelas bersama dua guru. Kelas empat menjadi juara pertama.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan lomba diadakan?', jawab: 'Pada hari Kamis', kutip: 'Pada hari Kamis' },
      { jenis: 'Apa', tanya: 'Lomba apa yang diadakan sekolah?', jawab: 'Lomba kebersihan kelas', kutip: 'lomba kebersihan kelas' },
      { jenis: 'Apa', tanya: 'Dengan apa murid kelas empat menghias kelas?', jawab: 'Tanaman dalam pot', kutip: 'tanaman dalam pot' },
      { jenis: 'Siapa', tanya: 'Siapa yang menilai setiap kelas?', jawab: 'Pak Kepala Sekolah bersama dua guru', kutip: 'Pak Kepala Sekolah' },
      { jenis: 'Siapa', tanya: 'Kelas berapa yang menjadi juara pertama?', jawab: 'Kelas empat', kutip: 'Kelas empat' }
    ]
  },
  {
    id: 'B-01-3', fase: 'B', minggu: 1, judul: 'Bibit Pohon dari Pak Lurah',
    teks: [
      'Minggu lalu, Pak Lurah membagikan bibit pohon jambu kepada warga. Setiap rumah mendapat dua bibit. Dimas menanam bibitnya di samping rumah dan menyiramnya setiap sore.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang membagikan bibit?', jawab: 'Pak Lurah', kutip: 'Pak Lurah' },
      { jenis: 'Kapan', tanya: 'Kapan bibit dibagikan?', jawab: 'Minggu lalu', kutip: 'Minggu lalu' },
      { jenis: 'Apa', tanya: 'Bibit apa yang dibagikan?', jawab: 'Bibit pohon jambu', kutip: 'bibit pohon jambu' },
      { jenis: 'Apa', tanya: 'Berapa bibit yang didapat setiap rumah?', jawab: 'Dua bibit', kutip: 'dua bibit' },
      { jenis: 'Di mana', tanya: 'Di mana Dimas menanam bibitnya?', jawab: 'Di samping rumah', kutip: 'di samping rumah' }
    ]
  },
  {
    id: 'B-02-1', fase: 'B', minggu: 2, judul: 'Pentas Seni',
    teks: [
      'Hari Sabtu, aula sekolah ramai sekali. Murid kelas tiga menampilkan tari gambyong di atas panggung. Para orang tua menonton sambil bertepuk tangan. Acara itu diadakan untuk merayakan ulang tahun sekolah.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan aula sekolah ramai?', jawab: 'Hari Sabtu', kutip: 'Hari Sabtu' },
      { jenis: 'Di mana', tanya: 'Di mana acara itu berlangsung?', jawab: 'Di aula sekolah', kutip: 'aula sekolah' },
      { jenis: 'Siapa', tanya: 'Siapa yang menampilkan tari?', jawab: 'Murid kelas tiga', kutip: 'Murid kelas tiga' },
      { jenis: 'Apa', tanya: 'Tari apa yang ditampilkan?', jawab: 'Tari gambyong', kutip: 'tari gambyong' },
      { jenis: 'Siapa', tanya: 'Siapa yang menonton?', jawab: 'Para orang tua', kutip: 'Para orang tua' }
    ]
  },
  {
    id: 'B-02-2', fase: 'B', minggu: 2, judul: 'Menabung di Celengan',
    teks: [
      'Wulan menyisihkan uang jajannya setiap hari. Uang itu ia masukkan ke dalam celengan berbentuk ayam. Setelah tiga bulan, celengan itu penuh. Wulan memakai tabungannya untuk membeli tas sekolah.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang menabung?', jawab: 'Wulan', kutip: 'Wulan menyisihkan uang jajannya' },
      { jenis: 'Apa', tanya: 'Apa yang disisihkan Wulan?', jawab: 'Uang jajannya', kutip: 'uang jajannya' },
      { jenis: 'Di mana', tanya: 'Di mana Wulan menyimpan uangnya?', jawab: 'Di dalam celengan berbentuk ayam', kutip: 'celengan berbentuk ayam' },
      { jenis: 'Kapan', tanya: 'Kapan celengan itu penuh?', jawab: 'Setelah tiga bulan', kutip: 'Setelah tiga bulan' },
      { jenis: 'Apa', tanya: 'Apa yang dibeli Wulan dengan tabungannya?', jawab: 'Tas sekolah', kutip: 'tas sekolah' }
    ]
  },
  {
    id: 'B-02-3', fase: 'B', minggu: 2, judul: 'Petugas Puskesmas Datang',
    teks: [
      'Hari Selasa, petugas puskesmas datang ke sekolah. Mereka memeriksa gigi semua murid kelas tiga. Bu Dokter mengajarkan cara menyikat gigi yang benar. Murid-murid diberi sikat gigi baru.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan petugas puskesmas datang?', jawab: 'Hari Selasa', kutip: 'Hari Selasa' },
      { jenis: 'Siapa', tanya: 'Siapa yang datang ke sekolah?', jawab: 'Petugas puskesmas', kutip: 'petugas puskesmas' },
      { jenis: 'Apa', tanya: 'Apa yang diperiksa?', jawab: 'Gigi semua murid kelas tiga', kutip: 'gigi semua murid kelas tiga' },
      { jenis: 'Siapa', tanya: 'Siapa yang mengajarkan cara menyikat gigi?', jawab: 'Bu Dokter', kutip: 'Bu Dokter' },
      { jenis: 'Apa', tanya: 'Apa yang diberikan kepada murid-murid?', jawab: 'Sikat gigi baru', kutip: 'sikat gigi baru' }
    ]
  },
  {
    id: 'B-03-1', fase: 'B', minggu: 3, judul: 'Genangan di Jalan Desa',
    teks: [
      'Semalam hujan turun sangat deras. Pagi harinya, jalan di depan balai desa tergenang air. Warga bergotong royong membuka saluran yang tersumbat daun. Siang harinya, air sudah surut.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan hujan turun sangat deras?', jawab: 'Semalam', kutip: 'Semalam' },
      { jenis: 'Di mana', tanya: 'Di mana air menggenang?', jawab: 'Di jalan depan balai desa', kutip: 'jalan di depan balai desa' },
      { jenis: 'Siapa', tanya: 'Siapa yang bergotong royong?', jawab: 'Warga', kutip: 'Warga' },
      { jenis: 'Apa', tanya: 'Saluran itu tersumbat oleh apa?', jawab: 'Daun', kutip: 'tersumbat daun' },
      { jenis: 'Kapan', tanya: 'Kapan air sudah surut?', jawab: 'Siang harinya', kutip: 'Siang harinya' }
    ]
  },
  {
    id: 'B-03-2', fase: 'B', minggu: 3, judul: 'Perpustakaan Keliling',
    teks: [
      'Setiap hari Rabu, mobil perpustakaan keliling berhenti di halaman sekolah. Mobil itu membawa ratusan buku cerita dan buku pengetahuan. Murid boleh meminjam dua buku selama satu minggu.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan mobil perpustakaan keliling datang?', jawab: 'Setiap hari Rabu', kutip: 'Setiap hari Rabu' },
      { jenis: 'Apa', tanya: 'Apa yang berhenti di halaman sekolah?', jawab: 'Mobil perpustakaan keliling', kutip: 'mobil perpustakaan keliling' },
      { jenis: 'Di mana', tanya: 'Di mana mobil itu berhenti?', jawab: 'Di halaman sekolah', kutip: 'di halaman sekolah' },
      { jenis: 'Apa', tanya: 'Apa yang dibawa mobil itu?', jawab: 'Ratusan buku cerita dan buku pengetahuan', kutip: 'ratusan buku cerita dan buku pengetahuan' },
      { jenis: 'Apa', tanya: 'Berapa buku yang boleh dipinjam murid?', jawab: 'Dua buku', kutip: 'dua buku' }
    ]
  },
  {
    id: 'B-03-3', fase: 'B', minggu: 3, judul: 'Panen Padi',
    teks: [
      'Bulan ini, sawah Pak Darmo sudah menguning. Pak Darmo dan para tetangganya memanen padi bersama-sama. Padi yang sudah dipotong dijemur di halaman rumah. Bu Darmo memasak nasi liwet untuk semua yang membantu.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan sawah Pak Darmo menguning?', jawab: 'Bulan ini', kutip: 'Bulan ini' },
      { jenis: 'Siapa', tanya: 'Siapa yang memanen padi?', jawab: 'Pak Darmo dan para tetangganya', kutip: 'Pak Darmo dan para tetangganya' },
      { jenis: 'Di mana', tanya: 'Di mana padi dijemur?', jawab: 'Di halaman rumah', kutip: 'di halaman rumah' },
      { jenis: 'Siapa', tanya: 'Siapa yang memasak untuk semua yang membantu?', jawab: 'Bu Darmo', kutip: 'Bu Darmo' },
      { jenis: 'Apa', tanya: 'Apa yang dimasak Bu Darmo?', jawab: 'Nasi liwet', kutip: 'nasi liwet' }
    ]
  },
  {
    id: 'B-04-1', fase: 'B', minggu: 4, judul: 'Upacara Hari Senin',
    teks: [
      'Senin pagi, semua murid berbaris rapi di lapangan sekolah. Raka bertugas sebagai pengibar bendera. Ia berlatih bersama dua temannya sejak hari Jumat. Upacara berjalan lancar dan tertib.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan murid berbaris?', jawab: 'Senin pagi', kutip: 'Senin pagi' },
      { jenis: 'Di mana', tanya: 'Di mana murid berbaris?', jawab: 'Di lapangan sekolah', kutip: 'di lapangan sekolah' },
      { jenis: 'Siapa', tanya: 'Siapa yang bertugas sebagai pengibar bendera?', jawab: 'Raka', kutip: 'Raka' },
      { jenis: 'Siapa', tanya: 'Raka berlatih bersama siapa?', jawab: 'Dua temannya', kutip: 'dua temannya' },
      { jenis: 'Kapan', tanya: 'Sejak kapan Raka berlatih?', jawab: 'Sejak hari Jumat', kutip: 'sejak hari Jumat' }
    ]
  },
  {
    id: 'B-04-2', fase: 'B', minggu: 4, judul: 'Kue untuk Tetangga Baru',
    teks: [
      'Keluarga Pak Hasan baru pindah ke kampung kami. Sore itu, Ibu membuat kue lapis. Aku dan Ibu mengantarkan kue itu ke rumah Pak Hasan. Pak Hasan dan istrinya senang sekali.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang baru pindah ke kampung?', jawab: 'Keluarga Pak Hasan', kutip: 'Keluarga Pak Hasan' },
      { jenis: 'Kapan', tanya: 'Kapan Ibu membuat kue?', jawab: 'Sore itu', kutip: 'Sore itu' },
      { jenis: 'Apa', tanya: 'Kue apa yang dibuat Ibu?', jawab: 'Kue lapis', kutip: 'kue lapis' },
      { jenis: 'Siapa', tanya: 'Siapa yang mengantarkan kue?', jawab: 'Aku dan Ibu', kutip: 'Aku dan Ibu' },
      { jenis: 'Di mana', tanya: 'Ke mana kue itu diantarkan?', jawab: 'Ke rumah Pak Hasan', kutip: 'ke rumah Pak Hasan' }
    ]
  },
  {
    id: 'B-04-3', fase: 'B', minggu: 4, judul: 'Kegiatan Pramuka',
    teks: [
      'Setiap Jumat sore, murid kelas empat mengikuti kegiatan pramuka di halaman sekolah. Kak Rina mengajarkan cara membuat tandu dari tongkat dan tali. Regu Melati berhasil membuat tandu paling cepat.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan kegiatan pramuka diadakan?', jawab: 'Setiap Jumat sore', kutip: 'Setiap Jumat sore' },
      { jenis: 'Di mana', tanya: 'Di mana kegiatan pramuka diadakan?', jawab: 'Di halaman sekolah', kutip: 'di halaman sekolah' },
      { jenis: 'Siapa', tanya: 'Siapa yang mengajarkan cara membuat tandu?', jawab: 'Kak Rina', kutip: 'Kak Rina' },
      { jenis: 'Apa', tanya: 'Tandu dibuat dari apa?', jawab: 'Tongkat dan tali', kutip: 'tongkat dan tali' },
      { jenis: 'Siapa', tanya: 'Regu apa yang membuat tandu paling cepat?', jawab: 'Regu Melati', kutip: 'Regu Melati' }
    ]
  },
  {
    id: 'B-05-1', fase: 'B', minggu: 5, judul: 'Pasar Murah',
    teks: [
      'Hari Minggu, kantor kecamatan mengadakan pasar murah. Warga dapat membeli beras, gula, dan minyak goreng dengan harga lebih rendah. Antrean panjang terlihat sejak pukul tujuh pagi.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan pasar murah diadakan?', jawab: 'Hari Minggu', kutip: 'Hari Minggu' },
      { jenis: 'Siapa', tanya: 'Siapa yang mengadakan pasar murah?', jawab: 'Kantor kecamatan', kutip: 'kantor kecamatan' },
      { jenis: 'Apa', tanya: 'Apa saja yang dapat dibeli warga?', jawab: 'Beras, gula, dan minyak goreng', kutip: 'beras, gula, dan minyak goreng' },
      { jenis: 'Apa', tanya: 'Apa yang terlihat sejak pagi?', jawab: 'Antrean panjang', kutip: 'Antrean panjang' },
      { jenis: 'Kapan', tanya: 'Sejak pukul berapa antrean terlihat?', jawab: 'Sejak pukul tujuh pagi', kutip: 'sejak pukul tujuh pagi' }
    ]
  },
  {
    id: 'B-05-2', fase: 'B', minggu: 5, judul: 'Menjenguk Fajar',
    teks: [
      'Sudah tiga hari Fajar tidak masuk sekolah karena sakit demam. Sepulang sekolah, Bu Guru dan lima teman sekelasnya menjenguknya. Mereka membawakan buah jeruk dan buku catatan pelajaran.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang tidak masuk sekolah?', jawab: 'Fajar', kutip: 'Fajar' },
      { jenis: 'Apa', tanya: 'Fajar sakit apa?', jawab: 'Demam', kutip: 'sakit demam' },
      { jenis: 'Kapan', tanya: 'Kapan Fajar dijenguk?', jawab: 'Sepulang sekolah', kutip: 'Sepulang sekolah' },
      { jenis: 'Siapa', tanya: 'Siapa yang menjenguk Fajar?', jawab: 'Bu Guru dan lima teman sekelasnya', kutip: 'Bu Guru dan lima teman sekelasnya' },
      { jenis: 'Apa', tanya: 'Apa yang mereka bawakan?', jawab: 'Buah jeruk dan buku catatan pelajaran', kutip: 'buah jeruk dan buku catatan pelajaran' }
    ]
  },
  {
    id: 'B-05-3', fase: 'B', minggu: 5, judul: 'Pot dari Botol Bekas',
    teks: [
      'Pada pelajaran seni, Bu Ani mengajak murid membuat pot dari botol plastik bekas. Botol dipotong, lalu dicat warna-warni. Pot buatan murid dipajang di depan kelas.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang mengajak murid membuat pot?', jawab: 'Bu Ani', kutip: 'Bu Ani' },
      { jenis: 'Kapan', tanya: 'Kapan murid membuat pot?', jawab: 'Pada pelajaran seni', kutip: 'Pada pelajaran seni' },
      { jenis: 'Apa', tanya: 'Pot dibuat dari apa?', jawab: 'Botol plastik bekas', kutip: 'botol plastik bekas' },
      { jenis: 'Apa', tanya: 'Setelah dipotong, botol diapakan?', jawab: 'Dicat warna-warni', kutip: 'dicat warna-warni' },
      { jenis: 'Di mana', tanya: 'Di mana pot buatan murid dipajang?', jawab: 'Di depan kelas', kutip: 'di depan kelas' }
    ]
  },
  {
    id: 'B-06-1', fase: 'B', minggu: 6, judul: 'Jalan Sehat',
    teks: [
      'Minggu pagi, warga RT 3 mengikuti jalan sehat. Rute dimulai dari balai desa dan berakhir di lapangan. Setelah jalan sehat, panitia membagikan hadiah. Bu Siti mendapat hadiah sepeda.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan jalan sehat diadakan?', jawab: 'Minggu pagi', kutip: 'Minggu pagi' },
      { jenis: 'Siapa', tanya: 'Siapa yang mengikuti jalan sehat?', jawab: 'Warga RT 3', kutip: 'warga RT 3' },
      { jenis: 'Di mana', tanya: 'Dari mana rute jalan sehat dimulai?', jawab: 'Dari balai desa', kutip: 'dari balai desa' },
      { jenis: 'Siapa', tanya: 'Siapa yang membagikan hadiah?', jawab: 'Panitia', kutip: 'panitia' },
      { jenis: 'Apa', tanya: 'Hadiah apa yang didapat Bu Siti?', jawab: 'Sepeda', kutip: 'hadiah sepeda' }
    ]
  },
  {
    id: 'B-06-2', fase: 'B', minggu: 6, judul: 'Taman Baca di Pos Ronda',
    teks: [
      'Kak Nanda membuka taman baca di pos ronda dekat masjid. Taman baca itu buka setiap sore. Anak-anak datang membaca buku sambil duduk di tikar. Buku-bukunya berasal dari sumbangan warga.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang membuka taman baca?', jawab: 'Kak Nanda', kutip: 'Kak Nanda' },
      { jenis: 'Di mana', tanya: 'Di mana taman baca itu?', jawab: 'Di pos ronda dekat masjid', kutip: 'di pos ronda dekat masjid' },
      { jenis: 'Kapan', tanya: 'Kapan taman baca itu buka?', jawab: 'Setiap sore', kutip: 'setiap sore' },
      { jenis: 'Apa', tanya: 'Anak-anak membaca sambil duduk di atas apa?', jawab: 'Tikar', kutip: 'duduk di tikar' },
      { jenis: 'Apa', tanya: 'Dari mana buku-bukunya berasal?', jawab: 'Dari sumbangan warga', kutip: 'sumbangan warga' }
    ]
  },
  {
    id: 'B-06-3', fase: 'B', minggu: 6, judul: 'Membuat Layang-Layang',
    teks: [
      'Saat liburan, Kakek mengajari Bayu membuat layang-layang. Mereka memakai bambu, kertas minyak, dan benang. Sore harinya, layang-layang itu diterbangkan di sawah.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan Kakek mengajari Bayu?', jawab: 'Saat liburan', kutip: 'Saat liburan' },
      { jenis: 'Siapa', tanya: 'Siapa yang mengajari Bayu?', jawab: 'Kakek', kutip: 'Kakek' },
      { jenis: 'Apa', tanya: 'Apa saja bahan layang-layang?', jawab: 'Bambu, kertas minyak, dan benang', kutip: 'bambu, kertas minyak, dan benang' },
      { jenis: 'Kapan', tanya: 'Kapan layang-layang diterbangkan?', jawab: 'Sore harinya', kutip: 'Sore harinya' },
      { jenis: 'Di mana', tanya: 'Di mana layang-layang diterbangkan?', jawab: 'Di sawah', kutip: 'di sawah' }
    ]
  },
  {
    id: 'C-01-1', fase: 'C', minggu: 1, judul: 'Kerja Bakti sebelum Musim Hujan',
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
  },
  {
    id: 'C-01-2', fase: 'C', minggu: 1, judul: 'Bank Sampah Sekolah',
    teks: [
      'Sejak awal semester, SD Tunas Harapan memiliki bank sampah. Setiap Jumat, murid membawa sampah plastik dan kertas yang sudah dipilah dari rumah. Petugas bank sampah menimbang sampah itu, lalu mencatat beratnya di buku tabungan murid.',
      'Sampah yang terkumpul dijual kepada pengepul setiap akhir bulan. Uang hasil penjualan ditabung atas nama murid. Kepala sekolah berharap kegiatan ini membuat murid terbiasa menjaga lingkungan dan belajar menabung.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Sejak kapan sekolah itu memiliki bank sampah?', jawab: 'Sejak awal semester', kutip: 'Sejak awal semester' },
      { jenis: 'Apa', tanya: 'Apa yang dibawa murid setiap Jumat?', jawab: 'Sampah plastik dan kertas yang sudah dipilah', kutip: 'sampah plastik dan kertas yang sudah dipilah' },
      { jenis: 'Bagaimana', tanya: 'Bagaimana petugas mencatat sampah murid?', jawab: 'Menimbang sampah, lalu mencatat beratnya di buku tabungan murid', kutip: 'menimbang sampah itu, lalu mencatat beratnya di buku tabungan murid' },
      { jenis: 'Siapa', tanya: 'Kepada siapa sampah itu dijual?', jawab: 'Kepada pengepul', kutip: 'pengepul' },
      { jenis: 'Kapan', tanya: 'Kapan sampah dijual?', jawab: 'Setiap akhir bulan', kutip: 'setiap akhir bulan' },
      { jenis: 'Mengapa', tanya: 'Mengapa kepala sekolah mengadakan kegiatan ini?', jawab: 'Agar murid terbiasa menjaga lingkungan dan belajar menabung', kutip: 'membuat murid terbiasa menjaga lingkungan dan belajar menabung' }
    ]
  },
  {
    id: 'C-01-3', fase: 'C', minggu: 1, judul: 'Sumur Resapan',
    teks: [
      'Desa Karangrejo sering kekurangan air bersih pada musim kemarau. Air sumur warga menjadi dangkal, bahkan ada yang kering. Untuk mengatasinya, warga membuat sumur resapan di beberapa tempat.',
      'Sumur resapan adalah lubang yang dibuat agar air hujan meresap ke dalam tanah. Dengan begitu, persediaan air tanah bertambah. Pak Sutrisno, ketua RT, memimpin pembuatan lima sumur resapan di dekat balai desa. Warga berharap air sumur tidak lagi kering saat kemarau tahun depan.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan Desa Karangrejo kekurangan air bersih?', jawab: 'Pada musim kemarau', kutip: 'pada musim kemarau' },
      { jenis: 'Apa', tanya: 'Apa yang terjadi pada air sumur warga?', jawab: 'Menjadi dangkal, bahkan ada yang kering', kutip: 'menjadi dangkal, bahkan ada yang kering' },
      { jenis: 'Apa', tanya: 'Apa yang dimaksud dengan sumur resapan?', jawab: 'Lubang yang dibuat agar air hujan meresap ke dalam tanah', kutip: 'lubang yang dibuat agar air hujan meresap ke dalam tanah' },
      { jenis: 'Mengapa', tanya: 'Mengapa sumur resapan dapat membantu warga?', jawab: 'Karena persediaan air tanah bertambah', kutip: 'persediaan air tanah bertambah' },
      { jenis: 'Siapa', tanya: 'Siapa yang memimpin pembuatan sumur resapan?', jawab: 'Pak Sutrisno, ketua RT', kutip: 'Pak Sutrisno' },
      { jenis: 'Di mana', tanya: 'Di mana sumur resapan itu dibuat?', jawab: 'Di dekat balai desa', kutip: 'di dekat balai desa' }
    ]
  },
  {
    id: 'C-02-1', fase: 'C', minggu: 2, judul: 'Lomba Cerdas Cermat',
    teks: [
      'Hari Kamis lalu, tiga murid kelas enam mewakili sekolah dalam lomba cerdas cermat tingkat kecamatan. Mereka adalah Laras, Bagas, dan Putri. Selama dua minggu, mereka berlatih setiap pulang sekolah bersama Bu Endah.',
      'Pada babak final, regu mereka sempat tertinggal. Namun, Bagas berhasil menjawab soal rebutan tentang tata surya dengan tepat. Regu sekolah akhirnya meraih juara kedua. Bu Endah bangga karena murid-muridnya tidak menyerah walaupun tertinggal.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan lomba cerdas cermat diadakan?', jawab: 'Hari Kamis lalu', kutip: 'Hari Kamis lalu' },
      { jenis: 'Siapa', tanya: 'Siapa saja murid yang mewakili sekolah?', jawab: 'Laras, Bagas, dan Putri', kutip: 'Laras, Bagas, dan Putri' },
      { jenis: 'Bagaimana', tanya: 'Bagaimana mereka mempersiapkan diri?', jawab: 'Berlatih setiap pulang sekolah bersama Bu Endah selama dua minggu', kutip: 'berlatih setiap pulang sekolah bersama Bu Endah' },
      { jenis: 'Apa', tanya: 'Soal apa yang berhasil dijawab Bagas?', jawab: 'Soal rebutan tentang tata surya', kutip: 'soal rebutan tentang tata surya' },
      { jenis: 'Apa', tanya: 'Juara berapa yang diraih regu sekolah?', jawab: 'Juara kedua', kutip: 'juara kedua' },
      { jenis: 'Mengapa', tanya: 'Mengapa Bu Endah bangga?', jawab: 'Karena murid-muridnya tidak menyerah walaupun tertinggal', kutip: 'murid-muridnya tidak menyerah walaupun tertinggal' }
    ]
  },
  {
    id: 'C-02-2', fase: 'C', minggu: 2, judul: 'Hemat Listrik di Rumah',
    teks: [
      'Tagihan listrik keluarga Aldi naik pada bulan lalu. Ayah mengajak seluruh keluarga berdiskusi setelah makan malam. Mereka sepakat untuk lebih hemat memakai listrik.',
      'Sejak itu, Aldi selalu mematikan lampu ketika keluar kamar. Kakaknya mencabut pengisi daya ponsel setelah baterai penuh. Ibu hanya menyalakan mesin cuci jika cucian sudah banyak. Bulan ini, tagihan listrik mereka turun hampir seperempat.'
    ],
    soal: [
      { jenis: 'Mengapa', tanya: 'Mengapa Ayah mengajak keluarga berdiskusi?', jawab: 'Karena tagihan listrik keluarga naik', kutip: 'Tagihan listrik keluarga Aldi naik' },
      { jenis: 'Kapan', tanya: 'Kapan mereka berdiskusi?', jawab: 'Setelah makan malam', kutip: 'setelah makan malam' },
      { jenis: 'Bagaimana', tanya: 'Bagaimana cara Aldi menghemat listrik?', jawab: 'Mematikan lampu ketika keluar kamar', kutip: 'mematikan lampu ketika keluar kamar' },
      { jenis: 'Siapa', tanya: 'Siapa yang mencabut pengisi daya ponsel?', jawab: 'Kakaknya', kutip: 'Kakaknya' },
      { jenis: 'Kapan', tanya: 'Kapan Ibu menyalakan mesin cuci?', jawab: 'Jika cucian sudah banyak', kutip: 'jika cucian sudah banyak' },
      { jenis: 'Apa', tanya: 'Apa hasil usaha keluarga itu?', jawab: 'Tagihan listrik turun hampir seperempat', kutip: 'tagihan listrik mereka turun hampir seperempat' }
    ]
  },
  {
    id: 'C-02-3', fase: 'C', minggu: 2, judul: 'Batik Tulis Bu Rahayu',
    teks: [
      'Bu Rahayu adalah perajin batik tulis di Desa Sidomulyo. Setiap pagi, ia menggambar pola di atas kain dengan pensil. Setelah itu, pola ditutup dengan lilin panas menggunakan canting.',
      'Kain yang sudah diberi lilin lalu dicelup ke dalam pewarna. Bagian yang tertutup lilin tidak terkena warna sehingga motifnya terlihat. Satu lembar batik tulis bisa selesai dalam dua minggu. Karena dikerjakan dengan tangan, batik tulis lebih mahal daripada batik cap.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa perajin batik tulis dalam bacaan itu?', jawab: 'Bu Rahayu', kutip: 'Bu Rahayu' },
      { jenis: 'Di mana', tanya: 'Di mana Bu Rahayu tinggal?', jawab: 'Di Desa Sidomulyo', kutip: 'di Desa Sidomulyo' },
      { jenis: 'Apa', tanya: 'Alat apa yang dipakai untuk menutup pola dengan lilin?', jawab: 'Canting', kutip: 'menggunakan canting' },
      { jenis: 'Mengapa', tanya: 'Mengapa motif batik bisa terlihat?', jawab: 'Karena bagian yang tertutup lilin tidak terkena warna', kutip: 'Bagian yang tertutup lilin tidak terkena warna' },
      { jenis: 'Kapan', tanya: 'Berapa lama satu lembar batik tulis selesai?', jawab: 'Dalam dua minggu', kutip: 'dalam dua minggu' },
      { jenis: 'Mengapa', tanya: 'Mengapa batik tulis lebih mahal daripada batik cap?', jawab: 'Karena dikerjakan dengan tangan', kutip: 'dikerjakan dengan tangan' }
    ]
  },
  {
    id: 'C-03-1', fase: 'C', minggu: 3, judul: 'Kebun Gizi Sekolah',
    teks: [
      'Murid kelas lima mengelola kebun gizi di belakang sekolah. Mereka menanam bayam, kangkung, dan tomat di dalam polibag. Setiap kelompok mendapat giliran menyiram tanaman pada pagi hari sebelum pelajaran dimulai.',
      'Setelah satu bulan, sayuran siap dipanen. Hasil panen dimasak oleh ibu-ibu komite sekolah menjadi sayur bening. Murid makan bersama di halaman sekolah. Banyak murid yang semula tidak suka sayur menjadi mau mencobanya karena sayur itu hasil tanaman mereka sendiri.'
    ],
    soal: [
      { jenis: 'Di mana', tanya: 'Di mana letak kebun gizi?', jawab: 'Di belakang sekolah', kutip: 'di belakang sekolah' },
      { jenis: 'Apa', tanya: 'Apa saja yang ditanam murid?', jawab: 'Bayam, kangkung, dan tomat', kutip: 'bayam, kangkung, dan tomat' },
      { jenis: 'Kapan', tanya: 'Kapan tanaman disiram?', jawab: 'Pada pagi hari sebelum pelajaran dimulai', kutip: 'pada pagi hari sebelum pelajaran dimulai' },
      { jenis: 'Siapa', tanya: 'Siapa yang memasak hasil panen?', jawab: 'Ibu-ibu komite sekolah', kutip: 'ibu-ibu komite sekolah' },
      { jenis: 'Bagaimana', tanya: 'Bagaimana murid menikmati hasil panen?', jawab: 'Makan bersama di halaman sekolah', kutip: 'Murid makan bersama di halaman sekolah' },
      { jenis: 'Mengapa', tanya: 'Mengapa murid yang semula tidak suka sayur menjadi mau mencobanya?', jawab: 'Karena sayur itu hasil tanaman mereka sendiri', kutip: 'sayur itu hasil tanaman mereka sendiri' }
    ]
  },
  {
    id: 'C-03-2', fase: 'C', minggu: 3, judul: 'Terpisah dari Rombongan',
    teks: [
      'Saat karyawisata ke kebun raya, Nadia terpisah dari rombongan kelasnya. Ia terlalu lama memotret bunga anggrek sehingga tidak melihat teman-temannya berjalan pergi. Nadia mulai cemas karena kebun raya itu sangat luas.',
      'Nadia ingat pesan Bu Guru sebelum berangkat. Jika terpisah, ia harus tetap tenang dan mencari petugas berseragam. Nadia lalu mendatangi pos petugas di dekat kolam. Petugas mengumumkan namanya lewat pengeras suara. Lima belas menit kemudian, Bu Guru datang menjemputnya.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan Nadia terpisah dari rombongan?', jawab: 'Saat karyawisata ke kebun raya', kutip: 'Saat karyawisata ke kebun raya' },
      { jenis: 'Mengapa', tanya: 'Mengapa Nadia terpisah dari rombongan?', jawab: 'Karena terlalu lama memotret bunga anggrek', kutip: 'terlalu lama memotret bunga anggrek' },
      { jenis: 'Mengapa', tanya: 'Mengapa Nadia mulai cemas?', jawab: 'Karena kebun raya itu sangat luas', kutip: 'kebun raya itu sangat luas' },
      { jenis: 'Apa', tanya: 'Apa pesan Bu Guru jika terpisah dari rombongan?', jawab: 'Tetap tenang dan mencari petugas berseragam', kutip: 'tetap tenang dan mencari petugas berseragam' },
      { jenis: 'Di mana', tanya: 'Di mana pos petugas itu?', jawab: 'Di dekat kolam', kutip: 'di dekat kolam' },
      { jenis: 'Siapa', tanya: 'Siapa yang akhirnya menjemput Nadia?', jawab: 'Bu Guru', kutip: 'Bu Guru datang menjemputnya' }
    ]
  },
  {
    id: 'C-03-3', fase: 'C', minggu: 3, judul: 'Jembatan Baru Dusun Krajan',
    teks: [
      'Anak-anak Dusun Krajan harus menyeberangi sungai untuk pergi ke sekolah. Dulu, jembatan bambu di sungai itu sudah lapuk dan berbahaya. Saat musim hujan, banyak anak tidak berani berangkat ke sekolah karena arus sungai deras.',
      'Kepala dusun lalu mengajak warga membangun jembatan baru dari besi dan papan kayu. Warga menyumbangkan tenaga, sedangkan pemerintah desa memberikan bahan bangunan. Pembangunan selesai dalam tiga minggu. Kini, anak-anak dapat berangkat ke sekolah dengan aman setiap hari.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang harus menyeberangi sungai?', jawab: 'Anak-anak Dusun Krajan', kutip: 'Anak-anak Dusun Krajan' },
      { jenis: 'Bagaimana', tanya: 'Bagaimana keadaan jembatan bambu dulu?', jawab: 'Sudah lapuk dan berbahaya', kutip: 'sudah lapuk dan berbahaya' },
      { jenis: 'Mengapa', tanya: 'Mengapa anak-anak tidak berani berangkat ke sekolah saat musim hujan?', jawab: 'Karena arus sungai deras', kutip: 'arus sungai deras' },
      { jenis: 'Apa', tanya: 'Dari apa jembatan baru dibangun?', jawab: 'Dari besi dan papan kayu', kutip: 'besi dan papan kayu' },
      { jenis: 'Siapa', tanya: 'Siapa yang memberikan bahan bangunan?', jawab: 'Pemerintah desa', kutip: 'pemerintah desa' },
      { jenis: 'Kapan', tanya: 'Berapa lama pembangunan jembatan selesai?', jawab: 'Dalam tiga minggu', kutip: 'dalam tiga minggu' }
    ]
  },
  {
    id: 'C-04-1', fase: 'C', minggu: 4, judul: 'Tradisi Nyadran',
    teks: [
      'Menjelang bulan Ramadan, warga Desa Wonosari mengadakan tradisi nyadran. Pagi-pagi, warga membersihkan makam leluhur bersama-sama. Setelah itu, mereka berkumpul di balai desa sambil membawa makanan dari rumah masing-masing.',
      'Makanan itu disusun di atas tikar panjang, lalu dimakan bersama setelah doa. Tradisi ini membuat hubungan antarwarga semakin erat. Para pemuda juga ikut terlibat agar tradisi nyadran tetap lestari.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan tradisi nyadran diadakan?', jawab: 'Menjelang bulan Ramadan', kutip: 'Menjelang bulan Ramadan' },
      { jenis: 'Apa', tanya: 'Apa yang dibersihkan warga?', jawab: 'Makam leluhur', kutip: 'makam leluhur' },
      { jenis: 'Di mana', tanya: 'Di mana warga berkumpul?', jawab: 'Di balai desa', kutip: 'di balai desa' },
      { jenis: 'Bagaimana', tanya: 'Bagaimana makanan itu dinikmati?', jawab: 'Dimakan bersama setelah doa', kutip: 'dimakan bersama setelah doa' },
      { jenis: 'Mengapa', tanya: 'Mengapa tradisi ini penting bagi warga?', jawab: 'Karena membuat hubungan antarwarga semakin erat', kutip: 'membuat hubungan antarwarga semakin erat' },
      { jenis: 'Mengapa', tanya: 'Mengapa para pemuda ikut terlibat?', jawab: 'Agar tradisi nyadran tetap lestari', kutip: 'agar tradisi nyadran tetap lestari' }
    ]
  },
  {
    id: 'C-04-2', fase: 'C', minggu: 4, judul: 'Kotak Obat Kelas',
    teks: [
      'Rafi terjatuh saat bermain kejar-kejaran di halaman sekolah. Lututnya lecet dan sedikit berdarah. Dina, ketua kelas, segera mengambil kotak obat di lemari kelas.',
      'Bu Wati membersihkan luka Rafi dengan air bersih, lalu mengoleskan obat merah dan menutupnya dengan plester. Setelah kejadian itu, kelas mereka sepakat tidak bermain kejar-kejaran di dekat selokan. Bu Wati juga mengajarkan cara merawat luka ringan kepada semua murid.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang terjatuh?', jawab: 'Rafi', kutip: 'Rafi terjatuh' },
      { jenis: 'Apa', tanya: 'Apa yang terjadi pada lutut Rafi?', jawab: 'Lecet dan sedikit berdarah', kutip: 'Lututnya lecet dan sedikit berdarah' },
      { jenis: 'Siapa', tanya: 'Siapa yang mengambil kotak obat?', jawab: 'Dina, ketua kelas', kutip: 'Dina' },
      { jenis: 'Di mana', tanya: 'Di mana kotak obat disimpan?', jawab: 'Di lemari kelas', kutip: 'di lemari kelas' },
      { jenis: 'Bagaimana', tanya: 'Bagaimana Bu Wati merawat luka Rafi?', jawab: 'Membersihkan dengan air bersih, mengoleskan obat merah, lalu menutup dengan plester', kutip: 'membersihkan luka Rafi dengan air bersih, lalu mengoleskan obat merah dan menutupnya dengan plester' },
      { jenis: 'Apa', tanya: 'Apa kesepakatan kelas setelah kejadian itu?', jawab: 'Tidak bermain kejar-kejaran di dekat selokan', kutip: 'tidak bermain kejar-kejaran di dekat selokan' }
    ]
  },
  {
    id: 'C-04-3', fase: 'C', minggu: 4, judul: 'Sepeda untuk Bu Sri',
    teks: [
      'Bu Sri berjualan sayur keliling kampung dengan berjalan kaki. Setiap hari, ia memikul dua keranjang berat. Murid kelas enam yang sering melihatnya merasa iba.',
      'Mereka lalu mengumpulkan uang dari hasil menjual kerajinan tangan saat pasar sekolah. Uang itu dibelikan sebuah sepeda bekas yang masih bagus. Pak Guru membantu memperbaiki rem dan memasang keranjang di belakang sepeda. Bu Sri menangis haru saat menerima sepeda itu.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa penjual sayur dalam bacaan itu?', jawab: 'Bu Sri', kutip: 'Bu Sri berjualan sayur' },
      { jenis: 'Bagaimana', tanya: 'Bagaimana Bu Sri berjualan?', jawab: 'Keliling kampung dengan berjalan kaki', kutip: 'keliling kampung dengan berjalan kaki' },
      { jenis: 'Mengapa', tanya: 'Mengapa murid kelas enam merasa iba?', jawab: 'Karena setiap hari, Bu Sri memikul dua keranjang berat', kutip: 'memikul dua keranjang berat' },
      { jenis: 'Bagaimana', tanya: 'Bagaimana murid mengumpulkan uang?', jawab: 'Menjual kerajinan tangan saat pasar sekolah', kutip: 'menjual kerajinan tangan saat pasar sekolah' },
      { jenis: 'Apa', tanya: 'Apa yang dibeli dengan uang itu?', jawab: 'Sepeda bekas yang masih bagus', kutip: 'sepeda bekas yang masih bagus' },
      { jenis: 'Siapa', tanya: 'Siapa yang membantu memperbaiki rem sepeda?', jawab: 'Pak Guru', kutip: 'Pak Guru' }
    ]
  },
  {
    id: 'C-05-1', fase: 'C', minggu: 5, judul: 'Gunung Merapi',
    teks: [
      'Gunung Merapi terletak di perbatasan Jawa Tengah dan Daerah Istimewa Yogyakarta. Gunung ini termasuk gunung api yang paling aktif di Indonesia. Petugas pengamat terus memantau keadaan gunung itu siang dan malam.',
      'Ketika status gunung naik, warga di sekitar lereng diminta mengungsi ke tempat yang lebih aman. Meskipun Merapi berbahaya, tanah di lerengnya sangat subur karena abu vulkanik. Karena itu, banyak petani menanam sayur dan salak di sana.'
    ],
    soal: [
      { jenis: 'Di mana', tanya: 'Di mana Gunung Merapi terletak?', jawab: 'Di perbatasan Jawa Tengah dan Daerah Istimewa Yogyakarta', kutip: 'di perbatasan Jawa Tengah dan Daerah Istimewa Yogyakarta' },
      { jenis: 'Apa', tanya: 'Gunung Merapi termasuk gunung api yang bagaimana?', jawab: 'Gunung api yang paling aktif di Indonesia', kutip: 'gunung api yang paling aktif di Indonesia' },
      { jenis: 'Siapa', tanya: 'Siapa yang memantau keadaan gunung?', jawab: 'Petugas pengamat', kutip: 'Petugas pengamat' },
      { jenis: 'Kapan', tanya: 'Kapan warga diminta mengungsi?', jawab: 'Ketika status gunung naik', kutip: 'Ketika status gunung naik' },
      { jenis: 'Mengapa', tanya: 'Mengapa tanah di lereng Merapi subur?', jawab: 'Karena abu vulkanik', kutip: 'karena abu vulkanik' },
      { jenis: 'Apa', tanya: 'Apa yang ditanam petani di lereng Merapi?', jawab: 'Sayur dan salak', kutip: 'sayur dan salak' }
    ]
  },
  {
    id: 'C-05-2', fase: 'C', minggu: 5, judul: 'Wajan yang Terbakar',
    teks: [
      'Kamis malam, dapur rumah Bu Lastri hampir terbakar. Wajan berisi minyak panas yang ditinggal di atas kompor tiba-tiba mengeluarkan api. Anaknya, Sekar, segera mematikan kompor dan menutup wajan dengan kain basah.',
      'Api pun padam tanpa ada yang terluka. Keesokan harinya, Sekar menceritakan kejadian itu di kelas. Bu Guru memuji Sekar karena tetap tenang. Bu Guru juga menjelaskan bahwa api dari minyak tidak boleh disiram air karena justru akan menyebar.'
    ],
    soal: [
      { jenis: 'Kapan', tanya: 'Kapan dapur Bu Lastri hampir terbakar?', jawab: 'Kamis malam', kutip: 'Kamis malam' },
      { jenis: 'Apa', tanya: 'Apa yang mengeluarkan api?', jawab: 'Wajan berisi minyak panas yang ditinggal di atas kompor', kutip: 'Wajan berisi minyak panas yang ditinggal di atas kompor' },
      { jenis: 'Bagaimana', tanya: 'Bagaimana Sekar memadamkan api?', jawab: 'Mematikan kompor dan menutup wajan dengan kain basah', kutip: 'mematikan kompor dan menutup wajan dengan kain basah' },
      { jenis: 'Kapan', tanya: 'Kapan Sekar menceritakan kejadian itu di kelas?', jawab: 'Keesokan harinya', kutip: 'Keesokan harinya' },
      { jenis: 'Mengapa', tanya: 'Mengapa Bu Guru memuji Sekar?', jawab: 'Karena Sekar tetap tenang', kutip: 'tetap tenang' },
      { jenis: 'Mengapa', tanya: 'Mengapa api dari minyak tidak boleh disiram air?', jawab: 'Karena api justru akan menyebar', kutip: 'justru akan menyebar' }
    ]
  },
  {
    id: 'C-05-3', fase: 'C', minggu: 5, judul: 'Penyu di Pantai Selatan',
    teks: [
      'Di sebuah pantai di selatan Jawa, sekelompok pemuda mendirikan tempat penangkaran penyu. Mereka mengumpulkan telur penyu yang ditemukan di pasir pada malam hari. Telur itu dipindahkan ke tempat penetasan yang dijaga agar tidak dicuri atau dimakan hewan.',
      'Setelah sekitar dua bulan, telur-telur itu menetas. Tukik, atau anak penyu, dilepaskan ke laut pada sore hari. Pengunjung boleh ikut melepas tukik setelah mendapat penjelasan dari pemuda penjaga. Kegiatan ini membantu menjaga penyu agar tidak punah.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang mendirikan tempat penangkaran penyu?', jawab: 'Sekelompok pemuda', kutip: 'sekelompok pemuda' },
      { jenis: 'Kapan', tanya: 'Kapan telur penyu dikumpulkan?', jawab: 'Pada malam hari', kutip: 'pada malam hari' },
      { jenis: 'Mengapa', tanya: 'Mengapa telur dipindahkan ke tempat penetasan?', jawab: 'Agar tidak dicuri atau dimakan hewan', kutip: 'agar tidak dicuri atau dimakan hewan' },
      { jenis: 'Apa', tanya: 'Apa yang dimaksud dengan tukik?', jawab: 'Anak penyu', kutip: 'anak penyu' },
      { jenis: 'Kapan', tanya: 'Kapan tukik dilepaskan ke laut?', jawab: 'Pada sore hari', kutip: 'pada sore hari' },
      { jenis: 'Mengapa', tanya: 'Mengapa kegiatan ini penting?', jawab: 'Karena membantu menjaga penyu agar tidak punah', kutip: 'membantu menjaga penyu agar tidak punah' }
    ]
  },
  {
    id: 'C-06-1', fase: 'C', minggu: 6, judul: 'Koperasi Siswa',
    teks: [
      'SD Mekar Sari mempunyai koperasi siswa yang dikelola murid kelas enam dengan bimbingan Bu Ratna. Koperasi itu menjual buku tulis, pensil, penghapus, dan seragam. Murid bergiliran menjadi penjaga koperasi pada jam istirahat.',
      'Penjaga koperasi belajar mencatat barang masuk dan keluar serta menghitung uang. Setiap akhir semester, keuntungan koperasi dibagikan kepada anggota. Menurut Bu Ratna, koperasi membuat murid belajar jujur dan bertanggung jawab.'
    ],
    soal: [
      { jenis: 'Siapa', tanya: 'Siapa yang mengelola koperasi siswa?', jawab: 'Murid kelas enam dengan bimbingan Bu Ratna', kutip: 'murid kelas enam' },
      { jenis: 'Apa', tanya: 'Apa saja yang dijual koperasi?', jawab: 'Buku tulis, pensil, penghapus, dan seragam', kutip: 'buku tulis, pensil, penghapus, dan seragam' },
      { jenis: 'Kapan', tanya: 'Kapan murid menjaga koperasi?', jawab: 'Pada jam istirahat', kutip: 'pada jam istirahat' },
      { jenis: 'Apa', tanya: 'Apa yang dipelajari penjaga koperasi?', jawab: 'Mencatat barang masuk dan keluar serta menghitung uang', kutip: 'mencatat barang masuk dan keluar serta menghitung uang' },
      { jenis: 'Kapan', tanya: 'Kapan keuntungan koperasi dibagikan?', jawab: 'Setiap akhir semester', kutip: 'Setiap akhir semester' },
      { jenis: 'Mengapa', tanya: 'Menurut Bu Ratna, mengapa koperasi baik bagi murid?', jawab: 'Karena murid belajar jujur dan bertanggung jawab', kutip: 'murid belajar jujur dan bertanggung jawab' }
    ]
  },
  {
    id: 'C-06-2', fase: 'C', minggu: 6, judul: 'Air Bersih untuk Dusun Gunungsari',
    teks: [
      'Warga Dusun Gunungsari dulu harus berjalan satu kilometer untuk mengambil air di mata air. Pekerjaan itu biasanya dilakukan oleh para ibu dan anak-anak setiap pagi. Akibatnya, anak-anak sering terlambat masuk sekolah.',
      'Tahun ini, warga memasang pipa dari mata air ke tandon besar di tengah dusun. Dari tandon itu, air dialirkan ke rumah-rumah. Biaya pemasangan berasal dari dana desa dan iuran warga. Sekarang, anak-anak tidak lagi terlambat karena tidak perlu mengambil air.'
    ],
    soal: [
      { jenis: 'Apa', tanya: 'Seberapa jauh warga dulu berjalan untuk mengambil air?', jawab: 'Satu kilometer', kutip: 'satu kilometer' },
      { jenis: 'Siapa', tanya: 'Siapa yang biasanya mengambil air?', jawab: 'Para ibu dan anak-anak', kutip: 'para ibu dan anak-anak' },
      { jenis: 'Apa', tanya: 'Apa akibat pekerjaan itu bagi anak-anak?', jawab: 'Anak-anak sering terlambat masuk sekolah', kutip: 'anak-anak sering terlambat masuk sekolah' },
      { jenis: 'Bagaimana', tanya: 'Bagaimana air sekarang sampai ke dusun?', jawab: 'Lewat pipa dari mata air ke tandon besar di tengah dusun', kutip: 'memasang pipa dari mata air ke tandon besar di tengah dusun' },
      { jenis: 'Apa', tanya: 'Dari mana biaya pemasangan berasal?', jawab: 'Dari dana desa dan iuran warga', kutip: 'dana desa dan iuran warga' },
      { jenis: 'Mengapa', tanya: 'Mengapa anak-anak sekarang tidak terlambat lagi?', jawab: 'Karena tidak perlu mengambil air', kutip: 'tidak perlu mengambil air' }
    ]
  },
  {
    id: 'C-06-3', fase: 'C', minggu: 6, judul: 'Wayang Kulit di Balai Desa',
    teks: [
      'Untuk memperingati hari jadi desa, Desa Kedungsari menggelar pertunjukan wayang kulit semalam suntuk. Pertunjukan dimulai pukul sembilan malam di balai desa. Dalang yang tampil adalah Ki Joko, seorang dalang muda dari kecamatan sebelah.',
      'Ki Joko memainkan lakon tentang persahabatan dan kejujuran. Ia menyelipkan pesan agar anak-anak rajin belajar dan menghormati orang tua. Penonton tertawa saat tokoh punakawan muncul dengan lelucon-leluconnya. Pertunjukan berakhir menjelang subuh.'
    ],
    soal: [
      { jenis: 'Mengapa', tanya: 'Mengapa Desa Kedungsari menggelar pertunjukan wayang?', jawab: 'Untuk memperingati hari jadi desa', kutip: 'memperingati hari jadi desa' },
      { jenis: 'Kapan', tanya: 'Pukul berapa pertunjukan dimulai?', jawab: 'Pukul sembilan malam', kutip: 'pukul sembilan malam' },
      { jenis: 'Siapa', tanya: 'Siapa dalang yang tampil?', jawab: 'Ki Joko', kutip: 'Dalang yang tampil adalah Ki Joko' },
      { jenis: 'Apa', tanya: 'Lakon tentang apa yang dimainkan?', jawab: 'Persahabatan dan kejujuran', kutip: 'persahabatan dan kejujuran' },
      { jenis: 'Mengapa', tanya: 'Mengapa penonton tertawa?', jawab: 'Karena tokoh punakawan muncul dengan lelucon-leluconnya', kutip: 'tokoh punakawan muncul dengan lelucon-leluconnya' },
      { jenis: 'Kapan', tanya: 'Kapan pertunjukan berakhir?', jawab: 'Menjelang subuh', kutip: 'menjelang subuh' }
    ]
  }
];
