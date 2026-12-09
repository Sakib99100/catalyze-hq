import wave, numpy as np, json
def rd(p):
    w=wave.open(p); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    assert w.getframerate()==48000, p; return a
SR=48000; DUR=62.46; W=56.71   # W = end-card wipe start
v=rd('work/voice_clean_v2.wav')
out=np.zeros(int(DUR*SR),np.float32); out[:len(v)]+=v[:len(out)]
S={k:rd(f'sfx/{k}.wav') for k in ['thump','pop','tick','whoosh','ding','chime']}
# (time, sfx, gain dB): cue times from sync-map.md (v2)
cues=[(1.80,'thump',-6),(4.52,'pop',-8),(6.45,'whoosh',-12),(12.82,'whoosh',-16),
      (35.24,'thump',-4),
      *[(42.48+k*0.055,'tick',-10) for k in range(14)],
      (44.72,'ding',-9),(50.08,'ding',-10),(52.98,'ding',-10),
      (W-0.17,'whoosh',-11),(W+0.92,'chime',-9)]
for t,k,g in cues:
    s=S[k]*10**(g/20); i=int(t*SR); out[i:i+len(s)]+=s[:max(0,len(out)-i)]
out*=0.85   # headroom: no clipping before the final gain
o=wave.open('work/mix_pre_v4.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR)
o.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes()); o.close()
json.dump(cues,open('work/sfx_cues_v4.json','w'))
print('peak',float(np.abs(out).max()))
