# One take of the whole script (so the delivery flows), then cut into one file per line.
import sys,json,base64,urllib.request,subprocess,re
SEED=int(sys.argv[1]) if len(sys.argv)>1 else 7
V="hfqsl1OMbiWsgPpht3el"
L=["[intrigued] You've felt all five of these. You just didn't know they had a name.",
"[mysterious] You're in your school at night. No voices. No footsteps. And it just feels wrong. [intense] That's kenopsia. [curious] Your brain expected people. It got silence.",
"[tense] You look someone in the eyes, a little too long, and suddenly it's too much. [intense] That's opia. Eye contact can put your whole body on alert.",
"[curious] You stare at a normal word, until it stops looking real. [intrigued] That's jamais vu. The opposite of déjà vu. In one study, seven in ten people got it, just by writing the same word again and again.",
"[amused] You think of the perfect comeback. Twenty minutes too late. [confident] That's staircase wit. Stress can block your memory. Then you calm down, and there it is.",
"[softly] And the last one. You start telling someone what you went through. And halfway, you just say, never mind. Because they won't get it. [sad] That's exulansis.",
"[warm] But somebody felt it before you. That's why it has a name. [curious] So, which one is yours?"]
T="\n\n".join(L)
import os,numpy as np
if not os.path.exists("audio/take.mp3"):   # delete take.mp3 to record again
    b={"text":T,"model_id":"eleven_v3","seed":SEED,"voice_settings":{"stability":.5}}
    r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V}/with-timestamps?output_format=mp3_44100_128",json.dumps(b).encode(),{"Content-Type":"application/json"})
    d=json.load(urllib.request.urlopen(r,timeout=170));open("audio/take.mp3","wb").write(base64.b64decode(d["audio_base64"]))
# The model's own timestamps drift, so align the recording to the text and cut only where it is quiet.
P=[re.sub(r"\[[^\]]*\]\s*","",l) for l in L]
W=json.loads(subprocess.run(["curl","-sS","https://api.elevenlabs.io/v1/forced-alignment","-F","file=@audio/take.mp3","-F","text="+" ".join(P)],capture_output=True,check=True).stdout)["words"]
W=[w for w in W if w["text"].strip()];assert [w["text"] for w in W]==" ".join(P).split(),"words differ"
SR=16000;x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i","audio/take.mp3","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32)
H=160;e=np.array([10*np.log10((x[i:i+H]**2).mean()+1e-9) for i in range(0,len(x)-H,H)])  # 10 ms steps
Q=e<-45
def quiet_before(t,lo):   # last quiet moment before the word starts
    i=min(int(t*100)+4,len(Q)-1)
    while i>lo*100 and not Q[i-3:i+1].all(): i-=1
    return max(i/100,lo)
def quiet_after(t,hi):
    i=max(int(t*100)-4,0)
    while i<min(hi*100,len(Q)-4) and not Q[i:i+4].all(): i+=1
    return min(i/100,hi)
O=[];k=0;prev=0;seg=[]
for l in P:
    n=len(l.split());seg.append(W[k:k+n]);k+=n
for n,(l,ws) in enumerate(zip(P,seg)):
    lo=seg[n-1][-1]["end"]-.05 if n else 0;hi=seg[n+1][0]["start"]+.05 if n+1<len(seg) else len(x)/SR
    a=max(lo,quiet_before(ws[0]["start"],lo)-.03);z=min(hi,quiet_after(ws[-1]["end"],hi)+.06);O.append([l,ws,a,z])
A=[]
for n,(l,ws,a,z) in enumerate(O):
    subprocess.run(["ffmpeg","-v","error","-y","-i","audio/take.mp3","-ss",f"{a:.3f}","-to",f"{z:.3f}","-af",f"afade=t=in:st={a:.3f}:d=0.012","-c:a","libmp3lame","-b:a","160k",f"audio/l{n:02}.mp3"],check=True)
    gap=O[n+1][2]-z if n+1<len(O) else .35
    A.append({"text":l,"pause":min(.55,max(.3,gap)),"words":[[w["text"],w["start"]-a,w["end"]-a] for w in ws]});print(n,"gap",round(gap,2),"length",round(z-a,2))
json.dump(A,open("audio/align.json","w"))
