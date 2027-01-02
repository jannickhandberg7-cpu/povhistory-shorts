const CORAL='#F2A08C',TEAL='#8AD6C6',VIO='#BBA6F2';
const FR=[{c:CORAL,head:'spikes'},{c:TEAL,head:'none'},{c:VIO,head:'bun'}];
function friend(i,px,py,h,o={}){ch(px,py,h,{c:FR[i].c,head:FR[i].head,ph:i+1,...o})}
function skyline(t,a=1){at(a,()=>{for(let i=0;i<9;i++){const bw=100+rnd(i)*50,bh=220+rnd(i+20)*330,bx=i*128-30;x.fillStyle='#12152a';x.fillRect(bx,G-bh,bw,bh);for(let r=0;r<bh/52-1;r++)for(let c=0;c<3;c++){if(rnd(i*31+r*7+c)>.72){x.fillStyle=`rgba(255,200,97,${.22+.08*Math.sin(t+i+r)})`;x.fillRect(bx+16+c*32,G-bh+22+r*52,16,22)}}}})}
function phone(cx,cy,s,r,f){tr(cx,cy,s,r,()=>{rr(-300,-470,600,940,76);fl('#10121e');st(LINE,10);rr(-64,-444,128,24,12);fl('#2a2e44');f&&f()})}
function msg(y,s,right,k,bg,tc='#1a1b28',sz=54){if(k<=0)return;x.font=`900 ${sz}px Nun`;const mw=x.measureText(s).width+sz*1.3,mh=sz*2.1,e=right?268:-268;tr(e,y,k,0,()=>{rr(right?-mw:0,-mh/2,mw,mh,mh*.42);fl(bg);txt(s,right?-mw/2:mw/2,3,sz,tc)})}
function head(i,name,sub,sc){x.save();x.beginPath();x.arc(0,-340,54,0,7);fl('#2a3050');x.clip();i<0?ch(0,-262,140,{noArms:1,noLegs:1,glow:0}):friend(i,0,-262,140,{noArms:1,noLegs:1,glow:0,mouth:'smile'});x.restore();txt(name,0,-256,40);if(sub)txt(sub,0,-212,32,sc||'#8b90aa');x.beginPath();x.moveTo(-300,-180);x.lineTo(300,-180);st('rgba(233,231,224,.18)',3)}
function inBed(t,o={}){rr(120,400,230,260,14);fl('#1a2040');st('rgba(233,231,224,.7)',6);x.save();x.clip();moon(250,510,42);x.restore();ground(G);
 bed(540,G,()=>ch(465,G-128,300,{t,rot:-1.42,noArms:1,noLegs:1,...o.k}));
 if(o.ph!==undefined){const g=o.ph;glow(560,G-260,330,.35*g,'150,185,255');tr(575,G-235+Math.sin(t*2.2)*5,1,-.12,()=>{rr(-36,-62,72,124,14);fl(g>.05?`rgba(190,212,255,${.25+.75*g})`:'#1c2036');st(LINE,5)});arm(500,G-165,556,G-215,WHITE,-4,34)}}
