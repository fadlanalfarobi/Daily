# Hitung

**Status:** in progress · **Diperbarui:** 2026-12-20 · [GDD](../../GDD.md) · [Implementation](implementation.md) · [Testing](testing.md)

Aktivitas inti kebun. Seekor hewan meminta sejumlah sayur atau buah: "Kelinci mau **tiga** wortel!" Di layar ada tanaman berisi wortel yang bisa dipetik, keranjang, dan gelembung berisi titik (●●●) sebanyak permintaan. Setiap ketukan memetik satu wortel ke keranjang, dan Nek Asih menyebut angkanya keras-keras. Anak belajar **membilang satu per satu** (satu ketukan = satu angka) dan **berhenti di jumlah yang diminta**. Melayani pilar **Satu sentuhan cukup** dan **Tidak ada salah yang menghukum**.

## Rules
1. Adegan tegak: **atas** hewan dengan gelembung titik sebanyak `N`; **tengah** keranjang; **bawah** (zona jempol) `N + ekstra` benda di tanaman/tanah dalam grid 4 kolom. Nek Asih membacakan permintaannya, dan gelembung titik berkedip satu per satu bersamaan.
2. Benda sudah bisa diketuk sejak adegan muncul. Ketukan saat Nek Asih masih membacakan permintaan memotong suara itu dan langsung mulai menghitung. Mengetuk satu benda memindahkannya ke keranjang (melayang 0,4 dtk). Satu titik di gelembung terisi, dan suara Nek Asih menyebut angka berikutnya ("satu", "dua", …). Satu ketukan selalu = satu benda; ketukan pada benda yang sedang melayang diabaikan.
3. **Tingkat 1–2 (selesai otomatis):** saat isi keranjang = `N`, benda tersisa berhenti bisa diketuk, lalu hewan menerima keranjang → perayaan → kembali ke [Kebun](../kebun/design.md).
4. **Tingkat 3–5 (anak memutuskan):** benda tetap bisa diketuk sampai habis. Anak mengetuk **hewan** untuk memberikan keranjang.
   - Isi = `N`: perayaan.
   - Isi < `N`: hewan berkata "Masih kurang…", Nek Asih menghitung isi keranjang bersama titik di gelembung, dan titik yang belum terisi berkedip.
   - Isi > `N`: hewan berkata "Kebanyakan!", satu benda kembali ke tanaman setiap 0,5 dtk sambil dihitung mundur sampai = `N`, lalu perayaan. Anak tidak perlu mengulang dari awal.
5. Mengetuk keranjang kapan saja membuat Nek Asih menghitung isinya ulang, sambil setiap benda di keranjang memantul bergiliran.
6. Benda dan hewan dipilih bergantian: wortel/kelinci, jagung/ayam, apel/kambing, roti/bebek, kubis/sapi (D-008). Benda hasil panen dicatat untuk [Masak sup](../../GDD.md#feature-index).
7. Setelah perayaan, kesulitan diperbarui oleh Kesulitan adaptif (aturan di tabel Numbers sampai fitur itu dirancang).

## Numbers
| Name | Value | Unit | What to watch in playtests |
|---|---|---|---|
| tingkat_awal | 1 | tingkat | Anak 5 tahun bosan di awal |
| rentang N per tingkat | T1: 1–3, T2: 1–5, T3: 2–5, T4: 3–7, T5: 5–10 [ASSUMPTION] | benda | Di tingkat mana anak mulai salah membilang |
| kolom_grid_benda_sedikit | 3 (bila ≤ 6 benda) | kolom | Benda besar (≈ 30u) terlalu rapat |
| ekstra | T1–2: 2, T3–5: 3 [ASSUMPTION] | benda | Pengecoh terlalu sedikit sehingga berhenti di N tidak terasa sebagai keputusan |
| naik_tingkat | 3 [ASSUMPTION] | permintaan benar berturut-turut | Naik terlalu cepat |
| turun_tingkat | 2 [ASSUMPTION] | kali keliru dalam satu permintaan | Anak terjebak di tingkat yang terlalu sulit |
| petunjuk_diam | 6 [ASSUMPTION] | detik tanpa ketukan | Petunjuk muncul sebelum anak sempat berpikir |
| ukuran_target_benda | ≥ 80 (T1–T4 ≥ 88) | px CSS | Ketukan meleset atau mengenai dua benda; T5 punya sampai 13 benda dalam 4 baris |
| kolom_grid_benda | 4 | kolom | Baris keempat terlalu dekat ke tepi bawah layar |
| perayaan | 1,2 | detik | Anak mengetuk lagi sebelum perayaan selesai |

## Feel and UI
- Petunjuk (diam `petunjuk_diam` dtk atau keliru): benda terdekat ke keranjang memantul, dan Nek Asih berkata "Ketuk wortelnya, sayang."
- Angka selalu tampil sebagai titik, bukan sebagai angka tertulis. Angka tertulis kecil di bawah titik hanya muncul di T4–T5 [ASSUMPTION].
- Benda yang masuk keranjang ditata rapi dalam deret berisi 5 (kelompok lima), supaya mudah dihitung oleh mata dan memperkenalkan "lima" sebagai satu kelompok.

## Edge cases
- Anak mengetuk sangat cepat: setiap ketukan diantrikan dan suara angka diputar berurutan tanpa tumpang tindih; angka terakhir yang diucapkan selalu = isi keranjang.
- Ketukan pada hewan di Tingkat 1–2 sebelum keranjang penuh: hewan melambai, Nek Asih mengulang permintaan.
- N = 1: kalimat memakai "satu" ("Ayam mau satu jagung"); gelembung berisi satu titik.

## Open questions
- [ASSUMPTION] Rentang N T5 sampai 10 cukup untuk anak 5 tahun; mungkin perlu "kelompok lima" (tangan) di T5.

## History
- 2026-12-19: dirancang.
- 2026-12-19: tata letak tegak (D-007).
- 2026-12-20: kode M1; ketukan memotong suara pembuka; pasangan sapi diganti kubis (D-008).
