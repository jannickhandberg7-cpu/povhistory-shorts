// High school (anemoia), version 2: real clips first, then the inside of the brain
const F='Inter',CY='64,226,255',GO='255,190,70',MA='255,84,160',BL='96,140,255',WHT='255,255,255';
const IM={},FR=new Map();window.need=new Set();let CL;
const img=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u});
window.loadNeed=async()=>{for(const n of need)FR.set(n,await img(n));need.clear();while(FR.size>40)FR.delete(FR.keys().next().value)};
const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}).getContext('2d');
const SM=mk(27,48),FC=mk(1080,1920),NOI=[];
function frame(n,t){const u=`${n}_${String(Math.max(0,Math.min(CL[n]-1,Math.floor(t*30)))).padStart(3,'0')}.jpg`;const i=FR.get(u);if(!i){need.add(u);return null}FR.delete(u);FR.set(u,i);return i}
// draw a clip so it covers a box; fx,fy = which part to keep
function cover(c,i,a,b,ww,hh,z=1,fx=.5,fy=.5){const s=Math.max(ww/i.width,hh/i.height)*z,sw=ww/s,sh=hh/s;c.drawImage(i,(i.width-sw)*fx,(i.height-sh)*fy,sw,sh,a,b,ww,hh)}
const add=f=>{x.save();x.globalCompositeOperation='lighter';f();x.restore()};
function T(s,a,b,sz,c='#fff',sp=0,wt=800,al='center'){x.font=`${wt} ${sz}px ${F}`;x.letterSpacing=sp+'px';x.textAlign=al;x.textBaseline='middle';x.fillStyle=c;x.fillText(s,a+(al==='center'?sp/2:0),b);x.letterSpacing='0px'}
function grain(a){const n=NOI[Math.floor(TT*24)%4];x.save();x.globalAlpha=a;x.globalCompositeOperation='overlay';x.drawImage(n.canvas,0,0,W,H);x.restore()}
function vign(a,c='4,3,14'){const g=x.createRadialGradient(540,900,520,540,900,1180);g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(1,`rgba(${c},${a})`);x.fillStyle=g;x.fillRect(0,0,W,H)}
let TT=0;
// film shot: a moving still that fills the screen, with leaves, dust, confetti and lamps on top
const LAMP={run:[[165,210],[985,185]],field:[[185,250],[1000,255],[60,360]],cheer:[[150,150],[985,310]],bus:[[325,925],[770,925]]};
function leaf(a,b,sz,rot,n,tip,al,soft){tr(a,b,sz/200,rot,()=>{x.scale(1,Math.max(.18,Math.abs(Math.cos(tip))));x.globalAlpha*=al;x.drawImage(IM[(soft?'leafb':'leaf')+n],-110,-110)})}
function film(n,t0,t,o={}){const k=t-t0,i=frame('f_'+n,k*(o.sp||1)+(o.off||0));if(!i)return;x.drawImage(i,0,0,W,H);
 if(LAMP[n])add(()=>LAMP[n].forEach(([a,b],q)=>glow(a,b,n==='bus'?190:330,(n==='bus'?.4:.3)*(.82+.18*Math.sin(k*23+q*2)*Math.sin(k*7.3+q)),'255,226,170')));
 if(n==='school'||n==='bus')for(let q=0;q<17;q++){const near=q>13,z=.55+rnd(q+40)*.9,sp=near?620+rnd(q)*200:(150+rnd(q)*120)*z,b=((rnd(q+7)*2300+k*sp)%2300)-190,a=(rnd(q+20)*1200-60+Math.sin(k*1.6+q)*70+k*(near?160:45*z));leaf(a,b,near?210:44*z,k*(.8+rnd(q)*1.4)*(q%2?1:-1)+q*1.7,q%4,k*(1.6+rnd(q+2)*2)+q,near?.8:.96,near)}
 if(n==='hall'||n==='truck'||n==='dance')add(()=>{for(let q=0;q<34;q++){const a=(rnd(q)*W+Math.sin(k*.6+q)*60+W)%W,b=((rnd(q+50)*1500+150-k*(14+rnd(q)*26))%H+H)%H,z=.12+.4*Math.abs(Math.sin(k*1.2+q*1.7));glow(a,b,6+rnd(q+3)*13,z,'255,214,140')}});
 if(n==='cheer'||n==='field')for(let q=0;q<38;q++){const z=.5+rnd(q+4)*.9,b=((rnd(q+7)*2000+k*170*z)%2000)-40,a=rnd(q+20)*W+Math.sin(k*2+q)*40;tr(a,b,z,k*(3+rnd(q)*4)+q,()=>{x.scale(1,.35+.65*Math.abs(Math.sin(k*6+q)));x.fillStyle=['rgba(214,52,48,.85)','rgba(255,244,228,.9)','rgba(240,190,90,.85)'][q%3];x.fillRect(-7,-5,14,10)})}
 if(n==='cheer'||n==='field'||n==='run')add(()=>{for(let q=0;q<9;q++){const c=Math.floor(k*3.2+q*.37),u=(k*3.2+q*.37)%1;if(u<.22){const a=rnd(c*7+q*13)*W,b=n==='cheer'?540+rnd(c*3+q)*190+a*.15:n==='run'?590+rnd(c*3+q)*70:760+rnd(c*3+q)*50;glow(a,b,46,1-u*4,'235,242,255')}}});
 if(n==='run')for(let q=0;q<9;q++){const a=((rnd(q)*1500+k*(60+rnd(q+3)*90))%1500)-210,b=1050+rnd(q+8)*760-k*36,g=x.createRadialGradient(a,b,0,a,b,340);const v=.1+.05*Math.sin(k*1.3+q);g.addColorStop(0,`rgba(214,222,236,${v})`);g.addColorStop(1,'rgba(214,222,236,0)');x.fillStyle=g;x.fillRect(a-340,b-340,680,680)}
 if(n==='dance')add(()=>{for(let q=0;q<26;q++){const an=q*.77+k*.55,rr0=240+rnd(q)*760,a=540+Math.cos(an)*rr0*.8,b=900+Math.sin(an)*rr0;x.save();x.translate(a,b);x.scale(1,.6);glow(0,0,34+rnd(q+2)*22,.34,q%3?'255,226,180':'150,180,255');x.restore()}});
 add(()=>{const p=k*.5+n.length;glow(40+160*Math.sin(p*2.1),260+300*Math.cos(p*1.4),720,.15,'255,120,40')});
 const g=x.createLinearGradient(0,1240,0,H);g.addColorStop(0,'rgba(6,4,14,0)');g.addColorStop(.35,'rgba(6,4,14,.34)');g.addColorStop(1,'rgba(6,4,14,.6)');x.fillStyle=g;x.fillRect(0,1240,W,H-1240);vign(.42);
 const fl0=1-P(t,t0,.16);if(fl0>0&&!o.nf)add(()=>{x.fillStyle=`rgba(255,170,90,${fl0*.28})`;x.fillRect(0,0,W,H)})}
