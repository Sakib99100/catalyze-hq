# Ep. 2 voice edit (Sakib's recording only; nothing generated).
# Pauses per reel.md v2.7: 0.12 s between phrases, 0.22 s at section changes, 0.30 s around "Bhul" and the hook's "44 … grams?".
# Stray sounds after the last word (raw 89.5 s +) are dropped.
import wave, numpy as np, json
w = wave.open('work/voice_raw.wav'); sr = w.getframerate()
a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
END = 89.60                                   # after "Academy."; later blips are not speech
a = a[:int(END * sr)]
f = 0.02; hop = int(f * sr); n = len(a) // hop
db = np.array([20 * np.log10(np.sqrt((a[i*hop:(i+1)*hop]**2).mean()) + 1e-9) for i in range(n)])
sp = db > -40
regs = []; i = 0
while i < n:
    if sp[i]:
        j = i
        while j < n and sp[j]: j += 1
        regs.append([i*f, j*f]); i = j
    else: i += 1
m = [regs[0]]
for r in regs[1:]:
    if r[0] - m[-1][1] < 0.15: m[-1][1] = r[1]
    else: m.append(r)
m = [r for r in m if r[1] - r[0] > 0.06]
for r in m: r[0] = max(0, r[0] - 0.04); r[1] = min(END, r[1] + 0.05)
SECTION = [4.7, 15.6, 23.7, 33.2, 46.8, 55.9, 63.2, 75.9, 84.5]   # gaps between lines L1..L10 (raw s)
DRAMA = [3.2, 58.8, 60.1]                                          # "44 … grams?", around "Bhul!"
out = [np.zeros(int(0.05*sr), np.float32)]; t = 0.05; tmap = []
for k, (s, e) in enumerate(m):
    seg = a[int(s*sr):int(e*sr)]
    tmap.append([round(s, 3), round(e, 3), round(t, 3)])
    out.append(seg); t += len(seg) / sr
    if k + 1 < len(m):
        g0, g1 = e, m[k+1][0]; gap = g1 - g0
        inn = lambda L: any(g0 - 0.3 <= b <= g1 + 0.3 for b in L)
        tgt = 0.30 if inn(DRAMA) else (0.22 if inn(SECTION) else 0.12)
        g = min(gap, tgt)
        mid = (g0 + g1) / 2; rt = a[int((mid - g/2)*sr):int((mid - g/2)*sr) + int(g*sr)]
        if len(rt) < int(g*sr): rt = np.zeros(int(g*sr), np.float32)
        out.append(rt); t += g
out.append(np.zeros(int(0.3*sr), np.float32))
y = np.concatenate(out)
o = wave.open('work/voice_tight.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr)
o.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); o.close()
json.dump(tmap, open('work/tmap.json', 'w'))
print('regions', len(m), 'length', round(len(y) / sr, 2))
