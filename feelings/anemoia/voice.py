import json,base64,urllib.request,sys
from concurrent.futures import ThreadPoolExecutor
V="nPczCjzI2devNBz1zQrb"
# (text, pause after in seconds)
L=[("You miss a high school you never went to.",.6),
("The yellow bus. The long hallway. The lockers that slam. Friday night, and the whole town under the stadium lights.",.6),
("A red cup at a party. A slow dance in a gym full of paper stars. Someone waiting by your locker.",.6),
("You know exactly how it feels. And you were never there.",.7),
("There's a word for that. Anemoia. Nostalgia for a time you've never known.",.5),
("The word is new. John Koenig made it up. He's the writer who gave us sonder. But the feeling is real.",.6),
("And neuroscience has a clue. Remembering something, and imagining something, use many of the same parts of your brain.",.5),
("So a hallway you've only seen in movies can start to feel like a memory.",.6),
("And you did grow up there, in a way. One movie at a time. On the couch. After school.",.6),
("And even Americans will tell you: it wasn't like the movies. The students on screen were often played by adults. The lights were real lights, on a film set.",.7),
("So maybe you don't miss the lockers. Maybe you miss what they promised.",.6),
("That one day you'd walk down a hallway, and everyone would know your name. That your life was just about to start.",1.0),
("But somewhere, someone is watching a movie about a place like yours. And they miss it too.",2.4)]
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
