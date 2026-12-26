// Landscape renderer, run from a video's folder.
// node ../render_wide.js sheet outdir t1 t2 ...   |   node ../render_wide.js full outdir [from to] (seconds)
// The drawing helpers in one/quiet.js were made for 1080x1920. Here they are served with a 1920x1080 canvas and wider backgrounds.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');
const ONE=path.join(__dirname,'../one'),SH=path.join(__dirname,'../shared');
const WIDE={'lib.js':s=>s.replace('W=1080,H=1920','W=1920,H=1080'),'quiet.js':s=>s.replaceAll('fillRect(-100,-100,W+200,H+200)','fillRect(-600,-300,2300,1900)').replaceAll('fillRect(-100,','fillRect(-1400,').replaceAll('W+200','3900').replace('Z0=.95','Z0=.45').replace('i<16;i++){const a=Z0','i<18;i++){const a=Z0')};
(async()=>{const [mode,out,...ts]=process.argv.slice(2),tl=JSON.parse(fs.readFileSync('timeline.json'));
const srv=http.createServer((q,r)=>{const f=q.url==='/'?'wide.html':path.basename(q.url),p=[f,path.join(__dirname,f),path.join(ONE,f),path.join(SH,f)].find(z=>fs.existsSync(z));if(!p){r.statusCode=404;return r.end()}r.end(WIDE[f]?WIDE[f](fs.readFileSync(p,'utf8')):fs.readFileSync(p))}).listen(0);await new Promise(r=>srv.once('listening',r));
const mk=async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('http://localhost:'+srv.address().port);await p.evaluate(t=>init(t),tl);return[b,p]};
const grab=(p,t,s)=>p.evaluate(([t,s])=>{draw(t);const c=document.getElementById('c');if(s===1)return c.toDataURL('image/jpeg',.95).slice(23);const o=document.createElement('canvas');o.width=1920*s;o.height=1080*s;o.getContext('2d').drawImage(c,0,0,o.width,o.height);return o.toDataURL('image/jpeg',.9).slice(23)},[t,s]);
fs.mkdirSync(out,{recursive:true});
if(mode==='sheet'){let n=0;await Promise.all([0,1,2,3].slice(0,ts.length).map(async()=>{const[b,p]=await mk();while(n<ts.length){const i=n++;fs.writeFileSync(`${out}/${String(i).padStart(3,'0')}.jpg`,Buffer.from(await grab(p,+ts[i],+process.env.Z||.3333),'base64'))}await b.close()}))}
else{const N=Math.round(tl.dur*30),a=Math.floor((+ts[0]||0)*30),z=Math.min(N,ts[1]?Math.ceil(+ts[1]*30):N);let n=a;await Promise.all([0,1,2,3].map(async()=>{const[b,p]=await mk();while(n<z){const i=n++;fs.writeFileSync(`${out}/${String(i).padStart(5,'0')}.jpg`,Buffer.from(await grab(p,i/30,1),'base64'))}await b.close()}));console.log(a,z,'of',N)}
srv.close()})();
