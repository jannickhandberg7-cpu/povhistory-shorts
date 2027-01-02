# Run after timeline.py: python3 song.py <song.wav> <out.wav>
# Cuts the song so its big moment lands right after "Here it comes", one second of silence before it.
# Also writes the shape of the music into timeline.json, so the drawn bars follow the real sound. The song itself is not in the repo.
import sys,json,subprocess,numpy as np
SR=48000;WAV,OUT=sys.argv[1:3]
A0,B0,DROP,GAP=16.2,55.87,71.83,.97          # first part starts, build-up starts, the big moment, silence before it (seconds in the song)
HIT=DROP-A0-6*3.988                           # six bars are skipped, so the beat stays the same across the join
T=json.load(open("timeline.json"));L=T["lines"];D=T["dur"];N=int(D*SR)
s=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",WAV,"-ac","2","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
t=np.arange(N)/SR;J=HIT-(DROP-B0)             # J = time of the join in the video
def seg(at):return s[int(at*SR):int(at*SR)+N]
k=np.clip((t-J+.25)/.5,0,1)[:,None]
a,b=seg(A0),seg(B0-J);m=a*np.cos(k*np.pi/2)+b*np.sin(k*np.pi/2)
# even out the loudness slowly, so the quiet intro and the verse sit at the same level
p=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(300)/300,"same"));e=np.interp(t,np.arange(len(p))*.01,p)
flat=.13/np.maximum(e,.02);flat=np.where(t<HIT-GAP,flat,.13/np.sqrt((s[int(DROP*SR):int((DROP+6)*SR)]**2).mean()))
last=L[5]
g=np.interp(t,[0,.4,HIT-4,HIT-GAP-.03,HIT-GAP,HIT-.004,HIT,last["s"]-.55,last["s"]-.05,last["e"]-.05,last["e"]+.35,D-.55,D-.02],[0,.5,.5,.72,0,0,1.15,1.15,.5,.5,.85,.85,0])
m=m*(flat*g)[:,None]
import wave
w=wave.open(OUT,"wb");w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(m,-1,1)*32767).astype("<i2").tobytes());w.close()
n=60;mono=m.mean(1);r=np.array([np.sqrt((c**2).mean()) for c in np.array_split(mono,n)])
pk=np.array([np.abs(np.diff(c[::40])).mean() for c in np.array_split(mono,n)]);r=r*(.75+.5*(pk/pk.max()))
T["hit"]=round(HIT,3);T["wave"]=[round(float(v),3) for v in np.clip(r/np.percentile(r,97),.05,1)]
ed=np.geomspace(60,7000,17);E=[];W=4096
for i in range(int((D-HIT)*30)+1):
    c=int((HIT+i/30)*SR);q=mono[max(0,c-W//2):c+W//2]
    if len(q)<W:q=np.pad(q,(0,W-len(q)))
    f=np.abs(np.fft.rfft(q*np.hanning(W)));z=np.fft.rfftfreq(W,1/SR);E.append([f[(z>=ed[j])&(z<ed[j+1])].max() for j in range(16)])
E=np.log1p(np.array(E));E=np.clip((E-np.percentile(E,5,0))/(np.percentile(E,98,0)-np.percentile(E,5,0)+1e-6),0,1)
for i in range(1,len(E)):E[i]=np.maximum(E[i],E[i-1]*.86)
T["ev"]=[[int(v*99) for v in r] for r in E];json.dump(T,open("timeline.json","w"))
print("hit",round(HIT,2),"last word before",round(L[4]["e"],2),"join",round(J,2),"length",round(D,2));print(T["wave"])
