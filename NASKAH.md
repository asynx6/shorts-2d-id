# NASKAH: satu sumber aturan penulisan naskah

File ini satu-satunya sumber aturan naskah untuk style **Inside Out**. `SKILL.md`, `STYLE.md`, dan `AKTIF.md`
tidak boleh menduplikasi aturan di sini — kalau berbeda, file ini yang menang.

## 0. Kenapa video pendek gagal — baca ini sebelum menulis

Data channel ini: 55,6% penonton bertahan (target sehat >70%), rata-rata tonton 31 detik dari video 1:25–1:35,
tayangan berhenti setelah tes batch awal, komentar 0, subscriber hampir tidak naik. Artinya **hook tidak
cukup**: penonton keluar di awal, dan yang bertahan tidak merasa perlu bereaksi.

Tidak ada formula yang menjamin jutaan view. Yang bisa dikendalikan, dan sering membantu di Shorts:

1. **Satu video = satu ide.** Satu angka, satu twist, satu pertanyaan. Kalau ada dua ide, satu dibuang.
2. **Ketegangan dibuka di detik 0, dijawab di akhir.** Pertanyaan yang tidak dijawab sampai baris terakhir
   adalah satu-satunya alasan sah untuk bertahan. Jangan bocorkan jawaban lebih awal.
3. **Baris pertama harus aneh, bukan cuma jelas.** "Harga telur naik" = jelas. "Kenapa harga telur selalu
   berakhiran sembilan ratus" = aneh. Keanehan = alasan berhenti scroll.
4. **Setiap baris baru menambah informasi.** Kalau sebuah baris hanya mengulang baris sebelumnya dengan kata
   lain, hapus. Naskah 90 kata dengan semua baris berisi lebih baik daripada 110 kata berisi 20 kata pengulangan.
5. **Bahasanya kedengaran seperti orang, bukan seperti artikel.** Baca keras; kalau lidah tersandung, tulis ulang.
6. **Penutup yang membuat orang bereaksi.** Pertanyaan satu kata (`tanya`) atau sambungan ke awal (`loop`).
   Video tanpa reaksi biasanya berhenti di tes awal.
7. **Jangan satu cetakan.** Judul, alur, cover, dan penutup wajib beda dari 2 video terakhir. Penonton
   mengenali pola dan berhenti menontonnya.

Kalimat kunci yang wajib dipegang: **"kenapa aku harus peduli, dan apa yang belum aku tahu?"** — harus
terjawab di baris pertama, dan baru dijawab penuh di baris terakhir.

## 1. Gaya dasar

- Bahasa Indonesia ngobrol, bukan bahasa artikel. "Kamu", "lo", "gue", "bapak" — pilih **satu register** dan
  jaga konsisten sepanjang video.
- Tulis seperti menceritakan sesuatu kepada seseorang. Kalimat pendek sampai sedang.
- Detail konkret yang bisa dibayangkan (angka, benda, tempat), bukan kata sifat umum.
- Dialog boleh, secukupnya, untuk menghidupkan adegan.
- Hindari bahasa kaku, berlebihan, atau terasa seperti iklan.
- Jangan mengulang hook atau kesimpulan dengan kata-kata berbeda.

## 2. Format naskah (wajib)

- **Satu baris = satu shot.** Kalimat panjang dipecah di koma jadi 2–3 baris, supaya gambar berubah tiap
  1,5–3 detik.
- **Angka ditulis seperti diucapkan**: "sembilan puluh satu juta", bukan "91 juta" — supaya timing kata bisa
  dipakai menempelkan angka ke benda di layar.
- Jangan taruh tanda baca akhir kalimat di baris yang bukan akhir kalimat (titik dipakai `voice_id.py` untuk
  mengelompokkan kalimat yang diucapkan dalam satu tarikan napas).
- Jangan memasukkan arahan kamera, musik, atau efek suara ke naskah — itu urusan `src/shots.js`.

## 3. Durasi

- **Default 35–50 detik = 90–110 kata**, termasuk lead, gap, dan outro (≈2,5 kata/detik pada speed 1,1;
  `example-aktif` yang 36 detik berisi 99 kata).
- Video 90–120 detik hanya bila user meminta eksplisit; 2 menit = ±300 kata, bukan default.
- **Cek jumlah kata sebelum `voice_id.py` dijalankan.** Kalau di atas target, pangkas naskah dulu — jangan
  menurunkan speed untuk mengakali.

## 4. Struktur cerita: pilih satu, jangan pakai yang sama dua video berturut-turut

Catat nama struktur di field `"structure"` pada `script.json`. Tidak boleh dua video berturut-turut memakai
struktur yang sama.

