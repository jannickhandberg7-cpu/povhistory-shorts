# Run inside a long video's folder: python3 ../voice_long.py [chapter ...]. Reads script.txt ("# chapter" headings, one line per sentence group).
# One take per chapter, so a single chapter can be recorded again (delete audio/<chapter>.mp3 first, optional seed in seeds.json).
import sys,json,base64,urllib.request,subprocess,re,os,numpy as np
from concurrent.futures import ThreadPoolExecutor
V="hfqsl1OMbiWsgPpht3el";SR=16000;SP=1.03;KEEP=.3
CH={};k=None
for l in open("script.txt"):
    l=l.strip()
    if l.startswith("# "): k=l[2:];CH[k]=[]
    elif l: CH[k].append(l)
SEED=json.load(open("seeds.json")) if os.path.exists("seeds.json") else {}
def pcm(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32)
def quiet(x): H=160;return np.array([10*np.log10((x[i:i+H]**2).mean()+1e-9) for i in range(0,len(x)-H,H)])<-45
def one(c):
    L=CH[c];f=f"audio/{c}.mp3"
    if not os.path.exists(f):
        b={"text":"\n\n".join(L),"model_id":"eleven_v3","seed":SEED.get(c,7),"voice_settings":{"stability":.5}}
        r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V}?output_format=mp3_44100_128",json.dumps(b).encode(),{"Content-Type":"application/json"})
        open(f,"wb").write(urllib.request.urlopen(r,timeout=170).read())
    P=[re.sub(r"\[[^\]]*\]\s*","",l) for l in L]
    W=json.loads(subprocess.run(["curl","-sS","https://api.elevenlabs.io/v1/forced-alignment","-F",f"file=@{f}","-F","text="+" ".join(P)],capture_output=True,check=True).stdout)["words"]
    W=[w for w in W if w["text"].strip()];assert [w["text"] for w in W]==" ".join(P).split(),c+": words differ"
    x=pcm(f);Q=quiet(x);O=[];n=0;seg=[]
    for l in P: m=len(l.split());seg.append(W[n:n+m]);n+=m
    for i,ws in enumerate(seg):
        lo=seg[i-1][-1]["end"]-.05 if i else 0;hi=seg[i+1][0]["start"]+.05 if i+1<len(seg) else len(x)/SR
        a=min(int(ws[0]["start"]*100)+4,len(Q)-1)
        while a>lo*100 and not Q[a-3:a+1].all(): a-=1
        z=max(int(ws[-1]["end"]*100)-4,0)
        while z<min(hi*100,len(Q)-4) and not Q[z:z+4].all(): z+=1
        a=max(lo,a/100-.03);z=min(hi,z/100+.06);q=Q[int(a*100):int(z*100)];cut=[];j=0
        while j<len(q):
            e=j
            while e<len(q) and q[e]: e+=1
            if e-j>KEEP*100+3 and j>0 and e<len(q): m=(e-j)/100-KEEP;mid=(j+e)/200;cut.append((mid-m/2,mid+m/2))
            j=max(e,j+1)
        E=[0]+[v for t in cut for v in t]+[z-a];S=list(zip(E[::2],E[1::2]));o=f"audio/{c}_{i}.mp3"
        g=";".join(f"[0]atrim={a+s:.3f}:{a+t:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.006,afade=t=out:st={t-s-.006:.3f}:d=0.006[p{n}]" for n,(s,t) in enumerate(S))+";"+"".join(f"[p{n}]" for n in range(len(S)))+f"concat=n={len(S)}:v=0:a=1,atempo={SP}[o]"
        subprocess.run(["ffmpeg","-v","error","-y","-i",f,"-filter_complex",g,"-map","[o]","-b:a","160k",o],check=True)
        mv=lambda t:(t-sum(min(max(t-s,0),e-s) for s,e in cut))/SP
        O.append({"file":o,"tag":L[i],"words":[[w["text"],round(mv(w["start"]-a),3),round(mv(w["end"]-a),3)] for w in ws]})
    json.dump(O,open(f"audio/{c}.json","w"));return c,round(len(x)/SR,1),len(O)
with ThreadPoolExecutor(3) as p:
    for r in p.map(one,sys.argv[1:] or list(CH)): print(*r,flush=True)
