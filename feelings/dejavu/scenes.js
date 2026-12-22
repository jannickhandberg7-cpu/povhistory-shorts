// Style A: small white people, black room, one amber accent
const AM='#FFC24A',WH='#FFFFFF',GR='#8A8A92',BK='#0B0B0D',F='Inter';
function T(s,a,b,sz,c=WH,al='center',wt=800,sp=0){x.font=`${wt} ${sz}px ${F}`;x.letterSpacing=sp+'px';x.textAlign=al;x.textBaseline='middle';x.fillStyle=c;x.fillText(s,a,b);x.letterSpacing='0px'}
function L(p,c=WH,wd=5,close){x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]));if(close)x.closePath();st(c,wd)}
function pill(s,a,b,o={}){const sz=o.sz||34,k=o.k===undefined?1:o.k;if(k<=0)return;x.font=`800 ${sz}px ${F}`;x.letterSpacing='3px';const pw=x.measureText(s).width+sz*1.5;x.letterSpacing='0px';tr(a,b,k,0,()=>{rr(-pw/2,-sz,pw,sz*2,sz);fl(o.line?BK:(o.c||WH));if(o.line)st(o.c||WH,4);T(s,1,2,sz,o.line?(o.c||WH):BK,'center',800,3)})}
function say(s,a,b,o={}){const sz=o.sz||44,k=o.k===undefined?1:o.k;if(k<=0)return;x.font=`800 ${sz}px ${F}`;const pw=x.measureText(s).width+sz*1.4,h=sz*2,d=o.d||0;tr(a,b,k,0,()=>{rr(-pw/2,-h/2,pw,h,26);fl(BK);st(o.c||WH,5);x.beginPath();x.moveTo(d-15,h/2-4);x.lineTo(d,h/2+22);x.lineTo(d+15,h/2-4);fl(BK);L([[d-15,h/2],[d,h/2+22],[d+15,h/2]],o.c||WH,5);T(s,0,2,sz,o.c||WH)})}
// person: feet at (px,py), h tall. lh/rh = hand positions in body units
function hum(px,py,h,o={}){const c=o.c||WH,t=o.t||0,wk=o.walk?t*7.5:null,br=Math.sin(t*2+(o.ph||0))*.35;
 tr(px,py,h/100,o.rot||0,()=>{x.scale(o.flip?-1:1,1);const le=o.lean||0;
 const limb=(a,b,m,wd,cc=c)=>{const q=()=>{x.beginPath();x.moveTo(...a);x.lineTo(...m);x.lineTo(...b)};if(o.edge!==false){q();st(BK,wd+2.2)}q();st(cc,wd)};
 for(const s of[-1,1]){let f=[s*(o.st||5.5),-3],k=[s*5,-23];if(wk!==null){const p=wk+(s>0?Math.PI:0);f=[Math.sin(p)*13,-3-Math.max(0,Math.cos(p))*6];k=[Math.sin(p)*6+3,-24]}limb([s*3.2,-44],f,k,6.6)}
 x.save();x.translate(0,br);x.transform(1,0,-le,1,-le*44,0);
 const arm=(s,p)=>{const a=[s*8.6,-71],d=Math.hypot(p[0]-a[0],p[1]-a[1]),L2=Math.max(0,17*17-d*d/4)**.5,nx=(p[1]-a[1])/(d||1),ny=-(p[0]-a[0])/(d||1),b=(p[2]||s)*1;limb(a,p,[(a[0]+p[0])/2-nx*L2*b*-1,(a[1]+p[1])/2-ny*L2*b*-1],5.8)};
 const la=o.lh||[-11,-39],ra=o.rh||[11,-39];if(o.back)arm(-1,la);
 x.beginPath();x.moveTo(-10.5,-71);x.quadraticCurveTo(-10,-77,-3,-77.5);x.lineTo(3,-77.5);x.quadraticCurveTo(10,-77,10.5,-71);x.lineTo(7,-42);x.quadraticCurveTo(0,-39.5,-7,-42);x.closePath();st(BK,3);fl(c);
 if(!o.back)arm(-1,la);arm(1,ra);
 x.beginPath();x.arc((o.hx||0),-89,9.6,0,7);st(BK,3);fl(c);
 if(o.hair){x.beginPath();x.arc((o.hx||0),-90,10.4,Math.PI*1.02,Math.PI*1.98);x.quadraticCurveTo(4,-96,-10.2,-90);fl(o.hair);x.beginPath();x.arc(-10,-86,4.6,0,7);fl(o.hair)}
 if(!o.nf){const lk=(o.look||0)*3.6+(o.hx||0),ly=(o.ly||0)*2,cl=o.eyes==='closed'||((t+(o.ph||0))%3.1)<.11;for(const s of[-1,1]){const ex=lk+s*3.2,ey=-90+ly;if(cl){x.beginPath();x.moveTo(ex-1.5,ey);x.lineTo(ex+1.5,ey);st(BK,1.1)}else{x.beginPath();x.ellipse(ex,ey,1.15,o.eyes==='wide'?2:1.5,0,0,7);fl(BK)}
   if(o.brow){x.beginPath();x.moveTo(ex-1.7,ey-3.6-(s<0?-o.brow:o.brow)*.5);x.lineTo(ex+1.7,ey-3.6-(s<0?o.brow:-o.brow)*.5);st(BK,.9)}}
  const m=o.mouth||'flat',my=-84.6+ly;x.beginPath();if(m==='smile'){x.arc(lk,my-1.4,2.3,.35,Math.PI-.35);st(BK,1)}else if(m==='o'){x.ellipse(lk,my,1.1,1.5,0,0,7);fl(BK)}else if(m==='laugh'){x.arc(lk,my-1.2,2.6,0,Math.PI);x.closePath();fl(BK)}else if(m==='sad'){x.arc(lk,my+1.8,2.1,Math.PI+.4,-.4);st(BK,1)}else{x.moveTo(lk-1.6,my);x.lineTo(lk+1.6,my);st(BK,1)}}
 x.restore()})}
