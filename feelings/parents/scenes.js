// Black, quiet and simple. One thing at a time, slow movement, no effects. Everything is drawn in code.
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
// house: lit = brightness of the four windows, door = open door light
function home(X,Y,z,lit,door){x.save();x.translate(X,Y);x.scale(z,z);const all=lit.reduce((a,b)=>a+b,0)/lit.length;glow(0,-190,520,.2*Math.max(all,door),'243,190,120');
 cel(()=>{rf(-230,-370,460,370,4);pg([[-275,-360],[0,-560],[275,-360]]);rf(120,-530,46,110,3)},DIM,{dx:5,dy:5,k:3});
 const win=(a,b,k)=>{co('#141722');rf(a-4,b-4,98,94,5);x.fillStyle=`rgba(243,217,164,${.05+.95*k})`;rf(a,b,90,86,4);co('#2d3142');x.fillRect(a+42,b,6,86);x.fillRect(a,b+40,90,6)};
 win(-190,-325,lit[0]);win(100,-325,lit[1]);win(-190,-170,lit[2]);win(100,-170,lit[3]);
 co('#141722');rf(-56,-196,112,196,5);x.fillStyle=`rgba(214,170,104,${.5*door})`;rf(-50,-190,100,190,3);if(door<1){x.globalAlpha=1-door;co('#4b3a30');rf(-50,-190,100,190,3);co('#c9a261');ci(34,-92,5);x.globalAlpha=1}
 if(door>0){x.fillStyle=`rgba(243,217,164,${.16*door})`;pg([[-50,3],[50,3],[92,44],[-92,44]])}x.restore()}
function ring(k,al=1,c=WAR[1]){x.beginPath();x.arc(540,720,300,0,7);x.lineWidth=30;x.lineCap='butt';x.strokeStyle='#17181f';x.stroke();if(k>0){x.beginPath();x.arc(540,720,300,-Math.PI/2-Math.PI*2*k,-Math.PI/2);x.lineWidth=30;x.strokeStyle=c;x.globalAlpha=al;x.stroke();x.globalAlpha=1}}
const num=(s,a,b,z,c='#fff')=>{x.font=`800 ${z}px Mon`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=c;x.fillText(s,a,b)};
function bust(){cel(()=>{rf(-50,90,100,170,20);x.beginPath();x.moveTo(-50,212);x.bezierCurveTo(-78,254,-260,262,-292,392);x.lineTo(-306,620);x.lineTo(306,620);x.lineTo(292,392);x.bezierCurveTo(260,262,78,254,50,212);x.closePath();x.fill()},FIG,{dx:8,dy:6,k:4});co('rgba(20,24,44,.45)');pg([[-49,128],[49,128],[50,186],[0,214],[-50,182]]);cel(()=>{headP();x.fill()},FIG,{dx:8,dy:6,k:4})}
// small pictures inside the head
function pic(a,b,z,r,kind,al=1){if(al<=0)return;at(al,()=>{x.save();x.translate(a,b);x.rotate(r);x.scale(z,z);co(kind?'#f4ead2':'#8b8f9d');rf(-58,-46,116,92,5);
 if(kind){const g=x.createLinearGradient(0,-38,0,38);g.addColorStop(0,'#5b2438');g.addColorStop(1,'#d08a4e');x.fillStyle=g;x.fillRect(-50,-38,100,76);co('#f7dfa8');ci(0,10,17);co('#24304f');x.fillRect(-50,12,100,26);co('rgba(247,223,168,.55)');x.fillRect(-14,16,28,3);x.fillRect(-9,23,18,3);co('#10131d');for(const q of[-22,-9,4]){ci(q,2,4);rf(q-3.4,5,6.8,20,3)}}
 else{co('#1b1e2a');x.fillRect(-50,-38,100,76);co('#33384a');rf(-34,8,68,8,2);x.fillRect(-28,14,5,18);x.fillRect(23,14,5,18);co('#8a7a58');pg([[-9,-20],[9,-20],[15,-6],[-15,-6]]);x.fillRect(-1,-38,2,18);co('#565d70');for(const q of[-20,0,20])ci(q,1,5.5)}x.restore()})}
