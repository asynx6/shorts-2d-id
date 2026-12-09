// Inside Out engine: the COMPONENT ZOO. Every reusable thing on screen lives here.
// All functions draw immediately with the shared ctx, in 1080x1920 canvas pixels unless a scale is given.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll, eo, eob } from './lib.js';

// ═════════════════════════ PROPS ═════════════════════════
/** a piece of gum (pill shape). s = scale (1 = 80x52 px) */
export function gum(x, y, s, rot = 0, sx = 1, sy = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * sx, s * sy);
  rr(-40, -26, 80, 52, 24); ctx.fillStyle = C.gum; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.gumEdge; ctx.stroke();
  ell(-14, -11, 14, 6, C.white, -0.3);
  circle(14, 8, 4, '#E2DCD0'); circle(24, -4, 3, '#E2DCD0'); circle(-4, 10, 3, '#E2DCD0');
  ctx.restore();
}

/** the J-shaped stomach (flat, pink, highlight). s = scale; pulse 0..1 swells it */
function stomachPath() {
  ctx.beginPath(); ctx.moveTo(-30, -110);
  ctx.bezierCurveTo(-30, -40, -120, -20, -100, 50);
  ctx.bezierCurveTo(-80, 120, 40, 120, 90, 60);
  ctx.bezierCurveTo(120, 25, 110, -10, 95, -20);
}
export function stomach(x, y, s, pulse = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  stomachPath(); ctx.strokeStyle = C.pinkDark; ctx.lineWidth = 92 + pulse * 14; ctx.stroke();
  stomachPath(); ctx.strokeStyle = C.pink; ctx.lineWidth = 80 + pulse * 14; ctx.stroke();
  ctx.save(); ctx.translate(-8, -8); stomachPath(); ctx.strokeStyle = C.pinkLight; ctx.globalAlpha = 0.7; ctx.lineWidth = 22; ctx.stroke(); ctx.restore();
  ctx.restore();
}
/** the stomach's top opening in local units (where the esophagus joins), for a stomach drawn at (x, y, s) */
export const stomachTop = (x, y, s) => [x - 30 * s, y - 110 * s];

/** flat heart icon. beat 0..1 scales it up */
export function heart(x, y, s, beat = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + beat * 0.12), s * (1 + beat * 0.12));
  const p = () => { ctx.beginPath(); ctx.moveTo(0, 70); ctx.bezierCurveTo(-150, -20, -90, -130, 0, -60); ctx.bezierCurveTo(90, -130, 150, -20, 0, 70); };
  p(); ctx.fillStyle = C.pinkDark; ctx.fill(); ctx.save(); ctx.translate(-6, -6); ctx.scale(0.92, 0.92); p(); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
  ell(-48, -52, 22, 12, C.pinkLight, -0.6);
  ctx.restore();
}

/** stopwatch. ang = hand angle in radians */
export function stopwatch(x, y, s, ang) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-40, -330, 80, 60, 14); ctx.fillStyle = C.watch; ctx.fill();
  ctx.save(); ctx.rotate(0.75); rr(-22, -300, 44, 46, 10); ctx.fill(); ctx.restore();
  circle(0, 0, 280, C.watch); circle(0, 0, 240, C.white);
  for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * Math.PI / 6); rr(-6, -226, 12, i % 3 === 0 ? 44 : 26, 6); ctx.fillStyle = C.watch; ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.rotate(ang); rr(-9, -200, 18, 220, 9); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
  circle(0, 0, 24, C.watch);
  ctx.restore();
}

/** tear-off calendar card: big number + word under it. Card is 600x680 at s = 1 */
export function calendar(x, y, s, big, small, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-300, -340, 600, 680, 46); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-300, -340, 600, 170, [46, 46, 0, 0]); ctx.fillStyle = C.red; ctx.fill(); ctx.lineWidth = 10; ctx.stroke();
  for (const bx of [-150, 150]) { rr(bx - 18, -390, 36, 100, 18); ctx.fillStyle = C.ink; ctx.fill(); }
  ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = '900 330px Inter'; ctx.fillText(big, 0, 170);
  ctx.font = '900 92px Inter'; ctx.letterSpacing = '4px'; ctx.fillText(small, 0, 285); ctx.letterSpacing = '0px';
  ctx.restore();
}

// ═════════════════════════ GRAPHICS ═════════════════════════
/** dark rounded label ("GUM BASE"). sc animates the pop */
export function pill(text, x, y, size, bg = C.ink, fg = C.white, sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.font = `900 ${size}px Inter`; ctx.letterSpacing = '2px';
  const w = ctx.measureText(text).width + size * 1.1, h = size * 1.6;
  rr(-w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = bg; ctx.fill();
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, size * 0.05);
  ctx.letterSpacing = '0px'; ctx.restore();
}
/** label with a pointer line down to a target point */
export function tag(text, x, y, tx, ty, size = 60, sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(sc); line([[x, y], [tx, ty]], C.ink, 8); ctx.restore();
  pill(text, x, y, size, C.ink, C.white, sc);
}
/** the danger X (red, ink outline). a = alpha */
export function redX(x, y, s, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a; ctx.lineCap = 'round';
  for (const [w, c] of [[96, C.ink], [72, C.red]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(-230, -230); ctx.lineTo(230, 230); ctx.moveTo(230, -230); ctx.lineTo(-230, 230); ctx.stroke(); }
  ctx.restore();
}
/** flat red arrow pointing along ang (radians). len in px */
export function arrow(x, y, len, ang = 0, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalAlpha = a;
  ctx.beginPath(); ctx.moveTo(-len / 2, -28); ctx.lineTo(len / 2 - 110, -28); ctx.lineTo(len / 2 - 110, -80); ctx.lineTo(len / 2, 0);
  ctx.lineTo(len / 2 - 110, 80); ctx.lineTo(len / 2 - 110, 28); ctx.lineTo(-len / 2, 28); ctx.closePath(); ctx.fillStyle = C.red; ctx.fill();
  ctx.restore();
}
/** red warning triangle with "!" */
export function warning(x, y, s) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -130); ctx.lineTo(140, 110); ctx.lineTo(-140, 110); ctx.closePath();
  ctx.lineJoin = 'round'; ctx.lineWidth = 40; ctx.strokeStyle = C.red; ctx.stroke(); ctx.fillStyle = C.red; ctx.fill();
  rr(-14, -60, 28, 110, 14); ctx.fillStyle = C.white; ctx.fill(); circle(0, 82, 17, C.white);
  ctx.restore();
}
/** "enzyme" chomper: pink pac-man. open = mouth angle (rad), flip = face left */
export function chomper(x, y, r, open, flip) {
  ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, open, TAU - open); ctx.closePath(); ctx.fillStyle = C.pink; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = C.pinkDark; ctx.stroke(); circle(r * 0.15, -r * 0.5, r * 0.13, C.ink);
  ctx.restore();
}
/** impact burst (yellow rays) */
export function burst(x, y, s, a) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.strokeStyle = C.yellow; ctx.lineCap = 'round'; ctx.lineWidth = 12;
  for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 30 * s, Math.sin(an) * 30 * s); ctx.lineTo(Math.cos(an) * 80 * s, Math.sin(an) * 80 * s); ctx.stroke(); }
  ctx.restore();
}
/** horizontal speed lines trailing left of (x, y) */
export function speedLines(x, y, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 5; i++) line([[x - 80 - i * 20, y - 60 + i * 30], [x - 260 - i * 40, y - 60 + i * 30]], C.ink, 10); ctx.restore();
}
/** three "shock" strokes around a point (head reaction) */
export function shockLines(x, y, r, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  for (const an of [-2.4, -Math.PI / 2, -0.75]) line([[x + Math.cos(an) * r, y + Math.sin(an) * r], [x + Math.cos(an) * (r + 70), y + Math.sin(an) * (r + 70)]], C.ink, 14);
  ctx.restore();
}

