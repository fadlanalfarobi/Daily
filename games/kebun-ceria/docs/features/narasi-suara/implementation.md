# Narasi suara: implementation

**Diperbarui:** 2026-12-20 · [Design](design.md) · [Testing](testing.md)

## Approach
Audio dibuat di luar game oleh `tools/buat_audio.py` dari `audio/naskah.json`, lalu disimpan sebagai MP3 di `audio/<grup>/<id>.mp3`. Game memuat `naskah.json` di Layar mulai, mengambil semua MP3 (4 sekaligus), dan men-decode-nya dengan Web Audio setelah ketukan pertama (izin audio iOS/Chrome). Klip yang hilang dibacakan `speechSynthesis` dengan suara `id-*` bila ada (`A.speak`, teks dari `naskah.json`); jika tidak ada, diganti jeda 0,6 dtk agar alur tidak macet.

## Code map
| File / module | Role in this feature |
|---|---|
| `tools/buat_audio.py` | TTS Gemini (satu per baris atau `--batch N`), potong di jeda hening, pangkas hening, loudnorm, MP3 40 kbps, transkripsi ulang |
| `audio/naskah.json` | sumber semua kalimat + profil suara (Nek Asih, hewan) |
| `audio/laporan.json` | hasil pembuatan: model, durasi, kecocokan transkripsi batch |
| `index.html` › `A.say` / `A.enqueue` / `A.clip` | ucapan baru memotong yang lama; angka diantrekan; suara hewan sebagai efek |
| `index.html` › `talking` | animasi bicara Nek Asih (`[data-nek].talk`) |

## Data and config
- **Config constants:** `CFG.jedaAntarAngka` = jeda_antar_angka · `CFG.volSuara`, `CFG.volEfek` = volume_suara / efek.
- **Kunci API:** dibaca dari `GEMINI_API_KEY` atau `--key-file`; tidak pernah ditulis ke repo.

## Deviations from design
- `A.play()` tidak pernah menunggu tanpa batas: kalau `AudioContext` tidak berstatus `running` (HP atau iframe yang belum memberi izin suara), klip dilewati ke suara cadangan atau jeda sepanjang klip; kalau berjalan, ada pengaman `durasi + 0,5 dtk` selain `onended`. Tanpa ini, audio yang tertahan membuat layar Hitung macet setelah benda terakhir diketuk.
- `A.stop()` menyelesaikan janji (promise) ucapan yang sedang diputar, jadi kode yang menunggu `A.say()`/`A.idle()` tidak macet saat suara dipotong ketukan.
- Izin audio dibuka di `pointerdown` tombol ▶ dan juga di `pointerup`/`touchend`/`click`, karena browser HP memberi izin audio saat jari diangkat.
- Musik latar belum ada (opsional di GDD).

## History
- 2026-12-20: diimplementasikan (M1).
