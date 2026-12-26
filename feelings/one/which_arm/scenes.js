// Pretend you're holding a baby. Which arm is its head on? A real experiment the viewer takes part in, and why the brain may pick that arm.
// A hand seen from the palm side, thumb on the left (the same hand as in last_finger). f = how far each finger is folded: [index, middle, ring, little, thumb]
const AD={w:[48,50,47,40],L:[[80,52,42],[88,58,44],[80,54,42],[60,37,36]],b:[[-66,10],[-17,-2],[33,4],[80,28]],a:[-.14,-.03,.09,.24],tw:56,th:[[-88,176],[-138,108],[-176,50],[-200,0]],tf:[[-82,176],[-98,122],[-48,86],[12,74]]};
const SLV=['#8b4a56','#5b2632','#3a1620'],BLK=['#eaeef6','#b3bbcf','#7a8299'],HOT=['#f9dfae','#c99a55','#86602f'],HAIR=['#9a6a3f','#6b4526','#452b17'],POT=['#f1f4fa','#bcc4d6','#7f879d'];
const mixC=(A,B,k)=>A.map((a,i)=>'#'+[1,3,5].map(j=>Math.round(lerp(parseInt(a.substr(j,2),16),parseInt(B[i].substr(j,2),16),k)).toString(16).padStart(2,'0')).join(''));
const stroke=(p,v,c)=>{x.beginPath();x.moveTo(p[0],p[1]);x.bezierCurveTo(...p.slice(2));x.lineWidth=v;x.lineCap='round';x.strokeStyle=c;x.stroke()};
const chain=(i,k)=>{const h=AD,b=h.b[i],a=h.a[i]*(1-.8*k),q=[1.42*k,3.1*k,4*k];let s=0;const p=[b];h.L[i].forEach((l,j)=>{s+=l*Math.cos(q[j]);p.push([b[0]+Math.sin(a)*s,b[1]-Math.cos(a)*s])});return p};
const tube=(p,v)=>{for(let j=1;j<p.length;j++)ca([p[j-1],p[j]],v*(1.02-.05*j))};
const palm=()=>{x.beginPath();x.moveTo(-90,16);x.quadraticCurveTo(-66,-20,-16,-22);x.quadraticCurveTo(58,-20,101,26);x.quadraticCurveTo(115,74,107,140);x.quadraticCurveTo(100,208,74,256);x.lineTo(76,480);x.lineTo(-74,480);x.lineTo(-72,260);x.quadraticCurveTo(-112,232,-122,180);x.quadraticCurveTo(-128,130,-104,92);x.quadraticCurveTo(-92,58,-90,16);x.closePath();x.fill()};
function palmHand(X,Y,z,f,r){const ink='24,30,56',tk=f[4],tp=AD.th.map((q,i)=>[lerp(q[0],AD.tf[i][0],tk),lerp(q[1],AD.tf[i][1],tk)]);x.save();x.translate(X,Y);x.rotate(r);x.scale(z,z);
 cel(()=>{palm();for(let i=0;i<4;i++)tube(chain(i,f[i]),AD.w[i]);tube(tp,AD.tw)},FIG,{dx:5,dy:4,k:3});
 for(let i=0;i<4;i++){const v=1-f[i]/.45;if(v>0)chain(i,f[i]).slice(0,3).forEach((p,j)=>{x.save();x.translate(p[0],p[1]+(j?0:-14));x.rotate(AD.a[i]);stroke([-AD.w[i]*.3,0,-AD.w[i]*.1,4,AD.w[i]*.1,4,AD.w[i]*.3,0],3,`rgba(${ink},${.34*v})`);x.restore()})}
 stroke([-66,50,-18,82,-18,168,-46,238],4,`rgba(${ink},.32)`);stroke([-72,46,-24,54,34,86,72,132],4,`rgba(${ink},.26)`);stroke([92,74,54,88,4,72,-20,28],4,`rgba(${ink},.26)`);x.restore()}