// the dark plum world
function world(t,c='58,22,74'){x.fillStyle='#080512';x.fillRect(0,0,W,H);let g=x.createRadialGradient(540,860,40,540,860,1120);g.addColorStop(0,`rgb(${c})`);g.addColorStop(.5,'rgb(25,12,44)');g.addColorStop(1,'rgb(8,5,20)');x.fillStyle=g;x.fillRect(0,0,W,H);
 add(()=>{for(let i=0;i<46;i++){const sp=12+rnd(i)*26,px=(rnd(i+90)*W+Math.sin(t*.5+i)*26+W)%W,py=((rnd(i+200)*H-t*sp)%H+H)%H,a=.16+.34*Math.abs(Math.sin(t*1.1+i*2.1)),r=1.5+rnd(i+9)*3;glow(px,py,r*5,a*.5,i%3?BL:GO);x.beginPath();x.arc(px,py,r,0,7);fl(`rgba(${i%3?'190,214,255':'255,226,170'},${a})`)}})}
function lamp(cx,cy,r,a,c){add(()=>glow(cx,cy,r,a,c))}
// glowing line: wide soft + mid + white core
function wire(p,c,a=1,wd=5){if(a<=0||p.length<2)return;add(()=>{for(const [k,q,cc] of [[wd*5,.13,c],[wd*2.2,.32,c],[wd,.85,c],[wd*.38,.95,WHT]]){x.beginPath();p.forEach((z,i)=>x[i?'lineTo':'moveTo'](z[0],z[1]));st(`rgba(${cc},${q*a})`,k)}})}
// curved, living nerve from a to b. k = how far it has grown
function nerve(a,b,seed,t,c,k=1,o={}){if(k<=0)return;const n=26,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,am=(o.am===undefined?.16:o.am)*L,p=[];
 for(let i=0;i<=n*k;i++){const u=i/n,e=Math.sin(u*Math.PI),q=am*e*(o.bend||0)+e*(Math.sin(u*9+seed*3+t*1.3)*.24+Math.sin(u*21+seed*7-t*2.1)*.1)*am;p.push([a[0]+dx*u+nx*q,a[1]+dy*u+ny*q])}
 wire(p,c,o.a===undefined?1:o.a,o.w||4.5);
 if(o.br!==0)for(let j=0;j<4;j++){const i=Math.floor((.22+.17*j)*n);if(i<p.length-3){const s=rnd(seed+j*5)>.5?1:-1,l=(26+rnd(seed+j)*54)*(o.bs||1),q=p[i],r=Math.atan2(dy,dx)+s*(.6+rnd(j+seed*2)*.5);wire([q,[q[0]+Math.cos(r)*l*.5+4*Math.sin(t*2+j),q[1]+Math.sin(r)*l*.5],[q[0]+Math.cos(r+s*.35)*l,q[1]+Math.sin(r+s*.35)*l]],c,.5*(o.a===undefined?1:o.a),2.4)}}
 for(let j=0;j<(o.pulse===undefined?2:o.pulse);j++){const u=((t*.9+j/2+seed*.37)%1);const q=p[Math.floor(u*n)];if(q)add(()=>{glow(q[0],q[1],30,.8*(o.a===undefined?1:o.a),c);x.beginPath();x.arc(q[0],q[1],5,0,7);fl('#fff')})}}
