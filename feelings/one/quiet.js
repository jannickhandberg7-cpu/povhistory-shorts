// Shared drawing helpers for the "one feeling per video" shorts. Black and quiet, everything drawn in code.
const mk=(a,b)=>Object.assign(document.createElement('canvas'),{width:a,height:b}).getContext('2d');
const MA=mk(W,H),TI=mk(W,H),OU=mk(W,H);
// muted colours: light edge, main tone, far side
const FIG=['#a9b6d6','#6c7ca6','#46557c'],DIM=['#4a5068','#2d3142','#1e2130'],BOR=['#c46a72','#8e3341','#5e1f2c'],STE=['#c9ced6','#868e9a','#565d68'],WAR=['#f3d9a4','#d3ab66','#94713a'],DRK=['#3a3f52','#20232f','#161821'];
const N3=(i,j=0)=>rnd(i*3.1+j*17.7);
const pg=p=>{x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]));x.closePath();x.fill()};
const ci=(a,b,r)=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()},rf=(a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
const ca=(p,w)=>{x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]));x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.stroke()};
const co=c=>{x.fillStyle=c;x.strokeStyle=c};
function cel(fn,c,o={}){const k=x,m=k.getTransform(),s=Math.hypot(m.a,m.b),dx=(o.dx===undefined?6:o.dx)*s,dy=(o.dy===undefined?5:o.dy)*s,D=o.k||3;
 MA.setTransform(1,0,0,1,0,0);MA.clearRect(0,0,W,H);MA.setTransform(m);x=MA;co('#fff');fn();x=k;
 const tint=(a,b,col,cut)=>{TI.globalCompositeOperation='source-over';TI.clearRect(0,0,W,H);TI.drawImage(MA.canvas,cut?0:a,cut?0:b);if(cut){TI.globalCompositeOperation='destination-out';TI.drawImage(MA.canvas,a,b)}TI.globalCompositeOperation='source-in';TI.fillStyle=col;TI.fillRect(0,0,W,H)};
 OU.globalCompositeOperation='source-over';OU.clearRect(0,0,W,H);tint(0,0,c[0]);OU.drawImage(TI.canvas,0,0);OU.globalCompositeOperation='source-atop';tint(dx,dy,c[1]);OU.drawImage(TI.canvas,0,0);tint(-dx*D,-dy*D*.4,c[2],1);OU.drawImage(TI.canvas,0,0);
 k.save();k.setTransform(1,0,0,1,0,0);k.drawImage(OU.canvas,0,0);k.restore()}
