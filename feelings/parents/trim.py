# Run once after voice.py: shortens long pauses inside each line and speeds the voice up a little.
import json,os,subprocess,numpy as np
SP=1.05;KEEP=.2;SR=16000          # KEEP = longest pause left inside a line (seconds)
A=json.load(open("audio/align.json"));O=[]
for n,l in enumerate(A):
    f=f"audio/l{n:02}.mp3";x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32)
    H=160;q=np.array([10*np.log10((x[i:i+H]**2).mean()+1e-9) for i in range(0,len(x)-H,H)])<-45
    cut=[];i=0
    while i<len(q):
        j=i
        while j<len(q) and q[j]: j+=1
        if j-i>KEEP*100+3 and i>0 and j<len(q): m=(j-i)/100-KEEP;c=(i+j)/200;cut.append((c-m/2,c+m/2))
        i=max(j,i+1)
    e=[0]+[z for c in cut for z in c]+[len(x)/SR];seg=list(zip(e[::2],e[1::2]))
    g=";".join(f"[0]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.006,afade=t=out:st={b-a-.006:.3f}:d=0.006[p{k}]" for k,(a,b) in enumerate(seg))+";"+"".join(f"[p{k}]" for k in range(len(seg)))+f"concat=n={len(seg)}:v=0:a=1,atempo={SP}[o]"
    subprocess.run(["ffmpeg","-v","error","-y","-i",f,"-filter_complex",g,"-map","[o]","-b:a","160k","audio/tmp.mp3"],check=True);os.replace("audio/tmp.mp3",f)
    mv=lambda t:(t-sum(min(max(t-a,0),b-a) for a,b in cut))/SP
    O.append({"text":l["text"],"pause":.24,"words":[[w,mv(s),mv(z)] for w,s,z in l["words"]]});print(n,"cut",[round(b-a,2) for a,b in cut])
O[0]["pause"]=.35;O[2]["pause"]=.35;O[4]["pause"]=.4;O[6]["pause"]=.4;O[7]["pause"]=.4;O[-1]["pause"]=1.3;json.dump(O,open("audio/align.json","w"))
