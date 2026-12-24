# the same spot flips from gold to blue. python3 flip.py seconds flip_time out.mp4
import sys,subprocess,math,numpy as np
from PIL import Image
D=float(sys.argv[1]);T=float(sys.argv[2]);F=30;W,H=1080,1920
A=Image.open("k20.png").convert("RGB");B=Image.open("c05.png").convert("RGB").resize(A.size,Image.LANCZOS)
a=np.asarray(A).astype(np.float32);b=np.asarray(B).astype(np.float32)
warm=np.clip((a[...,0]-a[...,2])/60,0,1)[...,None];gray=a.min(2,keepdims=True)*np.array([.92,.97,1.05]);dark=a*(1-warm)+gray*warm*.55
yy,xx=np.mgrid[0:a.shape[0],0:a.shape[1]];r=np.hypot(xx-a.shape[1]*.5,yy-a.shape[0]*.47)[...,None]/a.shape[1]
w0,h0=A.size;UP=.075;s=lambda x:max(0,min(1,x))**2*(3-2*max(0,min(1,x)))
p=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(F),"-i","-","-c:v","libx264","-crf","14","-pix_fmt","yuv420p",sys.argv[3]],stdin=subprocess.PIPE)
for i in range(int(D*F)):
    t=i/F;g=1-s((t-(T-.75))/.7);g*=1+.1*math.sin(t*5.2)
    if T-.75<t<T: g*=.6+.4*math.sin(t*60)**2
    k=s((t-T)/.15);k*=1+.12*math.sin(t*6.5)*(t>T+.5)
    if T<t<T+.3: k*=.6+.4*math.sin(t*80)**2
    f=dark+(a-dark)*g
    if k>0:                      # blue spreads outward from the center
        m=np.clip(((t-T)*1.1-r)/.12+1,0,1)*k;f=f+(b*1.08-f)*m
    f=np.clip(f,0,255).astype(np.uint8);z=1.10+.10*t/D;cw=w0/z;ch=cw*H/W;x=min(max(w0*.5-cw/2,0),w0-cw);y=h0*.455-ch/2+UP*h0
    p.stdin.write(Image.fromarray(f).transform((W,H),Image.AFFINE,(cw/W,0,x,0,ch/H,y),Image.BICUBIC).tobytes())
p.stdin.close();p.wait()
