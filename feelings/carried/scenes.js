let TL;const norm=s=>s.toLowerCase().replace(/[^a-z']/g,'');
const w=(l,s,n=0)=>{const m=TL.lines[l].words.filter(q=>norm(q.w)===s);if(!m[n])throw Error('word '+l+' '+s);return m[n].s};
const S=l=>TL.lines[l].s,G=1220;
function kidHead(px,py,h,o){ch(px,py,h,{noArms:1,noLegs:1,...o})}
function streetlight(px,a){x.beginPath();x.moveTo(px,G);x.lineTo(px,G-560);x.quadraticCurveTo(px,G-600,px-60,G-600);st(`rgba(233,231,224,${.45*a})`,6);glow(px-75,G-585,240,.5*a);x.beginPath();x.arc(px-75,G-588,13,0,7);fl(GOLD)}
let SC;function build(){SC=[
{s:0,f(t){ // hook
 const up=P(t,w(0,'picked')-.1,.55),dn=P(t,w(0,'put'),.7),lift=up*(1-dn),aw=P(t,w(0,'never')-.1,1.9);
 glow(540,850,640,.2*(1-aw*.75));ground(G);
 const px=430-aw*330,pa=1-P(t,w(0,'never')+.8,.9);
 if(lift>.5&&aw===0)carry(lerp(430,480,lift),G,620,{t,ke:'closed'});
 else{at(pa,()=>ch(px+50*lift,G,620,{parent:1,c:PAR,t,walk:aw>0&&aw<1,flip:aw>0,look:aw?.6:.7,lookY:aw?0:1,mouth:'smile',arms:aw>.02?undefined:[[-30,-34],[lerp(30,44,up),lerp(-34,-28,up)]]}));
  const k=cl(lift*2);ch(720-k*60,G-k*186,346,{t,ph:1,rot:-.24*k,look:-.6-.2*aw,lookY:-1,mouth:aw>.6?'flat':'smile',eyes:aw?'open':'up',blush:1,glow:.8-.45*aw,arms:aw>.05?undefined:[[-38,-78,-4],[36,-76,4]]})}
 const k=pop((t+.25)/.5);if(k>0)tr(540,345,k,0,()=>{txt('The last time',0,-48,104);txt('you were carried',0,62,104,GOLD)});
}},
{s:S(1)-.3,f(t){const a=P(t,w(1,'you')-.25,.25),b=P(t,w(1,'them')-.3,.25);ground(G);
 const kA=lerp(1,b?.25:1,b),pA=lerp(1,.25,a*(1-b));
 for(const [cx,k] of[[310,a*(1-b)],[740,b]]){at(k*.22,()=>{x.beginPath();x.moveTo(cx-70,150);x.lineTo(cx+70,150);x.lineTo(cx+235,G);x.lineTo(cx-235,G);x.closePath();fl('#ffe7b4')})}
 at(kA,()=>{ch(310,G,345,{t,look:.7,lookY:1,eyes:'down',mouth:'smile',arms:[[-30,-34],[42,-30]]});
  const cs=['#4a5a96','#d8604f','#FFC861'];for(let i=0;i<3;i++){const q=i<2?1:P(t,S(1)+.5,.4);at(q,()=>{rr(440,G-62*(i+1)-(1-q)*70,58,58,10);fl(cs[i]);st(INK,4)})}});
 at(pA,()=>{ch(740,G,620,{parent:1,c:PAR,t,flip:1,ph:2,look:.4,lookY:1,eyes:'down',arms:[[-30,-34],[27,-50,14]],front(){tr(29,-56,1,.1,()=>{rr(-7,-8,14,14,3);fl('#d8604f');st(INK,2);x.beginPath();x.arc(9,-1,4,-1.4,1.4);st('#d8604f',2.5)})}});
  for(let i=0;i<2;i++){x.beginPath();for(let j=0;j<14;j++){const yy=G-400-j*9-((t*20)%12);x[j?'lineTo':'moveTo'](545+i*24+Math.sin(j*.6+t*3)*8,yy)}st('rgba(255,255,255,.25)',5)}});
}},
{s:S(2)-.3,f(t){const c=w(2,'you')-.15;if(t<c){ // calendar
  const k=pop((t-S(2)+.3)/.45);tr(540,790,k,Math.sin(t*2)*.02,()=>{rr(-230,-240,460,500,40);fl(WHITE);rr(-230,-240,460,130,[40,40,0,0]);fl('#d8604f');for(const i of[-110,110]){x.beginPath();x.moveTo(i,-275);x.lineTo(i,-205);st(LINE,18)}txt('just a',0,-30,64,'#7b7f95');txt('Tuesday',0,80,104,'#1a1b28')});return}
 const stop=w(2,'stop')+.1,q=Math.max(0,Math.min(t,stop)-c),D=stop-c,dist=900*(q-q*q/(2*D)*(1))*1;const tot=900*D/2,mv=t<stop;
 stars(t,.8,500);moon(820,330,62);
 for(let i=0;i<6;i++)streetlight(300+i*620-dist*.9,1);
 house(1010+(tot-dist)*.9,G,.95,1,0);ground(G,.6);
 const li=1-P(t,stop,.15);car(410,G,.98,t,{move:mv,lights:li,rot:dist/50,
  kid(){kidHead(-95,-95,185,{t,still:!mv,rot:.16,eyes:'closed',mouth:'flat',glow:0,blush:1})},driver(){kidHead(75,-60,230,{parent:1,c:PAR,t,look:.8,glow:0})}});
}},
{s:S(3)-.25,f(t){ // window close-up
 const a=w(3,'awake')-.35,b=w(3,'closed')-.3,n=w(3,'knew');
 rr(110,420,860,800,110);fl('#262d4d');x.save();x.clip();
 glow(860,560,520,.4);
 const pk=t>a&&t<b;ch(520,1520,980,{t,still:0,noArms:1,noLegs:1,rot:.09,eyes:pk?'peek':'closed',mouth:t>n?'smile':'flat',blush:1,look:pk?.35:0});
 at(.10,()=>{x.beginPath();x.moveTo(250,420);x.lineTo(430,420);x.lineTo(130,1220);x.lineTo(-50,1220);fl('#fff')});
 // shadow of parent approaching
 at(P(t,n-.2,1)*.55,()=>{x.beginPath();x.ellipse(1010-P(t,n-.2,1.6)*70,980,150,330,0,0,7);fl('#05060c')});x.restore();
 rr(110,420,860,800,110);st(LINE,11);
 if(t<a){for(let i=0;i<3;i++){const q=((t*.5+i/3)%1);at(Math.sin(q*3.14)*.9,()=>txt('z',760+q*90,640-q*190,56+q*46))}}
 if(pk){const k=pop((t-a)/.3);tr(560,330,k,0,()=>txt('(awake)',0,0,70,GOLD))}
}},
{s:S(4)-.3,f(t){const sh=w(4,'a')-.12,co=w(4,'cold')-.12,wa=w(4,'then')-.05;
 if(t<sh){const k=P(t,S(4)-.1,.6);glow(540,900,620,.28*k);ch(540,1180,560,{t,eyes:'closed',mouth:'smile',blush:1,rot:.06,noLegs:1});
  for(const s of[-1,1]){x.beginPath();x.moveTo(540+s*620,1080);x.quadraticCurveTo(540+s*(520-150*k),1180,540+s*(620-480*k),1000);st(INK,96);x.beginPath();x.moveTo(540+s*620,1080);x.quadraticCurveTo(540+s*(520-150*k),1180,540+s*(620-480*k),1000);st(PAR,80)}
 }else if(t<co){const z=1+.05*P(t,sh,1.2);glow(600,760,640,.36);tr(540,1220,z,0,()=>carry(-120,40,1060,{t}))}
 else if(t<wa){const q=(t-co);stars(t,1,700);moon(230,360,60);ground(G,.6);
  for(let i=0;i<40;i++){const yy=(rnd(i)*1100+t*(70+60*rnd(i+3)))%1000+200,xx=(rnd(i+50)*W+Math.sin(t+i)*30+W-q*60)%W;x.beginPath();x.arc(xx,yy,3+3*rnd(i+9),0,7);fl('rgba(215,228,255,.65)')}
  carry(330+q*150,G,620,{t,walk:1});
  for(let i=0;i<3;i++){const p=(t*.8+i/3)%1;at((1-p)*.35,()=>{x.beginPath();x.arc(430+q*150+p*90,G-530-p*50,12+p*26,0,7);fl('#cfdcff')})}
 }else{const q=t-wa,k=P(t,wa,.4);x.fillStyle=`rgba(120,72,20,${.38*k})`;x.fillRect(0,0,W,H);glow(540,430,900,.55*k);
  x.beginPath();x.moveTo(540,0);x.lineTo(540,330);st(LINE,5);x.beginPath();x.moveTo(460,410);x.quadraticCurveTo(540,280,620,410);x.closePath();fl(GOLD);st(LINE,5);
  for(const [a,b,c,d] of[[120,560,130,160],[800,500,150,190]]){rr(a,b,c,d,8);fl('#2b2430');st('rgba(233,231,224,.6)',5)}
  tr(185,695,.62,0,()=>ch(0,20,190,{parent:1,c:PAR,glow:0,still:1}));tr(875,680,.72,0,()=>ch(0,0,190,{glow:0,still:1,mouth:'smile'}));
  rr(90,G,900,14,7);fl('#a06a3a');carry(300+q*150,G,620,{t,walk:1})}
}},
{s:S(5)-.3,f(t){const e=S(6)-.5,o=1-P(t,e-.75,.5),m=w(5,'woke')-.1,mor=P(t,m,.5)*0;
 lamp(850,G-0,o);rr(120,430,230,260,14);fl('#1a2040');st('rgba(233,231,224,.7)',6);x.save();x.clip();moon(250,540,42);x.restore();x.beginPath();x.moveTo(235,430);x.lineTo(235,690);st('rgba(233,231,224,.5)',4);
 ground(G);bed(440,G,()=>{ch(385,G-133,250,{t,rot:-1.45,eyes:'closed',mouth:'smile',blush:1,noArms:1,noLegs:1,glow:.4})});
 const ap=P(t,S(5)+1.5,1.1);at(1-ap,()=>ch(680+ap*230,G,600,{parent:1,c:PAR,t,flip:ap<.05,walk:ap>.05,look:.6,lookY:.6,mouth:'smile',arms:ap<.05?[[-30,-34],[40,-36]]:undefined}));
}},
{s:S(6)-.25,f(t){const hv=w(6,'little',1)-.2;
 if(t<hv){const tall=w(6,'tall'),k=P(t,S(6)+.6,tall-S(6)-.3);rr(720,430,60,G-430,8);fl('#2b3050');st(LINE,5);
  const mk=[345,400,455,520];mk.forEach((m,i)=>{const a=cl((lerp(345,520,k)-m+6)/20);at(a,()=>{x.beginPath();x.moveTo(700,G-m);x.lineTo(800,G-m);st(i===3?'#ff8d73':GOLD,8);txt(['4','5','6','7'][i],845,G-m,54,i===3?'#ff8d73':GOLD)})});
  ground(G);ch(560,G,lerp(345,520,k),{t,mouth:k>.9?'smile':'flat',eyes:'up',look:.3});
 }else{const q=t-hv,l=Math.min(P(q,.15,.4),1-P(q,1.25,.25)),sk=Math.sin(t*38)*4*l;ground(G);
  ch(430+sk,G,620,{parent:1,c:PAR,t,rot:-.06*l,look:.5,eyes:l>.4?'closed':'open',mouth:l>.4?'strain':'flat',brow:l>.4?-1:0,noArms:1});
  ch(625+sk,G-46*l,500,{t,look:-.5,mouth:'o',brow:1,eyes:'open'});
  tr(430+sk,G,6.2,-.06*l,()=>{arm(20,-55,46,-32,PAR,-3,11);arm(-22,-55,20,-26,PAR,-8,11)});
  if(l>.4)for(let i=0;i<3;i++){const a=-2.3+i*.5;x.beginPath();x.moveTo(430+Math.cos(a)*200,G-540+Math.sin(a)*170);x.lineTo(430+Math.cos(a)*245,G-540+Math.sin(a)*215);st('#9ec5ff',9)}}
}},
{s:S(7)-.25,f(t){const tp=w(7,'tapped'),hey=w(7,'hey')-.1;stars(t,.7,420);moon(220,330,56);
 rr(130,470,700,750,80);fl('#262d4d');x.save();x.clip();const ta=Math.max(0,Math.sin((t-tp)*13))*(t>tp&&t<tp+1?1:0);
 ch(400,1390,820,{t,noArms:1,noLegs:1,rot:.08-.08*P(t,hey,.3)+ta*.015,eyes:t>hey+.1?'open':'closed',look:t>hey+.1?.6:0,mouth:'flat',blush:1});x.restore();rr(130,470,700,750,80);st(LINE,10);
 const k=P(t,S(7)+.1,.6);const hx=lerp(1300,625,k)+0-ta*26;for(const [c,z] of[[INK,92],[PAR,76]]){x.beginPath();x.moveTo(1240,1230);x.quadraticCurveTo(hx+300,1200,hx,1010+ta*8);st(c,z)}
 if(t>hey){bubble(700,360,"Hey. We're home.",{k:pop((t-hey)/.35),sz:62,tail:170,tdx:40})}
}},
{s:S(8)-.3,f(t){const e=S(8)-.3,q=P(t,e,2.35),off=P(t,S(9)-.95,.12);stars(t,.7,500);moon(230,330,56);
 house(690,G,1.35,1-off,(1-P(t,e+2.35,.2)));ground(G,.6);
 at(1-P(t,e+2.1,.25),()=>ch(lerp(170,690,q),G-4,lerp(430,200,P(t,e+1.1,1.2)),{t,walk:1,look:.6,mouth:'flat',glow:.5}));
}},
{s:S(9)-.3,f(t){const g=w(9,'no')-.1,p=w(9,'no',1)-.1;ground(G,.35);
 if(t<g){const a=1-.6*P(t,S(9),.8);at(a,()=>ch(540,G,430,{t,glow:.35,look:0,mouth:'flat'}))}
 else if(t<p){ch(330,G,430,{t,look:.5,glow:.35});ch(760,G,620,{parent:1,c:PAR,t,flip:1,look:.4,glow:.35});const k=1-P(t,g+.35,.6);at(k,()=>bubble(540,460-(1-k)*50,'Goodbye?',{sz:66,tail:-90,tdx:-20}))}
 else{const k=pop((t-p)/.35);tr(540,790,k,-.05,()=>{x.beginPath();x.rect(-280,-330,560,660);fl(WHITE);x.beginPath();x.rect(-240,-290,480,470);fl('#12131f');
  x.setLineDash([14,18]);x.beginPath();x.arc(-55,-90,62,0,7);st('rgba(255,200,97,.55)',5);x.setLineDash([14,18]);x.beginPath();x.moveTo(-135,175);x.quadraticCurveTo(-130,-20,-55,-24);x.quadraticCurveTo(20,-20,30,175);st('rgba(255,200,97,.55)',5);x.beginPath();x.arc(70,-62,42,0,7);st('rgba(255,200,97,.55)',5);x.beginPath();x.moveTo(35,-15);x.quadraticCurveTo(120,-20,118,95);x.lineTo(30,95);st('rgba(255,200,97,.55)',5);x.setLineDash([]);txt('no photo',0,252,58,'#8b8fa5')})}
}},
{s:S(10)-.3,f(t){const b=w(10,'but')-.15;if(t<b){glow(540,800,620,.2);
  [['first step',290,640,-.06],['first word',790,640,.05],['first bike',540,1040,-.02]].forEach(([n,cx,cy,r],i)=>{const k=pop((t-S(10)-i*.55+.1)/.4);if(k>0)tr(cx,cy,k*.98,r+Math.sin(t*1.5+i)*.012,()=>{glow(0,0,330,.35);rr(-190,-180,380,370,10);fl(WHITE);rr(-165,-155,330,250,4);fl('#232842');x.save();x.clip();
   if(i===0)ch(0,88,190,{t,walk:1,mouth:'smile',blush:1,arms:[[-42,-62],[42,-62]]});
   if(i===1){ch(-50,88,190,{t,mouth:Math.sin(t*9)>0?'o':'smile',blush:1});bubble(75,-85,'mama',{sz:34,tail:-30,tdx:-20})}
   if(i===2){for(const q of[-62,62]){x.beginPath();x.arc(q,55,36,0,7);st(LINE,6)}x.beginPath();x.moveTo(-62,55);x.lineTo(-15,5);x.lineTo(45,5);x.lineTo(5,55);x.closePath();st('#d8604f',7);x.beginPath();x.moveTo(62,55);x.lineTo(42,-18);x.lineTo(62,-24);st('#d8604f',7);ch(-14,20,150,{t,mouth:'smile',blush:1,noLegs:1,arms:[[-26,-34],[38,-30]]})}
   x.restore();txt(n,0,143,44,'#1a1b28')})})}
 else{const ls=w(10,'last')-.05,an=w(10,'any')-.1;for(let i=0;i<35;i++){const c=i%7,r=(i/7)|0,cx=180+c*120,cy=560+r*120,k=pop((t-b-(c+r)*.03)/.3);if(k<=0)continue;tr(cx,cy,k,0,()=>{const hot=i===16?P(t,ls,.3)*(1-P(t,an,.7)):0;if(hot)glow(0,0,190,.8*hot);rr(-50,-50,100,100,18);fl('#232842');if(hot)fl(`rgba(255,200,97,${hot})`);st('rgba(233,231,224,.45)',4);txt(String(i+1>31?i-30:i+1),0,3,40,hot>.5?'#1a1b28':'rgba(246,244,238,.6)')})}}
}},
{s:S(11)-.3,f(t){const f=P(t,w(11,'finding'),.6);ground(G,.4);glow(540,G-200,520,.10+.16*f);ch(540,G,600,{t,glow:.2+.7*f,eyes:f>.3?'open':'down',mouth:f>.3?'o':'flat',brow:f>.3?1:0,lookY:f>.3?0:1,arms:[[-30,-34],[lerp(31,6,f),lerp(-34,-40,f),12]]});
}},
{s:S(12)-.35,f(t){const j=w(12,'just')-.4,em=w(12,'arms')-.5;glow(540,850,560,.14);ground(G,.45);
 const hold=P(t,j-.3,.7);
 ch(500,G,600,{parent:1,c:'#b9bfd2',t,glasses:1,look:hold>.3?.5:0,lookY:hold>.3?1:0,eyes:hold>.3?'down':'open',mouth:t>em?'sad':'flat',brow:t>em?1:0,glow:.7-.4*P(t,em,.8),
  arms:hold>.02?[[lerp(-31,24,hold),lerp(-34,-38,hold),-6*hold],[lerp(31,14,hold),lerp(-34,-28,hold),14]]:undefined});
 if(t<j){const k=pop((t-S(12)-.6)/.35);if(k>0)tr(700,480,k,0,()=>{x.beginPath();x.ellipse(0,0,120,95,0,0,7);fl(INK);st(LINE,5);txt('?',0,4,110)});for(const [a,b,r] of[[625,590,16],[600,630,9]])at(k,()=>{x.beginPath();x.arc(a,b,r,0,7);st(LINE,4)})}
 // memory of child dissolves into sparks
 const va=hold*(1-P(t,em-.1,1));at(va*.75,()=>{x.save();x.setLineDash([12,16]);x.lineDashOffset=-t*20;tr(640,G-215,3.3,-.18,()=>{x.beginPath();x.moveTo(-23,-76);x.bezierCurveTo(-23,-107,23,-107,23,-76);x.bezierCurveTo(23,-60,29,-42,29,-20);x.quadraticCurveTo(29,-11,20,-11);x.lineTo(-20,-11);x.quadraticCurveTo(-29,-11,-29,-20);x.bezierCurveTo(-29,-42,-23,-60,-23,-76);x.setLineDash([4,5]);st(GOLD,2);x.setLineDash([])});x.restore()});
 const d=t-em;if(d>0)for(let i=0;i<26;i++){const l=cl(d/2-rnd(i)*.25);at((1-l)*(l>0?1:0),()=>{x.beginPath();x.arc(565+rnd(i+5)*160+Math.sin(d*2+i)*16,G-250-rnd(i+9)*280-l*260,4+rnd(i+2)*5,0,7);fl(GOLD)})}
}},
{s:S(13)-.35,f(t){const k=pop((t-S(13)+.35)/.5),wr=w(13,'three')-.1,snd=S(14)-.12,rp=TL.lines[14].e+1.35,dots=TL.lines[14].e+.55;
 const wm=P(t,snd,.6),w2=P(t,rp,.8);glow(540,800,900,.12+.25*wm+.2*w2);
 tr(540,800,k,0,()=>{rr(-330,-480,660,980,80);fl('#10121e');st(LINE,10);rr(-70,-452,140,26,13);fl('#2a2e44');
 // header
 x.save();x.beginPath();x.arc(0,-345,58,0,7);fl('#2a3050');x.clip();ch(0,-262,150,{parent:1,c:PAR,t,noArms:1,noLegs:1,mouth:'smile',glow:0,glasses:1});x.restore();txt('home',0,-252,42,'#aab0c8');
 x.beginPath();x.moveTo(-330,-210);x.lineTo(330,-210);st('rgba(233,231,224,.18)',3);
 // composer
 if(t<snd){rr(-285,370,570,88,44);fl('#1f2336');const n=t<wr?0:3;if(!n){if((t*2|0)%2)rr(-245,392,5,44,2),fl(GOLD)}else for(let i=0;i<3;i++)at(pop((t-wr-i*.16)/.25),()=>{rr(-240+i*165,424,140,8,4);fl(GOLD)})}
 else{const q=pop((t-snd)/.4);tr(285,30,q,0,()=>{rr(-480,-75,480,150,56);glow(-240,0,430,.35);rr(-480,-75,480,150,56);fl(GOLD);txt('I was awake.',-240,4,64,'#1a1b28')})}
 if(t>dots&&t<rp){rr(-285,170,170,96,48);fl('#2a3050');for(let i=0;i<3;i++){x.beginPath();x.arc(-240+i*40,218+Math.sin(t*8-i)*6,10,0,7);fl('#aab0c8')}}
 if(t>rp){const q=pop((t-rp)/.4);tr(-285,245,q,0,()=>{rr(0,-75,300,150,56);fl(PAR);txt('I know.',150,4,64,'#1a1b28')})}
 })
}}];}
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
