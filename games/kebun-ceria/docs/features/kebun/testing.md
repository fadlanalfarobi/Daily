# Kebun (hub): testing

**Diperbarui:** 2026-12-20 · [Design](design.md) · [Implementation](implementation.md)

## Acceptance criteria
- [x] Setiap permintaan yang selesai membuat satu petak mekar, dan jumlahnya tersimpan. *(browser check 2026-12-20: `tests/playtest.cjs`, `state.mekar` naik 1 per putaran)*
- [x] Petak ke-12 memicu panen raya, hiasan kupu-kupu muncul, dan petak kembali menjadi tunas. *(`tests/playtest.cjs` 12 putaran: `siklus=1`, `hiasan=["kupu"]`, screenshot k12)*
- [x] Ketukan pada hewan yang masih berjalan masuk membuka aktivitas satu kali. *(`tests/ketuk-cepat.cjs`: dua ketukan saat berjalan → satu layar Hitung)*
- [x] Tampil di 360×640, 390×844, 768×1024, dan 844×390 (kolom tegak di tengah). *(browser check 2026-12-20, screenshot)*
- [ ] Ajakan muncul setelah 8 dtk diam, lalu setelah 16 dtk. *(not proven: belum diukur)*
- [ ] Progres bertahan setelah browser ditutup dan dibuka lagi di HP. *(not proven: butuh perangkat)*

## Playtest checks
1. Anak membuka game untuk kedua kalinya: kebun masih berisi bunga dari sesi sebelumnya.

## History
- 2026-12-20: kriteria ditulis.
