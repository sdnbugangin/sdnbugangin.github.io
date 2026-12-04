/**
 * Belajar PAI Siap Sumatif Akhir Semester 1 — SD N Bugangin.
 * Server pencatat kegiatan belajar siswa + Dashboard Guru PAI.
 *
 * - Halaman: https://sdnbugangin.github.io/pai/ (siswa), /pai/guru.html (guru PAI).
 * - Siswa memilih kelas + nama (daftar dari Pantau Belajar, aksi daftarKelas). Server ini hanya menyimpan
 *   ID Siswa rapor + kelas, TANPA nama. Nama dicocokkan di halaman guru.
 * - Data di spreadsheet privat "DB Belajar PAI SD N Bugangin" (dibuat setupAwal()), sheet Aktivitas.
 * - PIN Guru PAI di sheet Pengaturan (min. 6 karakter, bukan di kode/repo). 5 kali salah → dikunci 15 menit.
 * - Nilai berasal dari koreksi mandiri siswa (jawaban ditulis di buku).
 */

var MAPEL = 'PAI';
var SEMESTER = 1;
var EVENT_BOLEH = ['masuk', 'buka_materi', 'selesai_baca', 'selesai_hafal', 'buka_kartu_hafalan', 'mulai_soal',
  'koreksi_soal', 'selesai_soal', 'selesai_simulasi', 'keluar'];
var KOLOM_AKTIVITAS = ['Diterima', 'Waktu', 'ID Siswa', 'Kelas', 'Mapel', 'Semester', 'Event', 'Data'];
var MAKS_EVENT_SEKALI = 60;
var MAKS_EVENT_10MENIT = 400;
var MAKS_GAGAL = 5;
var MENIT_KUNCI = 15;

function teks_(v) { return v == null ? '' : String(v).trim(); }

/* =====================================================================
 * BAGIAN MURNI (diuji dengan node --test pai/tes/*.test.js)
 * ===================================================================== */

/** Periksa satu kiriman siswa. Mengembalikan { ok, baris } atau { ok:false, pesan }. */
function periksaKiriman_(req, sekarang) {
  var siswa = teks_(req.siswa), kelas = Number(req.kelas), ev = req.events;
  if (!/^[A-Za-z0-9_.-]{1,40}$/.test(siswa)) return { ok: false, pesan: 'Pilih nama dulu.' };
  if (!(kelas >= 1 && kelas <= 6) || Math.floor(kelas) !== kelas) return { ok: false, pesan: 'Kelas tidak dikenal.' };
  if (!Array.isArray(ev) || !ev.length) return { ok: false, pesan: 'Tidak ada catatan.' };
  if (ev.length > MAKS_EVENT_SEKALI) return { ok: false, pesan: 'Catatan terlalu banyak.' };
  var baris = [];
  for (var i = 0; i < ev.length; i++) {
    var e = ev[i] || {}, nama = teks_(e.event);
    if (EVENT_BOLEH.indexOf(nama) < 0) continue; // event lain diabaikan
    var data = JSON.stringify(e.data == null ? {} : e.data);
    if (data.length > 3000) data = data.slice(0, 3000);
    var w = new Date(e.waktu);
    if (isNaN(w.getTime()) || w.getTime() > sekarang.getTime() + 600000) w = sekarang;
    baris.push([sekarang, w, siswa, kelas, MAPEL, SEMESTER, nama, data]);
  }
  if (!baris.length) return { ok: false, pesan: 'Tidak ada catatan yang dikenal.' };
  return { ok: true, baris: baris };
}

function json_(s) { try { return JSON.parse(s); } catch (e) { return {}; } }
function tanggal_(d) { var x = new Date(d); return isNaN(x) ? '' : x.toISOString(); }

/**
 * Ringkas baris Aktivitas (objek berkunci judul kolom) menjadi data Dashboard.
 * kelas: angka 1–6, atau 0 = semua kelas.
 */
