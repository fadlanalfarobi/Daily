# Kebun (hub)

**Status:** in progress · **Diperbarui:** 2026-12-20 · [GDD](../../GDD.md) · [Implementation](implementation.md) · [Testing](testing.md)

Layar utama dan "rumah" anak di dalam game. Kebun Nek Asih tampak dari depan di layar tegak: langit dan matahari paling atas, rumah Nek Asih di bawahnya, pagar dengan pintu kebun di tengah, dan 12 petak tanah (4 kolom × 3 baris) di bagian bawah, dekat jempol. Satu hewan tamu menunggu di pintu pagar dengan gelembung permintaan bergambar. Anak mengetuk hewan itu untuk mulai membantu. Setiap bantuan yang selesai membuat satu petak tanah menumbuhkan tanaman dengan animasi mekar. Melayani pilar **Dunia yang tumbuh karena anak**.

## Rules
1. Saat Kebun dibuka, satu hewan tamu berjalan masuk dari kiri dan berhenti di pagar. Nek Asih menyapa: "Lihat, ada kelinci! Ayo kita bantu." Gelembung permintaannya menunjukkan gambar benda dan titik sebanyak jumlah yang akan diminta (N sudah dipilih saat hewan datang).
2. Mengetuk hewan tamu membuka aktivitasnya sebagai adegan penuh layar. Setelah aktivitas selesai, layar kembali ke Kebun dan langsung memainkan animasi mekar pada petak kosong berikutnya (baris paling bawah dulu, kiri → kanan).
3. Hewan tamu bergiliran menurut daftar aktivitas yang aktif: Hitung → Warna → Suara hewan → (ulang). Hewan untuk tiap aktivitas: Hitung = kelinci/ayam/sapi bergantian, Warna = kupu-kupu, Suara hewan = Nek Asih membawa kotak misteri.
4. Jika anak tidak mengetuk apa pun selama `diam_ajak` detik, hewan tamu melambai dan Nek Asih mengajak lagi. Setelah itu tidak diulang terus; ajakan berikutnya baru muncul setelah `diam_ajak` × 2.
5. Mengetuk rumah membuka [Rumah](../../GDD.md#feature-index). Mengetuk tanaman yang sudah mekar membuatnya bergoyang dan mengeluarkan bunyi "ting" (mainan bebas, tidak ada tujuan).
6. Saat ke-12 petak sudah mekar, terjadi **Panen raya**: semua hewan yang pernah datang menari, Nek Asih berkata "Kebun kita penuh! Terima kasih, sayang!", lalu 12 petak tetap mekar dan di atasnya muncul satu hiasan permanen baru (kupu-kupu, pelangi, kolam, berurutan). Petak kemudian kembali berupa tunas kecil yang bisa mekar lagi menjadi jenis bunga berikutnya.
7. Progres (jumlah petak mekar, jumlah panen raya, hiasan) disimpan di localStorage setelah setiap perubahan. Membuka game lagi melanjutkan dari situ.

## Numbers
| Name | Value | Unit | What to watch in playtests |
|---|---|---|---|
| petak_per_kebun | 12 [ASSUMPTION] | petak | Apakah panen raya terasa tercapai dalam 1–2 sesi |
| diam_ajak | 8 [ASSUMPTION] | detik | Anak bingung harus apa vs merasa didesak |
| durasi_mekar | 1,2 | detik | Anak menunggu animasi selesai atau sudah mengetuk lagi |
| jalan_masuk_hewan | 1,5 | detik | Terlalu lama sebelum bisa diketuk |
| ukuran_target_hewan | ≥ 140 | px CSS | Ketukan yang meleset di sekitar hewan |
| ukuran_petak | ≥ 80 × 72 | px CSS (di lebar 360) | Tanaman mekar terlalu kecil untuk terlihat bagus |

## Edge cases
- Anak mengetuk berkali-kali saat hewan masih berjalan masuk: ketukan pertama dicatat dan aktivitas dibuka begitu hewan berhenti, tanpa membuka dua kali.
- Sesi habis di tengah aktivitas: aktivitas diselesaikan dulu (petak tetap mekar), lalu baru masuk layar Istirahat.
- localStorage penuh atau diblokir (mode privat): game tetap jalan, progres hanya bertahan selama tab terbuka.

## Open questions
- [ASSUMPTION] Hewan tamu yang tersedia di v1: kelinci, ayam, sapi, bebek, kambing, kucing, anjing.
- Perlukah pilihan aktivitas bebas (anak memilih hewan dari 2–3 yang menunggu) untuk anak 5 tahun? Ditunda sampai playtest M2.

## History
- 2026-12-19: dirancang.
- 2026-12-19: tata letak tegak (D-007).
- 2026-12-20: kode M1 (tanpa Rumah: mengetuk rumah baru bergoyang).
