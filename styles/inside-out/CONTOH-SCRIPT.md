# Script.json yang dipakai video contoh (Bahasa Indonesia, 1:59)

Ini isi asli `script.json` untuk video **Empat Saudara** — 35 baris, 118,97 detik, `id-ID-ArdiNeural` x1.1.
Pakai sebagai cetakan: ganti isinya, jangan ubah bentuknya.

## Bentuk

```json
{
  "title": "Empat Saudara Dapat Modal Sama, Hasilnya Beda Jauh",
  "voice": "id-ID-ArdiNeural",
  "speed": 1.1,
  "lead": 0.45,
  "outro": 1.0,
  "gap": 0.22,
  "music": "bed",
  "lines": [ { "text": "..." }, ... ]
}
```

- `speed` 1.1–1.15 untuk narasi cepat khas Shorts. Jangan lewat 1.2, terdengar dikejar.
- `lead` 0.45 = jeda kosong sebelum kata pertama, supaya hook tidak nabrak di frame nol.
- `gap` 0.22 = jeda antar kalimat; naikkan ke 0.35 kalau cerita butuh napas.
- `lines` = satu baris satu shot. Kalimat penuh dipecah di koma, jadi 1 kalimat = 2–3 baris. Ini yang bikin layar berubah tiap 1,5–3 detik.
- Jangan taruh tanda baca di akhir baris yang bukan akhir kalimat — `voice_id.py` memakai titik untuk mengelompokkan kalimat yang diucapkan dalam satu tarikan napas.

## Isi video contoh (untuk dipelajari ritmenya)

0.55 Empat bersaudara dapat modal yang sama persis.
2.91 Setahun kemudian, hasilnya beda jauh. Kamu yang mana?
6.99 Pak Harjo punya peternakan sapi perah di Boyolali.
9.50 Dia kasih tiap anak lima puluh juta rupiah.
11.61 Anak pertama langsung beli satu sapi. Dia rawat sendiri.
15.29 Sehari untung lima puluh ribu. Setahun delapan belas juta.
19.11 Pelan. Tapi sapinya milik dia sendiri.
22.09 Anak kedua tidak beli. Dia sewa.
24.93 Sepuluh juta setahun per sapi. Modal tadi jadi lima sapi.
28.95 Untung susunya sembilan puluh satu juta. Dipotong sewa, sisa empat puluh satu juta.
34.19 Ini namanya leasing. Pakai aset tanpa harus membelinya.
37.85 Anak ketiga sewa lima sapi juga. Lalu dia ke koperasi.
41.65 Susu setahun ke depan, dia jual sekarang.
44.11 Diskon dua puluh persen, asal dibayar di muka.
46.84 Ini sistem pesanan. Pembeli bayar dulu, dapat harga lebih murah.
51.28 Uangnya dia pakai untuk menambah sapi.
53.23 Koperasi bertanya, kalau sapinya sakit bagaimana?
55.99 Tenang, kata dia, kandang bapak saya jadi jaminannya.
59.32 Dapat tiga puluh juta. Dia sewa tujuh sapi lagi.
62.91 Untungnya naik jadi tujuh puluh juta.
64.86 Anak bungsu lain lagi. Ketiga kakaknya patungan dua ratus juta.
68.98 Dia sewa dua puluh sapi. Jual susunya di muka. Sewa dua puluh sembilan lagi.
74.62 Kontrak susunya dibawa ke bank, jadi jaminan pinjaman lima ratus juta.
78.29 Sapinya jadi sembilan puluh sembilan.
80.25 Untung enam ratus sembilan puluh empat juta. Dibagi empat, masing-masing seratus tujuh puluh tiga juta.
86.17 Hampir sepuluh kali anak pertama. Modal sama, beda cara pakai.
90.65 Tapi pertanyaan koperasi tadi belum terjawab.
92.92 Tahun dua ribu dua puluh dua, wabah penyakit mulut dan kuku datang.
96.31 Produksi susu di Jawa Tengah turun empat puluh persen.
98.86 Anak pertama masih untung. Sapinya tetap milik dia.
102.47 Anak kedua sisanya menipis.
104.09 Anak ketiga rugi. Susunya sudah dijual setahun ke depan.
107.89 Yang patungan rugi paling dalam.
109.57 Utang itu seperti kaca pembesar. Untungnya dibesarkan, ruginya juga.
114.26 Jadi, kamu anak nomor berapa? Tulis di komentar.

## Kenapa ritmenya begitu

- **Hook 3 detik pertama memuat tiga hal**: angka (empat), janji hasil (beda jauh), dan pertanyaan langsung ke penonton. Tanpa itu, penonton skip.
- **Kalimat panjang dipecah 2–3 baris** di koma. "Untung susunya sembilan puluh satu juta. Dipotong sewa, sisa empat puluh satu juta." = 2 shot, bukan 1 gambar diam 7 detik.
- **Tiap baris punya objek baru.** Baris yang tidak punya objek baru adalah baris yang salah tulis.
- **Angka diucapkan penuh** ("sembilan puluh satu juta", bukan "91 juta") supaya word timing bisa dipakai menempelkan angka ke benda di layar.
- **Pertanyaan yang belum dijawab** ditaruh di tengah (0:53 dan 1:30) sebagai penahan penonton.
- **Baris penutup meminta komentar.** "Kamu anak nomor berapa?" — pertanyaan yang bisa dijawab satu karakter.
