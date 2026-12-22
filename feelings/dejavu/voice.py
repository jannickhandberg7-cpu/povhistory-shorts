import json,base64,urllib.request,sys
from concurrent.futures import ThreadPoolExecutor
V="3IiMCW5qjo1cwfL6MO6Q"
# (text, pause after in seconds)
L=[("You've seen this video before.",.55),
("No. You haven't. But for a second, you weren't sure.",.6),
("That's déjà vu. You're in a kitchen you've never been in. Someone laughs. A spoon hits the floor.",.4),
("And suddenly, you know this. The light. The voice. Even what happens next.",.6),
("So why does it happen? Neuroscience explains it like this.",.5),
("Deep in your brain, there's an area called the rhinal cortex. It helps give you one feeling: I know this.",.55),
("Doctors have triggered déjà vu in patients with epilepsy, just by sending a small current into that area.",.5),
("So the feeling can switch on, without a real memory behind it.",.6),
("Then the front of your brain checks the files. And finds nothing.",.55),
("When scientists created déjà vu in a brain scanner, it wasn't the memory areas that lit up. It was the areas that deal with conflict.",.6),
("One part says: we've been here. Another part says: no, we haven't.",.6),
("So science says déjà vu might not be a glitch in your memory. It might be your brain, catching the glitch.",.45),
("And if this feels familiar,",.35)]
def gen(i):
    b={"text":L[i][0],"model_id":"eleven_multilingual_v2","seed":7,
       "voice_settings":{"stability":.5,"similarity_boost":.8,"style":.15,"speed":1.05},
       "previous_text":" ".join(l[0] for l in L[max(0,i-2):i]),"next_text":L[i+1][0] if i+1<len(L) else ""}
    r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V}/with-timestamps?output_format=mp3_44100_128",json.dumps(b).encode(),{"Content-Type":"application/json"})
    d=json.load(urllib.request.urlopen(r,timeout=100))
    open(f"audio/l{i:02}.mp3","wb").write(base64.b64decode(d["audio_base64"]))
    return d["alignment"]
with ThreadPoolExecutor(3) as p: A=list(p.map(gen,range(len(L))))
json.dump([{"text":t,"pause":p,"al":a} for (t,p),a in zip(L,A)],open("audio/align.json","w"))