function orb(a,b,r,c,k=1){if(k<=0)return;add(()=>glow(a,b,r*4*k,.6,c));x.beginPath();x.arc(a,b,r*k,0,7);const g=x.createRadialGradient(a-r*.35,b-r*.4,r*.1,a,b,r);g.addColorStop(0,'#fff');g.addColorStop(.35,`rgb(${c})`);g.addColorStop(1,`rgba(${c},.55)`);fl(g)}
function tag(s,a,b,c,k=1,sz=46){if(k<=0)return;tr(a,b,.8+.2*pop(k),0,()=>{x.globalAlpha*=cl(k*1.6);x.font=`800 ${sz}px ${F}`;x.letterSpacing='5px';const ww=x.measureText(s).width;x.letterSpacing='0px';add(()=>{x.save();x.scale(1,.34);glow(0,0,ww*.8,.42,c);x.restore()});x.lineWidth=12;x.strokeStyle='rgba(10,6,24,.85)';x.lineJoin='round';x.letterSpacing='5px';x.textAlign='center';x.textBaseline='middle';x.strokeText(s,2.5,0);x.letterSpacing='0px';T(s,0,0,sz,`rgb(${c})`,5)})}
// small floating picture of a real clip with a glowing edge
const FY={bus:.4,hall:.27,cheer:.5,run:.45,field:.62,truck:.46,dance:.4,school:.31};
function pic(n,ct,a,b,ww,hh,c,o={}){const L0=(CL['f_'+n]-1)/30,u=Math.abs(ct)%(2*L0),i=frame('f_'+n,u>L0?2*L0-u:u);if(!i)return;const k=o.k===undefined?1:o.k;if(k<=0)return;tr(a,b,k,o.r||0,()=>{const q=o.rad===undefined?26:o.rad;add(()=>{for(let j=5;j>0;j--){rr(-ww/2-j*7,-hh/2-j*7,ww+j*14,hh+j*14,q+j*7);fl(`rgba(${c},${.05*(o.g||1)})`)}});x.save();rr(-ww/2,-hh/2,ww,hh,q);x.clip();cover(x,i,-ww/2,-hh/2,ww,hh,o.z||1.04,.5,o.fy===undefined?FY[n]:o.fy);if(o.dim){x.fillStyle=`rgba(12,8,30,${o.dim})`;x.fillRect(-ww/2,-hh/2,ww,hh)}const g=x.createLinearGradient(0,-hh/2,0,hh/2);g.addColorStop(0,'rgba(255,255,255,.2)');g.addColorStop(.3,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-ww/2,-hh/2,ww,hh);x.restore();rr(-ww/2,-hh/2,ww,hh,q);st(`rgba(${c},.95)`,5);rr(-ww/2+2,-hh/2+2,ww-4,hh-4,Math.max(0,q-2));st('rgba(255,255,255,.5)',1.6)})}
// BRAIN: picture point (590,420) lands on (cx,cy)
const bp=(B,p)=>[(p[0]-590)*B.s+B.x,(p[1]-420)*B.s+B.y];
const SI=[960,430],SO=[640,592],FE=[400,640],HI=[640,560];
function brain(B,o={}){const d=(k,a)=>{if(a>0){x.save();x.globalAlpha*=cl(a);x.drawImage(IM[k],B.x-590*B.s,B.y-420*B.s,1200*B.s,1000*B.s);x.restore()}};
 if(o.halo!==0)lamp(B.x,B.y,760*B.s,(o.halo||.42)*(o.a===undefined?1:o.a),o.hc||BL);const a=o.a===undefined?1:o.a;d('brain',a*(o.body===undefined?1:o.body));if(o.gold)d('gold',o.gold*a);
 for(const [k,n] of [['sight',SI],['sound',SO],['feel',FE]])if(o[k]){d(k,o[k]*a);const q=bp(B,n);lamp(q[0],q[1],230*B.s,.4*o[k]*a,k==='sight'?GO:k==='sound'?CY:MA)}}
// the network: light spreads from one point
function net(B,o){const N=IM.net,or=o.from||HI,r=(o.r===undefined?1:o.r)*1100;const on=i=>cl((r-Math.hypot(N.P[i][0]-or[0],N.P[i][1]-or[1]))/90)*(o.sel?o.sel(i):1);
 add(()=>{x.globalAlpha*=o.a===undefined?1:o.a;for(const [i,j] of N.E){const k=Math.min(on(i),on(j));if(k<=.01)continue;const a=bp(B,N.P[i]),b=bp(B,N.P[j]),c=o.col?o.col(i,j):o.c;x.beginPath();x.moveTo(...a);x.lineTo(...b);st(`rgba(${c},${.2*k})`,11*B.s);x.beginPath();x.moveTo(...a);x.lineTo(...b);st(`rgba(${c},${.85*k})`,3.4*B.s);const u=(TT*.8+i*.37)%1.6;if(u<1){x.beginPath();x.arc(lerp(a[0],b[0],u),lerp(a[1],b[1],u),5*B.s,0,7);fl(`rgba(255,255,255,${.9*k})`)}}
  N.P.forEach((p,i)=>{const k=on(i);if(k<=.01)return;const a=bp(B,p),c=o.col?o.col(i,i):o.c,tw=.75+.25*Math.sin(TT*4+i*2);glow(a[0],a[1],30*B.s,.7*k*tw,c);x.beginPath();x.arc(a[0],a[1],6.5*B.s*k,0,7);fl('#fff')})})}
// hippocampus: a curved, ribbed shape deep in the middle
function hippo(B,k,t){if(k<=0)return;const p=[];for(let i=0;i<=40;i++){const u=i/40,a=Math.PI*(1.02-u*1.32);p.push([660+Math.cos(a)*128+u*26,618-Math.sin(a)*92-u*8,lerp(35,10,Math.pow(u,.8))*(u<.1?.65+u*3.5:1)])}
 const c=bp(B,HI);lamp(c[0],c[1],380*B.s,.75*k,GO);x.save();x.globalAlpha*=k;for(const [m,cc] of [[1.22,'#5a2204'],[1,'#e88a12'],[.72,'#ffbd3d'],[.38,'#ffe9a8']])for(const q of p){const z=bp(B,[q[0]-(1-m)*9,q[1]-(1-m)*13]);x.beginPath();x.arc(z[0],z[1],q[2]*m*B.s,0,7);fl(cc)}
 for(let i=5;i<38;i+=3){const q=p[i],e=p[i+1],r=Math.atan2(e[1]-q[1],e[0]-q[0])+Math.PI/2,z=bp(B,q),l=q[2]*.8*B.s;x.beginPath();x.moveTo(z[0]-Math.cos(r)*l,z[1]-Math.sin(r)*l);x.lineTo(z[0]+Math.cos(r)*l,z[1]+Math.sin(r)*l);st('rgba(130,56,4,.5)',3.4*B.s)}x.restore()}
