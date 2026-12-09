# VERIFY: pass terakhir sebelum upload

Satu perintah mengecek hal-hal yang biasanya lolos dari mata karena sudah lelah melihat frame sendiri.

```bash
cd ~/faceless-shorts/<nama>
node tools/verify.mjs                         # default: renders/vidio.mp4
node tools/verify.mjs --video renders/raka.mp4
```

Exit code 0 = **PASS**, 1 = **FAIL**. Warning tidak menggagalkan build, tapi harus dibaca.

## Yang dicek otomatis

1. **Naskah** — jumlah kata per mode (`explainer` 90–340, `cerita` 150–450), setiap baris punya `text` + `caps`, tidak ada chunk caption > 4 kata.
2. **Data** — `lines.json` sinkron dengan `script.json`, `words.json` cukup, `cues.json` di dalam durasi, tipe cue dikenal.
3. **Audio** — durasi sinkron, `mean_volume` > −30 dB, `max_volume` < −0.5 dB (tidak clipping), tidak ada silence > 2,5 detik.
4. **Video** — 1080×1920, 30 fps, ada audio track, durasi sinkron, ukuran < 10 MB.
5. **Frame** — sample tiap 5 detik: tidak ada frame gelap total atau flat (layar rusak).
6. **Shot** — `capture.mjs check` harus `CHECK OK`; durasi shot 0,8–6,5 detik.
7. **Font** — Patrick Hand ada, `@font-face` terpasang, `document.fonts.load` dipanggil.
8. **Cover** — `cover.jpg` 1080×1920.

## Manual pass (wajib, tidak bisa diotomatiskan)

Buka minimal 6 frame: **0 detik, hook, mekanisme (50–65%), emosi, penutup, cover**.

- **Mata & air mata:** menempel di kelopak, tidak di pipi atau hidung. Pakai `K.tears(o)`, bukan koordinat manual.
- **Tangan:** tersambung ke lengan, tidak mengambang di samping buku.
- **Teks:** tidak terpotong di tengah kata; buku/kertas kebaca di layar HP.
- **Caption:** tidak menutup wajah atau objek kunci (zona y 1250–1550).
- **Lighting:** tidak ada halo/band di kepala; bayangan lantai masuk akal.
- **Audio:** voice jelas, ambience tidak menenggelamkan, tidak ada letupan.
- **Logika:** lima pertanyaan Klaritas A-Z (`NASKAH.md` §0c) terjawab tanpa menebak.
- **Cover:** judul kebaca, frame memuat hook (nama/angka/benda).

## Kalau ada yang gagal

Perbaiki → `node tools/capture.mjs check` → kalau audio berubah: `cues` + `mix.py` → render → `node tools/verify.mjs` lagi. Jangan kirim selama masih ada `✗`.
