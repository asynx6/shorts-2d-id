// verify.mjs — final QA pass before upload. Checks script, data, audio, video, sampled frames,
// shot durations, font wiring and cover. Dependency-free: Node built-ins + ffmpeg/ffprobe.
//
//   node tools/verify.mjs                  # checks renders/vidio.mp4
//   node tools/verify.mjs --video renders/raka.mp4
//
// Exit code 0 = PASS, 1 = FAIL. Warnings do not fail the build.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'child_process';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const vi = args.indexOf('--video');
const VIDEO = path.resolve(ROOT, vi >= 0 ? args[vi + 1] : 'renders/vidio.mp4');

const pass = [], fail = [], warn = [];
const ok = (m) => pass.push(m);
const no = (m) => fail.push(m);
const wr = (m) => warn.push(m);
const P = (p) => path.join(ROOT, p);
const exists = (p) => fs.existsSync(path.isAbsolute(p) ? p : P(p));
const read = (p) => JSON.parse(fs.readFileSync(P(p), 'utf8'));
const run = (cmd, a) => {
  const r = spawnSync(cmd, a, { encoding: 'utf8', cwd: ROOT, maxBuffer: 32 * 1024 * 1024 });
  return String(r.stdout || '') + String(r.stderr || '');
};
const num = (txt, key) => { const m = String(txt).match(new RegExp(key + '=([^\\s]+)')); return m ? parseFloat(m[1]) : NaN; };
const str = (txt, key) => { const m = String(txt).match(new RegExp(key + '=([^\\s]+)')); return m ? m[1] : null; };

// ── 1. script ──────────────────────────────────────────────────────────────
let S = null;
try { S = read('script.json'); ok('script.json valid'); } catch { no('script.json tidak bisa dibaca'); }
if (S) {
  const mode = S.mode || 'explainer';
  const [minw, maxw] = mode === 'cerita' ? [150, 450] : [90, 340];
  const words = S.lines.reduce((n, l) => n + String(l.text || '').split(/\s+/).filter(Boolean).length, 0);
  if (words >= minw && words <= maxw) ok(`naskah: ${S.lines.length} baris, ${words} kata (mode ${mode})`);
  else no(`naskah: ${words} kata, di luar ${minw}-${maxw} untuk mode ${mode}`);
  const bad = S.lines.filter((l) => !String(l.text || '').trim() || !String(l.caps || '').trim());
  if (bad.length) no(`naskah: ${bad.length} baris tanpa text/caps`); else ok('naskah: semua baris punya text + caps');
  const longCap = S.lines.filter((l) => String(l.caps || '').split('|').some((c) => c.trim().split(/\s+/).length > 4));
  if (longCap.length) wr(`naskah: ${longCap.length} baris punya chunk caption > 4 kata`);
  if (S.mode === 'cerita' && S.closing !== 'tanya') wr('naskah: mode cerita sebaiknya closing "tanya"');
}

// ── 2. data ────────────────────────────────────────────────────────────────
let L = null, W = null, Q = null;
try { L = read('data/lines.json'); ok('data/lines.json valid'); } catch { no('data/lines.json tidak ada / rusak'); }
try { W = read('data/words.json'); ok('data/words.json valid'); } catch { no('data/words.json tidak ada / rusak'); }
try { Q = read('data/cues.json'); ok('data/cues.json valid'); } catch { no('data/cues.json tidak ada / rusak'); }

if (S && L) {
  if (L.lines.length === S.lines.length) ok(`data: ${L.lines.length} baris sinkron dengan script`);
  else no(`data: lines.json ${L.lines.length} baris vs script ${S.lines.length}`);
}
const DUR = L ? L.duration : NaN;
if (W && S) {
  const sw = S.lines.reduce((n, l) => n + String(l.text || '').split(/\s+/).filter(Boolean).length, 0);
  if (W.length >= Math.floor(sw * 0.9)) ok(`data: ${W.length} word timing`);
  else no(`data: word timing ${W.length}, terlalu sedikit untuk ${sw} kata`);
}
const KNOWN = new Set(['inhale', 'heartbeat', 'whoosh', 'slide', 'pop', 'plop', 'gulp', 'boing', 'bubbles', 'sizzle',
  'sparkle', 'thud', 'slam', 'tock', 'zip', 'alarm', 'rain', 'room', 'street', 'hum', 'buzz']);
