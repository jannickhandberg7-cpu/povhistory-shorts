# Cuts the Higgsfield clips to Kai's narration. python3 film.py <clip folder> [out.mp4]
# The clips themselves are not in git: film.json lists them, README says how they were made.
import json,subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
C=os.path.abspath(sys.argv[1]);OUT=sys.argv[2] if len(sys.argv)>2 else "../../../how_was_school_no_music.mp4"
W="/tmp/hws_work" if not os.environ.get("WORK") else os.environ["WORK"];os.makedirs(W,exist_ok=True)
F=json.load(open("film.json"));A=json.load(open("audio/align.json"));run=lambda c:subprocess.run(c,check=True)
dur=lambda f:float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
# 1. where every line of narration starts
t=F["start"];L=[]
for i,l in enumerate(A):
    d=dur(f"audio/l{i:02}.mp3");L.append({"s":t,"e":t+d,"words":[{"w":w,"s":t+s,"e":t+e} for w,s,e in l["words"]]});t+=d+F["pause"].get(str(i),l["pause"])
END=L[-1]["e"]+F["tail"];json.dump({"lines":L,"dur":END},open("timeline.json","w"))
def at(p):                       # "3" = start of line 3, "3.4" = word 4 of line 3, number = seconds
    if not isinstance(p,str): return p
    n,_,k=p.partition(".");return L[int(n)]["words"][int(k)]["s"]-.06 if k else L[int(n)]["s"]-.02
# 2. shots
S=F["shots"];T=[round(at(s["at"])*30)/30 for s in S]+[round(END*30)/30]
def cut(i):
    s=S[i];n=round((T[i+1]-T[i])*30);z=s.get("zoom",1);cx,cy=s.get("center",[.5,.5]);sp=s.get("speed",1);w,h=round(1080*z/2)*2,round(1920*z/2)*2
    have=(dur(f"{C}/{s['clip']}")-s.get("from",0))/sp
    if have<n/30-.02: print("!! shot",i,s["clip"],"too short:",round(have,2),"<",round(n/30,2))
    x=max(0,min(w-1080,round(cx*w-540)));y=max(0,min(h-1920,round(cy*h-960)))
    run(["ffmpeg","-v","error","-y","-ss",str(s.get("from",0)),"-i",f"{C}/{s['clip']}","-an","-vf",
      f"setpts=(PTS-STARTPTS)/{sp},scale={w}:{h}:flags=lanczos,crop=1080:1920:{x}:{y},{s.get('grade','null')},setsar=1,fps=30,tpad=stop_mode=clone:stop_duration=2,format=yuv420p","-frames:v",str(n),"-c:v","libx264","-crf","14","-preset","veryfast",f"{W}/shot{i:02}.mp4"])
with ThreadPoolExecutor(3) as p: list(p.map(cut,range(len(S))))
open(f"{W}/shots.txt","w").write("".join(f"file 'shot{i:02}.mp4'\n" for i in range(len(S))))
# 3. captions: groups of words; a group shows when its first word is said
G=[]
for i,l in enumerate(L):
    k=0
    for n in F["groups"][i]: G.append({"words":[[w["w"],w["s"]] for w in l["words"][k:k+n]],"end":l["words"][k+n-1]["e"]});k+=n
    assert k==len(l["words"]),("groups",i,k,len(l["words"]))
G=sorted(G+[{"words":[[w,at(d["at"])+s] for w,s in d["words"]],"end":at(d["at"])+d["end"],"kind":d["kind"]} for d in F["talk"]],key=lambda g:g["words"][0][1])
for a,b in zip(G,G[1:]): a["end"]=min(b["words"][0][1]-.03,a["end"]+.45)
G[-1]["end"]=END;json.dump({"groups":G,"gold":F["gold"],"blue":F["blue"],"title":F["title"],"end":END,"work":W},open(f"{W}/caps.json","w"))
run(["node","caps.js",f"{W}/caps.json"])
# 4. sound: narration + the two lines spoken in the film
I=[];f=[];m=[]
for i,l in enumerate(L): I+=["-i",f"audio/l{i:02}.mp3"];f.append(f"[{i}]aresample=48000,aformat=channel_layouts=stereo,adelay={int(l['s']*1000)}:all=1[a{i}]");m.append(f"[a{i}]")
k=len(L)
for q in F["sound"]:
    I+=["-i",q["file"].replace("CLIPS",C)];b=at(q["at"])
    f.append(f"[{k}]atrim={q.get('from',0)}:{q['to']},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,{q.get('fx','anull')},volume={q.get('gain',1)},afade=t=in:d={q.get('fi',.05)},afade=t=out:st={q['to']-q.get('from',0)-q.get('fo',.1)}:d={q.get('fo',.1)},adelay={int(b*1000)}:all=1[a{k}]");m.append(f"[a{k}]");k+=1
run(["ffmpeg","-v","error","-y",*I,"-filter_complex",";".join(f)+";"+"".join(m)+f"amix={len(m)}:normalize=0,apad,atrim=0:{END}[x]","-map","[x]",f"{W}/mix.wav"])
o=subprocess.run(["ffmpeg","-hide_banner","-i",f"{W}/mix.wav","-af","loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json","-f","null","-"],capture_output=True,text=True).stderr
j=json.loads(o[o.rindex("{"):o.rindex("}")+1]);ln=f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']},aresample=48000"
# 5. put it together: slightly brighter, with darker edges, to tie the shots together
run(["ffmpeg","-v","error","-y","-f","concat","-i",f"{W}/shots.txt","-f","concat","-safe","0","-i",f"{W}/caps.txt","-i",f"{W}/mix.wav","-filter_complex",
 f"[0:v]eq=brightness=0.012:gamma=1.07,vignette=PI/9[v];[1:v]fps=30,format=rgba[c];[v][c]overlay=0:0:eof_action=repeat,fade=t=out:st={END-.35}:d=0.35,format=yuv420p[o]","-map","[o]","-map","2:a","-af",ln,
 "-t",f"{END:.3f}","-r","30","-c:v","libx264","-crf","19","-preset","veryfast","-maxrate","7M","-bufsize","14M","-c:a","aac","-b:a","192k","-movflags","+faststart",OUT])
print("seconds",round(END,2),"cuts",[round(x,2) for x in T])
