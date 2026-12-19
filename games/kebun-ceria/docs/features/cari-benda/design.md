# Cari benda

**Status:** designed · **Diperbarui:** 2026-12-19 · [GDD](../../GDD.md)

Teka-teki utama di dalam rumah Nek Asih, dimulai dari **dapur**. Satu gambar dapur penuh benda sehari-hari. Nek Asih meminta: "Nenek mau masak. Mana **panci**?" Anak mencari dan mengetuk panci, lalu Nek Asih mengulang namanya: "Ini panci!" Anak belajar **kosakata benda rumah tangga** dengan mendengar nama → mencari → mendengar nama lagi. Setiap teka-teki yang selesai memberi satu bibit untuk [Kebun](../kebun/design.md) (D-005).

## Rules
1. Adegan dapur tegak menampilkan `jumlah_benda` benda dari daftar kosakata, masing-masing di tempat yang masuk akal: rak dinding di atas (piring, mangkuk, gelas), kulkas tinggi di sisi kanan, kompor dan meja di bawah (panci, wajan, teko, sendok, garpu). Benda yang paling sering dicari diletakkan di zona jempol bagian bawah.
2. Satu putaran = `soal_per_putaran` benda yang dicari berurutan. Untuk setiap soal, Nek Asih mengucapkan kalimat permintaan, lalu menunggu.
3. Ketukan pada benda yang benar: benda membesar 1,2× dan bersinar, Nek Asih berkata "Ini [nama]!" lalu satu pujian pendek, dan benda itu tetap bersinar samar sampai putaran selesai.
4. Ketukan pada benda lain: benda itu bergoyang dan Nek Asih menyebut namanya dengan ramah ("Itu gelas."), lalu mengulang permintaan. Ini tetap jadi kesempatan belajar kata, bukan kesalahan.
5. Petunjuk bertingkat: keliru 2 kali atau diam `petunjuk_diam` dtk → benda yang dicari memantul pelan. Keliru 4 kali → benda yang dicari bersinar terang dan benda lain meredup.
6. Setelah putaran selesai, lampu dapur menyala (jika belum), satu bibit melayang keluar jendela, dan layar kembali ke Rumah.
7. Kosakata dapur v1: sendok, garpu, piring, mangkuk, gelas, panci, wajan, teko, kulkas, kompor. Benda yang dicari dipilih acak tanpa mengulang dalam satu putaran, dan benda yang lebih jarang ditanyakan diprioritaskan.

## Numbers
| Name | Value | Unit | What to watch in playtests |
|---|---|---|---|
| jumlah_benda T1 / T2 / T3 | 4 / 6 / 10 [ASSUMPTION] | benda di adegan | Layar terlalu ramai di HP kecil (360 × 640) |
| soal_per_putaran | 3 [ASSUMPTION] | soal | Anak berhenti di tengah putaran |
| petunjuk_diam | 6 [ASSUMPTION] | detik | Sama dengan Hitung |
| ukuran_target_benda | ≥ 88 | px CSS | Benda kecil (sendok, garpu) sulit diketuk; area ketuk boleh lebih besar dari gambarnya |

## Edge cases
- Dua benda bertumpuk (sendok di dalam mangkuk): area ketuk tidak boleh tumpang tindih; susun adegan supaya setiap benda punya area sendiri.
- Ketukan pada latar (dinding, lantai): tidak ada reaksi suara, hanya riak kecil di titik ketuk supaya anak tahu ketukannya terbaca.

## Open questions
- [ASSUMPTION] Variasi kalimat permintaan diberi alasan ("Nenek mau minum. Mana gelas?") untuk melatih fungsi benda; ini sekaligus menyiapkan aktivitas "Butuh apa?" nanti.

## History
- 2026-12-19: dirancang.
- 2026-12-19: tata letak tegak (D-007).
