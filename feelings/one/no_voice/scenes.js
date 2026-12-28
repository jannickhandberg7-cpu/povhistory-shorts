// Try NOT to hear your mom: no voice in the whole video. The viewer finishes her sentences in their own head.
const HAIRB=['#53639a','#323f6b','#212a4a'],HAIR=['#9a6a3f','#6b4526','#452b17'],HAIR2=['#6d5442','#46342a','#2b1f19'],BLK=['#eaeef6','#b3bbcf','#7a8299'],PLT=['#e2e6f0','#aeb5c8','#747c92'],SWE=['#7f9a7d','#4d6650','#334638'],TRO=['#565d78','#333950','#222636'],SHI=['#7d8cb8','#4b5a88','#303b60'],WM='243,200,130',BL='150,172,236';
const gr=(p,s)=>{const g=x.createLinearGradient(...p);s.forEach(q=>g.addColorStop(q[0],q[1]));return g};
const stroke=(p,v,c)=>{x.beginPath();x.moveTo(p[0],p[1]);x.bezierCurveTo(...p.slice(2));x.lineWidth=v;x.lineCap='round';x.strokeStyle=c;x.stroke()};
const el=(a,b,r,s,rot=0)=>{x.beginPath();x.ellipse(a,b,r,s,rot,0,7);x.fill()};
const fit=(s,Y,z,c,mx=980)=>{x.font=`800 ${z}px Mon`;const q=x.measureText(s).width;num(s,540,Y,q>mx?z*mx/q:z,c)};
// ---- people
const tod=(X,Y,h,c,t,o={})=>{x.save();x.translate(X,Y);x.scale(h/100*(o.f||1),h/100);x.rotate((o.w||0)*.06);const br=Math.sin(t*1.9)*.4,u=o.up===undefined?.1:o.up;
 cel(()=>{if(!o.sit)for(const s of[-1,1])ca([[s*4.6,-37],[s*5.6,-20],[s*6.4,-3],[s*6.4+2.4,-3]],8.4);x.beginPath();x.moveTo(-9.5,-60);x.quadraticCurveTo(0,-65,9.5,-60);x.lineTo(8.6,-36);x.quadraticCurveTo(0,-31,-8.6,-36);x.closePath();x.lineWidth=5;x.lineJoin='round';x.stroke();x.fill();
  for(const s of[-1,1])ca([[s*11,-59],[s*lerp(16,21,u),lerp(-46,-66,u)],[s*lerp(17,26,u),lerp(-33,-82,u)]],6.4);ca([[0,-62],[0,-72]],7);x.beginPath();x.ellipse(o.hx||0,-82+br,15,17,0,0,7);x.fill()},c,{dx:1.2,dy:.8,k:2.6});x.restore()};
const mom=(X,Y,h,ps,o={})=>{const u=h/100,hx=X+ps.h[0]*u,hy=Y+(ps.h[1]+1.6)*u;cel(()=>{x.beginPath();x.ellipse(hx,hy-1*u,11.2*u,12.4*u,0,0,7);x.fill();rf(hx-11.2*u,hy-1*u,22.4*u,17*u,5*u)},HAIR,{dx:3,dy:3,k:2});man(X,Y,h,ps,WAR,o);
 cel(()=>{x.beginPath();x.moveTo(hx-9*u,hy-1.5*u);x.quadraticCurveTo(hx-9*u,hy-11.5*u,hx,hy-11.6*u);x.quadraticCurveTo(hx+9*u,hy-11.5*u,hx+9*u,hy-1.5*u);x.quadraticCurveTo(hx+3*u,hy-7*u,hx-9*u,hy-1.5*u);x.closePath();x.fill()},HAIR,{dx:2,dy:2,k:2});
 x.save();x.translate(X,Y);x.scale(u,u);cel(()=>{for(const[s0,q]of[[-7,ps.a[0]],[7,ps.b[0]]])ca([[s0,-68.4],[lerp(s0,q[0],.4),lerp(-68.4,q[1],.4)]],6.8);x.beginPath();x.moveTo(-5,-71.4);x.quadraticCurveTo(0,-65.4,5,-71.4);x.lineTo(9.6,-70);x.lineTo(9.4,-60);x.quadraticCurveTo(8.2,-46,13.5,-21);x.quadraticCurveTo(0,-18,-13.5,-21);x.quadraticCurveTo(-8.2,-46,-9.4,-60);x.lineTo(-9.6,-70);x.closePath();x.fill()},BOR,{dx:.9,dy:.6,k:2.2});x.restore()};
