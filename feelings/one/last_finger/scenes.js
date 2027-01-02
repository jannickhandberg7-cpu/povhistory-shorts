// The last finger is yours. The game "put a finger down", and the closed hand it ends with is the one you were born with.
// A hand seen from the palm side, thumb on the left. f = how far each finger is folded: [index, middle, ring, little, thumb]
const AD={w:[48,50,47,40],L:[[80,52,42],[88,58,44],[80,54,42],[60,37,36]],b:[[-66,10],[-17,-2],[33,4],[80,28]],a:[-.14,-.03,.09,.24],px:1,py:1,tw:56,th:[[-88,176],[-138,108],[-176,50],[-200,0]],tf:[[-82,176],[-98,122],[-48,86],[12,74]]};
const BB={w:[56,58,55,49],L:[[44,28,25],[48,31,27],[44,28,25],[35,22,21]],b:[[-65,14],[-17,2],[33,7],[80,30]],a:[-.2,-.05,.12,.32],px:1.04,py:.74,tw:60,th:[[-84,132],[-126,94],[-152,62],[-168,32]],tf:[[-80,134],[-94,102],[-56,78],[-14,68]]};
const mixH=(A,B,k)=>{const m=(a,b)=>Array.isArray(a)?a.map((v,i)=>m(v,b[i])):lerp(a,b,k),o={};for(const n in A)o[n]=m(A[n],B[n]);return o};
const SLV=['#8b4a56','#5b2632','#3a1620'],CRM=['#eadbb9','#b9a272','#7f6c46'],DARK=['#2a2e40','#191b27','#101119'];
const chain=(h,i,k)=>{const b=h.b[i],a=h.a[i]*(1-.8*k),q=[1.42*k,3.1*k,4*k];let s=0;const p=[b];h.L[i].forEach((l,j)=>{s+=l*Math.cos(q[j]);p.push([b[0]+Math.sin(a)*s,b[1]-Math.cos(a)*s])});return p};
const tube=(p,v)=>{for(let j=1;j<p.length;j++)ca([p[j-1],p[j]],v*(1.02-.05*j))};
const palm=h=>{const X=v=>v*h.px,Y=v=>v>20?20+(v-20)*h.py:v,e=Y(256);x.beginPath();x.moveTo(X(-90),16);x.quadraticCurveTo(X(-66),-20,X(-16),-22);x.quadraticCurveTo(X(58),-20,X(101),26);x.quadraticCurveTo(X(115),Y(74),X(107),Y(140));x.quadraticCurveTo(X(100),Y(208),X(74),e);x.lineTo(X(76),e+240);x.lineTo(X(-74),e+240);x.lineTo(X(-72),e+4);x.quadraticCurveTo(X(-112),Y(232),X(-122),Y(180));x.quadraticCurveTo(X(-128),Y(130),X(-104),Y(92));x.quadraticCurveTo(X(-92),Y(58),X(-90),16);x.closePath();x.fill()};
const stroke=(p,v,c)=>{x.beginPath();x.moveTo(p[0],p[1]);x.bezierCurveTo(...p.slice(2));x.lineWidth=v;x.lineCap='round';x.strokeStyle=c;x.stroke()};
function palmHand(X,Y,z,f,c=FIG,o={}){const h=o.h||AD,ink=o.ink||'24,30,56',tk=f[4],tp=h.th.map((q,i)=>[lerp(q[0],h.tf[i][0],tk),lerp(q[1],h.tf[i][1],tk)]),Yp=v=>20+(v-20)*h.py,e=Yp(256);
 x.save();x.translate(X,Y);if(o.r)x.rotate(o.r);x.scale(z*(o.f||1),z);
 cel(()=>{palm(h);for(let i=0;i<4;i++)if(f[i]<.56)tube(chain(h,i,f[i]),h.w[i]);if(tk<.5)tube(tp,h.tw)},c,{dx:5,dy:4,k:3});
 for(let i=0;i<4;i++){const v=1-f[i]/.45;if(v>0)chain(h,i,f[i]).slice(0,3).forEach((p,j)=>{x.save();x.translate(p[0],p[1]+(j?0:-14));x.rotate(h.a[i]);stroke([-h.w[i]*.3,0,-h.w[i]*.1,4,h.w[i]*.1,4,h.w[i]*.3,0],3,`rgba(${ink},${.34*v})`);x.restore()})}
 stroke([-66,Yp(50),-18,Yp(82),-18,Yp(168),-46,Yp(238)],4,`rgba(${ink},.32)`);stroke([-72,Yp(46),-24,Yp(54),34,Yp(86),72,Yp(132)],4,`rgba(${ink},.26)`);stroke([92,Yp(74),54,Yp(88),4,Yp(72),-20,Yp(28)],4,`rgba(${ink},.26)`);
 stroke([-66,e+4,-30,e+12,30,e+12,68,e+2],4,`rgba(${ink},.3)`);
 if(o.mid)o.mid();
 const sh=fn=>{x.save();x.translate(5,10);co('rgba(6,8,18,.34)');fn();x.restore()},nail=(p,q,v,al)=>{x.save();x.translate(q[0],q[1]);x.rotate(Math.atan2(q[1]-p[1],q[0]-p[0])-Math.PI/2);co(`rgba(214,224,248,${.5*al})`);rf(-v*.27,-v*.2,v*.54,v*.6,v*.24);x.restore()};
 for(const i of[3,2,1,0])if(f[i]>=.56){const p=chain(h,i,f[i]);sh(()=>tube(p,h.w[i]*1.03));cel(()=>tube(p,h.w[i]*1.05),c,{dx:4,dy:4,k:2.6});nail(p[2],p[3],h.w[i],cl((f[i]-.75)/.25))}
 if(tk>=.5){sh(()=>tube(tp,h.tw));cel(()=>tube(tp,h.tw),c,{dx:4,dy:4,k:2.6});nail(tp[2],tp[3],h.tw,cl((tk-.7)/.3))}
 if(o.sl!==null)cel(()=>{const a=o.sl||SLV;rf(-104,e+44,208,56,18);x.fillRect(-97,e+84,194,560)},o.sl||SLV,{dx:6,dy:5,k:3});
 x.restore()}