// black with a very dark tone behind the object
function bg(c,a=1){x.fillStyle='#030204';x.fillRect(-100,-100,W+200,H+200);const g=x.createRadialGradient(540,860,40,540,860,760);g.addColorStop(0,`rgba(${c},${.95*a})`);g.addColorStop(.5,`rgba(${c},${.42*a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(-100,-100,W+200,H+200)}
const GREY='30,29,36',BORD='58,14,26',NAVY='16,26,58';
const GY=1130,line=(a=1)=>{x.fillStyle=`rgba(200,204,214,${.55*a})`;x.fillRect(-100,GY,W+200,3)};
const POSE={stand:{h:[0,-88],s:[0,-69],p:[0,-43],a:[[-13,-55],[-14,-40]],b:[[13,-55],[14,-40]],l:[[-5.5,-22],[-6,-2]],r:[[5.5,-22],[6,-2]]},
 up:{h:[0,-90],s:[0,-69.5],p:[0,-43],a:[[-18,-80],[-21,-99]],b:[[18,-80],[21,-99]],l:[[-6,-22],[-7,-2]],r:[[6,-22],[7,-2]]},
 talk:{h:[2,-88],s:[0,-69],p:[0,-43],a:[[-12,-55],[-12,-40]],b:[[15,-58],[26,-66]],l:[[-5.5,-22],[-6,-2]],r:[[5.5,-22],[6,-2]]},
 sad:{h:[4,-83],s:[1,-67],p:[-1,-43],a:[[-10,-54],[-9,-39]],b:[[12,-54],[11,-39]],l:[[-5.5,-22],[-6,-2]],r:[[5.5,-22],[6,-2]]},
 hold:{h:[1,-88],s:[0,-69],p:[0,-43],a:[[-13,-55],[-14,-40]],b:[[14,-56],[19,-42]],l:[[-5.5,-22],[-6,-2]],r:[[5.5,-22],[6,-2]]}};
const mixP=(A,B,k)=>{const o={};for(const n in A)o[n]=Array.isArray(A[n][0])?A[n].map((q,i)=>[lerp(q[0],B[n][i][0],k),lerp(q[1],B[n][i][1],k)]):[lerp(A[n][0],B[n][0],k),lerp(A[n][1],B[n][1],k)];return o};
function man(a,b,h,ps,c,o={}){const br=Math.sin((o.t||0)*1.8+(o.ph||0))*.35;x.save();x.translate(a,b);x.scale(h/100*(o.f||1),h/100);const s=[ps.s[0],ps.s[1]+br],hd=[ps.h[0],ps.h[1]+1.6+br];
 cel(()=>{ca([[ps.p[0]-2.6,ps.p[1]],...ps.l],7);ca([[ps.p[0]+2.6,ps.p[1]],...ps.r],7);for(const q of[ps.l[1],ps.r[1]])ca([[q[0],q[1]+.4],[q[0]+2.6,q[1]+.4]],5);x.beginPath();x.moveTo(s[0]-6,s[1]+1);x.lineTo(s[0]+6,s[1]+1);x.lineTo(ps.p[0]+3,ps.p[1]);x.lineTo(ps.p[0]-3,ps.p[1]);x.closePath();x.lineWidth=7.5;x.lineJoin='round';x.stroke();x.fill();ca([[s[0]-7,s[1]+.4],...ps.a],5);ca([[s[0]+7,s[1]+.4],...ps.b],5);ca([[s[0],s[1]],[hd[0],hd[1]+4]],5.4);x.beginPath();x.ellipse(hd[0],hd[1],8.4,9.8,0,0,7);x.fill();},c,{dx:1.1,dy:.7,k:2.6});
 if(o.hp){x.beginPath();x.ellipse(hd[0],hd[1],9.6,11.2,0,Math.PI,Math.PI*2);x.lineWidth=2.2;x.strokeStyle=STE[1];x.stroke();for(const q of[-1,1]){co(STE[0]);rf(hd[0]+q*9.6-2.4,hd[1]-4.4,4.8,9.4,2.2)}}
 if(o.phone){const p=ps.b[1];co('#0c0e16');rf(p[0]-2.6,p[1]-6.5,5.2,12,1.4);co('#e9eefc');rf(p[0]-1.7,p[1]-5.4,3.4,9.6,.8)}
 if(o.box){cel(()=>rf(12,-62,27,21,1.6),['#c9ab7a','#9a7d50','#6d5735'],{dx:.9,dy:.8,k:2.6});co('rgba(20,14,8,.35)');x.fillRect(24,-62,3,21)}
 x.restore()}
const headP=()=>{x.beginPath();x.moveTo(0,-168);x.bezierCurveTo(98,-168,138,-96,132,-8);x.bezierCurveTo(129,62,98,122,46,152);x.quadraticCurveTo(0,174,-46,152);x.bezierCurveTo(-98,122,-129,62,-132,-8);x.bezierCurveTo(-138,-96,-98,-168,0,-168);x.closePath()};
const bub=(a,b,k,c,f,al=1)=>{if(k<=0||al<=0)return;at(al,()=>{x.save();x.translate(a,b);x.scale(k,k);cel(()=>{rf(-130,-150,260,150,34);pg([[f*50-22,-6],[f*50+22,-6],[f*64,34]])},c,{dx:5,dy:5,k:2.4});co('rgba(8,8,14,.6)');rf(-88,-112,176,14,7);rf(-88,-82,176,14,7);rf(-88,-52,104,14,7);x.restore()})};
Object.assign(POSE,{
 carry:{h:[1,-88],s:[-1,-69],p:[0,-43],a:[[4,-54],[15,-47]],b:[[13,-56],[26,-44]],l:[[-5.5,-22],[-6,-2]],r:[[5.5,-22],[6,-2]]},
 wave:{h:[0,-88],s:[0,-69],p:[0,-43],a:[[-13,-55],[-14,-40]],b:[[17,-74],[21,-92]],l:[[-5.5,-22],[-6,-2]],r:[[5.5,-22],[6,-2]]},
 kid:{h:[0,-86],s:[0,-69],p:[0,-43],a:[[-16,-66],[-28,-76]],b:[[16,-66],[28,-76]],l:[[-5.5,-22],[-6,-2]],r:[[5.5,-22],[6,-2]]},
 text:{h:[4,-85],s:[0,-69],p:[0,-43],a:[[-11,-54],[6,-52]],b:[[13,-55],[19,-61]],l:[[-5.5,-22],[-6,-2]],r:[[5.5,-22],[6,-2]]},
 call:{h:[1,-88],s:[0,-69],p:[0,-43],a:[[-13,-55],[-14,-40]],b:[[17,-62],[10.5,-85]],l:[[-5.5,-22],[-6,-2]],r:[[5.5,-22],[6,-2]]},
 hug:{h:[5,-86],s:[2,-69],p:[0,-43],a:[[12,-61],[25,-56]],b:[[14,-64],[27,-63]],l:[[-5.5,-22],[-6,-2]],r:[[5.5,-22],[6,-2]]},
 lean:{h:[12,-83],s:[7,-66],p:[0,-43],a:[[8,-52],[18,-41]],b:[[17,-53],[27,-44]],l:[[-5.5,-22],[-6,-2]],r:[[5.5,-22],[6,-2]]}});
// walking: same body, legs and free arms swing
const walk=(p,t,k=1)=>{const o={...p},a=Math.sin(t*5.6)*k,f=(s,d)=>[[s*6+d*1.5,-23],[s*13-3*(1-d*0),-2-Math.max(0,d)*3.2*k]];o.l=f(a,Math.cos(t*5.6));o.r=f(-a,-Math.cos(t*5.6));return o};
const WOOD=['#5a4a45','#352a2a','#231b1d'],BED=['#8d8f9c','#5b5d6c','#3c3e4b'];
const back=k=>{k=cl(k);return k===0?0:1+2.4*Math.pow(k-1,3)+1.4*Math.pow(k-1,2)};
const num=(s,a,b,z,c='#fff')=>{x.font=`800 ${z}px Mon`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=c;x.fillText(s,a,b)};
function bust(){cel(()=>{rf(-50,90,100,170,20);x.beginPath();x.moveTo(-50,212);x.bezierCurveTo(-78,254,-260,262,-292,392);x.lineTo(-306,620);x.lineTo(306,620);x.lineTo(292,392);x.bezierCurveTo(260,262,78,254,50,212);x.closePath();x.fill()},FIG,{dx:8,dy:6,k:4});co('rgba(20,24,44,.45)');pg([[-49,128],[49,128],[50,186],[0,214],[-50,182]]);cel(()=>{headP();x.fill()},FIG,{dx:8,dy:6,k:4})}
// school corridor, drawn in one-point perspective
const PV=(X,Y,z)=>[540+X/z,760+Y/z],tone=(c,k)=>`rgb(${c.map(v=>Math.round(v*k)).join(',')})`;
function hall(day,moon){const Z0=.95,Z1=4.7,quad=(a,b,c,d)=>pg([a,b,c,d]);for(const s of[-1,1]){co(tone([54,60,84],.16+.5*day));quad(PV(s*600,-430,Z0),PV(s*600,-430,Z1),PV(s*600,400,Z1),PV(s*600,400,Z0));
  for(let i=0;i<16;i++){const a=Z0+i*.235,b=a+.215,k=.2+.34*moon*(a/Z1)+.62*day;co(tone(i%2?[78,92,138]:[70,83,126],k));quad(PV(s*600,-170,a),PV(s*600,-170,b),PV(s*600,385,b),PV(s*600,385,a));co(tone([170,184,224],k*.55));quad(PV(s*600,-170,a),PV(s*600,-170,b),PV(s*600,-162,b),PV(s*600,-162,a));co(tone([20,24,40],k+.2));for(const y of[-120,-100,-80])quad(PV(s*600,y,a+.05),PV(s*600,y,b-.05),PV(s*600,y+7,b-.05),PV(s*600,y+7,a+.05));quad(PV(s*600,110,a+.03),PV(s*600,110,a+.06),PV(s*600,160,a+.06),PV(s*600,160,a+.03))}}
 co(tone([46,50,70],.16+.55*day));quad(PV(-600,400,Z0),PV(-600,400,Z1),PV(600,400,Z1),PV(600,400,Z0));co(tone([40,44,60],.12+.5*day));quad(PV(-600,-430,Z0),PV(-600,-430,Z1),PV(600,-430,Z1),PV(600,-430,Z0));
 for(let i=0;i<5;i++){const a=1.1+i*.72;x.fillStyle=day>.02?`rgba(246,232,200,${.08+.85*day})`:'rgba(90,98,128,.16)';quad(PV(-95,-428,a),PV(95,-428,a),PV(95,-428,a+.3),PV(-95,-428,a+.3))}
 co(tone([52,58,82],.3+.5*day));quad(PV(-600,-430,Z1),PV(600,-430,Z1),PV(600,400,Z1),PV(-600,400,Z1));co('#10131f');quad(PV(-250,-200,Z1),PV(250,-200,Z1),PV(250,400,Z1),PV(-250,400,Z1));
 for(const s of[-1,1]){x.fillStyle=`rgba(176,196,240,${.25+.65*moon})`;const l=s<0?-215:35;quad(PV(l,-160,Z1),PV(l+180,-160,Z1),PV(l+180,90,Z1),PV(l,90,Z1))}
 const g=x.createLinearGradient(0,845,0,1130);g.addColorStop(0,`rgba(150,172,226,${.3*moon})`);g.addColorStop(1,'rgba(150,172,226,0)');x.fillStyle=g;quad(PV(-215,400,Z1),PV(215,400,Z1),PV(330,400,1.05),PV(-330,400,1.05));glow(540,750,300,.22*moon,'150,172,226');
 let f=x.createLinearGradient(0,1040,0,1190);f.addColorStop(0,'rgba(3,2,4,0)');f.addColorStop(1,'rgba(3,2,4,1)');x.fillStyle=f;x.fillRect(-100,1040,W+200,900);f=x.createLinearGradient(0,300,0,470);f.addColorStop(0,'rgba(3,2,4,1)');f.addColorStop(1,'rgba(3,2,4,0)');x.fillStyle=f;x.fillRect(-100,-100,W+200,570)}
const KIDS=[[160,3.9],[-260,3.5],[300,3],[-90,3.1],[90,2.6],[-390,2.25],[260,2.05],[-190,1.85],[390,1.4],[-400,1.28]];
const kids=(t,al,c)=>{if(al>0)KIDS.forEach(([X,z],i)=>at(al,()=>{const p=PV(X,400,z);man(p[0],p[1],(430+N3(i)*60)/z,i%3?POSE.stand:POSE.talk,c,{t,ph:i,f:X>0?-1:1})}))};
// one large eye. d = size of the pupil, o = how open it is
function eye(t,z,d,o,X=540,Y=740,who=WAR,ir=FIG){x.save();x.translate(X,Y);x.scale(z,z);const lid=()=>{x.beginPath();x.moveTo(-330,18);x.quadraticCurveTo(-120,18-250*o,60,18-205*o);x.quadraticCurveTo(230,18-150*o,330,30);x.quadraticCurveTo(150,30+165*o,-30,30+160*o);x.quadraticCurveTo(-210,30+130*o,-330,18);x.closePath()};
 x.save();lid();x.clip();const g=x.createLinearGradient(0,-170,0,170);g.addColorStop(0,'#5d6475');g.addColorStop(.45,'#b9bfcc');g.addColorStop(1,'#878e9e');x.fillStyle=g;x.fillRect(-400,-300,800,600);co(ir[2]);ci(0,-6,146);co(ir[1]);ci(0,-6,134);x.strokeStyle='rgba(190,204,240,.35)';x.lineWidth=4;for(let i=0;i<44;i++){const a=i*Math.PI/22,r=N3(i)*22;x.beginPath();x.moveTo(Math.cos(a)*(d+8),-6+Math.sin(a)*(d+8));x.lineTo(Math.cos(a)*(118-r),-6+Math.sin(a)*(118-r));x.stroke()}
 co('#05060b');ci(0,-6,d);x.save();x.beginPath();x.arc(0,-6,d,0,7);x.clip();man(0,d*.95,d*1.35,POSE.stand,who,{t});x.restore();co('rgba(255,255,255,.9)');x.beginPath();x.ellipse(-56,-66,24,17,-.6,0,7);x.fill();
 const s=x.createLinearGradient(0,-190*o,0,-40);s.addColorStop(0,'rgba(5,5,12,.75)');s.addColorStop(1,'rgba(5,5,12,0)');x.fillStyle=s;x.fillRect(-400,-300,800,300);x.restore();lid();x.lineWidth=11;x.lineJoin='round';x.strokeStyle='#a9b6d6';x.stroke();x.beginPath();x.moveTo(-300,-120);x.quadraticCurveTo(-60,-300,310,-170);x.lineWidth=9;x.lineCap='round';x.strokeStyle='rgba(169,182,214,.35)';x.stroke();x.restore()}
const letters=(s,X,Y,z,c,m)=>{x.font=`800 ${z}px Mon`;x.textBaseline='middle';x.textAlign='center';const ws=[...s].map(h=>x.measureText(h).width),tot=ws.reduce((a,b)=>a+b,0);let p=X-tot/2;[...s].forEach((h,i)=>{const o=m?m(i):{};x.save();x.translate(p+ws[i]/2+(o.x||0),Y+(o.y||0));x.rotate(o.r||0);x.scale(o.sx||1,o.sy||1);x.fillStyle=o.c||c;x.fillText(h,0,0);x.restore();p+=ws[i]})};
const icon=[()=>{rf(-34,-52,68,104,4);co('#0f1119');rf(-24,-40,48,38,3);co('#8f98b4');ci(20,16,5)},
 ()=>{x.beginPath();x.moveTo(-54,0);x.quadraticCurveTo(0,-58,54,0);x.quadraticCurveTo(0,58,-54,0);x.closePath();x.fill();co('#0f1119');ci(0,0,20);co('#e8ecf6');ci(-7,-7,6)},
 ()=>letters('Aa',0,4,76,x.fillStyle,i=>({r:i?.35:-.2,y:i?6:-6})),
 ()=>{for(let i=0;i<4;i++)x.fillRect(-52+i*26,-42+i*24,26,94-i*24)},
 ()=>{rf(-52,-44,104,70,18);pg([[-26,22],[2,22],[-30,50]]);co('#0f1119');for(const X of[-24,0,24])ci(X,-9,6.5)}];
const scrib=(t,X,Y,rx,ry,k,al)=>{if(al<=0)return;x.save();x.globalAlpha*=al;x.beginPath();for(let i=0;i<=260;i++){const u=i/260,a=u*46+t*.7,r=.45+.55*Math.sin(u*29+1),qx=Math.cos(a)*rx*r,qy=Math.sin(a*1.31+u*9)*ry*r,sx=lerp(-rx,rx,u),sy=Math.sin(u*13-t*4)*ry*.24*Math.sin(Math.PI*u);x[i?'lineTo':'moveTo'](X+lerp(sx,qx,k),Y+lerp(sy,qy,k))}x.lineWidth=5;x.lineJoin='round';x.lineCap='round';x.strokeStyle=`rgb(${lerp(236,190,k)},${lerp(205,70,k)},${lerp(150,84,k)})`;x.stroke();x.restore()};
// ---- shared between the five videos ----
const T=(l,a,n)=>w(l,a,n)-.03,black=()=>{x.fillStyle='#030204';x.fillRect(-100,-100,W+200,H+200)};
const inRect=(a,b,ww,h,r,fn,edge='#3b4260')=>{x.save();x.beginPath();x.roundRect(a,b,ww,h,r);x.clip();fn();x.restore();x.beginPath();x.roundRect(a,b,ww,h,r);x.lineWidth=5;x.strokeStyle=edge;x.stroke()};
const floorFade=(y0=1120,y1=1400)=>{const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'rgba(3,2,4,0)');g.addColorStop(1,'rgba(3,2,4,1)');x.fillStyle=g;x.fillRect(-100,y0,W+200,900)};
// a big head that is open, so we can see what goes on inside. fn draws in head units (about 130 wide, 160 high each way)
function head(o,fn){x.save();x.translate(540,o.y||760);x.scale(o.z||1.62,o.z||1.62);bust();x.save();headP();x.clip();x.fillStyle='rgba(7,8,16,.96)';x.fillRect(-200,-200,400,400);fn();x.restore();headP();x.lineWidth=4;x.strokeStyle=FIG[0];x.stroke();x.restore();floorFade()}
// the corridor at any size, centred on X,Y
const small=(X,Y,k,fn)=>{x.save();x.translate(X,Y);x.scale(k,k);x.translate(-540,-800);fn();x.restore()};
const me=(t,o={})=>{const f=PV(0,400,o.z||1.5);x.fillStyle='rgba(3,3,8,.5)';pg([[f[0]-26,f[1]],[f[0]+26,f[1]],[f[0]+74,f[1]+120],[f[0]-74,f[1]+120]]);man(f[0],f[1],o.h||330,o.p||POSE.stand,o.c||FIG,{t,f:o.f})};
// lines that light up inside a standing body
function nerves(t,X,h,k,be,c='244,190,170'){const u=h/100,p=(a,b)=>[X+a*u,GY+b*u],L=[[[0,-62],[0,-74],[0,-88]],[[0,-62],[-9,-66],[-13,-55],[-14,-41]],[[0,-62],[9,-66],[13,-55],[14,-41]],[[0,-62],[-1,-46],[-5.5,-22],[-6,-4]],[[0,-62],[1,-46],[5.5,-22],[6,-4]]];
 for(const l of L){x.beginPath();const left=k*(l.length-1);l.forEach((q,i)=>{if(i===0)x.moveTo(...p(...q));else{const v=cl(left-i+1);if(v>0){const b=l[i-1];x.lineTo(...p(lerp(b[0],q[0],v),lerp(b[1],q[1],v)))}}});x.lineWidth=u*1.1;x.lineCap='round';x.lineJoin='round';x.strokeStyle=`rgba(${c},${.5+.45*be})`;x.stroke()}
 const q=p(0,-62);glow(q[0],q[1],u*20,.75*(.5+.5*be),c);co(`rgba(${c},1)`);ci(q[0],q[1],u*(2.2+be))}
const heart=(X,h,a,t,c='150,172,236')=>{if(a<=0)return;const y=GY-h*.6;glow(X+h*.01,y,h*.26+Math.sin(t*3)*6,.62*a,c);x.save();x.globalAlpha*=a;co('#dbe4ff');ci(X+h*.01,y,h*.026);x.restore()};
const eyeI=(X,Y,s,o=1,c=FIG[0])=>{x.save();x.translate(X,Y);x.scale(s,s);x.beginPath();x.moveTo(-54,0);x.quadraticCurveTo(0,-58*o,54,0);x.quadraticCurveTo(0,58*o,-54,0);x.closePath();co(c);x.fill();if(o>.25){x.clip();co('#0f1119');ci(0,0,20);co('#e8ecf6');ci(-7,-7,6)}x.restore()};
const link=(x0,x1,y,k,c='243,217,164')=>{x.lineWidth=4;x.lineCap='round';x.strokeStyle=`rgba(${c},${.75*k})`;x.beginPath();x.moveTo(x0,y);x.lineTo(lerp(x0,x1,k),y);x.stroke();glow((x0+x1)/2,y,190,.24*k,c)};
// a speech bubble with own content. The tip sits at X,Y, f=1 points right and -1 left
const say=(X,Y,z,c,f,fn)=>{if(z<=.01)return;x.save();x.translate(X,Y);x.scale(z,z);cel(()=>{rf(-130,-184,260,150,34);pg([[f*50-22,-40],[f*50+22,-40],[f*64,0]])},c,{dx:5,dy:5,k:2.4});x.translate(0,-109);if(fn)fn();x.restore()};
const rows=(c='rgba(8,8,14,.6)',k=1)=>{co(c);[176,176,104].forEach((v,i)=>{const q=cl(k*3-i);if(q>0)rf(-88,-37+i*30,Math.max(14,v*q),14,7)})},bang=(c='#241a0c')=>letters('!',0,2,120,c);
// stairs. u = steps walked, cx = how far the door is closed, b = size of the bubble
function stairs(t,u,cx,b,o={}){const D=o.door||WAR,c=o.lamp||'243,190,120';glow(180,560,340,.26*(1-cx),c);co('#14161f');rf(96,418,150,236,6);x.fillStyle=`rgba(243,217,164,${.9*(1-cx)})`;x.fillRect(106,428,130,226);at(1-cx,()=>man(171,652,190,POSE.stand,o.host||BOR,{t}));if(cx>0){co('#4b3a30');x.fillRect(106,428,130*cx,226);co('#c9a261');if(cx>.8)ci(218,545,6)}
 cel(()=>{x.beginPath();x.moveTo(-60,654);x.lineTo(300,654);for(let i=0;i<7;i++){x.lineTo(300+i*88,654+(i+1)*68);x.lineTo(300+(i+1)*88,654+(i+1)*68)}x.lineTo(1140,1130);x.lineTo(1140,1190);x.lineTo(-60,1190);x.closePath();x.fill()},o.pal||['#4d5470','#262a3a','#1b1e2a'],{dx:3,dy:4,k:2});const g=x.createLinearGradient(0,900,0,1190);g.addColorStop(0,'rgba(3,2,4,0)');g.addColorStop(1,'rgba(3,2,4,1)');x.fillStyle=g;x.fillRect(-100,900,W+200,300);x.fillStyle='#030204';x.fillRect(-100,1188,W+200,900);
 const n=o.n||5,m=Math.min(n-1,Math.max(0,u)),i=Math.floor(m),f=ease(Math.min(1,(m-i)*1.3)),s=k=>[344+k*88,654+(k+1)*68],A=s(i),B=s(Math.min(n,i+1)),X=lerp(A[0],B[0],f),Y=lerp(A[1],B[1],f*f),mv=u>0&&u<n-1;man(X,Y,290,mv?walk(POSE.stand,t*1.2,.8):POSE.stand,FIG,{t});if(o.wig)wig(X,Y,290);
 if(b>0){glow(X+40,Y-400,260,.3,'243,200,130');say(X+52,Y-296,1.02*b,WAR,-1,o.in||(()=>bang()))}}
const wig=(X,Y,h)=>{const u=h/100;co(STE[1]);for(const s of[-1,1]){ci(X+s*8.6*u,Y-82*u,2.6*u);ci(X+s*8.8*u,Y-86.5*u,2.8*u)}co(STE[0]);x.beginPath();x.ellipse(X,Y-91*u,8.8*u,6.6*u,0,Math.PI,Math.PI*2);x.fill();co(STE[1]);for(const s of[-1,1]){ci(X+s*8.2*u,Y-91*u,2.7*u)}};
const paper=(z,fn,c=['#c9c1ae','#a9a08c','#857d6b'])=>{x.save();x.translate(540,790);x.scale(z,z);x.rotate(-.03);cel(()=>rf(-330,-330,660,700,10),c,{dx:6,dy:6,k:2});fn();x.restore()};
const pen=(X,Y,t,on=1)=>{x.save();x.translate(X,Y+Math.sin(t*40)*5*on);x.rotate(.7);cel(()=>{rf(-9,-190,18,170,5);pg([[-9,-22],[9,-22],[0,2]])},BOR,{dx:3,dy:3,k:2});x.restore()};
// handwriting: n = how many lines are written
const hand=(n,c='#2a2f45',y0=-236,gap=78,x0=-250,ww=500)=>{let tip=[x0,y0];x.lineWidth=6;x.lineCap='round';x.lineJoin='round';x.strokeStyle=c;for(let i=0;i<8;i++){const k=cl(n-i),e=(i%3===2?.62:1)*ww;if(k<=0)break;x.beginPath();for(let u=0;u<=e*k;u+=5){const gp=(Math.floor(u/(70+N3(i,Math.floor(u/90))*40))%2)*0,Y=y0+i*gap+Math.sin(u*.19+i)*9*Math.sin(u*.043+i*2)+gp;x[u?'lineTo':'moveTo'](x0+u,Y);tip=[x0+u,Y]}x.stroke()}return tip};
// name of the feeling: first large in the middle with how to say it, then small at the top
let NM={},SKIP=/^$/;
function title(t){if(!NM.w||t<NM.s)return;const n=ease((t-NM.s)/.35),u=ease((t-NM.u)/.45);x.save();x.globalAlpha=n;x.shadowColor='#000';x.shadowBlur=30;num(NM.w,540,lerp(730,300,u)+(1-n)*16,lerp(NM.z||176,NM.t||96,u));if(u<1){x.globalAlpha=n*(1-cl(u*2));num(NM.p,540,872,52,WAR[0])}x.restore()}
// two or three words at a time, spoken words white, the rest grey
captions=function(t){for(const l of TL.lines){const first=l===TL.lines[0];if((t<l.s-.06&&!first)||t>Math.min(l.e+.2,(TL.lines[TL.lines.indexOf(l)+1]||{s:1e9}).s-.07))continue;if(!l.ch){l.ch=[];let c=[];l.words.forEach((v,i)=>{c.push(v);const n=l.words[i+1],L=c.map(z=>z.w).join(' ');if(!n||/[.,!?]$/.test(v.w)||c.length>=3||(L+' '+n.w).length>16){l.ch.push(c);c=[]}})}
 let c=l.ch[0];for(const v of l.ch)if(t>=v[0].s-.06)c=v;if(SKIP.test(c.map(v=>v.w).join(' ')))continue;x.save();x.font='800 82px Mon';x.textBaseline='middle';x.textAlign='left';const sp=24,ws=c.map(v=>x.measureText(v.w).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(c.length-1);let p=540-tot/2;c.forEach((v,i)=>{const on=first&&c===l.ch[0]&&i===0?1:cl((t-v.s+.05)/.1);x.fillStyle=`rgba(255,255,255,${.34+.66*on})`;x.shadowColor='#000';x.shadowBlur=18;x.fillText(v.w,p,window.CAPY||1245);p+=ws[i]+sp});x.restore()}};
draw=function(t){x=MAIN;depth=0;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.shadowBlur=0;let i=0;while(i+1<SC.length&&t>=SC[i+1].s)i++;const s=SC[i],n=SC[i+1];s.f(t);const f=Math.max(i?1-ease((t-s.s)/.2):0,n?ease((t-n.s+.14)/.14):0)*(window.DIP??1);if(f>0){x.fillStyle=`rgba(3,2,4,${f})`;x.fillRect(0,0,W,H)}title(t);captions(t)};
window.init=async tl=>{TL=tl;const f=new FontFace('Mon','url(montserrat-800.woff2)');document.fonts.add(await f.load());build();SC.forEach((s,i)=>{if(i&&s.s<=SC[i-1].s)throw Error('scene order '+i)});return SC.map(s=>s.s)};
const blank=(c,a=.8)=>t=>{bg(c,a);glow(540,740,420,.1,'169,182,214')};
// a brain seen from the side, in head units
const BRA=['#5d6684','#353c56','#262b40'];
function brain(){cel(()=>{x.beginPath();x.ellipse(60,48,34,24,-.2,0,7);x.fill();ca([[30,46],[34,74],[30,116]],20);x.beginPath();x.moveTo(-96,18);x.bezierCurveTo(-110,-34,-72,-84,-16,-86);x.bezierCurveTo(48,-96,102,-58,102,-6);x.bezierCurveTo(104,26,86,42,58,42);x.bezierCurveTo(34,44,16,40,-4,52);x.bezierCurveTo(-34,68,-88,58,-96,18);x.closePath();x.fill()},BRA,{dx:4,dy:4,k:2.6});
 x.lineWidth=4.5;x.lineCap='round';x.strokeStyle='rgba(12,14,26,.6)';for(const c of[[-70,-20,-50,-52,-24,-44,-18,-66],[-34,-14,-10,-40,14,-26,10,-58],[22,-8,30,-40,56,-34,46,-66],[62,4,58,-22,84,-28,78,-46],[-78,20,-40,-2,-16,22,26,6]]){x.beginPath();x.moveTo(c[0],c[1]);x.bezierCurveTo(...c.slice(2));x.stroke()}}
