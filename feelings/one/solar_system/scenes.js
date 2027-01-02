// The picture in every school book is lying: the real size of the solar system.
// Scale: the Sun as a basketball (23.85 cm). Earth 2.2 mm at 25.6 m, Neptune 8.5 mm at 774 m, Voyager 1 at about 4.4 km.
const txt1=(s,X,Y,z,c='#e6eaf4',al='center')=>{x.font=`800 ${z}px Mon`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=c;x.fillText(s,X,Y)};
const GLD='#f3d9a4',lg=(a,b,k)=>Math.exp(lerp(Math.log(a),Math.log(b),k));
const scaleTag=(a,X=1010,Y=1150,s='distances to scale')=>{if(a>0){x.save();x.globalAlpha*=a;txt1(s,X,Y,32,GLD,'right');x.restore()}};
// ---- the double page with the picture everyone knows
const SDC=['#f1e2bd','#d9c28e','#a58d5a'];
function planets(t){const A=[[-284,12,10,['#c9c3bd','#8f8984','#5d5853']],[-250,-16,18,['#f0dcae','#cfaa6b','#8f7040']],[-205,18,20,0],[-164,-12,13,['#dd9a7c','#aa5b43','#6f3529']],[-84,16,64,1],[122,-14,50,2],[264,16,33,['#d2e6e4','#93bdbd','#5d8486']],[378,-12,32,['#a9bdea','#5b78bd','#364a80']]];
 const jup=(X,Y,r)=>{cel(()=>ci(X,Y,r),['#ecd8b6','#c49f76','#80624a'],{dx:5,dy:5,k:2.4});x.save();x.beginPath();x.arc(X,Y,r,0,7);x.clip();for(const[q,h,c]of[[-.62,.16,'rgba(138,92,66,.55)'],[-.3,.2,'rgba(150,98,70,.6)'],[.08,.13,'rgba(246,230,200,.45)'],[.3,.2,'rgba(140,90,66,.6)'],[.66,.14,'rgba(120,80,62,.5)']]){x.fillStyle=c;x.fillRect(X-r,Y+q*r,2*r,h*r)}co('rgba(176,84,62,.85)');x.beginPath();x.ellipse(X+r*.34,Y+r*.34,r*.2,r*.12,0,0,7);x.fill();x.restore()};
 const sat=(X,Y,r)=>{const ring=(a,b)=>{x.save();x.translate(X,Y);x.rotate(-.32);x.lineWidth=r*.2;x.strokeStyle='#cbb288';x.beginPath();x.ellipse(0,0,r*1.82,r*.5,0,a,b);x.stroke();x.lineWidth=r*.1;x.strokeStyle='#8f7b58';x.beginPath();x.ellipse(0,0,r*1.5,r*.4,0,a,b);x.stroke();x.restore()};ring(Math.PI,Math.PI*2);cel(()=>ci(X,Y,r),['#f2dfb4','#d3b27a','#8f764b'],{dx:5,dy:5,k:2.4});x.save();x.beginPath();x.arc(X,Y,r,0,7);x.clip();x.fillStyle='rgba(150,118,74,.4)';x.fillRect(X-r,Y-r*.3,2*r,r*.18);x.fillRect(X-r,Y+r*.28,2*r,r*.16);x.restore();ring(0,Math.PI)};
 x.lineWidth=2;for(const[X]of A){x.strokeStyle='rgba(190,202,240,.2)';x.beginPath();x.arc(-520,0,X+520,-.72,.72);x.stroke()}
 sun(-520,0,214,t);A.forEach(([X,Y,r,c])=>{if(c===0)planet(X,Y,r);else if(c===1)jup(X,Y,r);else if(c===2)sat(X,Y,r);else cel(()=>ci(X,Y,r),c,{dx:3,dy:3,k:2.2})})}
