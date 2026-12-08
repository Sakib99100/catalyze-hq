import json, sys
T1=json.load(open('tmap.json')); T2=json.load(open('tmap_v2.json'))
CUT=(45.10,45.88)
def seglen(s,e):  # cut-aware length of a raw region
    L=e-s
    if s<CUT[1] and e>CUT[0]: L-=min(e,CUT[1])-max(s,CUT[0])
    return L
def to_raw(tt):
    best=None
    for s,e,t in T1:
        if t-0.3<=tt<=t+seglen(s,e)+0.3:
            d=tt-t; r=s+d
            if s<CUT[0]<r: r+=CUT[1]-CUT[0]
            return r
    raise ValueError(tt)
def to_v2(r):
    for s,e,t in T2:
        if s-0.3<=r<=e+0.3:
            d=r-s
            if s<CUT[0] and r>CUT[1]: d-=CUT[1]-CUT[0]
            return t+d
    raise ValueError(r)
def v1_to_v2(tc): return to_v2(to_raw(tc*1.04))/1.06
if __name__=='__main__':
    for x in sys.argv[1:]: print(x, round(v1_to_v2(float(x)),2))
