# Website SD N Bugangin

Situs statis GitHub Pages. Layanan yang butuh data berjalan sebagai aplikasi Google Apps Script (web app) milik akun sekolah, dan website hanya menautkan atau memanggilnya. Pemilik: Kepala Sekolah. Komunikasi dalam bahasa Indonesia yang sederhana; banyak guru pengguna sudah berumur.

## Proyek Apps Script

| Aplikasi | Script ID | Deployment ID (bagian alamat `/macros/s/…/exec`) | Data |
|---|---|---|---|
| Presensi Digital | `1YSGZGQn0fMHCXY8DRWa8EudCHbclZcBx6-gKiYEC_muEv-5L2cE1ZN3L` | `AKfycbwlW-dmXA93oPWO03GVUhirEt2Smu1dPzhRoST4xQwlpSiNKVZRamVwp1M5enwfXu1N` | spreadsheet Database_Presensi_SDN_Bugangin (terikat) |
| Super Admin (bantuan, prestasi, kabar) | `1y7MANEjhRxo58zEOe_InzrfFQIp55pQKVHhuToNBddbUjhtMYylpKGAu` | `AKfycbyE3fM1cmCXeMsdoygOAP92MIKSngirrd3pOd2U1t4Nr63wAO3lOfEjUyCPBUA7PTor` | spreadsheet Database Bantuan Siswa (terikat); salinan kode di `super-admin/apps-script/Kode.gs` |
| Persuratan | `15Mpx2pij8a_ICLDbyJVuaFwtLc6ga-QOre8WSePZCplAGYLhvRbRAb2D` | `AKfycbzYhvR7D-rcUx64s0navcLL4JZBtZ6e_PgQ1zEQSKcVDqqtWL9Z7hrASOd26_WRqchX` | spreadsheet dibuat oleh `setupAwal()` |
| Update Nomor WA | `1UPX-pcnR8qEpkcUI0EqBqcRh1Bju3D_n5z8bp09h2UPZDWE5RlW69Kng` | `AKfycbxYn87T_TmCMIT30VdE7M_zNERwLIxMin_ILewdt2OT4_z4fu9MviA5mQmTmJ3szYHD` | — |
| Pantau Belajar Anak | `15Zy0e4sRWSmcld2FV7Y_9PVoamAhmB7m3qjCZ2j_XGnQp-xZXs_x22YL` | `AKfycbxY8_LcuMcMR4Tv9zPraZJGduHPDOKtwOzHUpwhLiAx4wnzdLlkDdTmrAjWwbxMpuB_` | spreadsheet DB Pantau Belajar SD N Bugangin (dibuat `setupAwal()`); membaca spreadsheet rapor sekolah |
| Pendampingan Pengimbasan (`pengimbasan/pendampingan.html`) | `1lVU0xGtFvvvAJWGKwZYT60SyOyIUJbs24G5LvrlhI6-t-FTYCFgOEnT-` | `AKfycbwHX2UisnVP8LKwDJIykvd10W8Jz-Mma-Tw84mT3uPmBc78-zLQD3lsQEN7JsUtA8Wx` | spreadsheet Data Pendampingan Pengimbasan (terikat); kata sandi bersama di kode server (bukan di repo); aksi `ambilLaporan` untuk unduh laporan Word |
| Belajar PAI (`pai/`, Dashboard `pai/guru.html`) | `12TG1Sm7spi3HGaCgQIkBGU-D0CGiyzJ5lM0erkKGl8FXqE2I__nLVBuf` | `AKfycbzJVE9r_dDAVKHdfHTfTjTAGECWeT2RhPSiz7QUgIICLnEHkGXty14K7AVazQNN-E__` | spreadsheet DB Belajar PAI SD N Bugangin (dibuat `setupAwal()`, sheet Aktivitas + Pengaturan berisi PIN Guru PAI cadangan dan Nama Guru PAI, bukan di repo); Dashboard PAI dibuka dari tombol 📗 Belajar PAI di Dashboard Guru dengan tiket `tiketRPP` (Rahasia.js hanya di proyek Apps Script); daftar nama dari Pantau `daftarKelas` (hanya baca); kode `pai/apps-script/Kode.gs`, tes `node --test pai/tes/*.test.js` |