// k = zoom, fx,fy = point the camera moves to, mark = red ring round the small print
function book(t,o={}){const k=o.k||0,Z=lerp(1,o.z||1.9,k);x.save();x.translate(540,730);x.scale(Z,Z);x.translate(-lerp(0,o.fx||0,k),-lerp(0,o.fy||0,k));x.rotate(-.012);
 x.fillStyle='rgba(0,0,0,.45)';rf(-506,-372,1030,776,20);cel(()=>rf(-516,-390,1032,780,16),BOR,{dx:5,dy:5,k:2});cel(()=>{rf(-500,-376,498,752,8);rf(2,-376,498,752,8)},['#f4ecd9','#e0d5bd','#b3a788'],{dx:4,dy:4,k:2});
 x.save();x.beginPath();x.rect(-474,-350,948,646);x.clip();x.fillStyle='#0f1733';x.fillRect(-474,-350,948,646);for(let i=0;i<105;i++){x.fillStyle=`rgba(214,222,246,${.2+.5*N3(i,3)})`;ci(-474+N3(i,1)*948,-350+N3(i,2)*646,1+N3(i,5)*1.5)}planets(t);x.restore();
 txt1('THE SOLAR SYSTEM',0,-296,50,'#f4ecd9');txt1('not to scale',470,335,30,'#4b4536','right');txt1('42',-470,335,26,'#8b8168','left');
 const g=x.createLinearGradient(-60,0,60,0);g.addColorStop(0,'rgba(20,14,10,0)');g.addColorStop(.48,'rgba(20,14,10,.5)');g.addColorStop(.52,'rgba(20,14,10,.5)');g.addColorStop(1,'rgba(20,14,10,0)');x.fillStyle=g;x.fillRect(-60,-376,120,752);
 const m=o.mark||0;if(m>0){x.lineWidth=6.5;x.lineCap='round';x.strokeStyle='#c9434e';x.beginPath();for(let i=0;i<=60*m;i++){const a=-2.5+i/60*6.9,r=1+.05*Math.sin(i*.35);x[i?'lineTo':'moveTo'](373+Math.cos(a)*126*r,336+Math.sin(a)*33*r)}x.stroke()}x.restore()}
// ---- a basketball that shines like the Sun
function ball(X,Y,r,t,w=1){const f=1+.02*Math.sin(t*2.3);glow(X,Y,r*4.2*f+46,.5*w,cW);glow(X,Y,r*2*f+14,.7*w,'250,205,140');if(r<14){co('#ffe9bd');ci(X,Y,Math.max(r,4.2));return}
 cel(()=>ci(X,Y,r),['#ffdf9e','#eda556','#b56a30'],{dx:r*.05,dy:r*.05,k:3});x.save();x.beginPath();x.arc(X,Y,r,0,7);x.clip();x.lineWidth=r*.045;x.strokeStyle='rgba(74,36,16,.85)';x.translate(X,Y);x.rotate(.35);x.beginPath();x.moveTo(-r,0);x.lineTo(r,0);x.moveTo(0,-r);x.lineTo(0,r);x.stroke();for(const s of[-1,1]){x.beginPath();x.arc(s*r*1.42,0,r*1.02,0,7);x.stroke()}x.restore()}
