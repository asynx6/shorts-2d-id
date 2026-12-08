// KENAPA HARGA BERAKHIRAN SEMBILAN: contoh default 36 detik, satu ide (efek angka kiri), struktur
// "tanya", penutup "loop". Satu baris = satu shot; baris panjang dipecah jadi dua shot supaya layar
// bergerak tiap detik.
// Hook visual: empat papan harga + angka 9 besar sudah ada di layar sejak frame 0, sebelum suara mulai.
// Loop: S01 dan shot terakhir sama-sama memanggil hookScene(0), dan zoom S10 = punch frame 0, jadi
// frame terakhir = frame 0 (dibuktikan dengan diff piksel di review/loop).
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText, fillAll, rr, circle, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

// ── palette tambahan (toko) ─────────────────────────────────────────────────
const P = { paper: '#FBF7EC', page: '#E4DCCB', green: '#2E9E5B', greenD: '#1F7343', wood: '#A9773F', dim: '#9A948A' };

// ── props ───────────────────────────────────────────────────────────────────
/** papan harga: kartu putih + angka besar + sub, hot = angka memakai kuning */
function priceTag(x, y, s, main, sub, hot = true, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-150, -120, 300, 240, 20); ctx.fillStyle = P.paper; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  circle(0, -86, 18, P.page); circle(0, -86, 9, C.ink);
  ctx.fillStyle = hot ? C.yellow : C.ink; ctx.font = '900 92px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(main, 0, 10);
  ctx.fillStyle = C.ink; ctx.font = '900 34px Inter'; ctx.letterSpacing = '3px'; ctx.fillText(sub, 0, 74); ctx.letterSpacing = '0px';
  ctx.restore();
}
/** koin, label di atasnya */
function coin(x, y, s, label) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 80, C.yellow); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, 80, 0, 7); ctx.stroke();
  circle(0, 0, 62, '#F2B01E');
  ctx.fillStyle = C.ink; ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, 4);
  ctx.restore();
}
/** rak toko + lantai */
function bgStore() {
  fillAll(C.bg);
  ctx.fillStyle = P.page; ctx.fillRect(-300, 1400, W + 600, 600);
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = P.wood; ctx.fillRect(-300, 300 + i * 300, W + 600, 26);
    for (let j = 0; j < 9; j++) { rr(-80 + j * 145, 200 + i * 300, 96, 96, 12); ctx.fillStyle = [C.pinkLight, C.cyan, C.yellow, P.green][(i + j) % 4]; ctx.fill(); }
  }
}
function bgDesk() { fillAll('#2A2F3A'); ctx.fillStyle = '#232833'; ctx.fillRect(-300, 1150, W + 600, 1000); }
/** satu baris angka; digit pertama kuning, sisanya abu. y = garis tengah */
function digitRow(text, y, on) {
  ctx.save(); ctx.font = '900 150px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  let x = 540 - 360;
  [...text].forEach((ch, i) => {
    ctx.save(); ctx.translate(x + 30, y); ctx.scale(on && i === 0 ? 1 + 0.14 * on : 1, 1);
    ctx.fillStyle = i === 0 ? C.yellow : P.dim;
    ctx.strokeStyle = C.ink; ctx.lineWidth = 16; ctx.strokeText(ch, -30, 0); ctx.fillText(ch, -30, 0);
    ctx.restore();
    x += ctx.measureText(ch).width + 6;
  });
  ctx.restore();
}

// Hook scene: dipakai S01 dan S10. p = denyut 0..1; p = 0 persis gambar frame 0 (dipakai untuk loop).
const HOOK = ['99', '129', '159', '199'];
function hookScene(p = 0) {
  bgStore();
  bigText('9', 540, 380, 300 + 40 * p, C.yellow);
  HOOK.forEach((v, i) => {
    const s = 0.6 * (1 + 0.05 * p);
    ctx.save(); ctx.translate(540 + (i - 1.5) * 195, 880); ctx.scale(s, s);
    priceTag(0, 0, 1, v, 'RIBU', true, 0);
    ctx.restore();
  });
}