## Mengubah kode Apps Script lewat clasp

Kredensial clasp ada di variabel lingkungan `CLASPRC_JSON` (isi `~/.clasprc.json`).

- Tulis ke berkas tanpa menampilkannya: `printf '%s' "$CLASPRC_JSON" > ~/.clasprc.json && chmod 600 ~/.clasprc.json`. Jangan pernah mencetak, mencatat, atau meng-commit isinya.
- Kerjakan di direktori scratchpad, bukan di repo ini (repo publik): `clasp clone <Script ID>`, lalu selalu `clasp pull` dulu supaya perubahan yang dibuat langsung di editor tidak tertimpa.
- Uji perubahan sebelum `clasp push`.
- Pasang dengan memperbarui deployment yang sudah ada (cek `clasp --help` untuk nama perintahnya, misalnya `clasp update-deployment <Deployment ID>`). Jangan membuat deployment baru, karena alamatnya berubah dan tautan di website serta grup WA orang tua jadi putus.
- Minta persetujuan Kepala Sekolah sebelum `push` dan sebelum memasang versi baru; aplikasi dipakai guru dan orang tua setiap hari.
- Setelah disetujui lewat chat, Claude sendiri yang menjalankan langkahnya (push, pasang versi, menjalankan menu Program Terintegrasi lewat aksi `adminJalankan` berPIN Kepala Sekolah). Yang tetap dikerjakan Kepala Sekolah/guru hanya: memberi izin Google pertama kali untuk aplikasi baru, dan memasukkan kunci Gemini (jangan pernah lewat chat).
- Jika `clasp` belum ada di sesi: `npm install -g @google/clasp`.

## Pengaman agar kode lama yang sudah bagus tidak rusak

Ikuti urutan ini setiap kali mengubah aplikasi Apps Script:

1. **Catat versi yang sedang jalan.** Sebelum mengubah apa pun, jalankan `clasp list-deployments` dan laporkan nomor versi deployment resmi (mis. Presensi `@64`) ke Kepala Sekolah. Itu titik kembali.
2. **Perubahan kecil, satu per satu.** Satu perbaikan per pemasangan; jangan menggabungkan banyak perubahan sekaligus. Jangan menulis ulang atau merapikan bagian kode yang tidak diminta.
3. **Uji di alamat uji coba dulu.** (Untuk aplikasi yang dipanggil dari halaman website, mis. Pantau, alamat `/dev` tidak bisa dipakai karena butuh login Google; gantinya buat server baru tetap melayani halaman lama, uji dengan tes + data contoh, pasang, lalu tayangkan halaman.) Setelah `clasp push` (dengan izin), deployment resmi belum berubah. Berikan Kepala Sekolah alamat uji coba `https://script.google.com/macros/s/<ID deployment @HEAD>/dev` (ID `@HEAD` terlihat di `clasp list-deployments`; hanya bisa dibuka akun pemilik/editor), lalu tunggu konfirmasi bahwa sudah dicoba dan cocok.
4. **Cadangkan data bila susunan spreadsheet berubah.** Jika perubahan menambah/menghapus/memindah kolom atau sheet, minta Kepala Sekolah membuat salinan spreadsheet (File → Buat salinan) sebelum dipasang.
5. **Pasang di luar jam sibuk.** Pasang versi baru siang/sore setelah sekolah, bukan pagi saat presensi. Caranya: `clasp create-version "<keterangan>"`, lalu `clasp update-deployment <Deployment ID> -V <nomor versi baru> -d "<keterangan>"`.
6. **Cek setelah dipasang**, lalu laporkan nomor versi lama dan baru.
7. **Jika bermasalah, kembalikan segera** ke versi yang dicatat di langkah 1: `clasp update-deployment <Deployment ID> -V <nomor versi lama>`. Alamat tetap sama.

