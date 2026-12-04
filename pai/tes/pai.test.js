// Uji bagian murni server Belajar PAI. Data buatan (bukan data siswa asli).
// Jalankan dari akar repo: node --test pai/tes/*.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const P = require('../apps-script/Kode.gs');
const NOW = new Date('2026-12-05T03:00:00Z');

test('kiriman sah menjadi baris; event asing diabaikan', () => {
  const r = P.periksaKiriman_({ siswa: 'S1', kelas: 3, events: [
    { event: 'masuk', data: {}, waktu: '2026-12-05T02:00:00Z' },
    { event: 'hapus_semua', data: {} },
    { event: 'buka_materi', data: { materi: 'm1' }, waktu: 'bukan tanggal' }] }, NOW);
  assert.equal(r.ok, true);
  assert.equal(r.baris.length, 2);
  assert.deepEqual(r.baris[0].slice(2, 7), ['S1', 3, 'PAI', 1, 'masuk']);
  assert.equal(r.baris[1][1], NOW); // waktu tidak sah → waktu server
});

test('kiriman ditolak: tanpa siswa, kelas salah, terlalu banyak, ID aneh', () => {
  assert.equal(P.periksaKiriman_({ kelas: 3, events: [{ event: 'masuk' }] }, NOW).ok, false);
  assert.equal(P.periksaKiriman_({ siswa: 'S1', kelas: 9, events: [{ event: 'masuk' }] }, NOW).ok, false);
  assert.equal(P.periksaKiriman_({ siswa: 'S1', kelas: 3, events: Array(61).fill({ event: 'masuk' }) }, NOW).ok, false);
  assert.equal(P.periksaKiriman_({ siswa: '<script>', kelas: 3, events: [{ event: 'masuk' }] }, NOW).ok, false);
  assert.equal(P.periksaKiriman_({ siswa: 'S1', kelas: 3, events: [{ event: 'lain' }] }, NOW).ok, false);
});

test('waktu masa depan diganti waktu server; data panjang dipotong', () => {
  const r = P.periksaKiriman_({ siswa: 'S1', kelas: 3, events: [{ event: 'keluar', data: { x: 'a'.repeat(5000) }, waktu: '2030-01-01' }] }, NOW);
  assert.equal(r.baris[0][1], NOW);
  assert.ok(r.baris[0][7].length <= 3000);
});

function baris(id, kelas, w, event, data) { return { Waktu: w, 'ID Siswa': id, Kelas: kelas, Mapel: 'PAI', Semester: 1, Event: event, Data: JSON.stringify(data || {}) }; }

test('ringkasan: langkah, buka materi, riwayat nilai, butir salah, simulasi, posisi', () => {
  const b = [
    baris('S1', 3, '2026-12-05T01:00:00Z', 'masuk'),
    baris('S1', 3, '2026-12-05T01:01:00Z', 'buka_materi', { materi: 'm1' }),
    baris('S1', 3, '2026-12-05T01:05:00Z', 'selesai_baca', { materi: 'm1', durasi: 240 }),
    baris('S1', 3, '2026-12-05T01:06:00Z', 'buka_kartu_hafalan', { materi: 'm1', jumlah: 8 }),
    baris('S1', 3, '2026-12-05T01:08:00Z', 'selesai_hafal', { materi: 'm1', durasi: 120 }),
    baris('S1', 3, '2026-12-05T01:09:00Z', 'mulai_soal', { materi: 'm1' }),
    baris('S1', 3, '2026-12-05T01:20:00Z', 'koreksi_soal', { materi: 'm1', k: 2, benar: false }),
    baris('S1', 3, '2026-12-05T01:20:00Z', 'koreksi_soal', { materi: 'm1', k: 3, benar: true }),
    baris('S1', 3, '2026-12-05T01:20:01Z', 'selesai_soal', { materi: 'm1', skor: 6, total: 12, percobaan: 1, salah: [2] }),
    baris('S1', 3, '2026-12-06T01:00:00Z', 'buka_materi', { materi: 'm1' }),
    baris('S1', 3, '2026-12-06T01:20:00Z', 'selesai_soal', { materi: 'm1', skor: 9, total: 12, percobaan: 2, salah: [] }),
    baris('S1', 3, '2026-12-06T01:30:00Z', 'selesai_simulasi', { skor: 30, total: 37, salah: [5, 9] }),
    baris('S1', 3, '2026-12-06T01:31:00Z', 'keluar', { materi: 'm2', langkah: 'hafal' }),
    baris('S2', 3, '2026-12-05T02:00:00Z', 'koreksi_soal', { materi: 'm1', k: 2, benar: false }),
    baris('S2', 3, '2026-12-05T02:00:01Z', 'selesai_soal', { materi: 'm1', skor: 12, total: 12 }),
    baris('S9', 4, '2026-12-05T02:00:00Z', 'masuk'),
    Object.assign(baris('S3', 3, '2026-12-05T02:00:00Z', 'masuk'), { Mapel: 'IPAS' })
  ];
  const h = P.ringkas_(b, 3);
  assert.equal(h.siswa.length, 2);
  const s1 = h.siswa.find(s => s.id === 'S1'), m = s1.materi.m1;
  assert.deepEqual([m.buka, m.baca, m.hafal, m.soal, m.koreksi, m.kartu], [2, true, true, true, true, 8]);
  assert.deepEqual(m.riwayat, [6, 9]);
  assert.deepEqual([m.best, m.last, m.total], [9, 9, 12]);
  assert.deepEqual(s1.sim.riwayat, [30]);
  assert.deepEqual(s1.sim.salah, [5, 9]);
  assert.deepEqual(s1.posisi, { materi: 'm2', langkah: 'hafal' });
  assert.deepEqual(s1.hari, ['2026-12-05', '2026-12-06']);
  assert.equal(s1.durasi, 360);
  assert.deepEqual(h.butir[2], { benar: 0, salah: 2 });
  assert.deepEqual(h.butir[3], { benar: 1, salah: 0 });
  assert.equal(h.rataMateri.m1.persen, Math.round((9 / 12 * 100 + 100) / 2));
  assert.equal(P.ringkas_(b, 0).siswa.length, 3); // semua kelas, IPAS tetap tidak ikut
});

