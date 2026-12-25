"""Choreography: ball bounces (specular, on the beat), ring gaps, per-frame data. usage: plan.py OUTDIR [PRESET.json]"""
import sys, json, numpy as np
from PIL import Image, ImageDraw, ImageFont
out=sys.argv[1]; FPS=60; R=300.; BR=11.
# run times are in beats; keep rings/s just above FPS so the lines drift slowly inwards
# palette: 5 linear-light RGB stops the rings cycle through; bg: background
C=dict(palette=[[.03,.62,1],[.10,.20,1],[.45,.07,1],[1,.06,.55],[1,.28,.22]],bg=[.012,.010,.030],pulse=1,bpm=120,edge=56,dur=34.5,runs=[[8,16],[20,26],[30,38],[42,44],[48,56]],rings=[250,188,250,62,250])
if len(sys.argv)>2: C.update(json.load(open(sys.argv[2])))
BEAT=60/C['bpm']; DUR=C['dur']; RUNS=[(a*BEAT,b*BEAT) for a,b in C['runs']]; CNT=C['rings']; N=sum(CNT); END=RUNS[-1][1]
rng=np.random.default_rng(11); D=np.pi/180
wrap=lambda x:(x+np.pi)%(2*np.pi)-np.pi
theta=lambda t:.62*t+.35*np.sin(t*.45)
def prog(t): return sum(np.clip((t-a)/(b-a),0,1)*c for (a,b),c in zip(RUNS,CNT))
HW=48*D                      # half gap width
gc=np.zeros(N+1); L=np.zeros(N+1); Q=np.zeros(N+1)
def spikes(n):
    w=np.convolve(rng.normal(size=n+8),np.ones(9)/9,'valid')*14*D
    return w+rng.uniform(-7,7,n)*D
L[:]=HW+spikes(N+1); Q[:]=HW+spikes(N+1)
bounces=[]                   # (time, angle)
phase_start=0.; phi=C.get('phi',2.4); gw=None; n0=0
gapw=phi+2.0                 # world gap centre of innermost ring at t=0
for k,(a,b) in enumerate(RUNS):
    m=round((a-phase_start)/BEAT); g_T=gapw+theta(a)-theta(phase_start)
    best=None
    for gw0 in (np.linspace(0,6.2,60) if k==0 else phi+sgn0*(HW+np.arange(8,C["edge"],3)*D)):
     g_T=gw0+theta(a)-theta(phase_start)
     for off in np.linspace(-22,22,23)*D:
         for w in range(-m,2*m+1):
             d=(g_T+off-phi+2*np.pi*w)/m
             dev=abs(d-np.pi)
             if not 6*D<dev<70*D: continue
             clr=min((abs(wrap(phi+d*j-gw0-theta(phase_start+j*BEAT)+theta(phase_start))) for j in range(m)),default=9)
             if clr<HW+3*D: continue
             sc=-abs(dev-25*D)-abs(off)*.3-(k>0)*.3*abs(wrap(gw0-phi))
             if best is None or sc>best[0]: best=(sc,d,off,gw0)
    assert best,('no path',k)
    _,d,off,gapw=best
    for j in range(m+1): bounces.append((phase_start+j*BEAT,phi+d*j,j==m))
    ball=phi+d*m; cnt=CNT[k]; RATE=cnt/(b-a); ids=np.arange(n0,n0+cnt)
    x=(ids-n0)/cnt; tt=a+(ids-n0)/RATE
    slack=-off*(1-np.clip(x*4,0,1))+30*D*np.sin(2*np.pi*(x*(b-a)*.42)+k)*np.clip(x*4,0,1)
    last=k==len(RUNS)-1
    n1=n0+cnt; sgn=C['signs'][k] if 'signs' in C else 1 if k%2 else -1
    if not last:             # drift until the gap edge crosses the ball -> blocked
        e=np.clip((ids-(n1-22))/22,0,1); slack=slack*(1-e)+sgn*(HW-6*D)*e
    gc[ids]=ball+slack-theta(tt)
    if k==0: gc[0]=gapw-theta(0)
    else: gc[n0]=gapw-theta(phase_start)
    L[n0]=Q[n0]=HW
    # keep ball clear of both edges
    L[ids]=np.maximum(L[ids],slack+4*D); Q[ids]=np.maximum(Q[ids],-slack+4*D)
    if not last:
        gapw=ball+sgn*(HW+20*D); gc[n1]=gapw-theta(b); L[n1]=Q[n1]=HW
        phi=ball; sgn0=sgn; phase_start=b; n0=n1
# verify against the ring data itself
def ingap(n,ang,t):
    x=wrap(ang-theta(t)-gc[n]); return -L[n]<x<Q[n]
for t,ang,esc in bounces: assert ingap(int(prog(t)+1e-6),ang,t)==esc,(t,esc)
for (a,b),c in zip(RUNS,CNT):
    ang=[p for s,p,e in bounces if abs(s-a)<1e-6 and e][0]
    for t in np.arange(a,b-1e-6,(b-a)/c): assert ingap(int(prog(t)+1e-6),ang,t),t
print('choreography verified',len(bounces),'contacts')
pt=lambda ang:np.array([np.cos(ang),np.sin(ang)])*(R-BR-3)
def ball(t):
    if t<0: t=0
    for (t0,a0,e0),(t1,a1,_) in zip(bounces,bounces[1:]):
        if not e0 and t0<=t<t1: return pt(a0)+(pt(a1)-pt(a0))*(t-t0)/(t1-t0)
    for s,p,e in bounces:
        if e:
            A,B=[r for r in RUNS if abs(r[0]-s)<1e-6][0]
            if A<=t<B: return pt(p)
    s,p,e=bounces[-1]
    return pt(p)+np.array([np.cos(p),np.sin(p)])*1000*(t-END)
F=int(DUR*FPS); rows=[]
en=0.
for i in range(F):
    t=i/FPS; run=any(a<=t<b for a,b in RUNS); en+=((1. if run else 0.)-en)*(.25 if run else .1)
    hits=[(t-s,p) for s,p,e in bounces if s<=t+1e-9]; age,ha=hits[-1]
    kick=np.exp(-((t+1e-6)%(BEAT*C['pulse']))*7) if (run or t>=END+1) else 0
    fin=np.clip((t-END-1)/.9,0,1); fin=fin*fin*(3-2*fin); fade=np.clip((DUR-t)/.8,0,1)
    ca=np.clip(1-(t-END-.3)/.5,0,1)
    row=[t,prog(t+1e-7),theta(t),en,kick,age,wrap(ha),fin,fade,N-int(prog(t)+1e-6),ca]
    for j in range(16): row+=list(ball(t-j*.009))
    rows.append(row)
np.array(rows,'f4').tofile(out+'/frames.bin')
np.stack([gc,L,Q],1).astype('f4').tofile(out+'/rings.bin')
pop=np.concatenate([a+(np.arange(c)+1)*(b-a)/c for (a,b),c in zip(RUNS,CNT)])
pop.astype('f4').tofile(out+'/pop.bin')
f=ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf',88)
im=Image.new('L',(64*10,112)); dr=ImageDraw.Draw(im)
for c in range(10): dr.text((c*64+32,56),str(c),font=f,fill=255,anchor='mm')
np.array(im).tofile(out+'/digits.bin')
np.array(C['palette']+[C['bg']],'f4').tofile(out+'/pal.bin')
open(out+'/info','w').write(f'{F} {N}')
np.save(out+'/bounces.npy',np.array([(t,a,e) for t,a,e in bounces]))
print(F,'frames, starts at gap widths',np.degrees((L+Q).min()),np.degrees((L+Q).max()))
