# Builds audio/mix.wav from the timeline, then muxes with frames given as argv[1] into argv[2]
import json,subprocess,sys
T=json.load(open("timeline.json"));L=T["lines"];D=T["dur"];n=lambda s:"".join(c for c in s.lower() if c.isalpha() or c=="'")
w=lambda l,s,k=0:[q["s"] for q in L[l]["words"] if n(q["w"])==s][k]
stop=w(2,"stop")+.1;c0=w(2,"you")-.15;co=w(4,"cold")-.12;wa=w(4,"then")
I=[];F=[];lab=[]
def add(f,at,vol,chain=""):
    i=len(I);I.append(f);F.append(f"[{i}]{chain}aresample=48000,aformat=channel_layouts=stereo,volume={vol},adelay={int(at*1000)}:all=1[a{i}]");return f"[a{i}]"
voice=[add(f"audio/l{i:02}.mp3",l["s"],1) for i,l in enumerate(L)]
fx=[add("audio/car.mp3",c0,.35,f"atrim=0:{stop-c0+.2},afade=t=in:d=0.4,afade=t=out:st={stop-c0-.1}:d=0.3,"),
 add("audio/night.mp3",stop,.22,f"atrim=0:{wa-stop},afade=t=in:d=0.5,afade=t=out:st={wa-stop-.4}:d=0.4,"),
 add("audio/night.mp3",L[7]["s"],.2,f"atrim=0:{L[9]['s']-L[7]['s']-.2},afade=t=in:d=0.4,afade=t=out:st={L[9]['s']-L[7]['s']-.7}:d=0.5,"),
 add("audio/door.mp3",L[3]["e"]-.7,.35,"atrim=0:2.2,afade=t=out:st=1.7:d=0.5,"),
 add("audio/steps.mp3",L[8]["s"]-.2,.45,"atrim=0:2.2,afade=t=out:st=1.8:d=0.4,"),
 add("audio/switch.mp3",L[9]["s"]-.97,.7),add("audio/ping.mp3",L[14]["e"]+1.35,.5)]
mu=add("audio/music.mp3",0,.5,f"atrim=0:{D},afade=t=in:d=0.3,afade=t=out:st={D-1.6}:d=1.6,")
g=";".join(F)+f";{''.join(voice)}amix={len(voice)}:normalize=0,apad=whole_dur={D},asplit[v][k];{mu}[k]sidechaincompress=threshold=0.03:ratio=3:attack=60:release=700[m];[v][m]{''.join(fx)}amix={2+len(fx)}:normalize=0,atrim=0:{D}[x]"
subprocess.run(["ffmpeg","-v","error","-y",*sum((["-i",f] for f in I),[]),"-filter_complex",g,"-map","[x]","audio/raw.wav"],check=True)
o=subprocess.run(["ffmpeg","-hide_banner","-i","audio/raw.wav","-af","loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json","-f","null","-"],capture_output=True,text=True).stderr
m=json.loads(o[o.rindex("{"):o.rindex("}")+1])
subprocess.run(["ffmpeg","-v","error","-y","-framerate","30","-i",sys.argv[1]+"/%05d.jpg","-i","audio/raw.wav","-af",f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']},aresample=48000","-c:v","libx264","-preset","medium","-crf","17","-pix_fmt","yuv420p","-c:a","aac","-b:a","192k","-movflags","+faststart","-shortest",sys.argv[2]],check=True)