// a basket, seen from the side. Z = pixels per metre, d = 1 when the pole stands to the left
function basket(X,Y,Z,d){const q=(a,b)=>[X+d*a*Z,Y-b*Z],w=Math.max(.06*Z,3);x.lineCap='round';x.strokeStyle='#5b6376';ca([q(-1.75,0),q(-1.75,2.6),q(-.5,3.4)],w*1.5);x.strokeStyle='#c9ced6';ca([q(-.38,2.9),q(-.38,3.95)],w*1.25);x.strokeStyle='#d98a4e';ca([q(-.3,3.05),q(.23,3.05)],w);x.strokeStyle='rgba(222,228,242,.55)';for(const u of[-.2,-.07,.07,.2])ca([q(u,3.02),q(u*.55,2.6)],Math.max(1.5,w*.3))}
const seed=(X,Y,L,r=0)=>{x.save();x.translate(X,Y);x.rotate(r);cel(()=>{x.beginPath();x.moveTo(-L*.5,0);x.bezierCurveTo(-L*.26,-L*.17,L*.02,-L*.33,L*.27,-L*.27);x.bezierCurveTo(L*.56,-L*.2,L*.56,L*.2,L*.27,L*.27);x.bezierCurveTo(L*.02,L*.33,-L*.26,L*.17,-L*.5,0);x.closePath();x.fill()},SDC,{dx:L*.02,dy:L*.025,k:3});x.restore()};
// a magnifying ring with a line down to the real place
const lens=(X,Y,r,k,fx,fy,fn)=>{if(k<=0)return;const a=Math.atan2(fy-Y,fx-X);x.save();x.globalAlpha*=cl(k*2);x.lineWidth=4;x.strokeStyle='rgba(243,217,164,.75)';x.beginPath();x.moveTo(fx,fy);x.lineTo(X+Math.cos(a)*r*k,Y+Math.sin(a)*r*k);x.stroke();x.beginPath();x.arc(fx,fy,10,0,7);x.stroke();x.restore();x.save();x.translate(X,Y);x.scale(k,k);co('#0b1022');ci(0,0,r);x.save();x.beginPath();x.arc(0,0,r,0,7);x.clip();fn();x.restore();x.beginPath();x.arc(0,0,r,0,7);x.lineWidth=7;x.strokeStyle=GLD;x.stroke();x.restore()};
function court(t,q){bg(BORD,.55);const k=ease((t-q.out)/1.5),Z=lg(1500,37,k),bx=lerp(540,69,k),F=1010,by=lerp(730,F-.119*37,k),gy=by+.119*Z;
 const fl=x.createLinearGradient(0,gy,0,gy+230);fl.addColorStop(0,'#5d3f2b');fl.addColorStop(1,'rgba(20,12,10,0)');x.fillStyle=fl;x.fillRect(-100,gy,W+200,260);x.fillStyle='rgba(243,217,164,.5)';x.fillRect(-100,gy,W+200,3);
 if(k>.02){const L=25.45*Z;at(cl(k*1.6-.2),()=>{basket(bx,gy,Z,1);basket(bx+L,gy,Z,-1);man(bx+2.3*Z,gy,1.75*Z,POSE.stand,FIG,{t});man(bx+L-2.4*Z,gy,1.75*Z,POSE.stand,BOR,{t,ph:2,f:-1})});
  at(P(t,q.sun,.4),()=>txt1('Sun',bx+64,gy+62,44,GLD))}
 ball(bx,by,.119*Z,t);
 lens(745,560,178,back(cl((t-q.seed)/.45)),bx+25.6*Z,gy-4,()=>{glow(0,0,220,.25,cB);seed(0,-6,214,-.25)});at(P(t,q.seed+.15,.3),()=>txt1('Earth',745,790,44,GLD));scaleTag(P(t,q.seed+.5,.5),1010,1110,'to scale')}
