// Self-check: kit draws every CHAR preset and waChat without NaN, and characters keep their eyes.
//   node tools/check-kit.mjs
// Bug yang pernah kejadian: head() membaca o.look (nama preset string) sebagai angka arah pandang,
// hasilnya NaN → semua karakter preset kehilangan mata dan hidung. Assert di bawah menjaga itu.
import assert from 'node:assert/strict';
import { setCtx, C } from '../src/core/lib.js';
import * as K from '../src/core/kit.js';
import { T } from '../src/core/timing.js';
import { buildCaptions, drawCaption, CAP } from '../src/core/captions.js';

const bad = [];              // argumen non-finite yang masuk ke ctx
const calls = [];            // { fn, args } untuk pemeriksaan isi
const texts = [];            // { text, fill } untuk caption
const num = (v) => typeof v !== 'number' || Number.isFinite(v);
const check = (fn, args) => { calls.push({ fn, args }); for (const a of args) if (!num(a)) bad.push(`${fn}(${args.join(', ')})`); if (fn === 'fillText') texts.push({ text: String(args[0]), fill: state.fillStyle }); return undefined; };
const DATA = new Set(['fillStyle', 'strokeStyle', 'lineWidth', 'globalAlpha', 'font', 'textAlign', 'textBaseline', 'lineCap', 'lineJoin', 'lineDashOffset', 'shadowBlur', 'shadowColor', 'filter', 'miterLimit']);
const state = {};
const ctx = new Proxy(state, {
  get(t, p) {
    if (typeof p === 'symbol') return undefined;
    if (p in t) return t[p];
    if (DATA.has(p)) return t[p];
    return (...args) => (p === 'measureText' ? { width: String(args[0] ?? '').length * 13 } : check(p, args));
  },
  set(t, p, v) {
    // NTFS: setiap nilai non-finite di state juga gagal (fillStyle NaN dsb.)
    if (typeof v === 'number' && !Number.isFinite(v)) bad.push(`set ${String(p)} = ${v}`);
    t[p] = v; return true;
  },
});
setCtx(ctx);

const presets = Object.keys(K.CHAR);
console.log(`CHAR layout: ${presets.join(' ')}`);
// setiap preset harus punya 'bottom': preset tanpa bottom menggambar kaki dengan warna sisa (kaki hilang)
for (const name of presets) {
  assert.ok(K.CHAR[name].bottom, `preset ${name} tidak punya 'bottom' (kaki akan digambar dengan warna sisa)`);
}
for (const name of presets) {
  const before = calls.length;
  K.man({ x: 540, y: 1800 - 620, s: 1, look: name, arm: K.ARM.down });
  assert.ok(calls.length > before, `preset ${name} tidak menggambar apa pun`);
  // mata normal = dua ellipse (rx 11, ry 14) di head lokal; tanpa itu wajahnya kosong
  const eyes = calls.slice(before).filter((c) => c.fn === 'ellipse' && c.args[2] === 11 && c.args[3] === 14);
  assert.equal(eyes.length, 2, `preset ${name} kehilangan mata (${eyes.length} ellipse mata)`);
}
assert.deepEqual(bad, [], `ctx menerima nilai non-finite:\n${bad.join('\n')}`);

// stand() = K.man kaki di fy + kedip; emo() = ekspresi yang berubah di detik tertentu
assert.equal(typeof K.stand, 'function', 'kit tidak punya stand()');
assert.equal(typeof K.emo, 'function', 'kit tidak punya emo()');
for (const [fn, args] of [['jalan', []], ['stand', [540, 1800, 1, { look: 'pedagang' }]]]) {
  const before = calls.length;
  K[fn](...args);
  assert.ok(calls.length > before, `${fn}() tidak menggambar apa pun`);
}
{
  const e = K.emo(1, { mouth: 'smile' }, [0.5, { mouth: 'flat', brow: 0.6 }]);
  assert.equal(e.mouth, 'flat', 'emo() tidak menerapkan langkah yang sudah lewat');
  assert.equal(K.emo(0.2, { mouth: 'smile' }, [0.5, { mouth: 'flat' }]).mouth, 'smile', 'emo() menerapkan langkah yang belum lewat');
}
assert.deepEqual(bad, [], `stand/jalan menerima nilai non-finite:\n${bad.join('\n')}`);

// waChat: UI lengkap — judul, pesan, jam, input, tombol kirim, keyboard
calls.length = 0;
K.waChat(540, 960, 1, {
  title: 'GANG MELATI', sub: 'bu tini, kurir', input: 'Buat semua yang percaya', send: 1, keyboard: 1, unread: 2,
  msgs: [{ from: 'in', text: 'Bu, utang saya dicatat?', time: '06.02' }, { from: 'me', text: 'Sudah, tenang.', time: '06.04', seen: 1 }],
});
const said = texts.filter((x) => x.fill !== undefined).map((x) => x.text);
for (const want of ['GANG MELATI', 'bu tini, kurir', 'Bu, utang saya dicatat?', 'Sudah, tenang.', '06.02', '06.04', 'Buat semua yang percaya', 'kirim', '2']) {
  assert.ok(said.includes(want), `waChat tidak menggambar "${want}"`);
}
assert.deepEqual(bad, [], `waChat menerima nilai non-finite:\n${bad.join('\n')}`);

// captions: kata aktif kuning mengikuti waktu, kata lain putih (warna lama: semua putih / statis)
T.dur = 5;
T.lines = [{ start: 0, end: 5 }];
T.words = [{ w: 'satu', line: 0, s: 0, e: 1 }, { w: 'dua', line: 0, s: 1.2, e: 2.4 }, { w: 'tiga', line: 0, s: 2.6, e: 4 }];
assert.equal(CAP.size, 104, 'CAP.size tidak dikecilkan');
buildCaptions({ lines: [{ text: 'satu dua tiga', caps: 'SATU DUA TIGA' }] });
for (const [t, want] of [[0.5, 'SATU'], [1.5, 'DUA'], [3.0, 'TIGA']]) {
  texts.length = 0;
  drawCaption(t);
  const fills = new Map();
  for (const x of texts) fills.set(x.text, x.fill);
  assert.equal(fills.get(want), C.yellow, `t=${t}: "${want}" tidak kuning`);
  for (const [txt, fill] of fills) if (txt !== want) assert.equal(fill, C.white, `t=${t}: "${txt}" ikut kuning`);
}
assert.deepEqual(bad, [], `caption menerima nilai non-finite:\n${bad.join('\n')}`);

console.log('CHECK KIT OK');