function build(){SC=[
{s:0,f(t){ // friends leaving
 const go=P(t,w(0,'get')-.2,3);skyline(t,.9);ground(G);
 const sp=w(0,'this')-.1,cl2=P(t,sp,.5);
 friend(0,lerp(210,-160,go),G,380,{t,walk:go>0&&go<1,look:go?-.6:.6,mouth:'smile',arms:[[-31,-34],[40,-82+Math.sin(t*9)*5,4]]});
 friend(2,lerp(790,1060,go),G,360,{t,walk:go>0&&go<1,look:go?.6:-.6,mouth:'smile'});
 friend(1,lerp(960,1330,go),G,410,{t,walk:go>0&&go<1,look:go?.6:-.6,mouth:'smile',arms:[[-31,-34],[36,-82+Math.sin(t*9+1)*5,4]]});
 glow(500,G-200,560,.10+.22*cl2);
 ch(500,G,470+70*cl2,{t,look:.2*Math.sin(t*2)*(1-cl2),mouth:t<sp&&Math.sin(t*16)>0?'o':'smile',blush:1,arms:[[-31,-34],[38,-78+Math.sin(t*8)*5*(1-go),4]]});
 const k=pop((t+.3)/.5);tr(540,390,k,0,()=>{rr(-430,-150,860,290,90);fl(WHITE);x.beginPath();x.moveTo(-90,130);x.lineTo(-50,215);x.lineTo(10,130);x.closePath();fl(WHITE);txt('text me when',0,-58,102,'#1a1b28');txt('you get home',0,54,102,'#C47A12')});
}},
{s:S(1)-.25,f(t){glow(540,900,620,.16);ground(G);const n=P(t,w(1,'nothing')-.25,.3);
 ch(540,G,640,{t,eyes:n>.5?'closed':'open',look:-.5*n,mouth:'smile',blush:1,arms:[[lerp(-31,-44,n),lerp(-34,-58,n),-2],[lerp(31,44,n),lerp(-34,-58,n),2]]});
 const k=pop((t-S(1)-.25)/.35);if(k>0)bubble(690,400,'no big deal',{k,sz:62,tail:-110,tdx:-30});
}},
{s:S(2)-.25,f(t){inBed(t,{ph:.85+.1*Math.sin(t*3),k:{eyes:'open',look:0,mouth:'flat',lookY:1}});
 const q=w(2,'waiting')-.2;if(t>q)for(let i=0;i<3;i++)at(pop((t-q-i*.22)/.3),()=>{x.beginPath();x.arc(490+i*80,560+Math.sin(t*5-i)*12,22,0,7);fl('#bcd0ff')});
}},
{s:S(3)-.2,f(t){const A=[w(3,'home')-.12,w(3,'home',1)-.12,w(3,'answered')-.2];stars(t,.8,420);
 [[250,760,0],[790,760,1],[520,G,2]].forEach(([hx,hy,i])=>{const on=i<2?P(t,A[i],.2):0;x.beginPath();x.moveTo(hx-210,hy);x.lineTo(hx+210,hy);st('rgba(233,231,224,.5)',5);
  house(hx,hy,i<2?.92:1,on,on);if(i<2&&on>0){tr(hx+4,hy-2,pop((t-A[i])/.4),0,()=>friend(i,0,0,185,{t,mouth:'smile',eyes:'closed'}));tr(hx+150,hy-350,pop((t-A[i]-.1)/.35),0,()=>{x.beginPath();x.arc(0,0,42,0,7);fl(FR[i].c);x.beginPath();x.moveTo(-17,1);x.lineTo(-4,14);x.lineTo(19,-13);st('#1a1b28',9)})}
  if(i===2&&t>w(3,'one',1)-.1){const k=pop((t-w(3,'one',1)+.1)/.35);tr(hx+215,hy-330,k,0,()=>{rr(-88,-46,176,92,46);fl(VIO);for(let j=0;j<3;j++){x.beginPath();x.arc(-40+j*40,Math.sin(t*6-j)*7,10,0,7);fl('#1a1b28')}})}});
}},
{s:S(4)-.25,f(t){const c=w(4,'call')-.6,an=w(4,'annoying')-.75;glow(540,800,760,.13,'150,170,255');
 phone(540,790,1,0,()=>{head(2,'bestie','last online 00:47',t<c?GOLD:'#8b90aa');
  if(t<c){const z=.5+.5*Math.sin(t*6);rr(-165,-236,330,48,24);st(`rgba(255,200,97,${.4+.6*z})`,4)}
  msg(-90,'text me when',true,1,GOLD);msg(40,'you get home',true,1,GOLD);txt('Delivered',262,122,32,'#8b90aa','right');
  const k=pop((t-c)/.3);if(k>0)tr(0,290,k,0,()=>{const no=P(t,c+.45,.3);x.beginPath();x.arc(0,0,82,0,7);fl(no>.5?'#2a3050':'#58c98a');tr(0,0,1.25,2.36,()=>{x.beginPath();x.moveTo(-30,8);x.quadraticCurveTo(0,-22,30,8);st(WHITE,17);x.beginPath();x.moveTo(-31,9);x.lineTo(-29,17);x.moveTo(31,9);x.lineTo(29,17);st(WHITE,18)});
   if(no>0){x.beginPath();x.moveTo(-62*no,-62*no);x.lineTo(62*no,62*no);st('#ff7f6b',13)}})});
 if(t>an){const k=pop((t-an)/.35);tr(850,1150,k,0,()=>ch(0,70,330,{t,look:-.8,brow:1,mouth:'sad',arms:[[-12,-62,-10],[12,-62,10]]}))}
}},
{s:S(5)-.25,f(t){inBed(t,{ph:.25,k:{eyes:Math.floor(t*1.4)%3===2?'closed':'open',look:Math.sin(t*2)*.8,mouth:'flat',brow:1}});
 const m=12+Math.floor(P(t,S(5),1.7)*19);txt(`1:${String(m).padStart(2,'0')}`,640,560,190,'#aebcf0');
}},
{s:S(6)-.35,f(t){const hm=w(6,'home')-.12,re=w(6,'whole')-.15;
 if(t<re){glow(540,800,800,.1+.4*P(t,hm,.4));const sh=t>hm&&t<hm+.35?Math.sin(t*90)*7:0;phone(540+sh,790,1,0,()=>{txt('1:31',0,-250,150,'#e8ebf7');
   const k=pop((t-hm)/.35);if(k>0)tr(0,20,k,0,()=>{rr(-262,-88,524,176,44);fl(WHITE);x.save();x.beginPath();x.arc(-182,0,54,0,7);fl('#2a3050');x.clip();friend(2,-182,78,140,{noArms:1,noLegs:1,glow:0,mouth:'smile',t});x.restore();txt('home',-98,3,84,'#1a1b28','left')})})}
 else{const k=P(t,re,.9);x.fillStyle=`rgba(120,72,20,${.22*k})`;x.fillRect(0,0,W,H);glow(540,900,900,.5*k);for(let i=0;i<18;i++){const l=((t-re)*.45+rnd(i))%1;at((1-l)*.7*k,()=>{x.beginPath();x.arc(140+rnd(i+4)*800,G-l*700,5+rnd(i)*6,0,7);fl(GOLD)})}
  ground(G);ch(540,G+14*k,640-22*k,{t,fat:3*k,eyes:'closed',mouth:k>.4?'smile':'o',blush:1,glow:.5+.5*k,arms:[[-33,-30+4*k],[33,-30+4*k]]})}
}},
{s:S(7)-.25,f(t){ground(G);friend(0,210,G,430,{t,look:.8,mouth:Math.sin(t*15)>0?'o':'flat'});friend(1,880,G,460,{t,look:-.8,eyes:'up',mouth:'flat'});ch(545,G,500,{t,look:0,eyes:'down',mouth:'flat',glow:.4});
 const a=pop((t-S(7)-.2)/.35),b=pop((t-w(7,'worry')+.1)/.35);if(a>0)bubble(330,520,'relax...',{k:a,sz:64,tail:-70});if(b>0)bubble(740,360,'so dramatic',{k:b,sz:64,tail:120,tdx:30});
}},
{s:S(8)-.2,f(t){const c=w(8,"counting")-.45;glow(540,850,650,.12+.15*P(t,c,.5));ground(G);
 [[190,0],[410,1],[890,2]].forEach(([px,i],j)=>{friend(i,px,G,380,{t,mouth:'smile',eyes:t>c+j*.27?'closed':'open'});const k=pop((t-c-j*.27)/.3);if(k>0)tr(px,G-520,k,0,()=>{x.beginPath();x.arc(0,0,72,0,7);fl(FR[i].c);txt(String(j+1),0,5,96,'#1a1b28')})});
 ch(650,G,450,{t,look:t<c+.25?-.8:t<c+.5?-.4:.8,mouth:'smile',blush:1});
}},
{s:S(9)-.3,f(t){const ch1=w(9,'without')-.1,k=pop((t-w(9,'i')+.1)/.35),q=P(t,ch1,.3),k2=pop((t-ch1-.15)/.4);glow(540,900,700,.3);ground(G);
 ch(540,G,560,{t,mouth:'smile',eyes:q>.5?'closed':'open',blush:1,look:q>.5?.4:0,arms:[[-8,-40,-12],[8,-40,12]]});
 if(k>0&&q<1)at(1-q,()=>tr(540,430,k*(1-.5*q),0,()=>{rr(-330,-105,660,210,90);fl('#ff8f7d');txt('I love you',0,6,124,WHITE)}));
 if(k2>0)tr(540,430,k2,0,()=>{rr(-430,-140,860,270,90);fl(WHITE);x.beginPath();x.moveTo(-40,120);x.lineTo(0,195);x.lineTo(50,120);x.closePath();fl(WHITE);txt('text me when',0,-54,96,'#1a1b28');txt('you get home',0,52,96,'#C47A12')});
}},
{s:S(10)-.3,f(t){const q=t-S(10)+.3;stars(t,.7,480);moon(240,350,56);skyline(t,.5);for(let i=0;i<3;i++)streetlight(420+i*520-q*70,1);ground(G,.6);ch(430+q*60,G,440,{t,walk:1,look:.5,mouth:'flat',glow:.5})}},
{s:S(11)-.3,f(t){const on=P(t,S(11)+1.0,.1);glow(540,800,600,.1*(1-on),'150,170,255');phone(540,790,1,0,()=>{at(1-.75*on,()=>{txt('1:52',0,-250,150,'#e8ebf7');txt('No new messages',0,-120,52,'#8b90aa')})});
 at(1-.5*on,()=>ch(540,1290,430,{t,noLegs:1,eyes:'down',mouth:'flat',glow:.35-.2*on,arms:[[-31,-34],[31,-34]]}));
}},
{s:S(12)-.35,f(t){const as=w(12,'ask')-.15;glow(540,850,700,.18);ground(G);
 const a=lerp(0,1,P(t,as,.7));friend(0,170,G,400,{t,look:.8,mouth:'smile'});friend(1,370,G,430,{t,look:.8,mouth:'smile',eyes:'open'});friend(2,lerp(990,880,a),G,390,{t,look:-.8,mouth:'smile',walk:a>0&&a<1});
 ch(630,G,470,{t,look:a>.5?.7:0,glow:.3+.3*a,mouth:'flat'});
 const k=pop((t-w(12,'this')+.1)/.35);if(k>0)tr(640,480,k,Math.sin(t*3)*.04,()=>{rr(-190,-62,380,124,62);fl(GOLD);txt('this is you',0,4,62,'#1a1b28')});
}},
{s:S(13)-.3,f(t){const r=TL.lines[13].e+.75,k=P(t,S(13),.5),k3=P(t,r,.7);x.fillStyle=`rgba(120,72,20,${.25*k3})`;x.fillRect(0,0,W,H);glow(540,820,900,.2+.35*k3);
 phone(540,790,1,0,()=>{head(2,'the group','4 people');msg(-70,'did you get home?',false,pop((t-S(13)+.05)/.35),VIO);msg(65,'did you??',false,pop((t-S(13)-.75)/.35),CORAL);msg(205,'I am now.',true,pop((t-r)/.4),GOLD,'#1a1b28',64)});
 const e=pop((t-S(13)-.25)/.5);if(e>0)tr(925,1335,e,0,()=>ch(0,0,290,{t,look:-.7,eyes:k3>.4?'closed':'open',mouth:k3>.4?'smile':'o',blush:1,glow:.4+.6*k3}));
}}];}
