// Scale the complete portrait, including hats and expressions, at the neck.
const portraitScale={soldier:.84,helmet:.82,father:.87,elder:.85,granny:.86,woman:.89}
function fitPortrait(role,x=0,y=0){
 const s=portraitScale[role]
 g.translate(x,y);g.scale(s,s);g.translate(-x,-y)
}
function motherPortrait(talk=false){
 g.save();fitPortrait('woman',0,-2)
 g.drawImage(art.harvest,90,92,438,455,-34,-52,67,67)
 if(talk)faceDetail('mother',22,-24,23,-11)
 g.restore()
}
// Local lengths in design units. Strides cover two footfalls.
const grown={
 father:{thigh:80,shin:76,upper:49,lower:52,shoulder:88,width:1.18,ford:152,stance:.65,lift:40},
 elder:{thigh:74,shin:71,upper:46,lower:49,shoulder:81,width:1.02,ford:108,stance:.71,lift:29},
 woman:{thigh:71,shin:69,upper:43,lower:46,shoulder:73,width:1,ford:136,stance:.66,lift:36}
}
// Intersect two circles in the bending plane. Knees point forward, elbows back.
function joint2D(x,y,tx,ty,a,b,side){
 const dx=tx-x,dy=ty-y,r=Math.max(.001,Math.hypot(dx,dy))
 const d=Math.max(Math.abs(a-b)+.01,Math.min(r,a+b-.01))
 const along=(a*a-b*b+d*d)/(2*d),off=side*Math.sqrt(Math.max(0,a*a-along*along))
 return [x+(along*dx+off*dy)/r,y+(along*dy-off*dx)/r,x+d*dx/r,y+d*dy/r]
}
function grownStep(rig,p,stride,water,amount,near){
 const u=(p+(near?0:.5))%1,stance=water?rig.stance:.59
 const swing=clamp((u-stance)/(1-stance)),lift=Math.sin(Math.PI*swing)**2
 const toe=(water?.23:.51)*lift*(1-swing)*2
 // Subtract the precise travelled distance throughout stance.
 const x=mix(near?-13:13,stride*(stance*.5-u+ease(swing)),amount)
 return {x,y:-10-amount*((water?rig.lift:24)*lift+18*Math.sin(toe)),toe:toe*amount}
}
function grownGait(rig,p,stride,water,amount=1){
 const feet=[false,true].map(n=>grownStep(rig,p,stride,water,amount,n))
 const old=rig===grown.elder,L=rig.thigh+rig.shin
 const drop=water?(old?11:8):3
 let hip=-L-9+drop+(old?2.2:3.2)*amount*Math.cos(2*tau*p-.68)
 // Lower the pelvis when the trailing ankle would exceed leg reach.
 for(const f of feet)hip=Math.max(hip,f.y-Math.sqrt(Math.max(1,(L-1)**2-f.x*f.x)))
 return {hip,feet}
}
function grownLegs(rig,pose){
 const old=rig===grown.elder,w=rig.width
 pose.feet.forEach((f,i)=>{
  const [kx,ky,ax,ay]=joint2D(0,pose.hip,f.x,f.y,rig.thigh,rig.shin,1)
  g.save()
  if(!i)g.filter='brightness(72%)'
  g.save();g.translate(ax,ay);g.rotate(f.toe)
  part([848,847,353,219],-10,-11,37,22);g.restore()
  segment(kx,ky,ax,ay,l=>part(old?[88,687,244,395]:[520,658,180,550],old?-15:-12*w,-10,old?30:23*w,l+14))
  if(old){
   g.fillStyle='#372f2c';g.beginPath();g.arc(kx,ky,15,0,tau);g.fill()
  }
  segment(0,pose.hip,kx,ky,l=>part(old?[88,687,244,395]:[88,668,244,542],-19*w,-13,38*w,l+26))
  g.restore()
 })
}
function grownArm(rig,near,angle,flex,sx,target,pose=null){
 const sy=-rig.shoulder
 const ex=sx+rig.upper*Math.sin(angle),ey=sy+rig.upper*Math.cos(angle)
 let tx=ex+rig.lower*Math.sin(angle+flex),ty=ey+rig.lower*Math.cos(angle+flex)
 if(target){
  tx=mix(tx,target[0],target[2]);ty=mix(ty,target[1],target[2])
 }
 // In a piggyback hold the forearm points across the back, into the picture.
 const span=pose?.kind==='support'?rig.lower*.58:rig.lower
 const [kx,ky,hx,hy]=joint2D(sx,sy,tx,ty,rig.upper,span,-1)
 g.save()
 if(!near)g.filter='brightness(72%)'
 paintedArm(rig,sx,sy,kx,ky,hx,hy,pose)
 g.restore()
 return [hx,hy]
}

// Slow the pelvis during weight transfer. Both the pose and world position
// use the same distance, so the planted foot remains stationary.
function fordProgress(distance,stride,rig){
 const phase=distance/stride
 const hesitation=rig===grown.elder?.22:rig===grown.father?.14:.1
 return distance-stride*hesitation*Math.sin(2*tau*phase)/(2*tau)
}