// ═════════════════════════ BACKGROUNDS ═════════════════════════
/** (A) real world: a simple room with a window, framed picture, plant and floor */
export function room() {
  fillAll(C.bg);
  ctx.fillStyle = C.floor; ctx.fillRect(-300, 1560, W + 600, 700);
  rr(600, 230, 360, 440, 22); ctx.fillStyle = C.white; ctx.fill();
  rr(622, 252, 316, 396, 12); ctx.fillStyle = C.sky; ctx.fill();
  ell(720, 360, 70, 30, C.white); ell(770, 345, 50, 34, C.white);
  ctx.fillStyle = C.white; ctx.fillRect(772, 252, 14, 396); ctx.fillRect(622, 442, 316, 14);
  rr(110, 330, 200, 150, 10); ctx.fillStyle = C.ink; ctx.fill(); rr(124, 344, 172, 122, 4); ctx.fillStyle = '#F7D88A'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(124, 466); ctx.lineTo(190, 390); ctx.lineTo(240, 440); ctx.lineTo(270, 410); ctx.lineTo(296, 466); ctx.fillStyle = '#E0956B'; ctx.fill();
  for (const [x, y, r] of [[130, 1170, -0.5], [170, 1140, 0], [210, 1170, 0.5], [150, 1110, -0.2], [195, 1105, 0.25]]) ell(x, y, 26, 62, C.leaf, r);
  rr(110, 1200, 120, 130, 14); ctx.fillStyle = C.pot; ctx.fill();
}
/** ground for every outdoor background: sidewalk slab, kerb, asphalt with road markings */
export function trotoar() {
  ctx.fillStyle = '#BCAD92'; ctx.fillRect(-300, 1240, W + 600, 300);
  ctx.fillStyle = '#A79878'; ctx.fillRect(-300, 1520, W + 600, 26);
  ctx.fillStyle = '#8E9296'; ctx.fillRect(-300, 1546, W + 600, 900);
  for (let i = 0; i < 4; i++) { rr(-140 + i * 340, 1700, 210, 22, 8); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fill(); }
}
/** one shophouse facing the street: body, sign, striped awning, glass window. base sits on y 1240 */
export function ruko(x, w, h, col, shade, name, signBg = C.ink, signFg = C.white) {
  const base = 1240, top = base - h;
  ctx.fillStyle = col; ctx.fillRect(x, top, w, h);
  ctx.fillStyle = shade; ctx.fillRect(x, top, w, 22); ctx.fillRect(x + w - 26, top, 26, h);
  rr(x + 16, top + 32, w - 32, 104, 10); ctx.fillStyle = signBg; ctx.fill();
  ctx.fillStyle = signFg; ctx.font = '900 64px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(name, x + w / 2, top + 86);
  const ay = top + 168;
  for (let i = 0, n = Math.ceil((w - 16) / 52); i < n; i++) { rr(x + 8 + i * 52, ay, 52, 46, 0); ctx.fillStyle = i % 2 ? '#F6F1E6' : C.red; ctx.fill(); }
  rr(x + 8, ay + 46, w - 16, 14, 4); ctx.fillStyle = 'rgba(26,26,30,0.20)'; ctx.fill();
  const wy = ay + 84, wh = base - wy - 26;
  rr(x + 30, wy, w - 60, wh, 8); ctx.fillStyle = '#C7DEE9'; ctx.fill();
  rr(x + 30, wy, w - 60, wh, 8); ctx.strokeStyle = 'rgba(26,26,30,0.32)'; ctx.lineWidth = 6; ctx.stroke();
}
/** (D) outdoor street: sky, a row of shops, sidewalk. Use it when the story can happen outside. */
export function jalan() {
  fillAll('#D9E7EF');
  ruko(-260, 400, 680, '#E7D9C2', '#CFC0A6', 'TOKO', C.ink, C.white);
  ruko(120, 420, 900, '#DFE7EC', '#C6CFD6', 'SEMBAKO', '#2E5E9E', C.white);
  ruko(520, 440, 760, '#EAD9C9', '#D3BFAC', 'BENGKEL', C.ink, C.yellow);
  ruko(940, 460, 840, '#E3E0D2', '#C9C5B4', 'KOPI', '#7A3B2E', C.white);
  trotoar();
}
/** (B) x-ray: navy film with a cyan grid and a sweeping scan line */
export function xray(t) {
  fillAll(C.navy);
  ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.07; ctx.lineWidth = 2;
  for (let x = 0; x <= W; x += 90) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x, H + 300); ctx.stroke(); }
  for (let y = 0; y <= H; y += 90) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  const sy = ((t * 700) % (H + 400)) - 200;
  ctx.globalAlpha = 0.1; ctx.fillStyle = C.cyan; ctx.fillRect(-300, sy, W + 600, 70);
  ctx.globalAlpha = 0.25; ctx.fillRect(-300, sy + 66, W + 600, 6); ctx.globalAlpha = 1;
}
/** (C) inside the stomach: wobbling pink wall, folds, acid pool (acid = 0..1 strength), rising bubbles */
export function insideStomach(t, acid = 1) {
  fillAll(C.stomachBg);
  for (let i = 0; i < 7; i++) circle(rnd(i) * W + Math.sin(t + i) * 20, rnd(i + 9) * H + Math.cos(t * 0.8 + i) * 20, 120 + rnd(i + 3) * 140, C.stomachBgDark);
  ctx.beginPath();
  for (let a = 0; a <= TAU + 0.01; a += 0.05) {
    const r = 1 + 0.035 * Math.sin(3 * a + t * 2) + 0.02 * Math.sin(5 * a - t * 3);
    const x = 540 + 480 * r * Math.cos(a), y = 880 + 660 * r * Math.sin(a); a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath(); ctx.fillStyle = C.pink; ctx.fill();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = C.stomachFold; ctx.lineWidth = 20; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const y0 = 360 + i * 120; ctx.beginPath(); for (let x = 80; x <= 1000; x += 20) { const y = y0 + Math.sin(x * 0.012 + t * 1.5 + i) * 26; x === 80 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
  if (acid > 0) {
    ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 1180 + Math.sin(x * 0.015 + t * 3) * 18); ctx.lineTo(W, H); ctx.closePath();
    ctx.fillStyle = C.yellow; ctx.globalAlpha = 0.55 * acid; ctx.fill(); ctx.globalAlpha = 1;
    for (let i = 0; i < 16; i++) {
      const ph = (t * 0.6 + rnd(i)) % 1; ctx.globalAlpha = 0.85 * (1 - ph) * acid;
      ctx.beginPath(); ctx.arc(120 + rnd(i + 20) * 840 + Math.sin(t * 3 + i) * 12, 1400 - ph * 700, 10 + rnd(i + 5) * 18, 0, TAU);
      ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

// ═════════════════════════ INTESTINE ═════════════════════════
/** serpentine gut path (5 rows) filling the upper screen; returns { pts, at(u) -> [x, y, angle], draw() } */
export function makeGut({ L = 210, R = 870, r = 100, y0 = 320, rows = 5 } = {}) {
  const pts = [];
  for (let y = y0 - 260; y < y0; y += 8) pts.push([L, y]);
  for (let row = 0; row < rows; row++) {
    const y = y0 + row * 2 * r, ltr = row % 2 === 0;
    for (let i = 0; i <= 60; i++) pts.push([ltr ? lerp(L, R, i / 60) : lerp(R, L, i / 60), y]);
    if (row < rows - 1) { const cy = y + r; for (let i = 1; i <= 24; i++) { const k = i / 24, a = ltr ? -Math.PI / 2 + k * Math.PI : -Math.PI / 2 - k * Math.PI; pts.push([(ltr ? R : L) + r * Math.cos(a), cy + r * Math.sin(a)]); } }
  }
  const last = pts[pts.length - 1]; for (let x = last[0]; x < 1250; x += 10) pts.push([x, last[1]]);
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = cum[cum.length - 1];
  const at = (u) => { const d = clamp(u) * len; let i = 1; while (i < cum.length - 1 && cum[i] < d) i++; const a = pts[i - 1], b = pts[i], k = (d - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
  const draw = () => {
    const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const q of pts) ctx.lineTo(q[0], q[1]); };
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    path(); ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.25; ctx.lineWidth = 112; ctx.stroke(); ctx.globalAlpha = 1;
    path(); ctx.strokeStyle = C.pinkDark; ctx.lineWidth = 92; ctx.stroke();
    path(); ctx.strokeStyle = C.pink; ctx.lineWidth = 76; ctx.stroke();
    path(); ctx.strokeStyle = C.pinkLight; ctx.globalAlpha = 0.6; ctx.lineWidth = 22; ctx.stroke(); ctx.globalAlpha = 1;
  };
  return { pts, at, draw };
}
/** a straight gut segment across the screen at y (close-up). Returns nothing; draw blockages on top */
export function gutTube(y, t = 0, width = 300) {
  const tube = () => { ctx.beginPath(); for (let x = -150; x <= 1230; x += 20) { const yy = y + Math.sin(x * 0.006 + t * 0.5) * 20; x === -150 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } };
  ctx.lineCap = 'round';
  tube(); ctx.strokeStyle = C.pinkDark; ctx.lineWidth = width + 30; ctx.stroke();
  tube(); ctx.strokeStyle = C.pink; ctx.lineWidth = width; ctx.stroke();
  tube(); ctx.strokeStyle = C.pinkLight; ctx.globalAlpha = 0.5; ctx.lineWidth = width * 0.2; ctx.stroke(); ctx.globalAlpha = 1;
}

// ═════════════════════════ CHARACTER ═════════════════════════
// One hero: flat man, blue tee, navy pants. Origin = chest centre; at s = 1 he is ~950 px tall (head top -480, feet +620).
// Arm poses are elbow/hand points for the RIGHT arm (the left mirrors). Blend them with armPose(a, b, t).
export const ARM = {
  down: { e: [172, 0], h: [176, 138] },
  mouth: { e: [220, -50], h: [58, -262] },     // hand at the mouth (eating, gasp)
  point: { e: [240, -90], h: [205, -300] },    // index finger up (pass finger: angle)
  wave: { e: [250, -120], h: [300, -330] },
  hip: { e: [250, 20], h: [150, 110] },
  hold: { e: [180, 10], h: [70, -70] },       // dua tangan ke depan, memegang mangkuk/buku di perut
  holdUp: { e: [190, -40], h: [70, -170] },   // dua tangan ke depan, memegang HP di dada
};
export const armPose = (a, b, t) => ({ e: [lerp(a.e[0], b.e[0], t), lerp(a.e[1], b.e[1], t)], h: [lerp(a.h[0], b.h[0], t), lerp(a.h[1], b.h[1], t)] });
/** mouth position in the man's local coords (for things going in / out of the mouth) */
export const MOUTH = [0, -272];
/** points along the food path in local coords: mouth -> throat -> stomach top -> inside stomach */
export const FOOD_PATH = [[0, -262], [0, -200], [-4, -80], [-12, 58]];

function arm(side, pose, finger, xr, P) {
  const sx = side, sh = [140 * sx, -170], e = [pose.e[0] * sx, pose.e[1]], h = [pose.h[0] * sx, pose.h[1]];
  const ang = Math.atan2(h[1] - e[1], h[0] - e[0]);
  if (xr) {
    line([sh, e], C.cyan, 58); line([e, h], C.cyan, 52);
    ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ell(6, 0, 38, 32, C.cyan); ctx.restore();
    if (finger != null) { ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(finger); rr(-15, -90, 30, 88, 15); ctx.fillStyle = C.cyan; ctx.fill(); rr(-10, -85, 20, 78, 10); ctx.fillStyle = C.xnavy; ctx.fill(); line([[0, -76], [0, -10]], C.cyan, 6); ctx.restore(); }
    line([sh, e], C.xnavy, 48); line([e, h], C.xnavy, 42);
    ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ell(6, 0, 33, 27, C.xnavy); for (const k of [-12, 0, 12]) line([[-10, k * 0.8], [28, k]], C.cyan, 6); ctx.restore();
    line([sh, e], C.cyan, 13); circle(e[0], e[1], 11, C.cyan);
    const nx = -(h[1] - e[1]), ny = h[0] - e[0], nl = Math.hypot(nx, ny) || 1, ox = nx / nl * 7, oy = ny / nl * 7;
    line([[e[0] + ox, e[1] + oy], [h[0] + ox, h[1] + oy]], C.cyan, 7); line([[e[0] - ox, e[1] - oy], [h[0] - ox, h[1] - oy]], C.cyan, 7);
    return;
  }
  line([sh, e], P.skin, 50); line([e, h], P.skin, 44);
  circle(e[0], e[1], 23, P.skin);                                      // sendi siku: menutup celah
  circle(sh[0], sh[1], P.body === 'f' ? 18 : 22, P.top);               // sendi bahu: kecil, tidak puff
  line([sh, [lerp(sh[0], e[0], P.sleeve ?? 0.58), lerp(sh[1], e[1], P.sleeve ?? 0.58)]], P.top, 56);  // sleeve
  if (finger != null) { ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(finger); rr(-11, -86, 22, 80, 11); ctx.fillStyle = P.skin; ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ell(6, 0, 34, 28, P.skin); ell(-2, -sx * 22, 15, 10, P.skin, -0.5 * sx); ctx.restore();
}
/** shoulder half-width: men broader, women narrower (P.body 'f') */
function torsoPath(sw = 164) {
  const s = sw / 164;
  ctx.beginPath(); ctx.moveTo(-50, -214);
  ctx.bezierCurveTo(-130 * s, -214, -sw, -196, -sw, -120); ctx.lineTo(-140, 192); ctx.quadraticCurveTo(-138, 210, -120, 210);
  ctx.lineTo(120, 210); ctx.quadraticCurveTo(138, 210, 140, 192); ctx.lineTo(sw, -120); ctx.bezierCurveTo(sw, -196, 130 * s, -214, 50, -214); ctx.closePath();
}
function skeletonTorso(pulse, sw = 164) {
  ctx.save(); torsoPath(sw); ctx.clip();
  ctx.fillStyle = C.xnavy; ctx.fillRect(-170, -220, 340, 440);
  for (let y = -192; y < 200; y += 32) { rr(-14, y, 28, 24, 7); ctx.fillStyle = C.cyan; ctx.globalAlpha = 0.9; ctx.fill(); }
  ctx.globalAlpha = 1; ctx.strokeStyle = C.cyan; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(sd * 22, -186); ctx.quadraticCurveTo(sd * 80, -202, sd * 146, -180); ctx.stroke();
    for (let i = 0; i < 6; i++) { const y = -150 + i * 37; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(sd * 18, y); ctx.quadraticCurveTo(sd * 152, y - 26, sd * 116, y + 56); ctx.stroke(); }
    ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(sd * 72, 232, 74, 46, 0, Math.PI, TAU); ctx.stroke();
  }
  line([[0, -205], [-4, -80]], C.pink, 22);
  stomach(20, 10, 0.8, pulse);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.8; torsoPath(sw); ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
}
function head(o) {
  const P = o.P || CHAR.default, HS = P.hairStyle || 'short';
  ctx.save(); ctx.translate(0, -350);
  const sway = o.still ? 0 : Math.sin(NOW * 1.1 + (o.x || 0) * 0.01) * 0.006;
  o._tilt = (o.tilt || 0) + sway;
  ctx.rotate(o._tilt);
  if (HS === 'long') { // hair mass behind the neck, down past the shoulders
    ctx.beginPath(); ctx.moveTo(-112, -60); ctx.quadraticCurveTo(-150, 40, -128, 150);
    ctx.quadraticCurveTo(-60, 186, 0, 178); ctx.quadraticCurveTo(60, 186, 128, 150);
    ctx.quadraticCurveTo(150, 40, 112, -60); ctx.closePath(); ctx.fillStyle = P.hair; ctx.fill();
  } else if (HS === 'bun') {
    circle(0, -132, 46, P.hair); circle(-4, -128, 20, P.hairHi);
  }
  ell(0, -34, 116, 94, HS === 'bald' ? P.skin : P.hair);
  for (const sd of [-1, 1]) { ell(sd * 104, 14, 22, 28, P.skin); ell(sd * 106, 14, 10, 15, P.skinShade); }
  ell(0, 12, 102, 112, P.skin);
  if (HS !== 'bald') {
  // fringe with side part
  ctx.beginPath(); ctx.moveTo(-104, -6); ctx.quadraticCurveTo(-118, -112, -14, -124); ctx.quadraticCurveTo(96, -132, 112, -26);
  ctx.quadraticCurveTo(92, -70, 40, -74); ctx.quadraticCurveTo(-20, -76, -58, -50); ctx.quadraticCurveTo(-86, -34, -104, -6); ctx.closePath();
  ctx.fillStyle = P.hair; ctx.fill(); rr(-106, -40, 18, 46, 8); ctx.fill(); rr(88, -40, 18, 46, 8); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-60, -98); ctx.quadraticCurveTo(0, -118, 62, -96); ctx.strokeStyle = P.hairHi; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();
  }
  // brows: brow 0..1 raises them; smirk tilts
  const br = (o.brow || 0) * 16, tl = o.smirk ? 1 : 0, fr = o.frown ? 1 : 0;
  ctx.strokeStyle = P.hair; ctx.lineWidth = P.browW || 12;
  ctx.beginPath(); ctx.moveTo(-66, -26 - br - fr * 6); ctx.quadraticCurveTo(-44, -40 - br - tl * 4, -20, -32 - br + tl * 6 + fr * 12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(20, -32 - br - tl * 8 + fr * 12); ctx.quadraticCurveTo(44, -42 - br - tl * 10, 66, -28 - br - tl * 6 - fr * 6); ctx.stroke();
  // eyes: 'n' | 'wide' | 'closed'
  if (o.eyes === 'wide') {
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 40, 6, 24, 27, 0, 0, TAU); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke(); circle(sd * 40, 8, 12, C.ink); circle(sd * 40 + 4, 3, 4, C.white); }
  } else if (o.eyes === 'closed') {
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 40, 2, 13, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.stroke(); }
  } else {
    // look: angka = arah pandang; string = nama preset karakter (lihat CHAR) — jangan jadi NaN.
    const look = typeof o.look === 'number' ? o.look : 0;
    for (const sd of [-1, 1]) { ell(sd * 40 + look * 6, 6, 11, 14, C.ink); circle(sd * 40 + 4 + look * 6, 1, 4, C.white); }
  }
  ctx.beginPath(); ctx.moveTo(4, 26); ctx.quadraticCurveTo(16, 44, 0, 48); ctx.strokeStyle = P.skinShade; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.stroke();
  ctx.globalAlpha = 0.3; for (const sd of [-1, 1]) ell(sd * 62, 46, 20, 12, C.pink); ctx.globalAlpha = 1;
  if (P.lip) { ctx.beginPath(); ctx.moveTo(-18, 72); ctx.quadraticCurveTo(0, 62, 18, 72); ctx.quadraticCurveTo(0, 84, -18, 72); ctx.closePath(); ctx.fillStyle = P.lip; ctx.fill(); }
  // mouth: 'smile' | 'smirk' | 'chew' | 'o' | 'flat' | 'grin'
  const m = o.mouth || 'smile'; ctx.lineCap = 'round'; ctx.strokeStyle = P.mouth; ctx.lineWidth = 8;
  if (m === 'smile') { ctx.beginPath(); ctx.moveTo(-24, 70); ctx.quadraticCurveTo(0, 90, 24, 70); ctx.stroke(); }
  if (m === 'smirk') { ctx.beginPath(); ctx.moveTo(-22, 74); ctx.quadraticCurveTo(8, 88, 32, 64); ctx.stroke(); }
  if (m === 'flat') { ctx.beginPath(); ctx.moveTo(-20, 76); ctx.lineTo(20, 76); ctx.stroke(); }
  if (m === 'chew') ell(0, 76, 18, 4 + 8 * (o.chew || 0), P.mouth);
  if (m === 'o') { ell(0, 80, 20, 27, P.mouth); ell(0, 96, 13, 8, C.pink); }
  if (m === 'grin') { ctx.beginPath(); ctx.moveTo(-34, 66); ctx.quadraticCurveTo(0, 112, 34, 66); ctx.closePath(); ctx.fillStyle = P.mouth; ctx.fill(); rr(-26, 66, 52, 12, 4); ctx.fillStyle = C.white; ctx.fill(); }
  ctx.restore();
}
// ═════════════════════════ CHARACTER PRESETS ═════════════════════════
// One body, many people. Pass `look: 'tukangParkir'` (or any preset below) to man() and it draws that
// person; pass `look: { ...overrides }` to invent one. Every field is optional and falls back to
// CHAR.default, so a preset only names what makes that person different.
//   body: 'm' (broad shoulders) | 'f' (narrow)   hairStyle: 'short' | 'long' | 'bun' | 'bald'
//   top: shirt colour, bottom: trousers/skirt colour, acc: hat / vest / apron / badge / bag colour
export const CHAR = {
  default: { body: 'm', skin: C.skin, skinShade: C.skinShade, hair: C.hair, hairHi: C.hairHi, hairStyle: 'short',
    top: C.shirt, topShade: C.shirtShade, bottom: C.pants, bottomShade: C.pantsShade, mouth: C.mouth, browW: 12 },
  // ── women: narrower shoulders, long hair or bun, lip colour
  wanita: { body: 'f', skin: '#EFC3A8', skinShade: '#DCA98E', hair: '#2B1B14', hairHi: '#4A2E22', hairStyle: 'long', top: C.pink, topShade: C.pinkDark, bottom: '#6E4A7E', bottomShade: '#5A3C68', lip: C.pinkDark },
  ibu: { body: 'f', skin: '#E9BC9E', skinShade: '#D6A284', hair: '#24160F', hairHi: '#43301F', hairStyle: 'bun', top: '#C24B5A', topShade: '#A33A48', bottom: '#7A4E63', bottomShade: '#653E51', lip: C.pinkDark, browW: 9 },
  nenek: { body: 'f', skin: '#E3B79C', skinShade: '#CFA084', hair: '#B9B2AC', hairHi: '#D6D0CA', hairStyle: 'bun', top: '#7E6A8E', topShade: '#685878', bottom: '#5C4A68', bottomShade: '#4C3C57', lip: '#B06B78', browW: 8 },
  // ── men: different build, hair, clothes
  bos: { skin: '#E6B69A', hair: '#2A211C', hairHi: '#463428', top: '#2C3E5C', topShade: '#22314A', bottom: '#1B2333', bottomShade: '#161C29', acc: 'vest' },
  tukangParkir: { skin: '#C98F68', skinShade: '#B27C58', hair: '#1E1712', hairHi: '#33281F', top: '#D9633B', topShade: '#B84E2C', bottom: '#3A4250', acc: 'hat' },
  pedagang: { body: 'f', skin: '#D9A277', skinShade: '#C08B62', hair: '#241A13', hairHi: '#3D2E22', hairStyle: 'bun', top: '#E8E3D6', topShade: '#CCC6B7', bottom: '#6E5B7A', bottomShade: '#5A4964', lip: C.pinkDark, browW: 9, acc: 'apron' },
  petani: { skin: '#B87A52', skinShade: '#A16845', hair: '#1D1610', hairHi: '#31261B', top: '#8DA86B', topShade: '#748D57', bottom: '#4E4234', acc: 'hat' },
  satpam: { skin: '#D8A07A', hair: '#221A14', hairHi: '#3A2C21', top: '#33465E', topShade: '#28384B', bottom: '#2A3546', bottomShade: '#1F2836', acc: 'badge' },
  kurir: { skin: '#DCA67F', hair: '#1F1813', hairHi: '#382A20', top: '#3E9E63', topShade: '#2F7E4E', bottom: '#3A4250', bottomShade: '#2E3541', acc: 'bag' },
  // driver ojol malam: jaket hijau, celana gelap, tas selempang
  ojol: { skin: '#D8A077', skinShade: '#C08A62', hair: '#1C1511', hairHi: '#33261C', top: '#2E9E5B', topShade: '#1F7343', bottom: '#2A3444', bottomShade: '#1F2836', acc: 'bag' },
};

/** body accessories: drawn with the torso, under the head */
function accBody(kind, P, o) {
  if (!kind) return;
  if (kind === 'vest') { // open jacket panels over the shirt
    ctx.save(); torsoPath(o._sw); ctx.clip();
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(sd * 52, -218); ctx.lineTo(sd * 152, -200); ctx.lineTo(sd * 154, 214);
      ctx.lineTo(sd * 74, 214); ctx.lineTo(sd * 92, 0); ctx.closePath(); ctx.fillStyle = P.topShade; ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = P.top; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-52, -214); ctx.lineTo(-92, 0); ctx.lineTo(-74, 214); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(52, -214); ctx.lineTo(92, 0); ctx.lineTo(74, 214); ctx.stroke();
  }
  if (kind === 'apron') { // strap + waist apron, not a full bib
    ctx.strokeStyle = '#F6F1E6'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-64, -206); ctx.lineTo(0, -120); ctx.lineTo(64, -206); ctx.stroke();
    ctx.save(); torsoPath(o._sw); ctx.clip();
    rr(-110, 30, 220, 190, 18); ctx.fillStyle = '#F6F1E6'; ctx.fill();
    ctx.restore();
  }
  if (kind === 'badge') { rr(-104, -186, 34, 44, 6); ctx.fillStyle = C.yellow; ctx.fill(); line([[-87, -180], [-87, -148]], C.ink, 3); }
  if (kind === 'bag') { // courier strap across the chest + small parcel at the hip
    ctx.strokeStyle = '#2F7E4E'; ctx.lineWidth = 20; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-118, -196); ctx.lineTo(104, 150); ctx.stroke();
    rr(70, 128, 96, 78, 10); ctx.fillStyle = '#C98B52'; ctx.fill();
    rr(70, 160, 96, 14, 4); ctx.fillStyle = '#A9713E'; ctx.fill();
  }
}
/** head accessories: drawn after the head so they sit on top */
function accHead(kind, P) {
  if (kind !== 'hat') return;
  // -422: brim jatuh di global -396..-436, tepat di atas alis (-382) dan tidak menutup mata (-344).
  ctx.save(); ctx.translate(0, -422);
  ctx.beginPath(); ctx.moveTo(-124, 6); ctx.quadraticCurveTo(0, 46, 124, 6); ctx.quadraticCurveTo(0, 30, -124, 6); ctx.closePath();
  ctx.fillStyle = P.topShade; ctx.fill();                       // brim
  ctx.beginPath(); ctx.moveTo(-96, 8); ctx.quadraticCurveTo(-96, -74, 0, -78); ctx.quadraticCurveTo(96, -74, 96, 8); ctx.closePath();
  ctx.fillStyle = P.top; ctx.fill();                             // crown
  rr(-96, -8, 192, 22, 8); ctx.fillStyle = C.ink; ctx.globalAlpha = 0.22; ctx.fill(); ctx.globalAlpha = 1;
  ctx.restore();
}
// film time of the frame being drawn; shots.js sets it in its `add` wrapper (K.setNow(t)).
export let NOW = 0;
export const setNow = (t) => (NOW = t);

