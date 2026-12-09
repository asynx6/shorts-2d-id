// ORDER MASUK JAM DUA MALAM — contoh mode "cerita": cerita naratif orang pertama, 98 detik,
// struktur "cerita", penutup "tanya". Satu shot = satu beat; reveal jatuh di kata yang diucapkan.
// Frame 0 sudah berisi jam 02.00 + HP menyala (hook visual), tanpa fade-in.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, bigText, fillAll, rr, circle, ell, line, rnd } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const P = { paper: '#F7F0DD', ink: '#2A3446', wood: '#8A5A32', woodD: '#5A3A20' };

// ── props kecil khusus cerita ini ───────────────────────────────────────────
function clockDigital(x, y, s, text) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.font = '900 150px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = 26; ctx.strokeStyle = C.ink; ctx.strokeText(text, 0, 0);
  ctx.fillStyle = C.lamp; ctx.fillText(text, 0, 0); ctx.restore();
}
function notifCard(x, y, s, name, hi) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-330, -120, 660, 240, 28); ctx.fillStyle = '#16202F'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,201,107,0.35)'; ctx.lineWidth = 3; ctx.stroke();
  circle(-268, -58, 30, '#2E9E5B');
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(-268, -64, 12, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; circle(-268, -46, 5, '#FFFFFF');
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = '700 26px Inter';
  ctx.fillText('PESANAN BARU', -214, -64);
  ctx.fillStyle = hi ? C.lamp : '#FFFFFF'; ctx.font = '900 76px Inter';
  ctx.fillText(name, -268, 28);
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = '600 26px Inter';
  ctx.fillText('Bubur ayam · 02.00', -268, 88);
  ctx.restore();
}
function meja(y = 1000) {
  ctx.fillStyle = '#1A2433'; rr(40, y, 1000, 40, 14); ctx.fill();
  ctx.fillStyle = '#0F1621'; ctx.fillRect(40, y + 40, 1000, 20);
}
function tangan(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-48, 130, 96, 480, 46); ctx.fillStyle = C.skinShade; ctx.fill();       // lengan dari bawah layar
  rr(-60, 360, 120, 260, 24); ctx.fillStyle = '#2E9E5B'; ctx.fill();        // lengan jaket
  rr(-58, -70, 116, 225, 48); ctx.fillStyle = C.skin; ctx.fill();           // telapak
  for (let i = 0; i < 3; i++) { rr(-44 + i * 32, -152, 28, 98, 14); ctx.fillStyle = C.skin; ctx.fill(); } // jari
  ell(-68, -34, 32, 58, C.skin, -0.4);                                       // jempol
  ctx.restore();
}
function tears(x, y, t, a = 1) {
  for (let i = 0; i < 3; i++) {
    const k = (t * 0.55 + i * 0.34) % 1;
    ctx.save(); ctx.globalAlpha = a * (1 - k) * 0.9;
    ell(x + (i - 1) * 12, y + k * 110, 6, 11, '#BFE3F2');
    ctx.restore();
  }
}
function waves(x, y, t, a = 1) {
  ctx.save(); ctx.strokeStyle = C.lamp; ctx.lineWidth = 7;
  for (let i = 0; i < 3; i++) {
    const k = (t * 0.7 + i * 0.33) % 1;
    ctx.globalAlpha = a * (1 - k) * 0.55;
    ctx.beginPath(); ctx.arc(x, y, 70 + k * 280, -0.85, 0.85); ctx.stroke();
  }
  ctx.restore();
}
function kunci(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, -20, 20, C.lamp); rr(-8, -8, 16, 82, 8); ctx.fillStyle = C.lamp; ctx.fill();
  circle(-22, 80, 13, C.lamp); circle(22, 80, 13, C.lamp);
  ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push({ ...o, draw: (lt, d, t) => { K.setNow(t); o.draw(lt, d, t); } }), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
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

  // ══ S01a · hook: jam 02.00, HP menyala, notif masuk ════════════════════
  { const st = cut(0), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S01a', at: st, cam: [540, 820], zoom: 0.05, note: 'hook: jam 02.00 + HP + notif masuk dari frame 0',
      draw(lt) {
        K.kamarMalam({ bed: true, window: true });
        meja(980);
        clockDigital(290, 350, 1.0, '02.00');
        const buzz = lt > w('order', 0, -0.25) ? Math.sin(lt * 40) * 4 : 0;
        K.phone(540 + buzz, 870, 0.46, { screen: '#0A1220', draw(sx, sy, sw, sh) {
          ctx.fillStyle = '#0A1220'; ctx.fillRect(sx, sy, sw, sh);
          ctx.fillStyle = 'rgba(255,255,255,0.06)'; rr(sx + 50, sy + 210, sw - 100, 230, 28); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.30)'; ctx.font = '600 26px Inter'; ctx.textAlign = 'center';
          ctx.fillText('02.00', sx + sw / 2, sy + 150);
          circle(sx + 90, sy + 270, 22, '#2E9E5B');
          ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = '600 22px Inter'; ctx.textAlign = 'left';
          ctx.fillText('PESANAN BARU', sx + 128, sy + 278);
          ctx.fillStyle = '#FFFFFF'; ctx.font = '800 34px Inter'; ctx.fillText('...', sx + 128, sy + 334);
          ctx.textAlign = 'left';
        } });
        const a = eob(seg(lt, w('order', 0, -0.3), w('order', 0, 0.15)));
        if (a > 0) notifCard(540, 560, 0.92 * a, '...', false);
      } });
    cue(st, 'whoosh'); cue(st + w('order', 0), 'pop'); cue(st, 'room', { dur: 3.4 }); }

  // ══ S01b · nama pemesan: IBU ═══════════════════════════════════════════
  { const st = cut(1), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S01b', at: st, cam: [540, 560], zoom: 0.06, note: 'nama pemesan IBU muncul dan membesar',
      draw(lt) {
        K.kamarMalam({ bed: true, window: true });
        meja(980);
        clockDigital(290, 350, 0.92, '02.00');
        K.phone(540, 870, 0.46, { screen: '#0A1220', draw(sx, sy, sw, sh) {
          ctx.fillStyle = '#0A1220'; ctx.fillRect(sx, sy, sw, sh);
          ctx.fillStyle = 'rgba(255,255,255,0.06)'; rr(sx + 50, sy + 210, sw - 100, 230, 28); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.30)'; ctx.font = '600 26px Inter'; ctx.textAlign = 'center';
          ctx.fillText('02.00', sx + sw / 2, sy + 150);
          circle(sx + 90, sy + 270, 22, '#2E9E5B');
          ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = '600 22px Inter'; ctx.textAlign = 'left';
          ctx.fillText('PESANAN BARU', sx + 128, sy + 278);
          ctx.fillStyle = C.lamp; ctx.font = '800 34px Inter'; ctx.fillText('IBU', sx + 128, sy + 334);
          ctx.textAlign = 'left';
        } });
        const hi = lt > w('Ibu', 1, -0.1);
        const a = eob(seg(lt, 0, 0.35));
        notifCard(540, 560, 0.92 * a * (hi ? 1 + 0.03 * Math.sin((lt - w('Ibu', 1, -0.1)) * 6) : 1), 'IBU', hi);
      } });
    cue(st, 'whoosh'); cue(st + w('Ibu', 1), 'slam', { gain: 0.5 }); }

  // ══ S02 · foto Ibu + pita + kalender 3 tahun ═══════════════════════════
  { const st = cut(2), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.04, note: 'foto Ibu, pita hitam jatuh, kalender 3 tahun',
      draw(lt) {
        fillAll('#0A111C'); ctx.fillStyle = '#0E1725'; ctx.fillRect(-300, 0, W + 600, 1420);
        ctx.fillStyle = '#0C1521'; ctx.fillRect(-300, 1160, W + 600, 24);
        rr(320, 1130, 560, 28, 8); ctx.fillStyle = '#1A2433'; ctx.fill();
        const drop = eob(seg(lt, 0, 0.55));
        K.foto(600, lerp(-300, 800, drop), 1.3, { look: 'ibu', ribbon: false, rot: -0.03 });
        const rb = eio(seg(lt, w('meninggal', 2, -0.15), w('meninggal', 2, 0.25)));
        if (rb > 0) {
          ctx.save(); ctx.globalAlpha = rb; ctx.fillStyle = '#1A1A1E';
          ctx.fillRect(340, 455 - 32 * (1 - rb), 520, 36);
          ctx.beginPath(); ctx.moveTo(340, 455); ctx.lineTo(418, 455); ctx.lineTo(340, 533); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
        const cal = eob(seg(lt, w('tiga', 2, -0.2), w('tiga', 2, 0.2)));
        if (cal > 0) K.calendar(265, 1030, 0.5 * cal, '3', 'TAHUN');
      } });
    cue(st, 'whoosh'); cue(st + w('meninggal', 2), 'thud'); cue(st + w('tiga', 2), 'slam', { gain: 0.5 }); }

  // ══ S03 · Raka ojol, motor, lampu jalan nyala ══════════════════════════
  { const st = cut(3), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S03', at: st, cam: [540, 1000], zoom: 0.04, note: 'Raka ojol + motor; lampu jalan nyala di "tiap malam"',
      draw(lt) {
        const on = eio(seg(lt, w('tiap', 4, -0.25), w('tiap', 4, 0.35)));
        K.jalanMalam(lt, { lamps: 2, lampA: 0.22 + 0.78 * on });
        K.motor(800, 1600, 0.72, { light: 0.35 + 0.65 * on });
        const inn = eob(seg(lt, w('Raka', 3, -0.25), w('Raka', 3, 0.2)));
        if (inn > 0) K.stand(300 + (1 - inn) * -140, 1840, 0.95, { look: 'ojol', light: { side: 1, rim: 0.3 },
          ...K.emo(lt, { mouth: 'flat', brow: 0.2, armL: K.ARM.hip }, [w('tiap', 4, -0.15), { mouth: 'smile', brow: 0.45 }]) });
        const k = eob(seg(lt, w('Driver', 3, -0.15), w('Driver', 3, 0.2)));
        if (k > 0) K.pill('DRIVER OJOL', 300, 430, 40, C.ink, C.lamp, k);
      } });
    cue(st, 'whoosh'); cue(st + w('Raka', 3), 'pop'); cue(st + w('tiap', 4), 'slide', { dur: 0.5 }); cue(st, 'street', { dur: 5 }); }

  // ══ S04 · close-up capek, kamar kosong di belakang ═════════════════════
  { const st = cut(5), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S04', at: st, cam: [540, 700], zoom: 0.03, note: 'wajah capek berubah di tiap baris; kamar kosong',
      draw(lt) {
        K.kamarKosong(lt);
        ctx.save(); ctx.globalAlpha = 0.2; ctx.fillStyle = '#070C15'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore();
        K.stand(540, 2200, 1.75, { look: 'ojol', light: { side: 1, rim: 0.28, shadow: 0.2 }, tilt: -0.03, slump: 0.45,
          ...K.emo(lt, { mouth: 'flat', brow: 0.25, eyes: 'n' },
            [w('kuat', 5, -0.15), { mouth: 'flat', brow: 0.55, eyes: 'closed' }],
            [w('sepi', 6, -0.15), { mouth: 'flat', brow: 0.72, eyes: 'n' }],
            [w('hafal', 7, -0.15), { mouth: 'flat', brow: 0.4, eyes: 'closed' }]) });
        K.fgFrame(-1, 0.85);
      } });
    cue(st, 'whoosh'); cue(st + w('kuat', 5), 'tock'); cue(st + w('sepi', 6), 'thud', { gain: 0.4 }); cue(st, 'room', { dur: 5.2 }); }

  // ══ S05 · kontak IBU di HP, lalu kartu pesanan bubur ═══════════════════
  { const st = cut(8), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S05', at: st, cam: [540, 900], zoom: 0.03, note: 'kontak IBU + nomor; kartu pesanan bubur masuk',
      draw(lt) {
        fillAll('#080E18');
        K.phone(540, 880, 0.76, { screen: '#0D1420', draw(sx, sy, sw, sh) {
          ctx.fillStyle = '#0D1420'; ctx.fillRect(sx, sy, sw, sh);
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.font = '700 26px Inter';
          ctx.fillText('KONTAK', sx + sw / 2, sy + 74);
          circle(sx + sw / 2, sy + 320, 118, '#1D2A3D');
          ctx.fillStyle = C.lamp; ctx.font = '900 108px Inter';
          ctx.fillText('I', sx + sw / 2, sy + 330);
          ctx.fillStyle = '#FFFFFF'; ctx.font = '900 64px Inter';
          ctx.fillText('IBU', sx + sw / 2, sy + 516);
          ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = '600 30px Inter';
          ctx.fillText('+62 812 3456 7890', sx + sw / 2, sy + 578);
          circle(sx + sw / 2, sy + 730, 68, '#2E9E5B');
          ctx.fillStyle = '#FFFFFF'; ctx.font = '900 34px Inter';
          ctx.fillText('☎', sx + sw / 2, sy + 734);
          ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        } });
        const k = eio(seg(lt, w('bubur', 9, -0.25), w('bubur', 9, 0.3)));
        if (k > 0) {
          ctx.save(); ctx.translate(0, (1 - k) * 880);
          rr(130, 690, 820, 470, 28); ctx.fillStyle = '#16202F'; ctx.fill();
          ctx.strokeStyle = 'rgba(255,201,107,0.35)'; ctx.lineWidth = 3; ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.48)'; ctx.font = '700 28px Inter'; ctx.textAlign = 'left';
          ctx.fillText('PESANAN', 180, 760);
          ctx.fillStyle = '#FFFFFF'; ctx.font = '900 64px Inter'; ctx.fillText('Bubur ayam', 180, 842);
          ctx.fillStyle = C.lamp; ctx.font = '600 34px Inter'; ctx.fillText('Tanpa seledri · sambal dipisah', 180, 904);
          ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.font = '600 28px Inter'; ctx.fillText('02.00 · antar ke rumah', 180, 962);
          ctx.restore();
        }
      } });
    cue(st, 'whoosh'); cue(st + w('Ibu', 8), 'pop'); cue(st + w('bubur', 9), 'slide', { dur: 0.4 }); }

  // ══ S06 · bubur: seledri dicoret, sambal digeser ═══════════════════════
  { const st = cut(10), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S06', at: st, cam: [540, 900], zoom: 0.04, note: 'bubur: seledri dicoret, sambal dipisah',
      draw(lt) {
        fillAll('#0B1220'); ctx.fillStyle = '#16202F'; ctx.fillRect(-300, 1180, W + 600, 740);
        const inn = eob(seg(lt, w('Tanpa', 10, -0.25), w('Tanpa', 10, 0.25)));
        const cross = eo(seg(lt, w('seledri', 10, -0.1), w('seledri', 10, 0.3)));
        const sep = eio(seg(lt, w('dipisah', 10, -0.25), w('dipisah', 10, 0.3)));
        K.bubur(540, lerp(1260, 900, inn), 1.12 * (0.62 + 0.38 * inn), { celery: 1, cross, sambal: sep, steam: lt });
        if (cross > 0) K.pill('TANPA SELEDRI', 300, 540, 40, C.ink, C.lamp, eob(seg(lt, w('seledri', 10, -0.05), w('seledri', 10, 0.22))));
        if (sep > 0) K.pill('SAMBAL DIPISAH', 790, 600, 40, C.ink, C.lamp, eob(seg(lt, w('dipisah', 10, -0.05), w('dipisah', 10, 0.22))));
      } });
    cue(st, 'whoosh'); cue(st + w('Tanpa', 10), 'plop'); cue(st + w('seledri', 10), 'slam', { gain: 0.5 }); cue(st + w('dipisah', 10), 'slide', { dur: 0.4 }); }

  // ══ S07 · kilas balik: Ibu menaruh bubur saat Raka sakit ═══════════════
  { const st = cut(11), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S07', at: st, cam: [540, 900], zoom: 0.03, grade: ['#FFC96B', 0.07], note: 'kilas balik hangat: Ibu + bubur + Raka kecil sakit',
      draw(lt) {
        fillAll('#F3E4C8'); ctx.fillStyle = '#EAD7B4'; ctx.fillRect(-300, 1240, W + 600, 680);
        rr(720, 250, 280, 320, 12); ctx.fillStyle = '#E8D2A8'; ctx.fill();
        ctx.fillStyle = '#D9C39C'; rr(-60, 1000, 520, 240, 24); ctx.fill();
        ctx.fillStyle = '#C9AE82'; rr(-40, 960, 240, 90, 20); ctx.fill();
        ctx.fillStyle = '#B7C9A8'; rr(70, 1060, 400, 170, 30); ctx.fill();
        rr(180, 1100, 700, 26, 10); ctx.fillStyle = P.wood; ctx.fill();
        K.bubur(540, 1080, 0.55, { steam: lt, spoon: 1 });
        K.man({ x: 280, y: 1180, s: 0.5, look: 'default', mouth: 'flat', eyes: 'closed', brow: 0.4 });
        K.stand(810, 1840, 0.95, { look: 'ibu', light: { side: 1, rim: 0.22, shadow: 0.18 },
          ...K.emo(lt, { mouth: 'smile', brow: 0.1, arm: K.ARM.point }, [w('sakit', 11, -0.2), { mouth: 'flat', brow: 0.5 }]) });
        const k = eob(seg(lt, w('sakit', 11, -0.25), w('sakit', 11, 0.2)));
        if (k > 0) K.pill('SAKIT', 280, 860, 42, C.ink, C.red, k);
      } });
    cue(st, 'whoosh'); cue(st + w('sakit', 11), 'tock'); }

  // ══ S08 · kolom catatan kosong, kursor berkedip ════════════════════════
  { const st = cut(12), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S08', at: st, cam: [540, 860], zoom: 0.03, note: 'HP: kolom catatan disorot, kursor berkedip',
      draw(lt) {
        fillAll('#080E18');
        K.orderPhone(540, 860, 0.78, { name: 'IBU', note: '', state: 'new', clock: '02.00',
          noteHi: eob(seg(lt, w('catatan', 12, -0.25), w('catatan', 12, 0.2))), cursor: lt > w('catatan', 12), t: lt });
      } });
    cue(st, 'whoosh'); cue(st + w('catatan', 12), 'pop'); }

  // ══ S09 · tulisan tangan: Anter ke rumah ya, Nak. Ibu tunggu. ══════════
  { const st = cut(13), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S09', at: st, cam: [540, 900], zoom: 0.03, note: 'kertas: catatan Ibu ditulis dari kiri ke kanan',
      draw(lt) {
        fillAll('#0B1220');
        rr(70, 520, 940, 700, 16); ctx.fillStyle = P.paper; ctx.fill();
        ctx.save(); rr(70, 520, 940, 700, 16); ctx.clip();
        for (let i = 0; i < 7; i++) { ctx.fillStyle = 'rgba(60,70,90,0.10)'; ctx.fillRect(120, 620 + i * 86, 840, 3); }
        ctx.font = '400 74px "Patrick Hand", Inter'; ctx.fillStyle = P.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        const p1 = eo(seg(lt, w('Anter', 13, -0.25), w('rumah', 13, 0.05)));
        const p2 = eo(seg(lt, w('Ibu', 13, -0.2), w('tunggu', 13, 0.15)));
        ctx.save(); ctx.beginPath(); ctx.rect(110, 620, 860 * p1, 110); ctx.clip();
        ctx.fillText('Anter ke rumah ya, Nak.', 130, 700); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(110, 750, 860 * p2, 110); ctx.clip();
        ctx.fillText('Ibu tunggu.', 130, 830); ctx.restore();
        if (p1 > 0 && p1 < 1) { ctx.fillStyle = C.lampDeep; ctx.fillRect(130 + 760 * p1 - 6, 646, 8, 60); }
        if (p2 > 0 && p2 < 1) { ctx.fillStyle = C.lampDeep; ctx.fillRect(130 + 340 * p2 - 6, 776, 8, 60); }
        ctx.restore();
      } });
    cue(st, 'whoosh'); cue(st + w('Anter', 13), 'slide', { dur: 0.6 }); cue(st + w('tunggu', 13), 'tock'); }

  // ══ S10 · rumah dijual: papan jatuh, lalu kosong ═══════════════════════
  { const st = cut(14), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S10', at: st, cam: [540, 900], zoom: 0.03, grade: ['#8E9296', 0.10], note: 'papan DIJUAL jatuh; di "kosong" rumah jadi gelap',
      draw(lt) {
        K.rumahMalam({ lit: 0 });
        K.lampJalan(60, 1240, 660, 0.7);
        ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#8E9296'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore();
        const drop = eob(seg(lt, w('kujual', 14, -0.25), w('kujual', 14, 0.25)));
        if (drop > 0) {
          ctx.save(); ctx.translate(230, lerp(-360, 920, drop)); ctx.rotate(-0.06);
          rr(0, 0, 380, 136, 10); ctx.fillStyle = '#E8E2CF'; ctx.fill();
          ctx.fillStyle = '#C0392B'; ctx.font = '900 68px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('DIJUAL', 190, 70); ctx.restore();
        }
        const k = eo(seg(lt, w('kosong', 15, -0.25), w('kosong', 15, 0.3)));
        if (k > 0) { ctx.save(); ctx.globalAlpha = 0.55 * k; ctx.fillStyle = '#070C15'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + w('kujual', 14), 'slam'); cue(st + w('kosong', 15), 'thud', { gain: 0.5 }); }

  // ══ S11a · jempol ragu di atas TOLAK ═══════════════════════════════════
  { const st = cut(16), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S11a', at: st, cam: [540, 900], zoom: 0.04, note: 'jempol ragu di atas TOLAK, bergetar di "gimana kalau"',
      draw(lt) {
        fillAll('#0A111C');
        const bx = 110, by = 720, bw = 390, bh = 160;
        rr(bx, by, bw, bh, 28); ctx.strokeStyle = '#D62839'; ctx.lineWidth = 6; ctx.stroke();
        ctx.fillStyle = '#D62839'; ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('TOLAK', bx + bw / 2, by + bh / 2);
        rr(580, by, bw, bh, 28); ctx.fillStyle = '#1D7A47'; ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.fillText('TERIMA', 580 + bw / 2, by + bh / 2);
        const doubt = lt > w('gimana', 17, -0.25);
        const tremble = doubt ? Math.sin(lt * 32) * 8 : 0;
        tangan(bx + bw / 2 + tremble, by + bh + 160, 1.0, 0);
        if (doubt) K.pill('GIMANA KALAU…', 540, 420, 42, C.ink, C.lamp, eob(seg(lt, w('gimana', 17, -0.2), w('gimana', 17, 0.15))));
      } });
    cue(st, 'whoosh'); cue(st + w('tolak', 16), 'tock'); }

  // ══ S11b · jempol menekan TERIMA ═══════════════════════════════════════
  { const st = cut(18), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S11b', at: st, cam: [540, 900], zoom: 0.05, note: 'jempol menekan TERIMA, tombol jadi DITERIMA',
      draw(lt) {
        fillAll('#0A111C');
        const bx = 110, by = 720, bw = 390, bh = 160;
        rr(bx, by, bw, bh, 28); ctx.strokeStyle = '#D62839'; ctx.lineWidth = 6; ctx.stroke();
        ctx.fillStyle = '#D62839'; ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('TOLAK', bx + bw / 2, by + bh / 2);
        rr(580, by, bw, bh, 28); ctx.fillStyle = '#2E9E5B'; ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.fillText('DITERIMA', 580 + bw / 2, by + bh / 2);
        const pulse = 1 + 0.06 * Math.sin(lt * 10);
        ctx.save(); ctx.globalAlpha = 0.3; rr(570 - 10 * pulse, by - 10 * pulse, bw + 20 * pulse, bh + 20 * pulse, 34); ctx.strokeStyle = '#2E9E5B'; ctx.lineWidth = 8; ctx.stroke(); ctx.restore();
        tangan(580 + bw / 2, by + bh + 160 + 6 * eo(seg(lt, 0, 0.2)), 1.0, 0);
      } });
    cue(st, 'whoosh'); cue(st + w('terima', 18), 'pop'); }

  // ══ S12 · warung bubur: tangan gemetar, uang berpindah ═════════════════
  { const st = cut(19), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S12', at: st, cam: [540, 900], zoom: 0.04, note: 'warung: mangkuk berpindah, tangan gemetar, uang dibayar',
      draw(lt) {
        K.warungMalam(lt);
        K.stand(790, 1840, 0.94, { look: 'pedagang', mouth: 'smile', brow: 0.1, light: { side: 1, rim: 0.25 } });
        K.stand(290, 1840, 0.94, { look: 'ojol', light: { side: -1, rim: 0.25 },
          ...K.emo(lt, { mouth: 'flat', brow: 0.3 }, [w('gemetar', 19, -0.2), { mouth: 'flat', brow: 0.65 }]) });
        const k = eio(seg(lt, w('beli', 19, -0.25), w('beli', 19, 0.4)));
        const shake = lt > w('gemetar', 19, -0.1) ? Math.sin(lt * 26) * 6 : 0;
        K.bubur(lerp(740, 530, k) + shake, 1020 + shake * 0.4, 0.55, { steam: lt });
        const m = eio(seg(lt, w('beli', 19, -0.1), w('beli', 19, 0.35)));
        if (m > 0) {
          ctx.save(); ctx.translate(lerp(420, 690, m), lerp(1060, 1020, m)); ctx.rotate(-0.1);
          rr(-72, -42, 144, 84, 8); ctx.fillStyle = '#7ABF8A'; ctx.fill();
          ctx.fillStyle = '#1A1A1E'; ctx.font = '900 30px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('5.000', 0, 0); ctx.restore();
        }
      } });
    cue(st, 'whoosh'); cue(st + w('gemetar', 19), 'tock'); cue(st + w('beli', 19), 'plop'); cue(st, 'street', { dur: 2.4 }); }

  // ══ S13 · motor melaju ke rumah lama ═══════════════════════════════════
  { const st = cut(20), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S13', at: st, cam: [540, 900], zoom: 0.05, note: 'motor melaju; papan jalan muncul di "rumah lama"',
      draw(lt) {
        K.jalanMalam(lt, { lamps: 2, lampA: 1 });
        const p = eio(seg(lt, 0, 0.85));
        const mx = lerp(300, 620, p);
        K.motor(mx, 1400, 0.8, { rider: true, light: 1, bounce: lt });
        ctx.save(); ctx.globalAlpha = 0.45;
        for (let i = 0; i < 5; i++) line([[mx - 220 - i * 30, 1320 + i * 38], [mx - 430 - i * 50, 1320 + i * 38]], 'rgba(255,255,255,0.35)', 8);
        ctx.restore();
        const k = eob(seg(lt, w('rumah', 20, -0.25), w('rumah', 20, 0.3)));
        if (k > 0) {
          ctx.save(); ctx.translate(0, (1 - k) * -220);
          rr(110, 400, 390, 94, 10); ctx.fillStyle = '#1D7A47'; ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('JL. KENANGA', 305, 448); ctx.restore();
        }
      } });
    cue(st, 'whoosh'); cue(st + w('rumah', 20), 'slide', { dur: 0.5 }); cue(st, 'street', { dur: 1.6 }); }

  // ══ S14 · rumah gelap, jendela dapur menyala ═══════════════════════════
  { const st = cut(21), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S14', at: st, cam: [540, 860], zoom: 0.04, grade: ['#0B1220', 0.10], fadeIn: 0.4, flash: 0, note: 'rumah gelap; jendela dapur menyala + hujan tipis',
      draw(lt) {
        const lit = eio(seg(lt, w('lampu', 22, -0.35), w('menyala', 22, 0.2)));
        K.rumahMalam({ lit });
        K.hujan(lt, 0.35);
        if (lit > 0) {
          ctx.save(); ctx.globalAlpha = 0.10 * lit * (0.7 + 0.3 * Math.sin(lt * 3));
          circle(620, 900, 270, C.lamp); ctx.restore();
        }
      } });
    cue(st, 'whoosh'); cue(st + w('lampu', 22), 'pop'); cue(st + w('menyala', 22), 'sparkle', { dur: 0.5 }); cue(st, 'rain', { dur: 2.8 }); cue(st, 'room', { dur: 2.8 }); }

  // ══ S15 · pintu terbuka sedikit ════════════════════════════════════════
  { const st = cut(23), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S15', at: st, cam: [540, 900], zoom: 0.04, note: 'pintu terbuka sedikit, cahaya hangat tumpah',
      draw(lt) {
        const open = 0.05 + 0.35 * eio(seg(lt, w('terbuka', 23, -0.25), w('terbuka', 23, 0.4)));
        K.pintu({ open });
        K.hujan(lt, 0.22);
      } });
    cue(st, 'whoosh'); cue(st + w('terbuka', 23), 'slide', { dur: 0.6 }); cue(st, 'rain', { dur: 1.6 }); }

  // ══ S16 · siluet + gelombang suara menyebut nama ═══════════════════════
  { const st = cut(24), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S16', at: st, cam: [540, 900], zoom: 0.04, note: 'siluet di pintu; gelombang suara + nama samar',
      draw(lt) {
        K.pintu({ open: 0.42 });
        ctx.save(); ctx.globalAlpha = 0.8;
        K.man({ x: 520, y: 1180, s: 0.8, mouth: 'flat',
          look: { skin: '#0A111C', skinShade: '#0A111C', hair: '#0A111C', hairHi: '#0A111C', top: '#0A111C', topShade: '#0A111C', bottom: '#0A111C', bottomShade: '#0A111C', mouth: '#0A111C' } });
        ctx.restore();
        const a = eo(seg(lt, w('suara', 24, -0.25), w('suara', 24, 0.3)));
        if (a > 0) waves(560, 860, lt, a);
        const n = eo(seg(lt, w('namaku', 24, -0.25), w('namaku', 24, 0.2)));
        if (n > 0) { ctx.save(); ctx.globalAlpha = 0.45 * n; bigText('RAKA…', 560, 740, 68, C.lamp); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + w('suara', 24), 'tock'); cue(st + w('namaku', 24), 'thud', { gain: 0.4 }); cue(st, 'rain', { dur: 2.7 }); }

  // ══ S17 · Bu Tini keluar dari cahaya, memegang kunci ═══════════════════
  { const st = cut(25), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S17', at: st, cam: [540, 900], zoom: 0.04, grade: ['#FFC96B', 0.05], note: 'Bu Tini muncul; pill TETANGGA; kunci di tangan',
      draw(lt) {
        K.pintu({ open: 0.5 });
        const k = eob(seg(lt, w('beli', 27, -0.25), w('beli', 27, 0.2)));
        K.stand(540, 1840, 0.98, { look: 'nenek', light: { side: -1, rim: 0.5, shadow: 0.25 },
          ...K.emo(lt, { mouth: 'flat', brow: 0.7, eyes: 'closed' }, [w('menangis', 28, -0.2), { mouth: 'flat', brow: 0.9 }]),
          holding: k > 0 ? (x, y) => kunci(x, y, clamp(k)) : null });
        const p = eob(seg(lt, w('Tetangga', 26, -0.15), w('Tetangga', 26, 0.2)));
        if (p > 0) K.pill('TETANGGA KAMI', 540, 380, 38, C.ink, C.lamp, p);
      } });
    cue(st, 'whoosh'); cue(st + w('Bu', 25), 'pop'); cue(st + w('beli', 27), 'tock'); cue(st, 'rain', { dur: 4.4 }); }

  // ══ S18a · close-up Bu Tini menangis, menyerahkan HP tua ═══════════════
  { const st = cut(28), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S18a', at: st, cam: [540, 700], zoom: 0.04, grade: ['#FFC96B', 0.06], note: 'close-up Bu Tini menangis; HP tua diserahkan',
      draw(lt) {
        fillAll('#0A111C');
        ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = C.lamp; ctx.fillRect(-300, -300, 900, H + 600); ctx.restore();
        K.stand(480, 2200, 1.7, { look: 'nenek', light: { side: -1, rim: 0.45 }, tilt: -0.07, slump: 0.38, lean: -0.12,
          ...K.emo(lt, { mouth: 'flat', brow: 0.8, eyes: 'closed' }, [w('menangis', 28, -0.25), { mouth: 'o', brow: 0.9 }]) });
        K.fgFrame(-1, 0.9);
        tears(420, 620, lt, 1); tears(548, 620, lt, 1);
        const p = eio(seg(lt, w('hape', 29, -0.25), w('hape', 29, 0.4)));
        if (p > 0) K.phone(lerp(790, 650, p), lerp(1200, 1080, p), 0.32, { screen: '#0A1220' });
      } });
    cue(st, 'whoosh'); cue(st + w('menangis', 28), 'tock'); cue(st + w('hape', 29), 'slide', { dur: 0.4 }); cue(st, 'room', { dur: 4.5 }); }

  // ══ S18b · jangkar klaritas: HP yang mengirim order ════════════════════
  { const st = at('Dia', 29) - 0.08, w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S18b', at: st, cam: [540, 860], zoom: 0.05, grade: ['#FFC96B', 0.05], note: 'close-up HP: PESANAN BARU / IBU / Bubur ayam',
      draw(lt) {
        fillAll('#0A111C');
        const k = eob(seg(lt, 0, 0.25));
        K.phone(540, 900, 0.78 * k, { screen: '#0A1220', draw(sx, sy, sw, sh) {
          ctx.fillStyle = '#0A1220'; ctx.fillRect(sx, sy, sw, sh);
          ctx.fillStyle = '#111B2B'; ctx.fillRect(sx, sy + 70, sw, 130);
          ctx.fillStyle = C.lamp; ctx.font = '900 32px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          ctx.fillText('PESANAN BARU', sx + 32, sy + 136);
          ctx.fillStyle = '#FFFFFF'; ctx.font = '900 72px Inter'; ctx.fillText('IBU', sx + 32, sy + 300);
          ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = '600 34px Inter'; ctx.fillText('Bubur ayam', sx + 32, sy + 380);
          ctx.fillStyle = C.lamp; ctx.font = 'italic 600 28px Inter'; ctx.fillText('Anter ke rumah ya, Nak.', sx + 32, sy + 450);
          ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.font = '600 26px Inter'; ctx.fillText('dikirim 02.00', sx + 32, sy + 520);
        } });
      } });
    cue(st, 'whoosh'); cue(st + w('order', 29), 'pop'); }

  // ══ S19 · foto Ibu + HP tua + pesan bubur ══════════════════════════════
  { const st = cut(30), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S19', at: st, cam: [540, 900], zoom: 0.03, grade: ['#FFC96B', 0.05], note: 'foto Ibu, HP, panah titip pesan; bubur di "bubur"',
      draw(lt) {
        fillAll('#0B1220');
        K.foto(310, 800, 0.95, { look: 'ibu' });
        K.phone(790, 860, 0.4, { screen: '#0A1220' });
        const a = eo(seg(lt, w('capek', 30, -0.25), w('capek', 30, 0.3)));
        if (a > 0) K.arrow(565, 800, 220 * a, 0, 1);
        const b = eob(seg(lt, w('bubur', 30, -0.25), w('bubur', 30, 0.2)));
        if (b > 0) K.bubur(790, 1150, 0.46 * b, { steam: lt });
        const c = eob(seg(lt, w('capek', 30, -0.15), w('capek', 30, 0.2)));
        if (c > 0) K.pill('CAPEK', 310, 480, 38, C.ink, C.red, c);
      } });
    cue(st, 'whoosh'); cue(st + w('capek', 30), 'tock'); cue(st + w('bubur', 30), 'plop'); cue(st, 'room', { dur: 4.5 }); }

  // ══ S20 · buku catatan diserahkan ══════════════════════════════════════
  { const st = cut(31), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S20', at: st, cam: [540, 900], zoom: 0.03, grade: ['#FFC96B', 0.04], note: 'buku catatan meluncur dari kanan ke tengah',
      draw(lt) {
        fillAll('#0B1220');
        const k = eio(seg(lt, w('buku', 31, -0.3), w('buku', 31, 0.3)));
        K.buku(lerp(900, 540, k), 900, 1.1, { lines: [], rot: -0.06 + 0.06 * k });
      } });
    cue(st, 'whoosh'); cue(st + w('buku', 31), 'slide', { dur: 0.5 }); }

  // ══ S21 · halaman dibalik, kalimat sama berulang ═══════════════════════
  { const st = cut(32), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S21', at: st, cam: [540, 900], zoom: 0.04, grade: ['#FFC96B', 0.04], note: 'halaman bertambah: kalimat yang sama berulang',
      draw(lt) {
        fillAll('#0B1220');
        const n = Math.min(6, 2 + Math.floor(eo(seg(lt, w('berulang', 32, -0.25), w('berulang', 32, 0.45))) * 5));
        K.buku(540, 900, 1.32, { repeat: n, repeatText: 'Raka sudah makan belum, ya?', rot: -0.03 });
        const p = eio(seg(lt, w('ditulis', 32, -0.25), w('ditulis', 32, 0.3)));
        if (p > 0) { ctx.save(); ctx.globalAlpha = 0.12 * (1 - p); ctx.fillStyle = '#000'; ctx.fillRect(220, 620, 640, 560); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + w('berulang', 32), 'slide', { dur: 0.6 }); cue(st, 'room', { dur: 4.1 }); }

  // ══ S22 · close-up tulisan: Raka sudah makan belum, ya? ════════════════
  { const st = cut(33), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S22', at: st, cam: [540, 900], zoom: 0.03, grade: ['#FFC96B', 0.04], note: 'close-up tulisan Ibu; garis bawah di "makan"',
      draw(lt) {
        fillAll('#0B1220');
        rr(60, 470, 960, 780, 16); ctx.fillStyle = P.paper; ctx.fill();
        ctx.save(); rr(60, 470, 960, 780, 16); ctx.clip();
        ctx.font = '400 76px "Patrick Hand", Inter'; ctx.fillStyle = P.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        ctx.fillText('Raka sudah makan', 110, 700);
        ctx.fillText('belum, ya?', 110, 830);
        const u = eo(seg(lt, w('makan', 33, -0.15), w('makan', 33, 0.2)));
        if (u > 0) { ctx.fillStyle = C.lamp; ctx.fillRect(110, 730, 570 * u, 12); }
        ctx.restore();
      } });
    cue(st, 'whoosh'); cue(st + w('Raka', 33), 'tock'); cue(st + w('makan', 33), 'pop'); }

  // ══ S23a · Raka menangis; siluet Ibu muncul di "pergi" ═════════════════
  { const st = cut(34), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S23a', at: st, cam: [540, 820], zoom: 0.04, fadeIn: 0.35, flash: 0, note: 'close-up Raka menangis; siluet Ibu samar di "pergi"',
      draw(lt) {
        fillAll('#0A111C');
        const m = eo(seg(lt, w('pergi', 35, -0.35), w('pergi', 35, 0.3)));
        if (m > 0) { ctx.save(); ctx.globalAlpha = 0.16 * m; K.man({ x: 810, y: 1280, s: 0.9, look: 'ibu', mouth: 'smile' }); ctx.restore(); }
        K.stand(190, 1840, 1.0, { look: 'nenek', mouth: 'flat', brow: 0.7, arm: K.ARM.point, light: { side: -1, rim: 0.2 } });
        K.stand(560, 2200, 1.6, { look: 'ojol', light: { side: 1, rim: 0.3 }, tilt: 0.05, slump: 0.55,
          ...K.emo(lt, { mouth: 'flat', brow: 0.5, eyes: 'n' },
            [w('sadar', 34, -0.2), { mouth: 'flat', brow: 0.85, eyes: 'closed' }],
            [w('pergi', 35, -0.2), { mouth: 'flat', brow: 0.95, eyes: 'closed' }]) });
        tears(500, 680, lt, 1); tears(620, 680, lt, 1);
      } });
    cue(st, 'whoosh'); cue(st + w('sadar', 34), 'tock'); cue(st + w('pergi', 35), 'sparkle', { dur: 0.8 }); cue(st, 'room', { dur: 4.6 }); }

  // ══ S23b · Bu Tini menepuk pundak; kasih sayang pindah tangan ══════════
  { const st = cut(36), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S23b', at: st, cam: [540, 820], zoom: 0.04, note: 'dua orang: tangan Bu Tini di pundak Raka; siluet Ibu memudar',
      draw(lt) {
        fillAll('#0A111C');
        const m = 1 - eo(seg(lt, 0, 0.9));
        if (m > 0) { ctx.save(); ctx.globalAlpha = 0.14 * m; K.man({ x: 420, y: 1300, s: 0.9, look: 'ibu', mouth: 'smile' }); ctx.restore(); }
        K.stand(350, 1840, 1.0, { look: 'nenek', light: { side: -1, rim: 0.3 }, lean: -0.22,
          ...K.emo(lt, { mouth: 'flat', brow: 0.6, eyes: 'n' }, [w('orang', 36, -0.2), { mouth: 'smile', brow: 0.35, eyes: 'n' }]) });
        K.stand(780, 1840, 1.0, { look: 'ojol', mouth: 'flat', brow: 0.7, eyes: 'closed', light: { side: 1, rim: 0.3 }, slump: 0.45 });
        const h = eo(seg(lt, w('orang', 36, -0.25), w('orang', 36, 0.2)));
        if (h > 0) { ctx.save(); ctx.globalAlpha = 0.95 * h; ell(650, 1000, 84, 36, C.skin, -0.35); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + w('orang', 36), 'tock'); }

  // ══ S24 · jam 02.00 lagi, HP bergetar ══════════════════════════════════
  { const st = cut(37), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S24', at: st, cam: [540, 820], zoom: 0.03, note: 'kamar: jam 02.00, HP bergetar, notif IBU',
      draw(lt) {
        K.kamarMalam({ bed: false, window: true });
        meja(980);
        clockDigital(290, 350, 0.9, '02.00');
        const buzz = lt > w('bunyi', 37, -0.25) ? Math.sin(lt * 42) * 5 : 0;
        K.phone(540 + buzz, 870, 0.42, { screen: '#0A1220' });
        const a = eob(seg(lt, w('bunyi', 37, -0.25), w('bunyi', 37, 0.2)));
        if (a > 0) notifCard(540, 560, 0.9 * a, 'IBU', 0);
      } });
    cue(st, 'whoosh'); cue(st + w('bunyi', 37), 'pop'); cue(st, 'room', { dur: 2.5 }); cue(st + w('bunyi', 37), 'buzz'); }

  // ══ S25a · nama masih IBU; catatan kosong ══════════════════════════════
  { const st = cut(38), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S25a', at: st, cam: [540, 860], zoom: 0.03, note: 'nama IBU lagi; kolom catatan kosong, bukan untukku',
      draw(lt) {
        fillAll('#080E18');
        const hi = eob(seg(lt, w('sama', 38, -0.25), w('sama', 38, 0.2)));
        K.orderPhone(540, 860, 0.78, { name: 'IBU', nameHi: hi > 0.5, note: '', state: 'new', clock: '02.00',
          noteHi: eob(seg(lt, w('catatannya', 39, -0.25), w('catatannya', 39, 0.2))), cursor: lt > w('catatannya', 39), t: lt });
      } });
    cue(st, 'whoosh'); cue(st + w('sama', 38), 'pop'); cue(st + w('catatannya', 39), 'tock'); }

  // ══ S25b · jangkar klaritas: masih dari hape Ibu ═══════════════════════
  { const st = at('Masih', 39) - 0.08, w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S25b', at: st, cam: [540, 860], zoom: 0.05, note: 'pill DARI HAPE IBU: mekanisme ditegaskan lagi',
      draw(lt) {
        fillAll('#080E18');
        K.orderPhone(540, 860, 0.72, { name: 'IBU', nameHi: true, note: '', state: 'new', clock: '02.00', noteHi: 1, cursor: true, t: lt });
        const hp = eob(seg(lt, 0, 0.3));
        if (hp > 0) K.pill('DARI HAPE IBU', 540, 300, 40, C.ink, C.lamp, hp);
      } });
    cue(st, 'whoosh'); cue(st + w('hape', 39), 'pop'); }

  // ══ S26 · tulisan: Besok temani Bu Tini makan, ya. ═════════════════════
  { const st = cut(40), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S26', at: st, cam: [540, 900], zoom: 0.03, note: 'kertas: catatan terakhir untuk Bu Tini',
      draw(lt) {
        fillAll('#0B1220');
        rr(60, 500, 960, 700, 16); ctx.fillStyle = P.paper; ctx.fill();
        ctx.save(); rr(60, 500, 960, 700, 16); ctx.clip();
        for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(60,70,90,0.10)'; ctx.fillRect(110, 610 + i * 88, 860, 3); }
        const p = eo(seg(lt, w('Besok', 40, -0.25), w('makan', 40, 0.1)));
        ctx.save(); ctx.beginPath(); ctx.rect(100, 520, 880 * p, 660); ctx.clip();
        ctx.font = '400 72px "Patrick Hand", Inter'; ctx.fillStyle = P.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        ctx.fillText('Besok temani', 110, 720);
        ctx.fillText('Bu Tini makan, ya.', 110, 850);
        ctx.restore();
        const u = eo(seg(lt, w('Tini', 40, -0.15), w('Tini', 40, 0.2)));
        if (u > 0) { ctx.fillStyle = C.lamp; ctx.fillRect(110, 862, 330 * u, 12); }
        ctx.restore();
      } });
    cue(st, 'whoosh'); cue(st + w('Besok', 40), 'tock'); cue(st + w('Tini', 40), 'pop'); }

  // ══ S27 · halaman terakhir, tulisan untuk Bu Tini ══════════════════════
  { const st = cut(41), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S27', at: st, cam: [540, 900], zoom: 0.03, note: 'buku halaman terakhir; garis bawah ditarik',
      draw(lt) {
        fillAll('#0B1220');
        K.buku(540, 900, 1.28, { lines: ['Besok temani Bu Tini makan, ya.'], hi: 0, rot: -0.02 });
        const p = eo(seg(lt, w('tulis', 41, -0.25), w('tulis', 41, 0.3)));
        if (p > 0) { ctx.save(); ctx.strokeStyle = C.lamp; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(474, 706); ctx.lineTo(474 + 180 * p, 706); ctx.stroke(); ctx.restore(); }
      } });
    cue(st, 'whoosh'); cue(st + w('tulis', 41), 'slide', { dur: 0.4 }); }

  // ══ S28 · penutup: dua mangkuk, kursi kosong, pertanyaan ═══════════════
  { const st = cut(42), w = (s, ln, o = 0) => at(s, ln) - st + o;
    add({ id: 'S28', at: st, cam: [540, 900], zoom: 0.05, grade: ['#FFC96B', 0.06], fadeIn: 0.5, flash: 0, note: 'dua mangkuk + kursi kosong; siluet Ibu di "orang tuamu"',
      draw(lt) {
        fillAll('#0B1220');
        ctx.fillStyle = '#121B28'; ctx.fillRect(-300, 0, W + 600, 1400);
        ctx.fillStyle = '#0A111C'; ctx.fillRect(-300, 1400, W + 600, 600);
        // jendela malam kanan atas
        rr(800, 220, 230, 300, 10); ctx.fillStyle = '#0A1220'; ctx.fill();
        circle(920, 330, 42, C.moon);
        ctx.fillStyle = '#0A1220'; ctx.fillRect(912, 220, 10, 300); ctx.fillRect(800, 360, 230, 10);
        // lampu gantung + kerucut cahaya
        line([[540, 0], [540, 250]], '#2A3444', 6); circle(540, 280, 34, C.lamp);
        // kursi kosong (di belakang meja)
        const cx = 760, cy = 1080;
        ctx.fillStyle = '#2A3444'; rr(cx - 120, cy - 470, 240, 34, 12); ctx.fill();
        ctx.fillStyle = '#243040'; rr(cx - 120, cy - 436, 240, 220, 14); ctx.fill();
        ctx.fillStyle = '#3A4658'; rr(cx - 132, cy - 216, 264, 36, 10); ctx.fill();
        line([[cx - 112, cy - 180], [cx - 122, cy + 70]], '#1A2433', 16);
        line([[cx + 112, cy - 180], [cx + 122, cy + 70]], '#1A2433', 16);
        // meja + dua mangkuk (menutup kaki kursi)
        rr(80, 1120, 920, 40, 14); ctx.fillStyle = P.wood; ctx.fill();
        ctx.fillStyle = '#0A111C'; ctx.fillRect(80, 1160, 920, 12);
        K.bubur(350, 1080, 0.5, { steam: lt, spoon: 1 });
        K.bubur(760, 1080, 0.5, { steam: 0 });
        // Raka
        K.stand(230, 1840, 0.9, { look: 'ojol', light: { side: 1, rim: 0.35 }, tilt: 0.04, lean: 0.12, slump: 0.15,
          ...K.emo(lt, { mouth: 'flat', brow: 0.3, eyes: 'n' },
            [w('terakhir', 42, -0.2), { mouth: 'flat', brow: 0.5, eyes: 'n' }],
            [w('orang', 42, -0.2), { mouth: 'flat', brow: 0.65, eyes: 'n' }]) });
        // foto Ibu muncul di meja saat "orang tuamu"
        const m = eo(seg(lt, w('orang', 42, -0.25), w('orang', 42, 0.4)));
        if (m > 0) {
          ctx.save(); ctx.globalAlpha = 0.9 * m; ctx.translate(0, (1 - m) * 40);
          K.foto(540, 1010, 0.3, { look: 'ibu', ribbon: false, rot: 0.03 }); ctx.restore();
          ctx.save(); ctx.globalAlpha = 0.12 * m * (0.7 + 0.3 * Math.sin(lt * 2.5)); circle(540, 1010, 200, C.lamp); ctx.restore();
        }
        K.fgFrame(1, 0.8);
      } });
    cue(st, 'whoosh'); cue(st + w('terakhir', 42), 'tock'); cue(st, 'room', { dur: 3.6 }); }

  return { shots: S, cues: CUES };
}
