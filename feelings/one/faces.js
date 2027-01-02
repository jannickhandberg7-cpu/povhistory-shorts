// People, head and shoulders, in the flat muted style. mood: -1 angry, 0 neutral, 1 smiling.
const SKIN=[['#ecd3bd','#c7a48d','#8f7060'],['#dfbfa5','#b48c74','#7e5f50'],['#efdccb','#cfb29d','#98796a'],['#f0d6c0','#cda992','#937262'],['#b98b6c','#8a614a','#5c3f33'],['#94694f','#694636','#452f27']];
const HAIR={brown:['#7b5a4b','#4a3430','#2e2122'],black:['#5d6278','#33374a','#20232f'],grey:['#dfe3ec','#aab0c0','#757b8e'],red:['#a8714c','#74482f','#4b2f24'],blond:['#ecd29a','#bf9a5c','#826540'],dark:['#6a5560','#3d2f38','#261d24']};
const SHIRT={gold:['#e2b765','#b07f35','#6f4f27'],blue:['#7f95cf','#4c5f97','#2f3c66'],plum:['#a9809c','#6f4d69','#483247'],wine:['#d0626c','#98343f','#5f202b'],green:['#8db39c','#567d68','#365145'],sand:['#e4d8c2','#b3a58b','#77694f'],grey:['#a9b0c2','#6b7388','#444a5b']};
const ell=(a,b,c,d)=>{x.beginPath();x.ellipse(a,b,c,d,0,0,7);x.fill()};
const HST={
 long:{b:()=>{ell(0,10,168,205);rf(-166,0,332,232,70)},f:()=>{x.beginPath();x.moveTo(-138,14);x.bezierCurveTo(-160,-150,-60,-205,14,-196);x.bezierCurveTo(110,-196,158,-110,138,14);x.bezierCurveTo(122,-52,92,-92,26,-112);x.bezierCurveTo(-30,-84,-112,-70,-138,14);x.closePath();x.fill()}},
 short:{b:()=>{},f:()=>{x.beginPath();x.moveTo(-136,-14);x.bezierCurveTo(-158,-140,-80,-200,6,-194);x.bezierCurveTo(100,-198,154,-132,136,-14);x.lineTo(120,-24);x.bezierCurveTo(118,-86,92,-112,40,-114);x.bezierCurveTo(-20,-118,-92,-110,-120,-24);x.closePath();x.fill()}},
 curls:{b:()=>ci(0,-196,62),f:()=>{for(const[a,b,r]of[[-126,-40,40],[-120,-96,46],[-82,-142,50],[-30,-164,52],[30,-164,52],[82,-142,50],[120,-96,46],[126,-40,40]])ci(a,b,r)}},
 spiky:{b:()=>{},f:()=>{x.beginPath();x.moveTo(-138,0);x.bezierCurveTo(-164,-120,-120,-170,-86,-176);x.lineTo(-70,-206);x.lineTo(-34,-186);x.lineTo(6,-218);x.lineTo(34,-188);x.lineTo(82,-200);x.lineTo(92,-168);x.bezierCurveTo(146,-140,156,-80,138,0);x.lineTo(112,-60);x.lineTo(80,-92);x.lineTo(40,-70);x.lineTo(0,-98);x.lineTo(-44,-66);x.lineTo(-84,-92);x.lineTo(-116,-54);x.closePath();x.fill()}},
 bob:{b:()=>{ell(0,-10,176,190);rf(-172,-10,344,150,50)},f:()=>{x.beginPath();x.moveTo(-140,20);x.bezierCurveTo(-170,-150,-80,-206,0,-204);x.bezierCurveTo(80,-206,170,-150,140,20);x.lineTo(126,-46);x.quadraticCurveTo(0,-76,-126,-46);x.closePath();x.fill()}},
 bun:{b:()=>ci(0,-222,58),f:()=>{x.beginPath();x.moveTo(-138,-4);x.bezierCurveTo(-156,-150,-70,-196,0,-194);x.bezierCurveTo(70,-196,156,-150,138,-4);x.bezierCurveTo(120,-88,60,-128,0,-130);x.bezierCurveTo(-60,-128,-120,-88,-138,-4);x.closePath();x.fill()}},
 side:{b:()=>{},f:()=>{for(const s of[-1,1]){x.beginPath();x.moveTo(s*140,20);x.bezierCurveTo(s*160,-60,s*140,-104,s*112,-112);x.bezierCurveTo(s*124,-60,s*118,-20,s*140,20);x.closePath();x.fill()}}},
 baby:{b:()=>{},f:()=>{x.beginPath();x.moveTo(-30,-160);x.bezierCurveTo(-20,-200,30,-206,44,-176);x.bezierCurveTo(26,-184,10,-172,18,-152);x.bezierCurveTo(4,-166,-14,-166,-30,-160);x.closePath();x.fill()}},
 afro:{b:()=>ell(0,-60,196,176),f:()=>{for(const[a,b,r]of[[-134,-54,44],[-108,-112,50],[-56,-150,52],[0,-162,54],[56,-150,52],[108,-112,50],[134,-54,44]])ci(a,b,r)}}};