/** foreground frame: tepi gelap di kiri/kanan + bar tipis atas, untuk kedalaman. side = 1 kanan, -1 kiri */
export function fgFrame(side = 1, a = 0.9) {
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#04070D';
  ctx.fillRect(side > 0 ? W - 90 : -300, -300, 390, H + 600);
  ctx.fillRect(-300, 0, W + 600, 44);
  ctx.restore();
}

/** bayangan lantai datar di bawah karakter. fy = garis kaki */
export function shadow(x, fy, s = 1, a = 0.3) {
  ctx.save(); ctx.globalAlpha = a; ell(x, fy + 10 * s, 200 * s, 36 * s, '#04070D'); ctx.restore();
}
/** rim light hangat di tepi kepala: glow lembut + highlight pendek di atas, bukan lingkaran penuh.
 *  side = 1 (kanan) atau -1 (kiri) */
export function rim(x, headY, s = 1, side = 1, a = 0.42) {
  ctx.save(); ctx.lineCap = 'round';
  // specular pendek di mahkota rambut, mengikuti lengkung kepala. Tanpa halo/busur penuh.
  ctx.globalAlpha = a * 0.7; ctx.strokeStyle = C.lamp; ctx.lineWidth = 8 * s;
  const a0 = side > 0 ? -1.35 : Math.PI - 1.05, a1 = side > 0 ? -0.75 : Math.PI + 0.35;
  ctx.beginPath(); ctx.arc(x + side * 4 * s, headY, 104 * s, a0, a1); ctx.stroke();
  ctx.restore();
}
/** air mata yang menempel di mata: posisi dihitung dari rotasi tubuh + tilt kepala.
 *  Pakai: const raka = K.stand(...); K.tears(raka, lt, 1); */