const floor=(c=WH)=>L([[0,G],[W,G]],c,4);
// endless picture-in-picture. ph runs 0..1 per level
function droste(t,ph){const r=.34,fx=392,fy=742,lv=n=>{const s=Math.pow(1/r,ph-n);x.save();x.translate(fx,fy);x.scale(s,s);x.translate(-fx,-fy);
  x.beginPath();x.rect(-60,120,1200,1300);x.fillStyle=BK;x.fill();
  const g=x.createRadialGradient(500,760,40,500,760,760);g.addColorStop(0,'#242428');g.addColorStop(1,'#0B0B0D');x.fillStyle=g;x.fillRect(-60,120,1200,1300);
  L([[-60,G],[1140,G]],WH,4);
  // screen: same shape as the whole picture
  const a=fx+(-60-fx)*r,b=fy+(120-fy)*r,ww=1200*r,hh=1300*r;x.save();rr(a-16,b-16,ww+32,hh+32,20);fl(BK);st(WH,9);L([[a+ww/2,b+hh+16],[a+ww/2,G]],WH,9);L([[a+ww/2-90,G-3],[a+ww/2+90,G-3]],WH,9);x.restore();
  x.restore()};
 const who=n=>{const s=Math.pow(1/r,ph-n);x.save();x.translate(fx,fy);x.scale(s,s);x.translate(-fx,-fy);hum(810,G,560,{t:0,nf:1,back:1,rh:[13,-40]});x.restore()};
 for(let n=0;n<6;n++){lv(n);if(n)0;const s=Math.pow(1/r,ph-n);x.save();x.translate(fx,fy);x.scale(s,s);x.translate(-fx,-fy);hum(810,G,560,{t:0,nf:1,back:1});x.restore();
  // clip next level to this screen
  x.save();x.translate(fx,fy);x.scale(s*r,s*r);x.translate(-fx,-fy);x.beginPath();x.rect(-60,120,1200,1300);x.restore();x.clip()}}
