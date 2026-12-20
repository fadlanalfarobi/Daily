# Kebun (hub): testing

**Diperbarui:** 2026-12-20 · [Design](design.md) · [Implementation](implementation.md)

## Acceptance criteria
- [x] Setiap permintaan yang selesai membuat satu petak mekar, dan jumlahnya tersimpan. *(browser check 2026-12-20: `tests/playtest.cjs`, `state.mekar` naik 1 per putaran)*
- [x] Petak ke-12 memicu panen raya, hiasan kupu-kupu muncul, dan petak kembali menjadi tunas. *(`tests/playtest.cjs` 12 putaran: `siklus=1`, `hiasan=["kupu"]`, screenshot k12)*
- [x] Ketukan pada hewan yang masih berjalan masuk membuka aktivitas satu kali. *(`tests/ketuk-cepat.cjs`: dua ketukan saat berjalan → satu layar Hitung)*
- [x] Tampil di 360×640, 390×844, 768×1024, dan 844×390 (kolom tegak di tengah). *(browser check 2026-12-20, screenshot)*
- [x] Gaya krayon: latar digambar ulang saat HP diputar (390×844 → 844×390 → 390×844), dan ketukan tetap jalan di layar Hitung yang diputar. *(browser check 2026-12-20: URL latar berganti, isi keranjang bertambah setelah ketukan saat miring, 0 error)*
- [x] Gaya krayon di HP pendek (412×640): 12 bunga mekar tidak menimpa baris di atasnya; panen raya, pelangi, kolam, dan kupu-kupu tampil. *(browser check 2026-12-20, screenshot)*
- [ ] Ajakan muncul setelah 8 dtk diam, lalu setelah 16 dtk. *(not proven: belum diukur)*
- [ ] Progres bertahan setelah browser ditutup dan dibuka lagi di HP. *(not proven: butuh perangkat)*

## Playtest checks
1. Anak membuka game untuk kedua kalinya: kebun masih berisi bunga dari sesi sebelumnya.

## History
- 2026-12-20: kriteria ditulis.
- 2026-12-20: semua tes diulang dengan gaya buku krayon: `playtest.cjs` 6 putaran (390×844) dan `SALAH=1` 3 putaran (412×640), `kurang`, `turun`, `ketuk-cepat`, `audio-tertahan`: lulus, 0 error.