// ---- the same map from above. Z = pixels per metre, everything at its true place
const ORB=[[25.6],[39],[133.4,'Jupiter'],[245.6,'Saturn'],[492,'Uranus'],[771,'Neptune']],SY=1085,YN=Z=>SY-771*Z;
function field2(t,Z,nm=1,tp=330){bg(NAVY,.6);x.save();x.beginPath();x.rect(-100,-100,W+200,1290);x.clip();for(const[r]of ORB){const R=r*Z;if(R<5)continue;x.lineWidth=3;x.strokeStyle=`rgba(${cB},.38)`;x.beginPath();x.arc(540,SY,R,0,7);x.stroke()}x.restore();
 x.strokeStyle='rgba(200,204,214,.16)';ca([[540,SY],[540,tp]],26);x.setLineDash([16,20]);x.strokeStyle='rgba(243,217,164,.45)';ca([[540,SY],[540,tp]],3);x.setLineDash([]);
 if(nm>0)for(const[r,n]of ORB.slice(2,5)){const R=r*Z;x.save();x.globalAlpha*=nm*cl((R-60)/40);co('#8e9dc8');ci(540,SY-R,8);txt1(n,500,SY-R-26,32,'#8e9dc8','right');x.restore()}
 if(Z>.3){const w=15.2*Z,h=28.6*Z;x.save();x.globalAlpha*=cl((Z-.3)/.3);x.lineWidth=2.5;x.strokeStyle='#d98a4e';x.strokeRect(540-w/2,SY-h+1.6*Z,w,h);x.restore()}ball(540,SY,2,t);
 const g=x.createLinearGradient(0,1120,0,1190);g.addColorStop(0,'rgba(3,2,4,0)');g.addColorStop(1,'rgba(3,2,4,1)');x.fillStyle=g;x.fillRect(-100,1120,W+200,900)}
const walkN=(t,Z,d,m,ox=0)=>{const Y=SY-d*Z;x.save();x.translate(ox,0);man(606,Y+34,104,walk(POSE.stand,t*1.5),WAR,{t});txt1(Math.round(m)+' min',664,Y-14,58,'#fff','left');x.restore()};
function pea(X,Y,r){cel(()=>ci(X,Y,r),['#bcd6a4','#7fa46c','#4c6b43'],{dx:r*.07,dy:r*.07,k:3});co('rgba(244,252,232,.5)');x.beginPath();x.ellipse(X-r*.36,Y-r*.42,r*.2,r*.12,-.6,0,7);x.fill()}
function mapN(t,q){const Z=.86,d=771*ease((t-q.go)/(q.end-q.go));field2(t,Z);glow(540,YN(Z),60,.5*P(t,q.pea,.3),cB);co('#8e9dc8');ci(540,YN(Z),9);
 txt1('Sun',500,SY-2,38,GLD,'right');lens(200,640,138,back(cl((t-q.pea)/.4)),540,YN(Z),()=>{glow(0,0,190,.22,cB);pea(0,0,72)});at(P(t,q.pea,.3),()=>txt1('Neptune',200,822,42,GLD));if(t>q.go-.25)at(P(t,q.go-.25,.3),()=>walkN(t,Z,d,9*d/771));scaleTag(1,1010,1150)}
// ---- the spacecraft that left in 1977
function probe(X,Y,z,r,a=1){x.save();x.translate(X,Y);x.rotate(r);x.scale(z,z);x.globalAlpha*=a;x.strokeStyle='#7f879a';ca([[30,6],[330,64]],6);for(let i=0;i<7;i++)ca([[60+i*38,12+i*7.4],[84+i*38,2+i*7.4]],2.5);ca([[-30,10],[-168,62]],7);cel(()=>{x.save();x.translate(-190,70);x.rotate(-.36);rf(-34,-15,96,30,8);x.restore()},DRK,{dx:3,dy:3,k:2});ca([[10,20],[70,168]],6);cel(()=>rf(44,150,56,42,7),STE,{dx:3,dy:3,k:2});x.strokeStyle='#7f879a';ca([[-12,20],[-96,176]],3);ca([[-4,20],[-40,190]],3);
 cel(()=>{pg([[-52,-8],[52,-8],[62,16],[44,44],[-44,44],[-62,16]])},['#e8cf97','#b9975a','#7a613a'],{dx:4,dy:4,k:2});co('#f6e2b0');ci(14,20,13);co('#8a6c3a');ci(14,20,4);cel(()=>{x.beginPath();x.ellipse(0,-34,128,40,0,0,7);x.fill()},['#f1f3f8','#c3c9d6','#8a92a5'],{dx:5,dy:6,k:2.4});co('#8a92a5');x.beginPath();x.ellipse(0,-42,104,27,0,0,7);x.fill();x.strokeStyle='#dfe4ee';ca([[-60,-40],[0,-112],[60,-40]],4);cel(()=>rf(-17,-128,34,22,7),STE,{dx:3,dy:3,k:2});x.restore()}
