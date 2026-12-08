import wave, numpy as np, json
w=wave.open('voice_raw.wav'); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
CUT=[(45.10,45.88)]            # "divided" (Sakib's note, 2026-12-09)
keep=np.ones(len(a),bool)
for s,e in CUT: keep[int(s*sr):int(e*sr)]=False
# time map raw->cut
f=0.02; hop=int(f*sr); n=len(a)//hop
db=np.array([20*np.log10(np.sqrt((a[i*hop:(i+1)*hop]**2).mean())+1e-9) for i in range(n)])
sp=(db>-40)&np.array([keep[i*hop:(i+1)*hop].all() for i in range(n)])
# regions
regs=[];i=0
while i<n:
    if sp[i]:
        j=i
        while j<n and sp[j]: j+=1
        regs.append([i*f,j*f]); i=j
    else: i+=1
# merge gaps < 0.15 s (inside words), pad 0.04
m=[regs[0]]
for r in regs[1:]:
    if r[0]-m[-1][1]<0.15: m[-1][1]=r[1]
    else: m.append(r)
m=[r for r in m if r[1]-r[0]>0.06]
for r in m: r[0]=max(0,r[0]-0.04); r[1]=r[1]+0.05
BHUL=(50.1,51.3)
B=[8.9,18.1,29.5,38.3,40.3,50.1,51.3,55.8,67.0,71.6,75.9,79.2]  # section changes, //, around Bhul
out=[]; tmap=[]; t=0.0
lead=0.05
out.append(np.zeros(int(lead*sr),np.float32)); t=lead
for k,(s,e) in enumerate(m):
    seg=a[int(s*sr):int(e*sr)]; segk=keep[int(s*sr):int(e*sr)]
    seg=seg[segk]
    tmap.append([round(s,3),round(e,3),round(t,3)])
    out.append(seg); t+=len(seg)/sr
    if k+1<len(m):
        g0,g1=e,m[k+1][0]; gap=g1-g0
        near=[b for b in B if g0-0.3<=b<=g1+0.3]
        tgt=(0.30 if any(b in BHUL for b in near) else 0.22) if near else 0.12
        g=min(gap,tgt)
        # use real room tone from the gap's middle
        mid=(g0+g1)/2; rt=a[int((mid-g/2)*sr):int((mid-g/2)*sr)+int(g*sr)]
        if len(rt)<int(g*sr): rt=np.zeros(int(g*sr),np.float32)
        out.append(rt); t+=g
out.append(np.zeros(int(0.3*sr),np.float32))
y=np.concatenate(out)
o=wave.open('voice_tight_v2.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr)
o.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); o.close()
json.dump(tmap,open('tmap_v2.json','w'))
print('regions',len(m),'length',round(len(y)/sr,2))
