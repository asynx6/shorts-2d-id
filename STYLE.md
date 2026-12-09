# Inside Out: shorts flat 2D "Kalau… gimana?", 9:16

Ingin tahu, sedikit bikin kaget, memuaskan. Pahlawan flat sederhana, potongan x-ray ke dalam tubuh, organ dan
properti sebagai bentuk vektor bersih, caption tebal 1-3 kata yang kata sedang-diucapkannya menyala kuning, dan
cut tiap 1-3 detik dengan kamera yang selalu bergerak. Latar berganti: luar ruangan (jalan, ruko, trotoar) bila
cerita memungkinkan, bukan kamar terus.
Contoh default untuk dipelajari dan disalin: `example-aktif/` = **KENAPA HARGA BERAKHIRAN SEMBILAN** (36 s, 13 shot,
struktur `tanya`, penutup `loop`). Video panjang: `example-panjang/` = **EMPAT SAUDARA** (1:59).
`example/` = contoh minimal upstream (KALAU KAMU MENELAN PERMEN KARET, 30 s, tanpa narasi).
Style sheet: `style-sheet.png`.

**Mode `cerita`** (naratif orang pertama): `example-cerita/` = **ORDER MASUK JAM DUA MALAM** (98 s, 28 shot,
struktur `cerita`, penutup `tanya`, music `sad`). Palet malam dan ritme yang lebih tenang — aturannya di §1b.

## 1. Tampilan (aturan dari sheet: jangan dilanggar)
- **Hanya bentuk flat.** Tanpa gradien, tekstur, atau pencahayaan realistis. Kedalaman datang dari tone flat yang
  lebih gelap/terang dari warna yang sama (bayangan baju, highlight organ), bukan dari blur atau glow.
- **Palet:** kulit `#E8B89A` · organ pink `#E57A8A` · bahaya merah `#D62839` · x-ray cyan `#4FD1E8` · highlight
  kuning `#FFD43B` · latar `#F4F1EA`, plus tinta `#1A1A1E` dan turunan shade di `lib.js` `C`.
- **X-ray cyan hanya untuk tampilan di dalam tubuh** (tengkorak, latar film x-ray, cahaya usus). **Merah menandai
  bahaya atau masalah** (X, peringatan, cincin penyumbatan, jarum stopwatch). **Kuning adalah kata yang sedang
  diucapkan** (dikelola `captions.js`), ledakan dampak, dan asam.
- **Satu mode visual per shot.** X-ray berarti seluruh tubuh adalah x-ray (lengan, leher, kaki), hanya kepala yang
  tetap normal.
- Karakter minimal dan ramah: kepala bulat, mata titik dengan highlight, kaos dan celana sederhana, alis dan mulut
  ekspresif. Mereka bereaksi tepat di ketukan (menelan, kaget, menyeringai, mengacungkan jari) dan boleh menatap
  kamera di akhir twist. **Wajah harus berubah selama shot berjalan** (`K.emo` di §5), bukan satu ekspresi diam
  sampai cut. Mata berkedip otomatis lewat `K.stand`.
- **Latar luar ruangan default bila cerita memungkinkan**: `K.jalan()` (deret ruko + trotoar + jalan) atau
  `K.trotoar()` + `K.ruko(...)`. Ruangan hanya untuk adegan yang memang di dalam (meja, HP, x-ray). Video yang
  seluruhnya di dalam ruangan gagal — penonton bosan.
- Mood: ingin tahu, sedikit bikin kaget, memuaskan. Sains akurat, tanpa gore, tanpa cedera di layar.

## 1b. Mode `cerita`: malam, lampu, dan kesunyian

- **Palet tambahan:** `night #0B1220` · `nightDeep #070C15` · `nightMid #101B2B` · `nightSoft #16202F` ·
  `lamp #FFC96B` · `lampDeep #D99A3E` · `warm #F6D9A8` · `concrete #2A3444` · `moon #E8E2CF`.
- **Cahaya = bentuk datar transparan**, bukan gradient. Kerucut lampu, glow jendela, tumpahan pintu: satu
  bentuk `globalAlpha` 0.08–0.18. Tidak ada blur, tidak ada radial gradient.
- **Malam tidak boleh hitam total.** Dinding `#101B2B`, jalan `#141C28`, jendela mati `#0A1220`. Kalau frame
  terlihat seperti lubang hitam, naikkan satu tone. Kontras datang dari lampu kuning, bukan dari menggelapkan
  semuanya.
