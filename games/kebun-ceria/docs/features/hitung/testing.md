# Hitung: testing

**Diperbarui:** 2026-12-20 · [Design](design.md) · [Implementation](implementation.md)

## Acceptance criteria
- [x] T1–T2: mengetuk N benda menyelesaikan permintaan dan kembali ke Kebun. *(browser check 2026-12-20: Chromium headless, 390×844 sentuh, `tests/playtest.cjs` 14 putaran, audio sebagian belum ada)*
- [x] T1–T2: ketukan beruntun pada semua benda (dua kali) berhenti tepat di isi = N. *(browser check 2026-12-20, `tests/ketuk-cepat.cjs`: N=2, isi=2)*
- [x] Ketukan saat permintaan masih dibacakan tetap dihitung. *(sama: sebelum perbaikan isi=0, sesudah isi=N)*
- [x] T3+: isi > N lalu ketuk hewan → kelebihan kembali satu per satu dan permintaan selesai. *(`SALAH=1 tests/playtest.cjs`, putaran 7: N=3, isi 4 → 3, selesai)*
- [x] Tingkat naik setelah 3 permintaan tanpa keliru (T1 → T5 dalam 14 putaran sempurna). *(`tests/playtest.cjs` 14 putaran)*
- [x] Petunjuk muncul setelah ±6 dtk tanpa ketukan. *(browser check 2026-12-20, 360×640: `.item.hint` muncul setelah 5,8 dtk)*
- [x] Adegan tetap pas saat HP diputar di tengah aktivitas. *(browser check 2026-12-20: 390×844 → 844×390 → 390×844, screenshot)*
- [x] Isi < N lalu ketuk hewan → permintaan belum selesai, titik kosong ditandai; menambah benda lalu memberi lagi menyelesaikannya, dan satu kali keliru tidak menurunkan tingkat. *(`tests/kurang.cjs` 2026-12-20: T3, N=2, isi 1 → selesai=false; +1 → selesai, tingkat tetap 3, beruntun 0)*
- [x] Tingkat turun setelah 2 kali keliru dalam satu permintaan. *(`tests/turun.cjs` 2026-12-20: T3, beri 1 dua kali lalu lengkapi → tingkat 2, beruntun 0; 2 kali dijalankan)*
- [x] Setelah "masih kurang", wortel berikutnya langsung bisa diketuk (memotong penjelasan). *(`tests/kurang.cjs` 2026-12-20: sebelum perbaikan, ketukan diabaikan saat N ≥ 3; sesudahnya lolos 4/4 dengan N = 2–5)*
- [x] Mengetuk saat suara pembuka tidak mematikan petunjuk diam. *(`tests/turun.cjs`: petunjuk muncul 6,0 dtk setelah ketukan terakhir)*
- [ ] Suara angka terdengar berurutan tanpa tumpang tindih di HP. *(not proven: butuh perangkat dan telinga)*

## Playtest checks
1. HP tegak, anak 3 tahun: ketuk hewan di Kebun, petik wortel. Diharapkan: anak mengetuk tanpa diberi tahu dalam 10 dtk pertama.
2. Anak 5 tahun sampai T3: apakah ia mengerti harus mengetuk hewan untuk memberi? Catat berapa kali petunjuk "Berikan ke …" muncul.

## History
- 2026-12-20: kriteria ditulis.
