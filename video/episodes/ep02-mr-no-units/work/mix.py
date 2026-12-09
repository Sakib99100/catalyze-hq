# Ep. 2 mix: Sakib's voice (work/voice_clean.wav) + local SFX on the beats (sync-map.md).
# No music bed: video/brand/music/ is empty. Run from the episode folder.
import wave, numpy as np, json
def rd(p):
    w = wave.open(p); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    assert w.getframerate() == 48000, p; return a
SR = 48000; DUR = 63.91; W = 57.40   # W = end-card wipe start
v = rd('work/voice_clean.wav')
out = np.zeros(int(DUR * SR), np.float32); out[:len(v)] += v[:len(out)]
S = {k: rd(f'sfx/{k}.wav') for k in ['thump', 'pop', 'tick', 'whoosh', 'ding', 'chime']}
cues = [(2.92, 'thump', -6), (5.60, 'pop', -8), (9.78, 'whoosh', -12),
        (12.64, 'whoosh', -17), (17.26, 'pop', -13), (18.95, 'pop', -13), (20.36, 'pop', -10),
        (21.30, 'whoosh', -17),
        *[(22.30 + k * 0.058, 'tick', -12) for k in range(16)],
        (23.44, 'pop', -8), (29.55, 'whoosh', -17), (31.88, 'pop', -11), (34.44, 'pop', -12),
        (35.50, 'whoosh', -17), (38.16, 'pop', -10),
        (39.00, 'thump', -4), (39.55, 'whoosh', -14), (41.18, 'ding', -9),
        (41.95, 'whoosh', -17), (43.94, 'thump', -11), (46.70, 'pop', -9), (49.52, 'ding', -10),
        (50.90, 'whoosh', -17), (51.62, 'ding', -10), (53.32, 'ding', -10), (55.12, 'ding', -10),
        (W - 0.17, 'whoosh', -11), (W + 0.92, 'chime', -9)]
for t, k, g in cues:
    s = S[k] * 10 ** (g / 20); i = int(t * SR); out[i:i + len(s)] += s[:max(0, len(out) - i)]
out *= 0.85   # headroom: no clipping before the final gain
o = wave.open('work/mix_pre.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR)
o.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes()); o.close()
json.dump(cues, open('work/sfx_cues.json', 'w'))
print('peak', float(np.abs(out).max()))
