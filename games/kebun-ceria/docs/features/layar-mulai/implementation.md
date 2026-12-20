# Layar mulai: implementation

**Diperbarui:** 2026-12-20 · [Design](design.md) · [Testing](testing.md)

## Approach
Saat halaman dibuka, `siapkanAset()` menggambar dulu sprite yang dibutuhkan layar mulai dan latarnya (`ASET.awal`), lalu `layarMulai()` tampil sementara sprite lain dan latar Kebun/Hitung terus dibuat (`ASET.semua`). Judul "Kebun Ceria" ditulis dengan huruf krayon di latar (`judul()`). `layarMulai()` memanggil `A.prefetch()` (4 unduhan sekaligus); bilah muat menunjukkan rata-rata kemajuan gambar dan suara. Ketukan ▶ memanggil `A.unlock()`, lalu menunggu `ASET.semua` (gambar wajib siap) dan `Promise.race([prefetch, wait(4)])` sebelum `layarKebun(true)`.

## Code map
| File / module | Role in this feature |
|---|---|
| `index.html` › `layarMulai` | layar, bilah muat, tombol ▶ |
| `index.html` › `A.prefetch`, `A.unlock` | unduh MP3 sebagai ArrayBuffer; decode setelah izin audio |
| `index.html` › `siapkanAset`, `latarMulai`, `judul` | gambar krayon dibuat saat memuat; sprite bertanda `awal` di `DAFTAR` dibuat lebih dulu |

## Data and config
- **Config constants:** `tunggu_maks` = `wait(4)` di `layarMulai`; ukuran tombol di CSS `.play`.
- **Persistence:** tidak ada.

## Deviations from design
Tidak ada; kode sesuai design.md.

## History
- 2026-12-20: diimplementasikan (M1).
- 2026-12-20: gaya buku krayon (GDD D-010); ▶ juga menunggu semua gambar siap.
