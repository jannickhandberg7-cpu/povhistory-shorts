import json,subprocess
A=json.load(open("audio/align.json"));t=.15;out=[]
for i,l in enumerate(A):
    d=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f"audio/l{i:02}.mp3"]))
    w=[{"w":q,"s":t+s,"e":t+e} for q,s,e in l["words"]]
    out.append({"s":t,"e":t+d,"words":w}); t+=d+l["pause"]
json.dump({"lines":out,"dur":t},open("timeline.json","w"));print(t,[round(o["s"],1) for o in out])
