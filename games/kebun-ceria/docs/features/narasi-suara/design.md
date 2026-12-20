# Narasi suara

**Status:** in progress · **Diperbarui:** 2026-12-20 · [GDD](../../GDD.md) · [Implementation](implementation.md) · [Testing](testing.md)

Karena anak belum membaca, suara adalah antarmukanya. Semua ucapan Nek Asih dan suara hewan dibuat **sekali** dengan Gemini TTS, disimpan sebagai MP3 di `games/kebun-ceria/audio/`, lalu diputar game tanpa internet (D-002). API key hanya dipakai di mesin pembuat audio dan tidak pernah masuk ke repo atau game.

## Rules
1. **Suara Nek Asih:** suara `Vindemiatrix`; M1 dibuat dengan model `gemini-3.8-flash-lite-tts`, karena kuota gratis `gemini-3.8-flash-tts` hanya 10 request/hari dan habis untuk contoh suara (D-009). Prompt memakai format pengarah ini; format lain terbukti ikut membacakan instruksinya:
   ```
   # AUDIO PROFILE: Nek Asih, a warm and cheerful Indonesian grandmother.
   ## DIRECTOR'S NOTES: Speak Indonesian slowly, clearly and kindly, as if to a three-year-old. Only read the transcript.
   ## TRANSCRIPT:
   <kalimat>
   ```
2. **Suara hewan:** onomatope Indonesia diucapkan dengan suara yang lebih jenaka [ASSUMPTION: `Puck`], satu file per hewan: kukuruyuk (ayam), mooo (sapi), embeeek (kambing), kwek kwek (bebek), meong (kucing), guk guk (anjing), dan kelinci yang bersuara "hap hap!" (kelinci tidak bersuara khas).
3. **Batch hemat kuota:** sampai 16 baris dibacakan dalam satu request dengan jeda hening ±2 dtk, lalu dipotong otomatis di titik hening; batch ditolak bila jumlah potongan ≠ jumlah baris (D-009).
4. **Kalimat utuh, bukan potongan sambungan.** Kalimat yang berisi angka dibuat utuh per kombinasi ("Kelinci mau tiga wortel"), karena menyambung potongan TTS terdengar patah. Angka berdiri sendiri ("satu" … "sepuluh") dibuat terpisah untuk menghitung ketukan.
5. **Nama file** = `<grup>/<id>.mp3`, dengan id huruf kecil-tanda hubung (contoh `hitung/kelinci-wortel-3.mp3`, `angka/3.mp3`, `pujian/hebat.mp3`). Daftar naskah lengkap disimpan di `audio/naskah.json` sebagai sumber pembuatan ulang.
6. **Pemeriksaan otomatis:** rekaman setiap batch ditranskripsi ulang dengan model teks Gemini dan dibandingkan dengan naskah; hasilnya di `audio/laporan.json`. Batch yang tidak cocok dibuat ulang dengan `--ulang`.
7. **Pemutaran:** satu ucapan Nek Asih pada satu waktu. Ucapan baru menghentikan ucapan lama, kecuali angka hitungan, yang diantrikan (lihat [Hitung](../hitung/design.md) Edge cases). Efek suara boleh tumpang tindih dengan ucapan.
8. **Pujian divariasikan:** dipilih acak dari kumpulan pujian, tanpa mengulang pujian yang sama dua kali berturut-turut.

## Numbers
| Name | Value | Unit | What to watch in playtests |
|---|---|---|---|
| format_audio | MP3 mono 24 kHz, 40 kbps [ASSUMPTION] | — | Suara terdengar "kaleng" di speaker HP |
| anggaran_ukuran | ≤ 3 | MB total audio | Waktu muat pertama di koneksi lambat |
| volume_suara / efek / musik | 1,0 / 0,6 / 0,25 | gain relatif | Ucapan tenggelam oleh efek atau musik |
| jeda_antar_angka | 0,15 | detik | Hitungan terdengar terburu-buru |

## Naskah M1 (perkiraan ±95 file)
| Grup | Isi | Jumlah |
|---|---|---|
| angka | "satu" … "sepuluh" | 10 |
| hitung | "[Hewan] mau [N] [benda]!" untuk 5 pasangan (kelinci-wortel, ayam-jagung, kambing-apel, bebek-roti, sapi-kubis) × N 1–10 | 50 |
| hitung-respon | "Masih kurang…", "Kebanyakan!", "Ketuk [benda]nya, sayang." (×5 benda), "Ayo kita hitung." | 8 |
| sapaan | "Halo, sayang! Aku Nek Asih.", "Lihat, ada [hewan]! Ayo kita bantu." (×5), "Ayo main lagi!" | 7 |
| pujian | "Hebat!", "Pintar sekali!", "Terima kasih, sayang!", "Wah, kamu jago!", "Bagus sekali!", "Hore!" | 6 |
| kebun | "Lihat, bunganya mekar!", "Kebun kita penuh! Terima kasih, sayang!" | 2 |
| suara-hewan | onomatope 7 hewan (aturan 2) | 7 |
| sistem | "Ketuk untuk main!", "Kebunnya mau tidur dulu. Sampai jumpa besok!" | 2 |

Naskah M2 (Warna, Suara hewan, Rumah, Cari benda, Masak sup) dan M3 (Di mana?, Rapikan) ditambahkan ke `naskah.json` saat fitur-fitur itu dirancang.

## Edge cases
- File audio gagal dimuat atau belum dibuat: kalimatnya dibacakan TTS bawaan perangkat (Web Speech) bila perangkat punya suara bahasa Indonesia; jika tidak, game tetap berjalan dengan gelembung bergambar dan efek suara, dan aktivitas tidak boleh macet menunggu audio.
- Browser memblokir audio sebelum ada ketukan: semua suara baru diputar setelah ketukan pertama di Layar mulai.
- Perangkat dalam mode senyap (iOS): MP3 lewat elemen media tetap mengikuti tombol senyap; di area orang tua ada catatan "Matikan mode senyap untuk mendengar Nek Asih".

## History
- 2026-12-19: dirancang. Suara Vindemiatrix dipilih pemilik dari 3 contoh (Sulafat, Vindemiatrix, Aoede). Contoh itu masih memakai nama lama "Nek Ria", jadi tidak dipakai di game.
- 2026-12-19: nama tokoh menjadi Nek Asih (D-006).
- 2026-12-20: audio M1 dibuat dengan batch dan model lite (D-009).