if (Q && !Number.isNaN(DUR)) {
  const badT = Q.cues.filter((c) => c.t < -0.01 || c.t > DUR + 0.01);
  const badK = [...new Set(Q.cues.map((c) => c.type).filter((t) => !KNOWN.has(t)))];
  if (badT.length) no(`data: ${badT.length} cue di luar durasi`);
  else ok(`data: ${Q.cues.length} cue dalam durasi`);
  if (badK.length) no(`data: cue type tidak dikenal: ${badK.join(', ')}`);
}

// ── 3. audio ───────────────────────────────────────────────────────────────
if (!exists('data/mix.wav')) no('audio: data/mix.wav tidak ada');
else {
  const ad = num(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1', P('data/mix.wav')]), 'duration');
  if (!Number.isNaN(DUR) && Math.abs(ad - DUR) < 0.5) ok(`audio: ${ad.toFixed(2)} s, sinkron dengan lines.json`);
  else no(`audio: ${ad.toFixed(2)} s vs lines ${DUR.toFixed(2)} s`);
  const vol = run('ffmpeg', ['-hide_banner', '-i', P('data/mix.wav'), '-af', 'volumedetect', '-f', 'null', '-']);
  const mm = String(vol).match(/mean_volume:\s*([-\d.]+) dB/), xm = String(vol).match(/max_volume:\s*([-\d.]+) dB/);
  const mean = mm ? +mm[1] : NaN, max = xm ? +xm[1] : NaN;
  if (mean > -30 && max < -0.5) ok(`audio: mean ${mean} dB, max ${max} dB`);
  else no(`audio: mean ${mean} dB, max ${max} dB (cek level / clipping)`);
  const sil = run('ffmpeg', ['-hide_banner', '-i', P('data/mix.wav'), '-af', 'silencedetect=noise=-45dB:d=2.5', '-f', 'null', '-']);
  const starts = [...String(sil).matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]);
  const gaps = starts.filter((t) => t > 1.5 && t < ad - 1.5);
  if (gaps.length) wr(`audio: silence > 2.5 s di ${gaps.map((t) => t.toFixed(1)).join(', ')} s`);
  else ok('audio: tidak ada silence > 2.5 s');
}

