# python3 ../timeline_long.py : puts the recorded lines in order. pauses.json: {"chapter:line": seconds} for a longer pause after a line
import json,os,subprocess
PA=json.load(open("pauses.json")) if os.path.exists("pauses.json") else {}
CH=[l[2:].strip() for l in open("script.txt") if l.startswith("# ")];t=.12;L=[];C=[]
for c in CH:
    A=json.load(open(f"audio/{c}.json"));C.append({"id":c,"first":len(L),"n":len(A),"s":0 if not C else round(t-.3,3)})
    for i,l in enumerate(A):
        d=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",l["file"]]))
        L.append({"s":t,"e":t+d,"file":l["file"],"words":[{"w":w,"s":t+s,"e":t+e} for w,s,e in l["words"]]})
        t+=d+PA.get(f"{c}:{i}",1.15 if i==len(A)-1 else .36)
    C[-1]["e"]=round(t-.3,3)
t+=2.6;C[-1]["e"]=t
json.dump({"lines":L,"dur":t,"chapters":C},open("timeline.json","w"))
for c in C: print(f"{int(c['s']//60)}:{int(c['s']%60):02} {c['id']}  {c['s']:.1f}-{c['e']:.1f}")
