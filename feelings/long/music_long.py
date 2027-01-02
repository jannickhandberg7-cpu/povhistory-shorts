#!/usr/bin/env python3
"""Own quiet music for a long video: soft pad + felt piano, written in numpy (no samples, no licence).
   python3 ../music_long.py out.wav   (reads timeline.json; each chapter gets its own chords)"""
import json,sys,wave
import numpy as np
SR=44100; rng=np.random.default_rng(7)
T=json.load(open('timeline.json')); N=int((T['dur']+.1)*SR)
f=lambda m:440*2**((m-69)/12)
# chords as midi notes (bass, then the rest)
Dm=[38,57,62,65,69];Bb=[34,58,62,65,69];F=[41,57,60,65,69];C=[36,55,60,64,67];Gm=[31,58,62,67,70];Am=[33,57,60,64,69]
Bbm7=[34,57,62,65,72];Fs=[41,57,60,67,72];Cs=[36,55,62,64,67];Dm9=[38,57,60,65,76];Em=[40,55,59,64,71];G=[31,55,59,62,71]
PROG={'intro':[Dm,Bb,F,C],'doorway':[Dm9,Bbm7,Fs,Cs],'dejavu':[Dm,F,Dm,F,Gm,Bb],'jamaisvu':[Am,Dm9,Am,Em],'frisson':[Bb,C,Dm,F],
 'cute':[F,C,Bb,F],'opia':[Dm9,Gm,Dm9,Am],'kenopsia':[Dm,Dm9,Gm,Am],'staircase':[Gm,Dm,Bb,C],'anemoia':[Bbm7,Fs,Cs,Dm9],'sonder':[Bb,F,C,Dm9]}
L=np.zeros(N+SR*8);R=np.zeros(N+SR*8)
def put(sig,s,g,pan):
    i=int(s*SR)
    if i<0:sig=sig[-i:];i=0
    e=min(len(L),i+len(sig))
    if e<=i:return
    L[i:e]+=sig[:e-i]*g*np.cos((pan+1)*np.pi/4);R[i:e]+=sig[:e-i]*g*np.sin((pan+1)*np.pi/4)
def pad(m,d,ph):
    t=np.arange(int(d*SR))/SR;a=np.minimum(1,t/2.6)*np.minimum(1,(d-t)/2.6);a=a*a*(3-2*a);w=0
    for h,g in((1,1),(2,.28),(3,.1),(4,.04)):
        for c in(-4,3):w=w+g*np.sin(2*np.pi*f(m)*h*2**(c/1200)*t+ph*h+c)
    return w*a*(1+.12*np.sin(2*np.pi*.11*t+ph))
def key(m,v):
    d=4.6;t=np.arange(int(d*SR))/SR;w=0;fr=f(m)
    for h in range(1,8):
        q=fr*h*np.sqrt(1+.0004*h*h)
        if q<6000:w=w+np.exp(-t*(.75+.55*h)*(fr/300)**.35)*np.sin(2*np.pi*q*t)*v**(.55*h)/h**1.25
    n=rng.normal(size=len(t));n=np.convolve(n,np.ones(60)/60,'same')*np.exp(-t*55)*.22
    return (w+n)*np.minimum(1,t/.009)*np.minimum(1,(d-t)/.4)
BEAT=60/66;BAR=BEAT*8
for ci,c in enumerate(T['chapters']):
    s,e=c['s'],c['e'];P=PROG.get(c['id']) or list(PROG.values())[(ci*3+2)%len(PROG)];n=max(1,round((e-s)/BAR));bar=(e-s)/n
    for b in range(n):
        ch=P[b%len(P)];t0=s+b*bar;last=b==n-1
        put(pad(ch[0],bar+2.4,b),t0-1.2,.024,0)
        for j,m in enumerate(ch[1:]):put(pad(m,bar+2.4,j*1.7+b),t0-1.2,.021,(-.5,.45,-.2,.6)[j])
        # a few piano notes, never busy
        up=[ch[1]+12,ch[2]+12,ch[3]+12,ch[4]+12];pat=[(0,ch[2]),(1,up[1]),(2.5,up[2])] if b%2==0 else [(0,ch[1]),(1.5,up[3]),(3,up[1]),(5,up[2])]
        if c['id']in('frisson','anemoia','sonder')and b%2==0:pat+=[(4,up[3]),(5.5,up[2])]
        if c['id']=='kenopsia':pat=pat[:2]
        for q,m in pat:
            x=t0+q/8*bar+rng.uniform(-.012,.02);put(key(m,rng.uniform(.4,.56)),max(0,x),.11,rng.uniform(-.4,.4))
# room
M=np.stack([L,R]);k=int(2.8*SR);tt=np.arange(k)/SR;nf=1<<int(np.ceil(np.log2(M.shape[1]+k)));out=[]
for x in M:
    ir=rng.normal(size=k)*np.exp(-tt*2.1);ir=np.convolve(ir,np.ones(9)/9,'same');ir/=np.sqrt((ir**2).sum())
    out.append(x*.72+.36*np.fft.irfft(np.fft.rfft(x,nf)*np.fft.rfft(ir,nf),nf)[:len(x)])
M=np.array(out)[:,:N];F2=np.fft.rfft(M);fr=np.fft.rfftfreq(N,1/SR);M=np.fft.irfft(F2/(1+(fr/3400)**4)*(fr**2/(fr**2+34**2)),N)
t=np.arange(N)/SR;M*=np.minimum(1,t/.8)*np.clip((N/SR-t)/3.2,0,1)
M/=np.abs(M).max()/.7
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((M.T*32767).astype('<i2').tobytes())
print('music',round(N/SR,1),'s')