// blue person seen from behind, feet at (a,b)
function man(a,b,h,o={}){tr(a,b,h/100,0,()=>{const br=Math.sin(TT*2)*.25,wk=o.walk?TT*6:null;add(()=>{x.save();x.translate(0,-52);x.scale(.5,1);glow(0,0,78,.42*(o.g||1),o.hc||CY);x.restore()});
 const g=x.createLinearGradient(0,-100,0,0);g.addColorStop(0,'#4f8dff');g.addColorStop(.45,'#2350c8');g.addColorStop(1,'#101c5c');
 const parts=()=>{for(const s of[-1,1]){const q=wk===null?0:Math.sin(wk+(s>0?Math.PI:0));x.beginPath();x.moveTo(s*4.6,-50);x.lineTo(s*4.9+q*.6,-25);x.lineTo(s*5+q*.8,-2-Math.max(0,q)*3);x.lineWidth=8;x.stroke();
   x.beginPath();x.moveTo(s*11.2,-77+br);x.quadraticCurveTo(s*15.2,-64,s*14.2+q*-1.4,-45);x.lineWidth=5.2;x.stroke()}
  x.beginPath();x.moveTo(-12.6,-78+br);x.quadraticCurveTo(-11,-83+br,-3.5,-84+br);x.lineTo(3.5,-84+br);x.quadraticCurveTo(11,-83+br,12.6,-78+br);x.lineTo(9,-48);x.quadraticCurveTo(0,-45,-9,-48);x.closePath();x.fill();x.lineWidth=2;x.stroke();
  rr(-2.8,-89+br,5.6,8,2);x.fill();x.beginPath();x.ellipse(0,-94+br,6.6,7.8,0,0,7);x.fill()};
 x.lineCap='round';x.lineJoin='round';x.save();x.translate(0,0);x.fillStyle=x.strokeStyle='rgba(120,230,255,.95)';x.save();x.translate(-.75,-.55);parts();x.restore();x.save();x.translate(.75,-.55);x.fillStyle=x.strokeStyle=`rgba(${o.rim||'190,150,255'},.95)`;parts();x.restore();x.fillStyle=x.strokeStyle=g;parts();x.restore()})}
// big head from the side, looking left
function head(a,b,s,al=1){at(al,()=>tr(a,b,s,0,()=>{const p=()=>{x.beginPath();x.moveTo(120,560);x.bezierCurveTo(110,470,150,430,210,360);x.bezierCurveTo(300,250,330,60,290,-90);x.bezierCurveTo(250,-260,90,-360,-80,-340);x.bezierCurveTo(-250,-320,-340,-190,-335,-50);x.bezierCurveTo(-333,-5,-345,25,-372,72);x.bezierCurveTo(-392,108,-388,120,-352,128);x.bezierCurveTo(-338,134,-352,152,-350,166);x.bezierCurveTo(-348,178,-334,184,-344,198);x.bezierCurveTo(-352,216,-338,226,-336,248);x.bezierCurveTo(-332,300,-300,322,-240,318);x.bezierCurveTo(-190,314,-160,330,-150,380);x.bezierCurveTo(-144,430,-150,500,-190,560);x.closePath()};
 add(()=>glow(-20,-60,560,.34,BL));p();const g=x.createLinearGradient(-300,-300,250,560);g.addColorStop(0,'#243f9e');g.addColorStop(.5,'#18206a');g.addColorStop(1,'rgba(14,10,44,.0)');fl(g);const r=x.createLinearGradient(0,-340,0,540);r.addColorStop(0,'rgba(140,226,255,1)');r.addColorStop(.7,'rgba(110,150,255,.8)');r.addColorStop(1,'rgba(110,150,255,0)');x.save();st(r,7);x.globalAlpha*=.25;st(r,24);x.restore()}))}
const bez=(a,b,k,l)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2-l];return[(1-k)**2*a[0]+2*k*(1-k)*m[0]+k*k*b[0],(1-k)**2*a[1]+2*k*(1-k)*m[1]+k*k*b[1]]};
// a picture that breaks into pieces which fly to the brain
const TRI=[];for(let r=0;r<3;r++)for(let c=0;c<4;c++){const g=(i,j)=>[(i+(i%4?(rnd(i*7+j*3)-.5)*.5:0))/4,(j+(j%3?(rnd(i*5+j*11)-.5)*.5:0))/3];const a=g(c,r),b=g(c+1,r),d=g(c,r+1),e=g(c+1,r+1);TRI.push([a,b,d],[b,e,d])}
function shatter(n,ct,a,b,ww,hh,k,to,c){const i=frame('f_'+n,ct);if(!i)return;TRI.forEach((q,j)=>{const m=[(q[0][0]+q[1][0]+q[2][0])/3,(q[0][1]+q[1][1]+q[2][1])/3],d=rnd(j+3)*.3,u=ease(cl((k-d)/.7)),o1=Math.min(1,k*7),from=[a+(m[0]-.5)*ww*(1+.16*o1),b+(m[1]-.5)*hh*(1+.16*o1)],p=bez(from,to[j%to.length],u,-120+rnd(j)*160),s=1-.82*u;if(u>=1)return;const cc=c[j%c.length];if(u>.04)lamp(p[0],p[1],70,.5,cc);tr(p[0],p[1],s,u*(rnd(j+8)-.5)*5,()=>{x.beginPath();q.forEach((z,g)=>x[g?'lineTo':'moveTo']((z[0]-m[0])*ww,(z[1]-m[1])*hh));x.closePath();x.save();x.clip();cover(x,i,-m[0]*ww,-m[1]*hh,ww,hh,1.04,.5,FY[n]);x.restore();st(`rgba(${cc},.9)`,4)})})}