function craft(t,q){bg(NAVY,.7);for(let i=0;i<130;i++){const v=20+90*N3(i,9),X=((N3(i,1)*1300-t*v*.6)%1300+1300)%1300-100,Y=((N3(i,2)*1900+t*v*.42)%1900+1900)%1900;x.fillStyle=`rgba(214,222,246,${.2+.55*N3(i,3)})`;ci(X,Y,1.2+N3(i,5)*2.2)}const k=cl((t-q.s)/(q.e-q.s));
 glow(130,1110,lerp(190,70,k),.75,cW);co('#fff0cf');ci(130,1110,lerp(17,5,k));probe(lerp(470,580,ease(k)),lerp(850,805,ease(k))+Math.sin(t*1.1)*8,1.14,-2.26+.03*Math.sin(t*.8));
 const y=Math.round(lerp(1977,2027,ease((t-q.fly)/(q.since-q.fly+.15))));at(P(t,q.yr,.25),()=>txt1(String(y),540,386,160,GLD))}
function mapV(t,q){const k=ease((t-q.s-.05)/1.5),Z=lg(.86,.147,k),D=4431,e=ease((t-q.go)/(q.end-q.go)),d=771+(D-771)*e;const y=SY-D*Z;field2(t,Z,1-k,lerp(330,Math.max(330,y+70),k));x.save();x.globalAlpha*=cl(k*1.4-.4);x.strokeStyle='rgba(243,217,164,.7)';x.setLineDash([5,13]);ca([[540,SY],[540,y+60]],4);x.setLineDash([]);glow(540,y,130,.35,cB);x.restore();probe(540,y,.48,Math.PI,cl(k*1.6-.6));
 at(cl(k*2-1),()=>txt1('Neptune',500,YN(Z)-2,34,'#8e9dc8','right'));txt1('Sun',500,SY+2,38,GLD,'right');walkN(t,Z,d,lerp(9,53,e),66*ease((e-.72)/.28));scaleTag(1,1010,1150)}
// ---- the number line
const X0=120,X1=960,LY=760;
const tick=(X,a,s,up,c='#e6eaf4',z=50,al='center')=>{if(a<=0)return;const f=back(cl(a));x.strokeStyle=c;ca([[X,LY-34*f],[X,LY+34*f]],9);x.save();x.globalAlpha*=cl(a*1.5);txt1(s,al==='left'?X-14:al==='right'?X+14:X,LY+(up?-92:92),z,c,al);x.restore()};
const finger=(X,Y,t,c=FIG)=>{x.save();x.translate(X,Y);cel(()=>{ca([[0,-6],[0,-92]],25);rf(-20,-176,78,96,26);ca([[-14,-120],[-36,-86]],22);rf(-10,-330,58,170,18)},c,{dx:4,dy:4,k:2.4});x.restore()};
function nline(t,q){bg(NAVY,.75);const g=ease((t-q.line)/.6),zm=ease((t-(q.zoom||1e9))/1),sc=lerp(1,1.5,zm);x.save();x.translate(X0,LY);x.scale(sc,sc);x.translate(-X0+lerp(0,36,zm),-LY);
 x.strokeStyle='#8e97b8';ca([[X0,LY],[lerp(X0,X1,g),LY]],8);const m=q.here!==undefined?ease((t-q.here)/.55):0;
 if(q.here!==undefined&&m>0)glow(X0,LY-20,230,.55*m,cW);tick(X0,(t-q.a)/.3,'a thousand',0,'#e6eaf4',50,'left');tick(X1,(t-q.b)/.3,'a billion',0,'#e6eaf4',50,'right');
 if(q.ask&&t>q.ask){const u=t-q.ask,X=540+Math.sin(u*1.9)*300*cl(u*1.2);at(P(t,q.ask,.3),()=>{finger(X,LY-26,t);num('?',X+118,LY-212,130,GLD)})}
 if(q.mid!==undefined){const a=P(t,q.mid,.3);if(m<1){x.save();x.globalAlpha*=1-m;finger(lerp(540,540,a),LY-26+(1-a)*-40,t);x.restore()}const X=lerp(540,X0+.84,m);if(a>0){tick(X,a*2,'',1,m>.5?GLD:'#a9b2cc');x.save();x.globalAlpha*=a;txt1(m>.5?'a million':'a million?',X+lerp(66,-14,m),LY-92,lerp(50,60,m),m>.5?GLD:'#c3cbe0','left');x.restore()}
  const c=P(t,q.here-.12,.2)*(1-P(t,q.here+.9,.4));if(c>0){x.save();x.globalAlpha*=c;x.strokeStyle='#c9434e';ca([[500,LY-40],[580,LY+40]],13);ca([[580,LY-40],[500,LY+40]],13);x.restore()}}
 x.restore()}