Untuk website (repo ini): kerjakan di cabang kerja, bukan langsung di cabang utama; perubahan baru tayang setelah Kepala Sekolah menyetujui. Persetujuan boleh diberikan lewat chat (mis. "setuju gabung #50"); setelah itu Claude yang membuat dan menggabungkan pull request sendiri, Kepala Sekolah tidak perlu mengklik apa pun. Halaman yang rusak dikembalikan dengan `git revert`, bukan menghapus riwayat.

## Rapor (dikelola di bolonulis.github.io)

- Aplikasi rapor ada di `https://bolonulis.github.io/app/` (repo `bolonulis/bolonulis.github.io`; server di repo privat `bolonulis/rapor-merdeka-digital-server`, proyek Apps Script `1WT1XoYN7HLAI8o7z0QphYhik--LohlXH8KPPeZbRWwlMRSRRAID3RDmk`, dipakai banyak SD). Website ini hanya menautkan ke sana (kartu di halaman depan dan pengalih `rapor/index.html`); jangan menyalin kode rapor ke repo ini.
- Spreadsheet `1NOW-sx-lwBiPAYpV3xjtm8uDomlYTyMFhR0lyThKH8U` adalah **Pusat** (daftar semua sekolah pengguna). Nilai SD N Bugangin ada di spreadsheet sekolah `1CnMyQq9ToDt8t4wxlDn_o7XPPb5ewhSjQCzwomz0bKo` ("Rapor - SD NEGERI BUGANGIN (20321653)"). Semua di folder Drive rapor milik akun Kepala Sekolah, akses terbatas (pemilik + bolonulis@gmail.com). Jangan pernah mengubahnya menjadi "siapa saja yang memiliki link".

## Pantau Belajar Anak (`pantau/`, khusus SD N Bugangin)

- Orang tua masuk dengan memilih kelas dan nama lengkap anak (daftar dari rapor tahun ajaran aktif) lalu sandi, melihat ketuntasan TP per mapel (Tuntas / Belum tuntas / Belum dinilai), tanpa angka nilai. Belum tuntas → saran meminta jadwal ulangan perbaikan ke guru kelas; semua tuntas → kalimat apresiasi.
- Aplikasi Apps Script tersendiri milik akun Kepala Sekolah; kode di `pantau/apps-script/Kode.gs`, tes `node --test pantau/tes/*.test.js`. Spreadsheet rapor sekolah **hanya dibaca**; server bolonulis tidak disentuh.
- Akun berkunci ID Siswa rapor (akun lama berkunci NISN tetap dikenali dan dipindah saat ganti sandi; server masih menerima masuk dengan NISN untuk halaman lama). Sandi awal semua siswa `muridsuper`, wajib diganti saat pertama masuk (min. 4 karakter); 5 kali salah → dikunci 15 menit; guru mengatur ulang sandi dengan PIN Guru. Batas Tuntas (bawaan 70) dan PIN Guru diatur di sheet Pengaturan spreadsheet "DB Pantau Belajar SD N Bugangin" (dibuat `setupAwal()`).
- Membaca sheet rapor berdasarkan judul kolom (Pengaturan, Rombel, Siswa, Anggota Rombel, Mapel Aktif, Tujuan Pembelajaran, Nilai). **Setiap kali server bolonulis mengubah susunan sheet, cek dan uji ulang aplikasi ini.**

## Aturan data

- Data bantuan (PIP, BAZNAS, yatim piatu) dan pelanggaran hanya untuk guru. Halaman publik tidak boleh menampilkan nama siswa; jumlah di bawah 3 disamarkan.
  - Pengecualian (keputusan Kepala Sekolah): daftar pilihan kelas → nama lengkap siswa di layar masuk Pantau Belajar / Tumbuh Kembang. Data di balik nama itu tetap hanya terbuka dengan sandi orang tua.
- Nomor WA orang tua dan data siswa adalah data pribadi anak (UU No. 27/2022): jangan disalin ke repo.

## Program Terintegrasi, Dashboard Guru, RPP SUPER