let q;
function build(){const T=(l,a,n)=>w(l,a,n)-.03,Q=q={most:T(0,'most'),gone:T(0,'gone'),every:T(1,'every'),bf:T(1,'breakfast'),dr:T(1,'the'),gn:T(1,'goodnight'),and:T(2,'and'),bec:T(2,'became'),few:T(2,'few'),math:T(3,'math'),when:T(3,'when'),n93:T(3,'ninetythree'),used:T(3,'used'),last:T(4,'last'),sev:T(4,'seven'),neuro:T(5,'neuroscience'),your:T(5,'your'),nw:T(5,'new'),norm:T(5,'normal'),blur:T(5,'blur'),want:T(6,'want'),bare:T(6,'barely'),call:T(7,'call'),voice:T(7,'voice'),calm:T(7,'calmed'),hug:T(7,'hug'),alm:T(7,'almost'),txt:T(7,'texting'),dont:T(8,"don't"),text:T(8,'text'),them:T(8,'them'),c2:T(8,'call')};
 const st0=(X,Y,h,p,c,o)=>man(X,Y,h,p,c,o);
 // the day you move out
 const s0=t=>{bg(GREY);const off=i=>1-ease((t-Q.most-.1-i*.33)/.3),dr=1-ease((t-Q.gone+.05)/.45);line();home(740,GY,1.12,[off(2),off(0),off(1),off(3)],dr);const pa=lerp(.16,1,dr);
  at(pa,()=>{st0(672,GY,330,mixP(POSE.wave,POSE.stand,ease((t-1.7)/.6)),WAR,{t,f:-1});st0(812,GY,310,POSE.stand,WAR,{t,ph:2,f:-1})});
  man(lerp(415,120,cl(t/3.9)),GY,400,walk(POSE.carry,t+.2),FIG,{f:-1,t,box:1})};
 // every single day
 const s1=t=>{bg(BORD,.9);const d=(t-S(1)+.15),p=(d*.62)%1,an=Math.PI*(1-p);const day=Math.floor(d*.62)%2===0,X=540+Math.cos(an)*430,Y=900-Math.sin(an)*560,f=Math.sin(Math.PI*p);x.beginPath();x.ellipse(540,900,430,560,0,Math.PI,Math.PI*2);x.lineWidth=2;x.strokeStyle='rgba(200,204,214,.14)';x.stroke();
  glow(X,Y,150,.3*f,day?'243,200,130':'190,205,240');x.globalAlpha=Math.min(1,f*3);co(day?'#ecc78a':'#c6cede');if(day)ci(X,Y,38);else{x.beginPath();x.arc(X,Y,38,.62,4.6);x.quadraticCurveTo(X-20,Y+14,X+38*Math.cos(.62),Y+38*Math.sin(.62));x.closePath();x.fill()}x.globalAlpha=1;line();
  man(395,GY,440,POSE.stand,WAR,{t});man(685,GY,425,POSE.stand,WAR,{t,ph:2,f:-1});man(540,GY,240,POSE.kid,FIG,{t,ph:1})};
 const s1b=t=>{bg(GREY);co('#2b2e3a');x.fillRect(538,-20,4,440);glow(540,520,520,.34,'243,200,130');cel(()=>pg([[500,420],[580,420],[640,500],[440,500]]),WAR,{dx:4,dy:4,k:3});
  x.save();x.beginPath();x.rect(0,0,W,962);x.clip();man(330,GY+34,470,POSE.stand,WAR,{t});man(750,GY+34,455,POSE.stand,WAR,{t,ph:2,f:-1});man(540,GY-62,300,POSE.stand,FIG,{t,ph:1});x.restore();
  cel(()=>{rf(170,960,740,34,8);rf(215,980,28,150,4);rf(837,980,28,150,4)},WOOD,{dx:4,dy:4,k:3});for(const X of[330,540,750]){co('#c9ced6');rf(X-62,948,124,12,6);const a=X+(X<540?86:-86);if(X!==540){co('#868e9a');rf(a-17,926,34,34,5);}}};
 const s1c=t=>{bg(NAVY);line();for(let i=0;i<5;i++){const X=((i*420-t*620)%2100+2100)%2100-400;co('#14161f');x.fillRect(X,520,10,GY-520);rf(X-60,514,70,10,4);glow(X-48,530,120,.35,'243,200,130');co('#ecc78a');rf(X-62,522,30,8,3)}
  x.save();x.translate(540,GY-6+Math.sin(t*13)*1.2);x.scale(1.22,1.22);const g0=x.createLinearGradient(330,0,640,0);g0.addColorStop(0,'rgba(243,217,164,.3)');g0.addColorStop(1,'rgba(243,217,164,0)');x.fillStyle=g0;pg([[326,-112],[640,-170],[640,0],[326,-78]]);
  cel(()=>{x.beginPath();x.moveTo(-330,-60);x.lineTo(-330,-140);x.quadraticCurveTo(-326,-172,-280,-176);x.lineTo(-210,-182);x.quadraticCurveTo(-170,-290,-110,-292);x.lineTo(70,-292);x.quadraticCurveTo(110,-290,190,-182);x.lineTo(290,-164);x.quadraticCurveTo(330,-156,330,-110);x.lineTo(330,-60);x.closePath();x.fill()},['#59627e','#343b52','#232839'],{dx:5,dy:5,k:3});
  const wn=p=>{x.beginPath();p.forEach((z,i)=>x[i?'lineTo':'moveTo'](...z));x.closePath()};const g=x.createLinearGradient(0,-280,0,-180);g.addColorStop(0,'#b08e57');g.addColorStop(1,'#5d4629');
  const head=(X,Y,r,c)=>cel(()=>{x.beginPath();x.ellipse(X,Y,r,r*1.16,0,0,7);x.fill();x.beginPath();x.moveTo(X-r*1.5,-150);x.quadraticCurveTo(X-r*1.4,Y+r*1.3,X,Y+r*1.2);x.quadraticCurveTo(X+r*1.4,Y+r*1.3,X+r*1.5,-150);x.closePath();x.fill()},c,{dx:3,dy:2,k:3});
  for(const [p,X,Y,r,c] of[[[[-182,-184],[-104,-274],[-30,-274],[-30,-184]],-84,-216,17,FIG],[[[-14,-184],[-14,-274],[66,-274],[150,-184]],44,-228,22,WAR]]){x.save();wn(p);x.fillStyle=g;x.fill();x.clip();head(X,Y,r,c);x.restore()}
  co('#f3d9a4');rf(312,-132,18,30,5);co(BOR[1]);rf(-330,-134,12,30,4);for(const X of[-205,205]){co('#030204');ci(X,-46,58);co('#565d68');ci(X,-46,44);co('#20232f');ci(X,-46,27);co('#868e9a');for(let j=0;j<3;j++){const a=j*2.094+t*9;ci(X+Math.cos(a)*15,-46+Math.sin(a)*15,4.5)}}x.restore()};
 const s1d=t=>{const on=1-ease((t-Q.gn-.36)/.16);bg(NAVY,.7);glow(196,850,620,.42*on,'243,190,120');line();cel(()=>{rf(150,980,92,150,6)},WOOD,{dx:3,dy:3,k:3});co('#4a4d5a');x.fillRect(192,900,8,80);cel(()=>pg([[166,830],[226,830],[250,906],[142,906]]),on>.5?WAR:DIM,{dx:3,dy:3,k:3});
  cel(()=>{rf(276,880,26,250,8);rf(800,990,24,140,8);rf(290,1050,520,46,8)},WOOD,{dx:4,dy:4,k:3});cel(()=>rf(300,1000,506,62,18),BED,{dx:4,dy:4,k:3});cel(()=>rf(308,956,160,64,28),['#dfe2ea','#a9adba','#7d8190'],{dx:4,dy:4,k:3});
  cel(()=>{x.beginPath();x.ellipse(400,936,43,37,-.12,0,7);x.fill()},FIG,{dx:4,dy:3,k:3});cel(()=>{x.beginPath();x.moveTo(440,1052);x.quadraticCurveTo(424,952,520,950);x.quadraticCurveTo(690,946,806,1004);x.lineTo(806,1062);x.lineTo(440,1062);x.closePath();x.fill()},BOR,{dx:5,dy:5,k:3});man(700,GY,440,POSE.lean,WAR,{f:-1,t});if(on<1){x.fillStyle=`rgba(3,2,6,${.62*(1-on)})`;x.fillRect(-100,-100,W+200,H+200)}};
 // then you left
 const s2=t=>{const a=S(2)-.15;bg(GREY,.8);glow(300,900,480,.24,'243,190,120');line();man(215,GY,430,POSE.stand,WAR,{t});man(345,GY,415,POSE.stand,WAR,{t,ph:2});const X=lerp(560,900,cl((t-a)/1.05));at(1-.35*cl((t-a)/1.05),()=>man(X,GY,430,walk(POSE.stand,t),FIG,{t}))};
 const KEEP=[38,121,202,266,349];
 const s2b=t=>{bg(BORD,.55);num('1 year',540,250,46,'rgba(255,255,255,.55)');for(let i=0;i<365;i++){const X=160+(i%20)*40,Y=340+Math.floor(i/20)*40,on=ease((t-Q.and+.05-i*.0011)/.12),k=KEEP.includes(i),off=k?0:ease((t-Q.bec-.1-N3(i)*.95)/.22);co('#1c1d26');ci(X,Y,11);x.globalAlpha=on*(1-off);co(WAR[1]);ci(X,Y,11);x.globalAlpha=1;if(k&&t>Q.few-.1){const g=ease((t-Q.few-.1)/.5);glow(X,Y,80,.5*g,'243,200,130');co(g>.02?WAR[0]:WAR[1]);ci(X,Y,11+4*g)}}};
 // one writer did the math
 const s3=t=>{const on=P(t,S(3)-.05,.4);bg(GREY,.8);const g=x.createLinearGradient(0,640,0,980);g.addColorStop(0,`rgba(243,217,164,${.32*on})`);g.addColorStop(1,`rgba(243,217,164,${.1*on})`);x.save();x.beginPath();x.rect(0,0,W,984);x.clip();man(470,GY+130,480,mixP(POSE.text,POSE.lean,.35),STE,{t});x.restore();x.fillStyle=g;pg([[690,690],[760,722],[820,982],[430,982]]);
  cel(()=>{ca([[820,980],[850,800],[740,690]],11);rf(780,966,84,16,6);pg([[700,668],[772,700],[752,752],[664,712]])},DIM,{dx:3,dy:3,k:3});cel(()=>{rf(150,982,780,32,6);rf(190,1010,28,122,4);rf(862,1010,28,122,4)},WOOD,{dx:4,dy:4,k:3});line(.7);co('#e8e3d4');pg([[520,982],[690,982],[676,964],[540,964]]);
  const k=P(t,Q.math-.2,1.1);if(k>0){x.save();x.translate(540,430);x.scale(.42,.42);x.translate(-540,-720);ring(k);x.restore();at(k,()=>{man(500,475,120,POSE.stand,WAR,{t});man(582,475,116,POSE.stand,WAR,{t,f:-1});man(541,475,66,POSE.kid,FIG,{t})})}};
 const s4=t=>{const k=ease((t-Q.n93+.05)/(Q.used-Q.n93)),lf=ease((t-S(4)+.05)/.5),sv=ease((t-Q.sev+.12)/.35);bg(BORD,lerp(.9,.55,k));glow(540,430,340,.4*lf,'243,200,130');ring(lerp(1,.07,k),1,lf>.5?WAR[0]:WAR[1]);
  const f=1-ease((t-Q.n93+.55)/.3);at(f,()=>{man(445,850,290,POSE.stand,WAR,{t});man(637,850,280,POSE.stand,WAR,{t,ph:2,f:-1});man(541,850,158,POSE.kid,FIG,{t,ph:1})});
  if(f<=0)at(ease((t-Q.n93+.25)/.25)*(1-sv),()=>{num(Math.round(93*k)+'%',540,705,170);at(P(t,Q.used-.1,.3),()=>num('used up',540,820,46,'rgba(255,255,255,.55)'))});at(sv,()=>{num('7%',540,705,190,WAR[0]);num('left',540,820,46,'rgba(255,255,255,.55)')})};
 // the brain keeps what is new
 const s5=t=>{const a=S(5)-.15;bg(NAVY,.8);const z=1.74*(1+.05*ease((t-a)/6.5)),op=P(t,Q.neuro-.05,.5);x.save();x.translate(540,700);x.scale(z,z);bust();x.save();headP();x.clip();x.fillStyle=`rgba(7,8,16,${.96*op})`;x.fillRect(-200,-200,400,400);
  const nw=ease((t-Q.nw+.1)/.4),nm=t-Q.norm+.12,bl=ease((t-Q.blur+.05)/.9);glow(0,-62,150,.5*nw,'243,200,130');pic(0,-64,lerp(.6,1.02,nw),-.05,1,nw);
  if(nm>0){x.save();if(bl>0)x.filter=`blur(${(bl*13).toFixed(1)}px)`;for(let i=0;i<5;i++){const X=lerp((i-2)*48,(i-2)*13,bl);pic(X,58,.42,0,0,ease((nm-i*.07)/.2)*lerp(1,.42,bl))}x.restore()}
  // before that: many small pictures, nothing stands out
  const idle=op*(1-ease((t-Q.your+.05)/.4));if(idle>0)for(let i=0;i<9;i++)pic((i%3-1)*74,(Math.floor(i/3)-1)*66-4,.54,0,0,idle*(.35+.25*Math.sin(t*2+i*1.7)));
  x.restore();headP();x.lineWidth=4;x.strokeStyle=`rgba(169,182,214,${op})`;x.stroke();x.restore();const g=x.createLinearGradient(0,1150,0,1420);g.addColorStop(0,'rgba(3,2,4,0)');g.addColorStop(1,'rgba(3,2,4,1)');x.fillStyle=g;x.fillRect(-100,1150,W+200,900)};
 // an ordinary evening, seen from behind the sofa
 const s6=t=>{const a=S(6)-.15,k=ease((t-Q.bare+.1)/.95),wm=ease((t-Q.want+.5)/.7)*(1-k),fl=.8+.2*Math.sin(t*3.1)*Math.sin(t*1.7);bg(BORD,lerp(.8,.25,k));x.save();const z=1+.09*ease((t-a)/5);x.translate(540,860);x.scale(z,z);x.translate(-540,-860);line();
  glow(540,620,520,.3*fl*(1-.75*k),'150,175,235');glow(140,700,420,(.12+.26*wm)*(1-k),'243,190,120');co('#0d0e15');rf(330,470,420,250,12);const g=x.createLinearGradient(330,470,750,720);g.addColorStop(0,`rgba(150,172,226,${.85*fl*(1-.85*k)})`);g.addColorStop(1,`rgba(78,94,150,${.8*fl*(1-.85*k)})`);x.fillStyle=g;rf(342,482,396,226,6);co('#0d0e15');rf(505,718,70,26,3);cel(()=>rf(270,742,540,30,6),WOOD,{dx:4,dy:4,k:3});
  cel(()=>pg([[96,640],[184,640],[214,740],[66,740]]),k>.6?DIM:WAR,{dx:4,dy:4,k:3});co('#2b2e3a');x.fillRect(136,740,8,GY-740);
  const hd=(X,Y,r,c,al)=>at(al,()=>cel(()=>{x.beginPath();x.ellipse(X,Y,r,r*1.16,0,0,7);x.fill();rf(X-r*.42,Y+r*.7,r*.84,r*1.1,8);x.beginPath();x.moveTo(X-r*2,1050);x.quadraticCurveTo(X-r*2,Y+r*1.5,X,Y+r*1.5);x.quadraticCurveTo(X+r*2,Y+r*1.5,X+r*2,1050);x.closePath();x.fill()},c,{dx:4,dy:3,k:3}));
  hd(370,812+Math.sin(t*1.8)*1.5,44,WAR,1-.93*k);hd(712,820+Math.sin(t*1.8+2)*1.5,42,WAR,1-.93*k);hd(541,872+Math.sin(t*1.8+1)*1.5,34,FIG,1-.35*k);
  cel(()=>{rf(206,920,670,190,34);rf(178,950,70,170,26);rf(834,950,70,170,26)},['#7a3b45','#54212c','#38151e'],{dx:5,dy:5,k:3});co('#0b0910');rf(230,1112,24,20,3);rf(828,1112,24,20,3);x.restore()};
 // her voice
 const wave=(t,x0,x1,Y,j,al)=>{if(al<=0)return;x.save();x.globalAlpha=al;x.beginPath();for(let i=0;i<=120;i++){const u=i/120,X=lerp(x0,x1,u),e=Math.sin(Math.PI*u),g=u*30,a=Math.floor(g),fr=Math.floor(t*9),n=(lerp(N3(a,fr),N3(a+1,fr),g-a)-.5)*150,sm=Math.sin(u*15-t*5)*26;x[i?'lineTo':'moveTo'](X,Y+e*lerp(sm,n,j))}x.lineWidth=5;x.lineJoin='round';x.lineCap='round';x.strokeStyle=`rgb(${lerp(236,196,j)},${lerp(205,84,j)},${lerp(150,96,j)})`;x.stroke();x.restore()};
 const s7=t=>{const c=ease((t-Q.call+.15)/.5),calm=ease((t-Q.voice+.05)/1),hg=ease((t-Q.alm+.1)/.65);bg(BORD,lerp(.95,.6,calm));glow(540,860,600,.24*calm,'243,190,120');line();
  const gx=lerp(270,488,hg),mx=lerp(810,592,hg);man(gx,GY,320,mixP(mixP(POSE.sad,POSE.call,c),POSE.hug,hg),FIG,{t,phone:c>.5&&hg<.3});at(c,()=>man(mx,GY,440,mixP(POSE.call,{...POSE.hug,h:[8,-82],a:[[11,-56],[25,-46]],b:[[14,-58],[27,-52]]},hg),WAR,{t,ph:2,f:-1,phone:hg<.3}));
  const J=1-calm;wave(t,140,400,650,1,(1-c));wave(t,lerp(150,330,c),lerp(400,750,c),660,J,c*(1-hg))};
 const s7b=t=>{const k=P(t,Q.txt-.05,.3);bg(NAVY,.5);line();man(330,GY,320,POSE.text,FIG,{t,phone:1});at(k,()=>bub(690,890,1.15,DIM,-1));wave(t,200,460,650,1,.9)};
 // if you still can
 const s8=t=>{const typ=ease((t-Q.dont+.1)/.3)*(1-ease((t-Q.them-.12)/.25)),c=ease((t-Q.c2+.12)/.4),l=i=>ease((t-Q.c2-.25-i*.22)/.3);bg(GREY,.85);line();home(800,GY,.74,[l(1),l(2),l(0),l(3)],0);if(l(0)>0)at(l(0),()=>{x.save();x.beginPath();x.rect(800-190*.74,GY-170*.74,90*.74,86*.74);x.clip();co('#3a2c1c');const X=800-145*.74;ci(X,GY-116*.74,13);rf(X-22,GY-98*.74,44,60,14);rf(X+10,GY-126*.74,7,18,2);x.restore()});
  man(290,GY,440,mixP(POSE.text,POSE.call,c),FIG,{t,phone:1});at(typ,()=>bub(330,GY-500,.8,DIM,-1));
  const r=t-Q.c2-.1;if(r>0)for(let i=0;i<3;i++){const p=(r*.8+i/3)%1;x.beginPath();x.arc(340,GY-372,30+p*150,-.75,.35);x.lineWidth=4;x.lineCap='round';x.strokeStyle=`rgba(236,205,150,${.6*(1-p)*Math.min(1,r*3)})`;x.stroke()}};
 SC=[{s:0,f:s0},{s:S(1)-.15,f:s1},{s:Q.bf-.06,f:s1b},{s:Q.dr-.06,f:s1c},{s:Q.gn-.06,f:s1d},{s:S(2)-.15,f:s2},{s:Q.and-.08,f:s2b},{s:S(3)-.15,f:s3},{s:Q.when-.1,f:s4},{s:S(5)-.15,f:s5},{s:S(6)-.15,f:s6},{s:S(7)-.15,f:s7},{s:Q.txt-.1,f:s7b},{s:S(8)-.15,f:s8}]}