export function tears(o, t = NOW, a = 1) {
  if (!o) return;
  const s = o.s || 1, rot = o._rot || 0, tilt = o._tilt || 0, ang = rot + tilt;
  const hx = o.x + Math.sin(rot) * 530 * s;
  const hy = o.y + (180 - Math.cos(rot) * 530) * s;
  for (const side of [-1, 1]) {
    const ox = side * 40, oy = 20;                       // kelopak bawah mata (mata di ±40, 6)
    const ex = hx + (ox * Math.cos(ang) - oy * Math.sin(ang)) * s;
    const ey = hy + (ox * Math.sin(ang) + oy * Math.cos(ang)) * s;
    for (let i = 0; i < 2; i++) {
      const k = (t * 0.5 + i * 0.45 + (side > 0 ? 0.18 : 0)) % 1;
      ctx.save(); ctx.globalAlpha = a * (1 - k) * 0.9;
      ell(ex + Math.sin(k * 6 + side) * 3 * s, ey + k * 95 * s, 5 * s, 9 * s, '#BFE3F2');
      ctx.restore();
    }
  }
}

/** stand(x, fy, s, o) = K.man with the FEET on fy (not the chest origin). fy 1780-1840 keeps the
 *  face above the caption band; eyes blink on a ~3 s cycle with a phase per x, so the face is alive.
 *  emo(lt, base, ...steps) = expression that reacts: emo(lt, { mouth: 'smile' }, [w('tidak'), { mouth: 'flat', brow: 0.6 }]) */
export function stand(x, fy, s, o = {}) {
  return man({ x, y: fy - 620 * s, s,
    ...(((NOW + x * 0.013) % 3.1) < 0.11 ? { eyes: 'closed' } : {}), ...o });
}
/** sit(x, seatY, s, o) = K.man duduk, pinggul di seatY. Kaki depan, shin turun. */
export function sit(x, seatY, s, o = {}) {
  return man({ x, y: seatY - 180 * s, s, legs: 'sit',
    ...(((NOW + x * 0.013) % 3.1) < 0.11 ? { eyes: 'closed' } : {}), ...o });
}
export function emo(lt, base, ...steps) {
  const o = { ...base };
  for (const [at, ex] of steps) if (lt >= at) Object.assign(o, ex);
  return o;
}
/** legs: 'stand' (default) · 'sit' (thighs out, shins down) · 'walk' (subtle alternating lift).
 *  X-ray legs stay as before. Semua varian berakhir di kaki y 620 supaya `stand`/`sit` konsisten. */
function drawLegs(o, P, XR) {
  if (XR) {
    for (const x of [-128, 6]) {
      rr(x, 180, 122, 440, 40); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
      const cx = x + 61; line([[cx, 200], [cx, 380]], C.cyan, 16); circle(cx, 400, 20, C.cyan); line([[cx - 9, 420], [cx - 9, 600]], C.cyan, 8); line([[cx + 9, 420], [cx + 9, 600]], C.cyan, 8);
    }
    return;
  }
  const kind = o.legs || 'stand';
  if (kind === 'sit') {
    // paha keluar, shin turun, kaki di y 622
    rr(-236, 168, 196, 92, 40); ctx.fillStyle = P.bottom; ctx.fill();
    rr(40, 168, 196, 92, 40); ctx.fill();
    rr(-246, 228, 104, 392, 40); ctx.fillStyle = P.bottom; ctx.fill();
    rr(142, 228, 104, 392, 40); ctx.fill();
    rr(-246, 228, 34, 392, [0, 0, 0, 26]); ctx.fillStyle = P.bottomShade; ctx.fill();
    rr(212, 228, 34, 392, [0, 0, 0, 26]); ctx.fillStyle = P.bottomShade; ctx.fill();
    ell(-194, 622, 76, 28, P.bottomShade); ell(194, 622, 76, 28, P.bottomShade);
    return;
  }
  if (kind === 'walk') {
    const ph = Math.sin(NOW * 5.2 + (o.x || 0) * 0.01);
    const lL = Math.max(0, ph) * 16, lR = Math.max(0, -ph) * 16;
    ctx.save(); ctx.translate(-61, 180 - lL);
    rr(-61, 0, 122, 440, 40); ctx.fillStyle = P.bottom; ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(67, 180 - lR);
    rr(-61, 0, 122, 440, 40); ctx.fillStyle = P.bottom; ctx.fill();
    rr(-28, 0, 40, 440, [0, 0, 0, 30]); ctx.fillStyle = P.bottomShade; ctx.fill(); ctx.restore();
    return;
  }
  // stand (default): sama persis dengan rig lama
  rr(-128, 180, 122, 440, 40); ctx.fillStyle = P.bottom; ctx.fill(); rr(6, 180, 122, 440, 40); ctx.fill();
  rr(6, 180, 40, 440, [0, 0, 0, 30]); ctx.fillStyle = P.bottomShade; ctx.fill();
}
/**
 * The hero. o = { x, y, s, look (preset name | overrides), arm (pose), armL, finger (rad or null),
 *   eyes ('n'|'wide'|'closed'), mouth ('smile'|'smirk'|'chew'|'o'|'flat'|'grin'), chew, brow, smirk, frown,
 *   look (-1..1), xray (whole body becomes x-ray, head stays normal), pulse (stomach swell 0..1),
 *   slump (0..1, condong depan), lean (-1..1, miring), legs ('stand'|'sit'|'walk'), tilt (rad, kepala),
 *   holding: drawFn(x, y) drawn at the right hand, inside: [x, y, rot] a gum drawn inside the body }
 *   Arm pose tambahan: ARM.hold (dua tangan di perut) · ARM.holdUp (dua tangan di dada).
 */
