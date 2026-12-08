import wave, numpy as np, json
def rd(p):
    w=wave.open(p); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    assert w.getframerate()==48000; return a
SR=48000; DUR=70.0
v=rd('work/voice_clean.wav')
out=np.zeros(int(DUR*SR),np.float32); out[:len(v)]+=v
S={k:rd(f'sfx/{k}.wav') for k in ['thump','pop','tick','whoosh','ding','chime']}
# (time, sfx, gain in dB) — cue times from sync-map.md
cues=[(2.06,'thump',-6),(4.96,'pop',-8),(7.25,'whoosh',-12),
      (39.16,'thump',-4),
      *[(43.95+k*0.055,'tick',-10) for k in range(14)],
      (49.40,'ding',-9),(55.40,'ding',-10),(58.54,'ding',-10),
      (62.35,'whoosh',-11),(63.0,'chime',-9)]
for t,k,g in cues:
    s=S[k]*10**(g/20); i=int(t*SR); out[i:i+len(s)]+=s[:len(out)-i]
o=wave.open('work/mix_pre.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR)
o.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes()); o.close()
json.dump(cues,open('work/sfx_cues.json','w'))
print('peak',float(np.abs(out).max()))
