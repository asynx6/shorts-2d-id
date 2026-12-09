---
name: shorts-2d-id
description: Use when making a faceless YouTube Short / TikTok / Reels in Bahasa Indonesia with flat 2D animation (no 3D). Builds script, Indonesian voice (edge-tts), word-synced captions, shots, sound and render to MP4, fully in code, $0. Two modes: explainer (90-340 words, busy "one new object every beat") and cerita (150-450 words, first-person narrative, night palette, emotional beats, 1:30-3:00). Use for explainer/story shorts in Indonesian, "what happens if", business or money explainers, history, survival steps, and narrative shorts with a twist.
---

# Shorts 2D · Bahasa Indonesia

Bikin Short penuh di kode: skrip, narasi Indonesia, caption sinkron kata, shot 2D, efek suara, render MP4.
Tanpa AI image/video, tanpa API key, tanpa kredit. `SKILL` = folder file ini. Project jadi di
`~/faceless-shorts/<nama>/`.

**Dua mode:**
- **`explainer`** (default): 35–50 detik, 90–110 kata, satu ide + satu twist, "satu objek baru tiap baris".
- **`cerita`**: 1:30–3:00, 150–450 kata (default 220–280), naratif orang pertama, palet malam, ritme lebih
  tenang. Wajib lolos **Klaritas A-Z** (`NASKAH.md` §0c): penonton harus bisa menjawab siapa, apa,
  bagaimana, kenapa, dan apa artinya tanpa menebak.

Aturan inti skill ini, dan alasan kenapa dia ada:

> **Setiap baris narasi = satu shot. Setiap shot wajib punya objek baru yang muncul, bergerak, atau berubah
> tepat di kata yang diucapkan. Kalau satu baris tidak bisa diberi objek baru, baris itu terlalu panjang —
> pecah jadi dua.**

> **Untuk mode `cerita`, aturan ini dilonggarkan:** setiap shot tetap wajib berubah, tapi perubahannya boleh
> internal — ekspresi wajah, cahaya yang menyala, hujan, kamera, atau objek yang sama berubah arti. Shot
> yang benar-benar diam tetap gagal. Lihat `AKTIF.md` §0.

Penonton Shorts memutuskan dalam 1–2 detik. Video yang "bagus tapi diam" tetap di-skip. Video yang tiap
detiknya ada yang muncul, tumbuh, atau berubah, ditonton sampai habis. Lihat `AKTIF.md`.

**Satu style saja: Inside Out** — flat, karakter sederhana, objek vektor besar, untuk
explainer bisnis/uang/sains, angka, perbandingan, "kalau… gimana?", sejarah, dan survival steps.
**90–340 kata** (35 detik–2 menit, termasuk lead, gap, outro); 90–110 masih default.
Template default: `example-aktif/` (Kenapa Harga Berakhiran Sembilan, 36 detik, struktur `tanya`,
penutup `loop`). Contoh video panjang: `example-panjang/` (Empat Saudara, 1:59).
Baca `CONTOH-SCRIPT.md` untuk bentuk script.json dan alasan ritmenya.

**Aturan penulisan naskah ada di `NASKAH.md`, baca sebelum menulis.**

Skill ini dipakai AI agent (Hermes, Claude Code, Codex, dll.) yang mengerjakan seluruh pipeline sendiri.
Jangan minta user menulis naskah, memilih shot, atau mengedit file. Jangan tanya hal yang bisa
diputuskan sendiri dari repo ini.

## 0. Sekali di awal
`bash SKILL/scripts/setup.sh` sampai cetak **All set** (Node 22+, ffmpeg, Chrome, venv Python).
Untuk Bahasa Indonesia tidak perlu model Whisper — timing kata datang dari edge-tts, jadi cukup:
`SKILL/scripts/py -c "import edge_tts, numpy, scipy"` harus lolos.
Kalau belum: `SKILL/scripts/py -m pip install edge-tts numpy scipy`.

## 1. Intake (maksimal SATU pesan, opsional)
Tanya **topik** saja kalau belum jelas. Durasi, nada, struktur, dan penutup diputuskan sendiri
(default 35–50 detik, sampai 2 menit bila cerita butuh; lihat `NASKAH.md` §3). "Terserah/bebas" = jangan tanya, pilih topik sendiri.
Jangan tanya hal yang bisa dijawab dari repo.

Format `catatan.txt`: `JUDUL:` + `DESKRIPSI:` siap copy-paste ke YouTube Studio, tanpa timestamp.

