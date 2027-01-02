# Builds the shaded brain pictures: folds come from a repeated band-pass filter on noise, then lit like a relief.
import numpy as np
from scipy.ndimage import gaussian_filter as G, distance_transform_edt as D
from PIL import Image,ImageDraw
W,H=1200,1000;rng=np.random.default_rng(11)
def spline(p,n=24):
    p=np.array(p,float);o=[]
    for i in range(len(p)):
        a,b,c,d=p[i-1],p[i],p[(i+1)%len(p)],p[(i+2)%len(p)]
        for t in np.linspace(0,1,n,endpoint=False): o.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    return [tuple(q) for q in o]
def mask(p):
    im=Image.new('L',(W,H));ImageDraw.Draw(im).polygon(spline(p),fill=255);return np.asarray(im)>127
def line(ps,w):
    im=Image.new('L',(W,H));d=ImageDraw.Draw(im)
    for p in ps:
        q=[tuple(a) for a in np.array(p,float)];s=spline(q)[:-24*1];d.line(s[:(len(q)-1)*24],fill=255,width=w,joint='curve')
    return np.asarray(im)/255.
cer=mask([(95,470),(112,330),(205,212),(350,125),(520,85),(700,90),(860,140),(985,235),(1062,350),(1085,470),(1050,570),(960,630),(860,655),(740,692),(600,735),(450,742),(340,705),(283,640),(296,585),(235,592),(145,560)])
cb=mask([(735,700),(800,655),(930,640),(1035,665),(1062,730),(1010,805),(900,838),(800,815),(745,765)])
stem=mask([(640,690),(760,680),(778,760),(800,860),(815,960),(735,965),(700,860),(668,770)])
u=G(rng.standard_normal((H,W)),6);u/=u.std()
for i in range(70):
    v=G(u,10)-G(u,16.5);v/=v.std();u=np.tanh(1.7*v+.12)
fold=G(u,2.5);fold=(fold-fold.min())/(fold.max()-fold.min())
groove=line([[(290,590),(400,545),(540,500),(690,440),(800,385)],[(600,88),(625,190),(585,300),(560,400),(545,480)]],15)
fold*=1-G(groove,5)/G(groove,5).max()*.95
def dome(m,p=.5,s=150): d=np.minimum(D(m)/s,1);return (1-(1-d)**2)**p
yy,xx=np.mgrid[0:H,0:W]
h=dome(cer)*150+fold*30*np.clip(D(cer)/14,0,1)
hb=dome(cb,.5,90)*80+(np.sin((yy+.18*(xx-900)+((xx-900)/22)**2*.35)/4.6)*.5+.5)*11*cb
hs=dome(stem,.5,45)*45
def lit(h,m):
    h=G(h,1.4);gy,gx=np.gradient(h);n=np.stack([-gx,-gy,np.full_like(h,1.15)],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True)
    l=np.array([-.45,-.68,.58]);l/=np.linalg.norm(l);d=np.clip((n*l).sum(-1),0,1)
    r=2*(n*l).sum(-1)[...,None]*n-l;s=np.clip(r[...,2],0,1)**26;rim=(1-n[...,2])**2
    return d,s,rim
C=[lit(hs,stem),lit(hb,cb),lit(h,cer)];M=[stem,cb,cer]
def paint(ramp,rimc,spec=.75,name='x',sub=None):
    img=np.zeros((H,W,3));al=np.zeros((H,W))
    for k,(m,(d,s,r)) in enumerate(zip(M,C)):
        f=(fold*.45+.55) if k==2 else 1.
        t=np.clip(d*f*1.05,0,1)*(1 if k==2 else .72);c=np.stack([np.interp(t,[0,.35,.7,1],[q[i] for q in ramp]) for i in range(3)],-1)
        edge=np.exp(-D(m)/9.)*.9+r*.3
        c=c+s[...,None]*spec*np.array([235,245,255])+np.clip(edge,0,1)[...,None]*np.array(rimc)
        a=np.clip(G(m.astype(float),1.1)*1.0,0,1);c=np.where(m[...,None],c,0) if k==0 else c
        img=img*(1-a[...,None])+c*a[...,None];al=np.maximum(al,a)
    if sub is not None: al=al*sub
    Image.fromarray(np.dstack([np.clip(img,0,255),al*255]).astype('uint8'),'RGBA').save(f'art/{name}.png')
rad=lambda cx,cy,rx,ry:np.clip(1.25-np.hypot((xx-cx)/rx,(yy-cy)/ry),0,1)**.8
BL=[(14,12,58),(36,48,160),(66,110,235),(150,205,255)];GO=[(70,22,6),(190,88,8),(255,178,40),(255,236,170)];CY=[(4,40,60),(6,130,150),(40,224,226),(210,255,250)];MA=[(70,4,44),(180,10,92),(255,60,140),(255,205,225)]
paint(BL,(30,150,190),name='brain')
paint(GO,(160,90,10),name='gold')
paint(GO,(160,90,10),name='sight',sub=rad(975,430,150,190)*cer)
paint(CY,(20,120,120),name='sound',sub=rad(620,585,240,85)*cer)
paint(MA,(150,20,80),name='feel',sub=rad(395,640,110,85)*cer)
np.save('/tmp/claude-0/s/169686880891/scratchpad/cer.npy',cer[::4,::4])
# network nodes inside the cerebrum: at least 74 px apart
inn=D(cer)>38;P=[]
for _ in range(9000):
    a,b=rng.integers(0,W),rng.integers(0,H)
    if inn[b,a] and all((a-c)**2+(b-d)**2>74**2 for c,d in P): P.append((int(a),int(b)))
import json
E=set()
for i,p in enumerate(P):
    for j in sorted(range(len(P)),key=lambda j:(P[j][0]-p[0])**2+(P[j][1]-p[1])**2)[1:4]: E.add((min(i,j),max(i,j)))
json.dump({'P':P,'E':sorted(E)},open('art/net.json','w'));print(len(P),len(E))
im=Image.new('RGB',(2400,1000),(40,12,40))
for i,n in enumerate(['brain','gold']): q=Image.open(f'art/{n}.png');im.paste(q,(i*1200,0),q)
for n in ['sight','sound','feel']: q=Image.open(f'art/{n}.png');im.paste(q,(0,0),q)
im.resize((1500,625)).save('/tmp/claude-0/s/169686880891/scratchpad/br.jpg')
