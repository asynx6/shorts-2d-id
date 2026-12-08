# AKTIF: aturan yang bikin video ini tidak di-skip

Semua aturan di bawah lahir dari keluhan penonton: *"setiap detiknya harus ada yang muncul"*. Video yang
kalah retensi bukan video jelek — video **diam**. Ini daftar yang harus dipenuhi shot per shot.

## 1. Satu baris narasi = satu shot, dan shot itu wajib punya kejadian
Setiap shot minimal punya **satu** dari ini, dan kejadiannya jatuh di kata yang diucapkan:

| kejadian | contoh di video Empat Saudara |
|---|---|
| objek muncul (`eob`) | empat pria muncul satu per satu saat "empat bersaudara" |
| angka menghitung naik | grafik batang tumbuh saat "setahun kemudian" |
| uang berpindah | empat kartu Rp terbang dari tangan bapak ke tiap anak |
| benda menumpuk | tumpukan uang bertambah tiap kata "untung" |
| label dicap (`slam`) | kata "LEASING" dicap saat diucapkan |
| warna berubah | sapi jadi merah saat "sakit", kartu jadi merah saat "rugi" |
| kamera bergerak nyata | handheld shake + punch-in tiap cut (bawaan `main.js`) |
| ekspresi wajah berubah | pemilik toko senyum lalu menyeringai tepat di kata "alasan" (`K.emo`) |

Shot tanpa kejadian = shot gagal. Kalau sebuah baris tidak bisa diberi kejadian, **pecah barisnya**.

**Shot berkarakter wajib punya perubahan ekspresi.** Wajah yang sama dari cut ke cut = shot gagal, sama
seperti shot diam. Pakai `K.emo(lt, base, ...steps)` di `kit.js`: satu langkah minimal, jatuh di kata
kejadian (`w('kata')`, offset −0.15 s supaya sudah berubah saat kata keluar). Perubahan yang sah: mulut
(`smile`→`smirk`/`o`/`flat`), alis (`brow` 0..1), tangan (`armL`), mata. Wajah yang hanya berubah karena cut
tidak dihitung — harus berubah **di dalam** shot.

## 2. Jangan pakai zoom pelan sebagai pengganti gerakan
`zoom` di `add({...})` hanya penguat. Penonton tidak melihat zoom 10% dalam 3 detik. Yang terlihat:
benda muncul, benda bergerak, benda berubah, benda hilang.

## 3. Timing: semua momen menempel di kata
```js
const st = cut(9), w = (kata, off = 0) => at(kata, 9) - st + off;
```
- `cut(i)` = waktu shot mulai (0,08 s sebelum baris i mulai bicara).
- `w('kata')` = detik kata itu diucapkan, relatif ke awal shot.
- `w('kata', -0.15)` = 0,15 s **sebelum** kata → dipakai supaya animasi sudah jalan saat kata keluar.
- Jangan pernah menulis waktu absolut (`2.4`, `7.1`). Semua lewat `w()`. Kalau skrip berubah, animasi ikut.

## 4. Zona layar (1080×1920)
```
y    0 –  240   judul/pil kecil — boleh
y  240 – 1200   semua objek utama WAJIB di sini
y 1200 – 1250   zona mati: jangan taruh apa pun yang penting
y 1250 – 1550   caption (dikelola captions.js) — JANGAN taruh teks lain di sini
y 1550 – 1920   tanah/latar bawah, aman untuk dekorasi
```
Objek tinggi: dasarnya di ≤ y 1200. Teks tambahan (`bigText`, `K.pill`) di y ≤ 1180.
**Pengecualian:** karakter berdiri (`K.stand`) boleh kakinya sampai y 1840 asal **kepala dan wajahnya di
y ≤ 1200** — torso di belakang caption wajar, wajah tidak boleh tertutup.
Caption sudah membawa informasinya — teks layar yang mengulang caption harus dibuang, bukan digeser.

## 5. Hook 3 detik pertama
Detik 0–3 memuat **adegan yang sedang berjalan** + **angka/benda konkret** + **satu hal yang kelihatan salah**.
"Kenapa X?" sebagai baris pembuka tidak dipakai — lihat `NASKAH.md` bagian 5.
Contoh: "Empat bersaudara dapat modal yang sama persis" → 4 pria + 4 lembar uang + tanda "=" sudah di layar
di detik 0, lalu "kamu yang mana?" muncul di detik berikutnya.

**Hook visual:** pada detik 0–1, angka atau benda besar sudah ada di layar **sebelum suara mulai**
(`lead` 0,45 s) — bukan layar kosong, bukan fade-in lambat. Nilai dan label besar yang menyampaikan hook
(angka di judul, uang, barang) ditaruh tanpa animasi masuk; yang boleh muncul belakangan hanya tambahan.
`main.js` sengaja tidak lagi fade-in dari hitam supaya frame 0 tidak pernah kosong.
Cek: `node tools/capture.mjs frames review/hook "0,0.5,1,2"` — keempat frame harus berisi sesuatu yang
konkret (angka, nama, atau benda besar).

## 6. Tahan penonton di tengah
Di sekitar 40–50% durasi, taruh **pertanyaan yang belum dijawab** ("Koperasi bertanya, kalau sapinya sakit
bagaimana?") lalu jawab 20–30 detik kemudian. Ini yang membuat orang bertahan sampai akhir.

## 7. Ritme cut
- Rata-rata shot **2,5–3,5 detik**. Di bawah 2 detik terasa panik; di atas 4 detik terasa mati.
- Baris panjang (> 5 detik) wajib dipecah dua shot.
- Cut selalu disertai `whoosh` (otomatis dari cue).

## 8. Suara
`cue(st, 'whoosh')` di setiap cut. Lalu satu cue per kejadian: `pop` (label muncul), `thud` (benda mendarat),
`slam` (cap/keras), `slide` (benda meluncur), `plop` (masuk tumpukan), `sparkle` (uang/hasil), `tock` (waktu).
164 cue untuk 2 menit = wajar (~1,4 cue/detik). Kalau di bawah 0,7 cue/detik, video terasa kosong.

## 9. Angka di layar = angka di mulut
Kalau narasi bilang "sembilan puluh satu juta", layar menampilkan `91` + `JUTA`, dan angkanya muncul di kata
"juta". Jangan tampilkan angka yang belum/tidak diucapkan.

## 10. Pemeriksaan cepat sebelum render panjang
```bash
node tools/capture.mjs frames review/a "2,6,10,14,..."   # ≥ 20 titik, satu per shot
```
Lihat semua. Untuk tiap frame tanya: **apa yang berubah dibanding frame sebelumnya?** Kalau jawabannya
"tidak ada", shot itu belum memenuhi aturan 1.

## 11. Latar: luar ruangan default
Jangan taruh seluruh video di dalam ruangan. Kalau ceritanya bisa terjadi di luar — jalan, toko, pasar,
trotoar, depan rumah — pakai latar luar:
- `K.jalan()` = deret ruko + trotoar + jalan, sekali panggil sudah lengkap. Default untuk cerita
  jualan/harga/warung/kurir.
- `K.ruko(x, w, h, col, shade, name)` untuk menyusun deret sendiri; `K.trotoar()` untuk alasnya.
- Ruangan (`K.room()`, latar meja/HP) hanya untuk adegan yang **memang** di dalam. X-ray tetap x-ray.
Maksimal 2 shot berturut-turut memakai latar yang sama persis. Video yang setiap shotnya di dalam ruangan
ditolak di QA.