## 2. Skrip (internal — tidak perlu menunggu user)
**Baca `NASKAH.md` dulu.** Aturannya satu sumber di sana.

Kerjakan sendiri: judul · struktur (`twist` / `hitung` / `tanya` / `banding` / `tebak`) · penutup
(`loop` / `tanya`) · narasi per baris · jumlah kata · daftar shot · fakta + sumber. Lalu **langsung ke
bagian 3** — jangan berhenti untuk minta persetujuan "Bangun?"; user minta video jadi, bukan naskah.
(Override: kalau user secara eksplisit bilang mau review naskah dulu, baru tampilkan dan tunggu.)

**Aturan skrip (ringkas, detail di `NASKAH.md`).**
- Baris pertama wajib: **adegan yang sedang berjalan** (seseorang + tindakan aneh) + angka/benda konkret.
  Bukan pertanyaan konsep ("Kenapa X?"), bukan pengenalan tokoh. Lihat `NASKAH.md` bagian 5.
- **90–340 kata** (35 detik–2 menit); 90–110 default. 200+ sah kalau tiap baris membawa kejadian baru.
  `voice_id.py` memperingatkan kalau di atas 340 atau di bawah 90.
- **Mode `cerita`: 150–450 kata (default 220–280).** Catat `"mode": "cerita"` dan `"structure": "cerita"`.
  Isi lima pertanyaan Klaritas A-Z (`NASKAH.md` §0c) sebelum menulis; kalau ada yang kosong, naskah belum siap.
- Satu baris = satu shot, dipecah di koma; angka ditulis seperti diucapkan.
- Pilih struktur dan penutup, catat di `script.json` (`"structure"`, `"closing"`).
- Tokoh bernama opsional; narasi langsung ke "kamu" juga sah.
- Tulis sendiri. Format boleh ditiru; skrip, angka, dan shot orang lain jangan.
- Fakta dicek ke sumber yang bisa dibuka, tulis di `script.json` → `sources`.

## 3. Bangun
1. `bash SKILL/scripts/new_video.sh <nama>` — menyalin `example-aktif` (explainer). Untuk naratif:
   tambah `--story` (menyalin `example-cerita`). Versi polos: `--plain` (menyalin `example/`).
2. Tulis `script.json` (bentuknya lihat `CONTOH-SCRIPT.md`). Wajib berisi `"structure"`
   dan `"closing"`. `"voice"`/`"speed"` **diisi otomatis** oleh `voice_id.py` (langkah 4).
3. **Cek jumlah kata dulu**: `SKILL/scripts/py -c "import json;print(sum(len(l['text'].split()) for l in json.load(open('script.json'))['lines']))"`
   → harus 90–340 (90–110 default). Di luar rentang: pangkas/tambah naskah dulu. (`voice_id.py` juga mencetak
   jumlah kata dan memperingatkan kalau di atas 340 atau di bawah 90.)
4. Suara + timing: `SKILL/scripts/py SKILL/scripts/voice_id.py .`
   → `data/narration.wav`, `data/lines.json`, `data/words.json`. Tanpa Whisper, tanpa `words.py`.
   **Suara selalu `id-ID-ArdiNeural`** (Gadis sudah dicoba, tidak dipakai). **Speed 1,05–1,15** (kelipatan
   0,05) dan **pitch −6..+6 Hz** diacak tiap video, lalu ditulis balik ke `script.json` supaya tercatat.
   Pin manual: `--speed 1.1 --pitch 0`.
   Jeda sebelum angka kunci: taruh `"pre": 0.3` di baris angka itu (±0,3 detik sebelum baris diucapkan).
5. Tulis `src/shots.js`. Satu baris = satu shot (baris panjang = 2 shot). Semua momen pakai
   `w('kata')` supaya objek muncul di kata yang tepat. Ikuti `AKTIF.md`, termasuk aturan **hook visual**.
   - Karakter: `K.stand(x, fy, s, o)` (kaki di `fy` 1780–1840, kedip otomatis) + `K.emo(lt, base, ...steps)`
     supaya **wajahnya berubah di kata kejadian**, bukan satu ekspresi sampai cut. Bungkus `add` dengan
     `K.setNow(t)` (lihat `STYLE.md` §6).
   - Body language: `slump` 0..1 (condong depan), `lean` −1..1 (miring), `tilt` (kepala), `legs`
     `'stand'|'sit'|'walk'`, `K.sit(x, seatY, s, o)` untuk duduk, `ARM.hold`/`ARM.holdUp` untuk memegang
     mangkuk/HP dengan dua tangan. Jangan memberi `slump` dan `lean` dengan tanda berlawanan.
   - Latar: pakai `K.jalan()` / `K.ruko` / `K.trotoar()` bila cerita bisa di luar ruangan — jangan semua shot
     di dalam ruangan. Pilih peran `K.CHAR` yang sesuai, jangan `default` untuk semua.
