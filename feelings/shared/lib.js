const W=1080,H=1920,GOLD='#FFC861',INK='#0b0c14',WHITE='#F6F4EE',PAR='#CDD3E6',LINE='#e9e7e0';
const cv=document.getElementById('c'),MAIN=cv.getContext('2d');let x=MAIN;let HEAD='ears';const POOL=[];let depth=0;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const ease=k=>{k=cl(k);return k*k*(3-2*k)},P=(t,a,d)=>ease((t-a)/d);
const pop=k=>{k=cl(k);return k===0?0:1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2)};
const rnd=i=>{const s=Math.sin(i*127.1)*43758.5453;return s-Math.floor(s)};
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
function st(c,w){x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.stroke()}
function fl(c){x.fillStyle=c;x.fill()}
function glow(cx,cy,r,a,c='255,200,97'){if(a<=0)return;const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(.4,`rgba(${c},${a*.38})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r)}
function txt(s,a,b,sz,c=WHITE,al='center',wt=900){x.font=`${wt} ${sz}px Nun`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=c;x.fillText(s,a,b)}
// group fade: draw to an offscreen layer so overlapping parts don't show through
function at(a,f){a=cl(a);if(a<=0)return;if(a>=1){f();return}
 const L=POOL[depth]||(POOL[depth]=Object.assign(document.createElement('canvas'),{width:W,height:H}).getContext('2d')),o=x;depth++;
 L.setTransform(1,0,0,1,0,0);L.clearRect(0,0,W,H);L.save();L.setTransform(o.getTransform());x=L;f();L.restore();x=o;depth--;
 x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=a;x.drawImage(L.canvas,0,0);x.restore()}
function tr(a,b,s,r,f){x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);f();x.restore()}
function ground(y,a=.5){x.beginPath();x.moveTo(90,y);x.lineTo(W-90,y);st(`rgba(233,231,224,${a})`,5)}
function arm(sx,sy,hx,hy,c,bend=8,w=12){const mx=(sx+hx)/2+bend,my=(sy+hy)/2+Math.abs(bend)*.6;
 for(const [k,q] of [[INK,w+5],[c,w]]){x.beginPath();x.moveTo(sx,sy);x.quadraticCurveTo(mx,my,hx,hy);st(k,q)}}
/* character: feet at (cx,cy), h px tall */
function ch(cx,cy,h,o={}){const u=h/100,c=o.c||WHITE,T=o.t||0,br=o.still?0:Math.sin(T*2.2+(o.ph||0))*.8;
 const wk=o.walk?T*7:null,bob=wk!==null?Math.abs(Math.sin(wk))*3:0;
 tr(cx,cy,u,o.rot||0,()=>{x.scale(o.flip?-1:1,1);
 // legs
 if(!o.noLegs)for(const s of[-1,1]){const lx=s*11+(wk!==null?Math.sin(wk+(s>0?Math.PI:0))*9:0),ly=wk!==null?-Math.max(0,Math.cos(wk+(s>0?Math.PI:0)))*5:0;
  x.beginPath();x.moveTo(s*10,-18-bob);x.lineTo(lx,-5+ly);st(INK,18);x.beginPath();x.moveTo(s*10,-18-bob);x.lineTo(lx,-5+ly);st(c,13)}
 x.translate(0,-bob);
 if(o.armsBack)o.armsBack(c);
 const top=-100-br;const h0=o.head||(o.parent?'spikes':HEAD);
 if(h0==='ears')for(const s of[-1,1]){x.beginPath();x.arc(s*17,top+7,8.5,0,7);st(INK,5);fl(c);x.beginPath();x.arc(s*17.5,top+6.5,4,0,7);fl('rgba(255,176,90,.6)')}
 if(h0==='bun'){x.beginPath();x.arc(0,top-4,9,0,7);st(INK,5);fl(c)}
 // body
 const bw=29+(o.fat||0);x.beginPath();x.moveTo(-23,top+24);x.bezierCurveTo(-23,top-7,23,top-7,23,top+24);
 x.bezierCurveTo(23,-60,bw,-42,bw,-20);x.quadraticCurveTo(bw,-11,bw-9,-11);x.lineTo(-bw+9,-11);x.quadraticCurveTo(-bw,-11,-bw,-20);x.bezierCurveTo(-bw,-42,-23,-60,-23,top+24);x.closePath();
 st(INK,5);fl(c);
 // head shape: ears (main character), tuft, spikes, bun or none
 const hd=o.head||(o.parent?'spikes':HEAD);
 if(hd==='tuft'&&o.tuft!==false){x.beginPath();x.moveTo(0,top+1);x.quadraticCurveTo(-3,top-10,6,top-12);st(c,4)}
 if(hd==='spikes'){for(const k of[-9,0,9]){x.beginPath();x.moveTo(k,top+2+Math.abs(k)*.25);x.lineTo(k+4,top-5+Math.abs(k)*.3);st(c,4)}}
 // heart light
 const g=o.glow===undefined?.7:o.glow;x.save();x.globalCompositeOperation='source-atop';x.restore();
 if(g>0){glow(0,-36,26,g*.95,'255,176,60');x.beginPath();x.arc(0,-36,4.6,0,7);fl(`rgba(255,190,80,${g})`)}
 else{x.beginPath();x.arc(0,-36,4.2,0,7);fl('rgba(40,42,60,.25)')}
 // face
 const lk=o.look||0,ly=o.lookY||0,fy=top+25+ly*2,D='#1a1b28';let e=o.eyes||'open';if(e==='open'&&((T+(o.ph||0)*1.7)%3.4)<.12)e='closed';
 for(const s of[-1,1]){const ex=lk*6+s*8.5;
  if(e==='open'||(e==='peek'&&s>0)){x.beginPath();x.ellipse(ex,fy,2.7,3.7,0,0,7);fl(D)}
  else if(e==='up'){x.beginPath();x.ellipse(ex,fy-3,2.7,3.7,0,0,7);fl(D)}
  else if(e==='down'){x.beginPath();x.ellipse(ex,fy+3,2.7,3.1,0,0,7);fl(D)}
  else{x.beginPath();x.arc(ex,fy-1.5,3.8,.25,Math.PI-.25);st(D,2.1)}
  if(o.glasses){x.beginPath();x.arc(ex,fy,6.6,0,7);st(D,1.6)}
  if(o.brow){x.beginPath();x.moveTo(ex-3.5,fy-9+(s<0?2*o.brow:0));x.lineTo(ex+3.5,fy-9+(s>0?2*o.brow:0));st(D,1.7)}}
 if(o.glasses){x.beginPath();x.moveTo(lk*6-2,fy);x.lineTo(lk*6+2,fy);st(D,1.5)}
 const m=o.mouth||'flat',mx=lk*6,my=fy+10;x.beginPath();
 if(m==='smile'){x.arc(mx,my-3,4.6,.3,Math.PI-.3);st(D,2)}else if(m==='sad'){x.arc(mx,my+4,4.4,Math.PI+.4,-.4);st(D,2)}
 else if(m==='o'){x.ellipse(mx,my,2.4,3,0,0,7);fl(D)}else if(m==='strain'){x.moveTo(mx-4,my);x.lineTo(mx-1.5,my-2);x.lineTo(mx+1.5,my+1);x.lineTo(mx+4,my-1);st(D,2)}
 else{x.moveTo(mx-3,my);x.lineTo(mx+3,my);st(D,2)}
 if(o.blush){for(const s of[-1,1]){x.beginPath();x.ellipse(mx+s*15,fy+7,3.4,2,0,0,7);fl('rgba(255,150,120,.45)')}}
 // front arms
 const a=o.arms||[[-31,-34],[31,-34]];if(!o.noArms)a.forEach((p,i)=>{if(p)arm(i?22:-22,-55,p[0],p[1],c,(i?1:-1)*(p[2]===undefined?5:p[2]))});
 if(o.front)o.front(c)})}
/* parent holding child; both facing viewer-ish */
function carry(cx,cy,h,o={}){const T=o.t||0,kh=o.kh||.56;
 ch(cx,cy,h,{parent:1,c:PAR,t:T,noArms:1,look:-.25,mouth:'smile',eyes:o.pe||'open',walk:o.walk,glow:o.glow,...(o.p||{}),front:c=>{
  const ks=kh;x.save();x.translate(33,-30);x.rotate(-.24);
  ch(0,0,100*ks,{t:T,still:1,eyes:o.ke||'closed',mouth:o.km||'smile',look:-.35,glow:.8,blush:1,noArms:1,...(o.k||{})});x.restore();
  arm(21,-55,20,-26,c,20,11);arm(-22,-55,33,-35,c,-6,11)}})}
function bubble(cx,cy,s,o={}){const sz=o.sz||44;x.font=`900 ${sz}px Nun`;const w=x.measureText(s).width+sz*1.5,h=sz*2;
 tr(cx,cy,o.k===undefined?1:o.k,0,()=>{rr(-w/2,-h/2,w,h,h*.42);fl(o.bg||INK);st(o.bc||LINE,5);
 const d=o.tail===undefined?0:o.tail;if(d!==null){x.beginPath();x.moveTo(d-16,h/2-3);x.lineTo(d+(o.tdx||0),h/2+26);x.lineTo(d+16,h/2-3);fl(o.bg||INK);x.beginPath();x.moveTo(d-16,h/2);x.lineTo(d+(o.tdx||0),h/2+26);x.lineTo(d+16,h/2);st(o.bc||LINE,5)}
 txt(s,0,3,sz,o.tc||WHITE)})}
function stars(t,a=1,ymax=900){for(let i=0;i<60;i++){const sx=rnd(i)*W,sy=120+rnd(i+99)*ymax;x.beginPath();x.arc(sx,sy,1.2+rnd(i+7)*2.4,0,7);fl(`rgba(255,255,255,${a*(.25+.3*Math.sin(t*1.5+i))})`)}}
function moon(cx,cy,r,a=1){at(a,()=>{glow(cx,cy,r*4,.16,'200,210,255');x.beginPath();x.arc(cx,cy,r,.6,5.2);x.quadraticCurveTo(cx-r*.15,cy,cx+r*.82,cy+r*.56);x.closePath();fl('#e8ebf7')})}
function house(cx,gy,s,lit,door=0){tr(cx,gy,s,0,()=>{glow(0,-120,420,.22*lit);
 x.beginPath();x.moveTo(-170,0);x.lineTo(-170,-230);x.lineTo(170,-230);x.lineTo(170,0);x.closePath();fl('#141624');st(LINE,6);
 x.beginPath();x.moveTo(-205,-222);x.lineTo(0,-370);x.lineTo(205,-222);x.closePath();fl('#1d2033');st(LINE,6);
 for(const a of[-125,60]){rr(a,-180,66,66,8);fl(lit>0?`rgba(255,200,97,${.12+.75*lit})`:'#1c1f30');st(LINE,5);x.beginPath();x.moveTo(a+33,-180);x.lineTo(a+33,-114);x.moveTo(a,-147);x.lineTo(a+66,-147);st(LINE,3)}
 rr(-37,-135,74,135,8);fl(door>0?`rgba(255,206,110,${.2+.8*door})`:'#262a40');st(LINE,5);
 if(door<.5){x.beginPath();x.arc(20,-66,5,0,7);fl(LINE)}})}
function car(cx,gy,s,t,o={}){tr(cx,gy,s,0,()=>{const b=o.move?Math.sin(t*16)*2.5:0;x.translate(0,b);
 if(o.lights>0){const g=x.createLinearGradient(330,0,760,0);g.addColorStop(0,`rgba(255,225,150,${.45*o.lights})`);g.addColorStop(1,'rgba(255,225,150,0)');x.beginPath();x.moveTo(325,-118);x.lineTo(780,-215);x.lineTo(780,0);x.lineTo(325,-88);fl(g)}
 x.beginPath();x.moveTo(-220,-165);x.lineTo(-160,-318);x.quadraticCurveTo(-150,-340,-120,-340);x.lineTo(95,-340);x.quadraticCurveTo(125,-340,142,-318);x.lineTo(225,-165);x.closePath();fl('#171a2b');st(LINE,7);
 // windows
 x.save();x.beginPath();x.moveTo(-178,-172);x.lineTo(-134,-300);x.lineTo(-10,-300);x.lineTo(-10,-172);x.closePath();fl('#2a3050');x.save();x.clip();if(o.kid)o.kid();x.restore();st(LINE,5);
 x.beginPath();x.moveTo(16,-172);x.lineTo(16,-300);x.lineTo(108,-300);x.lineTo(180,-172);x.closePath();fl('#2a3050');x.save();x.clip();if(o.driver)o.driver();x.restore();st(LINE,5);x.restore();
 rr(-330,-175,665,115,34);fl('#232842');st(LINE,7);x.beginPath();x.moveTo(3,-170);x.lineTo(3,-66);st('rgba(233,231,224,.5)',4);
 rr(-42,-142,32,9,4);fl(LINE);rr(310,-125,24,34,8);fl(o.lights>0?'#FFE3A0':'#555a75');rr(-332,-125,16,34,6);fl('#d8604f');
 x.translate(0,-b);for(const w of[-205,205]){x.beginPath();x.arc(w,-56,54,0,7);fl('#0d0e18');st(LINE,7);tr(w,-56,1,o.rot||0,()=>{x.beginPath();x.arc(0,0,20,0,7);st(LINE,5);for(let i=0;i<5;i++){x.beginPath();x.moveTo(0,0);x.lineTo(20*Math.cos(i*1.257),20*Math.sin(i*1.257));st(LINE,3)}})}})}
function lamp(cx,gy,on){x.beginPath();x.moveTo(cx,gy);x.lineTo(cx,gy-150);st(LINE,6);x.beginPath();x.moveTo(cx-60,gy-150);x.lineTo(cx-34,gy-225);x.lineTo(cx+34,gy-225);x.lineTo(cx+60,gy-150);x.closePath();fl(on>.05?`rgba(255,205,110,${.25+.75*on})`:'#262a40');st(LINE,5);glow(cx,gy-170,560,.42*on)}
function bed(cx,gy,kid){rr(cx-300,gy-240,26,240,10);fl('#2b3050');st(LINE,5);rr(cx+280,gy-150,24,150,10);fl('#2b3050');st(LINE,5);
 rr(cx-275,gy-110,556,60,14);fl('#1d2033');st(LINE,5);rr(cx-262,gy-165,150,62,26);fl(WHITE);st(INK,4);
 if(kid)kid();x.beginPath();x.moveTo(cx-95,gy-100);x.quadraticCurveTo(cx-100,gy-205,cx+10,gy-192);x.quadraticCurveTo(cx+190,gy-175,cx+280,gy-128);x.lineTo(cx+280,gy-62);x.lineTo(cx-95,gy-62);x.closePath();fl('#4a5a96');st(LINE,5)}