function build(){const q=(l,a,n)=>w(l,a,n)-.07;const B0={x:540,y:850,s:.86};
 SC=[
 // ---- real clips ----
 {s:0,f:t=>film('school',0,t,{nf:1})},
 {s:q(0,'you',1),f:t=>film('dance',q(0,'you',1),t)},
 {s:S(1)-.1,f:t=>film('bus',S(1)-.1,t,{off:.1,sp:1.5})},
 {s:q(1,'the',1),f:t=>film('hall',q(1,'the',1),t,{sp:1.2})},
 {s:q(1,'the',2),f:t=>film('cheer',q(1,'the',2),t)},
 {s:q(1,'friday'),f:t=>film('run',q(1,'friday'),t,{sp:1.2})},
 {s:q(1,'under'),f:t=>film('field',q(1,'under'),t)},
 // you know exactly how it feels -> the picture pulls away from you
 {s:S(2)-.1,f:t=>{const a=S(2)-.1,b=q(2,'and')-.1,k=P(t,b,.95);if(k<=0){film('truck',a,t);return}
  world(t);at(1-k*2.5,()=>film('truck',a,t));pic('truck',t-a,540,lerp(960,590,k),lerp(1080,580,k),lerp(1920,740,k),BL,{rad:40*k,dim:.42*P(t,q(2,'never'),.5),g:k,z:1+.03*k,fy:.45});
  at(P(t,q(2,'and')+.2,.5),()=>{x.save();x.translate(540,1330);x.scale(1,.2);lamp(0,0,300,.5,BL);x.restore();man(540,1330,400)})}},
 // the word
 {s:S(3)-.1,f:t=>{world(t);const a=S(3)-.1,k=P(t,q(3,'anemoia'),.5),z=1+.02*(t-a);tr(540,860,z,0,()=>{x.translate(-540,-860);
   [['bus',205,610,-.06],['hall',540,560,.015],['cheer',875,610,.06]].forEach(([n,px,py,r],i)=>{const u=pop((t-q(3,'nostalgia')-i*.22)/.45);pic(n,.3+(t-a)*.35,px,py+Math.sin(t*1.3+i)*10,290,370,[GO,BL,CY][i],{r,k:u,rad:22,dim:.12});if(u>0)nerve([540,1000],[px,py+195],i+2,t,[GO,BL,CY][i],P(t,q(3,'nostalgia')+.1+i*.22,.5),{a:.55,w:3,br:0,pulse:1})});
   x.save();x.translate(540,1340);x.scale(1,.2);lamp(0,0,280,.45,BL);x.restore();man(540,1340,380)});
  const u=P(t,q(3,'nostalgia')-.1,.5);if(k>0)tr(540,lerp(690,275,u),lerp(1,.74,u)*(.8+.2*pop(k)),0,()=>{x.globalAlpha=k;add(()=>{x.save();x.scale(1,.3);glow(0,0,620,.5,GO);x.restore()});T('ANEMOIA',0,0,158,'#FFE2A0',10,900);x.globalAlpha=1})}},
 // into the head
 {s:S(4)-.1,f:t=>{world(t,'40,24,92');const a=S(4)-.1,z=lerp(.86,1.06,P(t,a,2.6));tr(560,840,z,0,()=>{x.translate(-560,-840);head(560,900,1.12);const B={x:548,y:770,s:.5};at(P(t,q(4,'brain')-.45,.5),()=>{brain(B,{halo:.6});net(B,{c:CY,r:P(t,q(4,'brain')-.1,1.1),a:.9})})});
  const k=P(t,q(4,'never'),.35);if(k>0)tr(862,430,pop(k),.12+.05*Math.sin(t*4),()=>{add(()=>glow(0,0,190,.6,MA));T('?',0,0,210,'#FFC2DD',0,900)})}},
 // a memory is not one video
 {s:S(5)-.1,f:t=>{world(t,'44,20,84');const a=S(5)-.1,so=q(5,'stored'),up=P(t,a,.7),B={x:540,y:900+10*Math.sin(t*1.4),s:lerp(.7,.86,P(t,so,1.2))},vy=lerp(470,430,up);
  const si=P(t,q(5,'sights'),.4),su=P(t,q(5,'sounds'),.4),fe=P(t,q(5,'feelings'),.4),las=fe>0?3:su>0?2:1,foc=n=>las===n?1:.8;
  if(t<so+.2)B.y+=lerp(60,0,P(t,so-.1,.3))+40*(1-P(t,so,.3));brain(B,{sight:si*foc(1),sound:su*foc(2),feel:fe,body:1-.25*si});
  const v=pop((t-q(5,'memory'))/.45),kk=(t-so)/1.35;
  if(t<so)tr(540,vy,1,Math.sin(t*2)*.015,()=>{pic('run',Math.max(0,t-q(5,'memory')),0,0,620,430,WHT,{k:v});if(v>0){const bw=540*v;rr(-bw/2,172,bw,8,4);fl('rgba(255,255,255,.35)');rr(-bw/2,172,bw*cl((t-q(5,'memory'))/3.4),8,4);fl('#ff3b5c');at(1-P(t,q(5,'one'),.4),()=>{x.beginPath();x.arc(0,0,52,0,7);fl('rgba(10,6,24,.55)');x.beginPath();x.moveTo(-15,-24);x.lineTo(28,0);x.lineTo(-15,24);x.closePath();fl('#fff')})}
   const n=P(t,q(5,"isn't")+.05,.2);if(n>0&&t<so)for(const s of[-1,1])wire([[-s*250,-160],[lerp(-s*250,s*250,n),lerp(-160,160,n)]],MA,.9*(1-P(t,q(5,'saved')+.3,.4)),9)});
  else if(kk<1.1)shatter('run',Math.min(3.6,so-q(5,'memory')),540,vy,620,430,kk,[bp(B,SI),bp(B,SO),bp(B,FE),bp(B,[560,300])],[GO,CY,MA]);
  const a1=bp(B,SI),a2=bp(B,SO),a3=bp(B,FE);
  if(si>0){nerve([a1[0]-10,a1[1]-30],[812,560],1,t,GO,si,{w:4,bend:.3});pic('bus',t,800,452,300,236,GO,{k:pop(si)});tag('SIGHTS',800,290,GO,si)}
  if(su>0){nerve([a2[0]+30,a2[1]+20],[770,1240],2,t,CY,su,{w:4,bend:.4});add(()=>{for(let i=0;i<15;i++){const h=(22+62*Math.abs(Math.sin(t*7+i*1.3)*Math.sin(t*3.1+i*.7)))*pop(su);rr(655+i*18,1268-h/2,9,h,5);fl(`rgba(${CY},.95)`)}glow(780,1268,170,.4,CY)});tag('SOUNDS',780,1352,CY,su)}
  if(fe>0){const be=1+.09*Math.pow(Math.abs(Math.sin(t*4.4)),6);nerve([a3[0],a3[1]+20],[262,1200],3,t,MA,fe,{w:4,bend:-.4});tr(258,1242,1.5*pop(fe)*be,0,()=>{add(()=>glow(0,0,90,.6,MA));x.beginPath();x.moveTo(0,28);x.bezierCurveTo(-46,-4,-32,-40,0,-18);x.bezierCurveTo(32,-40,46,-4,0,28);const g=x.createLinearGradient(-20,-30,20,30);g.addColorStop(0,'#ffc0da');g.addColorStop(.4,'#ff549f');g.addColorStop(1,'#a50d55');fl(g)});tag('FEELINGS',262,1352,MA,fe)}}},
 // the hippocampus ties them together
 {s:S(6)-.1,f:t=>{world(t,'62,26,70');const a=S(6)-.1,k=P(t,q(6,'deep')-.1,.9),h=P(t,q(6,'hippocampus')-.25,.5),ti=q(6,'ties'),to=q(6,'together'),B={x:lerp(540,520,k),y:lerp(900,900,k),s:lerp(.86,1.12,k)};
  brain(B,{body:lerp(1,.3,k),halo:.5,hc:h>.5?GO:BL,sight:.75*(1-.25*k),sound:.75*(1-.3*k),feel:.8*(1-.2*k)});net(B,{c:BL,a:.3*k,r:1});hippo(B,.25*k+.75*h,t);const c=bp(B,HI),m=P(t,to,.6),mo=q(6,'one');
  if(h>0&&t<mo+.4)tag('HIPPOCAMPUS',c[0]-10,c[1]+232,GO,P(t,ti-.05,.3)*(1-P(t,to-.1,.3)),54);
  [[SI,GO],[[455,555],CY],[FE,MA]].forEach(([p,cc],i)=>{const d=bp(B,p),g=P(t,ti+i*.13,.4);nerve([c[0],c[1]-20],d,i+4,t,cc,g,{w:6,bend:[-.7,.5,.5][i],am:.3,pulse:3});orb(d[0],d[1],20,cc,g)});
  if(m>0){nerve([c[0],c[1]-70],[540,620],9,t,GO,m,{w:7,pulse:3});const u=pop((t-to-.25)/.5);pic('run',.6+(t-to)*.8,540,440,680*1,430,GO,{k:u,g:1.6});if(t>mo)lamp(540,440,560,.35*(1-P(t,mo,.8)),GO)}}},
 // remembering and imagining share much of the same network
 {s:S(7)-.1,f:t=>{world(t,'30,26,90');const a=S(7)-.1,wh=q(7,'when'),im=q(7,'imagine'),us=q(7,'uses'),sa=q(7,'same'),k=P(t,wh-.1,.6),j=P(t,us,.8),g=P(t,sa,.5);
  const u=i=>rnd(i*3.7)<.78,s=lerp(.86,.62,k),A={x:540,y:lerp(lerp(850,540,k),850,j),s:lerp(s,.9,j)},C={x:540,y:lerp(1120,850,j),s:lerp(.62,.9,j)};
  if(t<wh-.1){brain(A,{hc:MA,halo:.5});net(A,{c:MA,a:.55+.45*Math.sin(t*9),r:P(t,q(7,'strange')-.1,.8)});return}
  brain(A,{body:lerp(1,.85,j),halo:.4});if(j<1)at(1-j*.999,()=>brain(C,{a:P(t,im-.2,.4),hc:MA,halo:.4}));
  net(A,{r:1,a:1-.0*j,sel:i=>u(i)?1:lerp(1,.35,g),col:(i,l)=>g>.05&&u(i)&&u(l)?GO:CY});at(P(t,im-.1,.3)*(1-g*.85),()=>net(C,{r:P(t,im,.7),sel:i=>u(i)||rnd(i*9)<.5?1:0,c:MA}));
  if(g>0)lamp(540,850,800,.4*(1-P(t,sa+.2,1.2))+.12,GO);
  at((1-P(t,us-.05,.3)),()=>{tag('REMEMBERING',540,300,CY,k,50);tag('IMAGINING',540,888,MA,P(t,im,.3),50)});tag('SAME NETWORK',540,360,GO,g,62)}},
 // every movie left pieces behind
 {s:S(8)-.1,f:t=>{world(t,'52,22,60');const a=S(8)-.1,le=q(8,'left'),B={x:540,y:1030,s:.74},by=[['bus',q(8,'bus')-.12,[250,430],GO,[380,330],.5],['hall',q(8,'hallway')-.12,[540,390],CY,[600,250],.5],['field',q(8,'crowd')-.12,[830,430],MA,[860,350],.6]];
  const n=by.filter(z=>t>z[1]).length,fa=1-P(t,q(8,'bus')-.35,.3);brain(B,{halo:.45,hc:MA});net(B,{c:BL,a:.35,r:1});
  at(fa,()=>{const nm=['dance','cheer','truck','run'],i=Math.floor((t-a)/.48)%4;x.save();x.beginPath();x.moveTo(230,610);x.lineTo(850,610);x.lineTo(700,960);x.lineTo(380,960);x.closePath();const g=x.createLinearGradient(0,610,0,960);g.addColorStop(0,`rgba(200,225,255,${.34+.08*Math.sin(t*23)})`);g.addColorStop(1,'rgba(200,225,255,0)');x.globalCompositeOperation='lighter';fl(g);x.restore();
   pic(nm[i],((t-a)%.48)+.4,540,430,740,410,WHT,{k:pop((t-a)/.35),g:1.8,rad:18});
   if(t>le)for(let i=0;i<16;i++){const u=((t-le)*1.1+rnd(i))%1,p=bp(B,IM.net.P[(i*7)%IM.net.P.length]),z=bez([260+rnd(i+4)*560,630],p,u,0);orb(z[0],z[1],7*(1-u*.4),[GO,CY,MA][i%3],Math.min(1,(1-u)*4))}});
  by.forEach(([nn,s0,p,c,tg,fx],i)=>{if(t<s0)return;const e=bp(B,tg),k=pop((t-s0)/.35);nerve([p[0],p[1]+110],e,i+11,t,c,P(t,s0+.15,.4),{w:5,pulse:3,bend:[-.3,0,.3][i]});orb(e[0],e[1],18,c,P(t,s0+.4,.2));pic(nn,t-s0,p[0],p[1],290,240,c,{k,r:[-.05,0,.05][i],g:1.5})})}},
 // the brain connects them and it feels like a memory
 {s:S(9)-.1,f:t=>{world(t,'74,34,52');const a=S(9)-.1,co=q(9,'connects'),fe=q(9,'feel'),me=q(9,'memory'),k=P(t,co,.7),f=P(t,fe-.15,.6),B={x:540,y:lerp(1030,1010,k),s:.74+.05*k+.012*Math.sin(t*9)*k},c=bp(B,HI);
  const P0=[[250,430],[540,390],[830,430]],nn=['bus','hall','field'],C=[GO,CY,MA],tg=[[380,330],[600,250],[860,350]].map(z=>bp(B,z));
  brain(B,{gold:k,halo:.45+.3*k,hc:k>.4?GO:MA});net(B,{c:k>.3?'255,226,150':BL,a:.35+.65*k,r:1,from:HI});
  if(f<1)at(1-f,()=>{tg.forEach((e,i)=>{nerve([P0[i][0],P0[i][1]+110],e,i+11,t,C[i],1,{w:5,pulse:3,bend:[-.3,0,.3][i]});nerve(e,tg[(i+1)%3],i+20,t,GO,P(t,co+i*.1,.35),{w:6,pulse:3,am:.3,bend:.5});orb(e[0],e[1],18,C[i])})});
  P0.forEach((p,i)=>{const u=f;if(u<1)at(1-u*u,()=>pic(nn[i],1+t-a,lerp(p[0],540,u),lerp(p[1],470,u),290,240,C[i],{r:[-.05,0,.05][i]*(1-u),g:1.5}))});
  if(f>0){nerve([c[0],c[1]-190],[540,700],31,t,GO,f,{w:8,pulse:3});lamp(540,470,720,.4+.35*(1-P(t,me,.8))*P(t,me-.1,.1),GO);pic('run',1.2+(t-fe)*.8,540,470,800,500,GO,{k:.6+.4*pop(f),g:2.2})}}},
 // never yours, but the feeling is real
 {s:S(10)-.1,f:t=>{const a=S(10)-.1,nv=q(10,'never'),bu=q(10,'but'),re=q(10,'real'),k=P(t,nv,.9),r=P(t,bu,.7);world(t,r>.3?'86,42,44':'44,22,78');
  const fy=600;if(k<1)at(1-k,()=>pic('school',1+(t-a)*.5,540,fy,800,520,BL,{fx:.75,fy:.3,dim:.2}));at(P(t,nv,.6)*(1-r*.85),()=>{rr(140,fy-260,800,520,26);x.save();x.setLineDash([22,20]);x.lineDashOffset=-t*30;st('rgba(150,176,255,.75)',5);x.restore()});
  if(k>0&&k<1)for(let i=0;i<60;i++){const u=k;lamp(140+rnd(i)*800+Math.sin(i+t*3)*40*u,fy-260+rnd(i+70)*520-u*180*rnd(i+5),18,.7*Math.sin(u*Math.PI),BL)}
  const by=1350,h=lerp(430,760,r);x.save();x.translate(540,by);x.scale(1,.2);lamp(0,0,360,.5,r>.3?GO:BL);x.restore();man(540,by,h,{hc:r>.3?GO:CY,rim:r>.3?'255,214,140':undefined,g:1+r*.4});
  if(r>0){const cy=by-h*.7,hy=by-h*.94,be=1+.22*Math.pow(Math.abs(Math.sin(t*4.4)),5);lamp(540,cy,300*r*be,.55,GO);const g=P(t,bu+.3,.7);for(let i=0;i<11;i++){const an=-Math.PI/2+(i-5)*.52,l=(i===5?.24:.5+.12*rnd(i))*h;nerve([540,cy],[540+Math.cos(an)*l*.95,cy+Math.sin(an)*l*.8],i+40,t,i%3?GO:MA,g,{w:3.6,a:.85,am:.22,pulse:1})}orb(540,cy,27*be,GO,r);lamp(540,hy,150,.22*g,GO);if(t>re)lamp(540,cy,900,.22*(1-P(t,re,.7)),GO)}}},
 // through the light, back to the bus
 {s:S(11)-.1,f:t=>{const a=S(11)-.1,e=TL.dur,k=ease(cl((t-a)/(e-a-.12))),z=Math.pow(k,2.2);world(t,'86,46,40');const ww=lerp(470,1080,z),hh=lerp(760,1920,z),y=lerp(800,960,z);lamp(540,y,lerp(620,1500,z),.75,GO);
  const i=frame('f_school',0);if(i){if(z>=.985)film('school',0,0,{nf:1});else{x.save();rr(540-ww/2,y-hh/2,ww,hh,30*(1-z));x.clip();const s=Math.max(ww/W,hh/H);tr(540,y,s,0,()=>{x.translate(-540,-960);film('school',0,0,{nf:1})});x.fillStyle=`rgba(255,226,160,${.5*(1-P(t,a,.9))})`;x.fillRect(0,0,W,H);x.restore();if(z<.9){rr(540-ww/2,y-hh/2,ww,hh,30);st('rgba(255,232,180,.95)',7)}}}
  at(1-P(t,e-.75,.4),()=>man(lerp(540,660,k),1360,lerp(420,520,k),{walk:1,hc:GO,rim:'255,214,140'}))}}]}
