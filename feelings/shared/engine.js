let TL;const norm=s=>s.toLowerCase().replace(/[^a-z']/g,'');
// helpers shared by scenes
const w=(l,s,n=0)=>{const m=TL.lines[l].words.filter(q=>norm(q.w)===s);if(!m[n])throw Error('word '+l+' '+s);return m[n].s};
const S=l=>TL.lines[l].s,G=1220;
let SC;
const CAP=1420;
function captions(t){for(const L of TL.lines){if(t<L.s-.05||t>L.e+.25)continue;
 if(!L.ch){L.ch=[];let c=[];L.words.forEach((q,i)=>{c.push(q);const len=c.map(z=>z.w).join(' ').length;const nx=L.words[i+1];if(/[.,!?:]$/.test(q.w)||c.length>=4||!nx||len+nx.w.length>17){L.ch.push(c);c=[]}})}
 let c=L.ch[0];for(const q of L.ch)if(t>=q[0].s-.06)c=q;x.font='900 82px Nun';const sp=22,ws=c.map(q=>x.measureText(q.w).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(c.length-1);let px=540-tot/2;
 const k=.92+.08*P(t,c[0].s-.06,.12);tr(540,CAP,k,0,()=>{x.translate(-540,0);c.forEach((q,i)=>{x.font='900 82px Nun';x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=16;x.strokeStyle='#07070c';x.strokeText(q.w,px,0);const on=t>=q.s-.04,cur=on&&(!c[i+1]||t<c[i+1].s-.04);x.fillStyle=cur?GOLD:on?WHITE:'rgba(246,244,238,.38)';x.fillText(q.w,px,0);px+=ws[i]+sp})})}}
function draw(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;const g=x.createRadialGradient(540,820,60,540,820,1150);g.addColorStop(0,'#1c1f33');g.addColorStop(.55,'#0f111d');g.addColorStop(1,'#06070c');x.fillStyle=g;x.fillRect(0,0,W,H);
 let i=0;while(i+1<SC.length&&t>=SC[i+1].s)i++;const s=SC[i],nx=SC[i+1];
 x.save();const z=1+.025*((t-s.s)/((nx?nx.s:TL.dur)-s.s));x.translate(540,850);x.scale(z,z);x.translate(-540,-850);s.f(t);x.restore();
 const fi=i?1-P(t,s.s,.18):0,fo=nx?P(t,nx.s-.14,.14):P(t,TL.dur-.2,.2);const f=Math.max(fi,fo);if(f>0){x.fillStyle=`rgba(6,7,12,${f})`;x.fillRect(0,0,W,H)}
 captions(t)}
window.init=async tl=>{TL=tl;await document.fonts.load('900 40px Nun');build();return SC.map(s=>s.s)};
function streetlight(px,a){x.beginPath();x.moveTo(px,G);x.lineTo(px,G-560);x.quadraticCurveTo(px,G-600,px-60,G-600);st(`rgba(233,231,224,${.45*a})`,6);glow(px-75,G-585,240,.5*a);x.beginPath();x.arc(px-75,G-588,13,0,7);fl(GOLD)}