// ---- the picture that lives in your head
function inhead(t,q){bg(BORD,.7);head({y:700,z:1.95},()=>{x.fillStyle='#0f1733';x.fillRect(-150,-180,300,360);for(let i=0;i<46;i++){x.fillStyle=`rgba(214,222,246,${.2+.5*N3(i,3)})`;ci(-140+N3(i,1)*280,-170+N3(i,2)*330,.7+N3(i,5))}x.save();x.translate(8,-8);x.scale(.245,.245);x.translate(60,0);planets(t);x.restore()});const k=P(t,q.q,.3);if(k>0)at(k,()=>num('?',920,520,190,GLD))}
// ---- three even steps, and how high the last one really is
function steps(t,q){bg(BORD,.7);const y0=1052,h=118,w=250,X=[130,390,650],up=ease((t-q.grow)/1.1),n=[q.a,q.b,q.c],nm=['thousand','million','billion'],col=[STE,FIG,BOR];
 const H=i=>i===0?lerp(h,2,up):i===1?lerp(h*2,16,up):lerp(h*3,2600,up*up);
 for(let i=0;i<3;i++){const a=back(cl((t-n[i])/.35));if(a<=0)continue;const Hh=H(i)*a;cel(()=>rf(X[i],y0-Hh,w+2,Hh,i===2?10:6),col[i],{dx:6,dy:6,k:2.4});x.save();x.globalAlpha*=cl(a);txt1(nm[i],X[i]+w/2,y0+44,46,i===2&&up>.3?GLD:'#e6eaf4');x.restore()}
 const e=P(t,q.even,.3)*(1-P(t,q.grow-.1,.3));if(e>0){x.save();x.globalAlpha*=e;x.strokeStyle=GLD;for(let i=0;i<3;i++){const Y=y0-h*(i+1),XX=X[i]+34;ca([[XX,Y+h-10],[XX,Y+10]],6);ca([[XX-13,Y+24],[XX,Y+8],[XX+13,Y+24]],6);ca([[XX-13,Y+h-24],[XX,Y+h-8],[XX+13,Y+h-24]],6)}x.restore()}
 if(t>q.grow-.2){const a=P(t,q.grow-.2,.35);at(a,()=>{man(300,y0-H(0)*1-2,300,{...POSE.stand,h:[-2,-88]},FIG,{t});});const f=back(cl((t-q.far)/.35));if(f>0)say(352,y0-330,1.25*f,WAR,-1,()=>txt1('far',0,2,84,'#241a0c'))}floorFade(1140,1215)}