- **Karakter tetap warna aslinya.** Malam datang dari latar dan rim bulan, bukan dari menggelapkan karakter.
  Wajah harus tetap terbaca di frame 1080.
- **Caption 92 px** (`"captionSize": 92`) supaya wajah close-up tidak tertutup. Zona caption tetap
  y 1250–1550.
- **Kamera lebih tenang:** punch 5%, drift 3,5%, flash cut 0,14. `main.js` membaca `script.mode` dan
  menurunkan ketiganya otomatis.
- **Teks tulisan tangan** (`K.buku`, kertas catatan): minimal 40 px efektif pada kanvas 1080. Kalau tidak
  kebaca di layar HP, perbesar bukunya — jangan mengecilkan teks.
- **Lighting pass:** karakter utama boleh diberi `light: { side, rim, shadow }` di `K.stand`/`K.man`.
  Yang digambar: bayangan lantai (`K.shadow`) + specular pendek di mahkota rambut (`K.rim`). **Jangan**
  menggambar busur penuh atau elips di belakang kepala — itu terbaca sebagai halo/band, bukan cahaya.
- **Grade per shot:** `grade: ['#0B1220', 0.08]` untuk dingin, `['#FFC96B', 0.06]` untuk hangat. Satu wash
  datar, bukan gradient. Dipakai untuk memisahkan babak (masa kini dingin, kilas balik hangat).
- **Fade-in babak:** `fadeIn: 0.4, flash: 0` untuk pergantian lokasi/waktu. Jangan pakai fade di setiap cut.
- **Foreground frame:** `K.fgFrame(side, a)` — tepi gelap 90 px di kiri/kanan + bar 44 px atas. Menambah
  kedalaman tanpa parallax.
- **Tipografi tulisan tangan:** `Patrick Hand` (OFL, `fonts/PatrickHand-Regular.ttf`) untuk buku, catatan,
  dan kolom catatan HP. Inter tetap untuk caption, label, dan UI. Jangan memakai Inter italic untuk tulisan
  tangan — terbaca sebagai font, bukan tulisan orang.
- **Ambience:** `cue(t, 'rain'|'room'|'street'|'hum'|'buzz', { dur })`. Level sudah diatur di `mix.py`
  (−24..−30 dB). Satu ambience per shot, jangan menumpuk.
- **Napas & sway:** `K.man`/`K.stand` bernapas otomatis (2 px) dan kepala bergoyang halus. Foto memakai
  `still: true` supaya tidak ikut bergerak.
- **Body language:** `slump` 0..1 (condong depan), `lean` −1..1 (miring), `tilt` (kepala), `legs`
  `'stand'|'sit'|'walk'`. Duduk: `K.sit(x, seatY, s, o)` — pinggul di `seatY`, kaki di `seatY + 440*s`.
  Tangan: `ARM.hold` (memegang mangkuk/buku di perut), `ARM.holdUp` (memegang HP di dada). Jangan pakai
  `slump` dan `lean` dengan tanda berlawanan — keduanya saling meniadakan.

## 2. Format
- **1080x1920, 30 fps, default 35–50 s** (90–110 kata; sampai 2 menit / 340 kata bila cerita butuh — `NASKAH.md` §3). Jeda awal 0,45 s, outro 1,0 s (ada di `script.json`).
- **Bentuk cerita:** pertanyaan hook (pahlawan + bendanya) → x-ray: ke mana bendanya pergi → close-up apa yang
  terjadi → fakta kunci → mitos dibantah (X merah) → apa yang sebenarnya terjadi → waktu berlalu → **twist:
  "tapi kalau kamu…"** (bahaya, merah) → kalimat pamungkas pahlawan ke kamera (menyambung ke hook).
  Lima kerangka alternatif ada di `NASKAH.md` bagian 4 — pilih satu, jangan pakai yang sama dua video berturut-turut.
- **Satu baris = satu shot = satu cut**, dan satu kalimat biasanya membentang 2-3 baris (`"It slides down your throat and lands
  right in your stomach,"` / `"where strong acid gets to work on it."`). Suara mengucapkan tiap kalimat dalam satu
  tarikan, jadi terdengar natural, dan cut ditemukan di jeda di dalamnya. Shot 1,5-3,5 s; pecah baris yang lebih
  panjang. Setiap cut dapat punch-in + kilatan putih singkat + whoosh (otomatis di `main.js`; tambahkan cue
  whoosh sendiri).
