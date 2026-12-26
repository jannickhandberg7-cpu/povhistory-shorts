#!/usr/bin/env python3
"""python3 ../mix_long.py music.wav out.wav : voice lines by timeline.json + ducked music, -14 LUFS."""
import json,subprocess,sys,os,re
import numpy as np
SR=48000;T=json.load(open('timeline.json'));N=int(T['dur']*SR)
def rd(p,ch):
    b=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac',str(ch),'-ar',str(SR),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,'<f4').reshape(-1,ch).astype(float)
def lufs(p):
    r=subprocess.run(['ffmpeg','-hide_banner','-i',p,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1])
V=np.zeros(N)
# every chapter gets the same loudness
for c in T['chapters']:
    g=10**((-17-lufs(f"audio/{c['id']}.mp3"))/20)
    for l in T['lines'][c['first']:c['first']+c['n']]:
        a=rd(l['file'] if os.path.exists(l['file']) else 'audio/'+l['file'],1)[:,0]*g;i=int(l['s']*SR);n=min(len(a),N-i);V[i:i+n]+=a[:n]
M=rd(sys.argv[1],2)[:N];M=np.pad(M,((0,N-len(M)),(0,0)))
# the music sinks a little under the voice and comes back slowly in the pauses
h=SR//100;e=np.sqrt(np.add.reduceat(V**2,np.arange(0,N,h))/h);k=0;d=np.zeros(len(e))
for i,x in enumerate(e):
    q=1. if x>.006 else 0.;k+=(q-k)*(.12 if q>k else .016);d[i]=k
d=np.interp(np.arange(N),np.arange(len(d))*h,d)
gain=float(os.environ.get('MUSIC','.24'))
X=V[:,None]+M*gain*(1-.42*d)[:,None]
p=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(SR),'-i','-','/tmp/claude-0/s/169686880891/scratchpad/full/ten/raw.wav'],input=X.astype('<f4').tobytes(),check=True)
raw='/tmp/claude-0/s/169686880891/scratchpad/full/ten/raw.wav';g=-14-lufs(raw)
subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f'volume={g:.2f}dB,alimiter=limit=0.82:level=0:attack=4:release=60','-ar',str(SR),sys.argv[2]],check=True)
s=V[e.repeat(h)[:N]>.006];print('mix',round(lufs(sys.argv[2]),1),'LUFS; voice/music dB',round(20*np.log10(np.sqrt((s**2).mean())/(np.sqrt((M**2).mean())*gain*.6)),1))
