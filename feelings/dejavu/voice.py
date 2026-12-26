# One take of the whole script (so the delivery flows), then cut into one file per line.
import json,base64,urllib.request,subprocess,re
V="hfqsl1OMbiWsgPpht3el"
L=["[storytelling, warm] You've seen this video before.",
"[playful] No. You haven't! [softly] But for a second, you weren't sure.",
"[storytelling] That's déjà vu. You're in a kitchen you've never been in. Someone laughs. A spoon hits the floor.",
"[amazed, whispering] And suddenly, you know this. The light. The voice. Even what happens next.",
"[curious] So why does it happen? [excited] Neuroscience explains it like this.",
"[storytelling] Deep in your brain, there's an area called the rhinal cortex. It helps give you one feeling: [excited] I know this!",
"[intrigued] Doctors have triggered déjà vu in patients with epilepsy, just by sending a small current into that area.",
"So the feeling can switch on, [mysterious] without a real memory behind it.",
"[storytelling] Then the front of your brain checks the files. [surprised] And finds nothing.",
"[excited] When scientists created déjà vu in a brain scanner, it wasn't the memory areas that lit up. It was the areas that deal with conflict.",
"[playful] One part says: we've been here! Another part says: no, we haven't.",
"[warm] So science says déjà vu might not be a glitch in your memory. [softly] It might be your brain, catching the glitch.",
"[mysterious] And if this feels familiar,"]
T="\n\n".join(L)
b={"text":T,"model_id":"eleven_v3","seed":7,"voice_settings":{"stability":.5}}
r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V}/with-timestamps?output_format=mp3_44100_128",json.dumps(b).encode(),{"Content-Type":"application/json"})
d=json.load(urllib.request.urlopen(r,timeout=170));open("audio/take.mp3","wb").write(base64.b64decode(d["audio_base64"]))
al=d["alignment"];C,A,B=al["characters"],al["character_start_times_seconds"],al["character_end_times_seconds"]
assert "".join(C)==T,"alignment text differs"
p=0;R=[]
for l in L:
    tag=[False]*len(l)
    for m in re.finditer(r"\[[^\]]*\]\s*",l):
        for k in range(*m.span()): tag[k]=True
    idx=[p+k for k in range(len(l)) if not tag[k]];R.append((idx,re.sub(r"\[[^\]]*\]\s*","",l)));p+=len(l)+2
O=[]
for n,(idx,txt) in enumerate(R):
    a=max(0,A[idx[0]]-.06);e=B[idx[-1]]+.12;nxt=A[R[n+1][0][0]] if n+1<len(R) else e
    subprocess.run(["ffmpeg","-v","error","-y","-i","audio/take.mp3","-ss",f"{a:.3f}","-to",f"{min(e,nxt-.02) if nxt>a else e:.3f}","-c:a","libmp3lame","-b:a","160k",f"audio/l{n:02}.mp3"],check=True)
    O.append({"text":txt,"pause":min(.55,max(.3,nxt-e)) if n+1<len(R) else .35,"al":{"characters":[C[k] for k in idx],"character_start_times_seconds":[A[k]-a for k in idx],"character_end_times_seconds":[B[k]-a for k in idx]}})
    print(n,"natural gap",round(nxt-e,2),"length",round(e-a,2))
json.dump(O,open("audio/align.json","w"))
