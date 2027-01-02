# Run once after voice.py: speeds the voice up slightly, to land under 60 s.
import json,os,subprocess
SP=1.05
A=json.load(open("audio/align.json"));assert len(A)==13
keep=list(range(13));O=[]
for n,i in enumerate(keep):
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"audio/l{i:02}.mp3","-af",f"atempo={SP}","-b:a","160k","audio/tmp.mp3"],check=True)
    os.replace("audio/tmp.mp3",f"audio/l{n:02}.mp3");l=A[i];l["pause"]/=SP
    l["words"]=[[q,s/SP,e/SP] for q,s,e in l["words"]]
    O.append(l)
O[-1]["pause"]=.9;json.dump(O,open("audio/align.json","w"))
