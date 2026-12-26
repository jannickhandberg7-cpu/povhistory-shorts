import json,base64,urllib.request,sys
from concurrent.futures import ThreadPoolExecutor
V="nPczCjzI2devNBz1zQrb"
# (text, pause after in seconds)
L=[("If you're the friend who always says: text me when you get home. This is about you.",.45),
("You say it like it's nothing.",.35),
("Then you lie in bed, with your phone on your chest. Waiting.",.4),
("One is home. Two is home. One hasn't answered.",.45),
("So you check when they were last online. You don't call. You don't want to be annoying.",.35),
("You just can't sleep yet.",.7),
("Then it comes. Home. And your whole body lets go.",.6),
("People think you worry too much.",.3),
("But you're not worrying. You're counting.",.5),
("It's how you say I love you, without making it weird.",.6),
("But you went home that night too.",.5),
("And no one asked.",1.0),
("So send this to that friend. And ask them first.",.5),
("Did you get home?",3.2)]
def gen(i):
    b={"text":L[i][0],"model_id":"eleven_multilingual_v2","seed":7,
       "voice_settings":{"stability":.5,"similarity_boost":.8,"style":.15,"speed":1.0},
       "previous_text":" ".join(l[0] for l in L[max(0,i-2):i]),"next_text":L[i+1][0] if i+1<len(L) else ""}
    r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V}/with-timestamps?output_format=mp3_44100_128",json.dumps(b).encode(),{"Content-Type":"application/json"})
    d=json.load(urllib.request.urlopen(r,timeout=100))
    open(f"audio/l{i:02}.mp3","wb").write(base64.b64decode(d["audio_base64"]))
    return d["alignment"]
with ThreadPoolExecutor(3) as p: A=list(p.map(gen,range(len(L))))
json.dump([{"text":t,"pause":p,"al":a} for (t,p),a in zip(L,A)],open("audio/align.json","w"))