- **Narasi:** percakapan, seperti menjelaskan ke teman: kalimat mengalir dengan kata penghubung, bukan daftar
  pecahan caption. `id-ID-ArdiNeural` dengan speed 1,05–1,15 dan pitch −6..+6 Hz (`voice_id.py` yang mengacak dan
  mencatatnya di `script.json`). Tenang, ingin tahu, apa adanya. Angka dieja seperti diucapkan.
  Aturan lengkap: `NASKAH.md`.

## 3. Caption
Baris `script.json`: `{ "text": "Stuck for seven years? Total myth.", "caps": "STUCK 7 YEARS? | TOTAL MYTH" }`
- `|` memisahkan baris menjadi potongan caption, 1-3 kata per potongan.
- **Kuning realtime per kata:** kata yang SEDANG diucapkan berwarna kuning, kata lain putih. Warnanya bergerak
  mengikuti `T.words` (waktu kata asli dari edge-tts), jadi tidak perlu ditandai di `caps` lagi. `*` masih
  diterima tapi tidak lagi menentukan warna.
- Potongan muncul saat kata pertamanya diucapkan (dicocokkan per ejaan, kalau tidak per jumlah kata), muncul dengan
  pop (overshoot 0,2 s), dan bertahan sampai potongan berikutnya. Inter Black **104 px**, putih, outline tinta
  `size*0.2` + drop, di tengah y 1400, lebar maks 860 (`CAP` di captions.js). Kalau lebih lebar, dipecah dua baris
  dan diskalakan otomatis — jangan tambah ukuran.
- Caps boleh berbeda dari kata yang diucapkan ("7" untuk "tujuh") tapi harus mulai dengan kata yang sama dengan
  potongan yang diucapkan.
- Tanpa `caps`, baris dipecah otomatis 2-3 kata: cukup untuk draf, tulis caps untuk final.

## 4. Peta engine (folder `example*/` mana pun)
| file | memberi kamu |
|---|---|
| `script.json` | judul, suara, speed, lead, outro, gap, musik (`bed`·`none`·`audio/x.mp3`), structure, closing, sources, baris `{text, caps, gap}` |
| `src/shots.js` | **file per video**: daftar shot + cue suara |
| `src/core/kit.js` | kebun komponen (di bawah) |
| `src/core/lib.js` | `W H FPS`, palet `C`, `clamp lerp seg eo eio eob rnd`, `rr circle ell line fillAll bigText` |
| `src/core/timing.js` | `L(i)` awal baris, `Le(i)` akhir baris, `Wd(word, line)` awal kata (cocokkan prefix, melempar kalau tidak ada), `T.dur` |
| `src/core/captions.js` | pemecahan + penggambaran caption (`CAP` = posisi/ukuran) |
| `src/main.js` | boot, kamera (punch-in + push pelan), kilatan cut, fade, `window.OP` untuk capture |
| `tools/capture.mjs` | `check` · `cues` · `sheet` · `frames` · `video [start end] [--draft]` · `preview` |
| `tools/mix.py` | suara + musik bed (ducked) + efek prosedural → `data/mix.wav` |
| `data/` | `lines.json`, `words.json` (timing), `narration.wav`, `cues.json`, `mix.wav` |

## 5. Kebun komponen (`kit.js`, `import * as K`)
**Pahlawan** `K.man({ x, y, s, arm, armL, finger, eyes, mouth, chew, brow, smirk, frown, look, xray, pulse, holding, inside })`
- origin = pusat dada; pada `s: 1` tingginya ±1100 px (atas kepala ≈ -480, kaki ≈ +620). Close-up: `s: 1.6-2.0`, y 1150-1300.
- `arm`: `K.ARM.down | mouth | point | wave | hip`, campur dengan `K.armPose(a, b, t)`. `finger`: sudut (rad) menunjukkan
  jari telunjuk terangkat (goyangkan dengan `Math.sin(lt * 11) * 0.35`).