const dad=(X,Y,h,ps,o={})=>{const u=h/100,hx=X+ps.h[0]*u,hy=Y+(ps.h[1]+1.6)*u,O={dx:.9,dy:.6,k:2.2};man(X,Y,h,ps,WAR,o);x.save();x.translate(X,Y);x.scale(u,u);
 cel(()=>{for(const[s,l]of[[-2.6,ps.l],[2.6,ps.r]])ca([[ps.p[0]+s,ps.p[1]],l[0],[lerp(l[0][0],l[1][0],.84),lerp(l[0][1],l[1][1],.84)]],7.9)},TRO,O);
 cel(()=>{for(const[s0,q]of[[-7,ps.a],[7,ps.b]])ca([[s0,-68.4],q[0],[lerp(q[0][0],q[1][0],.7),lerp(q[0][1],q[1][1],.7)]],6.6);x.beginPath();x.moveTo(-5,-71.8);x.quadraticCurveTo(0,-67.4,5,-71.8);x.lineTo(10.6,-69.8);x.lineTo(9,-41.4);x.quadraticCurveTo(0,-39,-9,-41.4);x.lineTo(-10.6,-69.8);x.closePath();x.fill()},SWE,O);x.restore();
 cel(()=>{x.beginPath();x.moveTo(hx-9.2*u,hy-1*u);x.quadraticCurveTo(hx-10.4*u,hy-12*u,hx,hy-12*u);x.quadraticCurveTo(hx+10.4*u,hy-12*u,hx+9.2*u,hy-1*u);x.quadraticCurveTo(hx+7.6*u,hy-6.4*u,hx,hy-6.2*u);x.quadraticCurveTo(hx-7.6*u,hy-6.4*u,hx-9.2*u,hy-1*u);x.closePath();x.fill()},HAIR2,{dx:2,dy:2,k:2})};
