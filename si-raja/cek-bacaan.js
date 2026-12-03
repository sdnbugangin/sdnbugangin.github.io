/* Pemeriksa bank bacaan Si Raja: node si-raja/cek-bacaan.js (harus "0 masalah"). */
const fs = require('fs'); global.window = {};
eval(fs.readFileSync(__dirname + '/bacaan.js', 'utf8'));
const B = window.BACAAN_SIRAJA, masalah = [], id = {};
const JML = { A: 4, B: 5, C: 6 }, JENIS = { A: ['Siapa', 'Apa', 'Di mana', 'Kapan'], B: ['Siapa', 'Apa', 'Di mana', 'Kapan'], C: ['Siapa', 'Apa', 'Di mana', 'Kapan', 'Mengapa', 'Bagaimana'] };
B.forEach(b => {
  if (id[b.id]) masalah.push(b.id + ': id ganda'); id[b.id] = 1;
  if (b.soal.length !== JML[b.fase]) masalah.push(b.id + ': jumlah soal ' + b.soal.length);
  const teks = b.teks.join('\n');
  b.soal.forEach((s, i) => {
    if (!JENIS[b.fase].includes(s.jenis)) masalah.push(b.id + ' soal ' + (i + 1) + ': jenis ' + s.jenis);
    const n = teks.split(s.kutip).length - 1;
    if (n === 0) masalah.push(b.id + ' soal ' + (i + 1) + ': kutip tidak ada di bacaan: "' + s.kutip + '"');
    if (n > 1) masalah.push(b.id + ' soal ' + (i + 1) + ': kutip muncul ' + n + ' kali (stabilo di kemunculan pertama): "' + s.kutip + '"');
  });
});
const per = {}; B.forEach(b => { const k = b.fase + ' minggu ' + b.minggu; per[k] = (per[k] || 0) + 1; });
console.log('bacaan:', B.length, '| per fase/minggu:', JSON.stringify(per));
console.log(masalah.length + ' masalah'); masalah.forEach(m => console.log(' - ' + m));
process.exit(masalah.length ? 1 : 0);