| Aplikasi | Script ID | Deployment ID | Catatan |
|---|---|---|---|
| Program Terintegrasi (Jadwal, ATP, Promes, Jurnal, API Dashboard Guru) | `1vwHqK9o4MWaKkwJG6D8rstz2CN4YXM7WgHiq9tKUImiNgZT4rj6ZQIIk` | `AKfycbz-_YG6rgtxaABRbPSCtiFFWTDmzMU-094w13L6y-jdNjYPOBX_O2TcRDeZIWv_DsfeCw` | terikat spreadsheet "PROGRAM TERINTEGRASI SD N BUGANGIN 2026 2027" |
| RPP SUPER (salinan mesin RPP FLASH khusus sekolah) | `1uA1_rMOtTo2nBv9DAOEjRJKyraI8XmsqKd7kyxUjaYOqijMnpQfcW2ey` | `AKfycbyviEVO7c4GGWB_P2SaeOMaExJx0F83CUaAZUET-RGcv-A8Si-7B4kkvDe_qft7TvSbuA` | dibuka dari Dashboard Guru dengan tiket; dokumen di folder Drive "RPP SUPER - Dokumen Guru SD N Bugangin", tanpa tautan publik |

- Halaman `guru/` (Dashboard Guru) memanggil API Program Terintegrasi. Sandi guru dan PIN Kepala Sekolah ada di sheet *Pengaturan Dashboard*, bukan di repo.
- RPP FLASH (bolonulis, dipakai banyak sekolah) tidak boleh diubah; perubahan untuk sekolah ini hanya di RPP SUPER.
- Kunci penanda tiket (`Rahasia.js`) hanya ada di kedua proyek Apps Script; jangan disalin ke repo.
- **Kokurikuler (keputusan Kepala Sekolah):** 5 subdimensi sekolah, satu per kegiatan rutin (Mengaji/Salat/Duha/Yasinan → Hubungan dengan Tuhan Yang Maha Esa; Numerasi → Penyelesaian Masalah; Literasi → Membaca; Senam → Kebugaran, kesehatan fisik, dan kesehatan mental; Pembiasaan → Bertanggung Jawab). Pengamatan harian di kartu kegiatan (bawaan Cakap, guru mengubah yang berbeda), disimpan di sheet *Pengamatan Kokurikuler*. Rekap rata-rata (B=1, C=2, M=3) dikirim guru kelas ke Daftar Nilai Digital menjelang akhir semester.
- **Pengecualian aturan "rapor hanya dibaca":** Program Terintegrasi boleh menulis ke spreadsheet rapor sekolah HANYA sheet `Kokurikuler`, `Capaian Kokurikuler`, dan `Kegiatan Kokurikuler` (izin Kepala Sekolah 20/11/2026), hanya lewat tombol "Kirim ke Daftar Nilai Digital", dengan format yang sama dengan server rapor (Kokurikuler.js: Tahun Ajaran, Semester, Kelas, No, Dimensi, Subdimensi; Tahun Ajaran, Semester, ID Siswa, Subdimensi, Level; Tahun Ajaran, Semester, Kelas, No, Tema, Nama Kegiatan, Tujuan Akhir, Subdimensi — maks. 4 kegiatan, tema ≤100, nama ≤150, tujuan ≤500 karakter) dan menolak rombel yang raport-nya terkunci. Kegiatan yang diisi guru sendiri di DND tidak ditimpa.
- **Susunan kokurikuler di DND (28/11/2026):** atas permintaan Kepala Sekolah, Kantor Pusat mengisikan langsung sheet `Kokurikuler` (kelas 1–6 × 5 subdimensi) dan `Kegiatan Kokurikuler` (4 kegiatan per kelas) TA 2026/2027 smt 1, tanpa nilai. Sejak @19 tombol Kirim selalu menulis keempat kegiatan dan kelima subdimensi; capaian tetap hanya dari pengamatan.
- **Kegiatan di DND (keputusan Kepala Sekolah 20/11/2026):** karena DND membatasi 4 kegiatan, Literasi dan Numerasi digabung menjadi satu kegiatan "Gerakan Literasi dan Numerasi Pagi" (subdimensi Membaca dan Penyelesaian Masalah). Di e-Rapor tetap 5 kegiatan terpisah. Sheet rapor lain tetap hanya dibaca; server bolonulis tidak disentuh.