const FY=1190,floorL=(t,v=0,al=1)=>{x.fillStyle=`rgba(200,204,214,${.5*al})`;x.fillRect(-100,FY,W+200,3);if(v)for(let i=0;i<9;i++){const X=(((i*151+N3(i)*60-t*v)%1340)+1340)%1340-120;x.fillStyle=`rgba(200,204,214,${.24*al})`;x.fillRect(X,FY+16+N3(i,2)*22,34+30*N3(i,1),3)}};
const sides=(w=130,h=110)=>{const f=(a,b,c,d,X,Y,A,B)=>{const q=x.createLinearGradient(a,b,c,d);q.addColorStop(0,'rgb(3,2,4)');q.addColorStop(.24,'rgb(3,2,4)');q.addColorStop(1,'rgba(3,2,4,0)');x.fillStyle=q;x.fillRect(X,Y,A,B)};f(0,0,w,0,0,0,w,1300);f(W,0,W-w,0,W-w,0,w,1300);if(h)f(0,0,0,h,0,0,W,h)};
// a round window
const win=(X,Y,R,fn)=>{if(R<2)return;glow(X,Y,R*1.7,.34,WM);x.save();x.beginPath();x.arc(X,Y,R,0,7);x.clip();x.translate(X,Y);x.scale(R/350,R/350);fn();x.restore();x.beginPath();x.arc(X,Y,R,0,7);x.lineWidth=9*Math.min(1,R/200);x.strokeStyle='#f7d596';x.stroke()};
const room=(a,b,y=190)=>{x.fillStyle=gr([0,-350,0,y],[[0,a],[1,b]]);x.fillRect(-360,-360,720,720);co('rgba(5,5,12,.62)');x.fillRect(-360,y,720,400);co('rgba(200,204,214,.4)');x.fillRect(-360,y,720,3)};
const hrt=(X,Y,z,c)=>{x.save();x.translate(X,Y);x.scale(z,z);co(c);x.beginPath();x.moveTo(0,34);x.bezierCurveTo(-62,-6,-34,-46,0,-18);x.bezierCurveTo(34,-46,62,-6,0,34);x.closePath();x.fill();x.restore()};
const HIPS={...POSE.stand,a:[[-19,-57],[-8,-47]],b:[[19,-57],[8,-47]]},OUT={...POSE.stand,a:[[-17,-58],[-28,-62]],b:[[17,-58],[28,-62]]};
// her words. rows of [text, blank?]; k = time left on the blank 0-1, r = how far the answer is written
const words=(rws,Y,z,t,k,r)=>{x.save();x.textAlign='left';x.textBaseline='middle';x.font=`800 ${z}px Mon`;const W1=rws.map(q=>q.reduce((a,b)=>a+x.measureText(b[0]).width,0)),f=Math.min(1,950/Math.max(...W1));x.font=`800 ${z*f}px Mon`;
 rws.forEach((q,i)=>{let p=540-W1[i]*f/2;const y=Y+(i-(rws.length-1)/2)*z*f*1.26;for(const[s,b]of q){const w=x.measureText(s).width;if(!b){x.shadowColor='#000';x.shadowBlur=22;x.fillStyle='#fff';x.fillText(s,p,y);x.shadowBlur=0}else{x.lineCap='round';x.lineWidth=12;const a=p+8,e=p+w-8,u=y+z*f*.47;if(r<1){x.strokeStyle='rgba(255,255,255,.22)';x.beginPath();x.moveTo(a,u);x.lineTo(e,u);x.stroke();x.strokeStyle='#f7d596';if(k>0){x.beginPath();x.moveTo(a,u);x.lineTo(lerp(a,e,k),u);x.stroke()}glow(lerp(a,e,k),u,60+10*Math.sin(t*9),.7,WM)}if(r>0){glow(p+w/2,y,w*.8,.5*r,WM);x.globalAlpha=Math.min(1,r);x.fillStyle='#f7d596';x.save();x.translate(p+w/2,y);const g=1+.18*(1-r);x.scale(g,g);x.textAlign='center';x.fillText(s,0,0);x.restore();x.textAlign='left';x.globalAlpha=1}}p+=w}});x.restore()};
