---
name: shorts-2d-id
description: Use when making a faceless YouTube Short / TikTok / Reels in Bahasa Indonesia with flat 2D animation (no 3D). Builds script, Indonesian voice (edge-tts), word-synced captions, busy "one new object every beat" shots, sound and render to MP4, fully in code, $0. Use for explainer/story shorts in Indonesian, "what happens if" in Indonesian, business or money explainers, history, survival steps — anything that should look hand-drawn flat and stay visually busy every second.
---

# Shorts 2D · Bahasa Indonesia

Bikin Short **35–50 detik** penuh di kode: skrip, narasi Indonesia, caption sinkron kata, shot 2D yang
bergerak tiap detik, efek suara, render MP4. Tanpa AI image/video, tanpa API key, tanpa kredit.
`SKILL` = folder file ini. Project jadi di `~/faceless-shorts/<nama>/`.
Video 90–120 detik hanya bila user meminta eksplisit.

Aturan inti skill ini, dan alasan kenapa dia ada:

> **Setiap baris narasi = satu shot. Setiap shot wajib punya objek baru yang muncul, bergerak, atau berubah
> tepat di kata yang diucapkan. Kalau satu baris tidak bisa diberi objek baru, baris itu terlalu panjang —
> pecah jadi dua.**

Penonton Shorts memutuskan dalam 1–2 detik. Video yang "bagus tapi diam" tetap di-skip. Video yang tiap
detiknya ada yang muncul, tumbuh, atau berubah, ditonton sampai habis. Lihat `styles/inside-out/AKTIF.md`.

**Satu style saja: Inside Out** (`styles/inside-out/`) — flat, karakter sederhana, objek vektor besar, untuk
explainer bisnis/uang/sains, angka, perbandingan, "kalau… gimana?", sejarah, dan survival steps.
**90–110 kata untuk 35–50 detik** (termasuk lead, gap, outro).
Template default: `styles/inside-out/example-aktif/` (Kenapa Harga Berakhiran Sembilan, 36 detik, struktur `tanya`,
penutup `loop`). Contoh video panjang: `styles/inside-out/example-panjang/` (Empat Saudara, 1:59).
Baca `styles/inside-out/CONTOH-SCRIPT.md` untuk bentuk script.json dan alasan ritmenya.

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
(default 35–50 detik, lihat `NASKAH.md`). "Terserah/bebas" = jangan tanya, pilih topik sendiri.
Jangan tanya hal yang bisa dijawab dari repo.

Format `catatan.txt`: `JUDUL:` + `DESKRIPSI:` siap copy-paste ke YouTube Studio, tanpa timestamp.

## 2. Skrip (internal — tidak perlu menunggu user)
**Baca `NASKAH.md` dulu.** Aturannya satu sumber di sana.

Kerjakan sendiri: judul · struktur (`twist` / `hitung` / `tanya` / `banding` / `tebak`) · penutup
(`loop` / `tanya`) · narasi per baris · jumlah kata · daftar shot · fakta + sumber. Lalu **langsung ke
bagian 3** — jangan berhenti untuk minta persetujuan "Bangun?"; user minta video jadi, bukan naskah.
(Override: kalau user secara eksplisit bilang mau review naskah dulu, baru tampilkan dan tunggu.)

**Aturan skrip (ringkas, detail di `NASKAH.md`).**
- Baris pertama wajib: angka/nama + janji hasil + tekanan ke penonton. Tanpa pengenalan tokoh.
- **90–110 kata** untuk 35–50 detik. `voice_id.py` memperingatkan kalau di atas 110 atau di bawah 90; pangkas/tambah dulu.
- Satu baris = satu shot, dipecah di koma; angka ditulis seperti diucapkan.
- Pilih struktur dan penutup, catat di `script.json` (`"structure"`, `"closing"`).
- Tokoh bernama opsional; narasi langsung ke "kamu" juga sah.
- Tulis sendiri. Format boleh ditiru; skrip, angka, dan shot orang lain jangan.
- Fakta dicek ke sumber yang bisa dibuka, tulis di `script.json` → `sources`.

## 3. Bangun
1. `bash SKILL/scripts/new_video.sh <nama>` — menyalin `example-aktif` (sudah berisi semua pola
   aktif). Kalau mau versi polos: tambah `--plain` untuk menyalin `example/`.
2. Tulis `script.json` (bentuknya lihat `styles/inside-out/CONTOH-SCRIPT.md`). Wajib berisi `"structure"`
   dan `"closing"`. `"voice"`/`"speed"` **diisi otomatis** oleh `voice_id.py` (langkah 4).
