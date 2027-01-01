// Chapter 1, outbound only. Everyone shares the dirt path.
const previewMarch=new URLSearchParams(location.search).has('march')
const meeting={}
// Offset along the trail, height, baseline, cadence, pack and gait variations.
const walkers=[
 [-518,1.01,771,1.01,.92], [0,1.065,782,1.04,1], [211,1.14,775,.87,1,'basket'],
 [410,.99,767,.98,1.05], [594,1.03,781,1.06,.84], [865,1.10,773,.83,.88,'basket'],
 [1050,1.02,779,1.07,.94],[1288,.98,768,.95,1.04],[1517,1.06,776,1,1]
]
function resetMeeting(){
 Object.assign(meeting,{active:false,distance:0,time:0,waveAt:null,slow:0,look:0,reply:0,auto:previewMarch})
}
function greetingTime(){
 return meeting.waveAt===null?-1:meeting.time-meeting.waveAt
}
function marcherX(){return 2630-meeting.distance}
const startStep=[.32,.313,.82,.45,.65,0,.34,.75,.09]
function encounter(dt){
 const m=meeting
 if(load!==0){m.auto=false;m.look=m.slow=m.reply=0;return}
 if(!m.active&&x+areaOffset()>=995)m.active=true
 if(!m.active)return
 const prior=m.distance
 m.time+=dt
 m.distance+=dt*149
 const gap=marcherX()-(x+areaOffset())
 const noticing=heading===1&&gap<955&&gap>0
 if(m.waveAt===null&&gap<568&&noticing)m.waveAt=m.time
 const t=greetingTime()
 const attention=noticing&&!action&&!hop
 const slowTo=attention?ramp(955-gap,0,390)*(1-ramp(t,1.72,2.65)):0
 m.slow+=(slowTo-m.slow)*(1-Math.exp(-dt*7))
 m.look+=((attention?ramp(955-gap,0,260)*(.59+.41*ramp(620-gap,0,455)):0)-m.look)*(1-Math.exp(-dt*5))
 m.reply=ramp(t,.68,1.13)*(1-ramp(t,1.89,2.43))*clamp(m.look*1.45)
 if(t>2.9)m.auto=false
 // Layer the more distant footsteps below the main character's.
 for(const [i,[offset,size,,cadence]] of walkers.entries()){
  const spacing=size*106*cadence
  const gain=clamp(1-Math.abs(gap+offset)/900)
  const phaseOffset=startStep[i]*2
  if(gain&&Math.floor(prior/spacing+phaseOffset)!==Math.floor(m.distance/spacing+phaseOffset))
   sound(228+size*110,.035*gain,.13)
 }
}
// Bake subtle differences in cloth colour only once, not per joint and frame.
const uniforms=[]
let fabric
function uniform(i){
 if(!uniforms[i]){
  const swatch=uniforms[i]=document.createElement('canvas')
  swatch.width=art.marcher.width;swatch.height=art.marcher.height
  const c=swatch.getContext('2d')
  c.filter=['brightness(.89) hue-rotate(9deg)','none','','saturate(.75) brightness(.92)','hue-rotate(14deg)','','brightness(.95)','saturate(.79) hue-rotate(9deg)','brightness(.87)'][i]
  c.drawImage(art.marcher,0,0)
 }
 return uniforms[i]
}
function marchSprite(sx,sy,w,h,dx,dy,dw,dh){
 g.drawImage(fabric||art.marcher,sx,sy,w,h,dx,dy,dw,dh)
}
function marchingLeg(u,hip,near){
 const swing=clamp((u-.56)/.44)
 const ankleX=212*(.28-u+ease(swing))
 const lift=Math.sin(swing*Math.PI)
 const ankleY=-12-21*lift-6*Math.sin(swing*tau)
 const dy=ankleY-hip,d=Math.hypot(ankleX,dy)
 const h=Math.sqrt(Math.max(0,79*79-d*d/4))
 const kx=ankleX*.5+h*dy/d,ky=hip+dy*.5-h*ankleX/d
 g.save()
 if(!near)g.globalAlpha*=.91
 g.translate(ankleX,ankleY);g.rotate(.4*lift*(1-swing))
 marchSprite(860,939,355,212,-12,-12,44,25)
 g.restore()
 g.save()
 if(!near)g.globalAlpha*=.91
 segment(kx,ky,ankleX,ankleY,l=>marchSprite(510,832,195,390,-19,-11,36,l+15))
 segment(0,hip,kx,ky,l=>marchSprite(99,829,218,406,-23,-15,45,l+27))
 g.restore()
}
function marchingArm(near,swing,wave,t,grip=0){
 g.save()
 g.translate(near?-5:8,-86)
 g.rotate(-mix(mix(swing*.51-.26,-.18+.045*swing,grip),1.53,wave))
 marchSprite(130,434,182,372,-14,-15,29,72)
 g.translate(-1,50)
 g.rotate(-mix(mix(.52+.18*swing,2.59-.045*swing,grip),1.42+.38*Math.sin(t*8.6),wave))
 if(wave<.32) marchSprite(553,436,143,379,-10,-5,23,65)
 else{
  marchSprite(553,436,143,222,-10,-5,23,41)
  g.translate(0,34);g.rotate(Math.PI+.14*Math.sin(t*10))
  marchSprite(950,456,192,310,-10,-28,21,33)
 }
 g.restore()
}
// Crop, neck pivot and painted width. The mouth and chin stay free of the collar.
const faces=[
 [18,10,393,380,165,331,77],[470,12,320,384,105,331,59],
 [849,4,394,392,155,344,78],[34,408,366,382,135,333,68],
 [420,411,411,384,162,328,78],[847,407,397,388,160,341,76]
]
const sacks=[[74,810,240,437],[451,804,279,445],[897,799,252,453]]
// head, sack, build, torso length, forward lean, arm swing, hand on webbing
const gait=[
 [0,0,.96,1,.24,.74,1],[-1,1,1,1,.155,1,0],null,
 [2,2,.91,1.03,.265,.79,0],[3,0,1.12,.96,.185,1.05,0],null,
 [1,1,.93,1.04,.185,.93,0],[4,0,.96,.99,.29,.67,1],[5,2,1.05,.97,.225,.82,0]
]
function trailHead(face,angle,speaking=false,role='father'){
 g.save();g.translate(4,-100);g.rotate(angle);fitPortrait(role)
 if(face===-1)marchSprite(54,32,340,364,-32,-62,68,72)
 else{
  const [x,y,w,h,nx,ny,width]=faces[face],scale=width/w
  g.drawImage(art.trail,x,y,w,h,-nx*scale,-ny*scale,width,h*scale)
  if(speaking)faceDetail("father",26,-28,31,-14)
 }
 g.restore()
}
function rucksack(kind,size,beat,lean){
 // The upper fastening is locked to the shoulder. The bottom lags the stride.
 const sway=.026*Math.sin(beat-.68)+.017*Math.sin(2*beat-.98)
 const length=91*size+1.45*Math.sin(beat*2-1.18)
 const width=[47,52,46][kind]*size
 g.save();g.translate(-18,-94)
 g.rotate(-lean*.19+sway)
 g.drawImage(art.trail,...sacks[kind],-width+5,-7,width,length)
 g.restore()
}
function harness(){
 g.save()
 g.lineCap='round'
 for(const [color,width] of [['#362814',7],['#756337',4.6],['#af9156',1.2]]){
  g.strokeStyle=color;g.lineWidth=width
  g.beginPath();g.moveTo(-31,-87);g.bezierCurveTo(-12,-115,17,-100,13,-69)
  g.quadraticCurveTo(12,-53,1,-43);g.stroke()
 }
 g.restore()
}
function marcher(i,body,t){
 const [offset,size,y,cadence,packSize]=body
 const world=marcherX()+offset
 const screen=world-(cam+areaOffset())
 if(screen< -120||screen>1792||world< -120)return
 const phase=(meeting.distance/(size*212*cadence)+startStep[i])%1
 const beat=phase*tau
 const wave=i===1?ramp(t,0,.46)*(1-ramp(t,1.42,1.94)):0

 const hip=-165+4.3*Math.cos(2*beat-.48)
 g.save()
 g.globalAlpha=1
 g.translate(screen,y)
 g.scale(-size,size)
 shade(-12,1,105,11)
 // Ground contact produces a short puff which stays behind as the foot rolls.
 const age=phase*2%1
 g.save();g.globalAlpha=.31*Math.sin(Math.PI*age)*(1-age)
 g.translate(39-age*125,-4-21*age);g.scale(1,.44)
 glow(0,0,27+age*29,'#ffd78a');g.restore()
 if(body[5]){
  porter(phase,beat,cadence,packSize)
  g.restore();return
 }
 fabric=uniform(i)
 g.save();g.scale(cadence,1)
 marchingLeg((phase+.5)%1,hip,false)
 marchingLeg(phase,hip,true)
 g.restore()
 const [face,bag,build,height,pitch,drive,grip]=gait[i]
 const time=meeting.time
 const lookAhead=ramp(Math.sin(time*(.94+i*.045)+i*3.17),.38,.98)
 const greet=i===1?ramp(t,0,.43)*(1-ramp(t,1.84,2.52)):0
 const dip=greet*.092*Math.sin(Math.PI*ramp(t,.48,1.32))
 const lean=pitch+.027*Math.sin(beat-.65)+.014*Math.cos(beat*2-.28)-.04*greet
 g.translate(0,hip);g.rotate(lean)
 g.scale(build,height)
 const swing=-Math.cos(beat+.29)*drive
 marchingArm(false,-swing,0,t)
 rucksack(bag,packSize,beat,lean)
 marchSprite(498,4,249,414,-31,-114,65,128)
 // Stabilise the gaze against shoulder motion, with a delayed nod at footfall.
 const gaze=face===-1?.262+.095*greet:.086+.033*Math.cos(i)-.155*lookAhead
 const bob=.032*Math.sin(beat*2-1.36)+.028*Math.cos(beat+.43)+.035*Math.sin(time*2.2+i)
 trailHead(face,gaze+dip+bob-lean*.76,false,face===-1?'helmet':'soldier')
 harness()
 marchingArm(true,swing,wave,t,grip)
 fabric=null
 g.restore()
}
let clearing
function forestRoad(camera){
 if(!clearing){
  clearing=document.createElement('canvas')
  clearing.width=1672;clearing.height=941
  const ctx=clearing.getContext('2d')
  // One continuous verge down to the road. Keep the foreground plants intact.
  ctx.drawImage(art.valley,0,0,1672,650,0,0,1672,708)
  ctx.drawImage(art.valley,0,747,1672,88,0,708,1672,127)
  ctx.drawImage(art.valley,0,835,1672,106,0,835,1672,106)
  const blend=ctx.createLinearGradient(0,0,304,0)
  blend.addColorStop(0,'transparent');blend.addColorStop(1,'black')
  ctx.globalCompositeOperation='destination-in'
  ctx.fillStyle=blend;ctx.fillRect(0,0,1672,941)
 }
 g.drawImage(clearing,1120-camera,0,2224,941)
 if(camera+1672>1120)valleyWeather(clock,camera,false)
}
function column(){
 if(!meeting.active||load!==0)return
 const t=greetingTime()
 for(const i of [3,7,0,5,2,8,6,4,1])marcher(i,walkers[i],t)
}

