// run from a video folder: node ../shared/render.js sheet out.jpg t1 t2 ...   |   node render.js full frames/
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');
(async()=>{const [mode,out,...ts]=process.argv.slice(2),tl=JSON.parse(fs.readFileSync('timeline.json'));
const srv=http.createServer((q,r)=>{const f=q.url==='/'?'index.html':path.basename(q.url);r.end(fs.readFileSync([f,'img/'+f,'art/'+f,'../'+f,path.join(__dirname,f)].find(z=>fs.existsSync(z))))}).listen(0);await new Promise(r=>srv.once('listening',r));
const mk=async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('http://localhost:'+srv.address().port);await p.evaluate(t=>init(t),tl);return[b,p]};
const grab=(p,t,s)=>p.evaluate(async([t,s])=>{draw(t);while(window.need&&need.size){await loadNeed();draw(t)}const c=document.getElementById('c');if(s===1)return c.toDataURL('image/jpeg',.95).slice(23);const o=document.createElement('canvas');o.width=1080*s;o.height=1920*s;o.getContext('2d').drawImage(c,0,0,o.width,o.height);return o.toDataURL('image/jpeg',.9).slice(23)},[t,s]);
if(mode==='sheet'){fs.mkdirSync(out,{recursive:true});const[b,p]=await mk();for(let i=0;i<ts.length;i++)fs.writeFileSync(`${out}/${String(i).padStart(3,'0')}.jpg`,Buffer.from(await grab(p,+ts[i],.3),'base64'));await b.close()}
else{fs.mkdirSync(out,{recursive:true});const N=Math.round(tl.dur*30);let n=0;await Promise.all([0,1,2,3].map(async()=>{const[b,p]=await mk();while(n<N){const i=n++;fs.writeFileSync(`${out}/${String(i).padStart(5,'0')}.jpg`,Buffer.from(await grab(p,i/30,1),'base64'))}await b.close()}));console.log(N,'frames')}
srv.close()})();
