// Memory scenes are rendered live. Crossfades composite two independently drawn frames.
const underlay=document.createElement('canvas')
function dissolve(opacity,draw){
 if(opacity<=0)return
 if(opacity<1){
  if(underlay.width!==canvas.width||underlay.height!==canvas.height){
   underlay.width=canvas.width;underlay.height=canvas.height
  }
  underlay.getContext('2d').drawImage(canvas,0,0)
 }
 g.save();draw();g.restore()
 if(opacity<1){
  g.save();g.globalAlpha=1-opacity;g.drawImage(underlay,0,0,1672,941);g.restore()
 }
}
// The far leg and arm sit behind the carrier. The near thigh rests on
// his forearm, and the child's hand reaches around the shoulder.
function childSeat(beat){
 const tilt=.16+.018*Math.cos(beat),y=-53+1.6*Math.sin(2*beat-.7)
 // Project the underside of the near thigh through the same transform as the child.
 const x=-45,dx=41,dy=25
 return {x,y,tilt,hand:[x+.64*(dx*Math.cos(tilt)-dy*Math.sin(tilt)),y+.64*(dx*Math.sin(tilt)+dy*Math.cos(tilt)),1]}
}
function piggyback(beat,front){
 const seat=childSeat(beat)
 g.save();g.translate(seat.x,seat.y);g.rotate(seat.tilt);g.scale(.64,.64)
 if(!front){
  head(.24+.04*Math.cos(beat));shirt(clock)
 }else{
  const ankle=17+4*Math.sin(beat-.3)
  segment(53,9,ankle,61,l=>part([520,658,180,550],-11,-7,22,l+11))
  part([848,847,353,219],ankle-7,52,31,18)
  segment(0,0,53,9,l=>part([88,668,244,542],-17,-10,34,l+19))

 }
 g.restore()
}
function carryChild(beat,high){
 g.save();g.translate(-12,-106-5*high)
 g.rotate(-.1+.035*Math.sin(beat-.45));g.scale(.56,.56)
 const flutter=Math.sin(beat*.64)*.21
 for(const near of [false,true]){
  const knee=near?52:62, ankle=near?35:60
  segment(knee,16,ankle+12*flutter,72,l=>part([520,658,180,550],-11,-8,22,l+11))
  part([848,847,353,219],ankle-8+12*flutter,62,32,19)
  segment(0,0,knee,16,l=>part([88,668,244,542],-17,-8,34,l+14))
 }
 arm(false,.92+high*.84+.11*Math.sin(beat),.33,7,null)
 head(-.11-.32*high+.06*Math.sin(beat),true)
 shirt(clock)
 arm(true,-1.32-high*.76+flutter,.28,-4,null)
 g.restore()
}
function trekker(px,y,s,distance,kind,t,river){
 const carry=kind==='father',elder=kind==='elder',child=kind==='child'
 const rig=elder?grown.elder:carry?grown.father:grown.woman
 const stride=child?160:river?rig.ford:203
 if(river&&!child){
  const progress=fordProgress(distance,stride,rig)
  px+=(progress-distance)*s
  distance=progress
 }
 const phase=distance/stride%1,beat=phase*tau
 const high=river?0:ramp(t,3.7,4.65)*(1-ramp(t,5.25,6.55))
 const depth=river?48+3*Math.sin(px*.008+t*1.3):0
 g.save();g.translate(px,y);g.scale(s,s)
 if(!river)shade(1,0,78,10)
 else{
  g.beginPath();g.moveTo(-185,-520);g.lineTo(185,-520)
  for(let u=185;u>=-185;u-=5)g.lineTo(u,-depth+1.6*Math.sin(.19*u+4*t))
  g.closePath();g.clip()
 }
 if(kind==='porter'){
  porter(phase,beat,stride/212,s<1.1?.73:1,true)
 }else if(child){
  g.save();g.scale(stride/190,1)
  const hip=-131+3*Math.cos(2*beat)
  for(const side of [false,true])leg(phase,1,side,hip,0,0,0)
  g.restore();g.translate(0,hip);g.rotate(.18)
  arm(false,.24*Math.cos(beat),.52,6,null)
  head(.08);shirt(t);arm(true,-.32*Math.cos(beat),.49,-5,null)
 }else{
  const pose=grownGait(rig,phase,stride,river)
  const lean=(elder?.205:river?.31:.075)+.021*Math.sin(beat-.48)+.011*Math.sin(beat*2)
  grownLegs(rig,pose)
  g.translate(0,pose.hip);g.rotate(lean)
  const hold=river?childSeat(beat).hand:[18,-64-5*high,1]
  grownArm(rig,false,-.14+.24*Math.cos(beat),.65,6,carry?hold:null)
  if(carry){if(river)piggyback(beat,false);else carryChild(beat,high)}
  g.save()
  if(elder){
   g.translate(7,-10);elderHead(-.22+.038*Math.sin(beat-.7)+.06*Math.sin(t*1.7))
  }else{
   g.translate(4,4);trailHead(1,(river?-.19:-.34-.27*high)+.035*Math.sin(beat-.6))
  }
  g.restore()
  if(elder){
   grownShirt(true,beat)
   const grip=[63+4*Math.sin(beat-.21),-39+3*Math.sin(2*beat-1),1]
   grownArm(rig,true,0,.7,-6,grip,{kind:'pestle',tilt:-lean+.045+.058*Math.cos(beat-.6)})
  }else{
   grownShirt(false,beat)
   if(river)piggyback(beat,true)
   grownArm(rig,true,-.4,.65,-6,hold,river?{kind:'support',tilt:childSeat(beat).tilt}:null)
   if(river){
    const seat=childSeat(beat)
    g.save();g.translate(seat.x,seat.y);g.rotate(seat.tilt);g.scale(.64,.64)
    arm(true,.7,.24,-4,[78,-67,1]);g.restore()
   }
  }
 }
 g.restore()
 if(!river)return
 // Ripple centres stay fixed after each footfall in the current.
 const u=phase*2%1,step=stride/2,plant=step*(child?.54:rig.stance)
 g.save();g.translate(px,y-depth*s);g.scale(s,s)
 g.globalAlpha=.42;shade(0,3,92,16)
 for(let j=0;j<11;j++){
  g.fillStyle=j%3?'#8cb5bc':'#d5e7de'
  g.fillRect(-67+seed(j+21)*84+Math.sin(t*5+j)*6,j%6-3,29+seed(j)*41,1.6)
 }
 for(let i=0;i<3;i++){
  const k=(u+i)/3
  g.globalAlpha=.8*(1-k);g.lineWidth=1.8;g.strokeStyle='#e5f5e5'
  g.beginPath();g.ellipse(plant-step*(u+i),0,14+86*k,3+10*k,0,.12,6);g.stroke()
 }
 for(let i=0;i<6;i++){
  g.fillStyle='#fff9de';g.globalAlpha=.8*(1-u)
  g.fillRect(plant-u*step+(i-3)*13*u,-arc(u)*(6+seed(i+9)*16),3,3)
 }
 g.restore()
}
function dreamWalk(t){
 const dist=t*145
 const camera=dist*.42
 g.drawImage(art.field,-camera,0,2110,941)
 const home=1640-camera
 stiltHouse(home,688,.93)
 shade(home-152,750,84,12)
 g.save();g.translate(home-152,750);g.scale(-1.04,1.04)
 grownLegs(grown.woman,grownGait(grown.woman,0,0,false,0))
 polygon('#342530',-24,-151,26,-145,34,-46,-36,-44)
 polygon('#a15435',-34,-56,32,-58,34,-54,-34,-51)
 g.translate(0,-138);g.rotate(.05+.026*Math.sin(t*2))
 g.drawImage(art.harvest,735,52,356,573,-32,-90,64,103)
 g.save();g.translate(0,-81);g.rotate(-.14)
 motherPortrait(true);g.restore()
 const call=ramp(t,1.1,1.7)*(1-ramp(t,3.7,4.6))
 grownArm(grown.woman,true,-.16,.52,-4,[48+10*Math.sin(t*8),-118,call]);g.restore()
 const fatherScale=1.12
 trekker(285+dist-camera,801,fatherScale,dist/fatherScale,'father',t,false)
 branches(t,camera,true);lightShafts(t,camera,true)
 g.strokeStyle='#fff1ba55';g.lineWidth=1.45
 g.beginPath()
 for(let i=0;i<210;i++){
  const u=(seed(i)*1850-t*48+3700)%1850,y=(seed(i+201)*1000+t*570)%1000
  g.moveTo(u,y);g.lineTo(u-2,y+17)
 }
 g.stroke();glow(252,240,495,'#ffca5f4a')
}
function crossing(t){
 const scroll=30*t
 g.drawImage(art.stream,-scroll,0,2110,941)
 for(let i=0;i<165;i++){
  const px=(seed(i+26)*1940+1940-scroll+t*(10+seed(i)*17))%1940
  const py=597+seed(i+191)*332+2*Math.sin(t*3+i)
  g.fillStyle='rgba(238,255,249,'+(.15+.14*Math.sin(i+t*2.8))+')'
  g.fillRect(px,py,8+seed(i+22)*49,1.9)
 }
 const party=[[502,696,.87,106,'child'],[-345,721,1.01,109,'porter'],
 [780,773,1.23,124,'porter'],[191,810,1.35,122,'father'],[-126,844,1.38,108,'elder']]
 for(const [x,y,s,speed,role] of party){
  const d=t*speed
  trekker(x+d-scroll,y,s,(d+x+380)/s,role,t,true)
 }
 g.fillStyle='#1a405c38';g.fillRect(0,0,1672,941)
 for(let i=0;i<3;i++){
  g.save();g.translate((i*750+47*t)%2240-220,611+i*39);g.scale(1,.19)
  glow(0,0,426,'#d5e8da48');g.restore()
 }
}