function captions(t){for(const l of TL.lines){if(t<l.s-.05||t>l.e+.22)continue;
 if(!l.ch){l.ch=[];let c=[];l.words.forEach((q,i)=>{c.push(q);const n=l.words[i+1],len=c.map(z=>z.w).join(' ').length;if(/[.,!?:]$/.test(q.w)||c.length>=3||!n||len+n.w.length>13||norm(n.w)==='anemoia'){l.ch.push(c);c=[]}})}
 let c=l.ch[0];for(const q of l.ch)if(t>=q[0].s-.06)c=q;if(c.length===1&&norm(c[0].w)==='anemoia')continue;const sz=88,sp=24,W0=c.map(q=>q.w.toUpperCase().replace(/[.,:]$/,''));x.font=`900 ${sz}px ${F}`;const ws=W0.map(q=>x.measureText(q).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(c.length-1),k=.86+.14*pop((t-c[0].s+.06)/.16);
 tr(540,1500,k*Math.min(1,960/tot),0,()=>{let px=-tot/2;W0.forEach((q,i)=>{x.font=`900 ${sz}px ${F}`;x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=20;x.strokeStyle='rgba(8,5,20,.92)';x.strokeText(q,px,0);x.fillStyle=t>=c[i].s-.04?'#fff':'rgba(255,255,255,.45)';x.fillText(q,px,0);px+=ws[i]+sp})})}}
function draw(t){TT=t;x=MAIN;depth=0;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#080512';x.fillRect(0,0,W,H);
 let i=0;while(i+1<SC.length&&t>=SC[i+1].s)i++;x.save();SC[i].f(t);x.restore();
 if(i>=8&&i<SC.length-1){const f=1-P(t,SC[i].s,.2);if(f>0){x.fillStyle=`rgba(8,5,20,${f*.45})`;x.fillRect(0,0,W,H)}}
 if(i>=8)vign(.55);grain(i<8?.17:.1);captions(t)}
window.init=async tl=>{TL=tl;CL=await(await fetch('clips.json')).json();IM.net=await(await fetch('net.json')).json();for(const n of['brain','gold','sight','sound','feel',...[0,1,2,3].flatMap(i=>['leaf'+i,'leafb'+i])])IM[n]=await img(n+'.png');
 for(let k=0;k<4;k++){const c=mk(360,640),d=c.createImageData(360,640);for(let i=0;i<d.data.length;i+=4){const v=128+(Math.random()-.5)*150;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}c.putImageData(d,0,0);NOI.push(c)}
 await document.fonts.ready;build();return SC.map(s=>s.s)};