// two or three words at a time, spoken words white, the rest grey
function captions(t){for(const l of TL.lines){const first=l===TL.lines[0];if((t<l.s-.06&&!first)||t>l.e+.2)continue;if(!l.ch){l.ch=[];let c=[];l.words.forEach((v,i)=>{c.push(v);const n=l.words[i+1],L=c.map(z=>z.w).join(' ');if(!n||/[.,!?]$/.test(v.w)||c.length>=3||(L+' '+n.w).length>16){l.ch.push(c);c=[]}})}
 let c=l.ch[0];for(const v of l.ch)if(t>=v[0].s-.06)c=v;x.save();x.font='800 82px Mon';x.textBaseline='middle';x.textAlign='left';const sp=24,ws=c.map(v=>x.measureText(v.w).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(c.length-1);let p=540-tot/2;c.forEach((v,i)=>{const on=first&&i===0?1:cl((t-v.s+.05)/.1);x.fillStyle=`rgba(255,255,255,${.34+.66*on})`;x.shadowColor='#000';x.shadowBlur=18;x.fillText(v.w,p,1245);p+=ws[i]+sp});x.restore()}}
function draw(t){x=MAIN;depth=0;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.shadowBlur=0;let i=0;while(i+1<SC.length&&t>=SC[i+1].s)i++;const s=SC[i],n=SC[i+1];s.f(t);const f=Math.max(i?1-ease((t-s.s)/.22):0,n?ease((t-n.s+.16)/.16):0);if(f>0){x.fillStyle=`rgba(3,2,4,${f})`;x.fillRect(0,0,W,H)}captions(t)}
window.init=async tl=>{TL=tl;const f=new FontFace('Mon','url(montserrat-800.woff2)');document.fonts.add(await f.load());build();return SC.map(s=>s.s)};
