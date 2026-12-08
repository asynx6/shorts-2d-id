// EMPAT SAUDARA: modal sama, cara pakai beda. Inside Out 2D, Bahasa Indonesia.
// Satu baris = satu shot; baris panjang dipecah jadi beberapa shot supaya layar bergerak tiap detik.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, fillAll, rr, circle, ell, line } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

// ── palette tambahan ────────────────────────────────────────────────────────
const M = { cash: '#2E9E5B', cashD: '#1F7343', cashL: '#4CC077', gold: '#F2B01E', goldD: '#C98C10', paper: '#FBF7EC', sky: '#BFE3F2', field: '#7CBF5A', fieldD: '#5E9C40', dirt: '#C8A46E', barn: '#B4503C', barnD: '#8E3A2A', wood: '#A9773F', woodD: '#825A2E', red: '#D62839', ink: C.ink, milk: '#F7F4EE' };

// ── props ───────────────────────────────────────────────────────────────────
/** uang kertas Rp, s = 1 → 260x130 */
function money(x, y, s = 1, rot = 0, tone = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-130, -64, 260, 128, 12); ctx.fillStyle = tone ? M.cashL : M.cash; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = M.cashD; ctx.stroke();
  circle(0, 0, 40, tone ? M.cash : M.cashL);
  ctx.fillStyle = M.paper; ctx.font = '900 44px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('Rp', 0, 4);
  ctx.restore();
}
/** tumpukan uang: n lembar */
function stack(x, y, n, s = 1) {
  for (let i = 0; i < n; i++) money(x + (rnd(i) - 0.5) * 10, y - i * 22 * s, s * 0.9, (rnd(i + 5) - 0.5) * 0.12, i % 2);
}
/** sapi perah tampak samping. s = 1 → ~520 px panjang */
function cow(x, y, s = 1, flip = false, mood = 'ok') {
  ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1); ctx.scale(s, s);
  // kaki
  for (const lx of [-150, -90, 90, 150]) {
    rr(lx - 17, 60, 34, 120, 16); ctx.fillStyle = M.woodD; ctx.fill();
    rr(lx - 20, 165, 42, 26, 12); ctx.fillStyle = M.ink; ctx.fill();
  }
  // badan
  rr(-210, -80, 400, 170, 80); ctx.fillStyle = M.milk; ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = M.ink; ctx.stroke();
  // bercak
  ell(-90, -20, 52, 40, M.barnD, -0.2); ell(30, 10, 40, 32, M.barnD, 0.2); ell(120, -30, 30, 26, M.barnD, 0);
  // ambing
  ell(-20, 88, 46, 32, C.pink); ell(-34, 96, 12, 18, C.pinkDark); ell(-2, 96, 12, 18, C.pinkDark);
  // kepala
  ctx.save(); ctx.translate(205, -40);
  rr(-30, -60, 120, 130, 40); ctx.fillStyle = M.milk; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = M.ink; ctx.stroke();
  ell(58, 20, 46, 40, '#EFD9CF');  // moncong
  circle(30, -22, 9, M.ink);       // mata
  // kuping + tanduk
  ell(-16, -56, 26, 16, M.barnD, -0.5); ell(-16, -56, 24, 14, '#E8B89A', -0.5);
  rr(-4, -84, 12, 26, 6); ctx.fillStyle = M.gold; ctx.fill();
  rr(26, -92, 12, 26, 6); ctx.fillStyle = M.gold; ctx.fill();
  if (mood === 'sick') { line([[16, -40], [44, -28]], M.red, 9); line([[16, -28], [44, -40]], M.red, 9); }
  ctx.restore();
  // ekor
  ctx.beginPath(); ctx.moveTo(-208, -40); ctx.quadraticCurveTo(-250, 20, -232, 70); ctx.strokeStyle = M.ink; ctx.lineWidth = 10; ctx.stroke();
  ell(-232, 78, 16, 22, M.ink);
  ctx.restore();
}
/** kandang: atap merah + papan */
function barn(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-230, -40, 460, 300, 12); ctx.fillStyle = M.wood; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = M.ink; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-270, -40); ctx.lineTo(0, -240); ctx.lineTo(270, -40); ctx.closePath(); ctx.fillStyle = M.barn; ctx.fill(); ctx.strokeStyle = M.ink; ctx.lineWidth = 8; ctx.stroke();
  rr(-90, 90, 180, 170, 10); ctx.fillStyle = M.barnD; ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-230, 40 + i * 70); ctx.lineTo(230, 40 + i * 70); ctx.strokeStyle = M.woodD; ctx.lineWidth = 7; ctx.stroke(); }
  ctx.restore();
}
/** dokumen kontrak */
function doc(x, y, s = 1, rot = 0, stamp = null, stampA = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-120, -160, 240, 320, 8); ctx.fillStyle = M.paper; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = M.ink; ctx.stroke();
  for (let i = 0; i < 7; i++) { rr(-92, -120 + i * 36, i === 6 ? 90 : 184, 10, 5); ctx.fillStyle = '#C9C2B5'; ctx.fill(); }
  if (stamp && stampA > 0) { ctx.save(); ctx.globalAlpha = stampA; ctx.translate(0, 40); ctx.rotate(-0.22);
    rr(-86, -44, 172, 88, 8); ctx.strokeStyle = M.red; ctx.lineWidth = 8; ctx.stroke();
    ctx.fillStyle = M.red; ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(stamp, 0, 4); ctx.restore(); }
  ctx.restore();
}
/** gedung bank / koperasi */
function building(x, y, s, label, col = '#5B6B8C') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-250, -30, 500, 190, 10); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = M.ink; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-290, -30); ctx.lineTo(0, -220); ctx.lineTo(290, -30); ctx.closePath(); ctx.fillStyle = M.goldD; ctx.fill(); ctx.strokeStyle = M.ink; ctx.stroke();
  for (let i = 0; i < 4; i++) { rr(-190 + i * 105, 10, 44, 140, 8); ctx.fillStyle = M.paper; ctx.fill(); }
  if (label) { ctx.fillStyle = M.paper; ctx.font = '900 44px Inter'; ctx.textAlign = 'center'; ctx.fillText(label, 0, -70); }
  ctx.restore();
}
/** botol susu */
function bottle(x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-30, -60, 60, 120, 16); ctx.fillStyle = M.milk; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = M.ink; ctx.stroke();
  rr(-20, -96, 40, 40, 10); ctx.fillStyle = '#DDE6EE'; ctx.fill(); ctx.strokeStyle = M.ink; ctx.stroke();
  rr(-22, -30, 44, 30, 6); ctx.fillStyle = M.cash; ctx.fill();
  ctx.restore();
}
/** angka besar di tengah, gaya hitung */
function counter(v, x, y, size, col = M.ink) {
  const txt = Math.round(v).toLocaleString('id-ID');
  ctx.save(); ctx.font = `900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = size * 0.18; ctx.strokeStyle = M.ink; ctx.strokeText(txt, x, y);
  ctx.fillStyle = col; ctx.fillText(txt, x, y); ctx.restore();
}
/** kaca pembesar */
function lens(x, y, s, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a;
  circle(0, 0, 190, 'rgba(79,209,232,0.22)');
  ctx.lineWidth = 26; ctx.strokeStyle = M.ink; ctx.beginPath(); ctx.arc(0, 0, 190, 0, 7); ctx.stroke();
  ctx.lineWidth = 14; ctx.strokeStyle = M.goldD; ctx.beginPath(); ctx.arc(0, 0, 190, 0, 7); ctx.stroke();
  ctx.save(); ctx.rotate(0.8); rr(150, -22, 200, 44, 22); ctx.fillStyle = M.ink; ctx.fill(); ctx.restore();
  ctx.restore();
}
/** latar sawah/lapangan */
function bgField(t) {
  fillAll(M.sky);
  ell(820, 300, 120, 60, '#FFFFFF'); ell(880, 280, 90, 52, '#FFFFFF');
  ctx.fillStyle = M.fieldD; ctx.fillRect(-300, 900, W + 600, 1100);
  ctx.fillStyle = M.field; ctx.fillRect(-300, 940, W + 600, 1100);
  for (let i = 0; i < 26; i++) { const x = rnd(i) * (W + 200) - 100; line([[x, 960 + rnd(i + 3) * 260], [x + 10, 1010 + rnd(i + 3) * 260]], M.fieldD, 8); }
  ctx.fillStyle = M.dirt; ctx.fillRect(-300, 1240, W + 600, 200);
}
/** latar meja kerja (kertas, kopi) */
function bgDesk() {
  fillAll('#2A2F3A');
  ctx.fillStyle = M.woodD; ctx.fillRect(-300, 1000, W + 600, 1000);
  for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(-300, 1030 + i * 110); ctx.lineTo(W + 300, 1010 + i * 110); ctx.strokeStyle = M.wood; ctx.lineWidth = 10; ctx.stroke(); }
}
/** latar malam gelap untuk wabah */
function bgNight(t) {
  fillAll('#1B2230');
  for (let i = 0; i < 40; i++) { const y = (rnd(i) * H + t * 40) % H; circle(rnd(i + 9) * W, y, 4 + rnd(i + 2) * 5, 'rgba(140,160,200,0.35)'); }
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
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

  // ══ S01–S02 · HOOK ══════════════════════════════════════════════════════
  { const st = cut(0), w = (s, o = 0) => at(s, 0) - st + o;
    add({ id: 'S01', at: st, cam: [540, 780], zoom: 0.08, note: '4 bersaudara, modal sama',
      draw(lt) {
        bgField(lt);
        const p = eio(seg(lt, w('empat', -0.1), w('empat', 0.5)));
        // all four brothers are on screen from frame 0 (hook visual: count is readable before the voice)
        for (let i = 0; i < 4; i++) {
          const px = 240 + i * 200;
          ctx.save(); ctx.translate(px, 1000);
          K.man({ x: 0, y: 0, s: 0.42, mouth: 'smile', brow: 0.2, armL: K.ARM.down, arm: K.ARM.down });
          K.pill(String(i + 1), 0, -230, 46, M.ink, C.yellow, 1);
          ctx.restore();
        }
        // uang yang sama persis — visible from frame 0 (hook visual), pulses on "modal"
        const mp = clamp((lt - w('modal', -0.1)) * 5);
        const m = lt > w('modal', -0.1) ? 1 + 0.14 * Math.sin(mp * Math.PI) : 1;
        for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(240 + i * 200, 1225); ctx.scale(m, m); money(0, 0, 0.52, 0, i % 2); ctx.restore(); }
        if (lt > w('sama')) { const k = eob(seg(lt, w('sama'), w('sama', 0.3)));
          bigText('=', 540, 620, 150 * k, C.yellow, 0, 1); K.shockLines(540, 620, 210, clamp((lt - w('sama')) * 4) * 0.6); }
        void p;
      } });
    cue(st, 'whoosh'); cue(st + w('empat', 0), 'pop'); cue(st + w('modal', 0), 'sparkle', { dur: 0.6 }); cue(st + w('sama', 0), 'boing', { gain: 0.5 }); }

  { const st = cut(1), w = (s, o = 0) => at(s, 1) - st + o, mid = w('sama') - 0.1;
    add({ id: 'S02a', at: st, cam: [540, 820], note: 'setahun kemudian: 4 grafik beda jauh',
      draw(lt) {
        bgDesk();
        // kalender 1 TAHUN berputar di atas
        const k = eio(seg(lt, 0.05, 0.6));
        ctx.save(); ctx.translate(540, 420); ctx.rotate(lerp(-0.5, 0, k)); ctx.scale(lerp(0.6, 1, k), lerp(0.6, 1, k));
        K.calendar(0, 0, 0.5, '1', 'TAHUN', 0);
        ctx.restore();
        const bars = [18, 41, 70, 173], cols = [M.cash, M.cash, M.gold, M.gold];
        for (let i = 0; i < 4; i++) {
          const hh = 40 + bars[i] * 3.2, x = 190 + i * 210, grow = eio(seg(lt, 0.5 + i * 0.16, 1.0 + i * 0.16));
          if (grow <= 0) continue;
          rr(x - 62, 1150 - hh * grow, 124, hh * grow, 12); ctx.fillStyle = cols[i]; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = M.ink; ctx.stroke();
          counter(bars[i], x, 1188, 44, C.white);
        }
      } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slide', { dur: 0.6 }); cue(st + 0.55, 'tock'); cue(st + 0.85, 'tock'); cue(st + 1.15, 'pop'); cue(st + 1.45, 'pop', { gain: 0.7 }); }

  { const st2 = cut(1), mid2 = at('kamu', 1) - st2 - 0.1;
    add({ id: 'S02b', at: st2 + mid2, cam: [540, 760], note: 'kamu yang mana? 4 tombol',
      draw(lt) {
        bgDesk();
        const ps = ['1', '2', '3', '4'], ys = [420, 640, 860, 1080];
        for (let i = 0; i < 4; i++) {
          const sc = eob(seg(lt, 0.05 + i * 0.12, 0.35 + i * 0.12));
          if (sc <= 0) continue;
          ctx.save(); ctx.translate(540, ys[i]); ctx.scale(sc, sc);
          K.pill('ANAK ' + ps[i], 0, 0, 62, i === 3 ? M.gold : M.ink, i === 3 ? M.ink : C.white, 1);
          ctx.restore();
        }
        const q = eob(seg(lt, 0.7, 1.0));
      } });
    cue(st2 + mid2, 'whoosh'); cue(st2 + mid2 + 0.2, 'pop'); cue(st2 + mid2 + 0.35, 'pop'); cue(st2 + mid2 + 0.5, 'pop'); cue(st2 + mid2 + 0.65, 'slam', { gain: 0.6 }); }

  // ══ S03 · Pak Harjo & peternakan ════════════════════════════════════════
  { const st = cut(2), w = (s, o = 0) => at(s, 2) - st + o;
    add({ id: 'S03', at: st, cam: [540, 800], zoom: 0.1, note: 'pak harjo, sapi, kandang boyolali',
      draw(lt) {
        bgField(lt);
        const b = eob(seg(lt, 0.05, 0.5)); if (b > 0) { ctx.save(); ctx.translate(300, 1110); ctx.scale(b, b); barn(0, 0, 0.72); ctx.restore(); }
        const c = eob(seg(lt, w('sapi', -0.2), w('sapi', 0.35))); if (c > 0) { ctx.save(); ctx.translate(790, 1120); ctx.scale(c, c); cow(0, 0, 0.62, true); ctx.restore(); }
        const h = eob(seg(lt, w('harjo', -0.3), w('harjo', 0.4))); if (h > 0) { ctx.save(); ctx.translate(540, 1020); ctx.scale(h, h);
          K.man({ x: 0, y: 0, s: 0.5, mouth: 'smile', brow: 0.25, armL: K.ARM.hip, arm: K.ARM.wave }); ctx.restore(); }
        // jempol + nama
        const n = eob(seg(lt, w('boyolali', -0.3), w('boyolali', 0.2)));
        if (n > 0) K.pill('BOYOLALI', 540, 380, 42, M.ink, C.yellow, n);
      } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.5 }); cue(st + w('sapi', 0), 'plop', { gain: 0.5 }); cue(st + w('boyolali', 0), 'pop'); }

  // ══ S04 · 50 juta tiap anak ═════════════════════════════════════════════
  { const st = cut(3), w = (s, o = 0) => at(s, 3) - st + o;
    add({ id: 'S04', at: st, cam: [540, 800], note: 'empat amplop 50 juta dibagikan',
      draw(lt) {
        bgField(lt);
        ctx.save(); ctx.translate(540, 900); ctx.scale(0.6, 0.6); K.man({ x: 0, y: 0, s: 0.7, mouth: 'smile', brow: 0.2, arm: K.ARM.point }); ctx.restore();
        for (let i = 0; i < 4; i++) {
          const t0 = w('tiap', 0) + i * 0.18, p = eio(seg(lt, t0, t0 + 0.4));
          if (p <= 0) continue;
          const x = lerp(300 + i * 40, 150 + i * 260, p), y = lerp(560, 420, p);
          money(x, y, 0.62, lerp(0, (i - 1.5) * 0.06, p));
          if (p > 0.95) counter(50, x, y + 130, 40, '#FFFFFF');
        }
        const j = eob(seg(lt, w('juta', -0.3), w('juta', 0.2)));
        if (j > 0) K.pill('Rp 50 JUTA', 540, 1240, 66, M.cashD, C.white, j);
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + w('tiap', 0) + i * 0.18 + 0.2, 'pop', { gain: 0.5 }); cue(st + w('juta', 0), 'sparkle', { dur: 0.5 }); }

  // ══ S05 · anak 1 beli satu sapi ═════════════════════════════════════════
  { const st = cut(4), w = (s, o = 0) => at(s, 4) - st + o;
    add({ id: 'S05', at: st, cam: [540, 820], zoom: 0.1, note: 'anak 1 beli sapi, uang tukar sapi',
      draw(lt) {
        bgField(lt);
        K.pill('ANAK 1', 160, 330, 44, M.ink, C.yellow, 1);
        // uang di kiri, sapi muncul saat "beli"
        money(230, 980, 0.85, -0.08);
        counter(50, 230, 1120, 46, '#FFFFFF');
        const c = eob(seg(lt, w('sapi', -0.1), w('sapi', 0.4)));
        if (c > 0) { ctx.save(); ctx.translate(760, 1010); ctx.scale(c, c); cow(0, 0, 0.78, true); ctx.restore(); }
        // uang terbang ke kanan lalu hilang
        const fly = seg(lt, w('beli', 0), w('beli', 0.4));
        if (fly > 0 && fly < 1) { ctx.save(); ctx.globalAlpha = 1 - fly; money(lerp(230, 900, fly), lerp(980, 760, fly), 0.8, fly * 2); ctx.restore(); }
        // sikat / rawat
        const br = eio(seg(lt, w('rawat', 0), w('rawat', 0.6)));
        if (br > 0) { ctx.save(); ctx.translate(760, 940); ctx.rotate(Math.sin(lt * 8) * 0.3 * br); rr(-8, -90, 16, 120, 8); ctx.fillStyle = M.wood; ctx.fill(); rr(-30, -110, 60, 34, 10); ctx.fillStyle = M.barnD; ctx.fill(); ctx.restore();
          K.pill('DIRAWAT SENDIRI', 760, 1240, 40, M.ink, C.white, eob(seg(lt, w('rawat', 0.3), w('rawat', 0.6)))); }
      } });
    cue(st, 'whoosh'); cue(st + w('beli', 0), 'pop'); cue(st + w('sapi', 0), 'thud'); cue(st + w('rawat', 0), 'slide', { dur: 0.6, gain: 0.5 }); }

  // ══ S06 · 50 ribu sehari · 18 juta setahun ══════════════════════════════
  { const st = cut(5), w = (s, o = 0) => at(s, 5) - st + o;
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.12, note: 'koin numpuk, hitungan naik',
      draw(lt) {
        bgField(lt);
        cow(250, 1120, 0.5, true);
        const n = Math.min(8, Math.floor(seg(lt, w('lima', -0.2), w('lima', 1.4)) * 9));
        for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(700, 1180 - i * 40); money(0, 0, 0.42, (rnd(i) - 0.5) * 0.2); ctx.restore(); }
        counter(lerp(0, 50, eio(seg(lt, w('lima', -0.1), w('lima', 0.7)))), 700, 700, 92, '#FFFFFF');
        K.pill('RIBU / HARI', 700, 800, 40, M.ink, C.white, eob(seg(lt, w('ribu', -0.2), w('ribu', 0.1))));
        const y = eob(seg(lt, w('setahun', -0.2), w('setahun', 0.3)));
        if (y > 0) { ctx.save(); ctx.translate(540, 380); ctx.scale(y, y); K.pill('SETAHUN: Rp 18 JUTA', 0, 0, 52, M.cashD, C.white, 1); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + w('lima', 0), 'tock'); cue(st + w('ribu', 0), 'pop'); cue(st + w('setahun', 0), 'pop', { gain: 0.7 }); }

  // ══ S07 · pelan, tapi miliknya ══════════════════════════════════════════
  { const st = cut(6), w = (s, o = 0) => at(s, 6) - st + o;
    add({ id: 'S07', at: st, cam: [540, 820], note: 'tumpukan kecil vs cap MILIK',
      draw(lt) {
        bgField(lt);
        const k = eio(seg(lt, 0, 0.4));
        stack(lerp(540, 300, k), 1150, 4, 0.7);
        if (lt > w('pelan')) bigText('PELAN', 300, 620, 100, C.white, -0.06, eob(seg(lt, w('pelan'), w('pelan', 0.25))));
        const c = eob(seg(lt, w('sapi', -0.1), w('sapi', 0.3))); if (c > 0) { ctx.save(); ctx.translate(760, 1090); ctx.scale(c, c); cow(0, 0, 0.62, true); ctx.restore(); }
        // cap MILIK
        const s0 = w('milik', -0.05), sp = seg(lt, s0, s0 + 0.35);
        if (sp > 0) { ctx.save(); ctx.translate(760, 620); ctx.rotate(-0.15); ctx.scale(lerp(1.7, 1, eo(sp)), lerp(1.7, 1, eo(sp))); ctx.globalAlpha = clamp(sp * 2.4);
          rr(-210, -62, 420, 124, 14); ctx.fillStyle = M.cashD; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.yellow; ctx.stroke();
          ctx.fillStyle = C.yellow; ctx.font = '900 64px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MILIK DIA', 0, 4); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + w('pelan', 0), 'tock'); cue(st + w('milik', 0), 'slam', { gain: 0.55 }); }

  // ══ S08 · anak 2 sewa ═══════════════════════════════════════════════════
  { const st = cut(7), w = (s, o = 0) => at(s, 7) - st + o;
    add({ id: 'S08', at: st, cam: [540, 820], note: 'anak 2 tidak beli, tanda sewa',
      draw(lt) {
        bgField(lt);
        K.pill('ANAK 2', 160, 330, 44, M.ink, C.yellow, 1);
        // sapi dengan label SEWA
        const c = eob(seg(lt, 0.1, 0.5)); if (c > 0) { ctx.save(); ctx.translate(700, 1060); ctx.scale(c, c); cow(0, 0, 0.7, true); ctx.restore(); }
        const tag = eob(seg(lt, w('sewa', -0.1), w('sewa', 0.25)));
        if (tag > 0) K.pill('SEWA', 700, 640, 78, M.gold, M.ink, tag);
        if (lt > w('tidak')) K.redX(300, 980, 0.42 * eob(seg(lt, w('tidak'), w('tidak', 0.2))), 1);
        bigText('BUKAN BELI', 300, 1170, 40, C.white, 0, eob(seg(lt, w('tidak', 0.1), w('tidak', 0.35))));
      } });
    cue(st, 'whoosh'); cue(st + w('tidak', 0), 'slam', { gain: 0.5 }); cue(st + w('sewa', 0), 'pop', { gain: 0.7 }); }

  // ══ S09 · 10 juta/sapi → 5 sapi ═════════════════════════════════════════
  { const st = cut(8), w = (s, o = 0) => at(s, 8) - st + o;
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.12, note: 'lima sapi muncul satu per satu',
      draw(lt) {
        bgField(lt);
        counter(lerp(0, 10, eio(seg(lt, 0.1, w('sapi', 0))), ), 540, 380, 84, '#FFFFFF');
        K.pill('JUTA / SAPI / TAHUN', 540, 470, 36, M.ink, C.white, eob(seg(lt, 0.3, 0.6)));
        const k = seg(lt, w('lima', -0.1), w('lima', 1.2));
        const n = Math.min(5, Math.floor(k * 6));
        for (let i = 0; i < n; i++) {
          const sc = eob(seg(lt, w('lima', -0.1) + i * 0.2, w('lima', 0.1) + i * 0.2));
          ctx.save(); ctx.translate(180 + i * 180, 1080); ctx.scale(sc * 0.5, sc * 0.5); cow(0, 0, 1, i % 2 === 0); ctx.restore();
        }
        if (n >= 5) { counter(5, 540, 1240, 60, C.yellow); }
      } });
    cue(st, 'whoosh'); cue(st + 0.15, 'tock'); for (let i = 0; i < 5; i++) cue(st + w('lima', 0) + i * 0.2, 'plop', { gain: 0.4 }); }

  { const st = cut(9), w = (s, o = 0) => at(s, 9) - st + o;
    add({ id: 'S10', at: st, cam: [540, 790], zoom: 0.1, note: 'untung 91 juta, sewa dipotong 50, sisa 41',
      draw(lt) {
        bgDesk();
        // tumpukan besar
        const up = eio(seg(lt, w('sembilan', -0.1), w('sembilan', 0.8)));
        stack(300, 1180, Math.round(8 * up), 0.62);
        counter(lerp(0, 91, up), 300, 620, 76, C.yellow);
        K.pill('UNTUNG SUSU', 300, 500, 38, M.ink, C.white, eob(seg(lt, 0.2, 0.5)));
        // potongan sewa
        const cu = eio(seg(lt, w('dipotong', -0.15), w('dipotong', 0.6)));
        if (cu > 0) {
          ctx.save(); ctx.translate(300, 1180 - 8 * 22 * 0.62 * 0.6); ctx.globalAlpha = 0.9;
          for (let i = 0; i < Math.round(5 * cu); i++) {
            const px = lerp(300, 830, clamp(cu * 2 - i * 0.15)), py = lerp(900, 700, clamp(cu * 2 - i * 0.15)) - i * 26;
            money(px, py, 0.5, cu * 1.5, i % 2);
          }
          ctx.restore();
          K.pill('SEWA', 830, 620, 52, M.red, C.white, eob(seg(lt, w('sewa', 0), w('sewa', 0.2))));
        }
        const sis = eob(seg(lt, w('sisa', -0.2), w('sisa', 0.25)));
        if (sis > 0) { ctx.save(); ctx.translate(830, 1180); ctx.scale(sis, sis); stack(0, 0, 3, 0.62); counter(41, 0, -220, 70, C.yellow); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + 0.2, 'tock'); cue(st + w('dipotong', 0), 'zip', { gain: 0.5 }); cue(st + w('sisa', 0), 'pop', { gain: 0.7 }); }

  // ══ S11 · namanya leasing ═══════════════════════════════════════════════
  { const st = cut(10), w = (s, o = 0) => at(s, 10) - st + o;
    add({ id: 'S11', at: st, cam: [540, 800], note: 'kata LEASING dicap, kunci aset',
      draw(lt) {
        bgDesk();
        const lp = eob(seg(lt, w('leasing', -0.2), w('leasing', 0.25)));
        if (lp > 0) { ctx.save(); ctx.translate(540, 640); ctx.rotate(lerp(-0.35, 0, eo(lp))); ctx.scale(lerp(1.8, 1, eo(lp)), lerp(1.8, 1, eo(lp)));
          K.pill('LEASING', 0, 0, 110, C.yellow, M.ink, 1); ctx.restore();
          K.shockLines(540, 640, 300, clamp((lt - w('leasing', 0)) * 3) * 0.7); }
        cow(540, 1130, 0.62, true);
        const k = eob(seg(lt, w('aset', -0.2), w('aset', 0.25)));
        if (k > 0) { ctx.save(); ctx.translate(880, 900); ctx.rotate(-0.4); ctx.scale(k, k);
          circle(0, -40, 46, M.gold); circle(0, -40, 20, M.ink); rr(-12, 0, 24, 90, 12); ctx.fillStyle = M.gold; ctx.fill();
          rr(-12, 56, 24, 16, 6); ctx.fillStyle = M.ink; ctx.fill(); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + w('leasing', 0), 'slam', { gain: 0.6 }); cue(st + w('aset', 0), 'sparkle', { dur: 0.5 }); }

  // ══ S12 · anak 3 sewa 5, ke koperasi ════════════════════════════════════
  { const st = cut(11), w = (s, o = 0) => at(s, 11) - st + o;
    add({ id: 'S12', at: st, cam: [540, 800], zoom: 0.12, note: 'anak 3, lima sapi, jalan ke koperasi',
      draw(lt) {
        bgField(lt);
        K.pill('ANAK 3', 160, 330, 44, M.ink, C.yellow, 1);
        const n = Math.min(5, Math.floor(seg(lt, w('lima', -0.1), w('lima', 0.9)) * 6));
        for (let i = 0; i < n; i++) { const sc = eob(seg(lt, w('lima', -0.1) + i * 0.16, w('lima', 0.1) + i * 0.16));
          ctx.save(); ctx.translate(190 + i * 150, 1180); ctx.scale(sc * 0.42, sc * 0.42); cow(0, 0, 1, i % 2 === 0); ctx.restore(); }
        // gedung koperasi turun dari atas
        const b = eio(seg(lt, w('koperasi', -0.3), w('koperasi', 0.3)));
        if (b > 0) { ctx.save(); ctx.translate(540, lerp(-400, 620, b)); ctx.scale(0.78, 0.78); building(0, 0, 1, 'KOPERASI'); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + w('lima', 0), 'plop', { gain: 0.4 }); cue(st + w('koperasi', 0) - 0.2, 'slide', { dur: 0.4 }); cue(st + w('koperasi', 0), 'thud'); }

  // ══ S13 · jual susu setahun di muka ═════════════════════════════════════
  { const st = cut(12), w = (s, o = 0) => at(s, 12) - st + o;
    add({ id: 'S13', at: st, cam: [540, 800], note: 'botol susu terbang ke koperasi sekarang',
      draw(lt) {
        bgField(lt);
        ctx.save(); ctx.translate(540, 900); ctx.scale(0.55, 0.55); building(0, 0, 1, 'KOPERASI'); ctx.restore();
        // kalender "12 BULAN" di kiri, di-stempel SEKARANG
        K.calendar(200, 480, 0.34, '12', 'BULAN', -0.05);
        const now = eob(seg(lt, w('sekarang', -0.25), w('sekarang', 0.2)));
        if (now > 0) K.pill('SEKARANG', 200, 760, 56, M.red, C.white, now);
        // botol terbang
        for (let i = 0; i < 6; i++) {
          const p = eio(seg(lt, 0.15 + i * 0.14, 0.6 + i * 0.14)); if (p <= 0 || p >= 1) continue;
          ctx.save(); ctx.globalAlpha = 1; bottle(lerp(250, 540, p), lerp(1000, 1120, p) - Math.sin(p * Math.PI) * 200, 0.62, p * 5); ctx.restore();
        }
        K.pill('SUSU SETAHUN', 540, 380, 44, M.ink, C.white, eob(seg(lt, w('susu', -0.3), w('susu', 0.1))));
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 6; i++) cue(st + 0.15 + i * 0.14, 'zip', { gain: 0.35 }); cue(st + w('sekarang', 0), 'pop', { gain: 0.7 }); }

  // ══ S14 · diskon 20% dibayar di muka ════════════════════════════════════
  { const st = cut(13), w = (s, o = 0) => at(s, 13) - st + o;
    add({ id: 'S14', at: st, cam: [540, 790], note: 'diskon 20 persen, uang duluan',
      draw(lt) {
        bgDesk();
        const d = eob(seg(lt, w('diskon', -0.15), w('diskon', 0.3)));
        if (d > 0) { ctx.save(); ctx.translate(540, 600); ctx.rotate(-0.05); ctx.scale(d, d);
          ctx.beginPath(); ctx.moveTo(-260, -160); ctx.lineTo(260, -160); ctx.lineTo(0, 160); ctx.closePath();
          ctx.fillStyle = M.red; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = M.ink; ctx.stroke();
          ctx.fillStyle = C.white; ctx.font = '900 150px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('20%', 0, -20); ctx.restore(); }
        const m = eio(seg(lt, w('dibayar', -0.3), w('dibayar', 0.5)));
        if (m > 0) { ctx.save(); ctx.translate(lerp(300, 700, m), 1120); ctx.scale(0.9, 0.9); money(0, 0, 1, -0.1, 0); money(30, -30, 1, 0.08, 1); ctx.restore(); }
        K.pill('DIBAYAR DI MUKA', 540, 1245, 48, M.cashD, C.white, eob(seg(lt, w('muka', -0.35), w('muka', 0.05))));
      } });
    cue(st, 'whoosh'); cue(st + w('diskon', 0), 'slam', { gain: 0.55 }); cue(st + w('dibayar', 0), 'slide', { dur: 0.4 }); cue(st + w('muka', 0), 'pop'); }

  // ══ S15 · sistem PO ═════════════════════════════════════════════════════
  { const st = cut(14), w = (s, o = 0) => at(s, 14) - st + o;
    add({ id: 'S15', at: st, cam: [540, 800], note: 'sistem pesanan: bayar dulu, harga murah',
      draw(lt) {
        bgDesk();
        const po = eob(seg(lt, w('pesanan', -0.2), w('pesanan', 0.25)));
        if (po > 0) { ctx.save(); ctx.translate(540, 480); ctx.rotate(lerp(-0.4, -0.08, eo(po))); ctx.scale(po, po);
          doc(0, 0, 0.9, 0, 'PO', 1); ctx.restore(); }
        // pembeli bayar dulu (panah kiri ke kanan)
        const a1 = seg(lt, w('bayar', -0.1), w('bayar', 0.35));
        if (a1 > 0) { ctx.save(); ctx.globalAlpha = a1; K.arrow(200, 980, 320 * a1, 0, 1); ctx.restore();
          money(140, 980, 0.6, -0.1); K.pill('BAYAR DULU', 180, 860, 38, M.ink, C.white, eob(seg(lt, w('dulu', -0.3), w('dulu', 0.05)))); }
        const a2 = seg(lt, w('murah', -0.35), w('murah', 0.1));
        if (a2 > 0) { ctx.save(); ctx.globalAlpha = a2; K.arrow(880, 1080, 300 * a2, Math.PI, 1); ctx.restore();
          bottle(900, 1000, 0.7);
          K.pill('HARGA LEBIH MURAH', 700, 1240, 40, M.cashD, C.white, eob(seg(lt, w('murah', -0.2), w('murah', 0.1)))); }
      } });
    cue(st, 'whoosh'); cue(st + w('pesanan', 0), 'thud'); cue(st + w('bayar', 0), 'pop'); cue(st + w('murah', 0), 'pop', { gain: 0.7 }); }

  { const st = cut(15), w = (s, o = 0) => at(s, 15) - st + o;
    add({ id: 'S16', at: st, cam: [540, 800], note: 'uang jadi sapi tambahan',
      draw(lt) {
        bgField(lt);
        const u = eio(seg(lt, 0.05, 0.5));
        money(lerp(300, 540, u), 700, 0.8, u * 1.2);
        const n = 1 + Math.floor(seg(lt, w('menambah', -0.1), w('menambah', 0.8)) * 3);
        for (let i = 0; i < n; i++) { const sc = eob(seg(lt, w('menambah', -0.1) + i * 0.2, w('menambah', 0.1) + i * 0.2));
          ctx.save(); ctx.translate(300 + i * 240, 1050); ctx.scale(sc * 0.56, sc * 0.56); cow(0, 0, 1, i % 2 === 1); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'pop'); cue(st + w('menambah', 0), 'plop', { gain: 0.4 }); cue(st + w('menambah', 0.4), 'plop', { gain: 0.4 }); }

  // ══ S17 · koperasi bertanya ═════════════════════════════════════════════
  { const st = cut(16), w = (s, o = 0) => at(s, 16) - st + o;
    add({ id: 'S17', at: st, cam: [540, 800], note: 'koperasi tanya: kalau sakit?',
      draw(lt) {
        bgDesk();
        ctx.save(); ctx.translate(250, 780); ctx.scale(0.5, 0.5); building(0, 0, 1, 'KOPERASI'); ctx.restore();
        // tanda tanya besar berdenyut
        const q = eob(seg(lt, w('sakit', -0.5), w('sakit', 0.1)));
        if (q > 0) { ctx.save(); ctx.translate(540, 620); ctx.scale(q * (1 + Math.sin(lt * 6) * 0.05), q * (1 + Math.sin(lt * 6) * 0.05));
          bigText('?', 0, 0, 300, M.gold, 0.08, 1); ctx.restore(); }
        if (lt > w('sakit', 0)) { ctx.save(); ctx.translate(820, 1080); ctx.scale(0.66, 0.66); cow(0, 0, 1, true, 'sick'); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + w('bertanya', 0), 'pop'); cue(st + w('sakit', 0), 'alarm', { dur: 1.2, gain: 0.5 }); }

  { const st = cut(17), w = (s, o = 0) => at(s, 17) - st + o;
    add({ id: 'S18', at: st, cam: [540, 800], note: 'kandang jadi jaminan, dapat 30 juta',
      draw(lt) {
        bgField(lt);
        const b = eob(seg(lt, w('kandang', -0.1), w('kandang', 0.3)));
        if (b > 0) { ctx.save(); ctx.translate(400, 1000); ctx.scale(b * 0.85, b * 0.85); barn(0, 0, 1); ctx.restore(); }
        const j = eob(seg(lt, w('jaminan', -0.2), w('jaminan', 0.2)));
        if (j > 0) { K.pill('JAMINAN', 400, 620, 56, M.gold, M.ink, j); K.shockLines(400, 620, 190, clamp((lt - w('jaminan')) * 3) * 0.6); }
        const u = eio(seg(lt, w('dia', -0.25), w('dia', 0.45)));
        if (u > 0) { money(lerp(760, 800, u), lerp(500, 780, u), 0.85, 0.1, 1); counter(30, 800, 930, 62, C.yellow); }
        K.pill('SEWA 7 SAPI LAGI', 540, 1245, 44, M.ink, C.white, eob(seg(lt, w('tenang', -0.3), w('tenang', 0.05))));
      } });
    cue(st, 'whoosh'); cue(st + w('kandang', 0), 'thud'); cue(st + w('jaminan', 0), 'slam', { gain: 0.6 }); cue(st + w('dia', 0), 'sparkle', { dur: 0.5 }); }

  // ══ S19 · untung 70 juta ════════════════════════════════════════════════
  { const st = cut(18), w = (s, o = 0) => at(s, 18) - st + o;
    add({ id: 'S19', at: st, cam: [540, 790], note: 'grafik naik ke 70 juta',
      draw(lt) {
        bgDesk();
        const bars = [[41, 0.35], [70, 0.75]], cols = [M.cash, M.gold];
        for (let i = 0; i < 2; i++) { const g = eio(seg(lt, 0.05 + i * 0.35, 0.5 + i * 0.35)); const hh = 60 + bars[i][0] * 6.4 * g;
          rr(300 + i * 320, 1240 - hh, 180, hh, 14); ctx.fillStyle = cols[i]; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = M.ink; ctx.stroke(); counter(bars[i][0], 390 + i * 320, 1300, 46, C.white); }
        // panah naik
        const a = eio(seg(lt, w('sapi', -0.2), w('sapi', 0.45)));
        if (a > 0) { ctx.save(); ctx.translate(600, 760); ctx.rotate(-0.5); ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(0, 120 * (1 - a)); ctx.lineTo(0, 120 * a - 60); ctx.strokeStyle = C.yellow; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-50, 20 * a - 40); ctx.lineTo(0, 100 * a - 90); ctx.lineTo(50, 20 * a - 40); ctx.strokeStyle = C.yellow; ctx.lineWidth = 26; ctx.stroke(); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + 0.2, 'tock'); cue(st + w('sapi', 0), 'sparkle', { dur: 0.6 }); }

  // ══ S20 · anak bungsu, patungan ═════════════════════════════════════════
  { const st = cut(19), w = (s, o = 0) => at(s, 19) - st + o;
    add({ id: 'S20', at: st, cam: [540, 800], note: 'tiga kakak menyerahkan uang ke bungsu',
      draw(lt) {
        bgDesk();
        K.pill('ANAK 4 · BUNGSU', 300, 330, 42, M.ink, C.yellow, 1);
        for (let i = 0; i < 3; i++) {
          const px = 190 + i * 160;
          ctx.save(); ctx.translate(px, 900); ctx.scale(0.34, 0.34);
          K.man({ x: 0, y: 0, s: 1, mouth: 'smile', brow: 0.1 });
          K.pill(String(i + 1), 0, -230, 60, M.ink, C.white, 1);
          ctx.restore();
        }
        // uang mengalir ke kanan
        for (let i = 0; i < 3; i++) { const p = eio(seg(lt, w('untungnya', -0.4) + i * 0.12, w('untungnya', 0.35) + i * 0.12));
          if (p <= 0) continue; money(lerp(240 + i * 150, 800, p), lerp(1060, 900, p), 0.5, p * 2, i % 2); }
        const b = eob(seg(lt, w('juta', -0.35), w('juta', 0.05)));
        if (b > 0) { ctx.save(); ctx.translate(820, 900); ctx.scale(b, b);
          K.man({ x: 0, y: 0, s: 0.46, mouth: 'grin', brow: 0.5, arm: K.ARM.point });
          K.pill('4', 0, -230, 50, M.gold, M.ink, 1); ctx.restore(); }
        K.pill('Rp 200 JUTA', 540, 1240, 60, M.cashD, C.white, eob(seg(lt, w('untungnya', -0.35), w('untungnya', 0.05))));
      } });
    cue(st, 'whoosh'); cue(st + w('untungnya', 0), 'pop'); cue(st + w('juta', 0), 'sparkle', { dur: 0.6 }); }

  // ══ S21 · 20 sapi → 49 sapi ═════════════════════════════════════════════
  { const st = cut(20), w = (s, o = 0) => at(s, 20) - st + o;
    add({ id: 'S21', at: st, cam: [540, 800], zoom: 0.1, note: '20 sapi, jual di muka, jadi 49',
      draw(lt) {
        bgField(lt);
        const g = (n, x0, y0, cols, rows, sc) => {
          for (let i = 0; i < n; i++) { const cx = x0 + (i % cols) * 120, cy = y0 + Math.floor(i / cols) * 90;
            ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); cow(0, 0, 1, i % 2 === 0); ctx.restore(); }
        };
        const k1 = seg(lt, w('dua', -0.2), w('dua', 0.8)), n1 = Math.round(20 * k1);
        g(n1, 90, 520, 7, 3, 0.24);
        counter(20, 540, 340, 66, C.yellow);
        const k2 = seg(lt, w('lain', -0.05), w('lain', 0.9)), n2 = Math.round(29 * k2);
        if (n2 > 0) { g(n2, 90, 900, 10, 3, 0.24); counter(49, 540, 1300, 66, C.yellow); K.pill('TAMBAH 29', 540, 1230, 38, M.ink, C.white, eob(seg(lt, w('lain', -0.1), w('lain', 0.15)))); }
      } });
    cue(st, 'whoosh'); cue(st + w('dua', 0), 'pop'); for (let i = 0; i < 6; i++) cue(st + w('dua', 0) + i * 0.12, 'plop', { gain: 0.3 });
    cue(st + w('lain', 0), 'pop', { gain: 0.7 }); for (let i = 0; i < 6; i++) cue(st + w('lain', 0) + i * 0.12, 'plop', { gain: 0.3 }); }

  // ══ S22 · kontrak ke bank ═══════════════════════════════════════════════
  { const st = cut(21), w = (s, o = 0) => at(s, 21) - st + o;
    add({ id: 'S22', at: st, cam: [540, 790], note: 'kontrak dibawa ke bank, pinjam 500 juta',
      draw(lt) {
        bgDesk();
        ctx.save(); ctx.translate(700, 980); ctx.scale(0.62, 0.62); building(0, 0, 1, 'BANK', '#3E4A66'); ctx.restore();
        // kontrak terbang
        const p = eio(seg(lt, w('sembilan', -0.5), w('sembilan', 0.15)));
        if (p > 0) doc(lerp(220, 620, p), lerp(900, 700, p) - Math.sin(p * Math.PI) * 160, 0.62, p * 0.8, 'KONTRAK', 1);
        const u = eob(seg(lt, w('dia', -0.2), w('dia', 0.3)));
        if (u > 0) { ctx.save(); ctx.translate(700, 1180); ctx.scale(u, u); money(0, 0, 1, -0.08, 1); money(26, -26, 1, 0.06, 0); ctx.restore();
          counter(500, 700, 1240, 58, C.yellow); }
        K.pill('JAMINAN PINJAMAN', 540, 400, 42, M.ink, C.white, eob(seg(lt, w('sembilan', -0.3), w('sembilan', 0.05))));
      } });
    cue(st, 'whoosh'); cue(st + w('sembilan', 0) - 0.4, 'slide', { dur: 0.5 }); cue(st + w('sembilan', 0), 'thud'); cue(st + w('dia', 0), 'sparkle', { dur: 0.6 }); cue(st + w('dia', 0.5), 'pop'); }

  // ══ S23 · 99 sapi ═══════════════════════════════════════════════════════
  { const st = cut(22), w = (s, o = 0) => at(s, 22) - st + o;
    add({ id: 'S23', at: st, cam: [540, 800], zoom: 0.14, note: 'hitung cepat sampai 99 sapi',
      draw(lt) {
        bgField(lt);
        const k = eio(seg(lt, 0.05, w('jaminan', 0.7)));
        const n = Math.round(99 * k);
        for (let i = 0; i < Math.min(n, 60); i++) { const cx = 70 + (i % 10) * 96, cy = 560 + Math.floor(i / 10) * 100;
          ctx.save(); ctx.translate(cx, cy); ctx.scale(0.19, 0.19); cow(0, 0, 1, i % 2 === 0); ctx.restore(); }
        counter(n, 540, 380, 110, C.yellow);
        K.pill('SAPI', 540, 300, 34, M.ink, C.white, 1);
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 8; i++) cue(st + 0.05 + i * 0.11, 'tock', { gain: 0.35 }); cue(st + w('jaminan', 0.6), 'slam', { gain: 0.5 }); }

  { const st = cut(23), w = (s, o = 0) => at(s, 23) - st + o;
    add({ id: 'S24', at: st, cam: [540, 790], note: '694 juta dibagi 4 = 173 juta',
      draw(lt) {
        bgDesk();
        const a = eio(seg(lt, w('sapinya', -0.3), w('sapinya', 0.7)));
        counter(694, 540, 480, 116, C.yellow);
        K.pill('UNTUNG SETAHUN', 540, 360, 40, M.ink, C.white, eob(seg(lt, 0.1, 0.4)));
        // dibagi 4 → empat tumpukan
        const sp = seg(lt, w('sapinya', -0.1), w('sapinya', 0.4));
        if (sp > 0) for (let i = 0; i < 4; i++) { const sc = eob(seg(lt, w('sapinya', 0) + i * 0.1, w('sapinya', 0.25) + i * 0.1));
          stack(190 + i * 230, 1230, 5, 0.5 * sc); }
        if (a > 0) { ctx.save(); ctx.translate(540, 760); ctx.globalAlpha = a * 0.9;
          for (let i = 0; i < 4; i++) { const an = -Math.PI / 2 + (i - 1.5) * 0.6; line([[0, 0], [Math.cos(an) * 200, Math.sin(an) * 190]], M.ink, 10); } ctx.restore(); }
        const e = eob(seg(lt, w('sapinya', -0.35), w('sapinya', 0.05)));
        if (e > 0) { ctx.save(); ctx.translate(540, 1130); ctx.scale(e, e); K.pill('Rp 173 JUTA / ORANG', 0, 0, 54, M.gold, M.ink, 1); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + w('sapinya', 0), 'tock'); cue(st + w('sapinya', 0), 'pop'); cue(st + w('sapinya', 0), 'slam', { gain: 0.6 }); }

  // ══ S25 · hampir 10 kali ════════════════════════════════════════════════
  { const st = cut(24), w = (s, o = 0) => at(s, 24) - st + o;
    add({ id: 'S25', at: st, cam: [540, 790], note: '18 vs 173, hampir 10 kali',
      draw(lt) {
        bgDesk();
        const g = eio(seg(lt, 0.05, 0.6));
        rr(250, 1250 - 18 * 6.4 * g, 170, 18 * 6.4 * g, 12); ctx.fillStyle = M.cash; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = M.ink; ctx.stroke();
        counter(18, 335, 1300, 40, C.white);
        rr(660, 1250 - 173 * 6.4 * g, 170, 173 * 6.4 * g, 12); ctx.fillStyle = M.gold; ctx.fill(); ctx.strokeStyle = M.ink; ctx.stroke();
        counter(173, 745, 1300, 40, C.white);
        K.pill('ANAK 1', 335, 1180, 34, M.ink, C.white, 1);
        K.pill('ANAK 4', 745, 1180, 34, M.gold, M.ink, 1);
        const x = eob(seg(lt, w('puluh', -0.25), w('puluh', 0.15)));
        if (x > 0) { ctx.save(); ctx.translate(540, 470); ctx.scale(x, x); ctx.rotate(-0.06);
          K.pill('HAMPIR 10 KALI', 0, 0, 62, M.red, C.white, 1); ctx.restore(); }
        K.pill('MODAL SAMA', 540, 620, 42, M.ink, C.white, eob(seg(lt, w('untung', -0.3), w('untung', 0.05))));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'tock'); cue(st + w('puluh', 0), 'slam', { gain: 0.6 }); cue(st + w('untung', 0), 'pop'); }

  // ══ S26 · pertanyaan belum terjawab ═════════════════════════════════════
  { const st = cut(25), w = (s, o = 0) => at(s, 25) - st + o;
    add({ id: 'S26', at: st, cam: [540, 800], note: 'tanda tanya kembali, denyut',
      draw(lt) {
        bgNight(lt);
        const q = eob(seg(lt, w('pertama', -0.3), w('pertama', 0.2)));
        const sc = 1 + Math.sin(lt * 4) * 0.05;
        if (q > 0) { ctx.save(); ctx.translate(540, 780); ctx.scale(q * sc, q * sc); bigText('?', 0, 0, 420, M.gold, 0, 1); ctx.restore(); }
        K.pill('BELUM TERJAWAB', 540, 1235, 52, M.red, C.white, eob(seg(lt, w('pertama', -0.3), w('pertama', 0.05))));
      } });
    cue(st, 'whoosh'); cue(st + w('pertama', 0), 'heartbeat'); cue(st + w('pertama', 0), 'alarm', { dur: 1.0, gain: 0.5 }); }

  // ══ S27 · 2022 PMK ══════════════════════════════════════════════════════
  { const st = cut(26), w = (s, o = 0) => at(s, 26) - st + o;
    add({ id: 'S27', at: st, cam: [540, 790], note: 'kartu 2022, stempel PMK merah',
      draw(lt) {
        bgNight(lt);
        const k = eob(seg(lt, 0.05, 0.5));
        ctx.save(); ctx.translate(540, 700); ctx.rotate(lerp(-0.4, -0.05, eo(k))); ctx.scale(k, k);
        K.calendar(0, 0, 0.78, '2022', 'WABAH', 0); ctx.restore();
        const p = eob(seg(lt, w('tapi', -0.3), w('tapi', 0.15)));
        if (p > 0) { ctx.save(); ctx.translate(540, 1220); ctx.rotate(-0.1); ctx.scale(p, p);
          K.pill('PMK · PENYAKIT MULUT & KUKU', 0, 0, 46, M.red, C.white, 1); ctx.restore(); }
        const c = eob(seg(lt, w('tapi', -0.2), w('tapi', 0.1)));
        if (c > 0) { ctx.save(); ctx.translate(840, 1050); ctx.scale(0.5 * c, 0.5 * c); cow(0, 0, 1, true, 'sick'); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + 0.4, 'thud'); cue(st + w('tapi', 0), 'alarm', { dur: 1.2, gain: 0.7 }); }

  { const st = cut(27), w = (s, o = 0) => at(s, 27) - st + o;
    add({ id: 'S28', at: st, cam: [540, 800], note: 'produksi turun 40 persen',
      draw(lt) {
        bgNight(lt);
        // grafik jatuh
        const drop = eio(seg(lt, 0.05, w('tahun', 0.1)));
        const h = lerp(520, 312, drop);
        rr(400, 1250 - h, 280, h, 14); ctx.fillStyle = M.red; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = M.ink; ctx.stroke();
        ctx.save(); ctx.globalAlpha = 0.35; rr(400, 1250 - 520, 280, 520, 14); ctx.fillStyle = C.white; ctx.fill(); ctx.restore();
        ctx.setLineDash([18, 14]); line([[330, 1250 - 520], [760, 1250 - 520]], C.white, 6); ctx.setLineDash([]);
        const a = eio(seg(lt, w('tahun', -0.3), w('tahun', 0.4)));
        if (a > 0) { ctx.save(); ctx.translate(560, 700); ctx.rotate(1.9); ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(0, 150); ctx.strokeStyle = C.yellow; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-46, 100); ctx.lineTo(0, 170); ctx.lineTo(46, 100); ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
        counter(40, 540, 380, 96, C.yellow);
        K.pill('PRODUKSI SUSU JATENG', 540, 290, 34, M.ink, C.white, 1);
      } });
    cue(st, 'whoosh'); cue(st + 0.2, 'tock'); cue(st + w('tahun', 0), 'slam', { gain: 0.55 }); cue(st + w('tahun', 0), 'thud'); }

  // ══ S29–S32 · siapa selamat ═════════════════════════════════════════════
  { const st = cut(28), w = (s, o = 0) => at(s, 28) - st + o;
    add({ id: 'S29', at: st, cam: [540, 800], note: 'anak 1: sapi tetap miliknya, aman',
      draw(lt) {
        bgNight(lt);
        ctx.save(); ctx.translate(540, 1000); ctx.scale(0.68, 0.68); cow(0, 0, 1, true); ctx.restore();
        const s = eob(seg(lt, w('produksi', -0.4), w('produksi', 0.1)));
        if (s > 0) { ctx.save(); ctx.translate(540, 640); ctx.scale(s, s); ctx.beginPath();
          ctx.moveTo(0, -120); ctx.lineTo(130, -60); ctx.lineTo(130, 30); ctx.quadraticCurveTo(0, 160, -130, 30); ctx.lineTo(-130, -60); ctx.closePath();
          ctx.fillStyle = M.cashD; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.yellow; ctx.stroke();
          bigText('AMAN', 0, 10, 62, C.yellow, 0, 1); ctx.restore(); }
        K.pill('ANAK 1', 170, 340, 44, M.cashD, C.white, 1);
      } });
    cue(st, 'whoosh'); cue(st + w('produksi', 0), 'pop', { gain: 0.7 }); }

  { const st = cut(29), w = (s, o = 0) => at(s, 29) - st + o;
    add({ id: 'S30', at: st, cam: [540, 800], note: 'anak 2: sisa menipis',
      draw(lt) {
        bgNight(lt);
        stack(540, 1200, 3, 0.6);
        const k = eio(seg(lt, 0.05, 0.8));
        ctx.save(); ctx.globalAlpha = 0.7; stack(540, 1200, 3, 0.6); ctx.restore();
        // tipis: bar mengecil
        const hh = lerp(300, 70, k);
        rr(300, 1250 - hh, 60, hh, 10); ctx.fillStyle = M.gold; ctx.fill();
        rr(720, 1250 - 300, 60, 300, 10); ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fill();
        ctx.setLineDash([14, 12]); line([[280, 1250 - 300], [800, 1250 - 300]], C.white, 5); ctx.setLineDash([]);
        K.pill('ANAK 2', 170, 340, 44, M.gold, M.ink, 1);
        K.pill('SISA MENIPIS', 540, 640, 56, M.red, C.white, eob(seg(lt, w('milik', -0.3), w('milik', 0.05))));
      } });
    cue(st, 'whoosh'); cue(st + 0.2, 'tock'); cue(st + w('milik', 0), 'pop', { gain: 0.6 }); }

  { const st = cut(30), w = (s, o = 0) => at(s, 30) - st + o;
    add({ id: 'S31', at: st, cam: [540, 800], note: 'anak 3 rugi, susu sudah dijual',
      draw(lt) {
        bgNight(lt);
        // botol jadi abu-abu / hilang
        for (let i = 0; i < 5; i++) { const p = seg(lt, 0.05 + i * 0.1, 0.5 + i * 0.1);
          ctx.save(); ctx.globalAlpha = 1 - p * 0.9; bottle(220 + i * 160, 1080 - p * 40, 0.7, p); ctx.restore(); }
        const r = eob(seg(lt, w('anak', -0.2), w('anak', 0.2)));
        if (r > 0) { ctx.save(); ctx.translate(540, 620); ctx.rotate(lerp(0.4, -0.08, eo(r))); ctx.scale(r, r); K.pill('RUGI', 0, 0, 120, M.red, C.white, 1); ctx.restore(); }
        K.pill('SUSU SUDAH DIJUAL', 540, 1245, 44, M.ink, C.white, eob(seg(lt, w('kedua', -0.5), w('kedua', 0.05))));
        K.pill('ANAK 3', 170, 340, 44, M.red, C.white, 1);
      } });
    cue(st, 'whoosh'); cue(st + w('anak', 0), 'slam', { gain: 0.7 }); for (let i = 0; i < 5; i++) cue(st + 0.2 + i * 0.1, 'zip', { gain: 0.3 }); }

  { const st = cut(31), w = (s, o = 0) => at(s, 31) - st + o;
    add({ id: 'S32', at: st, cam: [540, 800], note: 'yang patungan rugi paling dalam',
      draw(lt) {
        bgNight(lt);
        K.pill('ANAK 4 · PATUNGAN', 300, 340, 44, M.red, C.white, 1);
        // lubang turun
        const k = eio(seg(lt, 0.05, w('dijual', 0.2)));
        const y = lerp(700, 1240, k);
        ctx.save(); ctx.translate(540, y); ctx.scale(0.9, 0.9);
        for (let i = 0; i < 4; i++) money(-150 + i * 100, -i * 26, 0.6, (rnd(i) - 0.5) * 0.4);
        ctx.restore();
        // panah jatuh dalam
        ctx.save(); ctx.globalAlpha = 0.9; line([[540, 520], [540, y - 120]], C.yellow, 18);
        ctx.beginPath(); ctx.moveTo(490, y - 140); ctx.lineTo(540, y - 80); ctx.lineTo(590, y - 140); ctx.strokeStyle = C.yellow; ctx.lineWidth = 18; ctx.stroke(); ctx.restore();
        K.pill('RUGI PALING DALAM', 540, 1235, 52, M.red, C.white, eob(seg(lt, w('dijual', -0.2), w('dijual', 0.1))));
      } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { dur: 0.8, gain: 0.5 }); cue(st + w('dijual', 0), 'thud'); }

  // ══ S33 · utang = kaca pembesar ═════════════════════════════════════════
  { const st = cut(32), w = (s, o = 0) => at(s, 32) - st + o;
    add({ id: 'S33', at: st, cam: [540, 790], note: 'kaca pembesar: untung dibesarkan, rugi juga',
      draw(lt) {
        bgDesk();
        const k = eio(seg(lt, 0.05, 0.6));
        // dua kolom: untung (hijau) di kiri, rugi (merah) di kanan, dibesarkan lensa
        const ux = 400, rx2 = 800;
        rr(ux - 90, 1250 - 260 * k, 180, 260 * k, 12); ctx.fillStyle = M.cash; ctx.fill();
        rr(rx2 - 90, 1250 - 170 * k, 180, 170 * k, 12); ctx.fillStyle = M.red; ctx.fill();
        const lp = seg(lt, w('yang', -0.4), w('yang', 0.4));
        const lx = lerp(300, 600, eio(lp)), ly = lerp(1100, 900, eio(lp));
        if (lp > 0) lens(lx, ly, lerp(0.25, 0.85, eio(lp)), clamp(lp * 2));
        const b = eob(seg(lt, w('yang', -0.3), w('yang', 0.05)));
        if (b > 0) { ctx.save(); ctx.translate(400, 480); ctx.scale(b, b); K.pill('UNTUNG', 0, 0, 48, M.cashD, C.white, 1); ctx.restore(); }
        const c2 = eob(seg(lt, w('rugi', -0.35), w('rugi', 0.05)));
        if (c2 > 0) { ctx.save(); ctx.translate(820, 480); ctx.scale(c2, c2); K.pill('RUGI', 0, 0, 48, M.red, C.white, 1); ctx.restore(); }
        K.pill('UTANG = KACA PEMBESAR', 540, 620, 44, M.ink, C.white, eob(seg(lt, w('yang', -0.3), w('yang', 0.05))));
      } });
    cue(st, 'whoosh'); cue(st + w('yang', 0), 'pop'); cue(st + w('yang', 0), 'slide', { dur: 0.5 }); cue(st + w('rugi', 0), 'slam', { gain: 0.5 }); }

  // ══ S34 · kamu yang mana ════════════════════════════════════════════════
  { const st = cut(33), w = (s, o = 0) => at(s, 33) - st + o;
    add({ id: 'S34', at: st, cam: [540, 800], zoom: 0.1, note: 'tombol 1-4, kursor komentar',
      draw(lt) {
        bgField(lt);
        const ps = [['1', 'BLI 1 SAPI'], ['2', 'SEWA'], ['3', 'JUAL PO'], ['4', 'PATUNGAN']];
        for (let i = 0; i < 4; i++) {
          const c = eob(seg(lt, 0.1 + i * 0.15, 0.4 + i * 0.15));
          if (c <= 0) continue;
          ctx.save(); ctx.translate(540, 420 + i * 190); ctx.scale(c, c);
          rr(-330, -70, 660, 140, 70); ctx.fillStyle = i === 3 ? M.gold : M.ink; ctx.fill();
          ctx.fillStyle = i === 3 ? M.ink : C.white; ctx.font = '900 56px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          ctx.fillText(ps[i][0], -290, 4); ctx.font = '900 40px Inter'; ctx.fillText(ps[i][1], -200, 4);
          ctx.restore();
        }
        // kursor ketuk nomor 3
        const t2 = w('utang', -0.5);
        if (lt > t2) { ctx.save(); ctx.translate(lerp(880, 250, eio(seg(lt, t2, t2 + 0.5))), lerp(1250, 990, eio(seg(lt, t2, t2 + 0.5))));
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 62); ctx.lineTo(16, 48); ctx.lineTo(34, 84); ctx.lineTo(52, 74); ctx.lineTo(34, 40); ctx.lineTo(56, 34); ctx.closePath();
          ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = M.ink; ctx.stroke(); ctx.restore(); }
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + 0.15 + i * 0.15, 'pop', { gain: 0.5 }); cue(st + w('utang', 0) - 0.4, 'tock'); cue(st + w('utang', 0), 'slam', { gain: 0.5 }); }

  return { shots: S, cues: CUES };
}
