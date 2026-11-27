---
name: shorts-2d-id
description: Use when making a faceless YouTube Short / TikTok / Reels in Bahasa Indonesia with flat 2D animation (no 3D). Builds script, Indonesian voice (edge-tts), word-synced captions, busy "one new object every beat" shots, sound and render to MP4, fully in code, $0. Use for explainer/story shorts in Indonesian, "what happens if" in Indonesian, business or money explainers, history, survival steps — anything that should look hand-drawn flat and stay visually busy every second.
---

# Shorts 2D · Bahasa Indonesia

Bikin Short sampai **2 menit** penuh di kode: skrip, narasi Indonesia, caption sinkron kata, shot 2D yang
bergerak tiap detik, efek suara, render MP4. Tanpa AI image/video, tanpa API key, tanpa kredit.
`SKILL` = folder file ini. Project jadi di `~/faceless-shorts/<nama>/`.

Aturan inti skill ini, dan alasan kenapa dia ada:

> **Setiap baris narasi = satu shot. Setiap shot wajib punya objek baru yang muncul, bergerak, atau berubah
> tepat di kata yang diucapkan. Kalau satu baris tidak bisa diberi objek baru, baris itu terlalu panjang —
> pecah jadi dua.**

Penonton Shorts memutuskan dalam 1–2 detik. Video yang "bagus tapi diam" tetap di-skip. Video yang tiap
detiknya ada yang muncul, tumbuh, atau berubah, ditonton sampai habis. Lihat `AKTIF.md` di tiap style.

| style | dipakai untuk | durasi |
|---|---|---|
| **Inside Out** `inside-out` | explainer bisnis/uang/sains, angka, perbandingan, "kalau… gimana?" — flat, karakter sederhana, objek vektor besar | 40–120 s |
| **Stick Story** `stick-story` | langkah survival, "apa yang kamu lakukan kalau…", prosedur bernomor | 30–90 s |
| **Paper Atlas** `paper-atlas` | sejarah, peta, tanggal, peristiwa | 30–90 s |

Default untuk konten uang/bisnis/sejarah Indonesia: **Inside Out**. Contoh yang sudah terbukti menghasilkan
video aktif: `styles/inside-out/example-aktif/` (Empat Saudara, 1:59, 34 shot, 164 cue) — baca
`styles/inside-out/CONTOH-SCRIPT.md` untuk ritme narasinya.

## 0. Sekali di awal
`bash SKILL/scripts/setup.sh` sampai cetak **All set** (Node 22+, ffmpeg, Chrome, venv Python).
Untuk Bahasa Indonesia tidak perlu model Whisper — timing kata datang dari edge-tts, jadi cukup:
`SKILL/scripts/py -c "import edge_tts, numpy, scipy"` harus lolos.
Kalau belum: `SKILL/scripts/py -m pip install edge-tts numpy scipy`.

## 1. Intake (SATU pesan)
Tanya yang belum jelas sekaligus: topik · durasi target (default 90–120 s) · nada (santai / serius / lucu) ·
style (default Inside Out) · penutup / handle.
"Terserah" = pakai default.

## 2. Skrip (satu layar, lalu tunggu)
Tampilkan: judul · seluruh narasi per baris (satu baris = satu shot) · daftar shot satu baris masing-masing
(apa yang muncul, apa yang bergerak, di kata mana) · fakta + sumbernya.
Tanya **"Bangun?"** lalu tunggu.

**Aturan skrip.**
- Bahasa Indonesia ngobrol, bukan bahasa artikel. "Lo", "kamu", "gue", "bapak" — pilih satu register dan
  jaga konsisten sepanjang video.
- Kalimat panjang **dipecah 2–3 baris di koma**, supaya gambar berubah tiap 1,5–3 detik.
- **Angka ditulis seperti diucapkan**: "sembilan puluh satu juta", bukan "91 juta" — supaya timing kata bisa
  dipakai menempelkan angka ke benda di layar.
- Baris pertama (3 detik) wajib memuat: satu angka atau nama, satu janji hasil, dan satu pertanyaan/tekanan
  ke penonton.
- Baris penutup meminta komentar yang bisa dijawab satu karakter ("kamu nomor berapa?").
- Tulis sendiri. Format boleh ditiru; skrip, angka, dan shot orang lain jangan.
- Fakta dicek ke sumber yang bisa dibuka, tulis di `script.json` → `sources`.

## 3. Bangun
1. `bash SKILL/scripts/new_video.sh inside-out <nama>` — menyalin `example-aktif` (sudah berisi semua pola
   aktif). Kalau mau versi polos: tambah `--plain` untuk menyalin `example/`.
2. Tulis `script.json` (bentuknya lihat `styles/inside-out/CONTOH-SCRIPT.md`).
3. Suara + timing: `SKILL/scripts/py SKILL/scripts/voice_id.py .`
   → `data/narration.wav`, `data/lines.json`, `data/words.json`. Tanpa Whisper, tanpa `words.py`.
   Daftar suara: `SKILL/scripts/py SKILL/scripts/voice_id.py --list id`.
4. Tulis `src/shots.js`. Satu baris = satu shot (baris panjang = 2 shot). Semua momen pakai
   `w('kata')` supaya objek muncul di kata yang tepat. Ikuti `AKTIF.md`.
5. Di folder project: `node tools/capture.mjs check` (harus **CHECK OK**) → `node tools/capture.mjs cues`
   → `SKILL/scripts/py tools/mix.py .` → QA (bagian 4) → `node tools/capture.mjs video renders/<nama>.mp4`.

## 4. QA: jangan pernah kirim frame yang belum dilihat
`node tools/capture.mjs frames review/a "2,6,10,..."` minimal 20 titik (satu per shot untuk video panjang),
lalu lihat tiap frame. Untuk tiap frame tanya:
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
  (2D jauh lebih cepat dari 3D: ±0,2 s/frame, 3.600 frame ≈ 8 menit).
- Kompres: `ffmpeg -i renders/<nama>.mp4 -c:v libx264 -crf 25 -preset veryfast -c:a aac -b:a 160k -movflags +faststart renders/<nama>-web.mp4`
- ZIP: isi **wajib** `catatan.txt` + `vidio.mp4` (nama arcname persis `vidio.mp4`, kalau `video.mp4`
  lampiran gagal terkirim). Jaga di bawah ~10 MB.
- `catatan.txt` berisi `JUDUL:` dan `DESKRIPSI:` (Bahasa Indonesia, plus timestamp chapter).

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
