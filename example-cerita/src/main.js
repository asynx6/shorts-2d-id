// Boot: fonts → script + timing → captions → shots. Then draw(t) renders film time t (pure function of t).
// window.OP is the API tools/capture.mjs drives: ready, bootError, duration(), draw(t), frame(t, q), cues(), shots().
import { W, H, setCtx, ctx, clamp, eo, eio } from './core/lib.js';
import { T, loadTiming } from './core/timing.js';
import { buildCaptions, drawCaption, captionList } from './core/captions.js';
import { buildShots } from './shots.js';

const cv = document.getElementById('cv');
setCtx(cv.getContext('2d'));
const OP = (window.OP = { ready: false });

function draw(t, withCaption = true) {
  t = clamp(t, 0, T.dur - 1e-4);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const S = OP._shots; let i = S.length - 1; while (i > 0 && S[i].at > t) i--;
  const sh = S[i], end = i < S.length - 1 ? S[i + 1].at : T.dur, d = end - sh.at, lt = t - sh.at;
  // mode "cerita": kamera lebih tenang (punch 5%, drift 3.5%), kilatan cut lebih redup.
  const story = OP.script && OP.script.mode === 'cerita';
  // camera: punch-in on the cut + a slow push across the shot ("camera always moving")
  const punchAmt = sh.punch ?? (story ? 0.05 : 0.13);
  const punch = 1 + punchAmt * (1 - eo(clamp(lt / (story ? 0.5 : 0.32))));
  const drift = 1 + (sh.zoom ?? (story ? 0.035 : 0.06)) * eio(clamp(lt / d));
  const [cx, cy] = sh.cam || [540, 900];
  ctx.save(); ctx.translate(cx, cy); ctx.scale(punch * drift, punch * drift); ctx.translate(-cx, -cy);
  sh.draw(lt, d, t);
  ctx.restore();
  ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  // color grade: satu wash datar per shot. Default mode cerita = biru malam tipis.
  const g = sh.grade || (story ? ['#0B1220', 0.08] : null);
  if (g) { ctx.save(); ctx.globalAlpha = g[1]; ctx.fillStyle = g[0]; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  // fade-in dari hitam untuk pergantian babak (mode cerita)
  if (sh.fadeIn && lt < sh.fadeIn) { ctx.save(); ctx.globalAlpha = 1 - lt / sh.fadeIn; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  const flashA = sh.flash ?? (story ? 0.14 : 0.55);
  if (i > 0 && lt < 0.12) { ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = flashA * (1 - lt / 0.12); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  // fade to black at the end only: frame 0 must already show the hook object (no fade-in).
  // closing "loop" = no fade at all, otherwise the last frame is black instead of frame 0.
  const fadeDur = story ? 0.8 : 0.35;
  const fade = OP.script && OP.script.closing === 'loop' ? 1 : clamp((T.dur - t) / fadeDur);
  if (fade < 1) { ctx.fillStyle = '#000'; ctx.globalAlpha = 1 - fade; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  if (withCaption) drawCaption(t);
}

(async () => {
  try {
    await document.fonts.load('900 100px Inter');
    await document.fonts.load('400 40px "Patrick Hand"');
    const script = await (await fetch('script.json', { cache: 'no-store' })).json();
    await loadTiming();
    buildCaptions(script);
    const { shots, cues } = buildShots();
    shots.sort((a, b) => a.at - b.at);
    OP._shots = shots; OP.script = script;
    OP.duration = () => T.dur;
    OP.draw = draw;
    OP.frame = (t, q = 0.92) => { draw(t); return cv.toDataURL('image/jpeg', q); };
    OP.shots = () => shots.map((s, i) => ({ id: s.id, at: +s.at.toFixed(3), end: +(i < shots.length - 1 ? shots[i + 1].at : T.dur).toFixed(3), note: s.note || '' }));
    OP.captions = () => captionList().map((c) => ({ s: +c.s.toFixed(3), e: +c.e.toFixed(3), text: c.words.map((w) => (w.hi ? '*' : '') + w.txt).join(' ') }));
    OP.cues = () => cues.slice().sort((a, b) => a.t - b.t);
    // cover: frame at t without captions + a title band. Used by tools/capture.mjs cover
    OP.cover = (t, title) => {
      draw(t, false);
      ctx.save(); ctx.fillStyle = 'rgba(8,12,20,0.78)'; ctx.fillRect(0, 1060, W, 860); ctx.restore();
      const words = String(title || '').toUpperCase().split(/\s+/).filter(Boolean), lines = []; let cur = '';
      ctx.font = '900 92px Inter';
      for (const w of words) {
        const s = cur ? cur + ' ' + w : w;
        if (ctx.measureText(s).width > 900 && cur) { lines.push(cur); cur = w; } else cur = s;
      }
      if (cur) lines.push(cur);
      ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFD43B'; ctx.strokeStyle = '#1A1A1E'; ctx.lineWidth = 18; ctx.lineJoin = 'round';
      const y0 = 1370 + (lines.length - 1) * 54;
      lines.forEach((ln, i) => { ctx.strokeText(ln, W / 2, y0 + i * 108); ctx.fillText(ln, W / 2, y0 + i * 108); });
      ctx.font = '700 32px Inter'; ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.fillText('CERITA ILUSTRASI', W / 2, 1680);
      ctx.restore();
      return cv.toDataURL('image/jpeg', 0.92);
    };
    OP.ready = true;
    // preview mode (not capture): play in real time, ?t=12.3 to hold a frame
    const q = new URLSearchParams(location.search);
    if (!q.has('capture')) {
      if (q.has('t')) draw(+q.get('t'));
      else {
        const audio = new Audio('data/mix.wav'); let t0 = null;
        const btn = document.getElementById('play'); btn.hidden = false;
        btn.onclick = () => { btn.hidden = true; t0 = performance.now(); audio.currentTime = 0; audio.play().catch(() => {}); };
        const loop = (now) => { const t = t0 == null ? 0 : (now - t0) / 1000; draw(t0 == null ? 0 : t); if (t0 != null && t > T.dur) { t0 = null; btn.hidden = false; } requestAnimationFrame(loop); };
        requestAnimationFrame(loop);
      }
    }
  } catch (e) { OP.bootError = String(e && e.stack || e); console.error(e); }
})();