function ringkas_(baris, kelas) {
  var siswa = {}, butir = {}, urut = baris.slice().sort(function (a, b) { return new Date(a.Waktu) - new Date(b.Waktu); });
  urut.forEach(function (r) {
    var k = Number(r.Kelas);
    if (kelas && k !== kelas) return;
    if (teks_(r.Mapel) !== MAPEL || Number(r.Semester) !== SEMESTER) return;
    var id = teks_(r['ID Siswa']), ev = teks_(r.Event), d = json_(r.Data), w = tanggal_(r.Waktu);
    if (!id || !w) return;
    var s = siswa[id] || (siswa[id] = { id: id, kelas: k, mulai: w, terakhir: w, posisi: null, durasi: 0, hari: {}, materi: {}, sim: { riwayat: [], best: null, total: 37, salah: [] }, jejak: [] });
    s.terakhir = w; s.kelas = k; s.hari[w.slice(0, 10)] = 1;
    var mid = teks_(d.materi);
    var m = mid ? (s.materi[mid] || (s.materi[mid] = { buka: 0, baca: false, hafal: false, soal: false, koreksi: false, kartu: 0, riwayat: [], best: null, last: null, total: null, salah: [] })) : null;
    if (ev === 'buka_materi' && m) m.buka++;
    else if (ev === 'selesai_baca' && m) { m.baca = true; s.durasi += Number(d.durasi) || 0; }
    else if (ev === 'selesai_hafal' && m) { m.hafal = true; s.durasi += Number(d.durasi) || 0; }
    else if (ev === 'buka_kartu_hafalan' && m) m.kartu += Number(d.jumlah) || 0;
    else if (ev === 'mulai_soal' && m) m.soal = true;
    else if (ev === 'koreksi_soal') {
      var no = Number(d.k);
      if (no) { var b = butir[no] || (butir[no] = { benar: 0, salah: 0 }); if (d.benar) b.benar++; else b.salah++; }
    } else if (ev === 'selesai_soal' && m) {
      var skor = Number(d.skor) || 0, tot = Number(d.total) || 0;
      m.koreksi = true; m.soal = true; m.riwayat.push(skor); m.last = skor; m.total = tot;
      if (m.best == null || skor > m.best) m.best = skor;
      m.salah = Array.isArray(d.salah) ? d.salah.slice(0, 60) : [];
      s.durasi += Number(d.durasi) || 0;
    } else if (ev === 'selesai_simulasi') {
      var sk = Number(d.skor) || 0;
      s.sim.riwayat.push(sk); s.sim.total = Number(d.total) || 37;
      if (s.sim.best == null || sk > s.sim.best) s.sim.best = sk;
      s.sim.salah = Array.isArray(d.salah) ? d.salah.slice(0, 60) : [];
      s.durasi += Number(d.durasi) || 0;
    }
    if (ev === 'keluar' && d.materi) s.posisi = { materi: teks_(d.materi), langkah: teks_(d.langkah) };
    else if (m && ev !== 'koreksi_soal') s.posisi = { materi: mid, langkah: ({ buka_materi: 'halaman materi', selesai_baca: 'baca', selesai_hafal: 'hafal', buka_kartu_hafalan: 'hafal', mulai_soal: 'soal', selesai_soal: 'koreksi' })[ev] || '' };
    if (ev !== 'koreksi_soal') s.jejak.push({ w: w, e: ev, d: d });
  });
  var daftar = Object.keys(siswa).map(function (id) {
    var s = siswa[id];
    s.hari = Object.keys(s.hari).sort();
    s.jejak = s.jejak.slice(-80);
    s.durasi = Math.round(s.durasi);
    return s;
  });
  var rata = {};
  daftar.forEach(function (s) {
    Object.keys(s.materi).forEach(function (mid) {
      var m = s.materi[mid]; if (m.best == null || !m.total) return;
      var r = rata[mid] || (rata[mid] = { jumlah: 0, persen: 0 }); r.jumlah++; r.persen += m.best / m.total * 100;
    });
  });
  Object.keys(rata).forEach(function (mid) { rata[mid].persen = Math.round(rata[mid].persen / rata[mid].jumlah); });
  return { siswa: daftar, butir: butir, rataMateri: rata };
}