const HAIR=['#9a6a3f','#6b4526','#452b17'],GREYH=['#d7dae2','#a3a8b6','#747988'];
const mixC=(A,B,k)=>A.map((a,i)=>'#'+[1,3,5].map(j=>Math.round(lerp(parseInt(a.substr(j,2),16),parseInt(B[i].substr(j,2),16),k)).toString(16).padStart(2,'0')).join(''));
// mom: the same figure in every scene, long hair and a dress
const mom=(X,Y,h,ps,t,o={})=>{const u=h/100,f=o.f||1,hx=X+ps.h[0]*u*f,hy=Y+(ps.h[1]+1.6)*u;cel(()=>{x.beginPath();x.ellipse(hx,hy-1*u,11.2*u,12.4*u,0,0,7);x.fill();rf(hx-11.2*u,hy-1*u,22.4*u,17*u,5*u)},o.hair||HAIR,{dx:3,dy:3,k:2});man(X,Y,h,ps,WAR,{t,f});
 cel(()=>{x.beginPath();x.moveTo(hx-9*u,hy-1.5*u);x.quadraticCurveTo(hx-9*u,hy-11.5*u,hx,hy-11.6*u);x.quadraticCurveTo(hx+9*u,hy-11.5*u,hx+9*u,hy-1.5*u);x.quadraticCurveTo(hx+3*u,hy-7*u,hx-9*u,hy-1.5*u);x.closePath();x.fill()},o.hair||HAIR,{dx:2,dy:2,k:2});
 if(!o.nod)cel(()=>{const q=(a,b)=>[X+a*u*f,Y+b*u];x.beginPath();x.moveTo(...q(-6.2,-55));x.lineTo(...q(6.2,-55));x.quadraticCurveTo(...q(7,-42),...q(12.5,-21));x.quadraticCurveTo(...q(0,-18),...q(-12.5,-21));x.quadraticCurveTo(...q(-7,-42),...q(-6.2,-55));x.closePath();x.fill()},WAR,{dx:4,dy:3,k:2.5})};
