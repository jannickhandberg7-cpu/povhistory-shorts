// High school (anemoia), version 4: starts inside the head, all pictures are drawn in code
const F='Inter',CY='64,226,255',GO='255,190,70',MA='255,84,160',BL='96,140,255',WHT='255,255,255';
const IM={};
const img=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u});
const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}).getContext('2d');
const SM=mk(27,48),FC=mk(1080,1920),NOI=[];
// ---- everything the memory is made of, drawn in code: school, bus, hallway, cheerleaders, field, crowd ----
const EDGE='#8fa2dc',mix=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],k)))})`;
const box=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},poly=(p,c)=>{x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]));x.closePath();fl(c)};
function dusk(y,c='196,96,70',a=.5){const g=x.createLinearGradient(0,0,0,y);g.addColorStop(0,'#070511');g.addColorStop(.6,'#140f2a');g.addColorStop(1,'#2a1838');x.fillStyle=g;x.fillRect(0,0,W,y+2);add(()=>{x.save();x.translate(540,y);x.scale(1,.42);glow(0,0,900,a,c);x.restore()});for(let i=0;i<34;i++){x.beginPath();x.arc(rnd(i+3)*W,rnd(i+50)*y*.55,1+rnd(i)*1.6,0,7);fl(`rgba(220,226,255,${.18+.4*rnd(i+9)})`)}}
function soil(y,c0='#15112a',c1='#07050f'){const g=x.createLinearGradient(0,y,0,H);g.addColorStop(0,c0);g.addColorStop(.7,c1);x.fillStyle=g;x.fillRect(0,y,W,H-y);x.beginPath();x.moveTo(0,y);x.lineTo(W,y);st('rgba(150,166,230,.28)',3)}
// windows of the school: [x,y,w,h], also used as the lights that fly into the brain
const WIN=[];for(const s of[0,1])for(let r=0;r<2;r++)for(let c=0;c<3;c++)WIN.push([(s?776:84)+c*74,776+r*140,50,86]);for(const c of[352,436,594,678])WIN.push([c,800,50,80]);
// on(i)=how much window i is lit
const SCN={
school(t,o={}){const G0=1100,on=o.on||(()=>1);dusk(G0);soil(G0);
 for(const [a,r] of[[40,120],[1040,140],[985,90]]){x.beginPath();x.arc(a,G0-r*.8,r,0,7);fl('#0d0a1c')}
 const wall=(a,b,w,h,c0,c1)=>{const g=x.createLinearGradient(0,b,0,b+h);g.addColorStop(0,c0);g.addColorStop(1,c1);x.fillStyle=g;x.fillRect(a,b,w,h)};
 for(const a of[56,748]){wall(a,730,276,370,'#4a3350','#2c1f3a');box(a-8,716,292,18,'#6d5474')}
 wall(320,640,440,460,'#5a3c56','#352440');box(308,622,464,22,'#7d6184');poly([[330,622],[540,540],[750,622]],'#4d3450');x.beginPath();x.moveTo(330,622);x.lineTo(540,540);x.lineTo(750,622);st('#8d7094',6);
 x.beginPath();x.arc(540,592,20,0,7);fl('#ffe9bd');x.beginPath();x.moveTo(540,592);x.lineTo(540,579);x.moveTo(540,592);x.lineTo(550,596);st('#3a2840',3);
 T('HIGH SCHOOL',540,716,56,'#ffe7b8',3,900);
 WIN.forEach(([a,b,w,h],i)=>{const k=on(i);box(a-5,b-5,w+10,h+10,'#241a30');box(a,b,w,h,mix([24,20,42],[255,205,122],k));if(k>.02){add(()=>glow(a+w/2,b+h/2,95,.34*k,'255,180,90'))}box(a+w/2-2,b,4,h,'rgba(50,30,50,.7)');box(a,b+h/2-2,w,4,'rgba(50,30,50,.7)')});
 const d=on(20);box(470,932,140,168,'#241a30');box(480,942,57,158,mix([28,22,46],[255,220,150],d));box(543,942,57,158,mix([28,22,46],[255,220,150],d));if(d>.02)add(()=>{glow(540,1020,230,.45*d,'255,190,100');x.save();x.translate(540,1130);x.scale(1,.22);glow(0,0,420,.5*d,'255,190,100');x.restore()});
 x.beginPath();x.moveTo(306,G0);x.lineTo(306,612);st('#9aa4c8',6);x.beginPath();x.arc(306,608,7,0,7);fl('#e8d9a8');
 const fy=(u,v)=>620+v*78+Math.sin(u*4.2-t*3)*6*u,fx=u=>303-u*126,bar=(a,b,n,c)=>{x.beginPath();for(let i=0;i<=n;i++)x[i?'lineTo':'moveTo'](fx(i/12),fy(i/12,a));for(let i=n;i>=0;i--)x.lineTo(fx(i/12),fy(i/12,b));x.closePath();fl(c)};for(let j=0;j<7;j++)bar(j/7,(j+1)/7,12,j%2?'#c9c3cf':'#8f3242');bar(0,4/7,5,'#2f3f7a')},
bus(t){const G0=1050,v=t*150;dusk(G0,'214,118,70',.62);
 for(let i=0;i<9;i++){const px=((i*170-v*.35)%1530+1530)%1530-200,h=150+rnd(i)*130;x.beginPath();x.ellipse(px,G0-h*.55,60+rnd(i+4)*40,h*.6,0,0,7);fl('#120c20')}
 soil(G0,'#1b1630');for(let i=0;i<7;i++){const px=((i*220-v*2.2)%1540+1540)%1540-230;poly([[px,1150],[px+110,1150],[px+96,1164],[px-20,1164]],'rgba(255,214,140,.4)')}
 x.save();x.translate(-10+t*14,Math.sin(t*11)*1.6);
 add(()=>{const g=x.createLinearGradient(980,0,1300,0);g.addColorStop(0,'rgba(255,226,160,.55)');g.addColorStop(1,'rgba(255,226,160,0)');x.beginPath();x.moveTo(975,935);x.lineTo(1300,860);x.lineTo(1300,1075);x.lineTo(975,965);x.closePath();fl(g)});
 x.save();x.translate(530,1072);x.scale(1,.08);x.beginPath();x.arc(0,0,500,0,7);fl('rgba(0,0,0,.6)');x.restore();
 const body=()=>{x.beginPath();x.moveTo(86,1012);x.lineTo(86,690);x.quadraticCurveTo(88,640,140,638);x.lineTo(800,638);x.quadraticCurveTo(846,640,852,690);x.lineTo(866,842);x.lineTo(950,858);x.quadraticCurveTo(984,866,986,900);x.lineTo(986,1012);x.closePath()};
 body();const g=x.createLinearGradient(0,638,0,1012);g.addColorStop(0,'#eebb55');g.addColorStop(.35,'#d29a30');g.addColorStop(1,'#8a5a18');fl(g);x.save();body();x.clip();
 box(60,862,960,10,'#251a18');box(60,930,960,10,'#251a18');box(60,990,960,30,'#251a18');T('SCHOOL BUS',470,678,42,'#2a1c14',6,900);x.restore();body();st('rgba(255,232,170,.75)',4);
 for(let i=0;i<8;i++){const a=118+i*84;rr(a,712,68,96,8);fl('#2a1c18');rr(a+5,717,58,86,6);const q=x.createLinearGradient(0,717,0,803);q.addColorStop(0,'#ffeec2');q.addColorStop(1,'#f0b765');fl(q);if(i!==2&&i!==5){x.save();rr(a+5,717,58,86,6);x.clip();x.beginPath();x.arc(a+34+rnd(i)*8-4,766,15,0,7);fl('#4b2d2c');x.beginPath();x.ellipse(a+34+rnd(i)*8-4,812,25,28,0,0,7);fl('#4b2d2c');x.restore()}}
 poly([[800,712],[836,712],[850,838],[800,838]],'#ffe2a4');add(()=>glow(420,760,520,.16,'255,200,110'));
 for(const a of[262,800]){x.beginPath();x.arc(a,1012,66,Math.PI,0);fl('#251a18');x.beginPath();x.arc(a,1016,53,0,7);fl('#0c0a12');x.beginPath();x.arc(a,1016,25,0,7);fl('#b9a88c');for(let j=0;j<5;j++){const r=t*9+j*1.2566;x.beginPath();x.arc(a+Math.cos(r)*15,1016+Math.sin(r)*15,3.4,0,7);fl('#4a3b30')}}
 x.beginPath();x.arc(976,948,15,0,7);fl('#fff3cf');add(()=>{glow(976,948,120,.8,'255,224,150');glow(88,900,80,.7,'255,60,60')});box(84,886,10,34,'#ff6a5a');x.restore()},
hall(t){box(0,0,W,H,'#090713');const f=800,vx=540,vy=800,cz=(t*.55)%1.04,pr=(X,Y,z)=>[vx+X*f/z,vy+Y*f/z],F0=1.3,C0=-1.45,X0=1.5,far=15;
 const lit=z=>cl(.95-Math.abs(z-1)/15+.18*Math.exp(-Math.pow((z-11)/4,2)),.12,1);
 // floor and ceiling in strips
 for(let i=60;i>=0;i--){const z=.7+i*.25,z2=z+.26,k=lit(z);poly([pr(-X0,F0,z),pr(X0,F0,z),pr(X0,F0,z2),pr(-X0,F0,z2)],mix([14,11,26],[74,66,104],k*.8));poly([pr(-X0,C0,z),pr(X0,C0,z),pr(X0,C0,z2),pr(-X0,C0,z2)],mix([10,8,20],[52,48,80],k*.7))}
 const d0=pr(-X0,C0,far),d1=pr(X0,F0,far);box(d0[0],d0[1],d1[0]-d0[0],d1[1]-d0[1],'#3a3152');
 box(498,762,38,d1[1]-762,'#ffdf9e');box(544,762,38,d1[1]-762,'#ffdf9e');
 for(let i=29;i>=0;i--){const z=.62+i*.52-cz*1,z2=z+.5;if(z<.45)continue;const k=lit(z),odd=0;for(const s of[-1,1]){const L=(Y,q)=>pr(s*X0,Y,q),wl=mix([20,15,34],[120,104,140],k*.8);poly([L(C0,z),L(-.72,z),L(-.72,z2+.03),L(C0,z2+.03)],wl);
   poly([L(-.72,z),L(F0,z),L(F0,z2+.03),L(-.72,z2+.03)],'#0b0918');const m=z+.03;poly([L(-.69,m),L(F0-.06,m),L(F0-.06,z2),L(-.69,z2)],mix([18,20,48],[74,102,176],k));
   if(z<9){for(let j=0;j<4;j++){const y=-.52+j*.07;x.beginPath();x.moveTo(...L(y,z+.14));x.lineTo(...L(y,z+.4));st(`rgba(10,10,30,${.75*k+.1})`,Math.max(1,11/z))}poly([L(.12,z+.36),L(.36,z+.36),L(.36,z+.42),L(.12,z+.42)],mix([40,40,60],[214,220,240],k));x.beginPath();x.moveTo(...L(-.69,m));x.lineTo(...L(F0-.06,m));st(`rgba(160,186,250,${.4*k})`,Math.max(1,5/z))}}}
 // ceiling lamps and their reflection on the floor
 for(let i=6;i>=0;i--){const z=1.5+i*2.08-cz*1,z2=z+.75;if(z<.7)continue;const q=[pr(-.42,C0+.02,z),pr(.42,C0+.02,z),pr(.42,C0+.02,z2),pr(-.42,C0+.02,z2)];poly(q,'#fff4d8');const c=pr(0,C0,z+.35),e=pr(0,F0,z+.35);add(()=>{glow(c[0],c[1],620/z,.42,'255,226,170');x.save();x.translate(e[0],e[1]);x.scale(1,.3);glow(0,0,720/z,.3,'255,220,170');x.restore()})}
 add(()=>{glow(540,820,330,.75,'255,196,110');x.save();x.translate(540,980);x.scale(.32,1);glow(0,0,560,.34,'255,196,110');x.restore()});
 rr(514,726,52,20,4);fl('#c23a3a');T('EXIT',540,737,15,'#fff',1,900)},
// two rows of lamps on a mast. k = lit
mast(a,b,s,k,dir){x.save();x.translate(a,b);x.scale(s,s);x.beginPath();x.moveTo(0,0);x.lineTo(0,560);st('#39365a',12);rr(-92,-58,184,96,10);fl('#1a1830');st('#4a4772',4);for(let r=0;r<2;r++)for(let c=0;c<4;c++){x.beginPath();x.arc(-66+c*44,-32+r*44,17,0,7);fl(mix([52,48,78],[255,250,232],k))}
 if(k>0)add(()=>{glow(0,-10,420,.75*k,'214,226,255');glow(0,-10,150,.9*k,'255,252,240');const g=x.createLinearGradient(0,0,dir*420,760);g.addColorStop(0,`rgba(206,220,255,${.3*k})`);g.addColorStop(1,'rgba(206,220,255,0)');x.beginPath();x.moveTo(-80,10);x.lineTo(80,10);x.lineTo(dir*760+260,900);x.lineTo(dir*760-420,900);x.closePath();fl(g)});x.restore()},
grass(G0,k){const g=x.createLinearGradient(0,G0,0,H);g.addColorStop(0,mix([12,18,26],[52,112,72],k));g.addColorStop(.45,mix([9,13,20],[24,62,44],k));g.addColorStop(1,'#060a10');x.fillStyle=g;x.fillRect(0,G0,W,H-G0);
 const c=a=>`rgba(226,238,230,${a*(.25+.75*k)})`;for(let i=0;i<9;i++){const z=1+i*.36,q=u=>G0+16+(H-G0)*(u-1)/3.2,y=q(z);x.beginPath();x.moveTo(540-360*z,y);x.lineTo(540+360*z,y);st(c(.42),2+z*1.6);for(let j=1;j<5;j++){const v=z+j*.072,yy=q(v);for(const p of[-108,108]){x.beginPath();x.moveTo(540+p*v-9*v,yy);x.lineTo(540+p*v+9*v,yy);st(c(.3),1.4+v)}}}
 for(const p of[-1,1]){x.beginPath();x.moveTo(540+p*360,G0+16);x.lineTo(540+p*360*4.2,H+16);st(c(.5),7)}},
field(t,o={}){const G0=1000,k1=o.k1===undefined?1:o.k1,k2=o.k2===undefined?1:o.k2,k=(k1+k2)/2;dusk(G0,'120,70,110',.35);
 poly([[0,900],[W,900],[W,G0],[0,G0]],mix([14,12,28],[44,42,72],k));for(let r=0;r<4;r++)for(let i=0;i<46;i++){const px=(i+.5*(r%2))*24,py=914+r*23+Math.sin(t*5+i*2+r)*2.5*k;x.beginPath();x.arc(px,py,7.5,0,7);fl(mix([24,20,40],[[150,60,72],[196,190,206],[92,110,170]][Math.floor(rnd(i*3+r*17)*3)],.15+.65*k))}
 SCN.mast(150,520,1,k1,1);SCN.mast(930,520,1,k2,-1);SCN.grass(G0,k);
 const gp=()=>{x.beginPath();x.moveTo(540,G0+22);x.lineTo(540,884);x.moveTo(398,884);x.lineTo(682,884);x.moveTo(398,884);x.lineTo(398,640);x.moveTo(682,884);x.lineTo(682,640)};gp();st(mix([90,68,30],[250,204,84],.35+.65*k),11);
 for(let i=0;i<14;i++){const s=i<7?0:1,j=i%7,px=(s?600:480)+(j-3)*(s?1:1)*0+(s?1:-1)*(20+Math.abs(j-3)*44)+(j>3?(s?14:-14):0),py=G0+62+Math.abs(j-3)*7+(j%2)*12,c=s?[176,62,74]:[190,198,222],b=Math.sin(t*4+i)*1.2;const cc=mix([22,20,38],c,.25+.7*k);x.beginPath();x.moveTo(px-7,py);x.lineTo(px-3,py-26);x.moveTo(px+8,py);x.lineTo(px+3,py-26);st(cc,7);x.beginPath();x.ellipse(px,py-38+b,12,17,0,0,7);fl(cc);x.beginPath();x.arc(px+(s?-5:5),py-60+b,9.5,0,7);fl(cc)}},
cheer(t){const G0=1060;dusk(G0,'120,70,110',.4);SCN.mast(190,520,.86,1,1);SCN.mast(890,520,.86,1,-1);SCN.grass(G0,.75);add(()=>glow(540,820,620,.32,'206,220,255'));
 [[250,1090,.94,0],[830,1090,.94,2],[540,1120,1.08,1]].forEach(([a,b,s,i])=>{const up=Math.max(0,Math.sin(t*5.2+i*.5))*10,sw=Math.sin(t*5.2+i*.5)*4;x.save();x.translate(a,b);x.scale(s,.22);x.beginPath();x.arc(0,0,80,0,7);fl('rgba(0,0,0,.45)');x.restore();
  tr(a,b-up,s*4,0,()=>{const sk='#39457e',un='#a13a4c',rim='rgba(206,222,255,.9)';const parts=(c,u)=>{x.strokeStyle=x.fillStyle=c;x.lineCap='round';x.lineJoin='round';for(const q of[-1,1]){x.beginPath();x.moveTo(q*4,-42);x.lineTo(q*5.4,-22);x.lineTo(q*5.8,-2);x.lineWidth=6.4;x.stroke();x.beginPath();x.moveTo(q*8.6,-74);x.lineTo(q*15+sw*.3,-86);x.lineTo(q*22+sw*.4,-101);x.lineWidth=4.6;x.stroke()}
   x.beginPath();x.ellipse(0,-88,6.2,7.4,0,0,7);x.fill();rr(-2.4,-83,4.8,8,2);x.fill();x.beginPath();x.moveTo(3,-94);x.quadraticCurveTo(12+sw*.3,-92,9.5+sw*.5,-79);x.lineWidth=4;x.stroke();
   x.fillStyle=x.strokeStyle=u;x.beginPath();x.moveTo(-9.6,-76);x.lineTo(9.6,-76);x.lineTo(7,-55);x.lineTo(13.5+sw*.2,-37);x.quadraticCurveTo(0,-33,-13.5+sw*.2,-37);x.lineTo(-7,-55);x.closePath();x.lineWidth=2;x.stroke();x.fill()};
   x.save();x.translate(0,-.9);parts(rim,rim);x.restore();parts(sk,un);x.beginPath();x.moveTo(-6,-73);x.lineTo(0,-65);x.lineTo(6,-73);st('#e8dfe6',2);x.beginPath();x.moveTo(-11.6,-40);x.quadraticCurveTo(0,-36.4,11.6,-40);st('#e8dfe6',1.6);
   for(const q of[-1,1])for(let j=0;j<44;j++){const r=j*2.39996,l=4+6*rnd(j+i*9),cx=q*22+sw*.4,cy=-103;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(r+sw*.03)*l,cy+Math.sin(r+sw*.03)*l);st(j%3?'#e9e3ec':'#c04a5c',1.5)}})})},
crowd(t){SCN.field(t);x.save();for(let r=0;r<4;r++){const s=1+r*.36,y=1140+r*105;for(let i=-1;i<9-r;i++){const px=(i+.5+(r%2)*.5)*(134+r*30)+rnd(i+r*20)*26,b=Math.sin(t*4.6+i*1.7+r)*6,c=mix([[34,30,62],[52,28,48],[28,36,72]][Math.floor(rnd(i*5+r*3+7)*3)],[5,4,12],r*.24);
  tr(px,y+b,s,0,()=>{const d=(c,o)=>{x.save();x.translate(0,o);x.fillStyle=x.strokeStyle=c;x.beginPath();x.arc(0,-46,23,0,7);x.fill();x.beginPath();x.moveTo(-54,150);x.lineTo(-50,14);x.quadraticCurveTo(-44,-16,0,-18);x.quadraticCurveTo(44,-16,50,14);x.lineTo(54,150);x.closePath();x.fill();if(rnd(i*7+r*13)>.6){const q=rnd(i+r)>.5?1:-1;x.beginPath();x.moveTo(q*42,6);x.lineTo(q*58,-44);x.lineTo(q*46,-104+b);x.lineWidth=17;x.lineCap='round';x.lineJoin='round';x.stroke()}x.restore()};d(`rgba(198,214,255,${.75-r*.18})`,-4);d(c,0)})}}x.restore()}
};
const CV={};
// a scene as a picture, painted once per moment
function frame(n,t,o){const c=CV[n]||(CV[n]=mk(W,H)),key=t.toFixed(3)+JSON.stringify(o||0);if(c.key!==key){const X=x;x=c;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);SCN[n](t,o);x=X;c.key=key}return c.canvas}
const headPath=()=>{x.beginPath();x.moveTo(120,560);x.bezierCurveTo(110,470,150,430,210,360);x.bezierCurveTo(300,250,330,60,290,-90);x.bezierCurveTo(250,-260,90,-360,-80,-340);x.bezierCurveTo(-250,-320,-340,-190,-335,-50);x.bezierCurveTo(-333,-5,-345,25,-372,72);x.bezierCurveTo(-392,108,-388,120,-352,128);x.bezierCurveTo(-338,134,-352,152,-350,166);x.bezierCurveTo(-348,178,-334,184,-344,198);x.bezierCurveTo(-352,216,-338,226,-336,248);x.bezierCurveTo(-332,300,-300,322,-240,318);x.bezierCurveTo(-190,314,-160,330,-150,380);x.bezierCurveTo(-144,430,-150,500,-190,560);x.closePath()};
// draw a clip so it covers a box; fx,fy = which part to keep
function cover(c,i,a,b,ww,hh,z=1,fx=.5,fy=.5){const s=Math.max(ww/i.width,hh/i.height)*z,sw=ww/s,sh=hh/s;c.drawImage(i,(i.width-sw)*fx,(i.height-sh)*fy,sw,sh,a,b,ww,hh)}
const add=f=>{x.save();x.globalCompositeOperation='lighter';f();x.restore()};
function T(s,a,b,sz,c='#fff',sp=0,wt=800,al='center'){x.font=`${wt} ${sz}px ${F}`;x.letterSpacing=sp+'px';x.textAlign=al;x.textBaseline='middle';x.fillStyle=c;x.fillText(s,a+(al==='center'?sp/2:0),b);x.letterSpacing='0px'}
function grain(a){const n=NOI[Math.floor(TT*24)%4];x.save();x.globalAlpha=a;x.globalCompositeOperation='overlay';x.drawImage(n.canvas,0,0,W,H);x.restore()}
function vign(a,c='4,3,14'){const g=x.createRadialGradient(540,900,520,540,900,1180);g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(1,`rgba(${c},${a})`);x.fillStyle=g;x.fillRect(0,0,W,H)}
let TT=0;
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
const FY={school:.41,bus:.41,hall:.36,cheer:.41,field:.4,crowd:.44};
function pic(n,ct,a,b,ww,hh,c,o={}){const i=frame(n,ct);if(!i)return;const k=o.k===undefined?1:o.k;if(k<=0)return;tr(a,b,k,o.r||0,()=>{const q=o.rad===undefined?26:o.rad;add(()=>{for(let j=5;j>0;j--){rr(-ww/2-j*7,-hh/2-j*7,ww+j*14,hh+j*14,q+j*7);fl(`rgba(${c},${.05*(o.g||1)})`)}});x.save();rr(-ww/2,-hh/2,ww,hh,q);x.clip();cover(x,i,-ww/2,-hh/2,ww,hh,o.z||1.04,.5,o.fy===undefined?FY[n]:o.fy);if(o.dim){x.fillStyle=`rgba(12,8,30,${o.dim})`;x.fillRect(-ww/2,-hh/2,ww,hh)}const g=x.createLinearGradient(0,-hh/2,0,hh/2);g.addColorStop(0,'rgba(255,255,255,.2)');g.addColorStop(.3,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-ww/2,-hh/2,ww,hh);x.restore();rr(-ww/2,-hh/2,ww,hh,q);st(`rgba(${c},.95)`,5);rr(-ww/2+2,-hh/2+2,ww-4,hh-4,Math.max(0,q-2));st('rgba(255,255,255,.5)',1.6)})}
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
const fadeDown=()=>{const g=x.createLinearGradient(0,1130,0,1400);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');x.save();x.globalCompositeOperation='destination-out';x.fillStyle=g;x.fillRect(-900,1130,2900,900);x.restore()};
function headLine(a,b,s){tr(a,b,s,0,()=>{headPath();const r=x.createLinearGradient(0,-340,0,540);r.addColorStop(0,'rgba(140,226,255,1)');r.addColorStop(.7,'rgba(110,150,255,.8)');r.addColorStop(1,'rgba(110,150,255,0)');st(r,7)})}
const bez=(a,b,k,l)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2-l];return[(1-k)**2*a[0]+2*k*(1-k)*m[0]+k*k*b[0],(1-k)**2*a[1]+2*k*(1-k)*m[1]+k*k*b[1]]};
// a picture that breaks into pieces which fly to the brain
const TRI=[];for(let r=0;r<3;r++)for(let c=0;c<4;c++){const g=(i,j)=>[(i+(i%4?(rnd(i*7+j*3)-.5)*.5:0))/4,(j+(j%3?(rnd(i*5+j*11)-.5)*.5:0))/3];const a=g(c,r),b=g(c+1,r),d=g(c,r+1),e=g(c+1,r+1);TRI.push([a,b,d],[b,e,d])}
function shatter(n,ct,a,b,ww,hh,k,to,c){const i=frame(n,ct);if(!i)return;TRI.forEach((q,j)=>{const m=[(q[0][0]+q[1][0]+q[2][0])/3,(q[0][1]+q[1][1]+q[2][1])/3],d=rnd(j+3)*.3,u=ease(cl((k-d)/.7)),o1=Math.min(1,k*7),from=[a+(m[0]-.5)*ww*(1+.16*o1),b+(m[1]-.5)*hh*(1+.16*o1)],p=bez(from,to[j%to.length],u,-120+rnd(j)*160),s=1-.82*u;if(u>=1)return;const cc=c[j%c.length];if(u>.04)lamp(p[0],p[1],70,.5,cc);tr(p[0],p[1],s,u*(rnd(j+8)-.5)*5,()=>{x.beginPath();q.forEach((z,g)=>x[g?'lineTo':'moveTo']((z[0]-m[0])*ww,(z[1]-m[1])*hh));x.closePath();x.save();x.clip();cover(x,i,-m[0]*ww,-m[1]*hh,ww,hh,1.04,.5,FY[n]);x.restore();st(`rgba(${cc},.9)`,4)})})}


function build(){const q=(l,a,n)=>w(l,a,n)-.07;const B0={x:540,y:850,s:.86};
 SC=[
 // the school is inside the head from the very first frame; its lights become the brain
 {s:0,p:1,f:t=>{world(t,'40,24,92');const nv=q(0,'never'),b=S(1)-.12,go=q(1,'happened')+.42,zi=ease(cl((t-go)/.42)),z=(1+.05*cl(t/4.6))*(1+zi*2.6),k=P(t,b,.6);
  tr(560,800,z,0,()=>{x.translate(-560,-800);at(1-zi*.9,()=>{head(560,900,1.3);
   const SX=.86,ox=536-540*SX,oy=812-900*SX;
   if(k<1)at((1-k)*.999,()=>{x.save();x.save();x.translate(560,900);x.scale(1.3,1.3);headPath();x.restore();x.clip();
     const i=frame('school',t,{});tr(ox,oy,SX,0,()=>{x.drawImage(i,0,0)});x.fillStyle=`rgba(10,8,30,${.62*P(t,nv,.45)})`;x.fillRect(0,0,W,1130);fadeDown();
     man(536,1180,230,{});x.restore();headLine(560,900,1.3)});
   const B={x:548,y:760,s:.58};at(P(t,b+.1,.6),()=>{brain(B,{halo:.6});net(B,{c:CY,r:P(t,q(1,'your')-.1,1.2),a:.9})});
   if(t>nv)WIN.forEach(([wx,wy,ww,wh],i)=>{const d=P(t,b-.12+rnd(i)*.25,.7);if(d>=1)return;const n=IM.net.P[(i*5)%IM.net.P.length],e=bp(B,n),p=bez([ox+(wx+ww/2)*SX,oy+(wy+wh/2)*SX],e,d,60);orb(p[0],p[1],9*(1-.3*d),GO,P(t,nv,.4)*Math.min(1,(1-d)*5))})});
   const u=P(t,q(1,'never'),.35);if(u>0)at(1-zi,()=>tr(880,400,pop(u),.12+.03*Math.sin(t*2.4),()=>{add(()=>glow(0,0,190,.5,MA));T('?',0,0,210,'#FFC2DD',0,900)}))})}},
 // he stands still, the memories pass behind him
 {s:S(2)-.12,p:1,f:t=>{const L=[['bus',S(2)-.12],['hall',q(2,'the',1)-.06],['cheer',q(2,'the',2)-.06],['field',q(2,'friday')-.08]],E=S(3)-.1;let i=0;while(i<3&&t>=L[i+1][1])i++;
  const go=(j,a)=>{const [n,s]=L[j],o=n==='field'?{k1:P(t,q(2,'under')-.05,.12),k2:P(t,q(2,'stadium')-.02,.12)}:undefined,im=frame(n,t-s,o);x.save();x.globalAlpha*=a;tr(540,900,1.07-.05*cl((t-s)/1.6),0,()=>x.drawImage(im,-540,-900));x.restore()};
  if(i&&t-L[i][1]<.16)go(i-1,1);go(i,i?cl((t-L[i][1])/.16):P(t,L[0][1],.22));
  const g=x.createLinearGradient(0,1180,0,1620);g.addColorStop(0,'rgba(8,5,18,0)');g.addColorStop(1,'rgba(8,5,18,.9)');x.fillStyle=g;x.fillRect(0,1180,W,740);
  const out=P(t,E-.3,.3);if(out>0){x.fillStyle=`rgba(8,5,20,${out*.9})`;x.fillRect(0,0,W,H)}
  x.save();x.translate(540,1340);x.scale(1,.2);x.beginPath();x.arc(0,0,130,0,7);fl('rgba(0,0,0,.5)');x.restore();man(540,1340,380,{rim:i===0||i===1?'255,214,140':undefined})}},
 // the word
 {s:S(3)-.1,f:t=>{world(t);const a=S(3)-.1,k=P(t,q(3,'anemoia'),.5),z=1+.02*(t-a);tr(540,860,z,0,()=>{x.translate(-540,-860);
   [['bus',205,610,-.06],['hall',540,560,.015],['cheer',875,610,.06]].forEach(([n,px,py,r],i)=>{const u=pop((t-q(3,'nostalgia')-i*.22)/.45);pic(n,.3+(t-a)*.35,px,py+Math.sin(t*1.3+i)*10,290,370,[GO,BL,CY][i],{r,k:u,rad:22,dim:.12});if(u>0)nerve([540,1000],[px,py+195],i+2,t,[GO,BL,CY][i],P(t,q(3,'nostalgia')+.1+i*.22,.5),{a:.55,w:3,br:0,pulse:1})});
   x.save();x.translate(540,1340);x.scale(1,.2);lamp(0,0,280,.45,BL);x.restore();man(540,1340,380)});
  const u=P(t,q(3,'nostalgia')-.1,.5);if(k>0)tr(540,lerp(690,275,u),lerp(1,.74,u)*(.8+.2*pop(k)),0,()=>{x.globalAlpha=k;add(()=>{x.save();x.scale(1,.3);glow(0,0,620,.5,GO);x.restore()});T('ANEMOIA',0,0,158,'#FFE2A0',10,900);x.globalAlpha=1})}},
 // a memory is not one video
 {s:S(4)-.1,f:t=>{world(t,'44,20,84');const a=S(4)-.1,so=q(4,'stored'),up=P(t,a,.7),B={x:540,y:900+10*Math.sin(t*1.4),s:lerp(.7,.86,P(t,so,1.2))},vy=lerp(470,430,up);
  const si=P(t,q(4,'sights'),.4),su=P(t,q(4,'sounds'),.4),fe=P(t,q(4,'feelings'),.4),las=fe>0?3:su>0?2:1,foc=n=>las===n?1:.8;
  if(t<so+.2)B.y+=lerp(60,0,P(t,so-.1,.3))+40*(1-P(t,so,.3));brain(B,{sight:si*foc(1),sound:su*foc(2),feel:fe,body:1-.25*si});
  const v=pop((t-q(4,'memory'))/.45),kk=(t-so)/1.35;
  if(t<so)tr(540,vy,1,Math.sin(t*2)*.015,()=>{pic('crowd',Math.max(0,t-q(4,'memory')),0,0,620,430,WHT,{k:v});if(v>0){const bw=540*v;rr(-bw/2,172,bw,8,4);fl('rgba(255,255,255,.35)');rr(-bw/2,172,bw*cl((t-q(4,'memory'))/3.4),8,4);fl('#ff3b5c');at(1-P(t,q(4,'one'),.4),()=>{x.beginPath();x.arc(0,0,52,0,7);fl('rgba(10,6,24,.55)');x.beginPath();x.moveTo(-15,-24);x.lineTo(28,0);x.lineTo(-15,24);x.closePath();fl('#fff')})}
   const n=P(t,q(4,"isn't")+.05,.2);if(n>0&&t<so)for(const s of[-1,1])wire([[-s*250,-160],[lerp(-s*250,s*250,n),lerp(-160,160,n)]],MA,.9*(1-P(t,q(4,'saved')+.3,.4)),9)});
  else if(kk<1.1)shatter('crowd',Math.min(3.6,so-q(4,'memory')),540,vy,620,430,kk,[bp(B,SI),bp(B,SO),bp(B,FE),bp(B,[560,300])],[GO,CY,MA]);
  const a1=bp(B,SI),a2=bp(B,SO),a3=bp(B,FE);
  if(si>0){nerve([a1[0]-10,a1[1]-30],[812,560],1,t,GO,si,{w:4,bend:.3});pic('crowd',t,800,452,300,236,GO,{k:pop(si)});tag('SIGHTS',800,290,GO,si)}
  if(su>0){nerve([a2[0]+30,a2[1]+20],[770,1240],2,t,CY,su,{w:4,bend:.4});add(()=>{for(let i=0;i<15;i++){const h=(22+62*Math.abs(Math.sin(t*7+i*1.3)*Math.sin(t*3.1+i*.7)))*pop(su);rr(655+i*18,1268-h/2,9,h,5);fl(`rgba(${CY},.95)`)}glow(780,1268,170,.4,CY)});tag('SOUNDS',780,1352,CY,su)}
  if(fe>0){const be=1+.09*Math.pow(Math.abs(Math.sin(t*4.4)),6);nerve([a3[0],a3[1]+20],[262,1200],3,t,MA,fe,{w:4,bend:-.4});tr(258,1242,1.5*pop(fe)*be,0,()=>{add(()=>glow(0,0,90,.6,MA));x.beginPath();x.moveTo(0,28);x.bezierCurveTo(-46,-4,-32,-40,0,-18);x.bezierCurveTo(32,-40,46,-4,0,28);const g=x.createLinearGradient(-20,-30,20,30);g.addColorStop(0,'#ffc0da');g.addColorStop(.4,'#ff549f');g.addColorStop(1,'#a50d55');fl(g)});tag('FEELINGS',262,1352,MA,fe)}}},
 // the hippocampus ties them together
 {s:S(5)-.1,f:t=>{world(t,'62,26,70');const a=S(5)-.1,k=P(t,q(5,'deep')-.1,.9),h=P(t,q(5,'hippocampus')-.25,.5),ti=q(5,'ties'),to=q(5,'together'),B={x:lerp(540,520,k),y:lerp(900,900,k),s:lerp(.86,1.12,k)};
  brain(B,{body:lerp(1,.3,k),halo:.5,hc:h>.5?GO:BL,sight:.75*(1-.25*k),sound:.75*(1-.3*k),feel:.8*(1-.2*k)});net(B,{c:BL,a:.3*k,r:1});hippo(B,.25*k+.75*h,t);const c=bp(B,HI),m=P(t,to,.6),mo=q(5,'one');
  if(h>0&&t<mo+.4)tag('HIPPOCAMPUS',c[0]-10,c[1]+232,GO,P(t,ti-.05,.3)*(1-P(t,to-.1,.3)),54);
  [[SI,GO],[[455,555],CY],[FE,MA]].forEach(([p,cc],i)=>{const d=bp(B,p),g=P(t,ti+i*.13,.4);nerve([c[0],c[1]-20],d,i+4,t,cc,g,{w:6,bend:[-.7,.5,.5][i],am:.3,pulse:3});orb(d[0],d[1],20,cc,g)});
  if(m>0){nerve([c[0],c[1]-70],[540,620],9,t,GO,m,{w:7,pulse:3});const u=pop((t-to-.25)/.5);pic('crowd',.6+(t-to)*.8,540,440,680*1,430,GO,{k:u,g:1.6});if(t>mo)lamp(540,440,560,.35*(1-P(t,mo,.8)),GO)}}},
 // remembering and imagining share much of the same network
 {s:S(6)-.1,f:t=>{world(t,'30,26,90');const a=S(6)-.1,wh=q(6,'when'),im=q(6,'imagine'),us=q(6,'uses'),sa=q(6,'same'),k=P(t,wh-.1,.6),j=P(t,us,.8),g=P(t,sa,.5);
  const u=i=>rnd(i*3.7)<.78,s=lerp(.86,.62,k),A={x:540,y:lerp(lerp(850,540,k),850,j),s:lerp(s,.9,j)},C={x:540,y:lerp(1120,850,j),s:lerp(.62,.9,j)};
  if(t<wh-.1){brain(A,{hc:MA,halo:.5});net(A,{c:MA,a:.55+.45*Math.sin(t*9),r:P(t,q(6,'strange')-.1,.8)});return}
  brain(A,{body:lerp(1,.85,j),halo:.4});if(j<1)at(1-j*.999,()=>brain(C,{a:P(t,im-.2,.4),hc:MA,halo:.4}));
  net(A,{r:1,a:1-.0*j,sel:i=>u(i)?1:lerp(1,.35,g),col:(i,l)=>g>.05&&u(i)&&u(l)?GO:CY});at(P(t,im-.1,.3)*(1-g*.85),()=>net(C,{r:P(t,im,.7),sel:i=>u(i)||rnd(i*9)<.5?1:0,c:MA}));
  if(g>0)lamp(540,850,800,.4*(1-P(t,sa+.2,1.2))+.12,GO);
  at((1-P(t,us-.05,.3)),()=>{tag('REMEMBERING',540,300,CY,k,50);tag('IMAGINING',540,888,MA,P(t,im,.3),50)});tag('SAME NETWORK',540,360,GO,g,62)}},
 // every movie left pieces behind
 {s:S(7)-.1,f:t=>{world(t,'52,22,60');const a=S(7)-.1,le=q(7,'left'),B={x:540,y:1030,s:.74},by=[['bus',q(7,'bus')-.12,[250,430],GO,[380,330],.5],['hall',q(7,'hallway')-.12,[540,390],CY,[600,250],.5],['crowd',q(7,'crowd')-.12,[830,430],MA,[860,350],.6]];
  const n=by.filter(z=>t>z[1]).length,fa=1-P(t,q(7,'bus')-.35,.3);brain(B,{halo:.45,hc:MA});net(B,{c:BL,a:.35,r:1});
  at(fa,()=>{const nm=['bus','cheer','hall','field'],i=Math.floor((t-a)/.48)%4;x.save();x.beginPath();x.moveTo(230,610);x.lineTo(850,610);x.lineTo(700,960);x.lineTo(380,960);x.closePath();const g=x.createLinearGradient(0,610,0,960);g.addColorStop(0,`rgba(200,225,255,${.34+.08*Math.sin(t*23)})`);g.addColorStop(1,'rgba(200,225,255,0)');x.globalCompositeOperation='lighter';fl(g);x.restore();
   pic(nm[i],((t-a)%.48)+.4,540,430,740,410,WHT,{k:pop((t-a)/.35),g:1.8,rad:18});
   if(t>le)for(let i=0;i<16;i++){const u=((t-le)*1.1+rnd(i))%1,p=bp(B,IM.net.P[(i*7)%IM.net.P.length]),z=bez([260+rnd(i+4)*560,630],p,u,0);orb(z[0],z[1],7*(1-u*.4),[GO,CY,MA][i%3],Math.min(1,(1-u)*4))}});
  by.forEach(([nn,s0,p,c,tg,fx],i)=>{if(t<s0)return;const e=bp(B,tg),k=pop((t-s0)/.35);nerve([p[0],p[1]+110],e,i+11,t,c,P(t,s0+.15,.4),{w:5,pulse:3,bend:[-.3,0,.3][i]});orb(e[0],e[1],18,c,P(t,s0+.4,.2));pic(nn,t-s0,p[0],p[1],290,240,c,{k,r:[-.05,0,.05][i],g:1.5})})}},
 // the brain connects them and it feels like a memory
 {s:S(8)-.1,f:t=>{world(t,'74,34,52');const a=S(8)-.1,co=q(8,'connects'),fe=q(8,'feel'),me=q(8,'memory'),k=P(t,co,.7),f=P(t,fe-.15,.6),B={x:540,y:lerp(1030,1010,k),s:.74+.05*k+.012*Math.sin(t*9)*k},c=bp(B,HI);
  const P0=[[250,430],[540,390],[830,430]],nn=['bus','hall','crowd'],C=[GO,CY,MA],tg=[[380,330],[600,250],[860,350]].map(z=>bp(B,z));
  brain(B,{gold:k,halo:.45+.3*k,hc:k>.4?GO:MA});net(B,{c:k>.3?'255,226,150':BL,a:.35+.65*k,r:1,from:HI});
  if(f<1)at(1-f,()=>{tg.forEach((e,i)=>{nerve([P0[i][0],P0[i][1]+110],e,i+11,t,C[i],1,{w:5,pulse:3,bend:[-.3,0,.3][i]});nerve(e,tg[(i+1)%3],i+20,t,GO,P(t,co+i*.1,.35),{w:6,pulse:3,am:.3,bend:.5});orb(e[0],e[1],18,C[i])})});
  P0.forEach((p,i)=>{const u=f;if(u<1)at(1-u*u,()=>pic(nn[i],1+t-a,lerp(p[0],540,u),lerp(p[1],470,u),290,240,C[i],{r:[-.05,0,.05][i]*(1-u),g:1.5}))});
  if(f>0){nerve([c[0],c[1]-190],[540,700],31,t,GO,f,{w:8,pulse:3});lamp(540,470,720,.4+.35*(1-P(t,me,.8))*P(t,me-.1,.1),GO);pic('school',1.2+(t-fe)*.8,540,470,800,500,GO,{k:.6+.4*pop(f),g:2.2})}}},
 // never yours, but the feeling is real
 {s:S(9)-.1,f:t=>{const a=S(9)-.1,nv=q(9,'never'),bu=q(9,'but'),re=q(9,'real'),k=P(t,nv,.9),r=P(t,bu,.7);world(t,r>.3?'86,42,44':'44,22,78');
  const fy=600;if(k<1)at(1-k,()=>pic('school',1+(t-a)*.5,540,fy,800,520,BL,{dim:.12}));at(P(t,nv,.6)*(1-r*.85),()=>{rr(140,fy-260,800,520,26);x.save();x.setLineDash([22,20]);x.lineDashOffset=-t*30;st('rgba(150,176,255,.75)',5);x.restore()});
  if(k>0&&k<1)for(let i=0;i<60;i++){const u=k;lamp(140+rnd(i)*800+Math.sin(i+t*3)*40*u,fy-260+rnd(i+70)*520-u*180*rnd(i+5),18,.7*Math.sin(u*Math.PI),BL)}
  const by=1350,h=lerp(430,760,r);x.save();x.translate(540,by);x.scale(1,.2);lamp(0,0,360,.5,r>.3?GO:BL);x.restore();man(540,by,h,{hc:r>.3?GO:CY,rim:r>.3?'255,214,140':undefined,g:1+r*.4});
  if(r>0){const cy=by-h*.7,hy=by-h*.94,be=1+.22*Math.pow(Math.abs(Math.sin(t*4.4)),5);lamp(540,cy,300*r*be,.55,GO);const g=P(t,bu+.3,.7);for(let i=0;i<11;i++){const an=-Math.PI/2+(i-5)*.52,l=(i===5?.24:.5+.12*rnd(i))*h;nerve([540,cy],[540+Math.cos(an)*l*.95,cy+Math.sin(an)*l*.8],i+40,t,i%3?GO:MA,g,{w:3.6,a:.85,am:.22,pulse:1})}orb(540,cy,27*be,GO,r);lamp(540,hy,150,.22*g,GO);if(t>re)lamp(540,cy,900,.22*(1-P(t,re,.7)),GO)}}},
 // back into the head, so the end leads into the start again
 {s:S(10)-.1,p:1,f:t=>{const a=S(10)-.1,e=TL.dur,k=ease(cl((t-a)/(e-a-.15)));world(t,'40,24,92');const s=lerp(2.5,1,k);
  tr(560,lerp(1000,800,k),s,0,()=>{x.translate(-560,-800);head(560,900,1.3);at(.999,()=>{x.save();x.save();x.translate(560,900);x.scale(1.3,1.3);headPath();x.restore();x.clip();const SX=.86;tr(536-540*SX,812-900*SX,SX,0,()=>x.drawImage(frame('school',t-e,{}),0,0));fadeDown();man(536,1180,230,{});x.restore()});headLine(560,900,1.3)});
  const f=1-P(t,a,.25);if(f>0){x.fillStyle=`rgba(8,5,20,${f})`;x.fillRect(0,0,W,H)}}}]}
function captions(t){for(const l of TL.lines){if((t<l.s-.05&&l!==TL.lines[0])||t>l.e+.22)continue;
 if(!l.ch){l.ch=[];let c=[];l.words.forEach((q,i)=>{c.push(q);const n=l.words[i+1],len=c.map(z=>z.w).join(' ').length;if(/[.,!?:]$/.test(q.w)||c.length>=3||!n||len+n.w.length>13||norm(n.w)==='anemoia'){l.ch.push(c);c=[]}})}
 let c=l.ch[0];for(const q of l.ch)if(t>=q[0].s-.06)c=q;if(c.length===1&&norm(c[0].w)==='anemoia')continue;const sz=88,sp=24,W0=c.map(q=>q.w.toUpperCase().replace(/[.,:]$/,''));x.font=`900 ${sz}px ${F}`;const ws=W0.map(q=>x.measureText(q).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(c.length-1),k=.86+.14*pop((t-c[0].s+.06)/.16);
 tr(540,1500,k*Math.min(1,960/tot),0,()=>{let px=-tot/2;W0.forEach((q,i)=>{x.font=`900 ${sz}px ${F}`;x.textAlign='left';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=20;x.strokeStyle='rgba(8,5,20,.92)';x.strokeText(q,px,0);x.fillStyle=t>=c[i].s-.04?'#fff':'rgba(255,255,255,.45)';x.fillText(q,px,0);px+=ws[i]+sp})})}}
function draw(t){TT=t;x=MAIN;depth=0;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#080512';x.fillRect(0,0,W,H);
 let i=0;while(i+1<SC.length&&t>=SC[i+1].s)i++;x.save();SC[i].f(t);x.restore();
 if(!SC[i].p&&i<SC.length-1){const f=1-P(t,SC[i].s,.2);if(f>0){x.fillStyle=`rgba(8,5,20,${f*.45})`;x.fillRect(0,0,W,H)}}
 if(!SC[i].p){vign(.55*(i===SC.length-1?1-P(t,TL.dur-.5,.35):1));grain(.1)};captions(t)}
window.init=async tl=>{TL=tl;IM.net=await(await fetch('net.json')).json();for(const n of['brain','gold','sight','sound','feel'])IM[n]=await img(n+'.png');
 for(let k=0;k<4;k++){const c=mk(360,640),d=c.createImageData(360,640);for(let i=0;i<d.data.length;i+=4){const v=128+(Math.random()-.5)*150;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}c.putImageData(d,0,0);NOI.push(c)}
 await document.fonts.ready;build();return SC.map(s=>s.s)};
