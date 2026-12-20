# Layar mulai

**Status:** in progress · **Diperbarui:** 2026-12-20 · [GDD](../../GDD.md)

Layar pertama: judul untuk orang tua, Nek Asih bersama kelinci dan ayam, dan satu tombol bulat besar ▶ yang berdenyut. Ketukan pertama di sini membuka izin audio browser (wajib di iOS dan Chrome), jadi semua suara baru diputar setelahnya.

## Rules
1. Saat layar muncul, game mulai memuat `audio/naskah.json` dan semua MP3. Bilah tipis di bawah menunjukkan kemajuan, lalu hilang saat selesai.
2. Mengetuk ▶ membuka konteks audio, berbunyi "pop", lalu masuk ke Kebun begitu audio selesai dimuat atau setelah `tunggu_maks`, mana yang lebih dulu.
3. Ketukan ganda pada ▶ hanya membuka Kebun satu kali.

## Numbers
| Name | Value | Unit | What to watch in playtests |
|---|---|---|---|
| ukuran_tombol | 40 | u (≈ 144 px di lebar 360) | Anak mengetuk judul atau gambar, bukan tombol |
| tunggu_maks | 4 | detik | Koneksi lambat: Kebun terbuka tanpa suara pertama |

## History
- 2026-12-20: dirancang dan diimplementasikan (M1).
