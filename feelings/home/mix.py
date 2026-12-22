# Builds audio/mix.wav from the timeline, then muxes frames in argv[1] into argv[2].mp4 and argv[2]_no_music.mp4
import json,subprocess,sys
T=json.load(open("timeline.json"));L=T["lines"];D=T["dur"];n=lambda s:"".join(c for c in s.lower() if c.isalpha() or c=="'")
w=lambda l,s,k=0:[q["s"] for q in L[l]["words"] if n(q["w"])==s][k]
I=[];F=[];lab=[]
def add(f,at,vol,chain=""):
    i=len(I);I.append(f);F.append(f"[{i}]{chain}aresample=48000,aformat=channel_layouts=stereo,volume={vol},adelay={int(at*1000)}:all=1[a{i}]");return f"[a{i}]"
voice=[add(f"audio/l{i:02}.mp3",l["s"],1) for i,l in enumerate(L)]
fx=[add("audio/night.mp3",0,.18,f"atrim=0:{L[1]['s']-.2},afade=t=in:d=0.3,afade=t=out:st={L[1]['s']-.8}:d=0.6,"),
 add("audio/ping.mp3",w(3,"home")-.12,.35),add("audio/ping.mp3",w(3,"home",1)-.12,.35),
 add("audio/buzz.mp3",w(6,"home")-.2,.6),add("audio/ping.mp3",w(6,"home")-.12,.5),
 add("audio/night.mp3",L[10]["s"]-.3,.2,f"atrim=0:{L[11]['s']-L[10]['s']},afade=t=in:d=0.3,afade=t=out:st={L[11]['s']-L[10]['s']-.4}:d=0.4,"),
 add("audio/steps.mp3",L[10]["s"]-.2,.4,"atrim=0:2,afade=t=out:st=1.6:d=0.4,"),
 add("audio/switch.mp3",L[11]["s"]+.98,.5),
 add("audio/ping.mp3",L[13]["s"]-.05,.4),add("audio/ping.mp3",L[13]["s"]+.75,.3),add("audio/ping.mp3",L[13]["e"]+.75,.5)]
# music=False leaves room for a sound added inside the YouTube app
def mix(music,out):
    global I,F
    I0,F0=I[:],F[:]
    g0="".join(voice)+f"amix={len(voice)}:normalize=0,apad=whole_dur={D}"
    if music:
        mu=add("audio/music.mp3",0,.55,f"atrim=0:{D},afade=t=in:d=0.3,afade=t=out:st={D-1.6}:d=1.6,")
        g=";".join(F)+f";{g0},asplit[v][k];{mu}[k]sidechaincompress=threshold=0.03:ratio=3:attack=60:release=700[m];[v][m]{''.join(fx)}amix={2+len(fx)}:normalize=0,atrim=0:{D}[x]"
    else: g=";".join(F)+f";{g0}[v];[v]{''.join(fx)}amix={1+len(fx)}:normalize=0,atrim=0:{D}[x]"
    subprocess.run(["ffmpeg","-v","error","-y",*sum((["-i",f] for f in I),[]),"-filter_complex",g,"-map","[x]","audio/raw.wav"],check=True)
    o=subprocess.run(["ffmpeg","-hide_banner","-i","audio/raw.wav","-af","loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json","-f","null","-"],capture_output=True,text=True).stderr
    m=json.loads(o[o.rindex("{"):o.rindex("}")+1])
    subprocess.run(["ffmpeg","-v","error","-y","-i",V,"-i","audio/raw.wav","-map","0:v","-map","1:a","-af",f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']},aresample=48000","-c:v","copy","-c:a","aac","-b:a","192k","-movflags","+faststart",out],check=True)
    I,F=I0,F0
V=sys.argv[1]+"/../home_video.mp4"
subprocess.run(["ffmpeg","-v","error","-y","-framerate","30","-i",sys.argv[1]+"/%05d.jpg","-c:v","libx264","-preset","medium","-crf","17","-pix_fmt","yuv420p",V],check=True)
mix(False,sys.argv[2]+"_no_music.mp4");mix(True,sys.argv[2]+".mp4")