### (a) `twist` — twist di akhir
Kerangka:
1. Angka/nama + janji hasil yang tampak wajar.
2. Jalankan dugaan penonton (dua-tiga baris "ini pasti begitu").
3. Satu fakta kecil yang tidak nyambung.
4. Twist: kebalikan dari dugaan, ungkap di kalimat pendek.
5. Kalimat penutup (lihat bagian 6).

**Contoh format, bukan fakta** — angka dan peristiwanya karangan; ganti dengan data yang kamu riset:
> Tiga dari empat orang salah menebak isi kotak ini.
> Petunjuknya cuma satu: bentuknya bulat.
> Pasti kelereng, kan? Semua orang bilang begitu.
> Ternyata isinya telur penyu, dan yang di atasnya… sudah menetas.

### (b) `hitung` — hitung mundur / urutan angka
Kerangka:
1. Angka total + janji ("lima hal", "tiga detik", "urutan keempat").
2. Poin 1–3, satu baris masing-masing, makin lama makin mengejutkan.
3. Poin terakhir = payoff terkuat.
4. Kalimat penutup.

**Contoh format, bukan fakta** — angkanya karangan; ganti dengan data yang kamu riset:
> Tiga barang di dapurmu ini harganya naik dua kali lipat bulan ini.
> Pertama, minyak goreng, naik seratus persen.
> Kedua, telur, naik tujuh puluh persen.
> Ketiga — ini yang paling aneh — garam.
> Satu karung garam sekarang lebih mahal dari satu karung beras.

### (c) `tanya` — pertanyaan lalu jawaban
Kerangka:
1. Pertanyaan yang sebagian orang tidak tahu jawabannya + angka/nama.
2. Tebakan umum (yang salah) ditaruh dulu.
3. Jawaban sebenarnya.
4. Penjelasan mekanismenya, 1–2 baris.
5. Kalimat penutup.

**Contoh format, bukan fakta** — angkanya karangan; ganti dengan data yang kamu riset:
> Kenapa harga kopi di kafe selalu berakhiran sembilan ratus, bukan seribu?
> Bukan karena bahan bakunya lebih murah.
> Karena otakmu membaca "sembilan ratus" lebih lama dari "seribu".
> Itu namanya efek angka kiri. Kamu sudah terperangkap tiap hari.

### (d) `banding` — perbandingan dua pilihan
Kerangka:
1. Dua pilihan + angka pembeda + pertanyaan "kamu yang mana".
2. Jalankan pilihan A ke hasilnya.
3. Jalankan pilihan B ke hasilnya.
4. Satu baris yang menyebut selisihnya.
5. Kalimat penutup.

**Contoh format, bukan fakta** — angkanya karangan; ganti dengan data yang kamu riset:
> Dua orang gajinya sama, sepuluh juta sebulan. Lima tahun lagi, selisih tabungan mereka seratus dua puluh juta.
> Yang pertama simpan di tabungan biasa, bunganya satu persen.
> Yang kedua beli emas, naiknya hampir dua kali lipat.
> Bedanya bukan gaji. Bedanya tempat uang itu disimpan.

### (e) `tebak` — tebak dulu lalu ungkap
Kerangka:
1. Ajukan tebakan langsung ke penonton ("coba tebak") + angka/nama.
2. Kasih waktu (±1 baris) untuk menebak.
3. Ungkap jawaban.
4. Satu baris fakta pendukung.
5. Kalimat penutup.

**Contoh format, bukan fakta** — angkanya karangan; ganti dengan data yang kamu riset:
> Coba tebak, uang seratus ribu tahun 2005 setara berapa hari ini?
> Pikirin dulu, sebelum videonya lanjut.
> Jawabannya: dua ratus lima puluh ribu.
> Gaji yang dulu terasa besar, sekarang cuma cukup untuk belanja seminggu.

**Tokoh bernama itu opsional.** Kamu boleh bercerita langsung ke penonton ("kamu") tanpa tokoh. Kalau memakai
tokoh (Bu Rina, Pak Harjo, Raka), kewajiban yang sama dengan narasi langsung: rasa penasaran dulu, pengenalan
belakangan.

## 5. Hook: baris pertama

Baris pertama wajib memuat tiga hal sekaligus:
1. **Angka atau nama** yang konkret.
2. **Janji hasil** — apa yang penonton dapat kalau bertahan.
3. **Tekanan/pertanyaan ke penonton** — "kamu yang mana?", "coba tebak", "kamu pernah?"

Tidak boleh ada pengenalan tokoh sebelum rasa penasaran muncul. "Pak Harjo punya peternakan sapi" bukan hook —
"Empat bersaudara dapat modal yang sama, hasilnya beda jauh" baru hook.

