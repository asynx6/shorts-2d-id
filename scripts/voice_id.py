"""Narration in any edge-tts language (Indonesian included) with exact word timings, $0, no account.

  python voice_id.py <project>                 script.json -> data/narration.wav + data/lines.json + data/words.json
  python voice_id.py --list [prefix]           voices (prefix id- for Indonesian)

Same contract as scripts/voice.py (one line = one cut; lines are grouped into whole sentences and each sentence is
spoken in ONE pass so the intonation flows), except the word timings come from edge-tts WordBoundary instead of
Whisper — so no English-only model is involved and words.py is not needed.

script.json: { "voice": "id-ID-ArdiNeural", "speed": 1.0, "pitch": 0, "lead": 0.5, "outro": 1.0, "gap": 0.3, "lines": [...] }

"voice", "speed" and "pitch" are RECORDS of what was used, not a choice: speed is randomised 1.05-1.15 and pitch
-6..+6 Hz on every run so no two videos sound the same; they are written back to script.json. Pin with
--voice / --speed / --pitch. A line may carry "pre": 0.3 for a short pause before it (e.g. before a key number).

"mode": "cerita" switches to the narrative range: 150-450 words, speed 1.00-1.06, pitch -3..+3 (calmer).
Default mode is "explainer": 90-340 words, speed 1.05-1.15, pitch -6..+6.
"""
import argparse, asyncio, json, random, re, subprocess, sys, tempfile
from pathlib import Path

import numpy as np
from scipy.io import wavfile

# Male Indonesian voice only: Gadis (id-ID-GadisNeural) was tried and sounds bad on this channel.
VOICES = ['id-ID-ArdiNeural']
# mode: explainer (default) vs cerita (narrative). Each has its own length + delivery range.
#   explainer: 90-340 kata, speed 1.05-1.15, pitch -6..+6 (busy, energetic)
#   cerita   : 150-450 kata, speed 1.00-1.06, pitch -3..+3 (slower, calmer, room to breathe)
MODES = {
    'explainer': dict(minw=90, maxw=340, s0=1.05, s1=1.15, p0=-6, p1=6, step=0.05, target='35-50 s = 90-110 kata'),
    'cerita':    dict(minw=150, maxw=450, s0=1.00, s1=1.06, p0=-3, p1=3, step=0.01, target='1:30-3:00 = 200-420 kata'),
}
MAX_WORDS = 340             # kept for callers that import it; runtime uses the mode table
MIN_WORDS = 90

SR = 24000
norm = lambda w: re.sub(r'[^a-z0-9]+', '', w.lower())


async def _say(text, voice, rate, pitch):
    import edge_tts
    c = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, boundary='WordBoundary')
    audio, words = bytearray(), []
    async for ch in c.stream():
        if ch['type'] == 'audio':
            audio += ch['data']
        elif ch['type'] == 'WordBoundary':
            off = ch['offset'] / 1e7
            words.append((ch['text'], off, off + ch['duration'] / 1e7))
    return bytes(audio), words


def say(text, voice, rate, pitch):
    mp3, words = asyncio.run(_say(text, voice, rate, pitch))
    with tempfile.NamedTemporaryFile(suffix='.mp3', delete=False) as f:
        f.write(mp3); tmp = f.name
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', tmp, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    Path(tmp).unlink()
    x = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    return trim(x), words


def trim(x, thr=0.008):
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx):
        return x
    return x[max(0, idx[0] - int(0.01 * SR)):min(len(x), idx[-1] + int(0.03 * SR))]


