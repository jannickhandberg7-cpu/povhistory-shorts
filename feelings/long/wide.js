// Landscape videos with chapters. The visible area is x -420 to 1500 and y 240 to 1320, the middle is 540,780 and the ground GY is 1130.
const CH={};
bg=function(c,a=1){x.fillStyle='#030204';x.fillRect(-600,-300,2300,1900);x.save();x.translate(540,830);x.scale(1.7,1);const g=x.createRadialGradient(0,0,40,0,0,720);g.addColorStop(0,`rgba(${c},${.95*a})`);g.addColorStop(.5,`rgba(${c},${.45*a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(-900,-900,1800,1800);x.restore()};
const WM='243,200,130',BL='150,172,236',RD='196,86,96';
const HD=(X,Y,z,fn)=>{x.save();x.translate(X-540,0);head({y:Y,z},fn);x.restore()};
const pop1=(t,a,d=.35)=>back(cl((t-a)/d));
// a round picture with content
const pic=(X,Y,r,a,k,fn)=>{if(a<=0)return;x.save();x.globalAlpha*=a;if(k>0)glow(X,Y,r*1.9,.45*k,WM);x.translate(X,Y);x.save();x.beginPath();x.arc(0,0,r,0,7);x.clip();co('#171a2d');x.fillRect(-r,-r,2*r,2*r);x.globalAlpha*=.4+.6*k;fn();x.restore();x.beginPath();x.arc(0,0,r,0,7);x.lineWidth=6;x.strokeStyle=k>.5?WAR[0]:'#5d6684';x.stroke();x.restore()};
// a thought cloud, the small bubbles end at X,Y
const cloud=(X,Y,z,c,fn,f=1)=>{if(z<=.01)return;x.save();x.translate(X,Y);x.scale(z,z);co(c[1]);ci(6*f,-14,10);ci(26*f,-46,17);x.translate(70*f,-150);cel(()=>{ci(-78,8,52);ci(-20,-26,70);ci(56,-10,62);ci(104,18,42);rf(-120,6,256,56,28)},c,{dx:5,dy:5,k:2});x.translate(4,2);if(fn)fn();x.restore()};
// small signs, about 100 wide, drawn round 0,0
const IC={
 key:(c='#1b2033')=>{x.lineWidth=13;co(c);x.beginPath();x.arc(-30,0,22,0,7);x.stroke();x.fillRect(-8,-6,64,12);x.fillRect(32,0,10,22);x.fillRect(48,0,10,18)},
 cup:(c='#1b2033')=>{co(c);rf(-36,-26,58,60,10);x.lineWidth=9;x.beginPath();x.arc(26,2,15,-1.5,1.5);x.stroke()},
 mail:(c='#1b2033')=>{co(c);rf(-46,-30,92,62,8);x.lineWidth=5;x.strokeStyle='rgba(255,255,255,.65)';x.beginPath();x.moveTo(-38,-22);x.lineTo(0,8);x.lineTo(38,-22);x.stroke()},
 phone:(c='#1b2033')=>{co(c);rf(-24,-44,48,88,9);co('rgba(255,255,255,.6)');rf(-17,-34,34,58,3)},
 clock:(c='#1b2033')=>{x.lineWidth=9;co(c);x.beginPath();x.arc(0,0,38,0,7);x.stroke();ca([[0,-22],[0,0],[16,10]],7)},
 note:(c='#1b2033')=>{co(c);x.beginPath();x.ellipse(-22,30,17,13,-.3,0,7);x.fill();x.beginPath();x.ellipse(32,20,17,13,-.3,0,7);x.fill();x.fillRect(-11,-38,8,68);x.fillRect(43,-48,8,68);pg([[-11,-38],[51,-52],[51,-32],[-11,-18]])},
 bag:(c='#1b2033')=>{co(c);rf(-36,-18,72,58,7);x.lineWidth=7;x.beginPath();x.arc(0,-18,18,Math.PI,0);x.stroke()},
 house:(c='#1b2033')=>{co(c);pg([[-52,-2],[0,-48],[52,-2]]);x.fillRect(-36,-4,72,48)},
 heart:(c='#c9525c')=>{co(c);x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-78,-8,-44,-62,0,-26);x.bezierCurveTo(44,-62,78,-8,0,40);x.fill()},
 q:(c='#1b2033')=>letters('?',0,2,108,c),ex:(c='#241a0c')=>letters('!',0,2,108,c),
 cake:(c='#1b2033')=>{co('#e9c9a0');pg([[-50,8],[44,-26],[50,8]]);co('#a45a62');x.fillRect(-50,8,100,12);co('#e9c9a0');x.fillRect(-50,20,100,18);co('#c9525c');ci(20,-26,10)},
 photo:()=>{co('#e9e1cf');rf(-42,-46,84,92,4);co('#7f95cf');x.fillRect(-34,-38,68,58);co('#f3d9a4');ci(14,-18,11);co('#9a8263');x.fillRect(-34,4,68,16)}};
// the big number that opens a chapter
const count=(n,c)=>t=>{const a=CUR.s,k=pop1(t,a+.08,.4);bg(c,.85);glow(540,730,560,.16,BL);x.save();x.translate(540,720);x.scale(.7+.3*k,.7+.3*k);num(String(n),0,0,430);x.restore()};
const SITP={h:[1,-73],s:[-2,-54],p:[-4,-27],a:[[5,-42],[15,-36]],b:[[8,-42],[16,-36]],l:[[15,-27],[16,-2]],r:[[18,-25],[21,-2]]};
// a chair seen from the side, for someone h tall who sits at X
const chair=(X,h,c=WOOD)=>{const u=h/100;cel(()=>{rf(X-15*u,GY-62*u,3.4*u,62*u,6);rf(X-15*u,GY-25*u,30*u,4*u,6);rf(X+11*u,GY-23*u,3.4*u,23*u,4)},c,{dx:4,dy:3,k:2})};
// a puppy (or a kitten) seen from the front. k = how much it is squeezed
const FUR=['#e6c8a2','#bd9468','#866346'],EAR=['#93694c','#634534','#3f2c23'],MUZ=['#f7ebda','#dcc7ab','#a89076'],CAT=['#b9bfcc','#7f879a','#565d70'];
function pup(X,Y,z,t,o={}){const k=o.k||0,cat=o.cat,F=cat?CAT:FUR,bl=(t%2.7)<.12?.1:1;x.save();x.translate(X,Y);x.scale(z*(1-.2*k),z*(1+.1*k));
 if(!o.head){cel(()=>{x.beginPath();x.moveTo(-96,110);x.bezierCurveTo(-150,220,-150,330,-128,372);x.lineTo(128,372);x.bezierCurveTo(150,330,150,220,96,110);x.closePath();x.fill()},F,{dx:7,dy:6,k:3});cel(()=>{ell(0,262,64,96)},cat?['#e2e6ee','#b4bac8','#848b9c']:MUZ,{dx:5,dy:5,k:2});cel(()=>{ell(-72,368,46,30);ell(72,368,46,30)},cat?['#e2e6ee','#b4bac8','#848b9c']:MUZ,{dx:4,dy:4,k:2})}
 const wa=Math.sin(t*2.2)*.05;for(const s of[-1,1]){x.save();x.scale(s,1);if(cat)cel(()=>pg([[42,-122],[132,-216],[150,-60]]),F,{dx:4,dy:4,k:2});else{x.translate(118,-96);x.rotate(wa-.12*k);cel(()=>{x.beginPath();x.moveTo(-28,-30);x.bezierCurveTo(40,-52,84,-10,78,80);x.bezierCurveTo(76,150,30,176,8,130);x.bezierCurveTo(-8,90,-20,40,-28,-30);x.closePath();x.fill()},EAR,{dx:5,dy:5,k:3})}x.restore()}
 cel(()=>{x.beginPath();x.moveTo(0,-152);x.bezierCurveTo(100,-152,156,-92,156,-4);x.bezierCurveTo(156,92,92,140,0,140);x.bezierCurveTo(-92,140,-156,92,-156,-4);x.bezierCurveTo(-156,-92,-100,-152,0,-152);x.closePath();x.fill()},F,{dx:8,dy:7,k:3});
 if(!cat)cel(()=>{x.beginPath();x.ellipse(70,-26,54,64,.25,0,7);x.fill()},EAR,{dx:4,dy:4,k:2});
 cel(()=>{ell(0,62,72,54);if(!cat)rf(-15,-140,30,170,14)},cat?['#e2e6ee','#c3c9d6','#949bac']:MUZ,{dx:5,dy:5,k:2});
 for(const s of[-1,1]){co('#1d1518');ell(s*66,-20,25+7*k,(30+7*k)*bl);if(bl>.5){co('#fff');ci(s*66-8,-32,8.5);ci(s*66+8,-10,4)}co('rgba(214,110,104,.3)');ell(s*104,44,24,15)}
 co('#1d1518');if(cat)pg([[-15,28],[15,28],[0,44]]);else{ell(0,34,24,17);co('rgba(255,255,255,.35)');ell(-7,28,7,4)}
 x.lineWidth=6;x.lineCap='round';x.strokeStyle='#3a2620';const op=o.op||0;if(op>.1){co('#7a2f36');ell(0,84,18,20*op);co('#d9777c');ell(0,90+4*op,11,11*op)}x.beginPath();x.moveTo(-32,66);x.quadraticCurveTo(-16,82,0,62);x.quadraticCurveTo(16,82,32,66);x.strokeStyle='#3a2620';x.stroke();
 if(cat){x.lineWidth=3;x.strokeStyle='rgba(240,242,248,.55)';for(const s of[-1,1])for(const q of[-10,6,22]){x.beginPath();x.moveTo(s*70,58+q*.5);x.lineTo(s*168,50+q*1.6);x.stroke()}}
 x.restore()}
// a hand that comes in from the side. f=1 comes from the left
const hnd=(X,Y,z,f=1,cu=0)=>{x.save();x.translate(X,Y);x.scale(z*f,z);cel(()=>rf(-760,-62,560,124,30),DRK,{dx:4,dy:4,k:2});cel(()=>{rf(-240,-44,120,88,30);ell(-86,0,76,70);for(let i=0;i<4;i++){const a=-46+i*31;ca([[-54,a],[18+10*Math.sin(i*1.1),a-6+cu*4],[52+8*Math.sin(i*1.1)-cu*22,a+4+cu*8]],27)}ca([[-96,-48],[-64,-92],[-20,-100+cu*10]],29)},FIG,{dx:5,dy:5,k:2.4});x.restore()};
// a tube that scans a brain, with someone lying in it. in = how far they have slid in
const scanner=(t,k)=>{const X=lerp(330,60,k);line();cel(()=>rf(-140,GY-190,900,44,14),DRK,{dx:4,dy:4,k:2});cel(()=>{rf(60,GY-146,70,146,8);rf(560,GY-146,70,146,8)},DRK,{dx:4,dy:4,k:2});x.save();x.translate(lerp(430,690,k),GY-228);x.rotate(Math.PI/2);x.scale(1,1);man(0,360,560,{...POSE.stand,a:[[-11,-55],[-9,-38]],b:[[11,-55],[9,-38]]},FIG,{t});x.restore();
 cel(()=>{x.beginPath();x.roundRect(760,GY-640,430,640,90);x.fill()},STE,{dx:8,dy:7,k:3});co('#0d101b');ell(975,GY-262,166,166);x.save();x.beginPath();x.ellipse(975,GY-262,166,166,0,0,7);x.clip();x.restore();x.lineWidth=14;x.strokeStyle=`rgba(${WM},${.25+.6*k*(.6+.4*Math.sin(t*6))})`;x.beginPath();x.arc(975,GY-262,184,0,7);x.stroke()};
let CUR=null;
// name of the feeling: large in the middle when it is said, then small in the corner. Ten dots show how far we are
title=function(t){const c=CUR,n=TL.chapters.indexOf(c);if(n<1)return;const N=c.nm;
 const da=n===1?cl((t-c.s)/.4):1;for(let i=1;i<=10;i++){x.globalAlpha=da;co(i===n?WAR[0]:i<n?'#7d86a4':'#2c3144');ci(1196+i*24,306,i===n?7.5:5.5)}x.globalAlpha=1;
 if(!N||t<N.s)return;const a=ease((t-N.s)/.35),u=ease((t-N.u)/.4),v=1-ease((t-N.u+.2)/.2);x.save();x.shadowColor='#000';x.shadowBlur=30;if(v>0){x.globalAlpha=a*v;num(N.w,540,(1-a)*18+720,N.z||200);if(N.p){x.globalAlpha=v*ease((t-(N.ps||N.s+.3))/.35);num(N.p,540,886,56,WAR[0])}}
 if(u>0){x.globalAlpha=u;x.font='800 40px Mon';x.textAlign='left';x.textBaseline='middle';x.fillStyle=WAR[0];x.fillText(String(n),-364,306);const w0=x.measureText(String(n)).width;x.fillStyle='#e6eaf4';x.fillText(N.w,-364+w0+18,306)}x.restore()};
captions=function(t){for(const l of TL.lines){const nx=TL.lines[TL.lines.indexOf(l)+1];if((t<l.s-.06&&l!==TL.lines[0])||t>Math.min(l.e+.3,(nx||{s:1e9}).s-.07))continue;
 if(!l.ch){l.ch=[];let c=[];const W2=l.words;W2.forEach((v,i)=>{c.push(v);const s=c.map(z=>z.w).join(' '),n=W2[i+1];if(!n||/[.!?]$/.test(v.w)||(/,$/.test(v.w)&&s.length>13)||(s+' '+n.w).length>34){l.ch.push(c);c=[]}});
  // no single word alone when it can share a line with the one before
  for(let i=1;i<l.ch.length;i++)if(l.ch[i].length===1&&!/[.!?]$/.test(l.ch[i-1].at(-1).w)&&l.ch[i-1].length>2)l.ch[i].unshift(l.ch[i-1].pop())}
 let c=l.ch[0];for(const v of l.ch)if(t>=v[0].s-.06)c=v;const s=c.map(v=>v.w).join(' '),N=CUR&&CUR.nm;if(N&&t>=N.s-.4&&t<N.u&&s.toLowerCase().includes(N.w))continue;if(CUR&&CUR.skip&&CUR.skip.test(s))continue;
 x.save();x.font='800 58px Mon';x.textBaseline='middle';x.textAlign='left';const sp=17,ws=c.map(v=>x.measureText(v.w).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(c.length-1);let p=540-tot/2;c.forEach((v,i)=>{const on=cl((t-v.s+.05)/.1);x.fillStyle=`rgba(255,255,255,${.36+.64*on})`;x.shadowColor='#000';x.shadowBlur=16;x.fillText(v.w,p,1240);p+=ws[i]+sp});x.restore()}};
draw=function(t){x=MAIN;depth=0;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.shadowBlur=0;x.fillStyle='#030204';x.fillRect(0,0,W,H);let i=0;while(i+1<SC.length&&t>=SC[i+1].s)i++;const s=SC[i],n=SC[i+1];CUR=s.c;x.save();x.translate(420,-240);
 x.save();if(s.b){x.translate(540,GY);x.scale(s.b,s.b);x.translate(-540,-GY)}const z=1+(s.z===undefined?.022:s.z)*cl((t-s.s)/((n?n.s:TL.dur)-s.s));x.translate(540,800);x.scale(z,z);x.translate(-540,-800);s.f(t);x.restore();
 const f=Math.max(i?1-ease((t-s.s)/.2):0,n?ease((t-n.s+.14)/.14):ease((t-TL.dur+1)/1));if(f>0){x.fillStyle=`rgba(3,2,4,${f})`;x.fillRect(-600,-300,2300,1900)}title(t);captions(t);x.restore()};
window.init=async tl=>{TL=tl;const f=new FontFace('Mon','url(montserrat-800.woff2)');document.fonts.add(await f.load());SC=[];for(const c of tl.chapters){if(!CH[c.id])continue;const o=c.first,l=CH[c.id](i=>TL.lines[o+i].s-.1,(i,a,n)=>w(o+i,a,n)-.03,c);l[0].s=c.s;l.forEach(q=>q.c=c);SC.push(...l)}SC.forEach((s,i)=>{if(i&&s.s<=SC[i-1].s)throw Error(`scene order ${s.c.id} ${s.s}`)});return SC.map(s=>s.s)};