function kitchen(t,q,o={}){const c=o.c||WH,ac=o.amb?AM:c;floor(c);
 // lamp
 L([[540,0],[540,470]],c,4);x.beginPath();x.moveTo(470,540);x.quadraticCurveTo(540,410,610,540);x.closePath();fl(BK);st(ac,5);if(!o.ghost)glow(540,560,520,o.amb?.42:.16,o.amb?'255,190,70':'255,255,255');
 // window and fridge
 rr(110,610,190,200,6);st(c,5);L([[205,610],[205,810]],c,4);L([[110,710],[300,710]],c,4);
 // counter
 x.fillStyle=BK;x.fillRect(640,G-215,400,215);L([[620,G-215],[1060,G-215]],c,9);L([[650,G-210],[650,G]],c,5);L([[850,G-210],[850,G]],c,4);L([[1040,G-210],[1040,G]],c,5);L([[828,G-120],[828,G-90]],c,5);L([[872,G-120],[872,G-90]],c,5);
 rr(930,G-300,70,80,8);st(c,5);L([[945,G-300],[935,G-350]],c,5);L([[972,G-300],[985,G-355]],c,5);
 if(o.people!==false){hum(330,G,520,{t,c,look:.7,mouth:o.mm||'flat',eyes:o.me,brow:o.mb,ph:1,...(o.main||{})});
  const la=q>o.l1&&q<o.l1+1.3;hum(740,G,500,{t,c:o.ghost?c:'#C9C9D0',hair:o.ghost?undefined:'#55555E',ph:2,look:-.5,mouth:la?'laugh':'smile',eyes:la?'closed':'open',rot:la?Math.sin(t*20)*.012:0,rh:[17,-46],lh:q>o.l1?[-15,-50]:[-11,-39]});
  // spoon
  const s=q-o.sp;let sy=G-245,sr=.3;if(s>0){const d=Math.min(1,s/.38);sy=lerp(G-245,G-14,d*d);sr=.3+d*4.4;if(d>=1){const b=Math.max(0,Math.sin((s-.38)*9))*Math.exp(-(s-.38)*5)*60;sy-=b}}
  tr(590,sy,1,sr,()=>{L([[0,-4],[0,34]],ac,7);x.beginPath();x.ellipse(0,-20,12,18,0,0,7);fl(ac)});
  if(s>.38&&s<.85)for(let i=0;i<5;i++){const a=-2.7+i*.55,d=40+(s-.38)*90;L([[590+Math.cos(a)*d,G-14+Math.sin(a)*d],[590+Math.cos(a)*(d+24),G-14+Math.sin(a)*(d+24)]],ac,5)}
  if(la)[['HA',850,650],['HA',930,590]].forEach(([s2,a,b],i)=>T(s2,a,b+Math.sin(t*14+i)*8,46+i*12,c))}}
function bigHead(t,f){ // profile-free head with a room inside
 x.beginPath();x.arc(540,720,400,0,7);fl('#131316');st(WH,10);L([[440,1108],[430,1220]],WH,10);L([[640,1108],[650,1220]],WH,10);x.save();x.beginPath();x.arc(540,720,395,0,7);x.clip();L([[140,980],[940,980]],WH,5);f();x.restore()}