// your own left arm, seen from your own eyes. e = 0 open and empty, 1 carrying. The right arm is the same one mirrored
const armL=(e,f,dy)=>{const A=[lerp(-90,-60,e),1600],B=[lerp(30,52,e),lerp(1230,1080,e)],C=[lerp(258,300,e),lerp(1066,1072,e)+dy],a=Math.atan2(C[1]-B[1],C[0]-B[0]),z=.56,L=Math.hypot(C[0]-B[0],C[1]-B[1]);
 palmHand(C[0]+Math.cos(a)*300*z,C[1]+Math.sin(a)*300*z,z,[f,f,f,f,f*.6],a+Math.PI/2);
 cel(()=>{ca([A,B],150);x.save();x.translate(...C);x.rotate(a);rf(-L-20,-64,L+22,128,12);x.restore()},SLV,{dx:6,dy:5,k:3});cel(()=>{x.save();x.translate(...C);x.rotate(a);rf(-34,-73,48,146,18);x.restore()},SLV,{dx:6,dy:5,k:3})};
const flip=fn=>{x.save();x.translate(W,0);x.scale(-1,1);fn();x.restore()};
// the baby in its blanket, standing up with the head on top. Lying down = turned
const hoodA=()=>{x.moveTo(120,-175);x.arc(0,-175,120,0,Math.PI*2)};
const bodyA=()=>{x.moveTo(-92,-118);x.bezierCurveTo(-168,-70,-166,60,-138,130);x.bezierCurveTo(-116,214,-60,262,0,262);x.bezierCurveTo(60,262,116,214,138,130);x.bezierCurveTo(166,60,168,-70,92,-118);x.closePath()};
const vaseA=()=>{x.moveTo(-64,-235);x.lineTo(64,-235);x.bezierCurveTo(58,-196,40,-172,46,-142);x.bezierCurveTo(60,-98,152,-74,152,18);x.bezierCurveTo(152,108,86,158,70,198);x.lineTo(86,235);x.lineTo(-86,235);x.lineTo(-70,198);x.bezierCurveTo(-86,158,-152,108,-152,18);x.bezierCurveTo(-152,-74,-60,-98,-46,-142);x.bezierCurveTo(-40,-172,-58,-196,-64,-235);x.closePath()};
// e = how open the eyes are, m = mouth: 1 smile, -1 crying
const faceF=(ink,e,m)=>{for(const s of[-1,1]){co('rgba(208,88,74,.17)');ci(s*56,-146,17);if(e<.2){x.beginPath();x.arc(s*34,-176,14,.3,Math.PI-.3);x.lineWidth=6.5;x.lineCap='round';x.strokeStyle=ink;x.stroke()}else{co(ink);x.beginPath();x.ellipse(s*34,-172,10,13*e,0,0,7);x.fill()}}
 if(m<-.3){x.beginPath();x.moveTo(-18,-120);x.quadraticCurveTo(0,-144,18,-120);for(const s of[-1,1]){x.moveTo(s*20,-206);x.lineTo(s*48,-196)}x.lineWidth=6.5;x.lineCap='round';x.strokeStyle=ink;x.stroke()}else{x.beginPath();x.moveTo(-17,-136);x.quadraticCurveTo(0,-136+20*Math.max(.25,m),17,-136);x.lineWidth=6.5;x.lineCap='round';x.strokeStyle=ink;x.stroke()}
 x.beginPath();x.moveTo(-10,-246);x.quadraticCurveTo(16,-252,12,-228);x.lineWidth=6;x.strokeStyle=ink;x.globalAlpha*=.7;x.stroke();x.globalAlpha/=.7};
const baby=(X,Y,z,r,o={})=>{x.save();x.translate(X,Y);x.rotate(r);x.scale(z,z);cel(()=>{x.beginPath();hoodA();x.fill();x.beginPath();bodyA();x.fill()},o.bl||BLK,{dx:7,dy:6,k:3});
 stroke([-112,-72,-66,10,20,92,116,150],5,'rgba(40,46,70,.3)');stroke([112,-78,92,-6,48,34,2,60],5,'rgba(40,46,70,.3)');stroke([-128,120,-70,166,40,186,96,180],4,'rgba(40,46,70,.2)');
 cel(()=>ci(0,-172,90),o.sk||WAR,{dx:5,dy:5,k:2.6});faceF(o.ink||'#4a3019',o.e||0,o.m===undefined?.6:o.m);x.restore()};
