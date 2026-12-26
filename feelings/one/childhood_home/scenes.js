// Walk through your childhood home in the dark. You still know the way, and why the oldest places seem to be kept somewhere else in the brain.
const HAIR=['#9a6a3f','#6b4526','#452b17'],SLV=['#8b4a56','#5b2632','#3a1620'],WM='243,200,130',BL='150,172,236';
const mixC=(A,B,k)=>A.map((a,i)=>'#'+[1,3,5].map(j=>Math.round(lerp(parseInt(a.substr(j,2),16),parseInt(B[i].substr(j,2),16),k)).toString(16).padStart(2,'0')).join(''));
const rgb=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],k))).join(',')})`;
const gr=(p,s)=>{const g=x.createLinearGradient(...p);s.forEach(q=>g.addColorStop(q[0],q[1]));return g};
const stroke=(p,v,c)=>{x.beginPath();x.moveTo(p[0],p[1]);x.bezierCurveTo(...p.slice(2));x.lineWidth=v;x.lineCap='round';x.strokeStyle=c;x.stroke()};
const fit=(s,Y,z,c,mx=980)=>{x.font=`800 ${z}px Mon`;const q=x.measureText(s).width;num(s,540,Y,q>mx?z*mx/q:z,c)};
// a hand seen from the back (same shape as in last_finger). f = how far each finger is folded: [index, middle, ring, little, thumb]
const AD={w:[48,50,47,40],L:[[80,52,42],[88,58,44],[80,54,42],[60,37,36]],b:[[-66,10],[-17,-2],[33,4],[80,28]],a:[-.14,-.03,.09,.24],tw:56,th:[[-88,176],[-138,108],[-176,50],[-200,0]],tf:[[-82,176],[-98,122],[-48,86],[12,74]]};
const chain=(i,k)=>{const h=AD,b=h.b[i],a=h.a[i]*(1-.8*k),q=[1.42*k,3.1*k,4*k];let s=0;const p=[b];h.L[i].forEach((l,j)=>{s+=l*Math.cos(q[j]);p.push([b[0]+Math.sin(a)*s,b[1]-Math.cos(a)*s])});return p};
const palm=()=>{x.beginPath();x.moveTo(-90,16);x.quadraticCurveTo(-66,-20,-16,-22);x.quadraticCurveTo(58,-20,101,26);x.quadraticCurveTo(115,74,107,140);x.quadraticCurveTo(100,208,74,256);x.lineTo(76,480);x.lineTo(-74,480);x.lineTo(-72,260);x.quadraticCurveTo(-112,232,-122,180);x.quadraticCurveTo(-128,130,-104,92);x.quadraticCurveTo(-92,58,-90,16);x.closePath();x.fill()};
function backHand(X,Y,z,f,r,C,ink='24,30,56'){const tk=f[4],tp=AD.th.map((q,i)=>[lerp(q[0],AD.tf[i][0],tk),lerp(q[1],AD.tf[i][1],tk)]);x.save();x.translate(X,Y);x.rotate(r);x.scale(z,z);
 cel(()=>{palm();for(let i=0;i<4;i++){const p=chain(i,f[i]);for(let j=1;j<p.length;j++)ca([p[j-1],p[j]],AD.w[i]*(1.02-.05*j))}for(let j=1;j<tp.length;j++)ca([tp[j-1],tp[j]],AD.tw*(1.02-.05*j))},C,{dx:5,dy:4,k:3});
 for(let i=0;i<4;i++){const p=chain(i,f[i]);x.save();x.translate(p[0][0],p[0][1]+16);x.rotate(AD.a[i]);stroke([-13,0,-6,-9,6,-9,13,0],4,`rgba(${ink},.3)`);x.restore();x.save();x.translate(p[1][0],p[1][1]);x.rotate(AD.a[i]);stroke([-9,0,-4,-5,4,-5,9,0],3.4,`rgba(${ink},.26)`);x.restore();
  const e=p[3];x.save();x.translate(e[0],e[1]);x.rotate(AD.a[i]);x.fillStyle='rgba(226,233,250,.34)';x.beginPath();x.roundRect(-11,-15,22,27,10);x.fill();x.restore()}x.restore()}
// a small child, same quiet figure as the grown-ups
const tod=(X,Y,h,c,t,o={})=>{x.save();x.translate(X,Y);x.scale(h/100*(o.f||1),h/100);x.rotate((o.w||0)*.06);const br=Math.sin(t*1.9)*.4,u=o.up===undefined?.1:o.up;
 cel(()=>{for(const s of[-1,1])ca([[s*4.6,-37],[s*5.6,-20],[s*6.4,-3],[s*6.4+2.4,-3]],8.4);x.beginPath();x.moveTo(-9.5,-60);x.quadraticCurveTo(0,-65,9.5,-60);x.lineTo(8.6,-36);x.quadraticCurveTo(0,-31,-8.6,-36);x.closePath();x.lineWidth=5;x.lineJoin='round';x.stroke();x.fill();
  for(const s of[-1,1]){const v=s>0&&o.wave?o.wave:u;ca([[s*11,-59],[s*lerp(16,21,v),lerp(-46,-66,v)],[s*lerp(17,26,v),lerp(-33,-82,v)]],6.4)}ca([[0,-62],[0,-72]],7);x.beginPath();x.ellipse(0,-82+br,15,17,0,0,7);x.fill()},c,{dx:1.2,dy:.8,k:2.6});x.restore()};
const mom=(X,Y,h,ps,t)=>{const u=h/100,hx=X+ps.h[0]*u,hy=Y+(ps.h[1]+1.6)*u;cel(()=>{x.beginPath();x.ellipse(hx,hy-1*u,11.2*u,12.4*u,0,0,7);x.fill();rf(hx-11.2*u,hy-1*u,22.4*u,17*u,5*u)},HAIR,{dx:3,dy:3,k:2});man(X,Y,h,ps,WAR,{});
 cel(()=>{x.beginPath();x.moveTo(hx-9*u,hy-1.5*u);x.quadraticCurveTo(hx-9*u,hy-11.5*u,hx,hy-11.6*u);x.quadraticCurveTo(hx+9*u,hy-11.5*u,hx+9*u,hy-1.5*u);x.quadraticCurveTo(hx+3*u,hy-7*u,hx-9*u,hy-1.5*u);x.closePath();x.fill()},HAIR,{dx:2,dy:2,k:2});
 x.save();x.translate(X,Y);x.scale(u,u);cel(()=>{for(const[s0,q]of[[-7,ps.a[0]],[7,ps.b[0]]])ca([[s0,-68.4],[lerp(s0,q[0],.4),lerp(-68.4,q[1],.4)]],6.8);x.beginPath();x.moveTo(-5,-71.4);x.quadraticCurveTo(0,-65.4,5,-71.4);x.lineTo(9.6,-70);x.lineTo(9.4,-60);x.quadraticCurveTo(8.2,-46,13.5,-21);x.quadraticCurveTo(0,-18,-13.5,-21);x.quadraticCurveTo(-8.2,-46,-9.4,-60);x.lineTo(-9.6,-70);x.closePath();x.fill()},BOR,{dx:.9,dy:.6,k:2.2});x.restore()};
const ik=(h,f,l)=>{const dx=f[0]-h[0],dy=f[1]-h[1],d=Math.min(Math.hypot(dx,dy),2*l-.01),a=Math.atan2(dy,dx)-Math.acos(d/(2*l));return[h[0]+Math.cos(a)*l,h[1]+Math.sin(a)*l]};
// a small house from the front. on = how lit the window is
const houseI=(X,Y,s,on=1,C=WOOD,kid)=>{x.save();x.translate(X,Y);x.scale(s,s);if(on>0)glow(0,-40,150,.5*on,WM);cel(()=>{rf(26,-128,16,40,2);pg([[-62,-70],[0,-128],[62,-70]]);x.lineWidth=8;x.lineJoin='round';x.beginPath();x.moveTo(-62,-70);x.lineTo(0,-128);x.lineTo(62,-70);x.closePath();x.stroke();rf(-48,-72,96,72,2)},C,{dx:3,dy:3,k:2});
 for(const q of[[-32,-54,26,26]]){co(rgb([20,24,42],[255,218,150],on));rf(...q,3)}co(rgb([24,26,44],[122,70,44],on));rf(8,-48,26,48,3);x.restore()};
function build(){
 const END=TL.dur,Q={dk:T(0,'dark'),sw:T(1,'switch'),wh:T(2,'which'),cr:T(2,'creaks'),dr:T(3,'drawer'),ju:T(3,'junk'),lo:T(5,'lost'),mk:T(5,'makes'),nw:T(5,'new'),nb:T(6,'neighborhood'),fi:T(7,'more'),he:T(7,'he',1),wy:T(7,'way'),pl:T(8,'old'),st:T(8,'stored'),el:T(8,'else'),ha:T(8,'somewhere',1),br:T(9,'your'),kl:T(10,'kitchen'),li:T(10,'light')};
 SKIP=/^(Walk through|your childhood|home\.)$/;
 const headline=al=>{if(al>0)at(al,()=>{x.save();x.shadowColor='#000';x.shadowBlur=26;fit('Walk through your',206,108,'#fff');fit('childhood home',322,108,'#f7d596');x.restore()})};
 const quad=(...p)=>pg(p.map(q=>PV(...q)));
 // ---- the hall, seen from the front door. k = how lit the kitchen at the end is
 const HB=2.05,HX=560,HC=-620,HF=420;
 const hallH=(k,t,z=1)=>{const D=(a,b)=>rgb(a,b,k),ds=[500,552,280,413];black();x.save();x.translate(620,780);x.scale(z,z);x.translate(-620,-780);
  x.fillStyle=gr([0,150,0,458],[[0,'rgb(4,4,9)'],[1,D([17,21,38],[50,36,38])]]);quad([-HX,HC,.7],[HX,HC,.7],[HX,HC,HB],[-HX,HC,HB]);
  x.fillStyle=gr([0,0,267,0],[[0,D([9,11,21],[13,10,17])],[1,D([29,35,62],[78,54,54])]]);quad([-HX,HC,.7],[-HX,HC,HB],[-HX,HF,HB],[-HX,HF,.7]);
  x.fillStyle=gr([1080,0,813,0],[[0,D([10,12,23],[18,13,19])],[1,D([31,37,65],[104,72,62])]]);quad([HX,HC,.7],[HX,HC,HB],[HX,HF,HB],[HX,HF,.7]);
  x.fillStyle=gr([0,1230,0,965],[[0,'rgb(5,5,10)'],[1,D([24,29,51],[96,62,48])]]);quad([-HX,HF,.7],[HX,HF,.7],[HX,HF,HB],[-HX,HF,HB]);
  co(D([34,41,71],[74,52,56]));quad([-HX,HC,HB],[HX,HC,HB],[HX,HF,HB],[-HX,HF,HB]);
  // rug
  co(D([33,27,48],[104,38,48]));quad([-90,HF,.76],[400,HF,.76],[400,HF,1.86],[-90,HF,1.86]);x.lineWidth=4;x.strokeStyle=D([52,48,78],[190,136,88]);x.beginPath();[[-60,.76],[-60,1.8],[370,1.8],[370,.76]].forEach((q,i)=>{const p=PV(q[0],HF,q[1]);x[i?'lineTo':'moveTo'](...p)});x.stroke();
  // the kitchen behind the doorway
  x.save();x.beginPath();x.rect(...ds);x.clip();co('#0c1020');x.fillRect(...ds);co('#2a3557');rf(532,606,96,112,4);co('#0c1020');x.fillRect(577,606,6,112);x.fillRect(532,660,96,6);
  at(k,()=>{x.fillStyle=gr([0,552,0,965],[[0,'#a8743f'],[.45,'#dda75c'],[1,'#9a6536']]);x.fillRect(...ds);co('#f3dcae');rf(526,600,108,124,5);co('#22305a');rf(534,608,92,108,3);co('#f3dcae');x.fillRect(576,608,7,108);x.fillRect(534,659,92,7);co('#e9eefc');ci(556,634,8);
   co('#6b4526');x.fillRect(480,800,190,170);co('#8f6238');x.fillRect(480,790,196,16);co('#4a2f1b');x.fillRect(560,812,4,150);cel(()=>{rf(520,752,62,40,8);rf(508,758,86,8,4)},BOR,{dx:3,dy:3,k:2});for(let i=0;i<2;i++){const p=(((t*.4+i/2)%1)+1)%1;x.beginPath();x.moveTo(542+i*18,744-p*34);x.quadraticCurveTo(552+i*18,730-p*34,542+i*18,716-p*34);x.lineWidth=5;x.lineCap='round';x.strokeStyle=`rgba(255,240,214,${.5*Math.sin(Math.PI*p)})`;x.stroke()}
   mom(706,950,306,{...POSE.hold,h:[-3,-86.5],a:[[-14,-57],[-24,-50]],b:[[13,-55],[2,-47]]},t);
   x.lineWidth=5;x.strokeStyle='#4a2f1b';x.beginPath();x.moveTo(640,552);x.lineTo(640,588);x.stroke();glow(640,628,190,.95,'255,232,180');co('#8e3341');pg([[618,586],[662,586],[688,624],[592,624]]);co('#fff3d6');x.beginPath();x.ellipse(640,626,30,9,0,0,7);x.fill()});x.restore();
  x.lineWidth=15;x.lineJoin='miter';x.strokeStyle=D([66,76,114],[206,158,104]);x.beginPath();x.moveTo(ds[0]-6,966);x.lineTo(ds[0]-6,ds[1]-6);x.lineTo(ds[0]+ds[2]+6,ds[1]-6);x.lineTo(ds[0]+ds[2]+6,966);x.stroke();
  // light on the floor
  if(k>0){glow(640,760,520,.34*k,WM);x.fillStyle=gr([0,965,0,1200],[[0,`rgba(255,214,146,${.62*k})`],[1,'rgba(255,214,146,0)']]);pg([[500,966],[780,966],[1010,1230],[330,1230]])}
  // photos on the right wall
  for(const[a,b,y0,y1]of[[1.02,1.2,-250,-60],[1.3,1.46,-270,-90],[1.57,1.7,-250,-60]]){co(D([64,74,110],[196,146,92]));quad([HX,y0,a],[HX,y0,b],[HX,y1,b],[HX,y1,a]);co(D([20,24,42],[70,48,52]));quad([HX,y0+22,a+.025],[HX,y0+22,b-.02],[HX,y1-22,b-.02],[HX,y1-22,a+.025]);const c=PV(HX,(y0+y1)/2+18,(a+b)/2),r=30/((a+b)/2);for(const[i,s]of[[0,1],[1,.8]]){co(D([72,84,124],i?[169,182,214]:[243,217,164]));x.beginPath();x.ellipse(c[0]+(i?1:-1)*r*.42,c[1]-r*.4*s,r*.26,r*.36,0,0,7);x.fill();x.beginPath();x.ellipse(c[0]+(i?1:-1)*r*.42,c[1]+r*.55,r*.36,r*.6*s,0,0,7);x.fill()}}
  // stairs on the left
  const N=11,A=-HX,B=-226,sh=60,z0=1.1,dz=(HB-z0)/N;for(let i=N-1;i>=0;i--){const a=z0+i*dz,b=a+dz,y0=HF-i*sh,y1=y0-sh,f=i/N;co(D([15,18,33],[52,36,38]));quad([B,HF,a],[B,HF,b],[B,y1,b],[B,y1,a]);co(D([24+10*f,29+12*f,52+18*f],[60+34*f,42+22*f,46+12*f]));quad([A,y0,a],[B,y0,a],[B,y1,a],[A,y1,a]);if(y1>4){co(D([44,52,86],[128,88,68]));quad([A,y1,a],[B,y1,a],[B,y1,b],[A,y1,b])}}
  x.lineCap='round';for(let i=N-1;i>=0;i--){const a=z0+(i+.5)*dz,y1=HF-(i+1)*sh,p=PV(B,y1,a),q=PV(B,y1-205,a);x.lineWidth=9/a;x.strokeStyle=D([62,72,108],[166,118,78]);x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke()}
  {const p=PV(B,HF-sh*.5-205,z0),q=PV(B,HF-sh*N-205,HB),n=PV(B,HF,z0);x.lineWidth=17;x.strokeStyle=D([82,94,136],[206,152,98]);x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke();x.lineWidth=26;x.beginPath();x.moveTo(n[0],n[1]-10);x.lineTo(p[0],p[1]-14);x.stroke();co(D([96,108,150],[228,176,116]));ci(p[0],p[1]-30,19)}
  // you, when you were small
  const kx=478,ky=1098;x.fillStyle=gr([0,ky,0,ky+140],[[0,`rgba(4,4,10,${.35+.3*k})`],[1,'rgba(4,4,10,0)']]);pg([[kx-26,ky-4],[kx+34,ky-4],[kx-10,ky+150],[kx-120,ky+150]]);tod(kx,ky,318,mixC(['#6d7aa3','#434e77','#2b3353'],FIG,k),t);x.restore();floorFade(1120,1270)};
 const s0=t=>{const off=ease((t-Q.dk+.1)/.13);hallH(1-off,t,1+.035*ease(t/3));headline(1-ease((t-S(1)+.42)/.22))};
 // ---- the hand finds the switch
 const s1=t=>{const a=S(1)-.14,ck=Q.sw+.3,on=cl((t-ck)/.08),p=ease((t-a)/(ck-a-.16)),pr=Math.exp(-Math.pow((t-ck)/.1,2)),X=lerp(214,742,p)+Math.sin(p*10)*20*(1-p),Y=lerp(1010,892,p)+Math.cos(p*8)*30*(1-p)-12*pr,r=lerp(-.12,.3,p),SW=[700,610];
  black();co(rgb([15,18,33],[96,68,58],on));x.fillRect(-100,-100,W+200,H+200);for(let i=0;i<13;i++){x.fillStyle=`rgba(${on>.5?'255,214,160':'150,172,236'},${.022+.05*on})`;x.fillRect(236+i*88,-100,36,H+200)}
  // the door frame, with the marks of how tall you were
  co(rgb([25,30,52],[168,122,82],on));x.fillRect(-100,-100,306,H+200);co(rgb([34,40,68],[202,152,102],on));x.fillRect(150,-100,40,H+200);co(rgb([10,12,22],[62,42,38],on));x.fillRect(190,-100,16,H+200);
  if(on>0)at(on,()=>{[[1050,'5'],[948,'6'],[858,'7'],[772,'8'],[696,'9'],[610,'10'],[508,'12']].forEach(([y,n],i)=>{x.lineWidth=6;x.lineCap='round';x.strokeStyle='rgba(62,36,24,.85)';x.beginPath();x.moveTo(98,y+(i%2?2:-2));x.lineTo(150,y);x.stroke();num(n,58,y,44,'rgba(62,36,24,.9)')})});
  if(on>0){glow(560,180,1000,.55*on,WM);glow(...SW,330,.35*on,WM)}
  x.save();x.translate(...SW);const PC=mixC(['#6a7398','#464f74','#2c334f'],['#fff6e2','#e6d3ab','#ab8d60'],on);cel(()=>rf(-88,-136,176,272,24),PC,{dx:5,dy:5,k:2});co(rgb([44,50,76],[176,148,104],on));rf(-46,-86,92,172,14);co(on>.5?'#fff9ea':'#7d87ae');rf(-40,on>.5?-80:-2,80,82,10);co(on>.5?'#d9c395':'#59628a');rf(-40,on>.5?2:-80,80,78,10);co(rgb([40,46,72],[160,132,92],on));for(const q of[-112,112])ci(0,q,6);x.restore();
  const HC2=mixC(['#8592b8','#55628c','#363f62'],FIG,on),z=1.12;x.save();const g=[X-Math.sin(r)*300*z,Y+Math.cos(r)*300*z];backHand(X,Y,z,[.02,.16+.1*p,.22+.12*p,.26+.12*p,.25],r,HC2);cel(()=>{x.save();x.translate(...g);x.rotate(r);rf(-104,-34,208,900,26);x.restore()},mixC(['#5f4660','#3c2a42','#281b2e'],SLV,on),{dx:6,dy:5,k:3});cel(()=>{x.save();x.translate(...g);x.rotate(r);rf(-114,-46,228,66,22);x.restore()},mixC(['#5f4660','#3c2a42','#281b2e'],SLV,on),{dx:6,dy:5,k:3});x.restore();
  x.fillStyle=(()=>{const q=x.createRadialGradient(600,640,220,600,700,900);q.addColorStop(0,'rgba(3,2,4,0)');q.addColorStop(1,`rgba(3,2,4,${.82-.12*on})`);return q})();x.fillRect(-100,-100,W+200,H+200);floorFade(1120,1290)};
 // ---- up the stairs at night, over the one that creaks
 const s2=t=>{const a=S(2)-.14,SX=30,SY=1168,SW=98,SH=60,h=520,u=h/100,at0=k=>[SX+k*SW+56,SY-k*SH-3],CK=4,hov=ease((t-Q.wh+.1)/.34),go=ease((t-Q.cr-.06)/.34),cr=ease((t-Q.cr+.12)/.2);
  bg(NAVY,.95);glow(760,420,560,.2,BL);
  // a window with the moon, high on the wall
  co('#1a2342');rf(716,300,210,250,8);co('#cdd8f6');ci(842,378,30);co('#1a2342');ci(856,368,26);co('#46557c');x.fillRect(816,300,9,250);x.fillRect(716,420,210,9);x.lineWidth=12;x.strokeStyle='#46557c';x.beginPath();x.roundRect(716,300,210,250,8);x.stroke();
  // rail behind
  x.lineCap='round';for(let k=-1;k<12;k++){const p=at0(k);x.lineWidth=8;x.strokeStyle='#2b3354';x.beginPath();x.moveTo(p[0]-8,p[1]);x.lineTo(p[0]-8,p[1]-262);x.stroke()}x.lineWidth=17;x.strokeStyle='#465078';x.beginPath();x.moveTo(at0(-2)[0],at0(-2)[1]-262);x.lineTo(at0(12)[0],at0(12)[1]-262);x.stroke();
  // steps
  const seg=(k0,k1,C)=>cel(()=>{x.beginPath();x.moveTo(SX+k0*SW,1500);for(let k=k0;k<k1;k++){x.lineTo(SX+k*SW,SY-k*SH);x.lineTo(SX+(k+1)*SW+(k===k1-1?0:0),SY-k*SH)}x.lineTo(SX+k1*SW,1500);x.closePath();x.fill()},C,{dx:3,dy:5,k:2});seg(-2,12,['#6573a0','#28304e','#1c2239']);
  for(let k=-2;k<12;k++){co('#7e8cba');rf(SX+k*SW-8,SY-k*SH-9,SW+10,10,4)}
  // the one that creaks
  {const p=[SX+CK*SW,SY-CK*SH],w=Math.sin(t*38)*2.4*Math.exp(-Math.max(0,t-Q.cr)*3)*(t>Q.cr-.1?1:0);if(cr>0){glow(p[0]+48,p[1],150,.6*cr,'214,96,104')}x.save();x.translate(p[0]+46,p[1]+w);x.rotate(.05*(1-cr*.4));co(cr>0?rgb([126,140,186],[214,96,104],cr):'#7e8cba');rf(-56,-9,110,13,4);x.restore();x.lineWidth=5;x.strokeStyle=`rgba(214,96,104,${.95*cr})`;x.beginPath();x.moveTo(p[0]+30,p[1]+10);x.lineTo(p[0]+44,p[1]+26);x.lineTo(p[0]+38,p[1]+40);x.lineTo(p[0]+54,p[1]+56);x.stroke()}
  // feet: left foot 1 -> 3, right foot 2 -> above the creaky one -> 5
  const mv=(A,B,k,lift)=>[lerp(A[0],B[0],k),lerp(A[1],B[1],k)-Math.sin(Math.PI*k)*lift],l1=ease((t-a-.06)/.5),L=mv(at0(1),at0(3),l1,46),hv=[at0(CK)[0]-2,at0(CK)[1]-26];let R=mv(at0(2),hv,hov,34);if(go>0)R=mv(hv,at0(5),go,40);
  const l2=ease((t-Q.cr-.42)/.36),L2=l2>0?mv(L,at0(6),l2,50):L,wt=go*.62+hov*(1-go)*.12,px=lerp(L2[0],R[0],.42+.12*wt)+6,low=Math.max(L2[1],R[1]),hi=Math.min(L2[1],R[1]),py=lerp(low,hi,.16+.36*wt)-40.4*u,o=[px,py+43*u],f=q=>[(q[0]-o[0])/u,(q[1]-o[1])/u],bal=hov*(1-go);
  const l=f(L2),r=f(R);man(o[0],o[1],h,{h:[4+2*bal,-87],s:[1.5,-68.5],p:[0,-43],a:[[lerp(-11,-19,bal),lerp(-56,-60,bal)],[lerp(-9,-29,bal),lerp(-42,-62,bal)]],b:[[lerp(13,16,bal),-57],[lerp(23,29,bal),lerp(-50,-58,bal)]],l:[ik([-2.6,-43],l,21.6),l],r:[ik([2.6,-43],r,21.6),r]},FIG,{t});
  if(cr>0)for(let i=0;i<3;i++){const p=[SX+CK*SW+48,SY-CK*SH-34],q=cl((t-Q.cr+.05-i*.1)/.7);if(q>0&&q<1){x.beginPath();x.arc(p[0]+66,p[1]+58,34+q*62,-.95,.25);x.lineWidth=6*(1-q);x.lineCap='round';x.strokeStyle=`rgba(230,132,136,${.9*(1-q)})`;x.stroke()}}
  floorFade(1120,1290)};
 // ---- the junk drawer, seen from above
 const STL=['#d8dde8','#98a1b4','#626b80'],GLD=['#f3d9a4','#c99f58','#86663a'];
 const it={bat:()=>{cel(()=>rf(-17,-44,34,88,6),DIM,{dx:3,dy:3,k:2});co('#d3ab66');rf(-17,-44,34,30,6);co(STL[0]);rf(-7,-52,14,10,3)},
  sci:()=>{x.lineWidth=15;x.strokeStyle='#8e3341';for(const s of[-1,1]){x.beginPath();x.ellipse(s*32,86,24,33,s*-.24,0,7);x.stroke()}cel(()=>{pg([[-24,60],[-6,50],[22,-104],[10,-108]]);pg([[24,60],[6,50],[-22,-104],[-10,-108]])},STL,{dx:3,dy:2,k:2});co('#4d566b');ci(0,28,8)},
  tape:()=>{cel(()=>ci(0,0,56),['#e6cf9a','#c4a468','#8c7040'],{dx:4,dy:4,k:2});co('#e9eefc');ci(0,0,38);co('#241b1e');ci(0,0,31)},
  key:()=>{x.lineWidth=11;x.strokeStyle=GLD[1];x.beginPath();x.arc(0,-40,20,0,7);x.stroke();cel(()=>{rf(-6,-20,12,84,4);rf(4,34,20,11,2);rf(4,52,15,11,2)},GLD,{dx:2,dy:2,k:2})},
  pen:c=>()=>{cel(()=>{rf(-9,-96,18,172,7);pg([[-9,72],[9,72],[0,98]])},c,{dx:3,dy:2,k:2});co('rgba(255,255,255,.35)');x.fillRect(-9,-54,18,6)},
  bulb:()=>{glow(0,-20,80,.18,WM);cel(()=>{ci(0,-26,42);pg([[-24,2],[24,2],[17,34],[-17,34]])},['#fff1cf','#e8cb8d','#b08c50'],{dx:4,dy:4,k:2});co('#7c869c');rf(-17,32,34,32,6);co('#565f75');for(const q of[40,50])x.fillRect(-17,q,34,4)},
  cab:()=>{x.lineWidth=11;x.lineCap='round';x.strokeStyle='#aab3c8';x.beginPath();x.moveTo(-120,40);x.bezierCurveTo(-60,-90,30,-70,10,0);x.bezierCurveTo(-10,70,-90,40,-40,-20);x.bezierCurveTo(10,-80,100,-60,96,20);x.stroke();co('#d8dde8');rf(76,14,40,48,8);co('#8a93a8');rf(83,60,7,20,2);rf(102,60,7,20,2)},
  band:c=>()=>{x.lineWidth=7;x.strokeStyle=c;x.beginPath();x.ellipse(0,0,40,25,.3,0,7);x.stroke()},
  menu:()=>{cel(()=>rf(-84,-112,168,224,5),['#e9e2cf','#cfc6ae','#9d9478'],{dx:4,dy:4,k:2});co('#8e3341');rf(-54,-86,108,20,8);co('rgba(60,50,44,.5)');for(let i=0;i<6;i++)rf(-58,-42+i*24,i%2?84:112,9,4)},
  coin:()=>{cel(()=>ci(0,0,22),GLD,{dx:3,dy:3,k:2});co('rgba(90,64,30,.5)');ci(0,0,11)},
  btn:c=>()=>{cel(()=>ci(0,0,21),c,{dx:3,dy:3,k:2});co('#1a1420');for(const q of[[-6,-6],[6,-6],[-6,6],[6,6]])ci(...q,3.4)},
  mat:()=>{cel(()=>rf(-44,-32,88,64,5),BOR,{dx:3,dy:3,k:2});co('#f3d9a4');rf(-30,-15,60,30,4);co('#8e3341');for(const q of[-14,0,14])x.fillRect(q-2,-9,4,18)},
  drv:()=>{cel(()=>rf(-15,16,30,86,12),BOR,{dx:3,dy:3,k:2});cel(()=>{rf(-5,-92,10,110,2);rf(-8,-98,16,16,2)},STL,{dx:2,dy:2,k:2})},
  can:c=>()=>{cel(()=>rf(-7,-46,14,92,3),c,{dx:2,dy:2,k:2});x.lineWidth=3;x.strokeStyle='#e9eefc';x.beginPath();x.moveTo(0,-46);x.lineTo(2,-60);x.stroke()}};
 const JK=[['menu',150,470,-.22],['cab',330,250,.15],['tape',420,520,0],['sci',150,220,.62],['bulb',462,370,.75],['bat',292,420,1.25],['bat',330,486,.35],['key',74,610,2.2],['pen',BOR,250,600,1.35],['pen',FIG,440,118,1.9],['drv',250,120,1.15],['band','#c46a72',360,360,0],['band','#6c7ca6',98,340,.9],['coin',214,352,0],['coin',470,612,0],['btn',FIG,384,640,0],['btn',WAR,82,130,0],['mat',470,220,.3],['can',FIG,300,320,.9],['can',WAR,322,338,1.2],['btn',BOR,196,660,0]];
 const put=(q,k)=>{const n=q.length-3,fn=q.length===5?it[q[0]](q[1]):it[q[0]],[X,Y,r]=q.slice(-3);x.save();x.translate(X,Y);x.rotate(r+k);co('rgba(6,4,8,.35)');fn();x.restore()};
 const s3=t=>{const a=S(3)-.14,op=k=>ease(k),m=back(cl((t-Q.dr+.16)/.55)),sL=ease((t-a-.05)/.3)*(1-ease((t-Q.dr+.14)/.3)),TY=330;bg(BORD,.8);
  const box=(X,w,len,fn,al=1)=>{if(len<4)return;x.save();x.beginPath();x.rect(X-20,TY,w+40,len+90);x.clip();x.translate(X,TY+len-740);co('#0b080c');rf(-14,0,w+28,760,8);cel(()=>{rf(-10,-20,w+20,760,8)},['#8a6a58','#5d4238','#3d2a26'],{dx:4,dy:4,k:2});co('#2b1e21');rf(12,0,w-24,716,4);x.save();x.beginPath();x.rect(12,0,w-24,716);x.clip();fn();const g=x.createLinearGradient(0,740-len,0,740-len+190);g.addColorStop(0,'rgba(4,3,6,.88)');g.addColorStop(1,'rgba(4,3,6,0)');x.fillStyle=g;x.fillRect(0,740-len,w,190);x.restore();x.restore();
   cel(()=>rf(X-20,TY+len-4,w+40,46,8),['#a9826a','#735344','#4a342e'],{dx:4,dy:4,k:2});cel(()=>rf(X+w/2-62,TY+len+40,124,20,10),STL,{dx:3,dy:3,k:2})};
  // the tidy ones on both sides
  const fork=(X,Y)=>{x.save();x.translate(X,Y);cel(()=>{rf(-6,-20,12,170,6);rf(-20,-70,40,56,12)},STL,{dx:2,dy:2,k:2});co('#2b1e21');for(const q of[-9,0,9])x.fillRect(q-2.5,-74,5,38);x.restore()},spoon=(X,Y)=>{x.save();x.translate(X,Y);cel(()=>{rf(-6,-20,12,170,6);x.beginPath();x.ellipse(0,-44,21,32,0,0,7);x.fill()},STL,{dx:2,dy:2,k:2});x.restore()};
  at(.75,()=>{box(-150,360,60+230*sL,()=>{for(let i=0;i<4;i++)fork(190+i*44,560)});box(870,360,60+230*sL,()=>{for(let i=0;i<4;i++)spoon(44+i*46,560)})});
  // the one with everything in it
  if(m>0)glow(540,760,520,.2*cl(m),WM);box(270,540,60+680*m,()=>{const j=(1-cl((t-Q.dr)/.9))*.5;JK.forEach((q,i)=>put(q,Math.sin(t*9+i*2)*.05*j))});
  // counter on top
  cel(()=>rf(-40,150,W+80,TY-140,10),['#7b6a8e','#40344f','#2a2237'],{dx:3,dy:6,k:2});const g=x.createLinearGradient(0,150,0,TY);g.addColorStop(0,'rgba(3,2,4,1)');g.addColorStop(1,'rgba(3,2,4,.25)');x.fillStyle=g;x.fillRect(-60,-100,W+120,TY+90);x.fillStyle='rgba(3,2,4,.5)';x.fillRect(-60,TY,W+120,14);floorFade(1130,1290)};
 // ---- a whole house in your head
 const plan=(t,k,wk)=>{const L=[[[-86,-96],[86,-96],[86,92],[22,92]],[[-14,92],[-86,92],[-86,-96]],[[-86,6],[-44,6]],[[-14,6],[-14,-96]],[[-14,6],[-14,34]],[[30,6],[86,6]],[[22,92],[22,58]],[[-14,60],[-14,92]]];co(`rgba(243,200,130,${.1*k})`);x.fillRect(-86,-96,172,188);x.fillStyle=`rgba(255,214,146,${.5*k})`;x.fillRect(-12,-94,96,98);glow(36,-46,80,.7*k,WM);x.lineWidth=6;x.lineCap='round';x.lineJoin='round';x.strokeStyle=`rgba(255,232,188,${k})`;for(const p of L){x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.stroke()}
  x.lineWidth=3;x.strokeStyle=`rgba(255,232,188,${.55*k})`;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-82+i*10,30);x.lineTo(-82+i*10,56);x.stroke()}x.strokeRect(-72,-80,40,48);x.beginPath();x.arc(38,-46,17,0,7);x.stroke();
  const P=[[4,118],[4,22],[12,-10],[8,-26]],s=cl(wk)*(P.length-1),i=Math.min(P.length-2,Math.floor(s)),q=[0,1].map(j=>lerp(P[i][j],P[i+1][j],s-i));if(k>.3){glow(q[0],q[1],26,.9,BL);co('#dbe4ff');ci(q[0],q[1],8)}};
 const s4=t=>{const a=S(4)-.14,k=ease((t-a-.05)/.35);bg(BORD,.95);glow(540,700,460,.16,WM);head({y:760,z:1.72},()=>{x.save();x.translate(0,-6);x.scale(1.02,1.02);plan(t,k,(t-a-.3)/1.2);x.restore()})};
 // ---- the man who lost the part that makes new memories
 const headC=(C,y,z,fn)=>{x.save();x.translate(540,y);x.scale(z,z);cel(()=>{rf(-50,90,100,170,20);x.beginPath();x.moveTo(-50,212);x.bezierCurveTo(-78,254,-260,262,-292,392);x.lineTo(-306,620);x.lineTo(306,620);x.lineTo(292,392);x.bezierCurveTo(260,262,78,254,50,212);x.closePath();x.fill()},C,{dx:8,dy:6,k:4});co('rgba(20,22,30,.45)');pg([[-49,128],[49,128],[50,186],[0,214],[-50,182]]);cel(()=>{headP();x.fill()},C,{dx:8,dy:6,k:4});x.save();headP();x.clip();x.fillStyle='rgba(7,8,16,.96)';x.fillRect(-200,-200,400,400);fn();x.restore();headP();x.lineWidth=4;x.strokeStyle=C[0];x.stroke();x.restore();floorFade()};
 const hipP=()=>{x.beginPath();x.moveTo(-26,26);x.bezierCurveTo(-14,4,20,0,34,16);x.bezierCurveTo(42,28,30,36,20,30)};
 const hip=(on,gone)=>{if(on>0){glow(8,20,74,.9*on,WM);hipP();x.lineWidth=15;x.lineCap='round';x.strokeStyle=`rgba(255,226,170,${on})`;x.stroke()}if(gone>0){x.save();x.globalAlpha*=gone;hipP();x.lineWidth=17;x.lineCap='round';x.strokeStyle='#07080f';x.stroke();x.setLineDash([4,7]);x.lineWidth=2.6;x.strokeStyle='#aab3c8';x.beginPath();x.moveTo(-34,30);x.bezierCurveTo(-22,-6,28,-10,42,14);x.bezierCurveTo(52,34,30,48,16,38);x.bezierCurveTo(8,32,24,22,14,18);x.bezierCurveTo(-4,14,-14,26,-20,34);x.closePath();x.stroke();x.restore()}};
 const PIC=[()=>{co('#5b2632');rf(-20,-30,40,70,3);co('#d3ab66');ci(12,6,4);co('#f3d9a4');rf(-10,-20,20,16,2)},()=>{co(FIG[1]);ci(0,-10,16);x.beginPath();x.ellipse(0,38,28,26,0,0,7);x.fill()},()=>{co('#c9ced6');rf(-20,-12,34,36,5);x.lineWidth=6;x.strokeStyle='#c9ced6';x.beginPath();x.arc(16,4,10,-1.4,1.4);x.stroke();for(const q of[-10,4]){x.lineWidth=4;x.beginPath();x.moveTo(q,-20);x.quadraticCurveTo(q+6,-28,q,-36);x.stroke()}},()=>{co('#46557c');x.fillRect(-4,-6,8,50);co(FIG[0]);rf(-34,-26,68,24,4);co('#1c1d33');rf(-24,-18,48,7,3)}];
 const mem=(X,Y,r,i,a,o={})=>{if(a<=0||r<=1)return;x.save();x.globalAlpha*=a;glow(X,Y,r*1.8,.34,o.c||BL);x.translate(X,Y);x.scale(r/50,r/50);x.save();x.beginPath();x.arc(0,0,50,0,7);x.clip();co('#1c1d33');x.fillRect(-60,-60,120,120);PIC[i%4]();x.restore();x.beginPath();x.arc(0,0,50,0,7);x.lineWidth=4;x.strokeStyle=o.e||FIG[0];x.stroke();x.restore()};
 const s5=t=>{const d=t-Q.lo,g=d<0?0:d<.5?(Math.sin(d*46)>.1?.75:.25)*cl(d/.12):1,on=ease((t-S(5)+.05)/.3);bg(GREY,1);headC(STE,770,1.72,()=>{x.save();x.translate(0,-10);x.scale(1.15,1.15);brain();hip(on*(1-g)*(.85+.15*Math.sin(t*5)),g);x.restore()});
  for(let i=0;i<4;i++){const u=(t-Q.mk+.12-i*.2)/.95;if(u<=0||u>=1)continue;const s=i%2?1:-1,e=ease(u),X=lerp(540+s*470,540+s*70,e),Y=lerp([520,600,900,830][i],785,e)-Math.sin(Math.PI*u)*46,f=cl((u-.55)/.4);mem(X,Y,lerp(66,42,e),i,cl(u*5)*(1-f));if(f>0){x.save();x.globalAlpha=Math.sin(Math.PI*f)*.9;x.setLineDash([5,11]);x.lineWidth=4;x.lineCap='round';x.strokeStyle='#aab3c8';x.beginPath();x.arc(X,Y,lerp(66,42,e)+f*16,0,7);x.stroke();x.restore()}}};
 // ---- two maps: the new streets never stay, the old ones never left
 const road=(P,v,c,k=1)=>{const L=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];for(let j=0;j<14;j++){const u=j/14,a=u*u,b=a*u;L.push([0,1].map(q=>.5*(2*p1[q]+(p2[q]-p0[q])*u+(2*p0[q]-5*p1[q]+4*p2[q]-p3[q])*a+(3*p1[q]-p0[q]-3*p2[q]+p3[q])*b)))}}L.push(P[P.length-1]);const n=Math.max(1,Math.floor((L.length-1)*k)),f=(L.length-1)*k-n;x.beginPath();for(let i=0;i<=n;i++)x[i?'lineTo':'moveTo'](...L[i]);let e=L[n];if(f>0&&L[n+1]){e=[lerp(L[n][0],L[n+1][0],f),lerp(L[n][1],L[n+1][1],f)];x.lineTo(...e)}x.lineWidth=v;x.lineCap='round';x.lineJoin='round';x.strokeStyle=c;x.stroke();return e};
 const GX=[150,410,670,930],GYY=[470,690,910,1120],NC=['#4c5575','#343b57','#23283d'];
 const s6=t=>{const a=S(6)-.14,W0=[[410,910],[670,910],[670,690],[410,690],[410,910]],tt=(t-a)/2.5*4,i=Math.min(3,Math.max(0,Math.floor(tt))),f=ease(cl((tt-i)*1.25)),p=[0,1].map(j=>lerp(W0[i][j],W0[i+1][j],f)),qn=ease((t-Q.nb+.1)/.3),mv=f>.02&&f<.98;black();
  for(const X of GX){x.lineWidth=46;x.lineCap='butt';x.strokeStyle='#222840';x.beginPath();x.moveTo(X,300);x.lineTo(X,1300);x.stroke()}for(const Y of GYY){x.lineWidth=46;x.strokeStyle='#222840';x.beginPath();x.moveTo(-60,Y);x.lineTo(1140,Y);x.stroke()}
  x.setLineDash([20,22]);x.lineWidth=4;x.strokeStyle='#4a5378';for(const X of GX){x.beginPath();x.moveTo(X,300);x.lineTo(X,1300);x.stroke()}for(const Y of GYY){x.beginPath();x.moveTo(-60,Y);x.lineTo(1140,Y);x.stroke()}x.setLineDash([]);
  for(let r=0;r<5;r++)for(let c=0;c<5;c++){const X=20+c*260,Y=400+r*220;for(const s of[-46,46])houseI(X+s,Y+36,.62,0,NC)}
  // what he has left behind him is gone again
  const g=x.createRadialGradient(p[0],p[1]-60,120,p[0],p[1]-60,430);g.addColorStop(0,'rgba(3,2,4,0)');g.addColorStop(.55,'rgba(3,2,4,.72)');g.addColorStop(1,'rgba(3,2,4,.985)');x.fillStyle=g;x.fillRect(-100,-100,W+200,H+200);glow(p[0],p[1]-60,250,.2,'190,200,224');
  co('rgba(3,3,8,.55)');x.beginPath();x.ellipse(p[0],p[1]+4,46,13,0,0,7);x.fill();man(p[0],p[1]+4,300,mv?walk(POSE.stand,t*1.7,.8):POSE.stand,STE,{t,f:i===2?-1:1});if(qn>0)at(qn,()=>num('?',p[0]+(1-qn)*0,p[1]-370-qn*8,150,'#f3f5fb'));floorFade(1130,1290)};
 const RD=[[[-60,1090],[180,1030],[420,1046],[690,980],[1140,1000]],[[180,1030],[232,850],[170,660],[230,480],[210,300]],[[420,1046],[452,860],[420,700],[560,590],[770,560]],[[232,850],[452,860],[700,800],[930,836],[1140,820]],[[770,560],[846,690],[700,800],[690,980]],[[170,660],[420,700]],[[770,560],[960,500],[1140,520]]];
 const ROUTE=[[180,1030],[420,1046],[452,860],[420,700],[560,590],[770,560]];
 const s7=t=>{const a=S(7)-.14,wa=ease((t-a)/.5),k=ease((t-Q.he+.05)/(Q.wy-Q.he+.3)),hm=ease((t-Q.wy-.05)/.35),yr=ease((t-Q.fi+.06)/.3)*(1-ease((t-Q.he+.12)/.25)),n=Math.round(50*ease((t-Q.fi+.05)/.75));bg(BORD,1);glow(640,700,620,.18*wa,WM);
  // river and bridge
  road([[1140,640],[960,690],[880,900],[960,1100],[930,1300]],74,'#1d2a4c');road([[1140,640],[960,690],[880,900],[960,1100],[930,1300]],52,'#26365f');
  for(const p of RD)road(p,50,'#5a3a3a');for(const p of RD){x.setLineDash([18,22]);road(p,4,'rgba(243,200,140,.4)');x.setLineDash([])}
  const HC3=['#a37a5e','#6d4c40','#46302c'];for(const[X,Y,s]of[[96,930,.8],[330,960,.85],[326,770,.8],[80,560,.85],[330,560,.9],[560,770,.85],[590,930,.8],[1010,760,.7],[440,470,.8],[110,390,.75],[980,430,.75]])houseI(X,Y,s,.28,HC3);
  // trees, the school and a swing
  for(const[X,Y,r]of[[690,690,34],[640,726,28],[742,704,26],[330,424,30],[372,444,24],[1000,960,30],[80,760,26],[800,890,30]]){co('#3a2a2a');x.fillRect(X-4,Y,8,r+10);cel(()=>ci(X,Y,r),['#7f9a7d','#4d6650','#334638'],{dx:4,dy:4,k:2})}
  // the way home
  if(k>0){road(ROUTE,30,'rgba(255,214,146,.28)',k);const e=road(ROUTE,14,'#ffe2ab',k);glow(e[0],e[1],110,.8*(1-hm*.7),WM);if(k<1){co('#fff3d6');ci(...e,15)}}
  glow(812,470,280,.75*hm,WM);houseI(812,540,1.75+.12*hm,.12+.88*hm,mixC(HC3,['#e0b27c','#a9744a','#6d4630'],hm));
  co('rgba(3,3,8,.5)');x.beginPath();x.ellipse(180,1034,40,12,0,0,7);x.fill();man(180,1034,290,POSE.stand,STE,{t});
  if(yr>0)at(yr,()=>{x.fillStyle=gr([0,430,0,640],[[0,'rgba(3,2,4,.93)'],[1,'rgba(3,2,4,0)']]);x.fillRect(-100,-100,W+200,740);x.save();x.shadowColor='#000';x.shadowBlur=30;num(n>=50?'50+':String(n),540,250,190,'#fff');num('years before',540,382,66,'#f7d596');x.restore()});floorFade(1110,1290)};
 // ---- kept somewhere else
 const s8=t=>{const a=S(8)-.14,mvk=ease((t-Q.st)/(Q.el-Q.st+.3)),ls=ease((t-Q.ha-.35)/.45),pu=.5+.5*Math.sin(t*4),pl=ease((t-Q.pl+.12)/.35);bg(NAVY,1);glow(540,740,560,.16,BL);x.save();x.translate(540,740);x.scale(4,4);brain();hip((1-mvk*.75)*(1-ls)*(.8+.2*pu),ls);
  // three old places travel out to the edge
  const TO=[[-44,-46,1],[36,-52,.74],[-72,6,.62]];TO.forEach(([X,Y,s],i)=>{const m=ease((t-Q.st+.02-i*.16)/(Q.el-Q.st+.2)),b=[6,18],c=[lerp(b[0],X,.45)+(i===1?18:-18),lerp(b[1],Y,.6)-16],u=m,p=[0,1].map(j=>(1-u)*(1-u)*b[j]+2*(1-u)*u*c[j]+u*u*[X,Y][j]),z=pl*lerp(.42,1,m)*s;if(m>0){x.lineWidth=2.4;x.lineCap='round';x.strokeStyle=`rgba(255,222,164,${.5*cl(m*3)*(1-ls*.65)})`;x.beginPath();x.moveTo(...b);for(let q=1;q<=16;q++){const v=u*q/16;x.lineTo(...[0,1].map(j=>(1-v)*(1-v)*b[j]+2*(1-v)*v*c[j]+v*v*[X,Y][j]))}x.stroke()}
   if(z>0&&(i===0||m>0)){glow(p[0],p[1],44*z,(.5+.25*pu*ls)*cl(z*2),WM);x.save();x.translate(p[0],p[1]);x.scale(.3*z,.3*z);if(i===0)houseI(0,56,1,1,['#e0b27c','#a9744a','#6d4630']);else if(i===1){co('#f3d9a4');x.fillRect(-4,-80,7,46);pg([[3,-80],[34,-68],[3,-56]]);cel(()=>{rf(-70,-20,140,70,3);rf(-26,-42,52,92,3)},['#e0b27c','#a9744a','#6d4630'],{dx:3,dy:3,k:2});co('#ffdf9e');for(const q of[-54,32])rf(q,0,22,24,2);co('#5b3524');rf(-12,14,24,36,2)}else{co('#8a5c34');x.fillRect(-7,4,14,54);cel(()=>{ci(0,-22,46);ci(-30,2,28);ci(30,2,28)},['#a9c39f','#6d8a6c','#475d48'],{dx:4,dy:4,k:2})}x.restore()}});x.restore();floorFade(1110,1290)};
 // ---- you moved out
 const s9=t=>{const a=S(9)-.14,k=(t-a)/(S(10)-a),on=ease((t-Q.br+.1)/.35),z=lerp(1,1.09,ease(k)),X=lerp(640,900,ease(cl(k*1.15)));bg(NAVY,1);co('#dbe4ff');for(let i=0;i<16;i++){x.globalAlpha=.25+.35*N3(i,3);ci(60+N3(i)*980,230+N3(i,1)*330,2+N3(i,2)*2.4)}x.globalAlpha=1;line(.7);x.save();x.translate(330,GY);x.scale(z,z);x.translate(-330,-GY);
  glow(330,620,430,.12+.34*on,WM);cel(()=>{rf(440,398,54,150,4);pg([[52,640],[330,400],[608,640]]);x.lineWidth=26;x.lineJoin='round';x.beginPath();x.moveTo(62,632);x.lineTo(330,410);x.lineTo(598,632);x.closePath();x.stroke();rf(96,628,468,GY-628,4)},mixC(['#59648c','#333b5c','#22283f'],['#a07a66','#6a4a44','#40303a'],on),{dx:6,dy:6,k:2.4});co('rgba(8,9,18,.32)');for(let i=0;i<7;i++)x.fillRect(96,688+i*64,468,4);
  // door
  co('#12152a');rf(404,846,120,GY-846,6);cel(()=>rf(414,856,100,GY-856,4),BOR,{dx:3,dy:3,k:2});co('#d3ab66');ci(494,1000,7);
  // window with the small you still in it
  const wx=184,wy=690,ww=176,wh=200;x.save();x.beginPath();x.rect(wx,wy,ww,wh);x.clip();co(rgb([15,18,34],[214,158,92],on));x.fillRect(wx,wy,ww,wh);if(on>0){glow(wx+88,wy+40,190,.7*on,'255,232,180');at(on,()=>tod(wx+88,wy+wh+66,232,FIG,t,{wave:.55+.35*Math.sin(t*7)}))}x.restore();x.lineWidth=12;x.strokeStyle=rgb([70,80,118],[243,217,164],on);x.strokeRect(wx,wy,ww,wh);
  x.restore();man(X,GY,430,walk(POSE.carry,t*1.05,.8*(1-ease((k-.62)/.25))),FIG,{t,box:1});floorFade(1130,1290)};
 // ---- and the light is still on. Ends on the first picture
 const s10=t=>{const a=S(10)-.14,on=ease((t-Q.li+.04)/.16);hallH(on,t-END,1+.05*(1-ease((t-a)/(END-a-.3))));headline(ease((t-END+.42)/.3))};
 window.DIP=.5;window.CAPY=1300;
 SC=[{s:0,f:s0},{s:S(1)-.14,f:s1},{s:S(2)-.14,f:s2},{s:S(3)-.14,f:s3},{s:S(4)-.14,f:s4},{s:S(5)-.14,f:s5},{s:S(6)-.14,f:s6},{s:S(7)-.14,f:s7},{s:S(8)-.14,f:s8},{s:S(9)-.14,f:s9},{s:S(10)-.14,f:s10}];
}