const reach=(X,Y,h,s,hx,hy,sag=4)=>{const u=h/100,a=(hx-X)/u,b=(hy-Y)/u,sx=s*7;return[[(sx+a)/2,(-69+b)/2+sag],[a,b]]};
const plate=(X,Y,s,fn)=>{x.save();x.translate(X,Y);x.scale(s,s);cel(()=>{x.beginPath();x.ellipse(0,0,76,17,0,0,7);x.fill()},['#e8ecf4','#a9b0c0','#757c8e'],{dx:2,dy:3,k:2});co('rgba(40,46,66,.35)');x.beginPath();x.ellipse(0,-2,54,10,0,0,7);x.fill();if(fn)fn();x.restore()};
const food=()=>{cel(()=>{ci(-28,-13,18);ci(4,-16,21);ci(34,-11,15)},['#e9c98a','#b98f4c','#7e5f30'],{dx:3,dy:3,k:2});cel(()=>ci(-10,-29,12),BOR,{dx:2,dy:2,k:2})};
const slice=(X,Y,r,a,red)=>{x.save();x.translate(X,Y);x.rotate(a);co(red?'#efe0bc':'#e0a34e');x.beginPath();x.arc(0,0,r,Math.PI,0);x.closePath();x.fill();x.lineWidth=r*.24;x.strokeStyle=red?'#a93a47':'#c07a2c';x.beginPath();x.arc(0,0,r,Math.PI,0);x.stroke();if(red){co('#5a3420');x.beginPath();x.ellipse(0,-r*.3,r*.09,r*.17,0,0,7);x.fill()}else{x.lineWidth=2;x.strokeStyle='rgba(120,70,20,.5)';for(const q of[-.6,0,.6]){x.beginPath();x.moveTo(0,-2);x.lineTo(Math.sin(q)*r*.8,-Math.cos(q)*r*.8);x.stroke()}}x.restore()};
const fruit=()=>{slice(-40,-4,21,-.25,1);slice(-14,-10,22,.1,1);slice(16,-8,21,-.05,0);slice(42,-4,20,.3,1);slice(-26,-24,20,.18,0);slice(4,-28,21,-.12,1);slice(30,-24,19,.22,1)};
const fit=(s,Y,z,c,mx=960)=>{x.font=`800 ${z}px Mon`;const q=x.measureText(s).width;num(s,540,Y,q>mx?z*mx/q:z,c)};
function build(){
 const E=i=>TL.lines[i].e,W1='243,200,130',END=TL.dur,GO=E(5)+1.12;     // GO = when the last finger goes down
 SKIP=/^(Put a finger|down if your|mom ever did|this\.)$/;
 const fold=t=>{const g=a=>ease((t-a)/.34);return[g(GO),g(E(4)+.02),g(E(3)+.02),g(E(2)+.02),g(E(1)+.02)]};
 const big=[540,773,1.45],low=[540,972,.9],mx=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
 const headline=(al,dy=0)=>{if(al>0)at(al,()=>{x.save();x.shadowColor='#000';x.shadowBlur=26;fit('Put a finger down',214+dy,106,'#fff');fit('if your mom ever did this',324+dy,70,'#f7d596',900);x.restore()})};
 // ---- the four memories, each in the same frame above the hand
 const card=(t,n,c,fn)=>{const a=ease((t-S(n)+.3)/.28),b=ease((t-S(n+1)+.3)/.2),v=a*(1-b);if(v<=0)return;at(v,()=>{x.save();x.translate(0,(1-a)*16);inRect(130,258,820,450,34,()=>{x.translate(130,258);const g=x.createLinearGradient(0,0,0,450);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);x.fillStyle=g;x.fillRect(-5,-5,830,460);fn()},'#343950');x.restore()})};
 const c1=t=>{const k=ease((t-T(1,'so')+.1)/.8),px=lerp(322,520,k),hx=Math.min(px-84,398),Y=336;glow(425,90,400,.36,W1);co('#1b0d10');x.fillRect(422,0,6,40);cel(()=>pg([[368,88],[482,88],[452,38],[398,38]]),WAR,{dx:3,dy:3,k:2});
  mom(196,600,530,{...POSE.hug,h:[2.5,-87.5],a:reach(196,600,530,-1,160,Y),b:reach(196,600,530,1,hx,Y-12,6)},t,{nod:1});man(652,540,410,{...POSE.stand,h:[-1.5,-87.5],a:reach(652,540,410,-1,lerp(616,604,k),Y),b:reach(652,540,410,1,702,Y)},FIG,{t,ph:1});
  cel(()=>rf(-20,Y,860,30,4),['#8d6a4f','#5b4030','#3a281e'],{dx:4,dy:4,k:2});co('#20110f');x.fillRect(0,Y+30,820,100);plate(px,Y-3,1.62,food)};
 const c2=t=>{const o=ease((t-T(2,'heard'))/.45),off=ease((t-T(2,'home')-.1)/.3);co('#070b17');rf(62,56,150,176,6);co('#1b2a52');rf(72,66,130,156,3);co('#e6ecfb');ci(156,112,20);co('#1b2a52');ci(166,105,18);co('#070b17');x.fillRect(134,66,6,156);x.fillRect(72,141,130,6);
  cel(()=>ci(452,104,46),STE,{dx:3,dy:3,k:2});co('#121828');ci(452,104,37);x.lineCap='round';x.strokeStyle='#e8ecf6';x.lineWidth=6;x.beginPath();x.moveTo(452,104);x.lineTo(452+17,104-13);x.stroke();x.lineWidth=4;x.beginPath();x.moveTo(452,104);x.lineTo(452+27,104-6);x.stroke();
  glow(360,196,300,.62*(1-off),W1);co('#0d1120');x.fillRect(357,210,6,196);rf(334,400,52,8,4);cel(()=>pg([[318,214],[402,214],[384,160],[336,160]]),off>.5?DARK:WAR,{dx:3,dy:3,k:2});
  co('rgba(200,204,214,.3)');x.fillRect(0,406,820,3);cel(()=>{rf(96,214,66,192,24);rf(96,318,196,88,22)},BED,{dx:5,dy:5,k:3});mom(196,404,330,SITM,t,{nod:1});cel(()=>rf(206,336,96,30,14),BED,{dx:3,dy:3,k:2});
  co('#070b17');rf(590,96,168,312,6);x.save();x.beginPath();x.rect(600,106,148,300);x.clip();const g=x.createLinearGradient(0,106,0,406);g.addColorStop(0,'#f6d79b');g.addColorStop(1,'#a9683a');x.globalAlpha*=o;x.fillStyle=g;x.fillRect(600,106,148,300);man(676,406,258,{...POSE.wave,b:[[12,-56],[15,-42]]},FIG,{t,f:-1});x.restore();const dw=148*(1-.82*o);co('#3a2a24');x.fillRect(748-dw,106,dw,300);co('#c9a261');ci(748-dw+Math.min(16,dw*.3),262,6);
  const l=x.createLinearGradient(0,408,0,450);l.addColorStop(0,`rgba(236,166,92,${.5*o})`);l.addColorStop(1,'rgba(236,166,92,0)');x.fillStyle=l;pg([[600,409],[748,409],[790,460],[520,460]])};
 const c3=t=>{const k=ease((t-T(3,'just')+.12)/.7),px=lerp(-150,322,k),up=ease((t-T(3,'fruit')+.1)/.5);const g=x.createLinearGradient(0,0,300,0);g.addColorStop(0,`rgba(246,205,140,${.75*k})`);g.addColorStop(1,'rgba(246,205,140,0)');x.fillStyle=g;x.fillRect(0,0,300,450);
  glow(700,120,260,.3,'150,172,236');man(610,612,490,{...POSE.sad,h:[lerp(-7,-3.5,up),lerp(-79,-86.5,up)],s:[-1,-67],a:reach(610,612,490,-1,lerp(566,520,up),330),b:reach(610,612,490,1,672,332)},FIG,{t});
  cel(()=>{rf(-20,340,860,34,6)},['#8d6a4f','#5b4030','#3a281e'],{dx:4,dy:4,k:2});co('rgba(10,6,8,.5)');x.fillRect(0,374,820,80);
  if(k>0){cel(()=>{ca([[-80,250],[px-150,300],[px-92,326]],34)},WAR,{dx:4,dy:4,k:2.4});cel(()=>ca([[-120,236],[px-190,284]],52),BOR,{dx:4,dy:4,k:2.4});plate(px,330,1.62,fruit)}};
 const c4=t=>{const a=T(4,'threw')+.08,k=t<a?0:back((t-a)/.24),j=t<a?0:Math.exp(-(t-a)*5)*Math.cos((t-a)*15),b=ease((t-a+.06)/.12);x.save();x.translate(410,225);x.scale(1+.04*j,1+.04*j);x.translate(-410,-225+13*j);co('#0a0c15');x.fillRect(-60,-60,940,580);cel(()=>rf(190,36,440,150,54),['#39415f','#1c2238','#151a2b'],{dx:3,dy:3,k:2});
  const seat=(X,Y,w)=>cel(()=>{rf(X-w*.29,Y-112,w*.58,130,36);rf(X-w/2,Y,w,420,60)},['#4a5068','#2d3142','#1e2130'],{dx:5,dy:5,k:3});seat(268,200,236);seat(560,176,250);
  man(268,612,460,{...POSE.stand,h:[lerp(0,2,k)*0,-88+2*j],a:reach(268,612,460,-1,222,420),b:reach(268,612,460,1,314,420)},FIG,{t,ph:2});
  const wx=560,wy=392,hx=lerp(wx-86,236,k),hy=lerp(368,346,k);mom(560,640,560,{...POSE.stand,h:[-1,-88],a:reach(560,640,560,-1,hx,hy,lerp(6,1,k)),b:reach(560,640,560,1,wx+88,366,6)},t,{nod:1});
  x.lineCap='round';x.lineWidth=13;x.strokeStyle='rgba(20,22,34,.75)';for(const q of[[222,300,318,470],[618,290,506,480]]){x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[2],q[3]);x.stroke()}
  if(k>0)cel(()=>ca([[522,266],[(522+hx)/2,322],[hx,hy]],29),WAR,{dx:5,dy:5,k:2.6});
  x.beginPath();x.ellipse(wx,wy+14,112,66,0,0,7);x.lineWidth=20;x.strokeStyle='#11131d';x.stroke();x.lineWidth=5;x.strokeStyle='#5d647c';x.beginPath();x.ellipse(wx,wy+8,115,68,0,Math.PI*1.05,Math.PI*1.95);x.stroke();
  cel(()=>{x.beginPath();x.moveTo(-60,470);x.lineTo(-60,424);x.quadraticCurveTo(410,398,880,424);x.lineTo(880,520);x.lineTo(-60,520);x.closePath();x.fill()},['#3a4058','#1d2130','#141722'],{dx:3,dy:4,k:2});glow(410,470,560,.5*b*(.75+.25*Math.exp(-(t-a)*1.5)),'214,52,52');x.restore()};
 // the fifth card is empty: the viewer fills it in
 const blank5=(t,Y,al)=>{if(al<=0)return;at(al,()=>{num('she',318,Y,96,'#f7d596');x.lineWidth=7;x.lineCap='round';x.strokeStyle='rgba(247,213,150,.75)';x.beginPath();x.moveTo(430,Y+38);x.lineTo(816,Y+38);x.stroke();if((t*1.9)%1<.56){co('#fff');rf(436,Y-42,7,72,3)}})};
 const c5=t=>{const a=ease((t-S(5)+.3)/.3),b=ease((t-S(6)+.16)/.22),v=a*(1-b);if(v<=0)return;at(v,()=>{x.save();x.setLineDash([22,18]);x.lineDashOffset=-t*14;x.lineWidth=5;x.lineCap='round';x.strokeStyle='rgba(247,213,150,.55)';x.beginPath();x.roundRect(130,258,820,450,34);x.stroke();x.restore();glow(540,480,420,.16,W1);blank5(t,480,ease((t-T(5,'something')+.1)/.3))})};
 const game=t=>{const wave=i=>.42*Math.sin(Math.PI*cl((t-.2-i*.13)/.7)),d=ease((t-S(1)+.36)/.5),u=ease((t-S(6)+.16)/.5),pz=1+.12*ease(cl((t-S(6)-.1)/1.6)),p=mx(mx(big,low,d),[540,740-128*pz,1.9*pz],u),f=fold(t).map((v,i)=>t<2.2?wave((i+1)%5):v),only=ease((t-S(5)+.1)/.4)*(1-f[0]);bg(BORD,.9);
  let q=0;for(const a of[E(1),E(2),E(3),E(4),GO])if(t>a)q=Math.max(q,Math.exp(-(t-a)*3.4)*ease((t-a)/.1));glow(p[0],p[1]-20*p[2],330*p[2],.1+.2*q,W1);
  if(only>0)glow(p[0]-92*p[2],p[1]-110*p[2],190,.62*only*(.8+.2*Math.sin(t*5)),W1);
  palmHand(p[0],p[1]+7*q,p[2]*(1+.02*Math.sin(t*1.5)*(1-d)),f);floorFade(1140,1420);headline(1-ease((t-S(1)+.36)/.22),-20*d);
  card(t,1,['#3a1720','#1c0b12'],()=>c1(t));card(t,2,['#141d3a','#0b1022'],()=>c2(t));card(t,3,['#1c2140','#10142a'],()=>c3(t));card(t,4,['#10121d','#0a0b13'],()=>c4(t));c5(t)};
 // ---- the hand you were born with
 const Q={cl:T(7,'closed'),ar:T(7,'around'),fi:T(7,'finger')};
 const s7=t=>{const m=ease((t-S(7)-.02)/.42),op=ease((t-S(7)-.5)/.36)*(1-ease((t-Q.cl-.02)/.38)),f=1-op,z=lerp(1.9*1.12,1.62,m);bg(BORD,.9);at(m,()=>bg('40,26,16',1));glow(540,720,600,.1+.2*m,W1);palmHand(540,lerp(740-128*1.12,668,m),z,[f,f,f,f,f],FIG,{h:mixH(AD,BB,m),sl:mixC(SLV,CRM,m)});floorFade(1130,1330)};
 const bigF=dx=>{x.save();x.translate(dx,0);x.rotate(-.05);cel(()=>{ca([[-112,58],[40,56]],76);ca([[30,56],[230,58]],82);ca([[220,58],[520,64]],90)},WAR,{dx:5,dy:5,k:3});co('rgba(255,246,226,.62)');rf(-142,36,50,38,17);for(const X of[38,46,226,236])stroke([X,30,X+5,44,X+5,70,X,86],3.4,'rgba(92,62,24,.42)');x.restore()};
 const s7b=t=>{const a=Q.ar-.14,dx=lerp(560,0,ease((t-a)/.55)),k=ease((t-Q.fi+.3)/.42),z=2.12*(1+.03*cl((t-a)/2));bg('40,26,16',1);glow(540,700,640,.3+.22*k,W1);palmHand(520,618,z,[k,k,k,k,k],FIG,{h:BB,sl:CRM,mid:()=>bigF(dx)});const e=x.createLinearGradient(880,0,1075,0);e.addColorStop(0,'rgba(3,2,4,0)');e.addColorStop(1,'rgba(3,2,4,1)');x.fillStyle=e;x.fillRect(880,-100,320,H+200);floorFade(1130,1330)};
 // ---- the brain switches the reflex off
 const s8=t=>{const sw=T(8,'switched'),off=ease((t-sw-.1)/.26),br=ease((t-T(8,'your')+.1)/.35),n=Math.min(6,1+Math.floor(cl((t-S(8)-.05)/(T(8,'your')-S(8)-.05))*6)),pu=.5+.5*Math.sin(t*9),hot=1-off;bg(NAVY,1);
  num('month '+n,540,222,64,'rgba(220,228,248,.72)');glow(500,486,380,.12+.5*br,W1);x.save();x.translate(508,490);x.scale(2.2,2.2);brain();if(br>0)glow(-10,-26,96,.75*br,W1);x.restore();
  x.lineCap='round';x.lineWidth=11;x.strokeStyle='rgba(96,106,140,.75)';x.beginPath();x.moveTo(574,738);x.bezierCurveTo(574,762,540,756,540,784);x.stroke();if(br>0){x.strokeStyle=`rgba(${W1},${.8*br})`;x.stroke()}
  x.strokeStyle=hot>.5?`rgba(${W1},.85)`:'rgba(96,106,140,.6)';x.beginPath();x.moveTo(540,880);x.lineTo(540,930);x.stroke();
  x.save();x.translate(540,834);cel(()=>rf(-100,-49,200,98,49),mixC(WAR,DARK,off),{dx:4,dy:4,k:2});cel(()=>ci(lerp(51,-51,off),0,38),['#ffffff','#d3d9e8','#97a0b8'],{dx:3,dy:3,k:2});x.restore();
  x.textAlign='right';x.textBaseline='middle';x.font='800 46px Mon';x.fillStyle='rgba(220,228,248,.85)';x.fillText('grasp',404,812);x.fillText('reflex',404,860);x.textAlign='left';x.fillStyle=off>.5?'rgba(150,160,190,.85)':'#f7d596';x.fillText(off>.5?'off':'on',676,836);
  if(hot>0)glow(540,1040,230,.42*hot*(.7+.3*pu),W1);const c=lerp(.12+.88*(.86+.14*pu),.14,off);palmHand(540,1024,.8,[c,c,c,c,c],FIG,{h:BB,sl:CRM});floorFade(1160,1300)};
 // ---- the same two hands, all the way up
 const s9=t=>{const g=ease((t-S(9)-.35)/(T(9,'that')-S(9)+.1)),k=ease((t-T(9,'meant')+.1)/.4);bg(BORD,1);line();glow(560,GY-330,560,.2+.14*k,W1);const M=[548,GY-250],hk=lerp(300,650,g),hm=lerp(668,612,g),kx=lerp(478,402,g),mxx=lerp(676,690,g),bend=g*3.5;
  man(kx,GY,hk,{...POSE.stand,h:[lerp(3,2,g),lerp(-89,-88,g)],b:reach(kx,GY,hk,1,M[0],M[1],lerp(1,4,g))},FIG,{t});
  mom(mxx,GY,hm,{...POSE.stand,h:[-1.5-bend,-88+bend*.8],s:[-bend*.6,-69+bend*.3],a:reach(mxx,GY,hm,-1,M[0],M[1],4)},t,{hair:mixC(HAIR,GREYH,ease((g-.35)/.6))});
  cel(()=>ci(M[0],M[1],19),FIG,{dx:3,dy:3,k:2});cel(()=>{x.beginPath();x.ellipse(M[0]+7,M[1]-2,15,19,.3,0,7);x.fill()},WAR,{dx:3,dy:3,k:2});if(k>0){const p=(t-T(9,'meant'))*1.25%1,be=Math.exp(-p*7)+.7*Math.exp(-Math.abs(p-.26)*12);glow(M[0],M[1],210+90*be,(.62+.3*be)*k,'255,214,150')}};
 // ---- the hand opens again and the game starts over
 const s10=t=>{const o=ease((t-END+.82)/.4),f=1-o;bg(BORD,.9);glow(big[0],big[1]-29,478,.1+.12*(1-o),W1);glow(big[0]-133,big[1]-160,210,.6*(1-o)*(.8+.2*Math.sin(t*5)),W1);palmHand(big[0],big[1],big[2],[0,f,f,f,f]);floorFade(1140,1420);blank5(t,262,ease((t-S(10)+.05)/.25)*(1-ease((t-END+.6)/.22)));headline(ease((t-END+.42)/.3))};
 window.DIP=.45;window.CAPY=1290;
 SC=[{s:0,f:t=>t<S(7)?game(t):s7(t)},{s:Q.ar-.16,f:s7b},{s:S(8)-.14,f:s8},{s:S(9)-.14,f:s9},{s:S(10)-.14,f:s10}];
}
const SITM={h:[-2,-73],s:[-4,-55],p:[-6,-27],a:[[6,-42],[15,-31]],b:[[9,-43],[19,-33]],l:[[13,-29],[15,-2]],r:[[17,-29],[20,-2]]};
