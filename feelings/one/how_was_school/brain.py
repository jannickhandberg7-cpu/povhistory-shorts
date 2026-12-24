# gold brain: starts dark, the center ignites, slow push in. python3 brain.py seconds out.mp4
import sys,subprocess,math,numpy as np
from PIL import Image
D=float(sys.argv[1]);F=30;W,H=1080,1920
im=Image.open("c20.png" if __import__("os").path.exists("c20.png") else "k20.png").convert("RGB");a=np.asarray(im).astype(np.float32)
warm=np.clip((a[...,0]-a[...,2])/60,0,1)[...,None]            # how golden each pixel is
gray=a.min(2,keepdims=True)*np.array([.92,.97,1.05])          # same glass without the light
dark=a*(1-warm)+gray*warm*.75
w0,h0=im.size;UP=.075
p=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(F),"-i","-","-c:v","libx264","-crf","14","-pix_fmt","yuv420p",sys.argv[2]],stdin=subprocess.PIPE)
for i in range(int(D*F)):
    t=i/F;k=max(0,min(1,(t-.35)/.55));k=k*k*(3-2*k);k*=1+.10*math.sin(t*5.2)*(t>.9)
    if .35<t<.6: k*=.55+.45*math.sin(t*70)**2
    f=np.clip(dark+(a-dark)*k*1.12,0,255).astype(np.uint8)
    z=1.0+.10*t/D;cw,ch=w0/z,w0/z*H/W;ch=min(ch,h0/z);cx,cy=w0*.5,h0*.455
    x=min(max(cx-cw/2,0),w0-cw);y=cy-ch/2+UP*h0
    p.stdin.write(Image.fromarray(f).transform((W,H),Image.AFFINE,(cw/W,0,x,0,ch/H,y),Image.BICUBIC).tobytes())
p.stdin.close();p.wait()
