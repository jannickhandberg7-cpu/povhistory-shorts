import json,base64,urllib.request,sys
from concurrent.futures import ThreadPoolExecutor
V="nPczCjzI2devNBz1zQrb"
# (text, pause after in seconds)
L=[("You've seen this video before.",.55),
("No. You haven't. But for a second, you weren't sure.",.6),
("That's déjà vu. You're in a kitchen you've never been in. Someone laughs. A spoon hits the floor.",.4),
("And suddenly, you know this. The light. The voice. Even what happens next.",.6),
("Except, you don't.",.5),
("In one study, people with déjà vu felt sure they knew what was coming. They were often wrong.",.6),
("So what was it?",.5),
("One idea is that your brain has a little alarm, that says: this is familiar. And sometimes, it goes off by mistake.",.45),
("Maybe because the room is laid out like another one. One you've forgotten.",.6),
("Then another part of you checks the files. And finds nothing.",.6),
("And that strange feeling? That might be the two of them, arguing.",.7),
("So it doesn't have to mean something's wrong. It might be your brain, catching its own mistake.",.45),
("And if this feels familiar,",.35)]
def gen(i):
    b={"text":L[i][0],"model_id":"eleven_multilingual_v2","seed":7,
       "voice_settings":{"stability":.5,"similarity_boost":.8,"style":.15,"speed":.97},
       "previous_text":" ".join(l[0] for l in L[max(0,i-2):i]),"next_text":L[i+1][0] if i+1<len(L) else ""}
    r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V}/with-timestamps?output_format=mp3_44100_128",json.dumps(b).encode(),{"Content-Type":"application/json"})
    d=json.load(urllib.request.urlopen(r,timeout=100))
    open(f"audio/l{i:02}.mp3","wb").write(base64.b64decode(d["audio_base64"]))
    return d["alignment"]
with ThreadPoolExecutor(3) as p: A=list(p.map(gen,range(len(L))))
json.dump([{"text":t,"pause":p,"al":a} for (t,p),a in zip(L,A)],open("audio/align.json","w"))