function face(X,Y,z,p,o={}){const h=HST[p.h],hc=HAIR[p.c],sk=SKIN[p.k||0],D='#231a20',m=o.m===undefined?(p.m===undefined?.5:p.m):o.m,sad=o.sad||0,an=sad?0:Math.max(0,-m),B=p.h==='baby',bl=o.bl===undefined?1:o.bl,lx=(o.lx||0)*9,ly=(o.ly||0)*7;x.save();x.translate(X,Y);x.scale(z,z);
 cel(h.b,hc,{dx:7,dy:6,k:3});x.save();if(B){x.translate(0,-28);x.scale(.7,.8)}cel(()=>rf(-46,90,92,170,20),sk,{dx:6,dy:5,k:3});
 cel(()=>{x.beginPath();x.moveTo(-52,216);x.bezierCurveTo(-84,256,-250,262,-282,392);x.lineTo(-290,560);x.lineTo(290,560);x.lineTo(282,392);x.bezierCurveTo(250,262,84,256,52,216);x.quadraticCurveTo(0,268,-52,216);x.closePath();x.fill()},SHIRT[p.s],{dx:8,dy:6,k:4});x.restore();if(B)x.scale(1.14,.98);
 cel(()=>{ci(-134,8,24);ci(134,8,24);headP();x.fill()},sk,{dx:8,dy:6,k:4});
 if(p.beard){cel(()=>{x.beginPath();x.moveTo(-133,6);x.bezierCurveTo(-124,150,-62,178,0,178);x.bezierCurveTo(62,178,124,150,133,6);x.bezierCurveTo(112,54,96,96,58,100);x.bezierCurveTo(30,104,-30,104,-58,100);x.bezierCurveTo(-96,96,-112,54,-133,6);x.closePath();x.fill()},hc,{dx:5,dy:5,k:3});cel(()=>{x.beginPath();x.moveTo(-54,72);x.quadraticCurveTo(-24,44,0,54);x.quadraticCurveTo(24,44,54,72);x.quadraticCurveTo(20,66,0,70);x.quadraticCurveTo(-20,66,-54,72);x.closePath();x.fill()},hc,{dx:3,dy:3,k:2})}
 cel(h.f,hc,{dx:7,dy:6,k:3});x.lineCap='round';x.lineJoin='round';
 for(const s of[-1,1]){const ex=s*(B?56:50),ey=B?12:-14;co('#f3eee9');x.beginPath();x.ellipse(ex,ey,B?27:24,(B?24:17)*Math.max(.1,bl)*(1-.3*an),0,0,7);x.fill();if(bl>.25){x.save();x.clip();co(D);ci(ex+lx,ey+ly,B?18:12.5);co('rgba(255,255,255,.9)');ci(ex+lx-4,ey+ly-5,3.8);x.restore()}
  if(B){co('rgba(226,120,110,.28)');ci(s*84,58,24)}x.lineWidth=B?5:9;x.strokeStyle=B?hc[1]:hc[2];x.save();if(B){x.translate(ex,-34);x.scale(.62,.8);x.translate(-ex,40)}x.beginPath();const o1=-54+an*4+sad*10,o2=-54+an*30-sad*20;x.moveTo(ex+s*28,o1-an*10);x.quadraticCurveTo(ex,-66+an*18+(m>0?-4*m:0),ex-s*26,o2);x.stroke();x.restore();
  if(p.gl){x.lineWidth=6;x.strokeStyle='#4a4f60';x.beginPath();x.arc(ex,-12,38,0,7);x.stroke()}}
 if(p.gl){x.beginPath();x.moveTo(-12,-14);x.lineTo(12,-14);x.stroke()}
 if(an>.3){x.lineWidth=5;x.strokeStyle='rgba(60,34,34,.5)';for(const s of[-1,1]){x.beginPath();x.moveTo(s*7,-38);x.lineTo(s*9,-58);x.stroke()}}
 x.lineWidth=5;x.strokeStyle='rgba(60,34,34,.45)';x.beginPath();x.moveTo(-8,B?44:30);x.quadraticCurveTo(2,B?50:38,10,B?44:30);x.stroke();
 const op=o.op||0;if(op>.06){co('#4a1f24');x.beginPath();x.ellipse(0,86,30-4*op,5+24*op,0,0,7);x.fill();if(op>.35){co('#efe6df');x.fillRect(-17,86-(5+24*op)*.86,34,7*op)}}
 else{x.lineWidth=8;x.strokeStyle='#5c2a2c';x.beginPath();x.moveTo(-36-6*Math.max(0,m),84-8*m);x.quadraticCurveTo(0,84+28*m,36+6*Math.max(0,m),84-8*m);x.stroke()}
 x.restore()}
const PPL={baby:{h:'baby',c:'brown',s:'sand',k:3},mom:{h:'long',c:'brown',s:'gold',k:0},dad:{h:'short',c:'black',s:'blue',k:1,beard:1},gran:{h:'curls',c:'grey',s:'plum',k:2,gl:1},bro:{h:'spiky',c:'red',s:'wine',k:3},
 a:{h:'afro',c:'dark',s:'green',k:5},b:{h:'bob',c:'blond',s:'blue',k:2},c:{h:'side',c:'grey',s:'sand',k:3},d:{h:'bun',c:'dark',s:'wine',k:4},e:{h:'short',c:'blond',s:'green',k:0},f:{h:'long',c:'black',s:'plum',k:1},g:{h:'spiky',c:'black',s:'grey',k:4},h:{h:'bob',c:'red',s:'sand',k:0,gl:1}};
const layerOf=fn=>{const c=mk(W,H),k=x;x=c;fn();x=k;return c.canvas};