export function buildShots() {
  const S = [], CUES = [];
  // K.setNow(t) sebelum draw: K.stand() butuh waktu film untuk kedip
  const add = (o) => (S.push({ ...o, draw: (lt, d, t) => { K.setNow(t); o.draw(lt, d, t); } }), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  // absolute time of a spoken word; falls back to the closest word in that line so a rewritten
  // script never blocks a render (Wd throws when a word is missing).
  const at = (word, line, off = 0) => {
    try { return Wd(word, line) + off; } catch (e) {
      const ws = T.words.filter((x) => x.line === line);
      if (!ws.length) return L(line) + off;
      const n = String(word).toLowerCase();
      let best = ws[0], bd = 1e9;
      for (const x of ws) { const d = Math.abs(x.w.length - n.length); if (x.w[0] === n[0] && d < bd) { bd = d; best = x; } }
      return best.s + off;
    }
  };

  // ══ S01 · HOOK: pertanyaan + 4 papan harga berakhiran 9, ada di frame 0 ══
  { const st = cut(0), w = (s, o = 0) => at(s, 0) - st + o;
    add({ id: 'S01', at: st, cam: [540, 780], zoom: 0.07, note: 'hook: 4 harga berakhiran 9 + 9 besar dari frame 0',
      draw(lt) {
        const beat = lt > w('harga', -0.1) ? 0.9 * Math.sin(clamp((lt - w('harga', -0.1)) * 2.4) * Math.PI) : 0;
        hookScene(Math.max(0, beat));
        // "coba tebak": tanda tanya + kursor, muncul setelah kata "tebak"
        const t2 = w('tebak', -0.25);
        if (lt > t2) {
          const c = eob(seg(lt, t2, t2 + 0.3));
          ctx.save(); ctx.globalAlpha = clamp(c * 1.4); bigText('?', 880, 400, 200 * c, C.white); ctx.restore();
          ctx.save(); ctx.translate(lerp(960, 730, eio(seg(lt, t2, t2 + 0.5))), lerp(1250, 650, eio(seg(lt, t2, t2 + 0.5))));
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 62); ctx.lineTo(16, 48); ctx.lineTo(34, 84); ctx.lineTo(52, 74); ctx.lineTo(34, 40); ctx.lineTo(56, 34); ctx.closePath();
          ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
        }
      } });
    cue(st, 'whoosh'); cue(st + w('harga', 0), 'slam', { gain: 0.5 }); cue(st + w('sembilan', 0), 'sparkle', { dur: 0.6 });
    cue(st + w('tebak', 0), 'pop'); }

  // ══ S02 · 99 vs 100, selisih cuma seribu ═══════════════════════════════
  { const st = cut(1), w = (s, o = 0) => at(s, 1) - st + o;
    add({ id: 'S02', at: st, cam: [540, 800], zoom: 0.09, note: '99 vs 100 + koin 1.000 di tengah',
      draw(lt) {
        bgDesk();
        priceTag(300, 720, 0.9, '99', 'RIBU', true);
        priceTag(780, 720, 0.9, '100', 'RIBU', false);
        const c = eob(seg(lt, w('cuma', -0.15), w('cuma', 0.25)));
        if (c > 0) { ctx.save(); ctx.translate(540, 1020); ctx.scale(c, c); coin(0, 0, 0.72, '1.000'); ctx.restore(); }
        const k = eob(seg(lt, w('mahal', -0.15), w('mahal', 0.2)));
        if (k > 0) K.pill('CUMA SERIBU LEBIH MAHAL', 540, 340, 40, C.ink, C.yellow, k);
      } });
    cue(st, 'whoosh'); cue(st + w('sembilan', 0), 'pop'); cue(st + w('cuma', 0), 'plop', { gain: 0.7 }); }

  // ══ S03 · bedanya tipis, otak membaca lain ═════════════════════════════
  { const st = cut(2), w = (s, o = 0) => at(s, 2) - st + o;
    add({ id: 'S03', at: st, cam: [540, 820], zoom: 0.09, note: 'otak mengecilkan 99, bukan 100',
      draw(lt) {
        bgDesk();
        const a = eob(seg(lt, w('lain', -0.2), w('lain', 0.2)));
        ctx.save(); ctx.font = '900 190px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 18; ctx.strokeStyle = C.ink;
        ctx.strokeText('100', 720, 760); ctx.fillStyle = P.dim; ctx.fillText('100', 720, 760);
        const sc = 1 - 0.25 * a;
        ctx.save(); ctx.translate(360, 760); ctx.scale(sc, sc);
        ctx.strokeText('99', 0, 0); ctx.fillStyle = C.yellow; ctx.fillText('99', 0, 0); ctx.restore();
        ctx.restore();
        K.arrow(540, 990, 200, Math.PI / 2, eob(seg(lt, w('lain', -0.3), w('lain', 0.1))));
        const k = eob(seg(lt, w('begitu', -0.15), w('begitu', 0.2)));
        if (k > 0) K.pill('OTAK BACA LAIN', 540, 1120, 44, C.ink, C.white, k);
      } });
    cue(st, 'whoosh'); cue(st + w('lain', 0), 'boing', { gain: 0.6 }); cue(st + w('begitu', 0), 'tock'); }

  // ══ S04 · efek angka kiri: digit pertama menyala, sisanya redup ════════
  { const st = cut(3), w = (s, o = 0) => at(s, 3) - st + o;
    add({ id: 'S04a', at: st, cam: [540, 800], zoom: 0.08, note: 'digit pertama 9 menyala',
      draw(lt) {
        bgDesk();
        ctx.save(); ctx.font = '900 150px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        const parts = ['9', '9', '.', '0', '0', '0'];
        let x = 540 - 330;
        parts.forEach((ch, i) => {
          const on = i === 0;
          const sc = on ? 1 + 0.14 * eob(seg(lt, w('pertama', -0.15), w('pertama', 0.25))) : 1;
          ctx.save(); ctx.translate(x + 30, 860); ctx.scale(sc, sc);
          ctx.fillStyle = on ? C.yellow : P.dim;
          ctx.strokeStyle = C.ink; ctx.lineWidth = 16; ctx.strokeText(ch, -30, 0); ctx.fillText(ch, -30, 0);
          ctx.restore();
          x += ctx.measureText(ch).width + 8;
        });
        ctx.restore();
        K.arrow(300, 640, 180, -Math.PI / 2, eob(seg(lt, w('pertama', -0.3), w('pertama', 0.05))));
      } });
    cue(st, 'whoosh'); cue(st + w('efek', 0), 'slam'); cue(st + w('pertama', 0), 'pop'); }

  { const st = cut(3), mid = at('sisanya', 3) - st - 0.05, w = (s, o = 0) => at(s, 3) - (st + mid) + o;
    add({ id: 'S04b', at: st + mid, cam: [540, 820], zoom: 0.08, note: 'sisanya makin redup + dicoret',
      draw(lt) {
        bgDesk();
        const a = eio(seg(lt, 0.05, 0.6));
        ctx.save(); ctx.font = '900 150px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        const parts = ['9', '9', '.', '0', '0', '0'];
        let x = 540 - 330;
        parts.forEach((ch, i) => {
          const on = i === 0;
          ctx.save(); ctx.translate(x + 30, 860);
          ctx.globalAlpha = on ? 1 : lerp(0.55, 0.2, a);
          ctx.fillStyle = on ? C.yellow : P.dim;
          ctx.strokeStyle = C.ink; ctx.lineWidth = 16; ctx.strokeText(ch, -30, 0); ctx.fillText(ch, -30, 0);
          ctx.restore();
          x += ctx.measureText(ch).width + 8;
        });
        ctx.restore();
        // garis hanya di bagian "000"
        const p = eo(seg(lt, w('kurang', -0.15), w('kurang', 0.25)));
        if (p > 0) line([[540 + 5, 860], [540 + 5 + 330 * p, 860]], C.red, 16);
      } });
    cue(st + mid, 'whoosh'); cue(st + mid + w('kurang', 0), 'slam', { gain: 0.5 }); }

  // ══ S05 · mekanisme: otak membandingkan digit paling kiri ══════════════
  { const st = cut(4), w = (s, o = 0) => at(s, 4) - st + o;
    add({ id: 'S05a', at: st, cam: [540, 820], zoom: 0.08, note: 'dua angka, digit kiri 9 lawan 1',
      draw(lt) {
        bgDesk();
        const on = eob(seg(lt, w('kiri', -0.25), w('kiri', 0.2)));
        digitRow('99.000', 640, on);
        digitRow('100.000', 900, on);
        const k = eob(seg(lt, w('membandingkan', -0.2), w('membandingkan', 0.2)));
        if (k > 0) K.pill('DIGIT PALING KIRI', 540, 320, 46, C.ink, C.yellow, k);
      } });
    cue(st, 'whoosh'); cue(st + w('membandingkan', 0), 'slam'); cue(st + w('kiri', 0), 'pop'); }

  { const st = cut(4), mid = at('sembilan', 4) - st - 0.05, w = (s, o = 0) => at(s, 4) - (st + mid) + o;
    add({ id: 'S05b', at: st + mid, cam: [540, 820], zoom: 0.08, note: 'selisih asli kecil vs terasa melompat',
      draw(lt) {
        bgDesk();
        const a = eob(seg(lt, 0.0, 0.3));
        const g = eio(seg(lt, w('terasa', -0.15), w('terasa', 0.35)));
        ctx.save(); ctx.globalAlpha = clamp(a);
        // bar kiri: selisih asli 1.000
        rr(230, 1000 - 70 * a, 200, 70 * a, 10); ctx.fillStyle = P.dim; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
        // bar kanan: yang terasa di otak
        rr(650, 1000 - 560 * g, 200, 560 * g, 10); ctx.fillStyle = C.red; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
        line([[110, 1000], [970, 1000]], C.white, 8);
        ctx.restore();
        ctx.save(); ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.fillStyle = C.white;
        ctx.fillText('ASLI', 330, 1120); ctx.fillText('TERASA', 750, 1120); ctx.restore();
        const k = eob(seg(lt, w('lompatan', -0.2), w('lompatan', 0.2)));
        if (k > 0) K.pill('TERASA LOMPATAN HARGA', 540, 300, 44, C.ink, C.yellow, k);
        // angka batang cuma perumpamaan: tinggi "terasa" bukan hasil ukur
        ctx.save(); ctx.globalAlpha = 0.7 * clamp(k); ctx.font = '700 34px Inter'; ctx.textAlign = 'center';
        ctx.fillStyle = P.dim; ctx.fillText('ilustrasi, bukan skala', 750, 1180); ctx.restore();
      } });
    cue(st + mid, 'whoosh'); cue(st + mid + w('terasa', 0), 'slide', { dur: 0.5, gain: 0.6 });
    cue(st + mid + w('lompatan', 0), 'slam', { gain: 0.7 }); }

  // ══ S06 · contoh lain yang benar-benar efek angka kiri: 199 vs 200 ═════
  { const st = cut(5), w = (s, o = 0) => at(s, 5) - st + o;
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.09, note: '199 vs 200: kiri 1 lawan 2',
      draw(lt) {
        bgStore();
        const c = eob(seg(lt, w('seratus', -0.2), w('seratus', 0.15)));
        if (c > 0) { ctx.save(); ctx.translate(300, 720); ctx.scale(0.85 * c, 0.85 * c); priceTag(0, 0, 1, '199', 'RIBU', true); ctx.restore(); }
        const d = eob(seg(lt, w('dua', -0.2), w('dua', 0.15)));
        if (d > 0) { ctx.save(); ctx.translate(780, 720); ctx.scale(0.85 * d, 0.85 * d); priceTag(0, 0, 1, '200', 'RIBU', false); ctx.restore(); }
        const k = eob(seg(lt, w('murah', -0.15), w('murah', 0.2)));
        if (k > 0) K.pill('LEBIH MURAH DARI SEHARUSNYA', 540, 340, 40, C.ink, C.yellow, k);
      } });
    cue(st, 'whoosh'); cue(st + w('seratus', 0), 'pop'); cue(st + w('dua', 0), 'slam', { gain: 0.5 });
    cue(st + w('murah', 0), 'boing', { gain: 0.5 }); }

  // ══ S07 · padahal bedanya cuma seribu ══════════════════════════════════
  { const st = cut(6), w = (s, o = 0) => at(s, 6) - st + o;
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.08, note: 'koin 1.000 jatuh di antara 199 dan 200',
      draw(lt) {
        bgStore();
        priceTag(300, 720, 0.85, '199', 'RIBU', true);
        priceTag(780, 720, 0.85, '200', 'RIBU', false);
        const p = eio(seg(lt, w('hanya', -0.1), w('seribu', 0.05)));
        if (p > 0) { ctx.save(); ctx.translate(540, lerp(440, 1030, p)); ctx.scale(0.7, 0.7); coin(0, 0, 1, '1.000'); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + w('seribu', 0), 'plop', { gain: 0.8 }); }

  // ══ S08 · salah satu alasan toko memilih angka itu ═════════════════════
  { const st = cut(7), w = (s, o = 0) => at(s, 7) - st + o;
    add({ id: 'S08a', at: st, cam: [540, 820], zoom: 0.08, note: 'rak + label ALASAN, harga belum muncul',
      draw(lt) {
        bgStore();
        K.pill('SALAH SATU ALASAN', 540, 320, 44, C.ink, C.yellow, eob(seg(lt, w('Salah', -0.1), w('Salah', 0.25))));
        // pemilik toko bereaksi: senyum, lalu menyeringai tepat di kata "alasan"
        K.stand(850, 1840, 0.92, { look: 'pedagang',
          ...K.emo(lt, { mouth: 'smile', brow: 0.15, armL: K.ARM.hip }, [w('alasan', -0.15), { mouth: 'smirk', brow: 0.55 }]) });
      } });
    cue(st, 'whoosh'); cue(st + w('alasan', 0), 'pop'); }

  { const st = cut(7), mid = at('harga', 7) - st - 0.05, w = (s, o = 0) => at(s, 7) - (st + mid) + o;
    add({ id: 'S08b', at: st + mid, cam: [540, 820], zoom: 0.08, note: 'papan berakhiran sembilan terlihat lebih murah',
      draw(lt) {
        bgStore();
        const nine = ['99', '109', '119'];
        const inn = eob(seg(lt, w('berakhiran', -0.25), w('berakhiran', 0.15)));
        if (inn > 0) nine.forEach((v, i) => {
          ctx.save(); ctx.translate(300 + i * 240, 760); ctx.scale(0.52 * inn, 0.52 * inn);
          priceTag(0, 0, 1, v, 'RIBU', true, 0); ctx.restore();
        });
        const k = eob(seg(lt, w('terasa', -0.15), w('terasa', 0.2)));
        if (k > 0) K.pill('TERASA LEBIH MURAH', 540, 320, 44, C.ink, C.yellow, k);
      } });
    cue(st + mid, 'whoosh'); cue(st + mid + w('berakhiran', 0), 'pop');
    cue(st + mid + w('terasa', 0), 'sparkle', { dur: 0.5 }); }

  // ══ S09 · hampir setiap rak: rak penuh harga berakhiran 9 ══════════════
  { const st = cut(8), w = (s, o = 0) => at(s, 8) - st + o;
    add({ id: 'S09', at: st, cam: [540, 820], zoom: 0.08, note: 'rak toko dipenuhi papan harga berakhiran 9',
      draw(lt) {
        bgStore();
        const all = ['99', '129', '159', '199', '249', '299'];
        // reveal mengisi seluruh baris ("tahu" → "rak"), bukan menunggu kata "rak"
        const base = w('tahu', -0.15);
        all.forEach((v, i) => {
          const c = eob(seg(lt, base + i * 0.16, base + 0.3 + i * 0.16));
          if (c <= 0) return;
          const x = 170 + (i % 3) * 370, y = 540 + Math.floor(i / 3) * 420;
          ctx.save(); ctx.translate(x, y); ctx.scale(0.5 * c, 0.5 * c);
          priceTag(0, 0, 1, v, 'RIBU', true, 0); ctx.restore();
        });
        const k = eob(seg(lt, w('setiap', -0.15), w('setiap', 0.2)));
        if (k > 0) K.pill('SETIAP RAK', 540, 300, 48, C.ink, C.yellow, k);
      } });
    cue(st, 'whoosh'); cue(st + w('akan', 0), 'slam', { gain: 0.5 }); cue(st + w('setiap', 0), 'pop'); }

  // ══ S10 · penutup loop: gambar yang sama persis dengan frame 0 ════════
  { const st = cut(9), w = (s, o = 0) => at(s, 9) - st + o;
    // zoom 0.13 = punch frame 0 (1.13 x drift 1.0): skala kamera di frame terakhir sama persis dengan frame 0
    add({ id: 'S10', at: st, cam: [540, 780], zoom: 0.13, note: 'frame terakhir = frame pertama (hookScene(0))',
      draw(lt) {
        // denyut kecil hanya di awal baris; setelah kata "tertipu" gambar diam = frame 0
        const end = w('tertipu', 0.2);
        const p = lt < end ? 0.5 * Math.sin(clamp((lt - w('otakmu', -0.2)) * 1.5) * Math.PI) : 0;
        hookScene(Math.max(0, p));
        // sapuan cahaya yang selesai jauh sebelum frame terakhir
        const sw = seg(lt, w('tertipu', -0.2), w('tertipu', 0.4));
        if (sw > 0 && sw < 1) {
          ctx.save(); ctx.globalAlpha = 0.3 * Math.sin(sw * Math.PI); ctx.fillStyle = C.yellow;
          ctx.fillRect(-300 + (W + 600) * sw - 160, 0, 320, H); ctx.restore();
        }
      } });
    cue(st, 'whoosh'); cue(st + w('otakmu', 0), 'slam', { gain: 0.5 }); cue(st + w('tertipu', 0), 'sparkle', { dur: 0.6 }); }

  return { shots: S, cues: CUES };
}