const vase=(X,Y,z,r)=>{x.save();x.translate(X,Y);x.rotate(r);x.scale(z,z);cel(()=>{x.beginPath();vaseA();x.fill()},POT,{dx:8,dy:5,k:4});x.save();x.beginPath();vaseA();x.clip();co('#d3ab66');x.fillRect(-160,-240,320,22);x.fillRect(-160,214,320,26);co('rgba(62,80,140,.9)');x.fillRect(-170,-84,340,9);x.fillRect(-170,112,340,9);x.lineWidth=8;x.lineCap='round';x.strokeStyle='rgba(62,80,140,.85)';
 for(const q of[-104,0,104]){x.save();x.translate(q,18);for(let i=0;i<6;i++){x.rotate(Math.PI/3);x.beginPath();x.ellipse(0,-25,10,19,0,0,7);co('rgba(62,80,140,.85)');x.fill()}co('#d3ab66');ci(0,0,9);x.restore()}for(const q of[-52,52])stroke([q,-58,q+22,-20,q-22,56,q,96],6,'rgba(62,80,140,.6)');x.restore();co('rgba(255,255,255,.5)');x.beginPath();x.ellipse(-92,-8,9,44,.12,0,7);x.fill();x.restore()};
const dash=(p,t)=>{x.beginPath();p();x.setLineDash([24,20]);x.lineDashOffset=-t*26;x.lineWidth=8;x.lineCap='round';x.strokeStyle='rgba(247,213,150,.92)';x.stroke();x.setLineDash([])};
const outside=(p,fn)=>{x.save();x.beginPath();x.rect(-3000,-3000,6000,6000);p();x.clip('evenodd');fn();x.restore()};
const ghost=(X,Y,z,r,t)=>{x.save();x.translate(X,Y);x.rotate(r);x.scale(z,z);x.fillStyle='rgba(247,213,150,.07)';x.beginPath();hoodA();bodyA();x.fill();outside(hoodA,()=>dash(bodyA,t));outside(bodyA,()=>dash(hoodA,t));faceF('rgba(247,213,150,.95)',0,.7);x.restore()};
const ghostV=(X,Y,z,r,t)=>{x.save();x.translate(X,Y);x.rotate(r);x.scale(z,z);x.fillStyle='rgba(247,213,150,.07)';x.beginPath();vaseA();x.fill();dash(vaseA,t);x.lineWidth=5;x.strokeStyle='rgba(247,213,150,.5)';for(const q of[-80,116]){x.beginPath();x.moveTo(-q*0-118,q);x.lineTo(118,q);x.stroke()}x.restore()};
// the brain from above, nose up, so your left is on the left. k = how lit the right side is
const halfA=()=>{x.moveTo(7,-148);x.bezierCurveTo(50,-168,112,-130,130,-58);x.bezierCurveTo(144,24,128,98,88,134);x.bezierCurveTo(62,154,26,156,7,146);x.closePath()};
const EDGE=[[36,-134,28],[72,-116,32],[100,-88,34],[114,-48,34],[120,-4,34],[117,40,34],[103,82,34],[78,114,32],[44,132,28]];
const FO=[[28,-128,30,-96,62,-112,72,-84],[112,-112,92,-96,108,-70,86,-54],[14,-78,36,-92,48,-58,72,-64],[146,-44,118,-44,112,-12,88,-16],[16,-28,40,-40,58,-12,40,10],[150,26,122,18,110,46,84,36],[16,34,42,22,60,44,48,66],[130,86,104,72,92,102,66,90],[20,88,40,78,54,106,42,130]];
const brainTop=k=>{for(const s of[-1,1]){x.save();x.scale(s,1);cel(()=>{x.beginPath();halfA();x.fill();for(const q of EDGE)ci(...q)},s>0?mixC(BRA,HOT,k):BRA,{dx:4,dy:4,k:2.6});for(const q of FO)stroke(q,6,s>0&&k>.5?'rgba(70,44,16,.45)':'rgba(12,14,26,.55)');x.restore()}};
const mom=(X,Y,h,ps,t)=>{const u=h/100,hx=X+ps.h[0]*u,hy=Y+(ps.h[1]+1.6)*u;cel(()=>{x.beginPath();x.ellipse(hx,hy-1*u,11.2*u,12.4*u,0,0,7);x.fill();rf(hx-11.2*u,hy-1*u,22.4*u,17*u,5*u)},HAIR,{dx:3,dy:3,k:2});man(X,Y,h,ps,WAR,{});
 cel(()=>{x.beginPath();x.moveTo(hx-9*u,hy-1.5*u);x.quadraticCurveTo(hx-9*u,hy-11.5*u,hx,hy-11.6*u);x.quadraticCurveTo(hx+9*u,hy-11.5*u,hx+9*u,hy-1.5*u);x.quadraticCurveTo(hx+3*u,hy-7*u,hx-9*u,hy-1.5*u);x.closePath();x.fill()},HAIR,{dx:2,dy:2,k:2});
 x.save();x.translate(X,Y);x.scale(u,u);cel(()=>{for(const[s0,q]of[[-7,ps.a[0]],[7,ps.b[0]]])ca([[s0,-68.4],[lerp(s0,q[0],.4),lerp(-68.4,q[1],.4)]],6.8);x.beginPath();x.moveTo(-5,-71.4);x.quadraticCurveTo(0,-65.4,5,-71.4);x.lineTo(9.6,-70);x.lineTo(9.4,-60);x.quadraticCurveTo(8.2,-46,13.5,-21);x.quadraticCurveTo(0,-18,-13.5,-21);x.quadraticCurveTo(-8.2,-46,-9.4,-60);x.lineTo(-9.6,-70);x.closePath();x.fill()},BOR,{dx:.9,dy:.6,k:2.2});x.restore()};