6. Di folder project: `node tools/capture.mjs check` (harus **CHECK OK**) → `node tools/capture.mjs cues`
   → `SKILL/scripts/py tools/mix.py .` → QA (bagian 4) → `node tools/capture.mjs video renders/<nama>.mp4`.
7. Cover: `node tools/capture.mjs cover review/cover.jpg 5.5 "JUDUL VIDEO"` — frame tanpa caption + band
   judul. Ambil detik yang memuat hook (nama/benda), bukan frame kosong.

## 4. QA: jangan pernah kirim frame yang belum dilihat

**Langkah 0 — otomatis:** `node tools/verify.mjs` harus **PASS** (naskah, data, audio, video, frame, shot,
font, cover). Ini menangkap hal kecil yang tidak terlihat saat kita sudah lelah melihat frame sendiri.
Panduan lengkap: `VERIFY.md`.
`node tools/capture.mjs frames review/a "2,6,10,..."` minimal 20 titik (satu per shot untuk video panjang),
lalu lihat tiap frame. Untuk tiap frame tanya:
- **Frame di detik 0, 1, dan 2 berisi sesuatu yang konkret?** Angka, nama, atau benda besar harus sudah
  terlihat; bukan layar kosong, bukan fade-in lambat. Lihat aturan hook visual di `AKTIF.md`.
- **Ada yang baru di frame ini?** Kalau frame terlihat sama dengan frame 2 detik sebelumnya, shot itu gagal
  aturan aktif — perbaiki.
- **Objek muncul di kata yang benar?** Reveal harus mendarat di kata yang diucapkan, bukan sebelum/sesudah.
- **Ada tabrakan?** Caption menempati y 1250–1550. Objek tinggi (kandang, tumpukan uang, gedung) taruh
  dengan dasar ≤ y 1200. Teks besar tambahan jangan pernah di y 1200–1550.
- **Caption:** 104 px, 1–3 kata, kata yang SEDANG diucapkan kuning (real-time, dikelola `captions.js`),
  ejaan benar, kebaca di HP. Kalau warnanya tidak berpindah per kata, `T.words` tidak sejajar — cek
  `capture.mjs check`.
- **Ekspresi wajah:** shot berkarakter harus terlihat wajahnya berubah di dalam shot (bukan sama persis
  dengan frame sebelumnya). Tidak ada → tambahkan langkah `K.emo` di kata kejadian.
- **Latar:** bukan semua di dalam ruangan. Cerita jualan/toko/jalan wajib pakai latar luar (`K.jalan`).
- **Angka:** angka di layar harus sama dengan yang diucapkan di baris itu.
- **Klaritas (mode `cerita`):** dengan audio dimatikan, apakah urutan gambar masih menjawab siapa, apa,
  bagaimana, kenapa, dan apa artinya? Kalau penonton harus menyimpulkan mekanisme, tambahkan satu baris
  eksplisit + satu visual rantai (HP di tangan siapa, buku, `HAPE IBU → BU TINI → ORDER`).
- **Lighting:** ada bayangan lantai? Rim tidak berbentuk halo/band? Karakter tidak terasa "ditempel" di latar?
- **Tulisan tangan:** memakai Patrick Hand (bukan Inter italic)? Kebaca di layar HP?
- **Ambience:** ada room tone/hujan/jalan di shot yang seharusnya? Tidak menumpuk sampai suara penuh?
- **Mata & air mata:** air mata menempel di kelopak dan jatuh di pipi, bukan di hidung/pipi acak. Pakai
  `const c = K.stand(...); K.tears(c, lt, 1)` — jangan koordinat manual.
- **Tangan:** tersambung ke lengan (sendi siku/bahu), tidak mengambang di samping buku.
Perbaiki → render ulang frame → cek lagi. Sebut ke user apa yang ditemukan dan diperbaiki.

## 5. Kirim
- Render: `QS='&res=0.8&aa=0&shadow=1024' FPS=30 node tools/capture.mjs video renders/<nama>.mp4`
  (2D jauh lebih cepat dari 3D: ±0,2 s/frame, 1.500 frame / 50 detik ≈ 5 menit).