// the sound of a voice: a flat line all the way through
const flat=(t,al=1)=>{if(al<=0)return;at(al,()=>{const Y=1345;x.save();x.translate(222,Y);co('rgba(255,255,255,.6)');pg([[-30,-11],[-14,-11],[6,-28],[6,28],[-14,11],[-30,11]]);x.lineWidth=7;x.lineCap='round';x.strokeStyle='#d3606c';for(const s of[-1,1]){x.beginPath();x.moveTo(20,-12*s);x.lineTo(44,12*s);x.stroke()}x.restore();for(let i=0;i<34;i++){const X=300+i*17.6,d=((t*.6)%1+1)%1*34,o=cl(1-Math.abs(i-d)/3);co(`rgba(255,255,255,${.28+.6*o})`);rf(X-4,Y-4,8,8,4)}})};
function build(){
 const END=TL.dur,Q=[[0,2.0,[[['Because I',0]],[['said so.',1]]],HIPS,BORD],[2.99,1.99,[[['If your friends jumped',0]],[['off a bridge…',0]],[['would you?',1]]],OUT,NAVY],[5.98,1.5,[[['I’m not mad.',0]],[['I’m just',0]],[['disappointed.',1]]],{...POSE.sad},BORD],[8.47,1.5,[[['Good night.',0]],[['I love ',0],['you.',1]]],POSE.wave,NAVY]],R=11.46,R2=13.46;
 const sh=(fn,al=1)=>{if(al>0)at(al,()=>{x.save();x.shadowColor='#000';x.shadowBlur=26;fn();x.restore()})};
 const headline=(n)=>{sh(()=>{fit('Try NOT to hear',200,92,'#fff',940);fit('your mom',314,132,'#f7d596',940)});for(let i=0;i<4;i++){co(i<=n?'#f7d596':'rgba(255,255,255,.22)');ci(540+(i-1.5)*46,410,i===n?11:8)}};
 const one=i=>t=>{const[s,w,rw,ps,b]=Q[i],u=t-s,k=cl(u/w),r=back(cl((u-w)/.22)),n=i===3;bg(b,1);floorL(t,0);
  if(n){cel(()=>rf(376,800,328,FY-800,6),WOOD,{dx:4,dy:4,k:2});x.fillStyle=gr([0,822,0,FY],[[0,'#f3cf8c'],[1,'#b8823f']]);x.fillRect(398,822,284,FY-822);glow(540,980,460,.35,WM)}else glow(540,1000,430,.34,WM);
  const q=Math.sin(t*(i===1?7:4.6)),P0=n?mixP(POSE.stand,POSE.wave,.75+.25*Math.sin(t*6)):{...ps,h:[ps.h[0]+(i===2?q*2.2:q*1.1),ps.h[1]+(i===0?Math.abs(q)*1.2:0)],b:i===1?[ps.b[0],[ps.b[1][0],ps.b[1][1]+q*4]]:ps.b,a:i===1?[ps.a[0],[ps.a[1][0],ps.a[1][1]+q*4]]:ps.a};
  mom(540,FY,n?345:410,P0,{t});if(n&&r>0)for(let j=0;j<6;j++){const p=((t*.5+j/6)%1);at((1-p)*.8*cl(r),()=>hrt(540+(j%2?1:-1)*(200+j*18)+Math.sin(t*2+j)*12,1150-p*300,.5,'#d3606c'))}
  floorFade(1200,1300);words(rw,rw.length>2?604:600,rw.length>2?92:122,t,k,r);headline(i);flat(t)};
 // ---- nobody said anything
 const rev=t=>{const g=ease(cl((t-R2)/.4)),y0=950;bg(NAVY,1);glow(540,y0,480,.25+.2*g,g>.3?WM:BL);
  sh(()=>{fit('This video',206,84,'rgba(255,255,255,.8)');fit('has no voice',322,136,'#fff',960)},cl(1-g*2));sh(()=>{fit('Your brain',206,84,'rgba(255,255,255,.8)');fit('played hers',322,136,'#f7d596',960)},cl(g*2-1));
  head({z:1.52+.17*cl((t-R)/(END-R)),y:760+Math.sin(t*2.2)*5},()=>{at(.55+.45*g,brain);if(g<1)at(1-g,()=>{for(let i=0;i<15;i++){co(`rgba(255,255,255,${.45+.5*Math.max(0,Math.sin(t*6-i*.5))})`);ci(-91+i*13,-22,4+2.5*Math.max(0,Math.sin(t*6-i*.5)))}});
   if(g>0){glow(0,-22,170,.6*g,WM);for(let i=0;i<15;i++){const h=(14+84*Math.abs(Math.sin(t*5+i*.9)*Math.sin(t*2.3+i*.5+1))*(1-Math.abs(i-7)/10))*g;co('#fff0cd');rf(-95+i*13,-22-h/2,8,h,4)}}});
  flat(t)};
 window.DIP=.45;window.CAPY=1300;
 SC=[...Q.map((q,i)=>({s:q[0],f:one(i)})),{s:R,f:rev},{s:END-.4,f:t=>one(0)(t-END)}];
}