export function man(o) {
  const s = o.s || 1, XR = !!o.xray;
  // preset HARUS di-merge dengan default: tanpa itu preset yang tidak menyebut `bottom` menggambar kaki
  // dengan fillStyle/alpha sisa (kaki tembus pandang / hilang).
  const P = typeof o.look === 'string' ? { ...CHAR.default, ...(CHAR[o.look] || {}) } : { ...CHAR.default, ...(o.look || {}) };
  const sw = (P.body === 'f' ? 136 : 164);
  o.P = P; o._sw = sw;
  const rot = (o.slump || 0) * 0.30 + (o.lean || 0) * 0.14;
  o._rot = rot;
  // lighting pass: bayangan lantai + rim hangat, digambar SEBELUM karakter (jadi di belakangnya).
  // Posisi kepala ikut rotasi tubuh, supaya rim tidak tertinggal saat karakter condong.
  if (o.light) {
    const L = typeof o.light === 'object' ? o.light : {};
    shadow(o.x, o.y + 620 * s, s, L.shadow == null ? 0.3 : L.shadow);
    const hx = o.x + Math.sin(rot) * 530 * s;
    const hy = o.y + (180 - Math.cos(rot) * 530) * s;
    rim(hx, hy, s, L.side == null ? 1 : L.side, L.rim == null ? 0.42 : L.rim);
  }
  // napas: gerak vertikal 2 px, cukup untuk membuat frame terasa hidup
  const br = (o.still || o.breath === false) ? 0 : Math.sin(NOW * 2.1 + o.x * 0.01) * 2.2;
  ctx.save(); ctx.translate(o.x, o.y + br); ctx.scale(s, s);
  drawLegs(o, P, XR);
  // rotasi tubuh bagian atas di sekitar pinggul: slump (condong depan) + lean (miring)
  ctx.save();
  if (rot) { ctx.translate(0, 180); ctx.rotate(rot); ctx.translate(0, -180 + (o.slump || 0) * 10); }
  rr(-36, -250, 72, 60, 20); ctx.fillStyle = XR ? C.xnavy : P.skin; ctx.fill();
  if (XR) for (let y = -246; y < -200; y += 22) { rr(-13, y, 26, 16, 6); ctx.fillStyle = C.cyan; ctx.fill(); }
  if (XR) skeletonTorso(o.pulse || 0, sw);
  else {
    torsoPath(sw); ctx.fillStyle = P.top; ctx.fill();
    ctx.save(); torsoPath(sw); ctx.clip(); ctx.beginPath(); ctx.moveTo(95, -220); ctx.quadraticCurveTo(70, 0, 100, 220); ctx.lineTo(200, 220); ctx.lineTo(200, -220); ctx.closePath(); ctx.fillStyle = P.topShade; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, -214, 46, 26, 0, 0, Math.PI); ctx.fillStyle = P.skin; ctx.fill(); ctx.strokeStyle = P.topShade; ctx.lineWidth = 12; ctx.stroke();
    accBody(P.acc, P, o);
  }
  head(o);
  accHead(P.acc, P);
  // kedua lengan digambar setelah torso + kepala: simetris, dan tangan yang terangkat ada di depan
  arm(-1, o.armL || ARM.down, null, XR, P);
  const ra = o.arm || ARM.down;
  arm(1, ra, o.finger ?? null, XR, P);
  if (o.holding) o.holding(ra.h[0] - 34, ra.h[1] - 14);
  if (o.inside) gum(o.inside[0], o.inside[1], 0.5, o.inside[2] || 0);
  ctx.restore();
  ctx.restore();
  return o;   // dipakai K.tears(o): posisi mata ikut rotasi tubuh + tilt kepala
}
// ═════════════════════════ PHONE + CHAT ═════════════════════════
// A real phone on screen, not a grey rectangle. Everything a viewer checks without thinking is drawn:
// status bar, app bar, bubbles with tails and times, read ticks, input field, send button, keyboard.
//   phone(x, y, s, o) — o = { draw(sx, sy, sw, sh), body, screen }
//   waChat(x, y, s, o) — o = { title, sub, msgs: [{from, text, time, seen, at}], input, typing, at, unread,
//                             notif: {title, text, at} }
// `at` (0..1) reveals a message: 0 = not there yet, 1 = fully in.
const WA = { bar: '#075E54', barDark: '#054C44', accent: '#25D366', out: '#DCF8C6', in: '#FFFFFF',
  chatBg: '#ECE5DD', text: '#111B21', sub: '#667781', tick: '#53BDEB', screen: '#F4F1EA' };

export function phone(x, y, s, o = {}) {
  const Wp = 600, Hp = 1220, w2 = Wp / 2, h2 = Hp / 2;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-w2 - 8, -h2 - 8, Wp + 16, Hp + 16, 88); ctx.fillStyle = o.body || '#121214'; ctx.fill();   // shell
  rr(-w2, -h2, Wp, Hp, 78); ctx.fillStyle = o.body || '#1F1F23'; ctx.fill();                       // bezel
  const sx0 = -w2 + 20, sy0 = -h2 + 20, sw = Wp - 40, sh = Hp - 40;
  ctx.save(); rr(sx0, sy0, sw, sh, 58); ctx.clip();
  ctx.fillStyle = o.screen || WA.screen; ctx.fillRect(sx0, sy0, sw, sh);
  if (o.draw) o.draw(sx0, sy0, sw, sh);
  ctx.restore();
  rr(-72, -h2 + 26, 144, 36, 18); ctx.fillStyle = '#0B0B0C'; ctx.fill();                            // notch
  for (const [by, bh] of [[-380, 90], [-270, 60]]) { rr(w2 - 4, by, 8, bh, 4); ctx.fillStyle = '#3A3A40'; ctx.fill(); } // side keys
  ctx.restore();
}

/** status bar: clock, signal, wifi, battery */
function statusBar(sx, sy, sw, dark, clock = '21.04') {
  const c = dark ? '#FFFFFF' : '#111B21';
  ctx.save(); ctx.font = '700 26px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = c; ctx.fillText(clock, sx + 44, sy + 44);
  ctx.textAlign = 'right'; ctx.fillText('4G', sx + sw - 116, sy + 44);
  for (let i = 0; i < 4; i++) { const h = 8 + i * 6; rr(sx + sw - 104 + i * 12, sy + 48 - h, 8, h, 2); ctx.fillStyle = c; ctx.fill(); }
  ctx.beginPath(); ctx.arc(sx + sw - 118, sy + 44, 13, Math.PI * 1.25, Math.PI * 1.75); ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.stroke();
  rr(sx + sw - 78, sy + 32, 44, 24, 6); ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.stroke();
  rr(sx + sw - 74, sy + 36, 30, 16, 3); ctx.fillStyle = c; ctx.fill();
  ctx.restore();
}

/** one chat bubble with tail; y = top of the bubble, returns height drawn */
function bubble(x, y, maxW, text, mine, time, seen, a) {
  ctx.save(); ctx.globalAlpha = a;
  ctx.font = '500 30px Inter';
  const pad = 22, tw = Math.min(maxW - pad * 2 - 12, ctx.measureText(text).width);
  const lines = []; let cur = '';
  for (const word of text.split(' ')) {
    const t = cur ? cur + ' ' + word : word;
    if (ctx.measureText(t).width > tw && cur) { lines.push(cur); cur = word; } else cur = t;
  }
  if (cur) lines.push(cur);
  const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + pad * 2 + 10;
  const h = lines.length * 40 + 46;
  const bx = mine ? x + maxW - w : x;
  rr(bx, y, w, h, 16); ctx.fillStyle = mine ? WA.out : WA.in; ctx.fill();
  ctx.beginPath(); ctx.moveTo(mine ? bx + w - 2 : bx + 2, y + 2);
  ctx.lineTo(mine ? bx + w + 18 : bx - 18, y); ctx.lineTo(mine ? bx + w - 2 : bx + 2, y + 26); ctx.closePath();
  ctx.fillStyle = mine ? WA.out : WA.in; ctx.fill();
  ctx.fillStyle = WA.text; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  lines.forEach((l, i) => ctx.fillText(l, bx + pad, y + 20 + i * 40));
  ctx.font = '400 21px Inter'; ctx.fillStyle = WA.sub; ctx.textAlign = 'right';
  ctx.fillText(time, bx + w - (mine ? 58 : 14), y + h - 34);
  if (mine) { // read ticks
    const tx = bx + w - 44, ty = y + h - 24;
    ctx.strokeStyle = seen ? WA.tick : WA.sub; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (const o of [0, 8]) { ctx.beginPath(); ctx.moveTo(tx + o, ty); ctx.lineTo(tx + o + 5, ty + 6); ctx.lineTo(tx + o + 14, ty - 8); ctx.stroke(); }
  }
  ctx.restore();
  return h;
}

