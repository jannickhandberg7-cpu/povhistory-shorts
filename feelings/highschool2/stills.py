# Turns each film still into a moving shot: the depth map lets the camera move into the picture in 3D,
# and small local moves (walking, waving pom-poms, a bus coming closer) are added on top. Writes frames to img/.
import cv2,numpy as np,glob,os,json,sys
from multiprocessing import Pool
cv2.setNumThreads(1);W,H=1080,1920;w,h=W//2,H//2
s=lambda f,t,p=0:float(np.sin(2*np.pi*(f*t+p)))
# push = how much the nearest things grow, pan = sideways camera move in px, c = point the camera moves toward, z = start zoom
# local = (centre x, centre y, radius x, radius y, lowest depth, highest depth, move(t) -> dx, dy, growth)
C={
'school':dict(n=100,push=.17,pan=(16,0),c=(.5,.3),z=1.07,local=[(.4,.6,.2,.27,.42,1.1,lambda t:(4*s(.95,t),-5*abs(s(.95,t)),0)),(.74,.52,.2,.12,.2,.5,lambda t:(2*s(1.1,t,.3),-3*abs(s(1.1,t,.3)),0))]),
'bus':dict(n=100,push=.12,pan=(-14,0),c=(.5,.4),z=1.06,local=[(.5,.42,.48,.4,.2,.62,lambda t:(1.2*s(5.3,t),1.6*s(6.1,t),.085*t))]),
'hall':dict(n=100,push=.24,pan=(10,0),c=(.5,.3),z=1.05,local=[(.44,.45,.15,.22,.3,.62,lambda t:(4*s(.95,t),-5*abs(s(.95,t)),0)),(.12,.5,.17,.28,.45,.85,lambda t:(5*s(.9,t,.2),-6*abs(s(.9,t,.2)),0)),(.7,.42,.09,.15,.25,.55,lambda t:(3*s(1,t,.4),-4*abs(s(1,t,.4)),0))]),
'cheer':dict(n=110,push=.12,pan=(26,0),c=(.5,.45),z=1.06,local=[(x,.435,.055,.035,0,1.1,(lambda a:lambda t:(9*s(3.1,t,a),13*s(3.1,t,a+.2),0))(i*.37)) for i,x in enumerate((.09,.22,.31,.44,.57,.63,.75,.82,.93))]+[(.5,.55,.5,.14,.2,.7,lambda t:(5*s(.8,t),-7*abs(s(1.55,t)),0))]),
'run':dict(n=115,push=.15,pan=(-18,0),c=(.5,.38),z=1.09,local=[(.55,.62,.34,.4,.7,1.1,lambda t:(8*s(1.25,t),-12*abs(s(1.25,t)),0)),(.79,.38,.16,.1,.6,1.1,lambda t:(7*s(1.6,t,.1),-15*abs(s(1.6,t,.1)),0)),(.24,.7,.2,.24,.3,.68,lambda t:(6*s(1.35,t,.3),-10*abs(s(1.35,t,.3)),0)),(.55,.47,.24,.09,.15,.5,lambda t:(4*s(1.5,t,.6),-7*abs(s(1.5,t,.6)),0))]),
'field':dict(n=110,push=.13,pan=(34,0),c=(.5,.4),z=1.07,local=[(.27,.56,.1,.09,.3,1.1,lambda t:(15*s(1.3,t),-12*abs(s(1.3,t)),0)),(.09,.55,.07,.08,.3,1.1,lambda t:(13*s(1.2,t,.3),-11*abs(s(1.2,t,.3)),0)),(.67,.59,.06,.05,.25,1.1,lambda t:(8*s(1.5,t,.5),-10*abs(s(1.5,t,.5)),0)),(.5,.8,.6,.2,.4,1.1,lambda t:(3*s(.7,t),-5*abs(s(1.1,t)),0))]),
'truck':dict(n=130,push=.13,pan=(-26,0),c=(.5,.42),z=1.06,local=[(.25,.47,.1,.09,.2,.6,lambda t:(2*s(.3,t),1.5*s(.35,t),0)),(.75,.47,.1,.1,.2,.6,lambda t:(-3*s(.33,t),1.5*s(.3,t),0)),(.15,.88,.35,.12,.55,1.1,lambda t:(7*s(.4,t),0,0))]),
'dance':dict(n=100,push=.12,pan=(30,0),c=(.5,.4),z=1.07,local=[(.5,.6,.24,.27,.4,.78,lambda t:(9*s(.55,t),-3*abs(s(1.1,t)),0)),(.1,.6,.16,.2,.4,1.1,lambda t:(-7*s(.55,t,.2),-2*abs(s(1.1,t)),0)),(.85,.55,.14,.16,.2,.6,lambda t:(6*s(.55,t,.4),0,0))])}
def shot(a):
    n,f0,f1=a;c=C[n];img=cv2.imread(f'art/film/{n}.jpg');d=cv2.imread(f'art/film/{n}_depth.png',0).astype('float32')/255
    IH,IW=img.shape[:2];D=cv2.GaussianBlur(cv2.dilate(d,np.ones((7,7))),(0,0),1.6);D=cv2.resize(D,(w,h));raw=cv2.resize(d,(w,h))
    yy,xx=np.mgrid[0:h,0:w].astype('float32');u=xx/w;v=yy/h;M=[]
    for cx,cy,rx,ry,lo,hi,fn in c['local']:
        r=np.sqrt(((u-cx)/rx)**2+((v-cy)/ry)**2);m=np.clip((1.12-r)/.3,0,1)
        if lo>0: m=m*np.clip((D-lo)/.06+1,0,1)*np.clip((hi-D)/.06+1,0,1)
        M.append((cv2.GaussianBlur(m,(0,0),2.5).astype('float32'),cx,cy+ry*.8,fn))
    cx,cy=c['c'][0]*w,c['c'][1]*h
    for i in range(f0,f1):
        t=i/30;k=t/(c['n']/30);sw=(2.2*s(.37,t)+1.2*s(.91,t,.3),2.6*s(.29,t,.2)+1.1*s(1.07,t));q=D;X,Y=xx,yy
        for _ in range(3): # find which point of the still lands on each pixel
            z=c['z']*(1+c['push']*k*(q+.12));px=(c['pan'][0]*(k-.5)*(q-.25)*2.2+sw[0]*(.5+q))/2;py=(sw[1]*(.5+q))/2
            X=cx+(xx-cx-px)/z;Y=cy+(yy-cy-py)/z;q=cv2.remap(D,X.astype('float32'),Y.astype('float32'),1,borderMode=cv2.BORDER_REPLICATE)
        for m,mx,my,fn in M:
            dx,dy,g=fn(t);X2=(X-dx/2-g*(X-mx*w)/(1+g)).astype('float32');Y2=(Y-dy/2-g*(Y-my*h)/(1+g)).astype('float32') # where the moved object comes from
            mm=np.maximum(cv2.remap(m,X2,Y2,1,borderMode=cv2.BORDER_REPLICATE),cv2.remap(m,X.astype('float32'),Y.astype('float32'),1,borderMode=cv2.BORDER_REPLICATE));X=X+(X2-X)*mm;Y=Y+(Y2-Y)*mm
        X=X.astype('float32');Y=Y.astype('float32');mapx=cv2.resize(X,(W,H),interpolation=cv2.INTER_LINEAR)*(IW/w);mapy=cv2.resize(Y,(W,H),interpolation=cv2.INTER_LINEAR)*(IH/h)
        cv2.imwrite(f'img/f_{n}_{i:03d}.jpg',cv2.remap(img,mapx,mapy,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT),[1,90])
if __name__=='__main__':
    os.makedirs('img',exist_ok=True)
    pick=sys.argv[1:] or list(C);J=[(n,a,min(a+14,C[n]['n'])) for n in pick for a in range(0,C[n]['n'],14)]
    with Pool(4) as p: p.map(shot,J,1)
    json.dump({'f_'+n:c['n'] for n,c in C.items()},open('clips.json','w'));print(len(glob.glob('img/f_*.jpg')),'frames')