function bell(cx,cy,s,on,t){tr(cx,cy,s,on?Math.sin(t*46)*.16:0,()=>{const c=on?AM:WH;if(on)glow(0,0,330,.6,'255,190,70');x.beginPath();x.moveTo(-62,48);x.quadraticCurveTo(-46,30,-46,-10);x.quadraticCurveTo(-44,-64,0,-66);x.quadraticCurveTo(44,-64,46,-10);x.quadraticCurveTo(46,30,62,48);x.closePath();fl(on?AM:BK);st(c,8);x.beginPath();x.arc(0,64,13,0,7);fl(c);x.beginPath();x.arc(0,-74,9,0,7);fl(c)});if(on)for(const s2 of[-1,1])for(let i=0;i<2;i++){x.beginPath();x.arc(cx,cy,(110+i*36+Math.sin(t*20)*6)*s,s2>0?-.5:Math.PI-.5,s2>0?.5:Math.PI+.5);st(AM,7)}}
function plan(cx,cy,c,dash){tr(cx,cy,1,0,()=>{x.setLineDash(dash?[14,14]:[]);x.beginPath();x.rect(-190,-230,380,460);st(c,7);x.beginPath();x.rect(-165,-205,120,80);st(c,5);x.beginPath();x.arc(80,20,62,0,7);st(c,5);x.beginPath();x.rect(-165,110,170,95);st(c,5);x.beginPath();x.moveTo(60,230);x.arc(60,230,90,-Math.PI/2,0);st(c,5);x.setLineDash([])})}
function build(){const K={l1:0,sp:0};const k0=w(2,'you\'re')-.25,la=w(2,'laughs')-.2,sp=w(2,'hits')-.2;K.l1=la-k0;K.sp=sp-k0;const DZ=.42;SC=[
{s:0,f(t){droste(t,t*DZ);const z=pop((t+.35)/.4);}},
{s:S(1)-.25,f(t){const h=w(1,'haven\'t')-.1,b=w(1,'but')-.15;floor();
 if(t<b){const k=pop((t-S(1)+.1)/.22);glow(540,760,600,.12,'255,255,255');tr(540,640,k,-.05,()=>T('NO.',0,0,330));hum(540,G,300,{t,look:Math.sin(t*3)*.6,brow:.8})}
 else{const q=P(t,b,.4);hum(540,G,620,{t,look:Math.sin((t-b)*4.2)*.9,ly:-.3,brow:1,mouth:'flat',rh:[lerp(11,11,q),lerp(-39,-86,q),1]});for(let i=0;i<3;i++){const k=pop((t-b-.2-i*.3)/.3);if(k>0)tr(300+i*240,430-(i===1?70:0)+Math.sin(t*2+i)*10,k,(i-1)*.2,()=>T('?',0,0,130+(i===1?50:0),i===1?AM:WH))}}
}},
{s:S(2)-.25,f(t){if(t<k0){const k=pop((t-S(2)+.2)/.35);glow(540,740,620,.32,'255,190,70');for(let i=4;i>=0;i--)at(i?.34-.06*i:1,()=>tr(540+i*16*k,720-i*30*k,k,0,()=>T('déjà vu',0,0,210,i?AM:WH)));at(P(t,S(2)+.3,.3),()=>T('French for “already seen”',540,900,46,GR,'center',600));return}
 kitchen(t,t-k0,K);const y=pop((t-w(2,'never')+.1)/.3);pill('FIRST TIME HERE',330,G-590,{k:y})
}},
{s:S(3)-.25,f(t){const kn=w(3,'know')-.2,li=w(3,'light')-.15,vo=w(3,'voice')-.15,nx=w(3,'even')-.1,on=P(t,kn,.25);
 const q=K.sp+.55+Math.max(0,t-S(3))*.12;
 if(on>0)for(let i=3;i>0;i--)at(on*(.42-.1*i),()=>{x.save();x.translate(540,760);x.scale(1+.07*i*on,1+.07*i*on);x.translate(-540+Math.sin(t*1.5+i)*9,-760);kitchen(t,q,{...K,c:AM,ghost:1});x.restore()});
 kitchen(t,q,{...K,amb:on>.5,me:'wide',mb:on?1.2:0,mm:on>.3?'o':'flat'});
 pill('THIS LIGHT',540,345,{k:pop((t-li)/.3)*(1-P(t,nx-.15,.15)),c:AM});pill('THAT VOICE',800,G-600,{k:pop((t-vo)/.3),c:AM});
 const k=pop((t-nx)/.4);if(k>0){for(const [a,b,r] of[[330,640,10],[310,600,16]])at(k,()=>{x.beginPath();x.arc(a,b,r,0,7);fl(BK);st(AM,5)});tr(270,440,k,0,()=>{rr(-190,-115,380,230,60);fl(BK);x.setLineDash([12,12]);st(AM,6);x.setLineDash([]);T('and next...',0,-48,42,AM);const d=(t*1.1)%1;tr(0,-5+d*70,.9,d*1.4,()=>{x.beginPath();x.moveTo(-20,-24);x.lineTo(20,-24);x.lineTo(14,24);x.lineTo(-14,24);x.closePath();st(AM,5)})})}
}},
{s:S(4)-.25,f(t){const d=w(4,'don\'t')-.12,k=P(t,d,.12);floor();hum(540,G,620,{t,look:0,ly:k?.4:-.5,eyes:k?'open':'wide',brow:k?1.3:0,mouth:k?'sad':'smile',rh:k?undefined:[14,-96]});
 if(t<d){rr(270,300,540,190,95);x.setLineDash([14,14]);st(AM,7);x.setLineDash([]);T('I know this.',540,398,72,AM)}
 else{const q=t-d;for(let i=0;i<26;i++){const a=i*.2417+rnd(i),v=300+rnd(i+5)*420;at(1-q*1.2,()=>tr(540+Math.cos(a*6)*(160+v*q),395+Math.sin(a*6)*(60+v*q),1,a*9+q*5,()=>{rr(-14,-4,28,8,3);fl(AM)}))}}
}},
{s:S(5)-.25,f(t){const su=w(5,'sure')-.15,wr=w(5,'wrong')-.2,th=w(5,'they',1)-.1;
 // a fork in the hallway
 L([[540,980],[540,G+60]],'#2a2a30',250);x.beginPath();x.moveTo(540,960);x.lineTo(190,640);st('#2a2a30',210);x.beginPath();x.moveTo(540,960);x.lineTo(890,640);st('#2a2a30',210);
 const ar=(ex,ey,c,k)=>{if(k<=0)return;const px=lerp(540,ex,k),py=lerp(880,ey,k),a=Math.atan2(ey-880,ex-540);L([[540,880],[px,py]],c,16);tr(px,py,1,a,()=>L([[-38,-34],[8,0],[-38,34]],c,16))};
 ar(215,585,t>wr?GR:AM,P(t,su,.4));ar(865,585,WH,P(t,wr,.3));
 pill('100% SURE',225,470,{k:pop((t-su-.15)/.3),c:t>wr?GR:AM});if(t>wr)pill('ACTUALLY',855,470,{k:pop((t-wr-.05)/.3)});
 const k=pop((t-wr)/.22);if(k>0)tr(225,600,k,0,()=>{L([[-70,-70],[70,70]],'#FF5A4F',22);L([[70,-70],[-70,70]],'#FF5A4F',22)});
 hum(540,G+30,430,{t,nf:1,back:1,lh:t>su&&t<wr?[-27,-80]:[-11,-39]});pill('THE STUDY',540,300,{line:1,k:pop((t-S(5))/.3)});
}},
{s:S(6)-.25,f(t){const p=P(t,S(6)-.1,1.6);floor();tr(540,G,1+p*.2,0,()=>hum(0,0,620,{t,look:0,ly:-.6,brow:1}));const g=pop((t-S(6)-.35)/.35);if(g>0)tr(540,310,g,Math.sin(t*4)*.06,()=>T('?',0,0,260,AM))}},
{s:S(7)-.3,f(t){const al=w(7,'alarm')-.2,fa=w(7,'this')-.15,go=w(7,'goes')-.15,mi=w(7,'mistake')-.25,r1=t>fa&&t<fa+1.3,r2=t>go;bigHead(t,()=>{
  if(r2)glow(540,700,560,.35,'255,190,70');const k=pop((t-al)/.35);if(k>0){L([[540,300],[540,430]],WH,6);bell(540,540,1.35*k,r1||r2,t)}
  hum(330,980,270,{t,look:.8,ly:-.6,eyes:r2?'wide':'open',mouth:r2?'o':'flat',brow:r2?1.2:0,lh:r2?[-9,-98]:undefined,rh:r2?[9,-98]:undefined});
  if(t>fa)pill('FAMILIAR!',590,760,{c:AM,sz:44,k:pop((t-fa)/.3)});if(t>mi)pill('OOPS',700,880,{line:1,sz:38,k:pop((t-mi)/.25)})});
}},
{s:S(8)-.3,f(t){const an=w(8,'another')-.2,fo=w(8,'forgotten')-.25,m=P(t,an+.35,.7);
 const xa=lerp(300,540,m),xb=lerp(780,540,m);if(m>.95)glow(540,740,560,.4,'255,190,70');
 if(t>an)at(P(t,an,.3)*(1-.35*P(t,fo,.4)),()=>plan(xb,740,AM,1));plan(xa,740,WH);
 if(m<.5){at(1-2*m,()=>{T('this room',300,430,48);if(t>an)T('some old room',780,430,48,AM)})}else pill('SAME SHAPE',540,430,{c:AM,k:pop((t-an-.8)/.3)});if(t>fo)pill('FORGOTTEN',540,1050,{line:1,c:GR,k:pop((t-fo)/.3)});
}},
{s:S(9)-.3,f(t){const no=w(9,'nothing')-.25,b=t<no;bigHead(t,()=>{x.fillStyle=BK;for(let i=0;i<3;i++){rr(590,600+i*126,240,118,6);st(WH,6);L([[680,660+i*126],[740,660+i*126]],WH,8)}
  const op=b?26+18*Math.sin(t*9):60;rr(560-op,600,270+op,118,6);fl(BK);st(WH,6);
  hum(430,980,330,{t,look:.9,ly:.3,brow:b?.4:1,mouth:b?'flat':'o',rh:b?[24+Math.sin(t*22)*5,-86+Math.cos(t*19)*4]:[20,-58,1],lh:b?[18+Math.cos(t*20)*5,-80]:[-20,-58,-1]});
  if(b)for(let i=0;i<9;i++){const l=(t*1.1+i/9)%1;at(Math.sin(l*3.14),()=>tr(600-l*330+rnd(i)*90,600-Math.sin(l*3.1)*190,1,l*7+i,()=>{rr(-20,-26,40,52,4);fl(WH);L([[-10,-10],[10,-10]],BK,4);L([[-10,2],[10,2]],BK,4)}))}
  else pill('0 RESULTS',540,480,{sz:46,k:pop((t-no)/.25)})});
}},
{s:S(10)-.3,f(t){const a=w(10,'two')-.35,c=w(10,'arguing')-.45;bigHead(t,()=>{const m1=t>a&&Math.sin(t*17)>0,m2=t>c&&Math.sin(t*15)>0;bell(540,420,.62,t>a&&t<c+.2,t);
  hum(380,980,350,{t,look:.9,eyes:'wide',mouth:m1?'laugh':'o',brow:-1,rh:t>a?[24,-74+Math.sin(t*12)*5]:undefined,lean:t>a?.08:0});hum(710,980,350,{t,flip:1,c:'#C9C9D0',ph:1,look:.9,mouth:m2?'o':'flat',brow:-1.4,rh:t>c?[22,-60+Math.sin(t*11)*5]:undefined});
  rr(745,800,70,92,5);fl(BK);st(WH,5)});
 say('We\'ve been here!',330,560,{c:AM,d:40,k:pop((t-a)/.3)});say('No record.',780,470,{d:-50,k:pop((t-c)/.3)});
}},
{s:S(11)-.3,f(t){const wr=w(11,'wrong')-.2,ca=w(11,'catching')-.2;floor();const k=P(t,ca,.5);glow(540,560,560,.38*k,'255,190,70');
 hum(540,G,640,{t,look:0,eyes:k>.6?'closed':'open',mouth:k>.4?'smile':'flat',brow:k?0:1,rh:k>0?[lerp(11,10,k),lerp(-39,-97,k)]:undefined});
 if(t<ca){pill('something’s wrong?',540,430,{line:1,sz:46,k:pop((t-S(11)-.5)/.3)});if(t>wr+.35)L([[290,430],[290+500*P(t,wr+.35,.3),430]],'#FF5A4F',10)}
 else tr(540,400,pop((t-ca-.1)/.35),0,()=>{x.beginPath();x.arc(0,0,92,0,7);fl(AM);L([[-40,4],[-10,34],[44,-30]],BK,20)});
}},
{s:S(12)-.25,f(t){droste(t,((t-TL.dur)*DZ%1+1)%1)}}];}
function captions(t){for(const l of TL.lines){if(t<l.s-.05||t>l.e+.25)continue;
 if(!l.ch){l.ch=[];let c=[];l.words.forEach((q,i)=>{c.push(q);const n=l.words[i+1],len=c.map(z=>z.w).join(' ').length;if(/[.,!?:]$/.test(q.w)||c.length>=4||!n||len+n.w.length>18){l.ch.push(c);c=[]}})}
 let c=l.ch[0];for(const q of l.ch)if(t>=q[0].s-.06)c=q;x.font=`700 70px ${F}`;const sp=20,ws=c.map(q=>x.measureText(q.w).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(c.length-1);let px=540-tot/2;
 c.forEach((q,i)=>{T(q.w,px,1420,70,t>=q.s-.04?WH:'#5c5c64','left',700);px+=ws[i]+sp})}}
function draw(t){x=MAIN;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.fillStyle='#050506';x.fillRect(0,0,W,H);const g=x.createRadialGradient(540,800,60,540,800,900);g.addColorStop(0,'#1c1c20');g.addColorStop(1,'rgba(5,5,6,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 let i=0;while(i+1<SC.length&&t>=SC[i+1].s)i++;const s=SC[i],n=SC[i+1],loop=i===0||!n;x.save();if(!loop){const z=1+.03*((t-s.s)/(n.s-s.s));x.translate(540,850);x.scale(z,z);x.translate(-540,-850)}s.f(t);x.restore();
 if(loop){const q=x.createLinearGradient(0,1230,0,1420);q.addColorStop(0,'rgba(5,5,6,0)');q.addColorStop(.6,'#050506');x.fillStyle=q;x.fillRect(0,1230,W,700);const p=x.createLinearGradient(0,60,0,260);p.addColorStop(0,'#050506');p.addColorStop(1,'rgba(5,5,6,0)');x.fillStyle=p;x.fillRect(0,0,W,260)}
 const f=Math.max(i?1-P(t,s.s,.12):0,n?P(t,n.s-.1,.1):0);if(f>0){x.fillStyle=`rgba(5,5,6,${f})`;x.fillRect(0,0,W,H)}captions(t)}
