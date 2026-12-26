// node ../thumb.js out.jpg : the 1280x720 picture people see before they click. Uses the same drawings as the video.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');
const ONE=path.join(__dirname,'../one'),SH=path.join(__dirname,'../shared');
const WIDE={'lib.js':s=>s.replace('W=1080,H=1920','W=1920,H=1080'),'quiet.js':s=>s.replaceAll('fillRect(-100,-100,W+200,H+200)','fillRect(-600,-300,2300,1900)').replaceAll('fillRect(-100,','fillRect(-1400,').replaceAll('W+200','3900').replace('Z0=.95','Z0=.45').replace('i<16;i++){const a=Z0','i<18;i++){const a=Z0')};
(async()=>{const tl=JSON.parse(fs.readFileSync('timeline.json'));
const srv=http.createServer((q,r)=>{const f=q.url==='/'?'wide.html':path.basename(q.url),p=[f,path.join(__dirname,f),path.join(ONE,f),path.join(SH,f)].find(z=>fs.existsSync(z));if(!p){r.statusCode=404;return r.end()}r.end(WIDE[f]?WIDE[f](fs.readFileSync(p,'utf8')):fs.readFileSync(p))}).listen(0);await new Promise(r=>srv.once('listening',r));
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('http://localhost:'+srv.address().port);await p.evaluate(t=>init(t),tl);
await p.addScriptTag({content:fs.readFileSync('thumb_scene.js','utf8')});
fs.writeFileSync(process.argv[2],Buffer.from(await p.evaluate(()=>{draw(1);x.save();x.setTransform(1,0,0,1,0,0);x.translate(420,-240);thumb();x.restore();const o=document.createElement('canvas');o.width=1280;o.height=720;o.getContext('2d').drawImage(document.getElementById('c'),0,0,1280,720);return o.toDataURL('image/jpeg',.93).slice(23)}),'base64'));await b.close();srv.close()})();
