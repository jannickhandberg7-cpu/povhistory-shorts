// What was there before everything? All drawings are in ../cosmos.js
function build(){const E=TL.dur,Q={room:T(0,'before')+.2,space:T(1,'empty'),nosp:T(1,'no'),time:T(1,'time'),you:T(1,'nothing')};
 const sq=T(2,'squeezed'),tiny0=T(2,'tiny'),bb=T(2,'big'),b0=T(3,'going'),no=T(3,'there'),sp=T(3,'space'),w0=T(4,'you'),o1=T(4,'our'),o2=T(4,'our',1),st=T(4,'stop'),so=T(4,'so');
 const can=S(5),on=T(5,'one'),pl=T(5,'plus'),mi=T(5,'minus'),dg=T(5,'like'),ho=T(5,'hole'),hi=T(5,'hill'),ze=T(5,'zero'),ru=T(6,'rules');
 const g0=T(7,'asking'),so7=T(7,'south'),nm=T(7,'there\'s'),ti=T(7,'time'),bo=T(8,'bounced'),th=T(8,'but'),ei=S(9),or=T(9,'or');
 SC=[{s:0,f:t=>U.empty(t,Q)},
 {s:S(2),f:t=>{const k=t<tiny0?lerp(1,.05,ease((t-S(2)-.4)/(tiny0-S(2)-.2))):.05;const e=ease((t-bb)/1.1);bg(NAVY,.8);U.sky(t,.5);U.field(t,t>bb?.05+.95*e:k,t>bb?cl(1-e*1.6):cl(1.25-k*1.9));if(k<.1&&e<.3)U.ball(t,76*(1-e*3));const y0=T(2,'almost')-.1;if(t>y0&&t<bb+.3)at(1-P(t,bb-.25,.3),()=>U.ago(t,y0,T(2,'ago')))}},
 {s:S(3),f:t=>{const a=P(t,no,.4);bg(BORD,.7*(1-a));U.sky(t,.5*a);at(1-a,()=>U.bomb(t,b0));if(a>0)U.net(t,.62+.7*ease((t-sp)/2.4),a)}},
 {s:S(4),f:t=>{const k=cl((t-S(4))/(w0-S(4)));U.ruler(t,ease(k))}},{s:w0-.1,f:t=>U.wall(t,w0-.1)},{s:o1,f:t=>U.two(t,{one:1,big:o1-.1,small:o2-.1})},{s:st,f:t=>U.clash(t,st)},{s:so,f:t=>U.ask(t,so)},
 {s:can,f:t=>U.grow(t,T(5,'something'))},{s:on,f:t=>U.scale(t,{stuff:T(5,'stuff')-.1,plus:pl,minus:mi,zero:1e9})},{s:dg,f:t=>U.dig(t,{a:dg+.1,hole:ho,hill:hi,zero:ze})},
 {s:S(6),f:t=>U.box(t,{rest:0,rules:S(6)+.1,q:ru+.35})},
 {s:S(7),f:t=>U.globe(t,cl((t-so7+.6)/(nm-so7+1.4)),{end:nm+.3,time:ti})},
 {s:S(8),f:t=>U.bounce(t,{s:S(8),m:bo-.2,b:bo})},{s:th,f:t=>{U.links(t,th-1)}},
 {s:ei,f:t=>U.forever(t,ei)},{s:or,f:t=>U.just(t,or)},{s:S(10),f:t=>{U.youhere(t,{here:T(10,'here'),ask:T(10,'asking')});}},{s:E-.35,f:t=>U.empty(t-E,Q)}]}
