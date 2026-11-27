# shorts-2d-id

Bikin YouTube Shorts / TikTok / Reels **Bahasa Indonesia**, animasi **2D flat**, sampai **2 menit**, full di kode.
Tanpa AI image/video generator, tanpa API key, tanpa kredit. Narasi pakai `edge-tts` (gratis), timing kata dari
WordBoundary, render lewat Chrome headless + ffmpeg.

Ini versi terkurasi dari [Faceless Shorts](https://github.com/kritagyadubey/Faceless-Shorts-Skill) — hanya style
2D yang diambil, ditambah pipeline Bahasa Indonesia dan aturan "video aktif" yang lahir dari video contohnya.

## Kenapa skill ini ada

Video pertama yang dibuat dengan skill ini kena 86,5% skip di awal. Penyebabnya dua:

1. **Narasi Inggris** untuk penonton yang 80% Indonesia → diganti `edge-tts id-ID`, judul/deskripsi/hashtag juga Indonesia.
2. **Layar diam.** Video "bagus" tapi tidak ada yang berubah tiap detik tetap di-skip.

Perbaikan nomor 2 jadi aturan inti di repo ini:

> **Satu baris narasi = satu shot. Setiap shot wajib punya objek yang muncul, bergerak, atau berubah tepat di
> kata yang diucapkan. Kalau satu baris tidak bisa diberi objek baru, pecah barisnya.**

## Isi

```
SKILL.md                        aturan kerja lengkap (baca ini dulu)
styles/inside-out/              explainer 2D — bisnis, uang, sains, angka   ← default
  STYLE.md                      aturan look + peta engine
  AKTIF.md                      aturan "jangan diam" untuk style ini
  CONTOH-SCRIPT.md              skrip 1:59 yang terbukti + alasan ritmenya
  example/                      contoh minimal upstream (30 s)
  example-aktif/                contoh penuh: Empat Saudara, 1:59, 34 shot, 164 cue
styles/stick-story/             langkah survival, stick figure, kartu langkah emas
styles/paper-atlas/             sejarah cut-paper, peta, pita tanggal
scripts/voice_id.py             narasi multi-bahasa + timing kata (edge-tts) — INI yang dipakai
scripts/voice.py                narasi Inggris (Kokoro)
scripts/words.py                timing kata via Whisper (Inggris saja, tidak dipakai untuk ID)
scripts/estimate.py             timing perkiraan kalau belum ada voice
scripts/new_video.sh            salin example-aktif jadi project baru
scripts/py                      pembungkus python venv
scripts/setup.sh                cek Node/ffmpeg/Chrome + bikin venv (dari upstream)
```

## Pasang

```bash
git clone https://github.com/asynx6/shorts-2d-id.git ~/.hermes/skills/shorts-2d-id
bash ~/.hermes/skills/shorts-2d-id/scripts/setup.sh     # sampai cetak "All set"
```

Butuh: Node 22+, ffmpeg, Chrome/Chromium, Python 3.10+.
Untuk Bahasa Indonesia model Whisper tidak perlu — cukup `edge_tts numpy scipy`:

```bash
~/.hermes/skills/shorts-2d-id/scripts/py -m pip install edge-tts numpy scipy
```

## Pakai (5 langkah)

```bash
S=~/.hermes/skills/shorts-2d-id
bash $S/scripts/new_video.sh inside-out video-baru     # salin example-aktif
cd ~/faceless-shorts/video-baru
# 1. tulis script.json (bentuknya: styles/inside-out/CONTOH-SCRIPT.md)
$S/scripts/py $S/scripts/voice_id.py .                 # narasi + lines.json + words.json
# 2. tulis src/shots.js (satu baris = satu shot, ikuti AKTIF.md)
QS='&res=0.8&aa=0&shadow=1024' node tools/capture.mjs check     # harus CHECK OK
node tools/capture.mjs cues
$S/scripts/py tools/mix.py .                           # data/mix.wav
QS='&res=0.8&aa=0&shadow=1024' node tools/capture.mjs frames review/a "2,6,10,..."  # QA
QS='&res=0.8&aa=0&shadow=1024' FPS=30 node tools/capture.mjs video renders/out.mp4
```

Durasi 2D: ±0,2 detik/frame. 3.600 frame (2 menit) ≈ 8 menit render di VPS tanpa GPU.

## Bahasa Indonesia

```bash
$S/scripts/py $S/scripts/voice_id.py --list id        # id-ID-ArdiNeural (pria), id-ID-GadisNeural (wanita)
```

- `speed` 1.1–1.15. Jangan lewat 1.2.
- Angka ditulis seperti diucapkan: "sembilan puluh satu juta", bukan "91 juta" — supaya timing kata bisa
  dipakai menempelkan angka ke benda di layar.
- Kalimat panjang dipecah 2–3 baris di koma → gambar berubah tiap 1,5–3 detik.

## Aturan yang tidak boleh dilanggar

- Jangan generate gambar/video pakai AI.
- Jangan pakai skrip, shot, atau frame kreator lain. Format boleh ditiru.
- Jangan kirim frame yang belum dilihat.
- Jangan upload ke mana pun tanpa diminta dan dikonfirmasi.
- Jangan timpa project orang tanpa tanya.

## Kredit

Engine, kit komponen, dan style aslinya dari **Faceless Shorts** oleh
[@kritagyadubey](https://github.com/kritagyadubey/Faceless-Shorts-Skill). Repo ini memakai style 2D-nya,
menambahkan pipeline narasi Indonesia, dan aturan "aktif per detik".

Repo asal **tidak menyertakan file lisensi**. Selama repo ini private, aman dipakai sendiri. Kalau nanti mau
dijadikan publik, minta izin penulis asli dulu dan cantumkan kreditnya.