- `eyes`: `'n' | 'wide' | 'closed'` · `mouth`: `'smile' | 'smirk' | 'chew' | 'o' | 'flat' | 'grin'` · `brow` 0..1 terangkat.
- `xray: true` mengubah seluruh tubuh menjadi x-ray (tengkorak, lambung), kepala tetap normal. `pulse` 0..1 membesarkan lambung.
- `holding: (x, y) => K.gum(x, y, 0.55)` menggambar properti DI TANGAN (mengikuti lengan). `inside: [x, y, rot]` = permen
  di dalam tubuh dalam koordinat lokal; `K.foodAt(u)` berjalan mulut → tenggorokan → lambung (u 0..1).
**Karakter per peran** `K.CHAR` = preset siap pakai untuk `look:` — satu tubuh, banyak orang.
- `default` (pria) · `wanita` · `ibu` · `nenek` (perempuan: bahu sempit, rambut panjang/sanggung, lipstik)
- `bos` (rompi) · `tukangParkir` (topi) · `pedagang` (ibu-ibu, celemek) · `petani` (topi, kulit gelap) ·
  `satpam` (badge kuning) · `kurir` (tas selempang + paket)
- Setiap peran **wajib punya preset sendiri** — jangan pakai `look: 'default'` untuk tukang parkir dan
  satpam sekaligus. Preset baru = tambahkan ke `K.CHAR`, jangan bikin `man()` kedua.
- Field preset: `body 'm'|'f'`, `hairStyle 'short'|'long'|'bun'|'bald'`, `top/topShade`, `bottom/bottomShade`,
  `skin/skinShade`, `hair/hairHi`, `lip`, `browW`, `acc 'hat'|'vest'|'apron'|'badge'|'bag'`.
  Preset di-merge dengan `CHAR.default` (`{ ...CHAR.default, ...CHAR[look] }`), tapi **setiap preset tetap wajib
  punya `bottom`/`bottomShade` sendiri** — tanpa itu kaki tergambar dengan warna sisa. `look: { ...override }`
  untuk variasi kecil tanpa preset baru. Topi (`acc: 'hat'`) ditempatkan di `-422` supaya brim di atas alis dan
  tidak menutup mata.
- `K.stand(x, fy, s, o)` = `K.man` dengan **kaki di garis `fy`** (shot memakai 1780–1840) + **kedip otomatis**
  tiap ~3 detik. Butuh waktu film: bungkus `draw` shot dengan `K.setNow(t)` sebelum menggambar (lihat §6).
- `K.emo(lt, base, ...steps)` = wajah/pose yang **berubah selama shot**. `steps` = `[detik, { override }]`, semua
  langkah yang sudah lewat di-merge berurutan:
  ```js
  K.stand(850, 1840, 0.92, { look: 'pedagang',
    ...K.emo(lt, { mouth: 'smile', brow: 0.15, armL: K.ARM.hip }, [w('alasan', -0.15), { mouth: 'smirk', brow: 0.55 }]) });
  ```
  Aturan: minimal **satu perubahan ekspresi per shot berkarakter**, jatuh di kata kejadian (pakai `w('kata')`).
  Karakter yang wajahnya sama dari cut ke cut = shot gagal (sama seperti shot tanpa kejadian).

**HP & chat WhatsApp** `K.phone(x, y, s, o)` (600×1220) · `K.waChat(x, y, s, o)`
- `o = { title, sub, msgs: [{ from:'me'|'in', text, time, seen, at, day }], input, typing, at: 0..1,
  send: 0..1, keyboard, unread, notif, scroll, t }`
- `msgs[].at` 0..1 = pesan itu meluncur masuk; `typing` + `t` = titik-titik mengetik; `send` = tombol
  kirim hijau membesar (pakai fungsi `eob`); `keyboard` = papan ketik qwerty + tombol "kirim";
  `notif` = banner notifikasi meluncur turun.
- **Aturan detail:** benda yang dikenali penonton (HP, chat, tombol kirim, kolom pesan) digambar
  **lengkap** — status bar, gelembung + ekor + jam + centang, kolom ketik, tombol kirim. Blok abu-abu
  bertuliskan "HP" atau "CHAT" = gagal, bukan animasi detail.

