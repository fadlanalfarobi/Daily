# Kebun Ceria — Game Design Document

**Versi:** 0.4 · **Diperbarui:** 2026-12-20 · [Fitur](#feature-index) · [Keputusan](#decisions) · [Change log](#change-log)

## Ringkasan
Anak usia 3–5 tahun membantu **Nek Asih** merawat kebunnya. Hewan-hewan datang membawa permintaan kecil (minta 3 wortel, cari buah merah, tebak suara siapa). Setiap kali anak menolong, satu tanaman mekar sampai kebun penuh bunga. Di tengah kebun ada **rumah Nek Asih**. Di dalamnya setiap ruangan berisi teka-teki benda sehari-hari dan posisi. Tidak ada kalah dan tidak ada batas waktu. Satu sesi berakhir saat Nek Asih mengajak istirahat.

| | |
|---|---|
| Genre dan kamera | Game edukasi santai, 2D, satu layar **tegak** per adegan (tanpa scrolling) |
| Audiens | Anak 3–5 tahun, belum bisa membaca, dimainkan sendiri atau ditemani orang tua |
| Platform dan input | Browser HP dipegang **tegak** (rasio 9:16 sampai 9:21, lebar minimal 360 px CSS); tablet tegak didukung; sentuh, mouse di PC (D-007) |
| Sesi | 5–15 menit (default 10), lalu ajakan istirahat |
| Engine | HTML + JavaScript satu file tanpa library; gambar krayon digambar kode (Canvas2D + WebGL2) saat memuat; suara MP3 hasil TTS (D-001, D-002, D-010) |
| Lingkup | Rilis kecil untuk keluarga, versi Arcade (≤ 8 putaran perbaikan) |
| Bahasa | Bahasa Indonesia (suara dan semua teks untuk orang tua) |

## Pilar
1. **Tanpa membaca.** Semua perintah lewat suara, gambar, dan titik (●●●). Tidak ada teks yang wajib dibaca anak.
2. **Tidak ada salah yang menghukum.** Jawaban keliru dijawab dengan petunjuk lembut, bukan bunyi buzzer, nyawa, atau skor turun (D-003).
3. **Satu sentuhan cukup.** Interaksi utama berupa ketuk. Menyeret selalu boleh, tapi tidak pernah wajib (D-004).
4. **Dunia yang tumbuh karena anak.** Setiap bantuan mengubah dunia secara terlihat: bunga mekar, lampu rumah menyala. Hadiahnya dunia itu sendiri, bukan poin.

## Core loop
```
hewan datang membawa permintaan → anak menolong (ketuk) → hewan senang + tanaman mekar
        ↑                                                              ↓
   hewan berikutnya  ←  kebun / rumah makin hidup  ←  bibit dari teka-teki rumah
```
- **Detik:** ketuk benda → benda bereaksi dan Nek Asih menyebut angka/nama ([hitung](features/hitung/design.md), [cari-benda](features/cari-benda/design.md))
- **Menit:** satu permintaan selesai, lalu tanaman mekar ([kebun](features/kebun/design.md))
- **Sesi dan antar sesi:** kebun dan lampu rumah tersimpan di perangkat, dan kesulitan naik pelan-pelan ([adaptif](#feature-index))

## Feature index

| Feature | Status | Scope | Summary | Docs |
|---|---|---|---|---|
| Kebun (hub) | in progress | MVP | Layar utama: hewan datang bergiliran, 12 petak tanaman yang mekar | [design](features/kebun/design.md) |
| Hitung | in progress | MVP | "Kelinci mau 3 wortel": ketuk wortel, Nek Asih menghitung keras | [design](features/hitung/design.md) |
| Narasi suara | in progress | MVP | Suara Nek Asih (Vindemiatrix) dan suara hewan sebagai MP3 hasil TTS | [design](features/narasi-suara/design.md) |
| Cari benda | designed | MVP | Di dapur: "Mana sendok?", anak mengetuk bendanya | [design](features/cari-benda/design.md) |
| Warna | idea | MVP | "Cari buah merah!": ketuk semua buah berwarna itu | — |
| Suara hewan | idea | MVP | Terdengar "Mooo!", anak mengetuk sapi dari 2–4 hewan | — |
| Rumah (hub) | idea | MVP | Rumah Nek Asih: pilih ruangan, lampu ruangan menyala saat teka-tekinya selesai | — |
| Masak sup | idea | MVP | Di dapur: "Masukkan 2 wortel ke panci", memakai hasil panen kebun | — |
| Di mana? | idea | MVP | Di kamar tidur: "Anak kucing di bawah kasur!", anak mengetuk tempatnya | — |
| Rapikan | idea | MVP | Di kamar tidur: mainan ke kotak, buku ke rak | — |
| Kesulitan adaptif | in progress | MVP | Naik setelah 3 benar berturut-turut, turun setelah 2 kali keliru dalam satu permintaan; untuk sementara aturannya di Hitung | [design](features/hitung/design.md) |
| Area orang tua | idea | MVP | Tahan tombol 3 detik: suara, durasi sesi, aktivitas, reset, ringkasan kemajuan | — |
| Istirahat | idea | MVP | Setelah durasi sesi: "Kebunnya mau tidur dulu", layar malam yang tenang | — |
| Layar mulai | in progress | MVP | Satu tombol besar "Main", sekaligus membuka izin audio browser dan memuat audio (maks. 4 dtk tunggu) | [design](features/layar-mulai/design.md) |
| Bentuk | idea | later | Pasang pintu bulat/segitiga/kotak ke kandang | — |
| Besar–kecil | idea | later | "Gajah mau apel yang besar" | — |
| Kamar mandi | idea | later | "Butuh apa?": sabun, handuk, sikat gigi | — |
| Ruang tamu | idea | later | Ruangan rumah keempat | — |
| Integrasi Tumbuh | idea | later | Link dari pilar Keluarga di app Tumbuh | — |

## Alur layar
`Layar mulai → Kebun ⇄ Aktivitas kebun` · `Kebun ⇄ Rumah ⇄ Aktivitas ruangan` · `(kapan saja) → Istirahat` · `Tahan ⚙ 3 dtk → Area orang tua`

## Arah
- **Tokoh dan nama:** **Nek Asih**, dari filosofi pendidikan Ki Hajar Dewantara *Asah, Asih, Asuh*: **asah** (mengasah pikiran: berhitung, warna, kosakata), **asih** (mengasihi: tanpa hukuman), **asuh** (merawat dan membimbing: kebun yang tumbuh). Ketiganya adalah pilar game ini, dan namanya hanya dua suku kata sehingga mudah diucapkan anak (D-006).
- **Tata letak tegak:** layar dibagi tiga zona. **Atas (±30%)** untuk langit, hewan, dan gelembung permintaan, yaitu hal yang dilihat. **Tengah (±25%)** untuk keranjang atau tempat tujuan. **Bawah (±45%)** untuk benda yang diketuk, di zona jempol, karena anak memegang HP dengan dua tangan atau HP tergeletak di pangkuan. Tombol ⚙ orang tua ada di pojok kanan atas, jauh dari zona jempol. Jika perangkat dimiringkan, game tetap tampil sebagai kolom tegak di tengah dengan hiasan rumput di kedua sisi. Tidak ada pesan "putar HP-mu", karena anak tidak bisa membacanya.
- **Visual:** buku cerita krayon (D-010). Semua gambar tampak seperti krayon lilin di atas kertas bertekstur: arsiran zig-zag yang sedikit keluar garis, garis tepi cokelat tua (tidak pernah hitam), dan langit disapu cat air biru. Warna dibatasi kotak 13 krayon ditambah biru untuk air. Setiap gambar dibuat dalam tiga varian garis yang bergantian 12× per detik ("boil"), dan semua gerak melangkah 12 fps seperti film gambar tangan. Tokoh berganti gambar pose (kelinci duduk/lompat, Nek Asih melambai). Benda yang bisa diketuk punya sedikit "napas" (skala 1,00↔1,04). Semua gambar dibuat kode, tanpa aset gambar pihak ketiga.
- **Suara:** Nek Asih hangat, pelan, dan jelas. Hewan bersuara lucu dengan onomatope Indonesia (kukuruyuk, embek, mooo, guk guk, meong, kwek kwek). Efek suara lembut (pop, ting, desir bunga mekar) dibuat dengan Web Audio. Musik latar opsional dan pelan.
- **Rasa:** jawaban benar disambut hewan melompat dan partikel daun/bunga selama ±1,2 dtk. Jawaban keliru: benda bergoyang pelan ±0,4 dtk, tanpa warna merah dan tanpa tanda silang.
- **Aksesibilitas:** target sentuh ≥ 88 px CSS. Kontras tinggi. Warna tidak pernah jadi satu-satunya penanda (kecuali di aktivitas Warna, yang memang melatih warna). Tidak ada kedipan cepat.
- **Keamanan anak:** tanpa iklan, tanpa link keluar, tanpa pembelian, dan tanpa data yang dikirim ke mana pun. Progres disimpan di localStorage.

## Milestones
1. **M1, inti kebun:** Layar mulai, Kebun, Hitung, Narasi suara (naskah M1) · selesai jika: di HP tegak, anak bisa menyelesaikan 3 permintaan hitung berturut-turut dan melihat 3 tanaman mekar tanpa bantuan teks.
2. **M2, isi kebun dan dapur:** Warna, Suara hewan, Rumah, Cari benda, Masak sup, Kesulitan adaptif · selesai jika: semua aktivitas bisa dicapai dari Kebun dan kembali lagi dengan tombol yang sama.
3. **M3, kamar tidur dan rapi-rapi:** Di mana?, Rapikan, Area orang tua, Istirahat, PWA offline · selesai jika: game berjalan offline setelah dibuka sekali, dan sesi berakhir di layar istirahat pada durasi yang diatur.

## Decisions

| ID | Date | Decision | Alternatives considered | Why | Affects |
|---|---|---|---|---|---|
| D-001 | 2026-12-19 | Satu file HTML + folder audio, tanpa engine | Phaser 4, PixiJS 8 | Adegannya statis dengan sedikit benda. SVG + CSS animasi cukup, ringan, dan offline tanpa build | semua |
| D-002 | 2026-12-19 | Suara dibuat sekali dengan Gemini TTS (`gemini-3.8-flash-tts`, suara Vindemiatrix) lalu disimpan sebagai MP3 | TTS bawaan browser (Web Speech); memanggil API saat bermain | Suara konsisten di semua HP, bisa offline, dan API key tidak pernah masuk ke game. Vindemiatrix dipilih pemilik setelah mendengar 3 contoh | [narasi-suara](features/narasi-suara/design.md) |
| D-003 | 2026-12-19 | Tidak ada kalah, skor, nyawa, atau timer | bintang 1–3 per permintaan | Anak 3 tahun mudah frustrasi. Kemajuan ditunjukkan lewat dunia yang tumbuh | semua aktivitas |
| D-004 | 2026-12-19 | Ketuk sebagai input utama; seret opsional | seret-dan-lepas sebagai input utama | Motorik halus anak 3 tahun belum stabil untuk menyeret | semua aktivitas |
| D-005 | 2026-12-19 | Kebun dan Rumah Teka-teki digabung jadi satu dunia | dua game terpisah | Permintaan pemilik. Hasil panen dan bibit menghubungkan keduanya | [kebun](features/kebun/design.md), [cari-benda](features/cari-benda/design.md) |
| D-006 | 2026-12-19 | Tokoh nenek bernama **Nek Asih** | Nek Ria (nama sementara); Nek Lestari; Nek Pertiwi | Pemilik minta nama berfilosofi. *Asah, Asih, Asuh* (Ki Hajar Dewantara) sama dengan tiga pilar game, dan dua suku katanya mudah diucapkan anak | [narasi-suara](features/narasi-suara/design.md) |
| D-007 | 2026-12-19 | Orientasi **tegak** (portrait) sebagai satu-satunya tata letak | landscape utama dengan portrait didukung | Permintaan pemilik. HP lebih sering dipegang tegak oleh anak dan orang tua, dan satu tata letak lebih mudah dirapikan | [kebun](features/kebun/design.md), [hitung](features/hitung/design.md), [cari-benda](features/cari-benda/design.md) |
| D-008 | 2026-12-20 | Sapi meminta kubis, bukan rumput | rumput; jerami | "Tiga rumput" bukan bahasa Indonesia yang wajar untuk berhitung; kubis bisa dihitung satu per satu | [hitung](features/hitung/design.md) |
| D-010 | 2026-12-20 | Gaya visual buku cerita krayon; mesin krayon dan cat air diadaptasi dari demo "Crayon Picture Book" Lemo-Opuscar (kode MIT, kredit di `index.html`) | SVG flat (M1 awal); gambar latar dari model gambar Gemini | Pemilik merasa SVG flat "terlalu polos" dan "kurang hidup", lalu memilih contoh krayon (`contoh-gaya/`). Model gambar Gemini tidak tersedia di kuota gratis. Gambar dibuat sekali saat memuat (±3 dtk di desktop) lalu dipakai ulang sebagai sprite | semua |
| D-009 | 2026-12-20 | Audio M1: model `gemini-3.8-flash-lite-tts`, 16 baris per request lalu dipotong di jeda hening | tunggu kuota harian `gemini-3.8-flash-tts` pulih; satu request per baris | Kuota gratis 10 request/hari/model; 95 baris satu-per-satu butuh 10 hari. Bisa dibuat ulang dengan model utama nanti lewat `tools/buat_audio.py` | [narasi-suara](features/narasi-suara/design.md) |

## Open questions
- **Asumsi yang perlu dikonfirmasi:** durasi sesi default 10 menit; 12 petak tanaman per kebun.
- **Risiko:** (1) Apakah anak 3 tahun paham tanpa contoh? Diuji di M1 dengan anak sungguhan dan dicatat kapan ia pertama kali ragu. (2) Ukuran total audio: target ≤ 3 MB, diukur setelah naskah M1 dibuat. (3) Autoplay audio di iOS: sudah diatasi dengan Layar mulai, perlu dites di iPhone sungguhan.

## Change log
**0.4 (2026-12-20):** seluruh game memakai gaya buku krayon (D-010): layar mulai, kebun, hitung, 5 hewan, 5 benda, 4 bunga, hiasan panen raya.
**0.3 (2026-12-20):** kode M1 (Layar mulai, Kebun, Hitung, Narasi suara); D-008, D-009 dicatat.
**0.2 (2026-12-19):** tokoh menjadi Nek Asih (D-006); tata letak tegak untuk Kebun, Hitung, dan Cari benda (D-007).
**0.1 (2026-12-19):** draf pertama. Kebun, Hitung, Narasi suara, dan Cari benda dirancang; D-001–D-005 dicatat.
