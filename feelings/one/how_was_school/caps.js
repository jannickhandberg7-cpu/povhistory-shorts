// Draws every caption state as a transparent picture and writes caps.txt for ffmpeg.
const fs=require('fs'),{chromium}=require('playwright');const D=JSON.parse(fs.readFileSync(process.argv[2])),W=D.work;
const font=fs.readFileSync(__dirname+'/../montserrat-800.woff2').toString('base64'),bare=w=>w.toLowerCase().replace(/[^a-z' ]/g,'');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
await p.setContent(`<style>@font-face{font-family:M;src:url(data:font/woff2;base64,${font})}*{margin:0}body{width:1080px;height:1920px;font-family:M;font-weight:800;color:#fff;text-align:center;overflow:hidden}
#c{position:absolute;left:90px;right:90px;top:1310px;font-size:76px;line-height:1.12;letter-spacing:-.5px;text-shadow:0 0 6px rgba(0,0,0,.75),0 4px 22px rgba(0,0,0,.75);text-wrap:balance}
#c.talk{font-size:92px}#c i{font-style:normal}.g{color:#ffcf5c}.b{color:#8fd0ff}
#t{position:absolute;left:80px;right:80px;top:236px;font-size:92px;line-height:1.08;letter-spacing:-1px;text-shadow:0 0 10px rgba(0,0,0,.9),0 6px 30px rgba(0,0,0,.95);text-wrap:balance}#d{position:absolute;left:0;right:0;top:0;height:760px;background:linear-gradient(rgba(0,0,0,.62),rgba(0,0,0,.5) 45%,rgba(0,0,0,0))}</style><div id=d></div><div id=t></div><div id=c></div>`);
await p.evaluate(()=>document.fonts.ready);let n=0,at=0,out='ffconcat version 1.0\n';const E=[];
const R=v=>Math.round(v*30)/30;
for(const g of D.groups){E.push({t:R(g.words[0][1]-.05),g,i:g.words.length});E.push({t:R(g.end),g:null,of:g})}
if(D.title) {E.unshift({t:0,g:null});E.push({t:R(D.title.until),g:'keep'})}
E.sort((a,b)=>a.t-b.t);let cur=null,k=0;const st=[];
for(const e of E){if(e.of&&cur!==e.of)continue; // the next caption is already up
 if(e.g!=='keep'){cur=e.g;k=e.i}st.push({t:Math.max(0,e.t),g:cur,i:k,title:!!D.title&&e.t<R(D.title.until)})}
st.push({t:R(D.end)+1});
for(let i=0;i<st.length-1;i++){const s=st[i],d=st[i+1].t-s.t;if(d<=0.001)continue;
 await p.evaluate(({s,gold,blue,title})=>{const c=document.getElementById('c'),t=document.getElementById('t');t.innerHTML=s.title?title:'';document.getElementById('d').style.display=s.title?'':'none';c.className=s.g&&s.g.kind?'talk':'';
  const bare=w=>w.toLowerCase().replace(/[^a-z']/g,'');c.innerHTML=s.g?s.g.words.map((w,j)=>{const q=bare(w[0]),k=s.g.kind||(blue.includes(q)?'b':gold.includes(q)?'g':'');return `<i class="${k}">${w[0]}</i>`}).join(' '):''},{s,gold:D.gold,blue:D.blue,title:D.title&&D.title.html});
 const f=`cap${String(n++).padStart(3,'0')}.png`;await p.screenshot({path:W+'/'+f,omitBackground:true});out+=`file '${W}/${f}'\nduration ${d.toFixed(4)}\n`;}
fs.writeFileSync(W+'/caps.txt',out);console.log('captions',n);await b.close()})();
