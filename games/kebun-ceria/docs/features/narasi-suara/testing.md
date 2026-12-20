# Narasi suara: testing

**Diperbarui:** 2026-12-20 · [Design](design.md) · [Implementation](implementation.md)

## Acceptance criteria
- [x] Game tetap bisa diselesaikan bila file audio hilang. *(browser check 2026-12-20: 14 putaran dengan hanya 10 dari 95 file; tidak ada error selain 404)*
- [x] Batch 10 dan 16 baris terpotong menjadi jumlah file yang sama dengan jumlah baris, dan transkripsi batch cocok dengan naskah. *(`tools/buat_audio.py --batch`, `audio/laporan.json` › `batch_cocok`)*
- [ ] Semua 95 file tersedia. *(not proven: 42/95 per 2026-12-20; kuota gratis harian habis, sisanya dibuat setelah kuota pulih)*
- [ ] Klip yang belum ada dibacakan suara Indonesia bawaan perangkat. *(not proven: Chromium headless tidak punya suara id-ID; butuh HP)*
- [ ] Setiap potongan berisi kalimat yang benar (urutan tidak tertukar). *(not proven per file: hanya jumlah potongan + transkripsi batch yang dicek)*
- [ ] Ucapan terdengar jelas dan beraksen Indonesia di speaker HP. *(not proven: butuh telinga manusia)*
- [ ] Audio berbunyi di iPhone setelah ketukan Main, termasuk dalam mode senyap. *(not proven: butuh perangkat iOS)*

## Playtest checks
1. Dengarkan semua 95 file lewat folder `audio/` atau saat bermain; catat file yang terpotong atau salah ucap, lalu buat ulang dengan `--ulang <id>`.

## History
- 2026-12-20: kriteria ditulis.
- [x] Audio yang tertahan (suspended) tidak membuat game macet. *(`tests/audio-tertahan.cjs` 2026-12-20: sebelum perbaikan, setelah benda terakhir layar tetap di Hitung dan ketukan diabaikan; sesudahnya kembali ke Kebun)*
