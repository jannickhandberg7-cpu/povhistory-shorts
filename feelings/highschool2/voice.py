# One take of the whole script (so the delivery flows), then cut into one file per line.
import json,base64,urllib.request,subprocess,re
V="hfqsl1OMbiWsgPpht3el"
L=["[storytelling, warm] You miss a high school you never went to.",
"[nostalgic] The yellow bus. The lockers. The cheerleaders. [amazed] Friday night, under the stadium lights.",
"[softly] You know exactly how it feels. And you were never there.",
"[curious] That's called anemoia. [warm] Nostalgia for a time you've never known.",
"[curious] So how can your brain miss something that never happened?",
"[excited] Neuroscience says a memory isn't one video, saved in your head. [intrigued] It's stored in pieces. Sights in one place. Sounds in another. Feelings somewhere else.",
"[storytelling] And deep inside, the hippocampus ties them together, into one moment.",
"[amazed] But here's the strange part. When you imagine something, your brain uses much of the same network.",
"[intrigued] So every movie you watched left pieces behind. A bus. A hallway. A crowd.",
"[excited] And when your brain connects them, it can feel like a memory!",
"[softly] The place was never yours. [warm] But the feeling is real.",
"[mysterious] And maybe that's why,"]
T="\n\n".join(L)
import os,numpy as np
if not os.path.exists("audio/take.mp3"):   # delete take.mp3 to record again
    b={"text":T,"model_id":"eleven_v3","seed":7,"voice_settings":{"stability":.5}}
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