/* =====================================================================
 * BAGIAN APPS SCRIPT
 * ===================================================================== */

function doGet() {
  return ContentService.createTextOutput('Layanan Belajar PAI SD N Bugangin. Buka https://sdnbugangin.github.io/pai/');
}

function doPost(e) {
  var hasil;
  try {
    var req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    hasil = layani_(req);
  } catch (err) {
    hasil = { ok: false, pesan: err && err.pengguna ? err.message : 'Terjadi gangguan. Coba lagi beberapa saat lagi.' };
    if (!(err && err.pengguna)) console.error(err && err.stack || err);
  }
  return ContentService.createTextOutput(JSON.stringify(hasil)).setMimeType(ContentService.MimeType.JSON);
}

function layani_(req) {
  switch (req.aksi) {
    case 'catat': return catat_(req);
    case 'dasbor': return dasbor_(String(req.pin || ''), Number(req.kelas) || 0, String(req.tiket || ''));
    case 'versi': return { ok: true, versi: 2 };
    default: return { ok: false, pesan: 'Permintaan tidak dikenal.' };
  }
}

function galat_(pesan) { var e = new Error(pesan); e.pengguna = true; return e; }

function db_() {
  var id = PropertiesService.getScriptProperties().getProperty('DB_ID');
  if (!id) throw galat_('Aplikasi belum disiapkan. Hubungi sekolah.');
  return SpreadsheetApp.openById(id);
}

function catat_(req) {
  var p = periksaKiriman_(req, new Date());
  if (!p.ok) return p;
  var cache = CacheService.getScriptCache(), kunciJatah = 'jatah:' + teks_(req.siswa);
  var dipakai = Number(cache.get(kunciJatah) || 0);
  if (dipakai + p.baris.length > MAKS_EVENT_10MENIT) return { ok: true, diterima: 0 }; // diam-diam diabaikan (anti iseng)
  var kunci = LockService.getScriptLock();
  kunci.waitLock(20000);
  try {
    var sh = db_().getSheetByName('Aktivitas');
    sh.getRange(sh.getLastRow() + 1, 1, p.baris.length, KOLOM_AKTIVITAS.length).setValues(p.baris);
  } finally { kunci.releaseLock(); }
  cache.put(kunciJatah, String(dipakai + p.baris.length), 600);
  return { ok: true, diterima: p.baris.length };
}

function pengaturan_() {
  var sh = db_().getSheetByName('Pengaturan'), hasil = {};
  sh.getDataRange().getValues().slice(1).forEach(function (r) { hasil[teks_(r[0])] = r[1]; });
  return hasil;
}

function cekPinGuru_(pin) {
  var cache = CacheService.getScriptCache();
  if (cache.get('kunci:guru')) return 'Terlalu banyak PIN salah. Coba lagi ' + MENIT_KUNCI + ' menit lagi.';
  var benar = teks_(pengaturan_()['PIN Guru PAI']);
  if (!benar || benar.length < 6) return 'PIN Guru PAI belum diatur (minimal 6 karakter). Hubungi Kepala Sekolah.';
  if (pin !== benar) {
    var gagal = Number(cache.get('gagal:guru') || 0) + 1;
    if (gagal >= MAKS_GAGAL) { cache.put('kunci:guru', '1', MENIT_KUNCI * 60); cache.remove('gagal:guru'); }
    else cache.put('gagal:guru', String(gagal), MENIT_KUNCI * 60);
    return 'PIN Guru PAI salah.';
  }
  cache.remove('gagal:guru');
  return '';
}

/* ---------- tiket dari Dashboard Guru (sama dengan RPP SUPER) ----------
   RAHASIA_TIKET ada di berkas Rahasia.js yang HANYA ada di proyek Apps Script (tidak di repo). */
