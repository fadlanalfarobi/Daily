# Hitung: implementation

**Diperbarui:** 2026-12-20 · [Design](design.md) · [Testing](testing.md)

## Approach
Satu fungsi `layarHitung(hw, N)` di `index.html` membangun adegan dari DOM + sprite krayon (latar `BD.hitung` berisi langit, bukit, rumput, dan ladang; gundukan, benda, keranjang, dan gelembung adalah sprite). `N` dipilih di Kebun saat hewan datang (`pilihN()`), supaya titik di gelembung kebun sama dengan permintaan. Posisi benda dihitung sekali dalam piksel, lalu disimpan sebagai `%` stage dan `var(--u)`, sehingga adegan tetap pas saat HP diputar. Suara angka diantrikan lewat `A.enqueue`, jadi ketukan cepat tidak saling memotong.

## Code map
| File / module | Role in this feature |
|---|---|
| `index.html` › `layarHitung` | adegan, grid benda, slot keranjang, alur ketuk/beri/kebanyakan/kurang, petunjuk diam. Flag `busy` memblokir ketukan saat memberi dan saat kelebihan dikembalikan; `sela` menandai suara yang boleh dipotong ketukan; `jelaskan` memblokir ketukan hewan selama penjelasan "masih kurang" |
| `index.html` › `ambil` | satu ketukan = satu benda; memotong suara pembuka (`sela`) |
| `index.html` › `hitungUlang` | ketuk keranjang atau isinya: hitung ulang |
| `index.html` › `berhasil` | perayaan, kesulitan adaptif, catat panen, kembali ke Kebun |
| `index.html` › `A` | antrean suara (`say`, `enqueue`, `clip`) dan efek sintetis |

## Data and config
- **Config constants:** `CFG.rentangN` = rentang N per tingkat · `CFG.ekstra` = ekstra · `CFG.naikTingkat` = naik_tingkat · `CFG.turunTingkat` = turun_tingkat · `CFG.petunjukDiam` = petunjuk_diam · `CFG.perayaan` = perayaan. Ukuran benda: `u*30` bila ≤ 6 benda (3 kolom), `u*26` di T1–T4, `u*24` di T5. Slot keranjang `u*18`, 5 per deret.
- **Persistence:** `localStorage["kebunCeria.v1"]`: `tingkat`, `beruntun`, `panen{benda: jumlah}`, `tamu`.

## Deviations from design
Tidak ada; kode sesuai design.md.

## History
- 2026-12-20: diimplementasikan (M1).
- 2026-12-20: gaya buku krayon (GDD D-010); gerak benda ke keranjang melangkah 12 fps.
