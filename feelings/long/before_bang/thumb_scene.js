// one person at the edge of everything, and the question
const thumb=()=>{black();bg(NAVY,1.1);U.sky(3,.9,260);const X=1030,Y=640;
 glow(X,Y,640,.5,cW);x.save();x.translate(X-540,Y-730);U.ball(2.2,190,1);x.restore();
 x.save();x.strokeStyle='rgba(169,182,214,.9)';x.lineWidth=5;x.beginPath();x.moveTo(790,1130);x.lineTo(1500,1130);x.stroke();x.restore();
 man(X,1130,300,{...POSE.stand},DRK,{t:0});
 x.save();x.shadowColor='#000';x.shadowBlur=30;x.textAlign='left';x.font='800 176px Mon';
 x.fillStyle='#fff';x.fillText('what was',-330,560);x.fillText('here',-330,745);x.fillStyle=WAR[0];x.fillText('before',-330,960);x.fillText('everything?',-330,1140);x.restore()};