## Petugas AI (agen terjadwal)

Setiap petugas punya skill di `.claude/skills/` dan wajib membaca `aturan-petugas` lebih dulu. Laporan hanya untuk Kepala Sekolah; petugas melapor dan menyiapkan draf, tidak mengubah atau mengirim apa pun tanpa izin.

| Petugas | Skill | Jadwal (WIB) | Model |
|---|---|---|---|
| Rekap Kepala Sekolah | `petugas-rekap-kepsek` | Rabu & Jumat 03.34 (rekap disusun saat itu, ditulis ke spreadsheet privat "Rekap Kepala Sekolah SD N Bugangin") | Haiku 5.5 |
| Cek Aplikasi | `petugas-cek-aplikasi` | Senin–Sabtu 05.11 | Haiku 5.5 |
| Tindak Lanjut | `petugas-tindak-lanjut` | Senin–Sabtu 12.10 & 19.10 (perintah ditulis Kepala Sekolah di tab Tindak Lanjut) | Haiku 5.5 |
| Pemelihara Mingguan | `petugas-pemelihara` | Sabtu 12.42 | Haiku 5.5 |
| Pengingat Guru | `petugas-pengingat` | atas perintah | — |
| Kabar Sekolah | `petugas-kabar` | atas perintah | — |

## Versi resmi aplikasi (titik kembali)

Perbarui tabel ini setiap kali memasang versi baru. Petugas Pemelihara membandingkan versi resmi dengan tabel ini setiap minggu.

| Aplikasi | Versi resmi | Dicatat |
|---|---|---|
| Presensi Digital | @64 | 21/11/2026 |
| Super Admin | @8 | 21/11/2026 |
| Persuratan | @4 (arsip tertutup, unduh lewat aplikasi; sebelumnya @3 Surat Buatan Guru, @2) | 26/11/2026 |
| Update Nomor WA | @6 | 21/11/2026 |
| Pantau Belajar Anak | @3 (dan @2, server lama untuk halaman lama) | 21/11/2026 |
| Program Terintegrasi | @19 (Kirim kokurikuler selalu menulis 4 kegiatan dan 5 subdimensi, capaian hanya dari pengamatan; titik kembali @18) | 28/11/2026 |
| RPP SUPER | @13 | 21/11/2026 |
| Pendampingan Pengimbasan | @5 (unduh laporan Word per kunjungan; titik kembali @4) | 04/12/2026 |
| Belajar PAI | @2 (masuk lewat tiket Dashboard Guru, `Rahasia.js` sama dengan Program Terintegrasi; titik kembali @1) | 04/12/2026 |

## Arsip kode

Salinan kode semua proyek Apps Script ada di repo **privat** `sdnbugangin/kode-apps-script` (satu folder per aplikasi, beserta `tes/`; jalankan `node --test */tes/*.test.js`). Setiap kali memasang versi baru, perbarui juga folder aplikasinya di arsip. Petugas Pemelihara menyimpan perubahan dari editor ke cabang `arsip-otomatis`. Repo arsip tidak boleh dijadikan publik (memuat `Rahasia.js`).

## Cara kerja tim (wajib di setiap sesi)

1. **Rencana singkat dulu**, disetujui Kepala Sekolah.
2. **Bangun di cabang kerja / versi uji**; aplikasi resmi tidak tersentuh.
3. **Wajib lulus tes otomatis** sebelum diajukan. Setiap bagian kode lama yang disentuh ditambah tesnya (aplikasi lama tidak ditulis ulang).
4. **Periksa ulang sebelum diajukan**: bug, keamanan, data siswa tidak bocor ke repo/halaman publik, kode lama tidak ikut berubah.
5. **Kepala Sekolah mencoba**, lalu "setuju pasang". Pasang siang/sore, catat versi lama, perbarui tabel versi di atas.
6. **Dijaga** oleh Petugas Cek Aplikasi (harian) dan Petugas Pemelihara (mingguan).

Hemat token: petugas rutin memakai Haiku; perhitungan berat dikerjakan Apps Script; satu sesi untuk satu proyek.
