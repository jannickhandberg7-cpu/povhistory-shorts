# Builds audio/mix.wav from the timeline, then muxes frames in argv[1] into argv[2].mp4 and argv[2]_no_music.mp4
import json,subprocess,sys
T=json.load(open("timeline.json"));L=T["lines"];D=T["dur"];n=lambda s:"".join(c for c in s.lower() if c.isalpha() or c=="'")
w=lambda l,s,k=0:[q["s"] for q in L[l]["words"] if n(q["w"])==s][k]
I=[];F=[];lab=[]
def add(f,at,vol,chain=""):
    i=len(I);I.append(f);F.append(f"[{i}]{chain}aresample=48000,aformat=channel_layouts=stereo,volume={vol},adelay={int(at*1000)}:all=1[a{i}]");return f"[a{i}]"
voice=[add(f"audio/l{i:02}.mp3",l["s"],1) for i,l in enumerate(L)]
W="audio/whoosh.mp3"
fx=[add("audio/cassette.mp3",L[1]["s"]-.4,.22),add("audio/locker.mp3",w(1,"slam")-.08,.4),add("audio/crowd.mp3",w(1,"friday")-.1,.2),
 add(W,L[3]["s"]-.4,.25),add(W,w(4,"anemoia")-.45,.45),add(W,L[6]["s"]-.4,.3),add("audio/clack.mp3",L[9]["s"]-.15,.35),add(W,L[11]["s"]-.4,.3),add(W,w(12,"and")-.4,.25)]
# music=False leaves room for a sound added inside the YouTube app
def mix(music,out):
    global I,F
    I0,F0=I[:],F[:]
    g0="".join(voice)+f"amix={len(voice)}:normalize=0,apad=whole_dur={D}"
    if music:
        mu=add("audio/music.mp3",0,.95,f"atrim=0:{D},afade=t=in:d=0.3,afade=t=out:st={D-1.6}:d=1.6,")
        g=";".join(F)+f";{g0},asplit[v][k];{mu}[k]sidechaincompress=threshold=0.05:ratio=2.2:attack=60:release=700[m];[v][m]{''.join(fx)}amix={2+len(fx)}:normalize=0,atrim=0:{D}[x]"
    else: g=";".join(F)+f";{g0}[v];[v]{''.join(fx)}amix={1+len(fx)}:normalize=0,atrim=0:{D}[x]"
    subprocess.run(["ffmpeg","-v","error","-y",*sum((["-i",f] for f in I),[]),"-filter_complex",g,"-map","[x]","audio/raw.wav"],check=True)
    o=subprocess.run(["ffmpeg","-hide_banner","-i","audio/raw.wav","-af","loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json","-f","null","-"],capture_output=True,text=True).stderr
    m=json.loads(o[o.rindex("{"):o.rindex("}")+1])
    subprocess.run(["ffmpeg","-v","error","-y","-i",V,"-i","audio/raw.wav","-map","0:v","-map","1:a","-af",f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']},aresample=48000","-c:v","copy","-c:a","aac","-b:a","192k","-movflags","+faststart",out],check=True)
    I,F=I0,F0
V=sys.argv[1]+"/../an_video.mp4"
subprocess.run(["ffmpeg","-v","error","-y","-framerate","30","-i",sys.argv[1]+"/%05d.jpg","-c:v","libx264","-preset","medium","-crf","17","-pix_fmt","yuv420p",V],check=True)
mix(False,sys.argv[2]+"_no_music.mp4");mix(True,sys.argv[2]+".mp4")
