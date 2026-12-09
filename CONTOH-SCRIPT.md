# Script.json yang dipakai video contoh (Bahasa Indonesia)

Dua contoh: `example-aktif/` (Kenapa Harga Berakhiran Sembilan, 36 detik, default) dan `example-panjang/` (Empat Saudara,
1:59, untuk video panjang). Bentuknya sama; pakai sebagai cetakan — ganti isinya, jangan ubah bentuknya.
Timing di bawah berasal dari satu take rekaman; setelah narasi dibuat ulang, angkanya bergeser.

## Bentuk

```json
{
  "title": "Empat Saudara Dapat Modal Sama, Hasilnya Beda Jauh",
  "structure": "banding",
  "closing": "tanya",
  "voice": "id-ID-ArdiNeural",
  "speed": 1.1,
  "pitch": 0,
  "lead": 0.45,
  "outro": 1.0,
  "gap": 0.22,
  "music": "bed",
  "lines": [ { "text": "..." }, ... ]
}
```

- `structure` dan `closing` wajib, lihat `NASKAH.md` bagian 4 dan 6.
- `voice`, `speed`, dan `pitch` **dicatat, bukan dipilih**: `voice_id.py` selalu memakai Ardi, mengacak
  speed 1,05–1,15 dan pitch −6..+6 Hz tiap run, lalu menulis balik ke file. Nilai di atas hanya contoh
  hasil run terakhir. Pin manual: `--speed 1.1 --pitch 0`.
- `lead` 0.45 = jeda kosong sebelum kata pertama, supaya hook tidak nabrak di frame nol.
- `gap` 0.22 = jeda antar kalimat; naikkan ke 0.35 kalau cerita butuh napas.
- `lines` = satu baris satu shot. Kalimat penuh dipecah di koma, jadi 1 kalimat = 2–3 baris. Ini yang bikin layar berubah tiap 1,5–3 detik.
- Jangan taruh tanda baca di akhir baris yang bukan akhir kalimat — `voice_id.py` memakai titik untuk mengelompokkan kalimat yang diucapkan dalam satu tarikan napas.

## Contoh default 36 detik: Kenapa Harga Berakhiran Sembilan (`example-aktif/`)

```json
{
  "title": "Kenapa Begitu Banyak Harga Berakhiran Sembilan?",
  "structure": "tanya",
  "closing": "loop",
  "lead": 0.45, "outro": 1.0, "gap": 0.22, "music": "bed",
  "sources": ["Thomas, M. & Morwitz, V. (2005), 'Penny Wise and Pound Foolish: The Left-Digit Effect in Price Cognition', Journal of Consumer Research 32(1)"],
  "lines": [
    { "text": "Kenapa begitu banyak harga di toko berakhiran sembilan? Coba tebak dulu.", "caps": "HARGA *BERAKHIRAN SEMBILAN? | COBA *TEBAK" },
    { "text": "Sembilan puluh sembilan ribu, padahal seratus ribu cuma seribu lebih mahal.", "caps": "SEMBILAN PULUH SEMBILAN RIBU | SERATUS RIBU *LEBIH MAHAL", "pre": 0.4 },
    { "text": "Bedanya tipis. Tapi otak tidak membacanya begitu.", "caps": "*BEDANYA TIPIS | OTAK BACA *LAIN" },
    { "text": "Penelitian menyebutnya efek angka kiri: angka pertama dibaca, sisanya sering kurang diperhatikan.", "caps": "EFEK *ANGKA KIRI | SISANYA *KURANG DIPERHATIKAN" },
    { "text": "Otak membandingkan dari digit paling kiri: sembilan lawan satu sudah terasa seperti lompatan harga.", "caps": "OTAK *MEMBANDINGKAN | DARI *DIGIT KIRI | SEMBILAN LAWAN *SATU | TERASA *LOMPATAN HARGA" },
    { "text": "Contoh lain: seratus sembilan puluh sembilan ribu terasa lebih murah dari seharusnya.", "caps": "CONTOH *LAIN | SERATUS SEMBILAN PULUH SEMBILAN RIBU | TERASA LEBIH *MURAH | DARI *SEHARUSNYA" },
    { "text": "Padahal bedanya hanya seribu.", "caps": "PADAHAL BEDANYA *SERIBU" },
    { "text": "Salah satu alasan toko memilih angka itu: harga berakhiran sembilan sering terasa lebih murah.", "caps": "SALAH SATU *ALASAN | HARGA *BERAKHIRAN SEMBILAN | SERING *TERASA LEBIH MURAH" },
    { "text": "Sekali tahu, kamu akan melihatnya di hampir setiap rak.", "caps": "SEKALI *TAHU | LIHAT DI *SETIAP RAK" },
    { "text": "Dan otakmu tertipu setiap hari.", "caps": "OTAKMU *TERTIPU | SETIAP *HARI" }
  ]
}
```
99 kata, satu ide (efek angka kiri), tanpa tokoh bernama, semua klaim menempel ke satu sumber di `"sources"`,
penutup `loop` (empat papan harga di frame terakhir = frame pertama). `"pre": 0.4` di baris angka memberi jeda
sebelum "sembilan puluh sembilan ribu" diucapkan, supaya penonton sempat menebak. Dua contoh di dalam naskah
sama-sama efek angka kiri: 99 vs 100 (digit kiri 9 vs 1) dan 199 vs 200 (1 vs 2), bukan pasangan acak.