function hex_(bytes) { return bytes.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join(''); }
function bacaTiket_(tiket, rahasia, sekarang) {
  var t = String(tiket || '');
  if (!rahasia || !/^[A-Za-z0-9_-]+={0,2}\.[0-9a-f]{64}$/.test(t)) return null;
  var bag = t.split('.');
  if (hex_(Utilities.computeHmacSha256Signature(bag[0], rahasia)) !== bag[1]) return null;
  var isi;
  try { isi = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(bag[0])).getDataAsString()); } catch (e) { return null; }
  if (!isi || !isi.n || !(isi.e > (sekarang || Date.now()))) return null;
  return { nama: String(isi.n), peran: String(isi.p || '') };
}
/** Kepala Sekolah selalu boleh. Bila "Nama Guru PAI" diisi, hanya nama itu; bila kosong, semua Guru Mapel. */
function bolehTiket_(g, daftarNama) {
  if (!g) return false;
  if (/kepala/i.test(g.peran)) return true;
  var nama = String(daftarNama || '').split(/[,;\n]/).map(function (x) { return x.trim().toLowerCase(); }).filter(String);
  if (nama.length) return nama.indexOf(g.nama.trim().toLowerCase()) >= 0;
  return /mapel/i.test(g.peran);
}

function dasbor_(pin, kelas, tiket) {
  var salah;
  if (tiket) {
    var g = bacaTiket_(tiket, typeof RAHASIA_TIKET !== 'undefined' ? RAHASIA_TIKET : '');
    if (!g) return { ok: false, tiket: true, pesan: 'Sesi berakhir. Buka lagi dari Dashboard Guru.' };
    if (!bolehTiket_(g, pengaturan_()['Nama Guru PAI'])) return { ok: false, tiket: true, pesan: 'Dashboard PAI hanya untuk guru PAI dan Kepala Sekolah.' };
  } else {
    salah = cekPinGuru_(pin);
  }
  if (salah) return { ok: false, pesan: salah };
  var sh = db_().getSheetByName('Aktivitas'), v = sh.getDataRange().getValues(), judul = v[0];
  var baris = v.slice(1).map(function (r) { var o = {}; judul.forEach(function (j, i) { o[j] = r[i]; }); return o; });
  var h = ringkas_(baris, kelas);
  h.ok = true; h.kelas = kelas; h.dibuat = new Date().toISOString();
  return h;
}

/* ---------- pemasangan ---------- */

/** Jalankan sekali dari editor: membuat spreadsheet "DB Belajar PAI SD N Bugangin". */
function setupAwal() {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('DB_ID')) { Logger.log('Sudah disiapkan: ' + props.getProperty('DB_ID')); return; }
  var ss = SpreadsheetApp.create('DB Belajar PAI SD N Bugangin');
  var akt = ss.getSheets()[0].setName('Aktivitas');
  akt.getRange(1, 1, 1, KOLOM_AKTIVITAS.length).setValues([KOLOM_AKTIVITAS]).setFontWeight('bold');
  akt.getRange('C:C').setNumberFormat('@');
  akt.setFrozenRows(1);
  var atur = ss.insertSheet('Pengaturan');
  atur.getRange(1, 1, 2, 3).setValues([
    ['Kunci', 'Nilai', 'Keterangan'],
    ['PIN Guru PAI', '', 'Isi minimal 6 karakter. Hanya untuk guru PAI membuka Dashboard Guru. Jangan dibagikan ke siswa.'],
    ['Nama Guru PAI', '', 'Nama persis seperti di Dashboard Guru (pisahkan dengan koma). Kosong = semua Guru Mapel boleh membuka Dashboard PAI.']
  ]);
  atur.getRange(1, 1, 1, 3).setFontWeight('bold');
  atur.getRange('B2').setNumberFormat('@');
  props.setProperty('DB_ID', ss.getId());
  Logger.log('DB dibuat: ' + ss.getUrl());
}

if (typeof module !== 'undefined') {
  module.exports = { periksaKiriman_: periksaKiriman_, ringkas_: ringkas_, EVENT_BOLEH: EVENT_BOLEH, bacaTiket_: bacaTiket_, bolehTiket_: bolehTiket_ };
}