const SEG=[[[-.5,0],[-.26,-.17],[.02,-.33],[.27,-.27]],[[.27,-.27],[.56,-.2],[.56,.2],[.27,.27]]];
// ---- one little seed in the dark, with everyone on it
function speck(t,q){black();U.sky(t,.5,120,5);const k=ease((t-q.s)/(q.seed+.35-q.s)),L=lg(7,820,k),Y=lerp(740,850,k);glow(540,Y,60+L*.75,.5-.18*k,cB);glow(540,Y-L*.1,40+L*.5,.3,cW);if(L<26){co('#f6e7c2');ci(540,Y,L*.34)}else{seed(540,Y,L,0);x.save();x.translate(540,Y);x.scale(L/820,L/820);x.beginPath();x.moveTo(-410,0);x.bezierCurveTo(-213,-139,16,-270,221,-221);x.bezierCurveTo(459,-164,459,164,221,221);x.bezierCurveTo(16,270,-213,139,-410,0);x.clip();co('rgba(92,134,124,.55)');x.beginPath();x.ellipse(-60,-20,120,66,.2,0,7);x.fill();x.beginPath();x.ellipse(200,70,110,70,-.3,0,7);x.fill();x.beginPath();x.ellipse(160,-110,70,38,.1,0,7);x.fill();x.restore()}
 const P5=[[250,178,BOR],[372,206,FIG],[470,120,WAR],[556,220,STE],[654,150,FIG],[748,200,WAR],[836,176,BOR]],top=X=>{let b=0;for(const[p,c,d,e]of SEG)for(let i=0;i<=60;i++){const u=i/60,v=1-u,px=v*v*v*p[0]+3*v*v*u*c[0]+3*v*u*u*d[0]+u*u*u*e[0],py=v*v*v*p[1]+3*v*v*u*c[1]+3*v*u*u*d[1]+u*u*u*e[1];if(Math.abs(540+px*820-X)<9)b=Math.min(b,py)}return Y+b*820+7};
 if(k>.99)P5.forEach(([X,h,c],i)=>{const a=back(cl((t-q.all-i*.17)/.35));if(a>0)man(X,top(X),h*a,i===2?POSE.wave:i===4?POSE.wave:POSE.stand,c,{t,ph:i,f:i>3?-1:1})})}
function build(){const E=TL.dur,lie=T(0,'lying'),no=S(8);
 SC=[{s:0,f:t=>{bg(NAVY,.55);const k=ease((t-lie+.15)/.9);book(t,{k,z:2,fx:250,fy:232,mark:cl((t-lie-.25)/.5)})}},
 {s:S(1),f:t=>court(t,{out:T(1,'under')-.15,sun:T(1,'hoop')+.3,seed:T(1,'sesame')-.1})},
 {s:S(2),f:t=>mapN(t,{pea:T(2,'pea')-.12,go:T(2,'almost')-.05,end:T(2,'road')+.25})},
 {s:S(3),f:t=>craft(t,{s:S(3),e:T(3,'and'),yr:T(3,'nineteen')-.05,fly:T(3,'it\'s')-.1,since:T(3,'since')})},
 {s:T(3,'and')-.1,f:t=>mapV(t,{s:T(3,'and')-.1,go:T(3,'not')-.1,end:T(3,'away')+.3})},
 {s:S(4),f:t=>inhead(t,{q:T(4,'feel')})},
 {s:T(4,'try')-.1,f:t=>nline(t,{line:T(4,'try'),a:T(4,'thousand')-.1,b:T(4,'billion')-.1,ask:T(4,'where\'s')-.05})},
 {s:S(5),f:t=>nline(t,{line:-9,a:-9,b:-9,mid:T(5,'middle')-.25,here:T(5,'here')-.2,zoom:T(5,'almost')-.1})},
 {s:S(6),f:t=>steps(t,{a:T(6,'thousand')-.05,b:T(6,'million')-.05,c:T(6,'billion')-.05,even:T(6,'even')-.1,grow:T(6,'billions')-.05,far:T(6,'far')-.1})},
 {s:S(7),f:t=>speck(t,{s:S(7),seed:T(7,'seed'),all:T(7,'everyone')-.05})},
 {s:no,f:t=>{bg(NAVY,.55);const k=1-ease((t-no)/1.5);book(t,{k,z:2.6,fx:-190,fy:16})}}]}