export function waChat(x, y, s, o = {}) {
  const msgs = o.msgs || [], at = o.at == null ? 1 : o.at;
  phone(x, y, s, {
    draw(sx, sy, sw, sh) {
      const hdr = 132, inp = 86, kb = o.keyboard ? 300 : 0;
      // app bar
      ctx.fillStyle = WA.bar; ctx.fillRect(sx, sy, sw, hdr);
      statusBar(sx, sy, sw, true);
      ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(sx + 56, sy + 96); ctx.lineTo(sx + 30, sy + 76); ctx.lineTo(sx + 56, sy + 56); ctx.stroke(); ctx.restore();
      circle(sx + 118, sy + 76, 34, '#4FA3A0'); ctx.save(); ctx.fillStyle = '#FFF'; ctx.font = '900 30px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText((o.title || 'G').trim()[0].toUpperCase(), sx + 118, sy + 78); ctx.restore();
      ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFF'; ctx.font = '700 34px Inter';
      ctx.fillText(o.title || 'Grup', sx + 168, sy + 64); ctx.font = '400 24px Inter'; ctx.fillStyle = '#C8E6E4';
      ctx.fillText(o.sub || '', sx + 168, sy + 96); ctx.restore();
      // chat area
      const top = sy + hdr, bottom = sy + sh - inp - kb;
      ctx.save(); ctx.beginPath(); ctx.rect(sx, top, sw, bottom - top); ctx.clip();
      ctx.translate(0, -(o.scroll || 0));
      let cy = top + 26;
      const maxW = sw - 150;
      const shown = msgs.filter((m) => (m.at == null ? 1 : m.at) > 0);
      const last = shown.length - 1;
      for (let i = 0; i < shown.length; i++) {
        const m = shown[i], a = clamp(m.at == null ? 1 : m.at);
        if (i === 0 || m.day) {
          const t = m.day || 'HARI INI';
          ctx.save(); ctx.font = '700 20px Inter'; const tw = ctx.measureText(t).width;
          rr(sx + sw / 2 - tw / 2 - 16, cy, tw + 32, 36, 8); ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = 0.9 * a; ctx.fill();
          ctx.globalAlpha = a; ctx.fillStyle = WA.sub; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, sx + sw / 2, cy + 19); ctx.restore();
          cy += 54;
        }
        const h = bubble(sx + 20, cy - (1 - eo(a)) * 40, maxW, m.text, m.from === 'me', m.time || '', m.seen, a);
        cy += h + 14;
      }
      // typing indicator under the last message
      if (o.typing) {
        const w = 138;
        rr(sx + 20, cy, w, 62, 16); ctx.fillStyle = WA.in; ctx.fill();
        for (let i = 0; i < 3; i++) {
          const b = 0.5 + 0.5 * Math.sin((o.t || 0) * 7 + i * 0.9);
          circle(sx + 50 + i * 34, cy + 31, 9, '#9AA3A8'); ctx.globalAlpha = 0.35 + 0.65 * b; ctx.beginPath(); ctx.arc(sx + 50 + i * 34, cy + 31, 9, 0, TAU); ctx.fillStyle = '#6E7A80'; ctx.fill(); ctx.globalAlpha = 1;
        }
      }
      // unread badge floating bottom-right of the chat
      if (o.unread) { circle(sx + sw - 64, bottom - 64, 30, WA.accent); ctx.save(); ctx.fillStyle = '#FFF'; ctx.font = '900 32px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(o.unread), sx + sw - 64, bottom - 62); ctx.restore(); }
      ctx.restore();
      // input bar
      const iy = bottom, iw = sw - 150;
      rr(sx + 16, iy + 12, iw, 62, 31); ctx.fillStyle = '#FFFFFF'; ctx.fill();
      ctx.save(); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      if (o.input) { ctx.fillStyle = WA.text; ctx.font = '500 28px Inter'; ctx.fillText(o.input, sx + 44, iy + 44); }
      else { ctx.fillStyle = WA.sub; ctx.font = '400 26px Inter'; ctx.fillText('Ketik pesan', sx + 44, iy + 44); }
      // attach + mic glyphs when nothing typed
      if (!o.input) {
        ctx.strokeStyle = WA.sub; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(sx + iw - 34, iy + 43); ctx.lineTo(sx + iw - 6, iy + 43); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(sx + iw - 20, iy + 30); ctx.lineTo(sx + iw - 20, iy + 56); ctx.stroke();
      }
      ctx.restore();
      // send button
      if (o.send) {
        const p = o.send, k = eob(clamp(p));
        ctx.save(); ctx.translate(sx + sw - 66, iy + 44); ctx.scale(k, k);
        circle(0, 0, 38, WA.accent);
        ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(18, 0); ctx.moveTo(6, -12); ctx.lineTo(18, 0); ctx.lineTo(6, 12);
        ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
        ctx.restore();
      } else {
        circle(sx + sw - 66, iy + 44, 34, WA.sub); ctx.save(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sx + sw - 66, iy + 28); ctx.lineTo(sx + sw - 66, iy + 58); ctx.stroke(); ctx.restore();
      }
      // keyboard
      if (o.keyboard) {
        const ky = bottom + inp;
        ctx.fillStyle = '#D1D5DB'; ctx.fillRect(sx, ky, sw, kb);
        const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
        ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '600 26px Inter';
        rows.forEach((row, r) => {
          const kw = 52, gap = (sw - 40 - row.length * kw) / (row.length - 1);
          row.split('').forEach((ch, i) => {
            const kx = sx + 20 + i * (kw + gap) + r * 12, yy = ky + 34 + r * 82;
            rr(kx, yy, kw, 66, 10); ctx.fillStyle = '#F9FAFB'; ctx.fill();
            ctx.fillStyle = '#374151'; ctx.fillText(ch, kx + kw / 2, yy + 34);
          });
        });
        rr(sx + 40, ky + 280, 180, 62, 10); ctx.fillStyle = '#F9FAFB'; ctx.fill();
        rr(sx + sw - 220, ky + 280, 180, 62, 10); ctx.fillStyle = WA.accent; ctx.fill();
        ctx.fillStyle = '#374151'; ctx.font = '600 24px Inter'; ctx.fillText('123', sx + 130, ky + 312);
        ctx.fillStyle = '#FFF'; ctx.fillText('kirim', sx + sw - 130, ky + 312);
        ctx.restore();
      }
      // notification banner sliding over the top
      if (o.notif && o.notif.at > 0) {
        const k = eo(clamp(o.notif.at));
        ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * -120);
        rr(sx + 18, sy + 18, sw - 36, 118, 26); ctx.fillStyle = 'rgba(20,20,24,0.94)'; ctx.fill();
        circle(sx + 74, sy + 77, 30, WA.accent); ctx.save(); ctx.fillStyle = '#FFF'; ctx.font = '900 28px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('WA', sx + 74, sy + 78); ctx.restore();
        ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFF'; ctx.font = '700 28px Inter';
        ctx.fillText(o.notif.title, sx + 118, sy + 62); ctx.font = '400 24px Inter'; ctx.fillStyle = '#D1D5DB';
        ctx.fillText(o.notif.text, sx + 118, sy + 98); ctx.restore();
        ctx.restore();
      }
    },
  });
}

/** follow FOOD_PATH: u 0..1 → [x, y] in the man's local coords */
export function foodAt(u) {
  const P = FOOD_PATH, n = P.length - 1, k = clamp(u) * n, i = Math.min(n - 1, Math.floor(k)), f = k - i;
  return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)];
}

// ═════════════════════════ NARRATIVE KIT · mode "cerita" ═════════════════════════
// Malam, jalan, rumah, HP order, bubur, buku, motor, foto. Semua flat: cahaya = bentuk
// transparan datar, tanpa gradient atau blur. Dipakai example-cerita.

/** langit malam: bulan, bintang, silhouette atap. o = { bg, roofs, moon, stars } */
export function night(t = 0, o = {}) {
  fillAll(o.bg || C.night);
  if (o.moon !== false) {
    ctx.save(); ctx.globalAlpha = 0.08; circle(858, 292, 190, C.moon); ctx.restore();
    circle(858, 292, 86, C.moon);
    circle(828, 266, 13, '#D8D1BC'); circle(890, 322, 19, '#D8D1BC'); circle(872, 244, 8, '#D8D1BC');
  }
  if (o.stars !== false) for (let i = 0; i < 22; i++) {
    const x = rnd(i + 2) * W, y = 70 + rnd(i + 40) * 700;
    ctx.save(); ctx.globalAlpha = 0.16 + 0.42 * Math.abs(Math.sin(t * 0.6 + i * 1.7));
    circle(x, y, 1.5 + rnd(i + 9) * 2.2, C.moon); ctx.restore();
  }
  if (o.roofs !== false) {
    ctx.fillStyle = C.nightDeep; ctx.beginPath(); ctx.moveTo(-300, 1010);
    for (let i = 0; i < 10; i++) {
      const x = -300 + i * 160, h = 90 + rnd(i + 5) * 190;
      ctx.lineTo(x, 1010 - h); ctx.lineTo(x + 130, 1010 - h); ctx.lineTo(x + 130, 1010);
    }
    ctx.lineTo(W + 300, 1010); ctx.lineTo(W + 300, H + 300); ctx.lineTo(-300, H + 300); ctx.closePath(); ctx.fill();
  }
}

/** tiang lampu jalan + kerucut cahaya. base = y tanah */
export function lampJalan(x, base, h, a = 1) {
  ctx.fillStyle = C.concreteHi; ctx.fillRect(x - 10, base - h, 20, h);
  ctx.fillStyle = C.concreteHi; ctx.fillRect(x - 10, base - h, 160, 16);
  circle(x + 150, base - h + 18, 24, C.lamp);
  ctx.save(); ctx.globalAlpha = 0.10 * a; ctx.fillStyle = C.lamp;
  ctx.beginPath(); ctx.moveTo(x + 150, base - h + 18); ctx.lineTo(x - 30, base); ctx.lineTo(x + 330, base); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.14 * a; circle(x + 150, base - h + 18, 62, C.lamp); ctx.restore();
}

/** jalan malam: deret ruko gelap, aspal, lampu. o = { lamps, lampA, wet } */
export function jalanMalam(t = 0, o = {}) {
  night(t, { roofs: false });
  for (let i = 0; i < 5; i++) {
    const x = -280 + i * 320, w = 330, h = 600 + rnd(i + 11) * 220, top = 1010 - h;
    ctx.fillStyle = i % 2 ? '#111A29' : '#0E1624'; ctx.fillRect(x, top, w, h);
    ctx.fillStyle = '#0A111C'; ctx.fillRect(x, top, w, 22);
    if (i === 2 || i === 4) { ctx.fillStyle = 'rgba(255,201,107,0.14)'; ctx.fillRect(x + 60, top + 170, 100, 120); }
  }
  ctx.fillStyle = '#141C28'; ctx.fillRect(-300, 1240, W + 600, 700);
  ctx.fillStyle = '#0F1621'; ctx.fillRect(-300, 1240, W + 600, 24);
  for (let i = 0; i < 4; i++) { rr(-140 + i * 340, 1640, 210, 20, 8); ctx.fillStyle = 'rgba(255,255,255,0.32)'; ctx.fill(); }
  const n = o.lamps == null ? 2 : o.lamps;
  for (let i = 0; i < n; i++) lampJalan(120 + i * 560, 1240, 720, o.lampA == null ? 1 : o.lampA);
}

