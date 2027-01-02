// What came before the Big Bang? (long video). The drawings are in ../../one/cosmos.js, this file puts them in time.
const NAMES={rewind:'Rewind',bang:'Not an explosion',proof:'The oldest light',wall:'The wall',nothing:'Something from nothing?',ideas:'Three ideas',start:'Does everything need a start?',brain:'Your brain',outro:'So how did it begin?'};
title=function(t){const c=CUR,n=c&&NAMES[c.id];if(!n)return;const a=ease((t-c.s-.15)/.5)*.9;x.save();x.globalAlpha=a;x.font='800 38px Mon';x.textAlign='left';x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=20;const i=TL.chapters.indexOf(c);x.fillStyle=WAR[0];x.fillText(String(i),-364,306);const w0=x.measureText(String(i)).width;x.fillStyle='#e6eaf4';x.fillText(n,-364+w0+18,306);x.restore()};
CH.intro=(S,T)=>{const q={room:T(0,'room')+.25,space:T(0,'space')+.3,nosp:T(0,'space',1),time:T(0,'time'),you:T(0,'you')};return[
 {s:0,f:t=>U.empty(t,q)},{s:S(1),f:t=>U.ask(t,S(1)+.3)},{s:S(2),f:t=>U.chain(t,S(2)+.1,T(2,'so')-S(2)-.1,T(2,'what'))},{s:S(3),f:t=>U.edge(t,cl((t-S(3))/(T(3,'then')-S(3))),P(t,T(3,'further')-.2,.5))}]};
CH.rewind=(S,T)=>{const K=[[S(0),0],[T(0,'parents'),1],[T(0,'theirs'),2],[T(0,'animals'),3.05],[T(0,'planets'),4],[T(0,'stars'),5]];
 return[{s:S(0),f:t=>{let c=0;for(let i=1;i<K.length;i++)c+=(K[i][1]-K[i-1][1])*ease((t-K[i][0]+.35)/.75);U.line(t,c)}},
 {s:S(1),f:t=>{const b=T(1,'backwards')-.4;bg(NAVY,.85);U.sky(t,.5);const e=ease((t-b)/(S(2)-b)),k=t<b?lerp(.5,.95,cl((t-S(1))/(b-S(1)))):lerp(.95,.42,e);U.field(t,k,t<b?0:.45*e)}},
 {s:S(2),f:t=>{const a=S(2),z=T(2,'squeezed'),e=ease((t-a)/(z-a+.3)),k=lerp(.42,.04,e);bg(NAVY,.8);U.sky(t,.45);U.field(t,k,lerp(.45,1.25,e));if(e>.9)U.ball(t,80*cl((e-.9)*10));const n=cl((t-a-.3)/(T(2,'years')-a)),v=1-P(t,T(2,'everything')-.1,.4);if(v>0){x.save();x.globalAlpha=v*cl((t-a)*3);num((13.8*n).toFixed(1)+' billion years ago',540,380,72,'#f3d9a4');x.restore()}U.hot(t,T(2,'hotter'))}},
 {s:S(3),f:t=>{const b=T(3,'big'),e=ease((t-b)/1.3);bg(NAVY,.8);U.sky(t,.45);U.field(t,.04+.95*e,cl(1.25-e*1.8));if(e<.3)U.ball(t,80*(1-e*3.3))}}]};
CH.bang=(S,T)=>{const g=T(0,'bomb')+.45,no=T(1,'room'),mid=T(1,'middle'),st=T(1,'stretching');return[
 {s:S(0),f:t=>{bg(BORD,.8);U.bomb(t,g)}},
 {s:S(1),f:t=>{const a=P(t,no,.5),m=1-P(t,mid,.5);bg(NAVY,.8);at(1-a,()=>{co('#111019');x.fillRect(110,430,860,GY-430);co('#3b4260');x.fillRect(104,424,872,8);x.fillRect(104,424,8,GY-424);x.fillRect(968,424,8,GY-424);line()});U.net(t,.62+.75*ease((t-st+.9)/2.8),a);if(m>0){x.save();x.globalAlpha=m;x.strokeStyle='#c46a72';ca([[500,690],[580,770]],14);ca([[580,690],[500,770]],14);x.restore()}}},
 {s:S(2),f:t=>U.here(t,{sit:T(2,'right'),moon:T(2,'moon'),gal:T(2,'galaxy'),ev:T(2,'every',1)})},
 {s:S(3),f:t=>U.scope(t,{no:T(3,'began')-.5,ex:T(3,'it')})}]};
CH.proof=(S,T)=>{const h=T(0,'hiss')-.2,f=T(1,'cleaned');return[
 {s:S(0),f:t=>U.antenna(t,{h:P(t,h,.6)*(1-P(t,S(1)-.1,.5))+P(t,T(1,'and')-.1,.4),pig:T(1,'pigeons')-.3,fly:f,yr:T(0,'nineteen')-.1,yr2:T(0,'their')-.2})},
 {s:S(2),f:t=>{const o=T(2,'oldest')-.2,n=T(2,'three')-.1;bg(BORD,.6);U.sky(t,.5);if(t<o){const a=1-P(t,o-.3,.3);at(a,()=>pige(540,760,2.6,t))}else U.cmb(t,540,740,lerp(120,560,ease((t-o)/1.4)),1,cl((t-o)/1.2));if(t>n){x.save();x.globalAlpha=P(t,n,.4);x.shadowColor='#000';x.shadowBlur=40;num('380,000',540,715,170);num('years old',540,845,66,'#f3d9a4');x.restore()}}},
 {s:S(3),f:t=>U.around(t)},{s:S(4),f:t=>U.photos(t,{q:T(4,'birth')-.5})}]};