## Contoh mode cerita: Order Masuk Jam Dua Malam (`example-cerita/`)

Bentuknya sama; tambah `mode`, `captionSize`, dan `music`:

```json
{
  "title": "Order Masuk Jam Dua Malam, Nama Pemesanannya Ibu",
  "mode": "cerita",
  "structure": "cerita",
  "closing": "tanya",
  "voice": "id-ID-ArdiNeural",
  "speed": 1.01,
  "pitch": 2,
  "lead": 0.6,
  "outro": 1.2,
  "gap": 0.24,
  "music": "sad",
  "captionSize": 92,
  "captionMaxW": 900,
  "lines": [ { "text": "...", "caps": "..." } ]
}
```

247 kata, 102,9 detik, 33 shot. Kenapa ritmenya begitu:

- **Hook 0–3 detik:** jam `02.00` + notif "PESANAN BARU" + nama "IBU" sudah di layar sebelum suara mulai.
  Penonton langsung punya satu pertanyaan: kok bisa?
- **Jangkar klaritas 1:** foto Ibu + kalender "3 TAHUN"; kalau tidak ada, penonton tidak tahu kenapa order
  itu mustahil.
- **Jangkar klaritas 2 (50–65%):** "Dia yang kirim order itu. Dari hape Ibu." Satu baris eksplisit, lalu
  shot HP yang menunjukkan `PESANAN BARU / IBU / Bubur ayam`. Ini yang membuat cerita jelas dari A-Z.
- **Jangkar klaritas 3 (2 baris terakhir):** makna + pertanyaan; foto Ibu di meja, dua mangkuk, kursi kosong.
- **Cut 2,5–4,5 detik.** Lebih tenang dari explainer, tapi tidak ada shot yang benar-benar diam.
- **Musik `sad`, caption 92 px.** Wajah close-up tidak tertutup caption.

Aturan lengkap mode ini ada di `NASKAH.md` §0c (Klaritas A-Z) dan §4f (struktur `cerita`).

## Isi video panjang (untuk dipelajari ritmenya)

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
114.17 Jadi, kamu anak nomor berapa?

## Kenapa ritmenya begitu

- **Hook 3 detik pertama**: adegan yang sedang berjalan + angka/benda konkret + satu hal yang kelihatan salah.
  Contoh di atas: empat bersaudara, modal sama, hasil beda jauh → lalu "kamu yang mana?". Bukan "Kenapa X?" —
  lihat `NASKAH.md` bagian 5. Tanpa adegan, penonton skip.
- **Kalimat panjang dipecah 2–3 baris** di koma. "Untung susunya sembilan puluh satu juta. Dipotong sewa, sisa empat puluh satu juta." = 2 shot, bukan 1 gambar diam 7 detik.
- **Tiap baris punya objek baru.** Baris yang tidak punya objek baru adalah baris yang salah tulis.
- **Angka diucapkan penuh** ("sembilan puluh satu juta", bukan "91 juta") supaya word timing bisa dipakai menempelkan angka ke benda di layar.
- **Pertanyaan yang belum dijawab** ditaruh di tengah (0:53 dan 1:30) sebagai penahan penonton.
- **Penutup `tanya`.** "Kamu anak nomor berapa?" — pertanyaan yang bisa dijawab satu kata. Alternatifnya
  penutup `loop` (kalimat terakhir menyambung ke kalimat pertama); pilih salah satu, catat di `"closing"`

## Catatan: contoh ini video panjang

1:59 karena user memintanya. **Default skill sekarang 35–50 detik = 90–110 kata** — strukturnya dipadatkan
menjadi 5 baris hook/isi/payoff/twist/penutup. Nama-nama seperti Pak Harjo dan anak-anaknya hanya dipakai
kalau strukturnya memang butuh tokoh; struktur `hitung` dan `tanya` biasanya lebih pendek tanpa tokoh.