// ---------- tiket dari Dashboard Guru (tiruan Utilities dengan crypto; rahasia buatan) ----------
const crypto = require('node:crypto');
global.Utilities = {
  computeHmacSha256Signature: (isi, k) => [...crypto.createHmac('sha256', k).update(isi).digest()].map(b => (b > 127 ? b - 256 : b)),
  base64DecodeWebSafe: s => [...Buffer.from(s, 'base64url')],
  newBlob: b => ({ getDataAsString: () => Buffer.from(b.map(x => x & 0xff)).toString('utf8') })
};
const RAHASIA = 'rahasia-uji-buatan';
function buatTiket(o, k) { // sama dengan tiketRPP_ di Program Terintegrasi
  const isi = Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_');
  return isi + '.' + crypto.createHmac('sha256', k || RAHASIA).update(isi).digest('hex');
}
const T = NOW.getTime();

test('tiket sah dibaca; tiket palsu, kedaluwarsa, atau tanpa rahasia ditolak', () => {
  const ok = buatTiket({ n: 'Guru Contoh', p: 'Guru Mapel', k: [], e: T + 3600e3 });
  assert.deepEqual(P.bacaTiket_(ok, RAHASIA, T), { nama: 'Guru Contoh', peran: 'Guru Mapel' });
  assert.equal(P.bacaTiket_(buatTiket({ n: 'X', p: 'Guru Mapel', e: T + 3600e3 }, 'kunci-lain'), RAHASIA, T), null);
  assert.equal(P.bacaTiket_(buatTiket({ n: 'X', p: 'Guru Mapel', e: T - 1 }), RAHASIA, T), null);
  assert.equal(P.bacaTiket_(ok, '', T), null);
  assert.equal(P.bacaTiket_('bukan.tiket', RAHASIA, T), null);
  const [isi, ttd] = ok.split('.'); // isi diubah → tanda tangan tidak cocok
  assert.equal(P.bacaTiket_(isi.slice(0, -2) + 'AA.' + ttd, RAHASIA, T), null);
});

test('siapa boleh membuka Dashboard PAI lewat tiket', () => {
  const ks = { nama: 'Kepala Contoh', peran: 'Kepala Sekolah' }, pai = { nama: 'Guru PAI Contoh', peran: 'Guru Mapel' },
    pjok = { nama: 'Guru PJOK Contoh', peran: 'Guru Mapel' }, kelas = { nama: 'Guru Kelas Contoh', peran: 'Guru Kelas' };
  assert.equal(P.bolehTiket_(ks, 'Guru PAI Contoh'), true);
  assert.equal(P.bolehTiket_(pai, ' guru pai contoh , Lain'), true);
  assert.equal(P.bolehTiket_(pjok, 'Guru PAI Contoh'), false);
  assert.equal(P.bolehTiket_(kelas, ''), false);
  assert.equal(P.bolehTiket_(pjok, ''), true); // daftar kosong → semua Guru Mapel
  assert.equal(P.bolehTiket_(null, ''), false);
});