/** kamar malam: dinding, jendela bulan, kasur. Meja digambar shot. */
export function kamarMalam(o = {}) {
  fillAll('#0D1624');
  ctx.fillStyle = '#101B2B'; ctx.fillRect(-300, 0, W + 600, 1240);
  if (o.window !== false) {
    rr(610, 210, 400, 470, 14); ctx.fillStyle = '#0A1220'; ctx.fill();
    rr(630, 230, 360, 430, 10); ctx.fillStyle = '#122238'; ctx.fill();
    circle(812, 372, 58, C.moon);
    ctx.fillStyle = '#0A1220'; ctx.fillRect(802, 230, 12, 430); ctx.fillRect(630, 430, 360, 12);
    ctx.save(); ctx.globalAlpha = 0.07; ctx.fillStyle = C.moon;
    ctx.beginPath(); ctx.moveTo(630, 430); ctx.lineTo(990, 430); ctx.lineTo(1100, 1240); ctx.lineTo(300, 1240); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  if (o.bed !== false) {
    ctx.fillStyle = '#16202F'; rr(-80, 1080, 560, 300, 24); ctx.fill();
    ctx.fillStyle = '#1D2A3D'; rr(-60, 1030, 230, 100, 20); ctx.fill();
    ctx.fillStyle = '#0B1220'; ctx.fillRect(-80, 1360, 560, 34);
  }
  ctx.fillStyle = '#0A111C'; ctx.fillRect(-300, 1380, W + 600, 600);
  ctx.fillStyle = '#0C1521'; ctx.fillRect(-300, 1360, W + 600, 24);
}

/** rumah lama malam. o = { lit 0..1 (jendela dapur), door, sign } */
export function rumahMalam(o = {}) {
  night(0, { roofs: false });
  ctx.fillStyle = '#0A111C'; ctx.fillRect(-300, 1240, W + 600, 700);
  // pagar rendah + gerbang
  ctx.fillStyle = '#0C1420'; ctx.fillRect(-300, 1180, W + 600, 16);
  for (let i = 0; i < 20; i++) ctx.fillRect(-280 + i * 78, 1180, 12, 60);
  rr(60, 1140, 240, 100, 6); ctx.strokeStyle = '#1A2433'; ctx.lineWidth = 9; ctx.stroke();
  // badan rumah
  const hx = 120, hw = 840, top = 520;
  ctx.fillStyle = '#16202F'; ctx.fillRect(hx, top, hw, 720);
  ctx.fillStyle = '#101826'; ctx.beginPath(); ctx.moveTo(hx - 80, top); ctx.lineTo(hx + hw / 2, top - 210); ctx.lineTo(hx + hw + 80, top); ctx.closePath(); ctx.fill();
  // rim bulan di tepi atap, supaya bentuk rumah terbaca di malam
  ctx.save(); ctx.globalAlpha = 0.22; ctx.strokeStyle = C.moon; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(hx - 80, top); ctx.lineTo(hx + hw / 2, top - 210); ctx.lineTo(hx + hw + 80, top); ctx.stroke(); ctx.restore();
  // jendela mati
  for (const wx of [hx + 70, hx + 640]) { rr(wx, top + 130, 150, 180, 8); ctx.fillStyle = '#0B1626'; ctx.fill(); }
  // pintu
  rr(hx + 380, top + 540, 140, 180, 6); ctx.fillStyle = '#0A1220'; ctx.fill();
  // jendela dapur menyala
  const lit = clamp(o.lit || 0);
  if (lit > 0) {
    const wx = hx + 410, wy = top + 300;
    rr(wx, wy, 180, 160, 8); ctx.fillStyle = `rgba(255,201,107,${0.18 + 0.82 * lit})`; ctx.fill();
    ctx.fillStyle = '#111A28'; ctx.fillRect(wx + 84, wy, 12, 160); ctx.fillRect(wx, wy + 74, 180, 12);
    ctx.save(); ctx.globalAlpha = 0.15 * lit; ctx.fillStyle = C.lamp;
    ctx.beginPath(); ctx.moveTo(wx, wy + 160); ctx.lineTo(wx - 150, 1240); ctx.lineTo(wx + 330, 1240); ctx.lineTo(wx + 180, wy + 160); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  if (o.sign) {
    ctx.save(); ctx.translate(hx + 60, top + 640); ctx.rotate(-0.05);
    rr(0, 0, 320, 110, 8); ctx.fillStyle = '#E8E2CF'; ctx.fill();
    ctx.fillStyle = '#C0392B'; ctx.font = '900 52px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(o.sign, 160, 58); ctx.restore();
  }
}

/** pintu dekat: panel terbuka, cahaya hangat tumpah. o = { open 0..1 } */
export function pintu(o = {}) {
  const open = clamp(o.open || 0);
  fillAll('#070C15');
  ctx.fillStyle = '#101A28'; ctx.fillRect(-300, 0, W + 600, H + 600);
  rr(150, 240, 780, 1440, 10); ctx.fillStyle = '#0A111C'; ctx.fill();
  rr(180, 270, 720, 1380, 6); ctx.fillStyle = C.lampDeep; ctx.fill();
  const w = 720 * (1 - open * 0.58);
  ctx.save(); ctx.translate(180, 270);
  rr(0, 0, w, 1380, 6); ctx.fillStyle = '#2A3444'; ctx.fill();
  rr(26, 44, Math.max(20, w - 52), 580, 8); ctx.fillStyle = '#243040'; ctx.fill();
  rr(26, 700, Math.max(20, w - 52), 580, 8); ctx.fillStyle = '#243040'; ctx.fill();
  circle(Math.max(28, w - 62), 720, 16, C.lampDeep);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.14 + 0.46 * open; ctx.fillStyle = C.lamp;
  ctx.beginPath(); ctx.moveTo(180 + w, 1600); ctx.lineTo(1120, 1920); ctx.lineTo(-120, 1920); ctx.closePath(); ctx.fill(); ctx.restore();
}

/** kamar kosong: kursi, kardus, bohlam, debu */
export function kamarKosong(t = 0) {
  fillAll('#0C1420');
  ctx.fillStyle = '#101A28'; ctx.fillRect(-300, 0, W + 600, 1300);
  ctx.fillStyle = '#0A111C'; ctx.fillRect(-300, 1300, W + 600, 700);
  ctx.fillStyle = '#0D1521'; ctx.fillRect(-300, 1270, W + 600, 34);
  rr(160, 300, 300, 360, 10); ctx.fillStyle = '#0A1220'; ctx.fill();
  ctx.fillStyle = '#1A2433'; ctx.fillRect(150, 420, 320, 24); ctx.fillRect(150, 520, 320, 24);
  // kursi
  ctx.fillStyle = '#243040'; rr(600, 980, 220, 30, 10); ctx.fill();
  ctx.fillStyle = '#2A3444'; rr(600, 780, 220, 210, 16); ctx.fill();
  line([[620, 1010], [600, 1240]], '#1A2433', 16); line([[800, 1010], [820, 1240]], '#1A2433', 16);
  // kardus
  rr(-40, 1080, 240, 160, 10); ctx.fillStyle = '#8A6A3E'; ctx.fill();
  rr(-40, 1140, 240, 16, 0); ctx.fillStyle = '#6E5330'; ctx.fill();
  rr(60, 1020, 170, 120, 8); ctx.fillStyle = '#9A7A4A'; ctx.fill();
  // bohlam (di kanan, supaya tidak memotong wajah karakter di tengah)
  line([[850, 0], [850, 250]], '#2A3444', 6); circle(850, 276, 26, '#3A4658');
  ctx.save(); ctx.globalAlpha = 0.05; circle(850, 300, 170, C.lamp); ctx.restore();
  for (let i = 0; i < 16; i++) {
    ctx.save(); ctx.globalAlpha = 0.08 + 0.12 * Math.abs(Math.sin(t * 0.8 + i)); circle(180 + rnd(i) * 720, 380 + rnd(i + 7) * 760, 2.5, C.moon); ctx.restore();
  }
}

/** warung bubur malam: gerobak, panci, uap, lampu, bangku */
export function warungMalam(t = 0) {
  night(t, { roofs: false });
  ctx.fillStyle = '#121A26'; ctx.fillRect(-300, 1240, W + 600, 700);
  ctx.fillStyle = '#0F1621'; ctx.fillRect(-300, 1240, W + 600, 20);
  rr(160, 900, 760, 340, 18); ctx.fillStyle = '#2E4A3E'; ctx.fill();
  rr(160, 900, 760, 62, 18); ctx.fillStyle = '#243B32'; ctx.fill();
  rr(200, 962, 680, 220, 10); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
  ell(350, 990, 96, 40, '#3A4658'); ell(350, 968, 96, 40, '#4A5A70');
  ell(610, 990, 96, 40, '#3A4658'); ell(610, 968, 96, 40, '#4A5A70');
  for (let i = 0; i < 5; i++) {
    ctx.save(); ctx.globalAlpha = 0.16; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7;
    const x = 320 + i * 70, y = 940 - ((t * 70 + i * 46) % 210);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 22, y - 40, x, y - 80); ctx.stroke(); ctx.restore();
  }
  rr(240, 752, 600, 96, 10); ctx.fillStyle = C.lampDeep; ctx.fill();
  ctx.fillStyle = '#1A1A1E'; ctx.font = '900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('BUBUR AYAM', 540, 800);
  line([[540, 690], [540, 752]], C.ink, 7); circle(540, 730, 28, C.lamp);
  ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = C.lamp;
  ctx.beginPath(); ctx.moveTo(540, 730); ctx.lineTo(300, 1240); ctx.lineTo(780, 1240); ctx.closePath(); ctx.fill(); ctx.restore();
  for (const x of [120, 960]) {
    rr(x - 70, 1196, 140, 22, 8); ctx.fillStyle = '#8A5A32'; ctx.fill();
    line([[x - 44, 1218], [x - 56, 1330]], '#5A3A20', 11); line([[x + 44, 1218], [x + 56, 1330]], '#5A3A20', 11);
  }
}

/** potong teks per lebar */
function wrapLines(text, maxW, font) {
  ctx.font = font;
  const out = []; let cur = '';
  for (const w of String(text).split(' ')) {
    const t = cur ? cur + ' ' + w : w;
    if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t;
  }
  if (cur) out.push(cur);
  return out;
}

/** HP dengan layar aplikasi order. o = { name, nameHi, item, detail, note, noteAt, state, clock } */
export function orderPhone(x, y, s, o = {}) {
  phone(x, y, s, {
    screen: '#0D1420',
    draw(sx, sy, sw, sh) {
      statusBar(sx, sy, sw, true, o.clock || '02.00');
      ctx.fillStyle = '#111B2B'; ctx.fillRect(sx, sy + 72, sw, 132);
      ctx.fillStyle = C.lamp; ctx.font = '900 30px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('PESANAN BARU', sx + 30, sy + 138);
      rr(sx + 22, sy + 232, sw - 44, 610, 22); ctx.fillStyle = '#16202F'; ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.48)'; ctx.font = '700 22px Inter';
      ctx.fillText('PEMESAN', sx + 50, sy + 286);
      ctx.fillStyle = o.nameHi ? C.lamp : '#FFFFFF'; ctx.font = '900 62px Inter';
      ctx.fillText(o.name || 'IBU', sx + 50, sy + 356);
      ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(sx + 50, sy + 398, sw - 100, 3);
      ctx.fillStyle = 'rgba(255,255,255,0.48)'; ctx.font = '700 22px Inter';
      ctx.fillText('PESANAN', sx + 50, sy + 442);
      ctx.fillStyle = '#FFFFFF'; ctx.font = '800 38px Inter';
      ctx.fillText(o.item || 'Bubur ayam', sx + 50, sy + 492);
      ctx.fillStyle = 'rgba(255,255,255,0.62)'; ctx.font = '600 26px Inter';
      ctx.fillText(o.detail || 'Tanpa seledri · sambal dipisah', sx + 50, sy + 536);
      ctx.fillStyle = 'rgba(255,255,255,0.48)'; ctx.font = '700 22px Inter';
      ctx.fillText('CATATAN', sx + 50, sy + 594);
      if (o.noteHi) { ctx.save(); ctx.globalAlpha = 0.85 * o.noteHi; rr(sx + 38, sy + 610, sw - 76, 112, 12); ctx.strokeStyle = C.lamp; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
      if (o.cursor) { ctx.save(); ctx.globalAlpha = 0.55 + 0.45 * Math.sin((o.t || 0) * 8); ctx.fillStyle = C.lamp; ctx.fillRect(sx + 52, sy + 632, 6, 42); ctx.restore(); }
      if (o.note) {
        const lines = wrapLines(o.note, sw - 110, '400 36px "Patrick Hand", Inter');
        lines.forEach((ln, i) => {
          ctx.save(); ctx.globalAlpha = clamp((o.noteAt == null ? 1 : o.noteAt) * lines.length - i);
          ctx.fillStyle = C.lamp; ctx.font = '400 36px "Patrick Hand", Inter';
          ctx.fillText(ln, sx + 50, sy + 642 + i * 42); ctx.restore();
        });
      }
      const by = sy + sh - 132, bw = (sw - 96) / 2;
      rr(sx + 32, by, bw, 86, 20); ctx.strokeStyle = '#D62839'; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = '#D62839'; ctx.font = '800 28px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('TOLAK', sx + 32 + bw / 2, by + 45);
      const acc = o.state === 'accept';
      rr(sx + 64 + bw, by, bw, 86, 20); ctx.fillStyle = acc ? '#2E9E5B' : '#1D7A47'; ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.fillText(acc ? 'DITERIMA' : 'TERIMA', sx + 64 + bw + bw / 2, by + 45);
      if (acc) { ctx.save(); ctx.globalAlpha = 0.3; rr(sx + 54 + bw, by - 10, bw + 20, 106, 26); ctx.strokeStyle = '#2E9E5B'; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    },
  });
}

/** semangkuk bubur ayam. o = { celery, cross, sambal, steam, spoon } */
export function bubur(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-215, 0); ctx.quadraticCurveTo(-190, 170, 0, 182); ctx.quadraticCurveTo(190, 170, 215, 0); ctx.closePath();
  ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke();
  ell(0, 0, 215, 62, '#EFE7D2');
  ell(0, -8, 200, 54, '#FBF3DF');
  for (let i = 0; i < 9; i++) ell(-140 + i * 34, -14 + Math.sin(i * 1.7) * 16, 24, 12, '#D9A45B', 0.25 * i);
  if (o.celery) for (let i = 0; i < 4; i++) ell(-92 + i * 56, 4, 12, 26, C.leaf, -0.5 + i * 0.25);
  if (o.cross) { K_redXLocal(0, 0, 0.55, o.cross); }
  if (o.sambal) {
    const sx = 300 + 40 * clamp(o.sambal);
    ell(sx, 40, 66, 26, '#3A4658'); ell(sx, 30, 62, 24, '#D62839'); ell(sx, 24, 40, 14, '#E85A3A');
  }
  if (o.spoon) { ctx.save(); ctx.translate(250, -40); ctx.rotate(0.6); rr(-14, 0, 28, 210, 14); ctx.fillStyle = '#C9C2B5'; ctx.fill(); ell(0, -10, 34, 48, '#D9D2C5'); ctx.restore(); }
  if (o.steam) for (let i = 0; i < 3; i++) {
    ctx.save(); ctx.globalAlpha = 0.22; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8;
    const px = -70 + i * 70, py = -60 - ((o.steam * 90 + i * 30) % 120);
    ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 26, py - 34, px, py - 68); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}
function K_redXLocal(x, y, s, a) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = clamp(a); ctx.lineCap = 'round';
  for (const [w, c] of [[70, C.ink], [52, C.red]]) {
    ctx.strokeStyle = c; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(-150, -150); ctx.lineTo(150, 150); ctx.moveTo(150, -150); ctx.lineTo(-150, 150); ctx.stroke();
  }
  ctx.restore();
}

