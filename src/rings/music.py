"""Original 120 BPM track, built around the choreography. usage: music.py OUTDIR"""
import sys, numpy as np, wave
out=sys.argv[1]; SR=44100; DUR=34.5; n=int(SR*DUR); B=.5
RUNS=[(4,8),(10,13),(15,19),(21,22),(24,28)]; rng=np.random.default_rng(3)
f=lambda m:440*2**((m-69)/12)
CH=[(45,[57,60,64,71]),(41,[57,60,65,67]),(48,[55,60,64,71]),(43,[55,59,62,69])]  # Am9 F9 Cmaj7 G9, 1 bar each
bus={k:np.zeros((n,2)) for k in('mus','drum','bell')}
def add(b,x,t,g=1,pan=0):
    i=int(t*SR)
    if i>=n: return
    x=x[:n-i]; bus[b][i:i+len(x)]+=np.stack([x*g*np.sqrt((1-pan)/2),x*g*np.sqrt((1+pan)/2)],1)
T=lambda d:np.arange(int(d*SR))/SR
def saw(fr,d,cut):
    t=T(d); x=0
    for k in range(1,int(min(cut*1.8,9000)/fr)+1): x=x+np.sin(2*np.pi*fr*k*t+k*k)/k/(1+(k*fr/cut)**4)**.5
    return x
def bell(m,d=1.4):
    t=T(d); fr=f(m); return (np.sin(2*np.pi*fr*t+1.6*np.exp(-t*9)*np.sin(2*np.pi*fr*3.01*t))+.3*np.sin(4*np.pi*fr*t)*np.exp(-t*4))*np.exp(-t*4.2)*np.minimum(t*400,1)
