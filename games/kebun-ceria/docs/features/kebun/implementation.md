# Kebun (hub): implementation

**Diperbarui:** 2026-12-20 · [Design](design.md) · [Testing](testing.md)

## Approach
`layarKebun(pertama, baruMekar)` di `index.html` membangun adegan setiap kali Kebun dibuka: latar krayon (`BD.kebun`: langit cat air, bukit, jalan setapak, bedeng dengan 12 gundukan) lalu sprite matahari, awan, pohon pisang, rumah, Nek Asih, pagar, dan tanaman. Posisi memakai unit panggung (lebar = 1000) lewat `posU()`; petak dihitung `computePlots(H)`, sama dengan gundukan di latar. Lebar tanaman dibatasi tinggi petak (`ukuranTanaman`) supaya bunga tidak menimpa baris di atas pada HP pendek. Bila `baruMekar`, `mekarkan()` memainkan animasi pada petak `S.mekar` lalu menaikkan hitungan; petak ke-12 memicu `panenRaya()`. Hewan tamu masuk melompat tiga kali lewat `masuk()` (kelinci berganti gambar pose di udara); Nek Asih melambai lewat `lambai()` saat diketuk dan setiap ±11 dtk. Hiasan panen raya: pelangi di belakang rumah, kolam di depan Nek Asih, dan dua kupu-kupu terbang; ketukan saat hewan berjalan dicatat dan dijalankan saat hewan berhenti.

## Code map
| File / module | Role in this feature |
|---|---|
| `index.html` › `layarKebun` | adegan, petak, hiasan, ketuk tanaman/rumah/Nek Asih |
| `index.html` › `mekarkan`, `panenRaya` | tanaman mekar, panen raya, hiasan baru, siklus bunga |
| `index.html` › `datangkanTamu`, `pilihN` | hewan tamu bergiliran, gelembung dengan N titik, ajakan saat diam |
| `index.html` › `layout`, `ukur`, `posU` | kolom tegak `min(lebar, tinggi × 0,62)`; HP miring → kolom di tengah; posisi dalam unit panggung |
| `index.html` › `siapkanAset`, `DAFTAR`, `sprite`, `latarKebun`, `DRAW.*` | semua gambar krayon dibuat sekali saat memuat (3 varian boil per sprite); latar digambar ulang saat ukuran layar berubah (`gambarUlangLatar`) |
| `index.html` › `masuk`, `lambai`, `detak` | gerak 12 fps: hewan melompat masuk, Nek Asih melambai, boil garis, kupu-kupu |

## Data and config
- **Config constants:** `CFG.petakPerKebun` = petak_per_kebun · `CFG.diamAjak` = diam_ajak · `CFG.durasiMekar` = durasi_mekar · `CFG.jalanMasuk` = jalan_masuk_hewan. Bunga per siklus: `BUNGA` (tulip, aster, matahari, mawar); hiasan: `HIASAN` (kupu, pelangi, kolam).
- **Persistence:** `localStorage["kebunCeria.v1"]`: `mekar`, `siklus`, `hiasan[]`, `tamu`. Gagal simpan (mode privat) diabaikan.

## Deviations from design
- Aturan 3: hanya aktivitas Hitung yang ada di M1, jadi semua hewan tamu membawa permintaan Hitung (kelinci, ayam, kambing, bebek, sapi bergiliran).
- Aturan 5: mengetuk rumah baru membuatnya bergoyang; Rumah dibangun di M2.

## History
- 2026-12-20: diimplementasikan sebagian (M1).
- 2026-12-20: gaya buku krayon (GDD D-010); tata letak mengikuti `contoh-gaya/`.