- Kompres: `ffmpeg -i renders/<nama>.mp4 -c:v libx264 -crf 25 -preset veryfast -c:a aac -b:a 160k -movflags +faststart renders/<nama>-web.mp4`
- Hasil yang diserahkan ke user **cuma dua file**: `vidio.mp4` dan `catatan.txt` (dalam ZIP kalau perlu
  sekaligus; nama arcname persis `vidio.mp4`, kalau `video.mp4` lampiran gagal terkirim). Jaga di bawah ~10 MB.
- `catatan.txt` berisi **hanya** dua field siap copy-paste:
  - `JUDUL:` — judul video.
  - `DESKRIPSI:` — 1–2 kalimat **unik per video** (bukan template, bukan ringkasan generik) + 2–3 hashtag
    relevan, ditambah hashtag wajib `#animasi #animation #shorts #cerita`. **Tanpa timestamp chapter** — tidak
    relevan untuk Shorts.
  - Tambahkan baris `Cerita ilustrasi` di deskripsi **hanya kalau** tokoh/kejadiannya rekaan — baris ini
    boleh ikut di-copy, bukan imbauan ke user.
- **Cover:** `node tools/capture.mjs cover review/cover.jpg <detik> "JUDUL"` — frame tanpa caption + band
  judul. Pilih detik yang memuat hook (nama, angka, benda). Warna band dan teks berganti antar video,
  tidak boleh sama dengan 2 video terakhir.

## 6. Gagal yang sudah pernah kejadian (jangan diulang)
- **`word "X" not found in line N`** — `Wd()` melempar kalau kata tidak ada di baris itu. Penyebab tersering:
  header shot memakai nomor baris yang salah setelah skrip diubah. Cek ulang pemetaan shot↔baris.
- **`Illegal return statement`** — `shots.js` harus `export function buildShots()` yang me-`return { shots, cues }`.
  Kalau blok `{ const st = cut(n) … }` tidak ditutup, brace-nya bocor ke akhir file.
- **Narasi Inggris di audio Indonesia** — pakai `voice_id.py`, jangan `voice.py` (Kokoro = Inggris).
- **Caption menabrak objek** — lihat aturan zona y di atas.
- **`-c copy` memotong segmen** — re-encode kalau menyambung potongan.
- **`write_file` hasil aneh** — `rm -f` file lalu tulis ulang.
- **Wajah karakter kaku** — satu ekspresi dari cut ke cut: penonton bilang "kayak di dalam ruangan mulu… ekspresi
  gitu-itu aja". Pakai `K.emo` dengan langkah di kata kejadian (sekarang aturan wajib, `AKTIF.md` §1).
- **Semua shot di dalam ruangan** — video terasa membosankan. `K.jalan()`/`K.ruko` untuk luar ruangan
  (`AKTIF.md` §11). Caption terlalu besar → sekarang 104 px (`CAP.size`), jangan dinaikkan lagi.
- **Penonton bertanya "jadi siapa yang kirim?"** — mekanisme hanya disimpulkan. Tulis satu baris eksplisit
  ("Dia yang kirim order itu. Dari hape Ibu") dan tampilkan HP/rantai. Ini kesalahan paling mahal di mode
  `cerita`.
- **Reveal tulisan terpotong di tengah kata** — reveal per baris (dua clip), bukan satu clip untuk dua baris.
- **Shot malam jadi lubang hitam** — naikkan tone latar, tambah lampu/rim bulan; jangan menggelapkan karakter.
- **Buku/foto terlalu kecil** — skala 1,3+, isi ruang dengan meja/lampu/jendela.
- **Tulisan tangan masih Inter italic** — font Patrick Hand tidak ter-load; cek `index.html` + `document.fonts.load`.
- **Rim jadi halo/band** — jangan gambar busur penuh di belakang kepala; pakai `K.rim` (specular rambut).
- **Tangan mengambang di samping buku** — hapus, atau gambar lengan dari bawah layar.
- **Jangan pakai `sleep` >420 s di satu perintah terminal** (timeout keras). Pakai `sleep 400` berulang.

## Never
Generate gambar/video dengan AI · menghabiskan uang atau kredit user · upload ke YouTube/host tanpa user
minta dan konfirmasi · memakai skrip/shot/frame kreator lain · menimpa project user tanpa tanya ·
mengirim frame yang belum dilihat.