// The basket rides with the shoulders. The planted foot travels at road speed.
function porter(phase,beat,cadence,pack,river=false){
 const pose=grownGait(grown.woman,phase,212*cadence,river)
 grownLegs(grown.woman,pose)
 g.translate(0,pose.hip)
 const sway=4*Math.sin(beat)+2*breeze(clock,x)
 const knee=43+10*Math.abs(Math.cos(beat))
 const cloth=pack<1?'#3c2730':'#262532'
 for(const [dy,color] of [[0,cloth],[-6,'#bb582e'],[-9,cloth],[-14,'#9c492b'],[-16,cloth]]){
  polygon(color,-23,-10,20,-8,knee,49+dy,knee-4+sway,67+dy,sway,71+dy,-43+sway,65+dy)
 }
 g.rotate(.20+.025*Math.sin(beat))
 grownArm(grown.woman,false,(river?.18:.4)*Math.cos(beat)-.23,.48,6,null)
 g.save();g.translate(-49,-64+2*Math.sin(beat*2-.8));g.scale(1.23*pack,1.28*pack)
 basket(0,0,-.11,pack===1?1:0,1);g.restore()
 g.drawImage(art.harvest,735,52,356,573,-32,-90,64,103)
 wovenBelt(.7*Math.sin(beat))
 g.save();g.translate(0,-81);g.rotate(-.14+.055*Math.sin(beat-.4))
 motherPortrait()
 g.restore()
 g.beginPath();g.moveTo(-46,-76);g.quadraticCurveTo(23,-111,17,-48);g.lineTo(-34,-23)
 g.strokeStyle='#6b3620';g.lineWidth=7;g.stroke()
 g.strokeStyle='#e9ac60';g.lineWidth=3;g.stroke()
 grownArm(grown.woman,true,-.22-.39*Math.cos(beat),.43,-5,pack===1?[21,-52,1]:river?[48,-39,.68]:null)
}
