// Say the color, not the word (the Stroop effect), and then one word that is not about color at all.
function build(){
 const Q={blue:T(1,'blue'),red:T(1,'red'),green:T(1,'green'),yel:T(1,'yellow'),ugh:T(1,'ugh'),brain:T(2,'your'),stop:T(2,'stop'),okay:T(3,'okay'),what:T(3,'what'),her:T(4,'her'),thought:T(4,'thought'),off:T(5,'switch'),that:T(5,'that',1),ever:T(5,'ever'),last:T(6,'last'),loud:T(6,'loud')};
 const FLAT='#0b0c14',C={red:'#d0505c',blue:'#5f86e0',yellow:'#e0b54a',green:'#5fae7c'},WD=[['RED','blue'],['YELLOW','red'],['GREEN','yellow'],['BLUE','green']];
 const flat=()=>{x.fillStyle=FLAT;x.fillRect(-100,-100,W+200,H+200)};SKIP=/^(Blue|Red|Green|no,|yellow)/;
 const s0=t=>{flat();const at0=[Q.blue,Q.red,Q.green,Q.ugh],cur=t<Q.blue?-1:t<Q.red?0:t<Q.green?1:t<Q.ugh-.1?2:3;WD.forEach((q,i)=>{const Y=330+i*236,on=cur===i,z=on?1.1:1;x.save();x.globalAlpha=cur<0||on?1:i<cur?.28:.6;x.translate(540,Y);x.scale(z,z);num(q[0],0,0,210,C[q[1]]);x.restore()})};
 const s1=t=>{bg(NAVY,1);const k=t-Q.brain;head({y:760,z:1.9},()=>{x.save();x.translate(0,-4);x.scale(1.2,1.2);brain();x.restore();const g=.5+.5*Math.sin(t*9);glow(0,-10,110,.5*g,'243,200,130')});const ws=['STOP','DON\'T','READ','THIS','STOP','STOP'];const i=Math.floor((t-S(2))/.42),u=((t-S(2))/.42)%1;if(i>=0&&i<9){const e=ease(u);x.save();x.translate(lerp(260,540,e),lerp(330,700,e));x.globalAlpha=1-.8*e*e;num(ws[i%6],0,0,lerp(130,70,e),'#fff');x.restore()}};
 const s2=t=>{flat();const f=ease((t-S(4)+.05)/.9),b=(t%2.9)<.12?.1:1;if(f>0){glow(540,640,760,.34*f,'243,200,130');at(f,()=>face(540,640,1.42,PPL.mom,{m:.9,bl:b}));floorFade(1090,1240)}if(f<1){x.save();x.globalAlpha=1-f;num('MOM',540,700,344,C.green);x.restore()}};
 // the word sits inside the head and stays lit
 const s3=t=>{bg(BORD,1);const n=cl((t-S(5)-.9)/1.2),o=ease((t-Q.off)/.25);head({y:760,z:1.9},()=>{x.save();x.translate(0,-4);x.scale(1.2,1.2);brain();x.restore();const g=.75+.25*Math.sin(t*5);glow(0,-14,150,.6*g*ease((t-S(5))/.6),'243,200,130');x.save();x.globalAlpha=ease((t-S(5)+.05)/.4);x.shadowColor='rgba(8,8,16,.9)';x.shadowBlur=14;num('MOM',0,-14,64,'#fff3da');x.restore()});
  // a switch that does not work
  if(o>0){x.save();x.globalAlpha=o;x.translate(920,470);const f=Math.floor((t-Q.off)/.34)%2;cel(()=>rf(-62,-96,124,192,22),STE,{dx:5,dy:5,k:2});co('#2a2f3e');rf(-34,-62,68,124,14);cel(()=>rf(-26,f?2:-54,52,52,10),WAR,{dx:3,dy:3,k:2});x.restore()}};
 const s4=t=>{const o=t>Q.ever-.9&&t<Q.ever+.45,k=back((t-Q.ever+.95)/.35);flat();glow(540,700,680,.36,'243,200,130');face(540,800,1.12,PPL.baby,{m:.8,op:o?.2+.5*Math.abs(Math.sin(t*9)):0,ly:-.7,bl:(t%2.2)<.11?.1:1});if(k>0){x.save();x.translate(540,330);x.scale(k,k);cel(()=>{rf(-290,-110,580,200,60);pg([[-20,80],[50,80],[4,140]])},['#f6ead0','#e2cfa6','#a88f63'],{dx:6,dy:6,k:2});num('mama',0,-14,130,'#4a3430');x.restore()}floorFade(1090,1240)};
 // her again, a little further away, waiting for the word
 const s5=t=>{const d=ease((t-S(6)+.1)/2.2);flat();glow(540,640,760,.34*(1-.45*d),'243,200,130');at(1-.42*d,()=>face(540,lerp(640,690,d),lerp(1.42,1.16,d),PPL.mom,{m:lerp(.9,.35,d),bl:(t%2.9)<.12?.1:1}));floorFade(1090,1240)};
 SC=[{s:0,f:s0},{s:S(2)-.1,f:s1},{s:S(3)-.1,f:s2},{s:S(5)-.1,f:s3},{s:Q.that-.1,f:s4},{s:S(6)-.1,f:s5}];
}
