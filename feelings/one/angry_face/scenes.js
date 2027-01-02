// One angry face among twelve, then why we got so good at noticing it.
function build(){
 const Q={find:T(0,'find'),fast:T(0,'fast'),there:T(1,'there'),felt:T(1,'felt'),checks:T(2,'keeps'),all:T(2,'all'),never:T(2,'never'),got:T(3,'you'),knew:T(3,'knew'),dad:T(3,"dad's"),closed:T(3,'closed'),door:T(3,'door'),mom:T(4,'mom'),fine:T(4,"i'm"),knew2:T(4,'knew'),babies:T(5,'babies'),read:T(5,'reading'),before:T(5,'before'),sens:T(6,'sensitive'),learn:T(6,'learned'),room:T(6,'room'),b4:T(6,'before'),read2:T(6,'read',1)};
 const FLAT='#0e101a',WM='243,200,130',ORD=['mom','a','c','f','e','gran','g','dad','d','bro','b','h'],AI=7,CX=i=>200+340*(i%3),CY=i=>372+236*Math.floor(i/3),TW=316,TH=216;
 const TCOL=['#20263e','#2b1a26','#1c2a30','#2a2436'];
 const flat=()=>{x.fillStyle=FLAT;x.fillRect(-100,-100,W+200,H+200)};
 const tile=(i,m,bl)=>{const X=CX(i),Y=CY(i);x.save();x.beginPath();x.roundRect(X-TW/2,Y-TH/2,TW,TH,26);x.clip();x.fillStyle=TCOL[(i*5+Math.floor(i/3))%4];x.fillRect(X-TW/2,Y-TH/2,TW,TH);face(X,Y+18,.47,PPL[ORD[i]],{m,bl});x.restore()};
 const GR=ORD.map((n,i)=>[1,.1].map(b=>layerOf(()=>tile(i,i===AI?-1:[.7,.3,.5][i%3],b))));
 const grid=(t,a=()=>1)=>ORD.forEach((n,i)=>{const b=(t+i*1.37)%3.6;x.save();x.globalAlpha=a(i);x.drawImage(GR[i][b<.12?1:0],0,0);x.restore()});
 title=t=>{const a=1-ease((t-Q.there+.1)/.2);if(a>0){x.save();x.globalAlpha=a;num('Find the angry face',540,190,88);x.restore()}};
 const s0=t=>{flat();const f=ease((t-Q.there+.05)/.25),z=1+.012*t;x.save();x.translate(540,740);x.scale(z,z);x.translate(-540,-740);grid(t,i=>i===AI?1:1-.8*f);if(f>0){const X=CX(AI),Y=CY(AI);x.lineWidth=9;x.strokeStyle=`rgba(208,98,108,${f})`;x.beginPath();x.roundRect(X-TW/2-8,Y-TH/2-8,TW+16,TH+16,32);x.stroke()}x.restore()};
 const big=(t,n,o,c=TCOL[0])=>{flat();const g=x.createRadialGradient(540,700,60,540,700,760);g.addColorStop(0,c);g.addColorStop(1,FLAT);x.fillStyle=g;x.fillRect(0,0,W,H);face(540,640,1.42,PPL[n],o);floorFade(1090,1240)};
 const s1=t=>{const z=ease((t-Q.felt+.6)/.4);big(t,'dad',{m:-1,bl:(t%2.7)<.12?.1:1},'#3a1620')};
 const MO=['mom','c','a','bro','f','gran','e','d','h','g','b','mom'];
 const s2=t=>{const st=.44,i=Math.max(0,Math.floor((t-Q.checks+.35)/st)),u=((t-Q.checks+.35)/st)%1;big(t,MO[i%12],{m:[.6,.2,.8][i%3]},TCOL[i%4]);const k=cl(u*2.2),Y=lerp(380,960,cl(u));x.lineWidth=8;x.lineCap='round';x.strokeStyle='rgba(243,217,164,.9)';const r=[250,360,830,980];for(const[a,b,c,d]of[[r[0],r[1],1,1],[r[2],r[1],-1,1],[r[0],r[3],1,-1],[r[2],r[3],-1,-1]]){x.beginPath();x.moveTo(a,b+d*70);x.lineTo(a,b);x.lineTo(a+c*70,b);x.stroke()}};
 const s3=t=>{const cx=ease((t-Q.closed+.02)/.22),sh=t>Q.closed+.2?Math.exp(-(t-Q.closed-.2)*9)*Math.sin(t*70)*9:0;flat();x.save();x.translate(sh,0);glow(800,520,620,.5*(1-cx),WM);co('#1c2033');rf(640,190,320,640,8);x.fillStyle=`rgba(243,217,164,${.95*(1-.99*cx)})`;x.fillRect(660,210,280,620);if(cx<1)at(1-cx,()=>man(800,830,520,POSE.stand,DRK,{t}));co('#4b3a30');x.fillRect(660,210,280*cx,620);if(cx>.8){co('#c9a261');ci(905,540,12)}co('#141726');x.fillRect(-20,830,1120,6);x.restore();
   const lk=ease((t-Q.knew+.2)/.35);face(360,860,1.06,PPL.bro,{m:lerp(.4,-.05,lk),lx:lk,ly:-.5*lk,bl:t>Q.closed+.16&&t<Q.closed+.3?.1:1});floorFade(1110,1240)};
 const s4=t=>{const on=t>Q.fine-.03&&t<Q.fine+.62;big(t,'mom',{m:.35,op:on?.35+.35*Math.abs(Math.sin(t*15)):0,ly:.6,lx:.5},'#2b1a26')};
 // mom says she is fine. Up close the smile does not reach the eyes
 const s4b=t=>{const k=ease((t-Q.knew2+.1)/.6);flat();const g=x.createRadialGradient(540,700,60,540,700,760);g.addColorStop(0,'#2b1a26');g.addColorStop(1,FLAT);x.fillStyle=g;x.fillRect(0,0,W,H);const on=t>Q.fine-.03&&t<Q.fine+.62,z=lerp(1.42,1.95,k);face(540,lerp(640,720,k),z,PPL.mom,{m:lerp(.6,-.3,k),sad:k,op:on?.35+.35*Math.abs(Math.sin(t*15)):0,lx:lerp(0,.7,k),ly:lerp(0,.8,k),bl:lerp(1,.86,k)});floorFade(1090,1240)};
 // a baby watches a face and copies it
 const s5=t=>{const sm=ease((t-Q.read+.1)/.4),cp=ease((t-Q.before+.1)/.5);flat();glow(700,470,620,.34,WM);face(690,440,1.02,PPL.mom,{m:lerp(.2,1,sm),lx:-.9,ly:.7,bl:(t%2.6)<.12?.1:1});x.save();x.fillStyle='rgba(14,16,26,.0)';x.restore();const f=x.createLinearGradient(0,760,0,960);f.addColorStop(0,'rgba(14,16,26,0)');f.addColorStop(1,'rgba(14,16,26,1)');x.fillStyle=f;x.fillRect(0,760,W,500);x.save();x.translate(330,900);x.rotate(.1);face(0,0,.86,PPL.baby,{m:lerp(-.05,1,cp),lx:.8,ly:-.9,bl:((t+1)%2.3)<.12?.1:1});x.restore();floorFade(1090,1240)};
 // the child in the middle of the family, then with a book
 const FM=[['dad',250,360,.62],['mom',830,350,.62],['gran',190,800,.5],['bro2',890,800,.5]];
 const s6=t=>{const r=ease((t-Q.learn+.1)/.5),b=ease((t-Q.b4-.1)/.45);flat();glow(540,720,600,.28,WM);
  FM.forEach((p,i)=>{const on=ease((t-Q.learn+.05-i*.16)/.3);if(on>0){const lit=1-.62*b;at(on*lit,()=>face(p[1],p[2],p[3],PPL[p[0]],{m:[-.5,.1,.7,-.1][i],lx:p[1]<540?.8:-.8,ly:i<2?.8:-.1}));const u=ease((t-Q.learn-.25-i*.16)/.25)*(1-b);if(u>0){x.lineWidth=5;x.lineCap='round';x.setLineDash([2,16]);x.strokeStyle=`rgba(243,217,164,${.75*u})`;const X0=p[1]<540?430:650,Y0=690;x.beginPath();x.moveTo(X0,Y0);x.lineTo(lerp(X0,p[1]+(p[1]<540?110:-110)*(i<2?1:.8),u),lerp(Y0,p[2]+(i<2?70:-20),u));x.stroke();x.setLineDash([])}}});
  const seq=t<Q.learn?0:t<Q.b4?Math.floor((t-Q.learn)/.36)%4:-1;const z=lerp(1.3,.82,r);face(540,lerp(660,760,r),z,PPL.bro,{m:t<Q.learn?lerp(-.1,.45,ease((t-Q.sens)/.4)):lerp(.1,.7,b),lx:seq>0||t>Q.learn&&seq===0?[-.9,.9,-.9,.9][Math.max(0,seq)]*(b>0?1-b:1):0,ly:seq>=0&&t>Q.learn?(seq<2?-.9:.1):b*.95,bl:(t%3.1)<.11?.1:1});
  if(b>0){x.save();x.translate(540,lerp(1330,1090,back(b)));x.scale(1.15,1.15);cel(()=>{pg([[0,-70],[-210,-104],[-210,64],[0,98]]);pg([[0,-70],[210,-104],[210,64],[0,98]])},['#efe6d2','#cfc2a6','#9d9077'],{dx:5,dy:5,k:2});co('#8f2f3c');x.lineWidth=6;x.beginPath();x.moveTo(0,-70);x.lineTo(0,98);x.strokeStyle='rgba(60,40,30,.5)';x.stroke();x.save();x.transform(1,.16,0,1,0,0);num('A',-108,8,120,'#98343f');x.restore();x.save();x.transform(1,-.16,0,1,0,0);num('a',108,4,120,'#4c5f97');x.restore();x.restore()}
  floorFade(1165,1215)};
 PPL.bro2={h:'spiky',c:'blond',s:'green',k:0};
 SC=[{s:0,f:s0},{s:Q.felt-.6,f:s1},{s:S(2)-.1,f:s2},{s:S(3)-.1,f:s3},{s:S(4)-.1,f:s4b},{s:S(5)-.1,f:s5},{s:S(6)-.1,f:s6}];
}