def align(script_words, heard, dur):
    """script words -> [(s,e)]; heard = [(word, s, e)]. Unmatched words share time with their neighbours."""
    from difflib import SequenceMatcher
    a = [norm(w) for w in script_words]
    b = [norm(h[0]) for h in heard]
    times = [None] * len(a)
    for blk in SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(blk.size):
            times[blk.a + k] = (heard[blk.b + k][1], heard[blk.b + k][2])
    i = 0
    while i < len(a):
        if times[i] is not None:
            i += 1; continue
        j = i
        while j < len(a) and times[j] is None:
            j += 1
        lo = times[i - 1][1] if i > 0 else 0.0
        hi = times[j][0] if j < len(a) else dur
        if hi <= lo:
            hi = lo + 0.05 * (j - i)
        L = [max(1, len(a[k])) for k in range(i, j)]; tot = sum(L); c = lo
        for k, l in zip(range(i, j), L):
            d = (hi - lo) * l / tot
            times[k] = (c, c + d * 0.9); c += d
        i = j
    return times


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('project', nargs='?')
    ap.add_argument('--list', nargs='?', const='', default=None)
    ap.add_argument('--voice'); ap.add_argument('--speed', type=float); ap.add_argument('--pitch', type=float)
    a = ap.parse_args()

    if a.list is not None:
        import edge_tts
        vs = asyncio.run(edge_tts.list_voices())
        for v in sorted(vs, key=lambda v: v['ShortName']):
            if v['Locale'].startswith(a.list):
                print(f"{v['ShortName']:26s} {v['Gender']:6s} {v['Locale']}")
        return

    P = Path(a.project)
    S = json.loads((P / 'script.json').read_text())
    mode = S.get('mode', 'explainer')
    M = MODES.get(mode, MODES['explainer'])

    # voice: rotate only across VOICES (one entry = always Ardi)
    # speed / pitch: randomised every run so no two videos sound the same. Pin with --voice / --speed / --pitch.
    voice = a.voice or VOICES[0]
    speed = a.speed or round(round(random.uniform(M['s0'], M['s1']) / M['step']) * M['step'], 2)
    pitch = float(a.pitch) if a.pitch is not None else round(random.uniform(M['p0'], M['p1']))
    pitch = max(float(M['p0']), min(float(M['p1']), pitch))
    if S.get('voice') != voice or S.get('speed') != speed or S.get('pitch') != pitch:
        S['voice'], S['speed'], S['pitch'] = voice, speed, pitch
        (P / 'script.json').write_text(json.dumps(S, ensure_ascii=False, indent=1) + '\n')
        print(f'script.json: voice={voice} speed={speed} pitch={pitch:+.0f}Hz (ditulis balik)')
    nw = sum(len(ln['text'].split()) for ln in S['lines'])
    # 2.27 words/s at speed 1.0, measured on example-panjang (297 words / 118.97 s at x1.1)
    print(f'[{mode}] {nw} kata ~ {nw / (2.27 * speed):.0f} detik (target {M["target"]})')
    if nw > M['maxw']:
        print(f'PERINGATAN: {nw} kata, di atas {M["maxw"]} untuk mode {mode}. Pangkas dulu, '
              'jangan turunkan speed untuk mengakali.', file=sys.stderr)
    elif nw < M['minw']:
        print(f'PERINGATAN: {nw} kata, di bawah {M["minw"]} untuk mode {mode}. Tambah satu detail atau satu baris; '
              'video akan terasa kosong.', file=sys.stderr)
    rate = f'{round((speed - 1) * 100):+d}%'
    pitch_s = f'{pitch:+.0f}Hz'

    groups, cur = [], []
    for i, ln in enumerate(S['lines']):
        cur.append(i)
        if re.search(r'[.?!]["\')]*$', ln['text'].strip()) or ln.get('break') or i == len(S['lines']) - 1:
            groups.append(cur); cur = []

    out = [np.zeros(int(S.get('lead', 0.5) * SR))]
    t = len(out[0]) / SR
    lines = [None] * len(S['lines'])
    words = []

    for g in groups:
        # split the sentence where a line asks for a pause ("pre": 0.3), speak each part separately
        subs, sub, pre = [], [], 0.0
        for i in g:
            p = float(S['lines'][i].get('pre', 0) or 0)
            if p > 0:
                if sub: subs.append((sub, pre))
                sub, pre = [i], p
            else:
                sub.append(i)
        subs.append((sub, pre))
        for sg, pre in subs:
            if pre > 0:
                out.append(np.zeros(int(pre * SR))); t += pre
            text = ' '.join(S['lines'][i]['text'] for i in sg)
            x, heard = say(text, voice, rate, pitch_s)
            n = len(x) / SR
            toks = [(w, i) for i in sg for w in S['lines'][i]['text'].split() if norm(w)]
            times = align([w for w, _ in toks], heard, n)
            for (w, i), (s, e) in zip(toks, times):
                words.append({'w': w, 'line': i, 's': round(t + s, 3), 'e': round(t + e, 3)})
            for i in sg:
                ws = [w for w in words if w['line'] == i]
                lines[i] = {'i': i, 'text': S['lines'][i]['text'],
                            'start': round(ws[0]['s'], 3), 'end': round(ws[-1]['e'], 3)}
                print(f'{i:2d} {lines[i]["start"]:6.2f}-{lines[i]["end"]:6.2f}  {S["lines"][i]["text"]}', flush=True)
            out.append(x)
            t += n
        gap = np.zeros(int(float(S['lines'][g[-1]].get('gap', S.get('gap', 0.3))) * SR))
        out.append(gap)
        t += len(gap) / SR

    out.append(np.zeros(int(float(S.get('outro', 1.0)) * SR)))
    y = np.concatenate(out)
    y = y / (np.abs(y).max() + 1e-9) * 0.9
    (P / 'data').mkdir(exist_ok=True)
    wavfile.write(P / 'data/narration.wav', SR, (y * 32767).astype(np.int16))
    dur = len(y) / SR
    (P / 'data/lines.json').write_text(json.dumps({'duration': round(dur, 3), 'voice': voice, 'speed': speed,
                                                   'pitch': pitch, 'lines': lines}, indent=1))
    (P / 'data/words.json').write_text(json.dumps(words, indent=1))
    (P / 'data/words.txt').write_text('\n'.join(f"{w['s']:7.2f} {w['e']:7.2f}  L{w['line']:<2d} {w['w']}" for w in words))
    print(f'data/narration.wav ({dur:.2f} s, {voice} x{speed} {pitch_s}) + data/lines.json + data/words.json ({len(words)} words)')


if __name__ == '__main__':
    main()
