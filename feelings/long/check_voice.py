# python3 ../check_voice.py : listens to every chapter again (speech-to-text) and shows where it differs from the script
import json,re,subprocess,difflib,sys
from concurrent.futures import ThreadPoolExecutor
CH={};k=None
for l in open("script.txt"):
    l=l.strip()
    if l.startswith("# "): k=l[2:];CH[k]=""
    elif l: CH[k]+=" "+re.sub(r"\[[^\]]*\]","",l)
n=lambda s:re.sub(r"[^a-z' é à]","",s.lower().replace("-"," ")).split()
def f(c):
    t=json.loads(subprocess.run(["curl","-sS","https://api.elevenlabs.io/v1/speech-to-text","-F",f"file=@audio/{c}.mp3","-F","model_id=scribe_v1","-F","language_code=en"],capture_output=True).stdout)["text"];a,b=n(CH[c]),n(t)
    return c,[(o,' '.join(a[i:j]),' '.join(b[p:q])) for o,i,j,p,q in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes() if o!='equal'],re.findall(r"\([^)]*\)",t)
with ThreadPoolExecutor(4) as p:
    for r in p.map(f,sys.argv[1:] or list(CH)): print(*r)