3. **Cek jumlah kata dulu**: `SKILL/scripts/py -c "import json;print(sum(len(l['text'].split()) for l in json.load(open('script.json'))['lines']))"`
   → harus 90–110. Di luar rentang: pangkas/tambah naskah dulu. (`voice_id.py` juga mencetak jumlah kata
   dan memperingatkan kalau di atas 110 atau di bawah 90.)
4. Suara + timing: `SKILL/scripts/py SKILL/scripts/voice_id.py .`
   → `data/narration.wav`, `data/lines.json`, `data/words.json`. Tanpa Whisper, tanpa `words.py`.
   **Suara selalu `id-ID-ArdiNeural`** (Gadis sudah dicoba, tidak dipakai). **Speed 1,05–1,15** (kelipatan
   0,05) dan **pitch −6..+6 Hz** diacak tiap video, lalu ditulis balik ke `script.json` supaya tercatat.
   Pin manual: `--speed 1.1 --pitch 0`.
   Jeda sebelum angka kunci: taruh `"pre": 0.3` di baris angka itu (±0,3 detik sebelum baris diucapkan).
5. Tulis `src/shots.js`. Satu baris = satu shot (baris panjang = 2 shot). Semua momen pakai
   `w('kata')` supaya objek muncul di kata yang tepat. Ikuti `AKTIF.md`, termasuk aturan **hook visual**.
6. Di folder project: `node tools/capture.mjs check` (harus **CHECK OK**) → `node tools/capture.mjs cues`
   → `SKILL/scripts/py tools/mix.py .` → QA (bagian 4) → `node tools/capture.mjs video renders/<nama>.mp4`.

## 4. QA: jangan pernah kirim frame yang belum dilihat
`node tools/capture.mjs frames review/a "2,6,10,..."` minimal 20 titik (satu per shot untuk video panjang),
lalu lihat tiap frame. Untuk tiap frame tanya:
- **Frame di detik 0, 1, dan 2 berisi sesuatu yang konkret?** Angka, nama, atau benda besar harus sudah
  terlihat; bukan layar kosong, bukan fade-in lambat. Lihat aturan hook visual di `AKTIF.md`.
- **Ada yang baru di frame ini?** Kalau frame terlihat sama dengan frame 2 detik sebelumnya, shot itu gagal
  aturan aktif — perbaiki.
- **Objek muncul di kata yang benar?** Reveal harus mendarat di kata yang diucapkan, bukan sebelum/sesudah.
- **Ada tabrakan?** Caption menempati y 1250–1550. Objek tinggi (kandang, tumpukan uang, gedung) taruh
  dengan dasar ≤ y 1200. Teks besar tambahan jangan pernah di y 1200–1550.
- **Caption:** 1–3 kata, satu kata kuning, ejaan benar, kebaca di HP.
- **Angka:** angka di layar harus sama dengan yang diucapkan di baris itu.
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
    relevan. **Tanpa timestamp chapter** — tidak relevan untuk Shorts.
  - Tambahkan baris `Cerita ilustrasi` di deskripsi **hanya kalau** tokoh/kejadiannya rekaan — baris ini
    boleh ikut di-copy, bukan imbauan ke user.
- **Variasi cover/thumbnail:** warna latar dan teks utama berganti antar video, tidak boleh sama dengan
  2 video terakhir. Cek folder project sebelumnya sebelum memilih warna.

## 6. Gagal yang sudah pernah kejadian (jangan diulang)
- **`word "X" not found in line N`** — `Wd()` melempar kalau kata tidak ada di baris itu. Penyebab tersering:
  header shot memakai nomor baris yang salah setelah skrip diubah. Cek ulang pemetaan shot↔baris.
- **`Illegal return statement`** — `shots.js` harus `export function buildShots()` yang me-`return { shots, cues }`.
  Kalau blok `{ const st = cut(n) … }` tidak ditutup, brace-nya bocor ke akhir file.
- **Narasi Inggris di audio Indonesia** — pakai `voice_id.py`, jangan `voice.py` (Kokoro = Inggris).
- **Caption menabrak objek** — lihat aturan zona y di atas.
- **`-c copy` memotong segmen** — re-encode kalau menyambung potongan.
- **`write_file` hasil aneh** — `rm -f` file lalu tulis ulang.
- **Jangan pakai `sleep` >420 s di satu perintah terminal** (timeout keras). Pakai `sleep 400` berulang.

## Never
Generate gambar/video dengan AI · menghabiskan uang atau kredit user · upload ke YouTube/host tanpa user
minta dan konfirmasi · memakai skrip/shot/frame kreator lain · menimpa project user tanpa tanya ·
mengirim frame yang belum dilihat.
