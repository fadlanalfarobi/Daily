# Kebun (hub): implementation

**Diperbarui:** 2026-12-20 · [Design](design.md) · [Testing](testing.md)

## Approach
`layarKebun(pertama, baruMekar)` di `index.html` membangun adegan (langit, rumah, Nek Asih, pagar, grid 4×3 petak) setiap kali Kebun dibuka. Bila `baruMekar`, `mekarkan()` memainkan animasi pada petak `S.mekar` lalu menaikkan hitungan; petak ke-12 memicu `panenRaya()`. Hewan tamu masuk lewat `datangkanTamu()`; ketukan saat hewan berjalan dicatat dan dijalankan saat hewan berhenti.

## Code map
| File / module | Role in this feature |
|---|---|
| `index.html` › `layarKebun` | adegan, petak, hiasan, ketuk tanaman/rumah/Nek Asih |
| `index.html` › `mekarkan`, `panenRaya` | tanaman mekar, panen raya, hiasan baru, siklus bunga |
| `index.html` › `datangkanTamu`, `pilihN` | hewan tamu bergiliran, gelembung dengan N titik, ajakan saat diam |
| `index.html` › `layout` | kolom tegak `min(lebar, tinggi × 0,62)`; HP miring → kolom di tengah |

## Data and config
- **Config constants:** `CFG.petakPerKebun` = petak_per_kebun · `CFG.diamAjak` = diam_ajak · `CFG.durasiMekar` = durasi_mekar · `CFG.jalanMasuk` = jalan_masuk_hewan. Bunga per siklus: `BUNGA` (tulip, aster, matahari, mawar); hiasan: `HIASAN` (kupu, pelangi, kolam).
- **Persistence:** `localStorage["kebunCeria.v1"]`: `mekar`, `siklus`, `hiasan[]`, `tamu`. Gagal simpan (mode privat) diabaikan.

## Deviations from design
- Aturan 3: hanya aktivitas Hitung yang ada di M1, jadi semua hewan tamu membawa permintaan Hitung (kelinci, ayam, kambing, bebek, sapi bergiliran).
- Aturan 5: mengetuk rumah baru membuatnya bergoyang; Rumah dibangun di M2.

## History
- 2026-12-20: diimplementasikan sebagian (M1).
