# Trims the generated pictures (transparent PNGs in argv[1]) and saves small webp files in art/
import sys,os,glob,numpy as np
from PIL import Image,ImageFilter
D=sys.argv[1]
for f in sorted(glob.glob(D+"/*.png")):
    n=os.path.basename(f)[:-4];i=Image.open(f).convert("RGBA");a=np.array(i);m=a[...,3]>24
    ys=np.where(m.sum(1)>2)[0];xs=np.where(m.sum(0)>2)[0];b=(max(0,xs[0]-4),max(0,ys[0]-4),min(i.width,xs[-1]+5),min(i.height,ys[-1]+5));i=i.crop(b)
    i.save(f"art/{n}.webp",quality=92,method=6);print(n,i.size,os.path.getsize(f"art/{n}.webp")//1024,"KB")
    if n=="head":   # where the plain dark part of the head is: pictures are shown inside it
        a=np.array(i).astype(float);r,g,bb=a[...,0],a[...,1],a[...,2];h,w=r.shape
        k=((a[...,3]>200)&(r<26)&(g<44)&(bb<92)&(bb>r+4)).astype("uint8")*255
        y,x=np.mgrid[0:h,0:w]/np.array([h,w]).reshape(2,1,1)
        d=np.array(Image.fromarray(k).filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.GaussianBlur(3))).astype(float)
        d*=np.clip((.66-y)/.2,0,1);o=np.zeros((h,w,4),"uint8");o[...,:3]=255;o[...,3]=d.clip(0,255);Image.fromarray(o).save("art/headmask.webp",quality=90)