const fit=(s,Y,z,c,mx=980)=>{x.font=`800 ${z}px Mon`;const q=x.measureText(s).width;num(s,540,Y,q>mx?z*mx/q:z,c)};
function build(){
 const E=i=>TL.lines[i].e,W1='243,200,130',END=TL.dur,YOU=FIG;SKIP=/^(Quick\.|Pretend you're|holding a baby\.)$/;
 const headline=(al,dy=0)=>{if(al>0)at(al,()=>{x.save();x.shadowColor='#000';x.shadowBlur=26;fit("Pretend you're",206+dy,108,'#fff');fit('holding a baby',322+dy,108,'#f7d596');x.restore()})};
 // goes to one side, waits, goes to the other. a = start
 const sway=(t,a,p=1.36)=>{const q=(t-a)/p*Math.PI*2;return t<a?0:-Math.tanh(2.6*Math.sin(q))/Math.tanh(2.6)*ease((t-a)/.3)};
 const lab=(s,al)=>{for(const[w0,X,q]of[['left',146,-1],['right',928,1]]){const on=cl(s*q);num(w0,X,720,lerp(58,66,on),`rgba(${on>.5?'247,213,150':'220,228,248'},${al*(.32+.68*on)})`)}};
 const Q={sw:T(3,'swap'),by:T(3,'baby'),fo:T(3,'for'),re:T(3,'really'),ex:T(3,'expensive'),ei:T(5,'eight'),va:T(5,'vase'),tw:T(6,'two'),ba:T(6,'baby'),l:T(8,'left'),g:T(8,'goes'),r:T(8,'right'),fa:T(9,'faces'),rd:T(9,'reading'),pu:T(10,'putting'),bf:T(10,'face')};
 const BP=[330,902,.8,-1.28];                                     // where the baby lies on the left arm
 const FP=[BP[0]+Math.sin(BP[3])*172*BP[2],BP[1]-Math.cos(BP[3])*172*BP[2]];
 const path=u=>{const a=[FP[0]+72,FP[1]-62],b=[330,648],c=[600,744],d=[648,455],v=1-u;return[0,1].map(i=>v*v*v*a[i]+3*v*v*u*b[i]+3*v*u*u*c[i]+u*u*u*d[i])};
 // what the baby's face shows, and what the brain reads: the same thing at the same time. [eyes, mouth]
 const mood=t=>{const q=t<Q.rd-.05?[0,.6]:t<Q.fa+.1?[1,1]:t<S(10)-.05?[1,-1]:[1,1];return[q[0]&&(t%2.3)<.1?0:q[0],q[1]]};
 const stage=t=>{
  const s1=t<S(2)-.05?sway(t,S(1)-.12):sway(S(2)-.05,S(1)-.12)*(1-ease((t-S(2)+.05)/.4)),s2=t<S(5)-.1?sway(t,S(4)-.1,1.2):sway(S(5)-.1,S(4)-.1,1.2)*(1-ease((t-S(5)+.1)/.4));
  const g1=1-ease((t-Q.by+.1)/.3),g2=ease((t-Q.fo+.02)/.3)*(1-ease((t-Q.va+.35)/.3)),rock=.09*Math.sin(t*3.6)*(1-ease((t-S(1)+.3)/.3)),vs=ease((t-Q.va+.38)/.42),vd=ease((t-Q.tw+.1)/.4),out=ease((t-S(7)+.12)/.4),bs=ease((t-Q.ba+.2)/.42);
  const eR=ease((t-Q.va+.45)/.5)*(1-out),eL=ease((t-Q.ba+.32)/.5),bob=Math.sin(t*1.7)*5,br=ease((t-S(7)+.05)/.5),warm=ease((t-S(7))/.6);
  bg(BORD,.9);glow(540,760,520,.13+.05*Math.sin(t*1.3),W1);
  if(bs>0)glow(FP[0]+40,FP[1]+60,330,.26*bs,W1);if(vs>0)glow(760,800,320,.24*vs*(1-vd*.6)*(1-out),'190,205,240');
  // fingers: a small "give it to me" at the start
  const f0=.16+.3*Math.sin(Math.PI*cl((t-.12)/.75))+.12*ease((t-S(2)+.05)/.3)*(1-ease((t-Q.sw)/.3));
  armL(eL,lerp(f0,.3,eL),bob*(1-eL*.5));flip(()=>armL(eR,lerp(f0,.3,eR),bob*(1-eR*.5)));
  if(g1>0)at(g1,()=>ghost(540,lerp(706,740,Math.abs(s1))+bob*1.4,.92*(1-.1*(1-g1)),s1*1.3+rock,t));
  if(g2>0)at(g2,()=>ghostV(540+s2*180,732+bob*1.4,.9,s2*.1,t));
  if(vs>0)at(vs*(1-.62*vd)*(1-out),()=>vase(lerp(540,770,ease((t-Q.va+.38)/.5)),lerp(732,818,vs)+bob*.5,.84,.04));
  if(bs>0)at(bs,()=>{const q=mood(t);baby(BP[0],lerp(BP[1]-50,BP[1],bs)+bob*.5,BP[2],BP[3]+.012*Math.sin(t*1.7),{e:q[0],m:q[1]})});
  lab(s1,g1*ease((t-S(1)+.2)/.25));lab(s2,g2*ease((t-S(4)+.2)/.25));
  // the two answers from the study
  const nm=(s,l,X,k,dim)=>{if(k>0)at(k*(1-.55*dim)*(1-out),()=>{num(s,X,430+(1-k)*18,112,'#fff');num(l,X,532+(1-k)*18,62,'#f7d596')})};nm('8 in 10','right',770,ease((t-Q.ei+.05)/.3),vd);nm('2 in 3','left',286,ease((t-Q.tw+.05)/.3),0);
  // who chose: the brain above it all
  if(br>0){const k=ease((t-Q.g+.12)/Math.max(.3,Q.r-Q.g+.1)),lit=ease((t-Q.r+.02)/.4),pls=.5+.5*Math.sin(t*4.4),fk=ease((t-S(9)-.05)/.35),BY=404+(1-br)*24,BZ=1.3;
   at(br,()=>{glow(540,BY,420,.2,'120,140,210');if(lit>0)glow(640,BY,330,(.42+.12*pls)*lit,W1);x.save();x.translate(540,BY);x.scale(BZ,BZ);brainTop(lit);x.restore();if(t<Q.g)num('?',540,BY+4,170,`rgba(247,213,150,${ease((t-S(7)-.1)/.3)*(1-ease((t-S(8))/.3))})`)});
   if(k>0){x.lineWidth=9;x.lineCap='round';x.lineJoin='round';x.strokeStyle='rgba(255,226,176,.9)';x.beginPath();for(let i=0;i<=50*k;i++)x[i?'lineTo':'moveTo'](...path(i/50));x.stroke();const h=path(k);if(k<1){glow(h[0],h[1],90,.9,W1);co('#fff3d6');ci(h[0],h[1],13)}else for(let i=0;i<3;i++){const u=((t*.6+i/3)%1),q=path(u),m=Math.sin(Math.PI*u);glow(q[0],q[1],60,.75*m,W1);co(`rgba(255,243,214,${m})`);ci(q[0],q[1],9)}}
   if(fk>0)at(fk,()=>{const q=mood(t);x.save();x.translate(540+78*BZ,BY-2);x.scale(.74*lerp(.8,1,fk),.74*lerp(.8,1,fk));x.translate(0,172);co('rgba(60,36,12,.4)');ci(5,-166,124);cel(()=>ci(0,-172,118),BLK,{dx:6,dy:5,k:3});cel(()=>ci(0,-170,90),WAR,{dx:5,dy:5,k:2.6});faceF('#4a3019',q[0],q[1]);x.restore()});
   const lf=ease((t-Q.l+.1)/.3);if(lf>0)at(lf,()=>num('left',112,690,62,'#f7d596'));if(lit>0)at(lit,()=>num('right',892,BY,62,'#f7d596'))}
  floorFade(1140,1290);headline(1-ease((t-Q.sw+.1)/.3))};
 // ---- somebody held you there too: her left is on the right side of the picture
 const s11=t=>{const l=ease((t-T(12,'left')+.12)/.35),k=ease((t-T(12,'heart')+.2)/.4),X=500,Y=1606,h=1200,u=h/100,sw=Math.sin(t*1.5)*.012,z=1+.04*ease((t-S(11))/(S(13)-S(11)));bg(BORD,1);glow(570,820,660,.26,W1);x.save();x.translate(590,860);x.scale(z,z);x.rotate(sw);x.translate(-590,-860);
  const p=(t-T(12,'heart')+.05)*1.2,ph=((p%1)+1)%1,be=(Math.exp(-ph*7)+.7*Math.exp(-Math.abs(ph-.26)*12))*k,HX=X+3.6*u,HY=Y-65.2*u,A=[[-15,-53.5],[0,-46]],B=[[21,-55],[3,-47.5]];
  mom(X,Y,h,{...POSE.stand,h:[4,-85.5],a:A,b:B},t);
  if(k>0){glow(HX,HY,200+90*be,(.5+.4*be)*k,'255,196,150');glow(HX,HY,46+26*be,(.7+.3*be)*k,'255,240,220')}
  baby(X+4*u,Y-55*u,.59,1.2,{sk:YOU,ink:'#1c2444',m:.8});
  x.save();x.translate(X,Y);x.scale(u,u);cel(()=>ca(B,5),WAR,{dx:1.1,dy:.7,k:2.6});cel(()=>ca(A,5),WAR,{dx:1.1,dy:.7,k:2.6});x.restore();
  if(k>0){glow(HX,HY,260,(.1+.16*be)*k,'255,196,150');for(let i=0;i<2;i++){const q=((ph+i)%2)/1.6;if(q<1){x.beginPath();x.arc(HX,HY,40+180*q,0,7);x.lineWidth=4*(1-q);x.strokeStyle=`rgba(255,214,160,${.45*(1-q)*k})`;x.stroke()}}}
  x.restore();if(l>0)at(l,()=>num('her left',892,690,60,'#f7d596'));floorFade(1120,1290)};
 // ---- back to your own arms, and it starts over
 const s13=t=>{const e=END-.52,s=t<e?sway(t,S(13)+.1,1.3):sway(e,S(13)+.1,1.3)*(1-ease((t-e)/.4)),bob=Math.sin((t-END)*1.7)*5;bg(BORD,.9);glow(540,760,520,.13,W1);armL(0,.16,bob);flip(()=>armL(0,.16,bob));ghost(540,lerp(706,740,Math.abs(s))+bob*1.4,.92,s*1.3,t-END);lab(s,ease((t-S(13)+.1)/.25)*(1-ease((t-e)/.3)));floorFade(1140,1290);headline(ease((t-END+.45)/.32))};
 window.DIP=.5;window.CAPY=1300;
 SC=[{s:0,f:stage},{s:S(11)-.14,f:s11},{s:S(13)-.14,f:s13}];
}
