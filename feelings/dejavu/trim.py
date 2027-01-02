# Run once after voice.py: drops the "One part says" line and speeds the voice up slightly, to land under 60 s.
import json,os,subprocess
SP=1.07;DROP=10
A=json.load(open("audio/align.json"));assert len(A)==13
keep=[i for i in range(13) if i!=DROP];O=[]
for n,i in enumerate(keep):
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"audio/l{i:02}.mp3","-af",f"atempo={SP}","-b:a","160k","audio/tmp.mp3"],check=True)
    os.replace("audio/tmp.mp3",f"audio/l{n:02}.mp3");l=A[i];l["pause"]/=SP
    for k in("character_start_times_seconds","character_end_times_seconds"): l["al"][k]=[v/SP for v in l["al"][k]]
    O.append(l)
os.remove("audio/l12.mp3");json.dump(O,open("audio/align.json","w"))