def chord(t0,d,cut,g,rel=.06):
    for m in CH[int(t0//2)%4][1]:
        for det,p in((-.09,-.7),(0,0),(.08,.7)):
            x=saw(f(m+det),d,cut); e=np.minimum(np.arange(len(x))/(SR*.012),1)*np.minimum((len(x)-np.arange(len(x)))/(SR*rel),1); add('mus',x*e,t0,g,p)
def noise(d,lo,hi):
    x=np.fft.rfft(rng.normal(size=int(d*SR))); fr=np.fft.rfftfreq(int(d*SR),1/SR); x*=(fr>lo)*(fr<hi); y=np.fft.irfft(x,int(d*SR)); return y/y.std()*.3
t=T(.32); KICK=np.sin(2*np.pi*(46*t+130/28*(1-np.exp(-t*28))))*np.exp(-t*9)*np.minimum((.32-t)*60,1)
t=T(.06); HAT=noise(.06,7000,16000)*np.exp(-t*70); t=T(.16); OH=noise(.16,6500,15000)*np.exp(-t*22); t=T(.25); CLAP=noise(.25,900,7000)*np.exp(-t*20)
inrun=lambda t:any(a-1e-6<=t<b-1e-6 for a,b in RUNS)
side=np.ones(n)
ARP=[0,2,1,3,2,1,3,2]
for s in range(int(28/.125)):                         # 16th grid
    t0=s*.125; root,ch=CH[int(t0//2)%4]
    if inrun(t0):
        if s%4==0:
            add('drum',KICK,t0,1.0); i=int(t0*SR); m=int(.3*SR); side[i:i+m]=np.minimum(side[i:i+m],.22+.78*np.linspace(0,1,m)**1.3)
        if s%8==4: add('drum',CLAP,t0,.5)
        if s%4==2: add('drum',OH,t0,.55,.15)
        add('drum',HAT,t0,.22+.14*(s%2==0),-.2)
        if s%4!=0: x=saw(f(root-12),.115,420)+1.0*np.sin(2*np.pi*f(root-12)*T(.115)); add('mus',x*np.minimum((len(x)-np.arange(len(x)))/600,1),t0,.34)
        add('bell',bell(ch[ARP[s%8]]+(24 if s%16>7 else 12),.5),t0,.12,.6*np.sin(s*1.3))
prev=0
for a,b in RUNS+[(28,28)]:
    # quiet, filtered chords while the ball is trapped
    t0=prev
    while t0<a-1e-6: e=min(a,(t0//2+1)*2); chord(t0,e-t0,650,.05,.1); add('mus',np.sin(2*np.pi*f(CH[int(t0//2)%4][0]-12)*T(e-t0))*np.minimum((e-t0-T(e-t0))*20,1),t0,.22); t0=e
    d=min(1.5,a-prev)                                 # riser into the escape
    if a<28: x=noise(d,1500,9000)*(T(d)/d)**3; add('mus',x,a-d,.4)
    t0=a
    while t0<b-1e-6: e=min(b,(t0//2+1)*2); chord(t0,e-t0,3200,.075); t0=e
    if b>a: t=T(1.2); add('drum',noise(1.2,2500,14000)*np.exp(-t*3.5),a,.5); 
    prev=b
for i,(t0,_,esc) in enumerate(np.load(out+'/bounces.npy')):   # one note per bounce
    ch=CH[int(t0//2)%4][1]; add('bell',bell(ch[[0,2,3,1][i%4]]+12+12*(i%8>5)),t0,.5,.4*(-1)**i); add('bell',bell(ch[0],1),t0,.2)
    t=T(.12); add('drum',np.sin(2*np.pi*(70*t+3*(1-np.exp(-t*50))))*np.exp(-t*30),t0,.55)
pop=np.fromfile(out+'/pop.bin','f4')                  # soft glassy tick per ring, pitch rises through each run
for (a,b) in RUNS:
    p=pop[(pop>a)&(pop<=b+1e-3)][::4]
    for i,x in enumerate(p):
        sc=[0,3,5,7,10]; o=int(i/len(p)*12); t=T(.05); add('bell',np.sin(2*np.pi*f(81+12*(o//5)+sc[o%5])*t)*np.exp(-t*90),x,.10,rng.uniform(-.8,.8))
# finale: impact + bloom
t=T(2.5); add('drum',np.sin(2*np.pi*(34*t+40/6*(1-np.exp(-t*6))))*np.exp(-t*2),28,1.0); add('drum',noise(2.5,300,9000)*np.exp(-t*3),28,.6)
for i,m in enumerate([81,76,72,69]): add('bell',bell(m+12,1.5),28+i*.25,.35,.5*(-1)**i)
def pad(m,t0,d,g):
    t=T(d)
    for det,p in((-.07,-.8),(.07,.8)): add('mus',saw(f(m+det),d,1500)*np.minimum(t/.5,1)*np.minimum((d-t)/1.2,1),t0,g,p)
for (r,ch),t0,d in((CH[1],29,2.6),(CH[2],31,3.5)):
    for m in ch: pad(m,t0,d,.07)
    pad(r-12,t0,d,.16)
for k in range(11):
    t0=29+k*.5; add('drum',KICK,t0,.6*(1-k/14)); ch=CH[1 if t0<31 else 2][1]; add('bell',bell(ch[k%4]+24,1.6),t0,.22,.5*(-1)**k)
def rev(x,d,g):
    m=int(d*SR); t=np.arange(m)/SR; N=2**20*2; r=[]
    for c in range(2):
        ir=noise(d,250,7000)*np.exp(-t*5.5/d); ir/=np.sqrt((ir**2).sum()); r.append(np.fft.irfft(np.fft.rfft(x[:,c],N)*np.fft.rfft(ir,N),N)[:n])
    return x+g*np.stack(r,1)
mix=rev(bus['mus'],1.4,.22)*side[:,None]*.8+rev(bus['bell'],2.4,.5)*(.55+.45*side[:,None])*.75+rev(bus['drum'],.8,.08)*.85
mix*=np.minimum((DUR-np.arange(n)/SR)/.9,1)[:,None]
mix=np.tanh(mix/np.abs(mix).max()*2.2); mix*=.89/np.abs(mix).max()
w=wave.open(out+'/music.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes())