// ── 4. video ───────────────────────────────────────────────────────────────
let VD = NaN;
if (!exists(VIDEO)) no(`video: ${path.relative(ROOT, VIDEO)} tidak ada`);
else {
  const info = run('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_name,width,height,r_frame_rate', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1', VIDEO]);
  const w = num(info, 'width'), h = num(info, 'height'), fps = str(info, 'r_frame_rate');
  VD = num(info, 'duration');
  const hasAudio = /codec_name=aac|codec_name=mp3/.test(info);
  if (w === 1080 && h === 1920 && fps === '30/1') ok(`video: ${w}x${h} @ ${fps} fps`);
  else no(`video: ${w}x${h} @ ${fps} (harus 1080x1920 @ 30/1)`);
  if (hasAudio) ok('video: audio track ada'); else no('video: tidak ada audio track');
  if (!Number.isNaN(DUR) && Math.abs(VD - DUR) < 0.5) ok(`video: ${VD.toFixed(2)} s, sinkron dengan audio`);
  else no(`video: ${VD.toFixed(2)} s vs audio ${DUR.toFixed(2)} s`);
  const mb = fs.statSync(VIDEO).size / 1e6;
  if (mb < 10) ok(`video: ${mb.toFixed(1)} MB`); else wr(`video: ${mb.toFixed(1)} MB (>10 MB, kompres lagi)`);
}

// ── 5. sampled frames: gelap / flat ────────────────────────────────────────
if (exists(VIDEO)) {
  const meta = run('ffmpeg', ['-v', 'error', '-i', VIDEO, '-vf', 'fps=1/5,signalstats,metadata=print:file=-', '-f', 'null', '-']);
  const yavg = [...String(meta).matchAll(/lavfi\.signalstats\.YAVG=([\d.]+)/g)].map((m) => +m[1]);
  const ystd = [...String(meta).matchAll(/lavfi\.signalstats\.YSTD=([\d.]+)/g)].map((m) => +m[1]);
  if (!yavg.length) wr('frame: tidak bisa membaca signalstats');
  else {
    const black = yavg.filter((v) => v < 8).length, flat = ystd.filter((v) => v < 3).length;
    if (black || flat) no(`frame: ${black} gelap, ${flat} flat dari ${yavg.length} sample`);
    else ok(`frame: ${yavg.length} sample, tidak ada frame gelap/flat`);
  }
}

// ── 6. shots (boot check) ──────────────────────────────────────────────────
const chk = run('node', [P('tools/capture.mjs'), 'check']);
if (!String(chk).includes('CHECK OK')) no('shot: capture.mjs check GAGAL');
else ok('shot: capture.mjs check OK');
const rows = [...String(chk).matchAll(/^(S\w+)\s+([\d.]+) →\s+([\d.]+)\s+\(([\d.]+) s\)/gm)]
  .map((m) => ({ id: m[1], d: +m[4] }));
if (rows.length) {
  const short = rows.filter((r) => r.d < 0.8), long = rows.filter((r) => r.d > 6.5);
  if (short.length) no(`shot < 0.8 s: ${short.map((r) => r.id).join(', ')}`);
  if (long.length) wr(`shot > 6.5 s: ${long.map((r) => r.id).join(', ')}`);
  ok(`shot: ${rows.length} shot, ${Math.min(...rows.map((r) => r.d)).toFixed(2)}–${Math.max(...rows.map((r) => r.d)).toFixed(2)} s`);
}

// ── 7. font wiring ─────────────────────────────────────────────────────────
if (exists('fonts/PatrickHand-Regular.ttf')) ok('font: Patrick Hand ada'); else no('font: PatrickHand-Regular.ttf tidak ada');
try {
  const html = fs.readFileSync(P('index.html'), 'utf8');
  if (html.includes('Patrick Hand')) ok('font: @font-face terpasang'); else no('font: @font-face Patrick Hand tidak ada');
} catch { no('font: index.html tidak bisa dibaca'); }
try {
  const main = fs.readFileSync(P('src/main.js'), 'utf8');
  if (main.includes('document.fonts.load')) ok('font: document.fonts.load ada'); else no('font: document.fonts.load tidak ada');
} catch { no('font: src/main.js tidak bisa dibaca'); }

// ── 8. cover ───────────────────────────────────────────────────────────────
if (!exists('cover.jpg')) wr('cover: cover.jpg belum dibuat');
else {
  const ci = run('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'default=noprint_wrappers=1', P('cover.jpg')]);
  const cw = num(ci, 'width'), ch = num(ci, 'height');
  if (cw === 1080 && ch === 1920) ok('cover: 1080x1920'); else no(`cover: ${cw}x${ch} (harus 1080x1920)`);
}

// ── report ─────────────────────────────────────────────────────────────────
console.log(`\nVERIFY ${path.basename(ROOT)}  ·  ${path.relative(ROOT, VIDEO)}`);
pass.forEach((m) => console.log('  ✓ ' + m));
warn.forEach((m) => console.log('  ! ' + m));
fail.forEach((m) => console.log('  ✗ ' + m));
console.log(`\n${fail.length ? 'FAIL' : 'PASS'}  ${pass.length} ok · ${warn.length} warning · ${fail.length} fail`);
process.exit(fail.length ? 1 : 0);
