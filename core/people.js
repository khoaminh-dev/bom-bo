// Family sprites share the same ground plane and limb solvers as the playable boy.
function sprite(rect,x,y,w,h){
 g.drawImage(art.family,...rect,x,y,w,h)
}
// Coordinates are in the house. Both hands follow one point on the loop.
const giftSpot=928
function giftPose(t){
 const offer=ramp(t,3.88,5.46),take=ramp(t,4.92,5.73)
 const release=ramp(t,5.96,6.61),lift=ramp(t,6.14,7.76)
 const sweep=ramp(t,6.61,7.72),wear=ramp(t,7.04,7.8)
 const dip=ramp(t,4.83,5.71)*(1-ramp(t,6.17,7.24))
 const lean=.47*dip-.075*Math.sin(Math.PI*sweep)
 const shift=40*dip+3*Math.sin(Math.PI*sweep)
 const fit=fittedPack(0,0)
 const base=-140+shift+1.1*Math.sin(clock*2.7)
 const packX=mix(810,giftSpot-fit.x*1.39,sweep)
 const packY=mix(740-56*1.39,740+(base+fit.y)*1.39,lift)-20*Math.sin(Math.PI*lift)
 const angle=fit.angle*sweep+.18*Math.sin(Math.PI*sweep)
 const palmX=mix(693,792,offer),palmY=mix(573,551,offer)-14*Math.sin(Math.PI*offer)
 const handX=mix(palmX+10,giftSpot-14*1.39,ramp(t,6.46,7.61))
 const handY=mix(palmY,740+(base-53)*1.39,lift)-26*Math.sin(Math.PI*lift)
 return {lean,shift,palmX,palmY,handX,handY,packX,packY,angle,wear,release,
  reach:offer*(1-release),take:take*(1-ramp(t,7.82,8.23)),dip}
}
function drawGiftPack(p){
 g.save()
 g.globalAlpha=1-.68*p.wear;shade(p.packX,740,82,10);g.globalAlpha=1
 g.translate(p.packX,p.packY);g.scale(-1.39,1.39)
 basket(0,0,p.angle,0,1);g.restore()
}
function giftLoop(p){
 const pack={x:0,y:0,angle:p.angle}
 const [ax,ay]=onPack(pack,22,-13),[bx,by]=onPack(pack,14,37)
 const hx=p.handX,hy=p.handY
 g.save();g.lineCap='round'
 for(const [c,w] of [['#492914',7],['#c18343',4.8],['#f0c77d',1.6]]){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath()
  g.moveTo(p.packX-ax*1.39,p.packY+ay*1.39)
  g.quadraticCurveTo(hx-40,hy-8,hx,hy)
  g.quadraticCurveTo(hx+25,hy+38,p.packX-bx*1.39,p.packY+by*1.39)
  g.stroke()
 }
 g.restore()
}
function propeller(x,y,scale){
 g.save();g.translate(x,y);g.scale(scale,scale)
 g.rotate(-.15)
 g.fillStyle='#6f3d1f';g.fillRect(-4,0,9,136)
 g.fillStyle='#edb463';g.fillRect(-3,0,3,136)
 g.rotate(tale.turn)
 sprite([481,421,291,264],-73,-64,145,132)
 g.restore()
}
// The atlas has a very low doorway. Fit the wall to a standing adult
// independently of the thatch and stilts. Anchor everything at the feet.
function stiltHouse(cx,ground,scale){
 g.save();g.translate(cx,ground);g.scale(scale,scale)
 shade(0,-5,549,44)
 const bands=[[838,1041,-712,-380],[1041,1136,-380,-92],[1136,1194,-92,0]]
 for(const [a,b,y,end] of bands)
  sprite([1,a,438,b-a],-505,y,1010,end-y+1)
 g.restore()
}
const porch={x:535,y:741,scale:.83}
// Feet stay planted while each child dips to catch and throws underhand.
function yardGame(){
 const t=clock%4.4,half=2.2,turn=t<half?0:1,u=t%half
 const hands=[]
 for(let i=0;i<2;i++){
  const dir=i?-1:1,s=i?.8:.74,px=i?1406:1076,y=i?740:753
  const sinceCatch=(t-i*half+4.4)%4.4
  const dip=Math.sin(Math.PI*clamp(sinceCatch/.89))
  const toss=ramp(sinceCatch,.47,.98)*(1-ramp(sinceCatch,1.12,1.69))
  const ready=ramp(sinceCatch,3.67,4.4)
  const hip=-140+21*dip+1.3*Math.sin(clock*3+i)
  const hx=48+20*toss+9*ready,hy=-43-54*toss-12*ready
  hands.push([px+dir*s*hx,y+s*(hip+hy-9)])
  g.save();g.translate(px,y);shade(0,0,68,10);g.scale(dir*s,s)
  leg(0,0,false,hip,0,0,0);leg(0,0,true,hip,0,0,0)
  g.translate(0,hip)
  arm(false,0,.5,7,[hx-5,hy-3,1])
  if(i){
   polygon('#302331',-25,-7,22,-7,38,55,-31,55)
   polygon('#c16b39',-31,44,36,44,37,49,-31,49)
   g.drawImage(art.harvest,735,52,356,573,-30,-90,60,103)
  }else {g.save();g.filter='hue-rotate(145deg) saturate(.68)';shirt(clock);g.restore()}
  g.save();g.translate(0,-81);g.rotate(.18*dip-.19*toss-.14*Math.sin(Math.PI*ramp(u,.95,half)))
  if(i)sprite([22,432,392,405],-40,-55,72,73)
  else {g.translate(0,82);head(0)}
  g.restore()
  arm(true,0,.5,-4,[hx,hy,1]);g.restore()
 }
 const f=clamp((u-.97)/(half-.97)),a=hands[turn],b=hands[1-turn]
 const bx=mix(a[0],b[0],f),by=mix(a[1],b[1],f)-135*arc(f)
 shade(bx,748,19,4)
 g.save();g.translate(bx,by);g.rotate(9*f)
 g.fillStyle='#a85621';g.beginPath();g.arc(0,0,10,0,tau);g.fill()
 g.strokeStyle='#ffce76';g.lineWidth=2
 for(let j=0;j<3;j++){
  g.rotate(Math.PI/3);g.beginPath();g.ellipse(0,0,4,9,0,0,tau);g.stroke()
 }
 g.restore()
}
function village(camera){
 g.save();g.translate(-camera,0)
 if(camera<1530){
  const yard=g.createRadialGradient(707,715,5,707,715,555)
  yard.addColorStop(0,'#724120');yard.addColorStop(1,'#6c402000')
  g.save();g.translate(0,715);g.scale(1,.14);g.translate(0,-715)
  g.fillStyle=yard;g.fillRect(150,150,1115,1115);g.restore()
  stiltHouse(738,690,1)
  shade(porch.x,porch.y,94,13)
  const reply=lineAct('granny')
  g.save();g.translate(porch.x,porch.y);g.scale(-porch.scale,porch.scale)
  g.rotate(.026*reply.stress+.009*Math.sin(clock*2.4))
  // Keep the chair, shawl and hands at their original scale.
  const seated=()=>sprite([881,0,323,416],-87,-225,173,227)
  g.save();g.beginPath();g.moveTo(-87,-177);g.lineTo(-17,-166)
  g.lineTo(1,-161);g.lineTo(40,-154);g.lineTo(86,-154);g.lineTo(86,2);g.lineTo(-87,2)
  g.closePath();g.clip();seated();g.restore()
  fitPortrait('granny',-5,-162)
  g.beginPath();g.moveTo(-87,-225);g.lineTo(86,-225);g.lineTo(86,-153)
  g.lineTo(1,-157);g.lineTo(-18,-163);g.lineTo(-87,-174);g.closePath();g.clip()
  seated()
  faceDetail('granny',31,-183,37,-169,1.45)
  g.restore()
  shade(883,730,82,12)
  g.save();g.translate(845,732)
  // Rotate the sieve and forearms around the bent elbow, leaving both feet fixed.
  const toss=Math.sin(clock*4.6)
  g.save();g.beginPath();g.rect(-117,-204,128,58);g.clip()
  g.translate(9,-181);g.rotate(.084*toss);g.translate(-9,181)
  sprite([866,419,308,417],-117,-284,206,286);g.restore()
  g.beginPath();g.moveTo(-117,-284);g.lineTo(90,-284);g.lineTo(90,3)
  g.lineTo(-117,3);g.lineTo(-117,-147);g.lineTo(8,-147);g.lineTo(8,-203);g.lineTo(-117,-203);g.closePath();g.clip()
  sprite([866,419,308,417],-117,-284,206,286);g.restore()
  for(let i=0;i<14;i++){
   const p=(i/14+clock*.85)%1
   g.fillStyle='#ebbc63';g.fillRect(765+Math.sin(i*72)*15-p*15,547+p*166-7*toss*(1-p),3,4)
  }
  yardGame()
 }
 if(camera+1672>1980&&camera<2540){
  shade(2250,682,210,15)
  sprite([435,839,390,383],2020,394,314,307)
  sprite([435,839,390,383],2287,493,201,196)
 }
 for(let i=0;i<6;i++){
  const u=1615+((clock*49+i*76)%1100)
  const v=246+27*Math.sin(clock*.72+i)+i*8
  const dy=7*Math.sin(clock*4.6+i)
  g.strokeStyle='#414039bd';g.lineWidth=2
  g.beginPath();g.moveTo(u-11,v+dy);g.quadraticCurveTo(u-5,v-4,u,v+3)
  g.quadraticCurveTo(u+6,v-5,u+11,v+dy);g.stroke()
 }
 g.restore()
}
// All points are captured from this frame after scaling, mirroring and torso rotation.
let contacts
function contactPoint(frame,point){
 const pt=frame.inverse().transformPoint(point)
 return [pt.x,pt.y]
}
function drawContacts(){
 const c=contacts,r=planePose()
 if(r.grip&&c.girl&&c.wrist){
  g.save();g.setTransform(c.girl)
  const [x,y]=contactPoint(c.girl,c.wrist)
  c.tugDistance=Math.hypot(x+5,y+72)
  arm(true,c.swing,.53,-5,[x,y,r.grip],false,c)
  // Fingers close over the cuff only after the reach.
  g.globalAlpha*=ramp(r.grip,.82,1)
  g.lineCap='round'
  for(const [ink,w] of [['#69381d',6],['#c58049',4]])thread(ink,w,x-5,y-3,x-1,y+5,x+5,y)
  thread('#e7a863',2,x-4,y-5,x+1,y-7,x+4,y-3)
  g.restore()
 }
 if(r.shield&&c.mother&&c.boy){
  g.save();g.setTransform(c.mother)
  const [x,y]=contactPoint(c.mother,c.boy.transformPoint({x:7,y:-67}))
  c.boyDistance=Math.hypot(x+5,y+73)
  grownArm(grown.woman,true,c.reach,.53,-5,[x,y,r.shield])
  g.restore()
 }
}
function gatherGirl(r,sway){
 const m=g.getTransform()
 const [x,y]=contactPoint(m,contacts.girl.transformPoint({x:10,y:-65}))
 const a=-.23+.4*sway
 const tx=mix(5+43*Math.sin(a)+46*Math.sin(a+.47),x,r.gather)
 const ty=mix(-73+43*Math.cos(a)+46*Math.cos(a+.47),y,r.gather)
 contacts.girlDistance=Math.hypot(x-5,y+73)
 const joint=joint2D(5,-73,tx,ty,43,46,1)
 // As the upper arm turns away, foreshorten the elbow through depth.
 const start=joint2D(5,-73,tx,ty,43,46,-1)
 for(let i=0;i<2;i++)joint[i]=mix(start[i],joint[i],r.gather)
 g.save();g.filter='brightness(86%)'
 paintedArm(grown.woman,5,-73,...joint);g.restore()
}
function familyScene(camera){
 contacts={}
 const q=tale
 if(camera<0){
  g.save();g.translate(-door-camera,0)
  propeller(442,322,.67)
  const fun=q.mode==='tease'?Math.sin(Math.PI*clamp(q.age/3)):0
  const sw=Math.sin(clock*2.4)*(.026+.059*fun)
  g.save();g.translate(154,238);g.rotate(sw)
  g.strokeStyle='#ad8347';g.lineWidth=4
  for(const side of [-1,1]){
   g.beginPath();g.moveTo(147*side,-188);g.lineTo(88*side,155);g.stroke()
  }
  sprite([426,10,418,388],-100,143,200,186)
  g.restore()
  const exchange=q.mode==='gift'?giftPose(q.age):null
  if(load<0&&!exchange)giftLoop(giftPose(0))
  if(exchange){
   drawGiftPack(exchange)
   if(exchange.wear<1){
    g.save();g.globalAlpha=1-exchange.wear;giftLoop(exchange);g.restore()
   }
  }
  elderAtBench(641,exchange)
  if(q.stored&&q.mode!=='supper'){
   sprite([836,910,416,262],401,687,170,90)
   shade(1212,675,97,10)

  }
  g.restore()
 }
 const behind=q.mode==='plane'&&q.age<11.35
 if(behind)companion(q.mother,camera,false)
 if(q.friend.u-camera<1830&&q.friend.u-camera> -140)
  companion(q.friend,camera,true)
 if(!behind&&q.mother.u-camera<1840&&q.mother.u-camera> -145&&q.mode!=='supper')
  companion(q.mother,camera,false)
}
function companion(a,camera,girl){
 const q=tale
 const walk=clamp(Math.abs(a.v)/158),beat=a.cycle*tau,dir=a.dir
 const scale=girl?.937:1.09+.36*(1-ramp(a.u,-140,310))
 const early=!girl&&load<2
 const lifting=action?.id==='shoulder'?ramp(action.progress,girl?.25:.16,girl?.86:.77):0
 const carried=(girl||!q.stored)&&!(a.u>fieldStart+150&&!q.farm.packed&&!lifting)
 const talk=(clock<q.until&&q.friendMet&&a.u>fieldStart)||(girl?['field','ashes','plane']:['plane','ashes','memory']).includes(q.mode)
 const act=lineAct(girl?'girl':'mother')
 const greeting=girl&&q.mode==='field'?ramp(q.age,0,.6)*(1-ramp(q.age,1.8,2.6)):0
 const reply=girl&&act.joy?act.stress:0
 const f=q.farm,alarm=q.mode==='plane',r=planePose()
 const tuck=alarm?(girl?r.girl:r.kneel):0,look=alarm?(girl?r.friend:r.mother):0
 const atWork=!alarm&&['work','rest'].includes(f.stage)&&!f.water&&walk<.12
 const work=atWork?.5-.5*Math.cos(clock*(girl?2.66:2.02)+(girl?1.6:0)):0
 const rush=alarm&&!girl?ramp(-a.v,55,217):0
 const race=work*.34+tuck*(girl?.26:.03)
 const crouch=alarm?(girl?54*tuck+3*r.flinch:41*r.brace+39*tuck+4*r.flinch+3*rush):0
 const pose=girl?null:grownGait(grown.woman,a.cycle,181/scale,false,walk)
 const hip=act.stress*2+crouch+(girl?61*race-138+walk*(6+3*Math.cos(beat*2-.42)):pose.hip)
 const limb=girl?arm:(...args)=>grownArm(grown.woman,...args)
 const path=alarm&&!girl?26*ramp(q.age,9.8,10.44)*(1-ramp(q.age,10.84,11.44)):0
 g.save();g.translate(a.u-camera,trailFloor(a.u)-(girl?26:42)-path);g.scale(scale*dir,scale)
 shade(0,2,80,9)
 if(girl){
  g.save();g.scale(.95/scale,1)
  leg(a.cycle,walk,false,hip,0,0,0);leg(a.cycle,walk,true,hip,0,0,0);g.restore()
 }else grownLegs(grown.woman,{...pose,hip})
 g.translate(0,hip)
 const sw=walk*6*Math.sin(beat)+breeze(clock,a.u)*3
 const depth=girl?49:66-22*tuck
 for(const [h,c] of [[0,'#261d29'],[-5,'#b25535'],[-8,'#28202b'],[-12,'#9f4b2c'],[-14,'#2f2630']]){
  polygon(c,-22,-7,21,-7,37+walk*13,depth+h,sw,depth+h+6,-39+sw,depth+h)
 }
 const sway=walk*Math.cos(beat)*(1+.38*rush)
 const lean=.085+.115*rush+(alarm?(girl?.14*r.grip-.14*r.pull:-.055*r.brace)+.015*r.flinch:0)+.07*walk+.036*sway+.033*Math.sin(clock*2.5)-.14*look+.1*reply+1.02*race+.048*act.stress-.025*act.listen
 g.rotate(lean)
 if(alarm&&girl)contacts.girl=g.getTransform()
 if(alarm&&!girl&&r.gather&&contacts.girl)gatherGirl(r,sway)
 else limb(false,-.23+.4*sway,.47,5,rush?[16+53*Math.cos(beat),-25-23*Math.cos(beat),rush]:null)
 g.save();g.translate(-45,-63+walk*1.7*Math.sin(beat*2-.8)+(lifting?(1-lifting)*(-hip+7):0))
 g.scale(.98,1.04);if(carried)basket(0,0,-.12,early||girl&&!q.friendMet?0:2,1);g.restore()
 g.drawImage(art.harvest,735,52,356,573,-29,-91,60,103)
 if(!girl)wovenBelt(.7*sway)
 g.save();g.translate(1,-81)
 const ey=trailFloor(a.u)-(girl?26:42)+scale*(hip-105)
 const glance=eyeLine(x+areaOffset()-a.u,trailFloor(x+areaOffset())-243*trailScale(x+areaOffset())-ey)
 g.rotate(alarm?-.42*look+.21*tuck+.18*act.nod+(girl?.23*r.grip:.21*r.brace)-.16*rush:talk?glance-lean+act.nod:-.09+.22*work+.05*Math.sin(beat)*walk+.019*Math.sin(clock*4.5))
 if(girl)sprite([22,432,392,405],-40,-55,72,73)
 else motherPortrait(talk)
 if(talk){
  if(girl)faceDetail('girl',21,-28,25,-15,1.16)

 }
 g.restore()
 if(carried&&(!lifting||lifting>.55)){
 g.beginPath();g.moveTo(-37,-73);g.quadraticCurveTo(17,-114,17,-52);g.lineTo(-28,-25)
 g.strokeStyle='#633921';g.lineWidth=6;g.stroke();g.strokeStyle='#db9651';g.lineWidth=3;g.stroke()
 }
 let target=greeting>.005?[47+11*Math.sin(clock*9),-116,greeting]:!carried?null:[23,-54,.7-.39*walk]
 if(work)target=[58,-28+15*work,work]
 if(girl&&f.stage==='birds'){
  const wave=ramp(clock-f.started,.05,.41)*(1-ramp(clock-f.started,2.7,3.6))
  target=[54+12*Math.sin(clock*9),-97+31*Math.sin(clock*10),wave]
 }
 if(alarm){
  target=girl?[25,-91,r.shield]:r.pour?[55,1,r.pour]:[31,-110,look]
 }
 if(!girl&&action?.id==='giveWater'){
  const p=action.progress,sip=ramp(p,.23,.34)*(1-ramp(p,.46,.59))
  target=[68-43*sip,-42-43*sip,ramp(p,.03,.21)*(1-ramp(p,.55,.77))]
 }
 const speak=talk&&act.active&&!race&&greeting<.05&&!alarm&&action?.id!=='giveWater'
 if(alarm&&!girl&&r.shield){contacts.mother=g.getTransform();contacts.reach=-.26-.43*sway}
 else if(alarm&&girl&&r.grip)contacts.swing=-.26-.43*sway
 else limb(true,-.26-.43*sway,.53,-5,rush?[16-53*Math.cos(beat),-25+23*Math.cos(beat),rush]:speak?[22+41*act.stress,-54+14*act.stress,.87]:target)
 g.restore()
}
function panel(index,opacity){
 if(opacity<=0)return
 g.save();g.globalAlpha=clamp(opacity)
 const w=Math.floor(art.memories.width/2),h=Math.floor(art.memories.height/2)
 g.drawImage(art.memories,index%2*w+3,Math.floor(index/2)*h+3,w-6,h-6,0,0,1672,941)
 
 if(index===0){
  g.strokeStyle='#fff1ba57';g.lineWidth=1.45
  g.beginPath()
  for(let i=0;i<170;i++){
   const u=(seed(i)*1850-clock*48+3700)%1850
   const y=(seed(i+201)*1000+clock*570)%1000
   g.moveTo(u,y);g.lineTo(u-2,y+17)
  }
  g.stroke()
 }
 if(index===3)glow(147,385,280+Math.sin(clock*7)*16,'#ffb03635')
 const shade=g.createRadialGradient(836,426,320,836,475,956)
 shade.addColorStop(0,'transparent');shade.addColorStop(1,'#180f11ab')
 g.fillStyle=shade;g.fillRect(0,0,1672,941)
 g.restore()
}
function storyOverlay(){
 const q=tale,t=q.age
 if(q.mode==='start'){panel(0,1);return}
 if(q.mode==='dream'){
  dissolve(1-ramp(t,12,14.3),()=>{
   g.fillStyle='#110e0b';g.fillRect(0,0,1672,941)
   if(t<7.42)dissolve(ramp(t,.6,1.8),()=>dreamWalk(t))
   if(t>6.23)dissolve(ramp(t,6.23,7.41),()=>handover(t))
   if(t>11.4)glow(838,390,1240,'rgba(255,221,142,'+ramp(t,11.4,13.3)+')')
  })
 }
 if(q.mode==='plane'){
  const pass=ramp(t,13.35,17.45)
  if(pass>0&&pass<1){
   g.save();g.translate(mix(-800,2472,pass),520);g.rotate(-.42);g.scale(.54,1.6)
   glow(0,0,820,'#0f1a2b75');g.restore()
  }
 }
 if(q.alert>0){g.fillStyle='rgba(29,41,57,'+.31*q.alert+')';g.fillRect(0,0,1672,941)}
 if(q.mode==='memory')dissolve(ramp(t,5.15,6.6)*(1-ramp(t,16.6,18.8)),()=>crossing(Math.max(0,t-5.15)))
 if(q.mode==='end'){g.fillStyle='#35190555';g.fillRect(0,0,1672,941)}
}
// Shared contact point for both hands. Pin the prop to the giver, then the boy.
function supperActors(){
 const t=tale.age
 const arrive=ramp(t,0,1.95),sit=ramp(t,1.95,2.85),rise=ramp(t,19.95,21.16)
 const reach=ramp(t,15.93,17.03),take=ramp(t,17.23,18.58)
 const offer=reach*(1-take),palm=ramp(t,16.45,17.04)*(1-take)
 const contact=484,handY=637
 function diner(mom){
  const act=lineAct(mom?'mother':'boy')
  const dir=mom?-1:1,scale=mom?1.48:1.39
  const start=mom?tale.entry:x, end=mom?621:362
  const leave=mom?ramp(t,21.16,23.5):0
  const px=mix(mix(start,end,arrive),door-320,leave)
  const seat=sit*(1-rise)
  const dist=Math.abs(start-px)
  if(t<1.95||mom&&t>=21.16){
   const pace=t<1.95?clamp((start-end)*Math.sin(Math.PI*t/1.95)/230):clamp(2.2*Math.sin(Math.PI*leave))
   if(mom){
    companion({u:px-door,v:pace*158,cycle:(t<1.95?dist:px-end)/181%1,dir:t<21.16||t>23.45?-1:1},cam-door,false)
   }else{
    g.save();g.translate(px-cam,740);shade(0,0,113,11);g.scale(-scale,scale)
    hero((phase+dist/264)%1,pace,clock,-1,0,0,0,0,null,0);g.restore()
   }
   return
  }
  const hip=mix(-140,-27,seat)
  const tilt=.06+seat*(mom?.15+.23*offer:.1+.2*palm)+.044*act.stress+.016*Math.sin(clock*3.1)
  g.save();const floor=mom?698+47*seat:740+5*seat
  g.translate(px-cam,floor)
  shade(0,0,113,11);g.scale(dir*scale,scale)
  for(const side of [-1,1]){
   const kneeX=mix(side*14,52+side*7+act.listen*side*2,seat),kneeY=mix(-74,-42+side*8,seat)
   const footX=mix(side*13,22+side*18,seat)
   segment(kneeX,kneeY,footX,-9,l=>part([520,658,180,550],-12,-9,22,l+13))
   part([848,847,353,219],footX-10,-19,33,20)
   segment(0,hip,kneeX,kneeY,l=>part([88,668,244,542],-18,-11,36,l+22))
  }
  if(mom&&seat>.2){
   polygon('#2a2331',-27,-49,47,-55,72,-38,70,-9,2,-3,-25,-12)
   polygon('#a5502d',-13,-16,69,-22,69,-19,-13,-13)
  }
  g.translate(0,hip);g.rotate(tilt)
  const active=mom?offer:palm
  const bite=mom?0:ramp(t,17.35,18.52)*(1-ramp(t,19.07,19.83))
  const tx=mix(mix(px+dir*(65+act.stress*12),contact+(mom?4:-4),active),436,bite)
  const ty=mix(mix((mom?676:679)-act.stress*27,handY,active)-18*Math.sin(Math.PI*active),595,bite)
  const dx=(tx-px)/scale*dir,dy=(ty-floor)/scale-hip
  const pose=[dx*Math.cos(tilt)+dy*Math.sin(tilt),dy*Math.cos(tilt)-dx*Math.sin(tilt),seat]
  const reachArm=mom?(...args)=>grownArm(grown.woman,...args):arm
  reachArm(false,.3,.88,7,[48,-43,seat*act.listen])
  if(mom){
   g.drawImage(art.harvest,735,52,356,573,-30,-90,60,103)
   wovenBelt(0)
   g.save();g.translate(0,-80);g.rotate(.084-tilt+act.nod+.18*offer+.016*Math.sin(clock*3))
   motherPortrait(true);g.restore()
  }else{
   head(-tilt-.092+act.nod-.2*ramp(t,10,12)*(1-ramp(t,14,15.3))+.27*palm+.23*take*(1-rise),true)
   shirt(clock)
  }
  reachArm(true,.03,.42,-2,pose)
  g.restore()
  if((mom&&t>=15.93&&t<17.12)||(!mom&&t>=17.12&&t<19.07)){
   g.save();g.translate(tx-cam,ty-5);g.rotate(-.27);const size=.84*(1-ramp(t,18.58,19.07))*ramp(t,15.92,16.24);g.scale(size,size*.85)
   g.fillStyle='#bc7537';g.beginPath();g.ellipse(0,1,15,8,0,0,tau);g.fill()
   g.fillStyle='#ffe4a6';g.beginPath();g.ellipse(0,-1,14,6.5,0,0,tau);g.fill()
   g.fillStyle='#fff3cf';g.fillRect(-9,-6,17,2);g.restore()
  }
 }
 diner(true);diner(false)
 sprite([836,910,416,262],401-cam,687,170,90)
}
// A shared wrist target in world coordinates passes from father to child.
function handover(t){
 g.save()
 g.drawImage(art.field,0,0,1672,941)
 g.fillStyle='#ffb44127';g.fillRect(0,0,1672,941)
 const give=ramp(t,7.67,9.28),accept=ramp(t,8.48,9.32),release=ramp(t,9.57,10.62)
 const hx=769+110*give+53*release,hy=559-40*give-19*release-13*Math.sin(give*Math.PI)
 function actor(dad){
  const scale=dad?2.04:1.28,dir=dad?1:-1,px=dad?661:1009
  const weight=dad?1-release:accept
  const hip=dad?-100+11*give-6*release:-139+3*Math.sin(t*4)
  const lean=dad?.28+.16*give-.19*release:.04+.08*accept-.15*release
  g.save();g.translate(px,804);g.scale(scale*dir,scale)
  shade(0,0,98,11)
  if(dad){
   for(const [kx,ky,ax] of [[48,-16,-29],[61,-79,56]]){
    segment(kx,ky,ax,-10,l=>part([520,658,180,550],-11,-6,22,l+12))
    part([848,847,353,219],ax-9,-20,33,20)
    segment(0,hip,kx,ky,l=>part([88,668,244,542],-17,-10,36,l+20))
   }
  }else for(const near of [false,true])leg(0,0,near,hip,0,0,0)
  g.translate(0,hip);g.rotate(lean)
  const dx=(hx-px)*dir/scale,dy=(hy-804)/scale-hip
  const tx=dx*Math.cos(lean)+dy*Math.sin(lean),ty=dy*Math.cos(lean)-dx*Math.sin(lean)
  const reachArm=dad?(...args)=>grownArm(grown.father,...args):arm
  reachArm(false,.42,.77,7,dad?[34,5,1]:[tx-2,ty+7,weight])
  if(dad){
   g.save();g.translate(-2,7);trailHead(1,-.37+.09*Math.sin((t-8)*2)+lineAct("father").nod,true);g.restore()
  }else head(-.21+.09*give+.11*release+lineAct('boy').nod,true)
  if(dad)grownShirt(false);else shirt(t)
  reachArm(true,.24,.65,-4,[tx,ty,weight])
  g.restore()
 }
 actor(true);actor(false)
 propeller(hx-11,hy-79,.69)
 glow(364,164,513,'#ffcb685c')
 g.restore()
}
