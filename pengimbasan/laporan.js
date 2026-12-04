/* Unduh laporan Word per kunjungan (Pendampingan 1 / 2).
   Isi lengkap diambil dari server dengan kata sandi pendampingan (aksi ambilLaporan),
   lalu disusun menjadi .docx di peramban (pustaka docx). Tidak ada data yang disimpan. */
(function () {
  const DOCX_URL = 'https://cdn.jsdelivr.net/npm/docx@9.5.1/dist/index.iife.js';
  let muatDocx = null;
  function pustaka() {
    if (window.docx) return Promise.resolve(window.docx);
    if (!muatDocx) muatDocx = new Promise((ok, gagal) => {
      const s = document.createElement('script'); s.src = DOCX_URL;
      s.onload = () => window.docx ? ok(window.docx) : gagal(new Error('docx'));
      s.onerror = () => { muatDocx = null; gagal(new Error('docx')); };
      document.head.appendChild(s);
    });
    return muatDocx;
  }

  const NAVY = '1F3864';
  function tglPanjang(t) { if (!t) return ''; const d = new Date(t + 'T00:00:00'); return isNaN(d) ? t : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); }

  function susun(D, r, ke) {
    const { Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle, ShadingType, HeadingLevel } = D;
    const isi = v => String(v == null ? '' : v).trim();
    const baris = (teks, o) => {
      const t = isi(teks), bag = t ? t.split(/\r?\n/) : ['-'];
      return bag.map((x, i) => new TextRun(Object.assign({ text: x, break: i ? 1 : 0, size: 22 }, o || {})));
    };
    const p = (teks, o) => new Paragraph({ children: baris(teks, o && o.run), spacing: { after: 80 }, alignment: o && o.align });
    const judul = t => new Paragraph({ children: [new TextRun({ text: t, bold: true, size: 24, color: NAVY })], spacing: { before: 240, after: 100 } });
    const sel = (teks, o) => new TableCell({
      children: [new Paragraph({ children: baris(teks, o && o.run) })],
      width: o && o.w ? { size: o.w, type: WidthType.PERCENTAGE } : undefined,
      shading: o && o.kepala ? { type: ShadingType.CLEAR, color: 'auto', fill: NAVY } : undefined,
      margins: { top: 60, bottom: 60, left: 100, right: 100 } });
    const tabel = (baris2, lebar) => new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: kol(lebar || [38, 62]), rows: baris2.map(b => new TableRow({ children: b.map((x, i) => (x instanceof TableCell) ? x : sel(x, { w: lebar && lebar[i] })) })) });
    const kepala = (judul2, lebar) => new TableRow({ tableHeader: true, children: judul2.map((t, i) => sel(t, { kepala: true, w: lebar[i], run: { bold: true, color: 'FFFFFF' } })) });
    const LEBAR = 9638, kol = persen => persen.map(x => Math.round(LEBAR * x / 100));
    const jeda = () => new Paragraph({ children: [], spacing: { after: 60 } });
    const pasang = daftar => tabel(daftar.filter(x => x).map(([k, v]) => [new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: k, bold: true, size: 22 })] })], width: { size: 38, type: WidthType.PERCENTAGE }, margins: { top: 60, bottom: 60, left: 100, right: 100 } }), sel(v, { w: 62 })]));
    const tagihan = (kunci) => {
      const lebar = [7, 48, 20, 25];
      const item = (window.ITEMS_LAPORAN[kunci] || []).filter(x => ke === '2' || x[4] === '1');
      return new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: kol(lebar), rows: [kepala(['No', 'Tagihan', 'Keadaan', 'Keterangan'], lebar)].concat(item.map((x, i) =>
        new TableRow({ children: [sel(String(i + 1), { w: lebar[0] }), sel(x[1], { w: lebar[1] }), sel(isi(r[x[0]]) || 'belum diisi', { w: lebar[2], run: { bold: true } }), sel(x[2] || '-', { w: lebar[3], run: { size: 18 } })] }))) });
    };
    const dua = ke === '2';
    const sumber = r.peran === 'Pengimbas' ? 'Terverifikasi pengimbas' : 'Laporan mandiri satuan pendidikan';
    const anak = [
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'LAPORAN PENDAMPINGAN ' + ke + ' SATUAN PENDIDIKAN IMBAS', bold: true, size: 28, color: NAVY })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Program Pengimbasan · SD Negeri Bugangin', size: 22 })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: dua ? 'Tahap: melaksanakan, mengevaluasi, mengendalikan' : 'Tahap: menetapkan, memetakan, merencanakan', italics: true, size: 20 })] }),
      judul('A. Identitas'),
      pasang([['Satuan pendidikan', r.sekolah], ['Tanggal pendampingan', tglPanjang(r.tanggal)], ['Pendampingan ke-', ke], ['Diisi oleh', r.peran + ' (' + sumber + ')'],
        ['Nama pengisi', r.pengisi], ['Kepala sekolah', r.kepsek], ['Guru yang hadir', r.guru_hadir],
        ['Jumlah guru peserta / jumlah guru di sekolah', (isi(r.jml_peserta) || '-') + ' / ' + (isi(r.jml_guru) || '-')]]),
      judul('B. Benang merah SPMI → Litnum → Digitalisasi'),
      pasang([dua ? ['Benang merah sama dengan Pendampingan 1?', r.b_tetap] : null, ['Indikator prioritas SPMI (LK-1)', r.b_spmi], ['Kompetensi prioritas Litnum (LK-B)', r.b_litnum],
        ['Tujuan pembelajaran (LK-D)', r.b_tp], ['Topik/kompetensi MPI', r.b_mpi], ['Keselarasan', r.b_selaras]]),
      judul('C. Status tiap program'),
      pasang([['SPMI', r.c_spmi], ['Literasi dan Numerasi', r.c_litnum], ['Digitalisasi Pembelajaran', r.c_digital]]),
      judul('D. SPMI'), tagihan('d'), jeda(),
      pasang([['Kegiatan benahi (LK-3)', r.d_kegiatan], ['Kondisi awal (LK-3)', r.d_awal], ['Target keberhasilan (LK-3)', r.d_target],
        dua ? ['Realisasi hasil', r.d_realisasi] : null, dua ? ['Ketercapaian target', r.d_capai] : null, ['Catatan SPMI', r.d_catatan]]),
      judul('E. Literasi dan Numerasi'), tagihan('e'), jeda(),
      pasang([['Level pelaksanaan Litnum', r.e_level], ['Catatan Litnum', r.e_catatan]]),
      judul('F. Digitalisasi Pembelajaran'), tagihan('f'), jeda(),
      pasang([['Guru membuat MPI', r.f_buat], ['MPI jadi', r.f_jadi], ['RPP TPACK memuat MPI', r.f_rpp], ['Sudah praktik di kelas', r.f_praktik], ['Catatan Digitalisasi', r.f_catatan]]),
      judul('G. Refleksi dan tindak lanjut'),
      pasang([['Praktik baik', r.g_baik], ['Kendala', r.g_kendala], ['Dukungan yang diperlukan', r.g_dukungan],
        dua ? ['Hasil refleksi', r.g_refleksi] : null, dua ? ['Rekomendasi perbaikan', r.g_rekomendasi] : null, ['Rencana tindak lanjut', r.g_rtl],
        dua ? null : ['Tanggal Pendampingan 2', tglPanjang(r.g_tgl_berikut)], dua ? null : ['Fokus Pendampingan 2', r.g_fokus_berikut],
        ['Tautan foto lembar bertanda tangan', r.foto]]),
      dua ? p('Catatan: isian yang tidak diubah pada Pendampingan 2 dibawa dari Pendampingan 1.', { run: { italics: true, size: 18 } }) : jeda(),
      new Paragraph({ spacing: { before: 300 }, children: [] }),
      new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: kol([50, 50]),
        borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE }, insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE } },
        rows: [new TableRow({ children: [['Kepala Satuan Pendidikan', r.kepsek], ['Pengimbas', r.peran === 'Pengimbas' ? r.pengisi : '']].map(([jab, nama]) => new TableCell({ width: { size: 50, type: WidthType.PERCENTAGE },
          children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: jab, size: 22 })] }), new Paragraph({ children: [] }), new Paragraph({ children: [] }), new Paragraph({ children: [] }),
            new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: isi(nama) || '(.................................)', bold: true, underline: isi(nama) ? {} : undefined, size: 22 })] })] })) })] })
    ];
    return new D.Document({ creator: 'SD N Bugangin', title: 'Laporan Pendampingan ' + ke + ' ' + r.sekolah,
      styles: { default: { document: { run: { font: 'Arial', size: 22 } } } },
      sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, children: anak }] });
  }

  async function unduh(sekolah, ke, pin) {
    const res = await window.kirimApi({ aksi: 'ambilLaporan', pin: pin, sekolah: sekolah, ke: ke });
    if (!res.ok) return res;
    if (!res.data) return { ok: false, pesan: 'Data Pendampingan ' + ke + ' ' + sekolah + ' belum ada.' };
    const D = await pustaka();
    const blob = await D.Packer.toBlob(susun(D, res.data, String(ke)));
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'Laporan Pendampingan ' + ke + ' - ' + sekolah + '.docx';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    return { ok: true };
  }

  // tombol di kartu progres (dibuat oleh kunjungan() di halaman)
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-unduh-ke]'); if (!b) return;
    const kotak = b.closest('.visit'), m = kotak.querySelector('[data-unduh-msg]'), isian = kotak.querySelector('[data-unduh-pin]');
    let pin = ''; try { pin = sessionStorage.getItem('pendampingan-pin') || ''; } catch (x) {}
    if (!pin && isian) pin = isian.value.trim();
    if (!pin) { kotak.querySelector('[data-unduh-sandi]').hidden = false; isian.focus(); m.className = 'msg err'; m.textContent = 'Masukkan kata sandi pendampingan, lalu tekan Unduh lagi.'; return; }
    b.disabled = true; m.className = 'msg ok'; m.textContent = 'Menyusun laporan…';
    try {
      const r = await unduh(b.getAttribute('data-sekolah'), b.getAttribute('data-unduh-ke'), pin);
      if (r.ok) { try { sessionStorage.setItem('pendampingan-pin', pin); } catch (x) {} kotak.querySelector('[data-unduh-sandi]').hidden = true; m.textContent = 'Laporan sudah diunduh. Buka berkasnya di Word.'; }
      else { m.className = 'msg err'; m.textContent = r.pesan || 'Gagal mengambil laporan.';
        if (/sandi/i.test(r.pesan || '')) { try { sessionStorage.removeItem('pendampingan-pin'); } catch (x) {} kotak.querySelector('[data-unduh-sandi]').hidden = false; if (isian) isian.value = ''; } }
    } catch (x) { m.className = 'msg err'; m.textContent = 'Tidak dapat mengunduh. Periksa sinyal, lalu coba lagi.'; }
    b.disabled = false;
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('[data-unduh-pin]')) e.target.closest('.visit').querySelector('[data-unduh-ke]').click(); });
})();
