# Layar mulai: testing

**Diperbarui:** 2026-12-20 · [Design](design.md) · [Implementation](implementation.md)

## Acceptance criteria
- [x] Mengetuk ▶ membuka Kebun. *(browser check 2026-12-20: Chromium headless, 390×844 sentuh, `tests/playtest.cjs`)*
- [x] Ketukan ganda pada ▶ hanya membuka Kebun satu kali, tanpa error. *(`tests/ketuk-cepat.cjs`)*
- [x] Layar mulai tampil ±1,1 dtk dan semua gambar krayon siap ±3,5 dtk setelah halaman dibuka. *(browser check 2026-12-20: Chromium headless desktop, 390×844 dan 412×640, DPR 2; HP sungguhan belum diukur)*
- [ ] Kebun terbuka dalam 4 dtk di koneksi lambat. *(not proven: belum dites dengan throttling)*
- [ ] Suara terdengar setelah ketukan ▶ di iPhone. *(not proven: butuh perangkat iOS)*

## History
- 2026-12-20: kriteria ditulis.
- 2026-12-20: semua tes diulang dengan gaya buku krayon.