**Organ & properti** `K.gum(x, y, s, rot, sx, sy)` · `K.stomach(x, y, s, pulse)` + `K.stomachTop(x, y, s)` · `K.heart(x, y, s, beat)`
· `K.stopwatch(x, y, s, angle)` · `K.calendar(x, y, s, '7', 'YEARS', rot)` · `K.makeGut()` → `{ draw(), at(u) }` usus
berkelok · `K.gutTube(y, t)` close-up usus lurus.
**Grafis** `K.pill(text, x, y, size, bg, fg, scale)` · `K.tag(text, x, y, targetX, targetY, size, scale)` · `K.redX(x, y, s, alpha)`
· `K.arrow(x, y, len, angle, alpha)` · `K.warning(x, y, s)` · `K.chomper(x, y, r, open, flip)` (enzim) · `K.burst(x, y, s, a)`
· `K.speedLines(x, y, a)` · `K.shockLines(x, y, r, a)` · `bigText(text, x, y, size, fill, rot, scale)` (mis. "GULP!").
**Lighting & framing** `K.shadow(x, fy, s, a)` bayangan lantai · `K.rim(x, headY, s, side, a)` specular
rambut · `K.fgFrame(side, a)` tepi gelap foreground.
**Pose** `K.sit(x, seatY, s, o)` duduk · `o.slump` / `o.lean` / `o.tilt` · `K.ARM.hold` / `K.ARM.holdUp`.

**Naratif (mode `cerita`)**
`K.night(t, o)` langit malam + bulan + silhouette atap · `K.jalanMalam(t, o)` jalan + ruko gelap + lampu ·
`K.kamarMalam(o)` kamar + jendela bulan + kasur · `K.rumahMalam({ lit, door, sign })` rumah + jendela dapur ·
`K.pintu({ open })` pintu dekat + cahaya tumpah · `K.kamarKosong(t)` kursi/kardus/bohlam ·
`K.warungMalam(t)` gerobak bubur + uap + lampu · `K.orderPhone(x, y, s, o)` HP + kartu pesanan
(`name`, `item`, `detail`, `note`, `noteAt`, `noteHi`, `cursor`, `state`) · `K.bubur(x, y, s, o)` mangkuk +
seledri + sambal + uap · `K.buku(x, y, s, o)` buku terbuka (`lines`, `repeat`, `repeatText`, `hi`) ·
`K.motor(x, y, s, o)` motor + rider + lampu · `K.foto(x, y, s, o)` foto berbingkai + pita · `K.hujan(t, a)`.
Karakter: `CHAR.ojol` (jaket hijau + tas), `CHAR.ibu`, `CHAR.nenek`.

**Latar** `K.room()` (A, dalam ruangan) · `K.jalan()` (luar ruangan: deret ruko + trotoar + jalan, sudah lengkap) ·
`K.trotoar()` (trotoar + jalan saja, untuk menyusun latar sendiri) · `K.ruko(x, w, h, col, shade, name, signBg, signFg)`
(satu bangunan toko: papan nama + kanopi bergaris + jendela; dasar y 1240) · `K.xray(t)` (B, film x-ray + garis scan) ·
`K.insideStomach(t, acid)` (C, makro).
**Pilih latar luar bila cerita memungkinkan** — jalan, toko, pasar, trotoar. Ruangan hanya untuk adegan yang memang
di dalam (meja kerja, HP, x-ray). Maksimal 2 shot berturut-turut di latar yang sama persis.
Topik baru = komponen baru: tambahkan ke kit.js dengan tampilan yang sama (fill flat, satu shade lebih gelap, satu
highlight terang, outline tinta hanya pada grafis), dokumentasikan di sini, dan cek ukuran penuh.

## 6. Sebuah shot
```js
const st = cut(5), slam = Wd('myth', 5) - st - 0.05;          // cut tepat sebelum baris 5; X mendarat di "myth"
add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.06, note: 'kalender jatuh, X merah di "myth"',
  draw(lt, d, t) {                                              // fungsi murni waktu: tanpa state antar frame
    ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);   // isi melewati tepi (kamera zoom)
    K.calendar(540, lerp(-400, 780, eob(seg(lt, 0, 0.45))), 1, '7', 'YEARS');
    if (lt > slam) K.redX(540, 780, lerp(1.9, 1, eo(seg(lt, slam, slam + 0.2))), 1);
  } });
cue(st, 'whoosh'); cue(st + 0.4, 'thud'); cue(st + slam + 0.1, 'slam');
```
`cam` = titik yang didorong kamera; `zoom` = seberapa kuat push sepanjang shot (0,06 default, 0,3 = kuat).
Jaga pahlawan dan objek kunci di antara y 250 dan 1250 supaya caption (y 1250-1550) tidak menutupinya.