CH.wall=(S,T)=>[{s:S(0),f:t=>U.ruler(t,ease((t-T(0,'one')+.2)/(T(0,'scientists')-T(0,'one'))*.9)*.95)},{s:S(1),f:t=>U.wall(t,S(1)+.1)},
 {s:S(2),f:t=>U.two(t,{two:T(2,'two')-.1,big:T(2,'one')-.05,pl:T(2,'planets')-.05,gr:T(2,'gravity')-.1,ti:T(2,'time')-.05,small:T(2,'other')-.1,work:T(2,'work')})},
 {s:S(3),f:t=>{const k=ease((t-S(3))/(T(3,'so')-S(3)));bg(NAVY,.8);U.sky(t,.4);U.field(t,lerp(.9,.05,k),cl(k*1.4-.3));if(k>.92)U.ball(t,70*cl((k-.92)*12))}},{s:T(3,'so'),f:t=>U.clash(t,T(3,'so')+.1)},
 {s:S(4),f:t=>U.map(t,T(4,'nobody'))}];
CH.nothing=(S,T)=>[{s:S(0),f:t=>U.grow(t,T(0,'something'))},
 {s:S(1),f:t=>U.box(t,{air:T(1,'air'),light:T(1,'light'),atom:T(1,'atom'),rest:T(1,'something')})},
 {s:S(2),f:t=>U.scale(t,{yr:T(2,'nineteen')-.1,stuff:T(2,'stuff')-.15,plus:T(2,'plus'),minus:T(2,'minus'),zero:T(2,'zero')})},
 {s:S(3),f:t=>U.dig(t,{a:T(3,'digging'),hill:T(3,'hill'),hole:T(3,'hole'),uni:T(3,'universe'),zero:T(3,'nothing')})},
 {s:S(4),f:t=>{const e=T(4,'empty');if(t<e-.1)U.dig(t,{a:-9,hill:-9,hole:-9,zero:1e9});else U.box(t,{rest:-9,rules:T(4,'rules')-.2,q:T(4,'where')})}}];
CH.ideas=(S,T)=>{const r=T(3,'its')-.3;return[{s:S(0),f:t=>{const a=T(0,'three')-.1;if(t<a)U.ask(t,S(0)-.4);else U.cards(t,a)}},
 {s:S(1),f:t=>U.globe(t,cl((t-T(1,'walk'))/(T(1,'there\'s')-T(1,'walk'))),{in:S(1),walk:T(1,'walk'),pole:T(1,'south',1)-.1,end:T(1,'there\'s')+.2,time:T(1,'time')})},
 {s:S(2),f:t=>U.bounce(t,{s:T(2,'shrank'),m:T(2,'anymore')+.2,b:T(2,'bounced')})},
 {s:S(3),f:t=>U.penrose(t,{s:S(3),w:T(3,'when')-.1,old:T(3,'old'),cold:T(3,'cold'),empty:T(3,'empty'),nx:T(3,'big'),m:T(3,'most')})}]};
CH.start=(S,T)=>{const d=T(3,'so'),o=T(3,'or');return[{s:S(0),f:t=>U.domino(t,T(0,'start')-.4)},
 {s:S(1),f:t=>U.old(t,{s:S(1),cake:T(1,'cake'),baby:T(1,'baby'),star:T(1,'star'),old:T(1,'old'),nev:T(1,'never')})},
 {s:S(2),f:t=>U.nobefore(t,{time:T(2,'started')-.2,no:T(2,'no')})},
 {s:S(3),f:t=>U.links(t,S(3)-2)},{s:d,f:t=>U.forever(t,d)},{s:o,f:t=>U.just(t,o)},{s:S(4),f:t=>U.youhere(t,{here:T(4,'here')})}]};
CH.brain=(S,T)=>[{s:S(0),f:t=>U.mind(t,{ask:T(0,'question')-.1,door:T(0,'doors'),floor:T(0,'floors'),sun:T(0,'mornings')})},{s:S(1),f:t=>U.cookie(t,{who:T(1,'who')})},
 {s:S(2),f:t=>{bg(NAVY,.85);head({y:650,z:1.9},()=>{U.sky(0,0);for(let i=0;i<46;i++){const a=i*2.4+t*(.5+.5*N3(i,91)),r=10+N3(i,92)*140;co(`rgba(${i%3?cB:cW},${.35+.6*N3(i,93)})`);ci(Math.cos(a)*r*.85,-10+Math.sin(a)*r,2+N3(i,94)*3)}})}},
 {s:T(2,'you\'ve'),f:t=>U.edge(t,cl((t-T(2,'you\'ve')+.6)/(T(2,'human')-T(2,'you\'ve'))),P(t,T(2,'imagine'),.5))}];
CH.outro=(S,T)=>[{s:S(0),f:t=>U.ask(t,S(0)+.2,{h:230})},{s:S(1),f:t=>U.atoms(t,{hy:T(1,'hydrogen')-.1,back:T(1,'back')-.2,h1:1})},
 {s:S(2),f:t=>U.story(t,{cold:T(2,'cold'),stars:T(2,'stars'),you:T(2,'you')})},{s:S(3),f:t=>U.wonder(t,{won:T(3,'started')})}];
