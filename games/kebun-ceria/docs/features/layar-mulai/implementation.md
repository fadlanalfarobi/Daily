# Layar mulai: implementation

**Diperbarui:** 2026-12-20 · [Design](design.md) · [Testing](testing.md)

## Approach
`layarMulai()` di `index.html` menggambar layar dan memanggil `A.prefetch()` (4 unduhan sekaligus). Ketukan ▶ memanggil `A.unlock()` (membuat/melanjutkan `AudioContext`), lalu `Promise.race([prefetch, wait(4)])` sebelum `layarKebun(true)`.

## Code map
| File / module | Role in this feature |
|---|---|
| `index.html` › `layarMulai` | layar, bilah muat, tombol ▶ |
| `index.html` › `A.prefetch`, `A.unlock` | unduh MP3 sebagai ArrayBuffer; decode setelah izin audio |

## Data and config
- **Config constants:** `tunggu_maks` = `wait(4)` di `layarMulai`; ukuran tombol di CSS `.play`.
- **Persistence:** tidak ada.

## Deviations from design
Tidak ada; kode sesuai design.md.

## History
- 2026-12-20: diimplementasikan (M1).