/** buku catatan terbuka. o = { lines, repeat, repeatText, hi, rot, cover } */
export function buku(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.28; rr(-336, -214, 672, 470, 22); ctx.fillStyle = '#000'; ctx.fill(); ctx.restore();
  rr(-336, -236, 672, 470, 20); ctx.fillStyle = o.cover || '#2C3E58'; ctx.fill();
  rr(-316, -216, 632, 430, 8); ctx.fillStyle = '#F7F0DD'; ctx.fill();
  ctx.fillStyle = '#DCCFB2'; ctx.fillRect(-10, -216, 20, 430);
  for (let i = 0; i < 7; i++) { ctx.fillStyle = 'rgba(60,70,90,0.10)'; ctx.fillRect(-286, -160 + i * 56, 570, 2); }
  const lines = o.lines || [];
  lines.forEach((ln, i) => {
    ctx.save(); ctx.translate(-264, -176 + i * 56); ctx.rotate((rnd(i + 3) - 0.5) * 0.02);
    ctx.font = '400 46px "Patrick Hand", Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = o.hi === i ? C.ink : '#2E3C52'; ctx.fillText(ln, 0, 0); ctx.restore();
  });
  if (o.repeat) for (let i = 0; i < o.repeat; i++) {
    ctx.save(); ctx.translate(-264, -176 + i * 50); ctx.rotate((rnd(i + 9) - 0.5) * 0.02);
    ctx.font = '400 42px "Patrick Hand", Inter'; ctx.fillStyle = '#2E3C52';
    ctx.fillText(o.repeatText || 'Raka sudah makan belum, ya?', 0, 0); ctx.restore();
  }
  ctx.restore();
}

/** motor bebek dari samping. o = { rider, light 0..1, bounce } */
export function motor(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y + Math.sin((o.bounce || 0) * 6) * 4); ctx.scale(s, s);
  if (o.light) {
    ctx.save(); ctx.globalAlpha = 0.16 * clamp(o.light); ctx.fillStyle = C.lamp;
    ctx.beginPath(); ctx.moveTo(230, -110); ctx.lineTo(620, -230); ctx.lineTo(620, 20); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  circle(-150, 0, 80, C.ink); circle(-150, 0, 52, '#2A3444'); circle(-150, 0, 18, '#4A5A70');
  circle(160, 0, 80, C.ink); circle(160, 0, 52, '#2A3444'); circle(160, 0, 18, '#4A5A70');
  rr(-130, -90, 290, 70, 26); ctx.fillStyle = '#2E9E5B'; ctx.fill();
  rr(-90, -150, 170, 70, 22); ctx.fillStyle = '#1F7343'; ctx.fill();
  line([[-120, -40], [120, -40]], '#1A1A1E', 14);
  line([[150, -40], [170, -170]], '#3A4658', 16);
  line([[170, -170], [240, -180]], '#3A4658', 14);
  circle(236, -108, 22, C.lamp);
  ctx.save(); ctx.globalAlpha = 0.18; circle(236, -108, 52, C.lamp); ctx.restore();
  if (o.rider) {
    line([[-20, -60], [30, 10], [70, 60]], '#1F2A44', 34);
    rr(-46, -268, 112, 200, 30); ctx.fillStyle = '#3EBE6B'; ctx.fill();
    rr(-46, -210, 112, 26, 8); ctx.fillStyle = '#D8E8B0'; ctx.fill();       // strip reflektor
    line([[40, -238], [190, -172]], '#3EBE6B', 30);
    circle(18, -318, 54, C.skin);
    ctx.beginPath(); ctx.arc(18, -322, 62, Math.PI * 0.92, Math.PI * 2.08); ctx.fillStyle = '#1A2433'; ctx.fill();
    rr(4, -344, 58, 26, 10); ctx.fillStyle = '#3A4658'; ctx.fill();          // visor
    ell(-8, -300, 8, 10, C.ink); ell(38, -300, 8, 10, C.ink);
    ctx.beginPath(); ctx.moveTo(2, -282); ctx.quadraticCurveTo(18, -270, 34, -282); ctx.strokeStyle = C.mouth; ctx.lineWidth = 6; ctx.stroke();
  }
  ctx.restore();
}

/** foto berbingkai. o = { look, ribbon, rot, frame } */
export function foto(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  rr(-192, -242, 384, 484, 14); ctx.fillStyle = o.frame || '#8A6A3E'; ctx.fill();
  rr(-170, -220, 340, 440, 8); ctx.fillStyle = '#E9DCC2'; ctx.fill();
  ctx.save(); rr(-170, -220, 340, 440, 8); ctx.clip();
  ctx.fillStyle = '#E4D3B4'; ctx.fillRect(-170, -220, 340, 440);
  man({ x: 0, y: 118, s: 0.44, look: o.look || 'ibu', mouth: o.mouth || 'smile', brow: 0.1, still: true });
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.10; ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.moveTo(-170, -220); ctx.lineTo(-30, -220); ctx.lineTo(-170, 40); ctx.closePath(); ctx.fill(); ctx.restore();
  if (o.ribbon !== false) {
    ctx.fillStyle = '#1A1A1E'; ctx.fillRect(-200, -266, 400, 28);
    ctx.beginPath(); ctx.moveTo(-200, -266); ctx.lineTo(-136, -266); ctx.lineTo(-200, -202); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/** hujan: garis miring, a = kekuatan */
export function hujan(t = 0, a = 1) {
  ctx.save(); ctx.globalAlpha = 0.26 * clamp(a); ctx.strokeStyle = '#BFD8E8'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 44; i++) {
    const x = (rnd(i) * (W + 200) + t * 140) % (W + 200) - 100;
    const y = (rnd(i + 50) * H + t * 980) % H;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 16, y + 52); ctx.stroke();
  }
  ctx.restore();
}
