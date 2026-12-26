import json,base64,urllib.request,sys
from concurrent.futures import ThreadPoolExecutor
V="nPczCjzI2devNBz1zQrb"
# (text, pause after in seconds)
L=[("One day, your parents picked you up, put you back down, and never carried you again.",.7),
("Nobody noticed. Not you. Not them.",.75),
("It was probably just a Tuesday. You fell asleep in the car. You heard the engine stop.",.45),
("And maybe, you were a little bit awake. But you kept your eyes closed, because you knew what came next.",.6),
("Two arms. A shoulder. Cold air, then the warm hallway.",.45),
("And somehow, you always woke up in your own bed.",.9),
("Then one night, you were a little too tall. A little too heavy.",.45),
("So someone tapped your shoulder instead, and said: Hey. We're home.",.6),
("And you walked inside by yourself.",1.2),
("That was it. No goodbye. No photo.",.6),
("First times get remembered, because they feel new. But a last time feels like any other day.",.7),
("So you're only finding out now.",.9),
("And they probably don't remember it either. They just know that one day, their arms were empty.",1.1),
("So send this to the person who carried you. You only need to write three words.",.7),
("I was awake.",2.6)]
def gen(i):
    b={"text":L[i][0],"model_id":"eleven_multilingual_v2","seed":7,
       "voice_settings":{"stability":.5,"similarity_boost":.8,"style":.15,"speed":.93},
       "previous_text":" ".join(l[0] for l in L[max(0,i-2):i]),"next_text":L[i+1][0] if i+1<len(L) else ""}
    r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V}/with-timestamps?output_format=mp3_44100_128",json.dumps(b).encode(),{"Content-Type":"application/json"})
    d=json.load(urllib.request.urlopen(r,timeout=100))
    open(f"audio/l{i:02}.mp3","wb").write(base64.b64decode(d["audio_base64"]))
    return d["alignment"]
with ThreadPoolExecutor(3) as p: A=list(p.map(gen,range(len(L))))
json.dump([{"text":t,"pause":p,"al":a} for (t,p),a in zip(L,A)],open("audio/align.json","w"))