Hook ini juga harus terlihat di layar (lihat `AKTIF.md` bagian hook visual): angka atau objek besar sudah ada
di frame 0 sebelum suara mulai.

## 6. Penutup: pilih salah satu, catat di `script.json`

Field `"closing"` berisi `"loop"` atau `"tanya"`.

- **(a) `loop`** — kalimat terakhir menyambung ke kalimat pertama, video terasa berulang tanpa jeda.
  Contoh: video dibuka "Tiga dari empat orang salah menebak isi kotak ini." → ditutup "Dan salah satu dari
  tiga orang itu… kamu." → pemutar mengulang dan kalimat pertama menyambung.
  Frame terakhir harus sama dengan frame pertama: shot penutup memanggil ulang scene hook, `main.js`
  melewatkan fade-to-black, dan zoom shot penutup disetel supaya skala kamera di akhir = skala punch di
  frame 0 (lihat `example-aktif/src/shots.js` S09 dan `src/main.js`).
- **(b) `tanya`** — pertanyaan yang memancing pendapat dan bisa dijawab satu kata.
  Contoh: "Kamu tim tabungan atau tim emas?" — bukan "tulis di komentar ya teman-teman".

Ajakan berkomentar panjang ("tulis di komentar", "like dan subscribe") tidak dipakai kecuali user meminta.

## 7. Akurasi dan riset

- Untuk topik faktual, pastikan klaim utama benar sebelum menulis. Gunakan sumber yang dapat dipercaya jika alat pencarian tersedia.
- Jangan mengarang angka, kutipan ilmuwan, hasil penelitian, peristiwa nyata, atau detail seolah-olah sudah terbukti.
- Bedakan fakta dari dramatisasi. Jika tokoh atau adegannya rekaan, sebutkan di luar naskah bahwa tokohnya ilustratif, bila hal itu penting untuk mencegah kesan bahwa cerita benar-benar terjadi.
- Jangan menyederhanakan fakta sampai menjadi keliru. Gunakan ungkapan seperti "dapat membantu", "pada beberapa kondisi", atau "penelitian menunjukkan" bila hasilnya tidak berlaku mutlak.
- Hindari klaim sensasional seperti "selalu", "pasti", "ajaib", atau "ilmuwan sudah menemukan cara…" kecuali benar-benar didukung bukti.
- Jangan menjadikan fakta yang belum pasti sebagai twist utama.
- Bila sumber digunakan, letakkan sitasi di luar bagian yang akan dibacakan atau beri catatan fakta terpisah. Jangan biarkan penanda sitasi menjadi bagian dari voice-over.

## 8. Orisinalitas

- Jika pengguna memberikan contoh atau transkrip, pertahankan hanya tema umum, tujuan, atau gagasan intinya.
- Buat hook, tokoh, urutan kejadian, detail, dialog, dan penutup yang baru.
- Jangan sekadar mengganti nama, angka, atau beberapa kata dari naskah sumber.
- Hindari mempertahankan susunan kalimat khas dari contoh yang diberikan.
- Jika pengguna meminta "topik berbeda", pilih topik yang benar-benar berbeda, bukan variasi kecil dari topik sebelumnya.
- Jangan menyalin skrip, angka, atau shot kreator lain. Format boleh ditiru.

## 9. Memilih topik bila user memberi kebebasan

- Pilih satu topik yang mudah dipahami dan punya fakta menarik atau perubahan mengejutkan.
- Utamakan topik yang bisa diceritakan lewat satu adegan atau satu pertanyaan.
- Hindari topik yang terlalu mirip dengan video sebelumnya.
- Langsung buat naskah; jangan membebani user dengan daftar pilihan kecuali mereka memintanya.

## 10. Pemeriksaan sebelum mengirim

- Apakah kalimat pertama memuat angka/nama + janji hasil + tekanan ke penonton?
- Apakah **jumlah kata** sesuai target durasi (35–50 detik = 90–110 kata)?
- Apakah **3 detik pertama** sudah memuat sesuatu yang konkret — angka, nama, atau benda di layar?
- Apakah struktur cerita berbeda dari 2 video terakhir, dan tercatat di `script.json` (`"structure"`)?
- Apakah penutup (`"loop"` atau `"tanya"`) dipilih dan tercatat?
- Apakah pengungkapan utamanya mudah dimengerti?
- Apakah klaim faktualnya akurat dan tidak berlebihan?
- Apakah naskah terdengar alami saat dibacakan keras-keras?
- Apakah akhir cerita terasa tuntas?
- Apakah naskah cukup berbeda dari contoh yang diberikan?
