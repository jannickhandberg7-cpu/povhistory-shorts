# Reuses the voice from ../highschool2 in a new order: the question comes right after the first line, and long pauses are cut.
import json,subprocess
O="../highschool2/audio/";A=json.load(open(O+"align.json"))
ORDER=[0,4,1,3,5,6,7,8,9,10,11];KEEP={1:.2,3:.3}   # KEEP: longest pause left inside these old lines
PAUSE=[.3,.38,.32,.42]
R=[]
for n,i in enumerate(ORDER):
    l=A[i];f=f"audio/l{n:02}.mp3";ws=l["words"]
    if i in KEEP:
        d=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",O+f"l{i:02}.mp3"]))
        cut=[];a=0;off=0;out=[]
        for j,(q,s,e) in enumerate(ws):
            if j and s-ws[j-1][2]>KEEP[i]+.08:
                g=s-ws[j-1][2]-KEEP[i];m=ws[j-1][2]+KEEP[i]*.6;cut.append((a,m));a=m+g;off+=g
            out.append([q,s-off,e-off])
        cut.append((a,d));ws=out
        g=";".join(f"[0:a]atrim={a}:{z},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={z-a-.012}:d=0.012[p{k}]" for k,(a,z) in enumerate(cut))
        g+=";"+"".join(f"[p{k}]" for k in range(len(cut)))+f"concat=n={len(cut)}:v=0:a=1[x]"
        subprocess.run(["ffmpeg","-v","error","-y","-i",O+f"l{i:02}.mp3","-filter_complex",g,"-map","[x]","-b:a","160k",f],check=True);print(i,"cuts",[(round(a,2),round(z,2)) for a,z in cut])
    else: subprocess.run(["cp",O+f"l{i:02}.mp3",f],check=True)
    R.append({**l,"words":ws,"pause":PAUSE[n] if n<len(PAUSE) else l["pause"]})
json.dump(R,open("audio/align.json","w"))
