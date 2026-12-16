# Tumbuh: website pengembangan diri

Aplikasi web statis satu berkas (`index.html`), berbahasa Indonesia, mobile-first. Tanpa server, tanpa build, tanpa akun.

## Prinsip

Tenang dan minimalis. Satu layar untuk satu aksi utama. Konten singkat yang selalu berujung pada aksi atau refleksi. Bahasa yang hangat dan tidak menghakimi. Jurnal tetap privat.

## Menu

Navigasi bawah: **Hari ini · Kebiasaan · Fokus · Jurnal · Lainnya**.

- **Mulai (onboarding):** pilih satu dari enam pilar (Pikiran, Tubuh, Keterampilan, Relasi, Keluarga, Keuangan) dan jam pengingat harian.
- **Hari ini:** satu ide singkat dari 180 ide di enam pilar. Pilar utamamu muncul 2 dari 5 hari, sisanya bergantian dari pilar lain. Tidak ada ide yang berulang selama 75 hari pertama. Pilar Keluarga berisi ide untuk pasangan, anak, orang tua, dan suasana di rumah, satu aksi kecil yang bisa dicentang (sebagian dilengkapi timer), dan satu pertanyaan refleksi.
- **Kebiasaan:** centang harian, streak ringan (satu hari bolos tidak memutus streak), dan riwayat 7 hari terakhir.
- **Fokus:** timer pomodoro 25/5/15 menit dengan hitungan sesi harian.
- **Jurnal:** suasana hati, lalu 1 sampai 3 pertanyaan per hari (bisa ganti pertanyaan), tersimpan otomatis. Pertanyaan ke-2 dan ke-3 diambil dari kumpulan 30 pertanyaan yang berganti tiap hari.
- **Lainnya:**
  - Review mingguan: apa yang berjalan, apa yang macet, pilar minggu depan.
  - Target pribadi dengan pilar, tenggat, dan progres.
  - Roda kehidupan: 8 area hidup sebagai grafik radar.
  - Enam pilar pertumbuhan: ketuk praktik untuk menjadikannya kebiasaan.
  - Program 30 hari yang menandai minggu tempat kamu berada.
  - Pengaturan & data: pilar utama, pengingat, kunci jurnal, ekspor dan impor.

## Data dan privasi

- Semua data disimpan di `localStorage` peramban (kunci berawalan `tumbuh.`) dan tidak dikirim ke mana pun.
- Jurnal dan review bisa dikunci dengan kata sandi. Isinya dienkripsi AES-GCM 256-bit (kunci dari PBKDF2-SHA-256) langsung di perangkat. Kata sandi yang lupa tidak bisa dipulihkan.
- **Ekspor:** cadangan lengkap (.json), jurnal (.txt), dan kebiasaan (.csv). **Impor:** pulihkan dari berkas cadangan .json untuk pindah perangkat.

## Pengingat

Website hanya bisa menampilkan notifikasi saat sedang terbuka. Supaya pengingat tetap muncul saat website ditutup, gunakan tombol "Tambahkan ke kalender" untuk mengunduh acara kalender harian (.ics).

## Cara membuka

Buka `index.html` langsung di peramban, atau jalankan server lokal:

```sh
python3 -m http.server 8000
```

lalu kunjungi `http://localhost:8000`. Bisa juga dengan peramban Ladybird:

```sh
ladybird file://$PWD/index.html
```

## Pasang di Android (PWA)

Website ini bisa dipasang seperti aplikasi:

1. Buka alamat websitenya di **Chrome** Android (harus lewat https, misalnya GitHub Pages).
2. Ketuk menu titik tiga, lalu **Tambahkan ke layar utama** (atau **Instal aplikasi**).
3. Buka dari ikon **Tumbuh** di layar utama. Tampilannya layar penuh dan bisa dibuka tanpa internet.

Data tetap tersimpan di peramban perangkat itu. Gunakan ekspor di menu Lainnya, Pengaturan & data, untuk mencadangkan.
Catatan: pengingat dalam aplikasi hanya muncul saat aplikasi terbuka. Gunakan tombol "Tambahkan ke kalender" agar pengingat tetap berbunyi saat aplikasi ditutup.

Berkas yang dipakai: `manifest.webmanifest`, `sw.js` (service worker untuk mode offline), dan ikon `icon-*.png`. Setelah mengubah `index.html`, naikkan nomor `V` di `sw.js` jika ingin memaksa cache lama diganti.

## Hosting dengan GitHub Pages

`index.html` ada di root repo (bersama manifest dan service worker), jadi bisa langsung dipublikasikan: buka Settings, Pages, pilih "Deploy from a branch", lalu branch `main` dan folder `/ (root)`. Alamatnya: `https://fadlanalfarobi.github.io/Daily/`.

## Sinkronisasi antarperangkat (opsional)

Jika halaman dibuka lewat **claude.ai** (tautan artifact atau aplikasi Claude), data otomatis disinkronkan ke ruang pribadi akun Claude-mu, sehingga sama di HP dan laptop. Data tetap disimpan lebih dulu di peramban. Di GitHub Pages atau PWA sinkronisasi tidak aktif dan aplikasi bekerja seperti biasa. Jika dua perangkat mengubah hal yang sama sebelum sempat tersinkron, yang terakhir disimpan yang dipakai.
