import json,subprocess
A=json.load(open("audio/align.json"));t=.15;out=[]
A[-1]["pause"]=4.6
for i,l in enumerate(A):
    d=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f"audio/l{i:02}.mp3"]))
    a=l["al"];w=[];cur=None
    for c,s,e in zip(a["characters"],a["character_start_times_seconds"],a["character_end_times_seconds"]):
        if c.isspace(): cur=None; continue
        if cur is None: cur={"w":"","s":t+s,"e":t+e}; w.append(cur)
        cur["w"]+=c; cur["e"]=t+e
    out.append({"s":t,"e":t+d,"words":w}); t+=d+l["pause"]
json.dump({"lines":out,"dur":t},open("timeline.json","w"));print(t,[round(o["s"],1) for o in out])
