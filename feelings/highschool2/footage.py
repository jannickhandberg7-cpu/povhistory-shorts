# Cuts the real clips into picture frames in img/. Usage: python3 footage.py <folder with the downloaded files>
# Sources and licences are listed in CREDITS.md. The raw files are not kept in the repo.
import subprocess,sys,os,glob
from concurrent.futures import ThreadPoolExecutor
D=sys.argv[1];SD='hqdn3d=2:1.5:4:4,scale=-2:800:flags=lanczos,unsharp=5:5:.7,eq=contrast=1.08:saturation=1.12:gamma=1.02';HD='scale=-2:800:flags=lanczos,eq=contrast=1.05:saturation=1.1:gamma=1.05';FULL='crop=900:1080:%d:0,eq=contrast=1.08:saturation=1.15:gamma=1.15'
EPA='yadif=1,scale=640:480,crop=620:464,'
C={ # name: file, start, seconds, filter, slow-down
'busf':('epa.mpeg',140.2,2.2,EPA+SD,1),'buss':('epa.mpeg',161.6,2.2,EPA+SD,1),
'hall':('epa.mpeg',69.95,1.25,EPA+SD,2),
'gym':('r1.mp4',4.4,3.4,'crop=1240:930:120:0,'+HD,1),'crowd':('r2.mp4',9.0,3.2,'crop=1240:920:420:0,'+HD,1),
'stand':('c2.mp4',9.3,3.0,'yadif=0,crop=600:450:20:12,'+SD,1),
'nite':('m42561.mp4',.2,3.8,FULL%620,1),'helm':('m42545.mp4',1,3,FULL%420,1),'kick':('m2266.mp4',2.2,2.6,FULL%560,1)}
def cut(n):
    f,s,d,v,slow=C[n]
    for g in glob.glob(f'img/{n}_*.jpg'): os.remove(g)
    pts=f',setpts={slow}*PTS' if slow!=1 else ''
    subprocess.run(['ffmpeg','-v','fatal','-y','-ss',str(s),'-t',str(d),'-i',f'{D}/{f}','-an','-vf',v+pts+',fps=30,setsar=1','-t',str(d*slow),'-q:v','3','-start_number','0',f'img/{n}_%03d.jpg'],check=True)
    return n,len(glob.glob(f'img/{n}_*.jpg'))
with ThreadPoolExecutor(4) as p: R=dict(p.map(cut,C))
import json;json.dump(R,open('clips.json','w'));print(R)
