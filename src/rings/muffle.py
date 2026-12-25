"""Muffle the song (24 dB/oct low-pass) while the ball is trapped, open it up while rings collapse. usage: muffle.py WAV PRESET.json"""
import sys, json, wave, numpy as np
f,p=sys.argv[1:3]; C=json.load(open(p)); beat=60/C['bpm']; CUT=C.get('cutoff',800)
w=wave.open(f); SR=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768; w.close(); n=len(x); t=np.arange(n)/SR
N=n+SR; F=np.fft.rfftfreq(N,1/SR); H=1/np.sqrt(1+(F/CUT)**8)
lo=np.stack([np.fft.irfft(np.fft.rfft(x[:,c],N)*H,N)[:n] for c in (0,1)],1)
runs=[[a*beat,b*beat] for a,b in C['runs']]; runs[-1][1]=1e9          # stays open after the escape
o=np.zeros(n)
for a,b in runs: o=np.maximum(o,np.clip((t-a+.03)/.03,0,1)*np.clip((b+.05-t)/.05,0,1))   # fully open exactly on the beat
shut=o==0; g=min(2.,np.sqrt((x[shut]**2).mean()/(lo[shut]**2).mean())); print('makeup gain dB',round(20*np.log10(g),1))
y=x*np.sin(o*np.pi/2)[:,None]**2+lo*g*np.cos(o*np.pi/2)[:,None]**2; y*=min(1,.98/np.abs(y).max())
w=wave.open(f,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype('<i2').tobytes())