**Bungkus `add` supaya kedip jalan** (`K.stand` membaca waktu film, bukan `lt` shot):
```js
const add = (o) => (S.push({ ...o, draw: (lt, d, t) => { K.setNow(t); o.draw(lt, d, t); } }), o);
```

**Cue suara** `cue(t, type, { gain, dur })`: `whoosh` (setiap cut) · `slide` (dur, sesuatu bergerak) · `pop` (label
muncul) · `plop` (mendarat di cairan) · `gulp` · `boing` (pantulan, ketukan komedi) · `bubbles` (dur) · `sizzle`
(dur, asam) · `sparkle` (dur, larut / sihir) · `thud` (sesuatu mendarat) · `slam` (X besar / dampak) · `tock`
(waktu berlalu, lembut) · `zip` (keluar cepat) · `alarm` (dur, pulse bahaya rendah). Semua lembut dan bulat
sesuai desain.

## 7. Jebakan QA yang sudah pernah kena (cek ini dulu)
- Tubuh x-ray dengan lengan baju atau lengan kulit normal → `xray: true` menangani seluruh tubuh; jangan x-ray sebagian.
- Properti melayang di tempat tujuan sebelum tangan sampai → pakai `holding`, yang mengikuti tangan.
- Objek bergerak menabrak label atau penghitung (permen melesat melewati "DAY 3") → beri benda bergerak jalurnya sendiri.
- Caption mendarat satu kata lebih awal → taruh batas potongan `caps` di kata yang benar-benar diucapkan; cek output
  `capture.mjs check`.
- Benda tersembunyi di bawah caption → jaga aksi kunci di atas y 1250.
- Wajah karakter sama dari awal sampai akhir shot → pakai `K.emo` dengan langkah di `w('kata')` kejadian.
- Semua shot di dalam ruangan → ganti sebagian ke `K.jalan()`/`K.ruko`, cerita tidak harus di kamar.
- Caption berubah warna di kata yang salah → `T.words` harus sejajar dengan kata `caps`; cek `capture.mjs check`.
- Teks buku/tulisan terlalu kecil → perbesar `K.buku` (s 1,3+), jangan mengecilkan teks.
- Reveal tulisan terpotong di tengah kata → reveal **per baris** (dua clip terpisah), bukan satu clip untuk
  dua baris. Ini pernah kejadian: baris kedua terbaca "Ibu tur".
- Shot malam jadi lubang hitam → naikkan tone latar, tambah lampu/rim bulan; jangan menggelapkan karakter.
- Jempol/tangan mengambang jauh dari tombol → ujung jari harus menyentuh tepi tombol, tambah lengan dari
  bawah layar supaya terbaca sebagai tangan.
- Foto/buku kecil di tengah frame kosong → skala 1,3+, isi ruang dengan meja, lampu, atau jendela.
- Rim light jadi halo/band di kepala → jangan gambar busur penuh atau elips di belakang kepala. Pakai
  `K.rim` (specular pendek di rambut) + bayangan lantai; biarkan grade yang memisahkan karakter dari latar.
- Tangan mengambang di samping buku → hapus, atau gambar lengan dari bawah layar. Tangan tanpa lengan
  lebih buruk daripada tidak ada tangan.
- Tulisan tangan masih terlihat seperti font → cek `@font-face` Patrick Hand dan `document.fonts.load`;
  jangan pakai Inter italic sebagai pengganti.
- Ambience menumpuk sampai suara penuh → satu ambience per shot, level −24..−30 dB.
- Lengan terlihat putus di siku/bahu → gambar sendi siku (r 23) + bahu (r 18/22); sleeve 56 px, 0,58.
- Sleeve terlihat puff → perkecil shoulder circle dan lebar sleeve; jangan 70+.
- Karakter condong tapi terlihat tegak → `slump` dan `lean` berlawanan tanda saling meniadakan.
- Karakter duduk tapi kakinya menggantung → `K.sit` menaruh pinggul di `seatY`; kaki di `seatY + 440*s`.
- Air mata melayang di pipi/hidung → jangan koordinat manual. `const c = K.stand(...); K.tears(c, lt, 1)`
  menghitung posisi kelopak dari rotasi tubuh + tilt kepala.
- Caption pecah > 4 kata → pecah chunk `caps` dengan `|`; jangan biarkan satu chunk membungkus 2 baris.
