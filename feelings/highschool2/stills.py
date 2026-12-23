# Turns each phone photo into a short hand-held shot: small hand shake, a tiny step forward and a little real depth
# (from the depth map). Nothing in the picture is animated. Writes frames to img/ and the frame counts to clips.json.
import cv2,numpy as np,glob,os,json,sys
from multiprocessing import Pool
cv2.setNumThreads(1);W,H=1080,1920;w,h=W//2,H//2
s=lambda f,t,p=0:float(np.sin(2*np.pi*(f*t+p)))
# n = frames, c = point the phone moves toward, pan = sideways step in px, z = start zoom, y = moves the frame up/down in px
C={'exit':dict(c=(.4,.45),n=60),'front':dict(c=(.7,.42),pan=10),'gym':dict(c=(.6,.35),pan=-14),'buses':dict(c=(.55,.5),pan=10),'lastbell':dict(c=(.6,.4),pan=-8,n=60),
'lockers':dict(c=(.45,.3),pan=8),'crowd':dict(c=(.4,.38),n=60),'cheerfar':dict(c=(.5,.55),pan=12),'cheer':dict(c=(.5,.38),pan=-10,z=1.6,y=425),'section':dict(c=(.55,.5),pan=10,n=60),
'tower':dict(c=(.4,.2),pan=-8),'night':dict(c=(.5,.45),pan=14),'car':dict(c=(.45,.35),pan=8),'street':dict(c=(.3,.45),pan=-8),'grad':dict(c=(.45,.5),pan=8,n=75),'lunch':dict(c=(.5,.45),pan=10)}
def shot(a):
    n,f0,f1=a;c=C[n];img=cv2.imread(f'art/photos/{n}.jpg');d=cv2.imread(f'art/photos/{n}_depth.png',0).astype('float32')/255;IH,IW=img.shape[:2]
    D=cv2.GaussianBlur(cv2.dilate(d,np.ones((9,9))),(0,0),5);D=cv2.resize(D,(w,h));yy,xx=np.mgrid[0:h,0:w].astype('float32');cx,cy=c['c'][0]*w,c['c'][1]*h;ph=sum(map(ord,n))*.13
    for i in range(f0,f1):
        t=i/30;k=t/2;q=.5
        sx=4.2*s(.55,t,ph)+1.7*s(1.35,t,ph*2)+.6*s(3.1,t,ph*3);sy=4.8*s(.48,t,ph*1.7)+1.9*s(1.6,t,ph)+.7*s(3.4,t,ph*2);r=np.deg2rad(.28*s(.4,t,ph*.7)+.09*s(1.5,t,ph))
        for _ in range(2):
            z=c.get('z',1.055)*(1+k*(.03+.045*q));px=(c.get('pan',0)*(k-.5)*(.5+q)+sx*(.7+.6*q))/2;py=(sy*(.7+.6*q)+c.get('y',0))/2
            u=(xx-cx-px)/z;v=(yy-cy-py)/z;X=cx+u*np.cos(r)-v*np.sin(r);Y=cy+u*np.sin(r)+v*np.cos(r);q=cv2.remap(D,X.astype('float32'),Y.astype('float32'),1,borderMode=cv2.BORDER_REPLICATE)
        mx=cv2.resize(X.astype('float32'),(W,H))*(IW/w);my=cv2.resize(Y.astype('float32'),(W,H))*(IH/h)
        cv2.imwrite(f'img/f_{n}_{i:03d}.jpg',cv2.remap(img,mx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT),[1,92])
if __name__=='__main__':
    os.makedirs('img',exist_ok=True);pick=sys.argv[1:] or list(C);N=lambda n:C[n].get('n',45);J=[(n,a,min(a+15,N(n))) for n in pick for a in range(0,N(n),15)]
    with Pool(4) as p: p.map(shot,J,1)
    json.dump({'f_'+n:N(n) for n in C},open('clips.json','w'));print(len(glob.glob('img/f_*.jpg')),'frames')
