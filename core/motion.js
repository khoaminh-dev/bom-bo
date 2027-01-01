const tau=2*Math.PI, clamp=v=>Math.min(1,Math.max(0,v))
const ease=v=>v*v*(3-2*v)
function polygon(color,...points){
 g.fillStyle=color;g.beginPath()
 for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1])
 g.closePath();g.fill()
}
const mix=(a,b,t)=>a+(b-a)*t
const strideLength=325,takeoff=.255,touchdown=.745
function arc(t){return 4*clamp(t)*(1-clamp(t))}
function skipHeight(p){
 return 25*arc((p-takeoff)/(touchdown-takeoff))+5*arc((p-.875)/.125)
}
// One step per half-cycle. Each supporting foot plants twice before the transfer.
function skipFoot(u){
 const p=u*2
 if(p<1){
  const flight=clamp((p-takeoff)/(touchdown-takeoff))
  const toe=.18*(1-ease(clamp(p/.11)))+.42*ease(clamp((p-.14)/.15))
           -.39*ease(clamp((p-.6)/.19))+.48*ease(clamp((p-.8)/.2))
  return [42-strideLength/2*p+73*ease(flight),5*arc(flight)+12*ease(clamp((p-.875)/.125)),toe]
 }
 const s=p-1
 return [-47.5+97.5*ease(clamp(s/.79))-8*ease(clamp((s-.76)/.24)),
         12*(1-ease(s))+30*Math.sin(Math.PI*s)**1.4,
         .51+.16*Math.sin(Math.PI*s)-.33*ease(s)]
}
// Stance occupies 33% of a full stride. Both feet leave the ground in between.
function runHeight(p){return 14*arc((p*2%1-.66)/.34)}
function leg(phase,amount,near,hip,skip,air,run,flight=.5,brace=0,trousers=false){
 const reach=ramp(flight,.48,.95)
 const u=(phase+(near?0:.5))%1,swing=clamp((u-.54)/.46)
 const lift=Math.sin(Math.PI*swing)
 const [sx,sy,st]=skipFoot(u)
 const stepX=mix(near?-12:12,190*(.27-u+ease(swing)),amount)
 const transit=clamp((u-.33)/.67)
 const swingAngle=.68*Math.sin(transit*Math.PI)+.3*ramp(u,.22,.33)*(1-ramp(u,.33,.61))
 const angle=mix(mix(mix(amount*.55*lift*(1-swing),st,skip),swingAngle,run),near?.31-.39*reach:.77-.45*reach,air)
 const strideX=mix(mix(mix(stepX,sx,skip),52.8-320*u+320*ease(transit),run),near?28+3*reach:-35+6*reach,air) + (skip+run)*(23*(1-Math.cos(angle))+9*Math.sin(angle))
 const ax=mix(strideX,near?25:-21,brace)
 const sole=9*Math.cos(angle)+23*Math.sin(angle)
 const ay=-sole-mix(mix(mix(amount*(19*lift+6*Math.sin(tau*swing)),sy,skip),47*Math.sin(Math.PI*transit)+12*Math.sin(tau*transit),run),near?32-30*reach:20-8*reach,air)+(near?0:brace*6)

 const dx=ax,dy=ay-hip
 const d=Math.hypot(dx,dy),h=Math.sqrt(Math.max(0,66**2-d*d/4))
 const kx=dx/2+h*dy/d,ky=hip+dy/2-h*dx/d
 g.save()
 if(!near)g.filter='brightness(74%)'
 g.save();g.translate(ax,ay);g.rotate(angle)
 part([848,847,353,219],-9,-10,33,20)
 g.restore()
 if(trousers){
  segment(kx,ky,ax,ay,l=>{
   part([88,668,244,542],-15,-12,30,l+10)
   polygon('#413735',-15,-7,14,-7,13,12,-14,10)
  })
 }else segment(kx,ky,ax,ay,l=>part([520,658,180,550],-12,-8,22,l+10))
 segment(0,hip,kx,ky,m=>part([88,668,244,542],-18,-11,36,m+22))
 if(trousers){
  g.fillStyle='#352f2c';g.beginPath();g.arc(kx,ky,15,0,tau);g.fill()
  g.strokeStyle='#584937';g.lineWidth=2;g.beginPath();g.arc(kx,ky,12,-1,.8);g.stroke()
 }
 g.restore()
}
// Local spring offsets, in pixels. Each channel has independent inertia.
const springs={bag:[0,0],hair:[0,0],cloth:[0,0]}
function resetRig(){for(const pair of Object.values(springs))pair.fill(0)}
function rigTick(dt){
 const beat=phase*tau*2
 const drive=clamp(Math.abs(v)/210)
 const gust=scene==='home'?0:wind(clock,x)
 const impulse=drive*(2+skip*5)*Math.sin(beat-.9)-vy*.018-landing*9
 function follow(pair,target,freq){
  for(let left=dt;left>0;left-=1/120){
   const h=Math.min(left,1/120)
   pair[1]+=h*(freq*freq*(target-pair[0])-1.24*freq*pair[1])
   pair[0]+=h*pair[1]
  }
 }
 follow(springs.bag,impulse/(1+Math.max(load,0)*.35),17)
 follow(springs.hair,impulse*.67+gust+Math.sin(5*clock)*.45,28)
 follow(springs.cloth,impulse*.45+drive*10+gust*2,14)
}
// Source rectangles exclude adjoining pieces of the painted atlas.
// Anchors are pixel coordinates relative to the shoulder, elbow and ankle.
function part(rect,x,y,w,h){
 g.drawImage(art.parts,...rect,x,y,w,h)
}
function segment(x,y,endX,endY,draw){
 g.save();g.translate(x,y);g.rotate(-Math.atan2(endX-x,endY-y))
 draw(Math.hypot(endX-x,endY-y));g.restore()
}
function arm(near,angle,flex,shoulder,target,waving=false,anchor=null){
 // Solve the elbow between the shoulder and the palm, blending in at contact.
 const sy=-72
 if(target){
  const [tx,ty,weight]=target
  const dx=tx-shoulder,dy=ty-sy
  const dist=Math.max(4,Math.min(86,Math.hypot(dx,dy)))
  const elbow=Math.acos((dist*dist-42**2-44**2)/(2*42*44))
  let aim=Math.atan2(dx,dy)-Math.atan2(44*Math.sin(elbow),42+44*Math.cos(elbow))
  if(aim < -Math.PI)aim+=tau;angle=mix(angle,aim,weight)
  flex=mix(flex,elbow,weight)
 }
 g.save()
 if(!near)g.filter='brightness(73%)'
 g.translate(shoulder,sy);g.rotate(-angle)
 part([104,72,205,487],-12,-12.6,24,61)
 g.translate(0,42);g.rotate(-flex)
 if(anchor)anchor.wrist=g.getTransform().transformPoint({x:0,y:36})
 if(waving&&target?.[2]>.45){
  part([541,40,158,389],-7.5,-5.5,15.8,40)
  g.translate(0,32);g.rotate(Math.PI+.17*Math.sin(9*greetingTime()))
  marchSprite(950,456,192,310,-7,-19,14,23)
 }else part([541,40,158,548],-7.5,-5.5,15.8,56.2)
 g.restore()
}
function head(tilt,face=false){
 // Only the side profile. The world transform already mirrors the entire boy.
 g.save();g.translate(3,-82);g.rotate(tilt);g.scale(.103,.103)
 g.drawImage(art.heads,52,125,592,529,-296,-470,592,529)
 if(face&&typeof faceDetail!=="undefined")faceDetail("boy",211,-216,222,-116,10)
 g.translate(81,-465);g.rotate(-.034*springs.hair[0])
 g.drawImage(art.heads,266,0,270,137,-163,-130,270,137)
 g.restore()
}
function bundle(x,y,angle,size=1){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(size,size)
 g.drawImage(art.props,790,0,746,500,-18,-45,96,64)
 g.restore()
}
// Coordinates measured on the woven body, excluding the two loose handles.
function onPack(pack,u,v){
 const c=Math.cos(pack.angle),s=Math.sin(pack.angle)
 return [pack.x+c*u-s*v,pack.y+s*u+c*v]
}
function fittedPack(load,twist){
 // Pivot at the upper lashing against the back. Limit motion to a small
 // rotation and strap stretch instead of translating the whole load.
 const weight=Math.max(load,0)
 const lag=Math.tanh(springs.bag[0]/6)/(1+.45*weight)
 const angle=-.12+lag*.047+twist*.012
 const anchor=onPack({x:0,y:0,angle},25,-10)
 return {x:-15-anchor[0],y:-63+weight*1.3+lag*1.3-anchor[1],angle}
}
function basket(x,y,tilt,load,worn=0){
 g.save();g.translate(x,y);g.rotate(tilt)
 if(load>0){
  g.fillStyle='#d39435';g.beginPath();g.ellipse(0,-19,26,load===2?8:5,0,0,tau);g.fill()
  for(let i=0;i<32;i++){g.fillStyle=i%2?'#ffd778':'#f6b33e';g.fillRect(seed(i)*42-21,-23+seed(i+33)*6,3,2)}
 }
 if(worn>0){
  if(worn<1){
   g.save();g.globalAlpha=1-worn
   g.drawImage(art.props,110,0,530,510,-38,-26,78,83)
   g.restore()
  }
  // Hide the slack loops printed on the ground sprite once the strap is in use.
  g.beginPath();g.moveTo(-32,-26);g.lineTo(32,-26);g.lineTo(30,-13)
  g.lineTo(27,-11);g.lineTo(15,43);g.lineTo(18,57)
  g.lineTo(-16,57);g.lineTo(-15,45);g.lineTo(-26,-10)
  g.lineTo(-30,-13);g.closePath();g.clip()
 }
 g.drawImage(art.props,110,0,530,510,-38,-26,78,83)
 g.restore()
}
function shirt(t){
 const flap=springs.cloth[0]
 g.save();g.translate(0,-88);g.rotate(.004*flap)
 part([892,51,295,540],-28,-1,54,96)
 g.restore()
 g.save();g.translate(13,-3);g.rotate(flap*.069+.06*Math.sin(t*4))
 g.fillStyle='#ac4022'
 g.beginPath();g.moveTo(-6,0);g.quadraticCurveTo(-2,14,-9,31)
 g.lineTo(0,32);g.lineTo(2,21);g.lineTo(8,26);g.quadraticCurveTo(4,10,6,0);g.fill()
 g.fillStyle='#e16d3e';g.fillRect(-3,2,2,20);g.restore()
}
function strap(pack,grip,weight){
 if(weight<=0)return
 const [ax,ay]=onPack(pack,19,-12)
 const [bx,by]=onPack(pack,12,43)
 const [gx,gy]=grip
 g.save();g.globalAlpha=clamp(weight*3);g.lineCap='round'
 for(const [color,width] of [['#472719',5],['#bc7540',3.6],['#edb971',1.3]]){
  g.strokeStyle=color;g.lineWidth=width;g.beginPath()
  g.moveTo(ax,ay)
  g.bezierCurveTo(mix(ax+10,-12,weight),mix(ay-6,-94,weight),
    mix(gx,-1,weight),mix(gy-8,-89,weight),gx,gy)
  g.quadraticCurveTo(gx+3,gy+17,bx,by);g.stroke()
 }
 g.restore()
}
const ramp=(p,a,b)=>ease(clamp((p-a)/(b-a)))
function hero(phase,a,clock,load,skip,bend,air,landing,task=null,run=0,gesture=null,prep=0,flight=0,brace=0){
 const beat=phase*tau,p=phase*2%1
 const dip=4.2*Math.sin(Math.PI*clamp(p/takeoff))+3.2*Math.sin(Math.PI*clamp((p-touchdown)/.145))
 const wear=!!task
 const time=task?.progress||0
 const q=task?.id==='store'||task?.id==='drop'?1-time:time
 const lift=ramp(q,.38,.82)
 if(wear)bend=ramp(q,0,.32)*(1-lift)
 const hip=(gesture?.shift||0)-140+mix(mix(a*(8+4*Math.cos(2*beat-.65)),1.5+dip,skip),8+13*arc(p/.66),run)+bend*61+landing*20+prep*12
 leg(phase,a,false,hip,skip,air,run,flight,brace);leg(phase,a,true,hip,skip,air,run,flight,brace)
 const counter=mix(mix(-Math.cos(beat+.42),-Math.cos(beat+.19),skip),-Math.cos(beat+.58),run)
 const twist=counter*a*(load===2?.25:1)
 const lean=(gesture?.lean||0)+.15*run+.034*a-.072*skip+Math.max(0,load)*.058*(wear?lift:1)+bend*.34+air*.015+landing*.13+prep*.095+.021*twist
 const base=hip+Math.sin(clock*2.7)*(1-a)*1.1
 // Inverse torso transform keeps the grasped object fixed to the floor during the squat.
 function local(x,y){
  return [x*Math.cos(lean)+(y-base)*Math.sin(lean),(y-base)*Math.cos(lean)-x*Math.sin(lean)]
 }
 const exchange=gesture?.exchange
 const fit=fittedPack(load,twist)
 const grounded=local(-55,-56)
 const attach=wear?lift:1
 const pack={x:mix(grounded[0],fit.x,attach),y:mix(grounded[1],fit.y,attach),
             angle:mix(-lean,fit.angle,attach)}
 const held=wear?ramp(q,.27,.69):1
 const handle=onPack(pack,32,-7)
 const grip=[mix(handle[0],14,held),mix(handle[1],-53,held)]
 const gripWeight=wear?ramp(q,.01,.28)*(1-ramp(q,.82,1)):0
 g.save();g.translate(0,base);g.rotate(lean)
 if(typeof tale!=="undefined"&&tale.mode==="plane")contacts.boy=g.getTransform()
 const breathe=Math.sin(clock*2.8)*.035
 function swing(near){
  const side=near?1:-1,drive=twist*side
  let angle=drive*(.46+skip*.22+run*.48)-.13-a*.15-run*.25+breathe+air*(near?1.25-.55*flight:-.76)+skip*.11-prep*.54+landing*.38+brace*(near?.32:-.28)
  let flex=.76*run+.23+a*.29-skip*.10+drive*.19+.13*a*Math.sin(beat-.9)*side
  let aim=null
  if(load===2)aim=[...grip,wear?ramp(q,.01,.28):1]
  else if(wear)aim=[...grip,gripWeight]
  if(!near&&gesture?.other&&!task)aim=gesture.other
  if(near&&gesture&&!task){
   if(gesture.hand)aim=gesture.hand
   else if(!aim||gesture.kind==='sun')aim=gestureArm(gesture,clock)
  }
  if(exchange){
   const [hx,hy]=local((giftSpot-exchange.handX)/1.39,(exchange.handY-740)/1.39)
   aim=[hx+(near?0:7),hy+(near?0:9),exchange.take*(near?1:1-ramp(tale.age,6.38,7.08))]
  }
  arm(near,angle,flex,-6+side+drive*2,aim,near&&gesture?.kind==="march",near&&typeof tale!=="undefined"&&tale.mode==="plane"?contacts:null)
 }
 swing(false)
 if(load>=0||wear)basket(pack.x,pack.y,pack.angle,load,ramp(held,0,.48))
 const gaze=gesture&&!task?gesture.strength*({sun:-.18,wave:-.13,look:-.21,butterfly:.18}[gesture.kind]||0):0
 head(gesture?.angle!=null?gesture.angle-lean:gaze-(gesture?.look||0)*.23-lean*.63+.018*Math.sin(beat*2)*a+.009*Math.sin(clock*1.8)+.21*bend-.055*skip+.04*landing,!!gesture?.dialogue)
 shirt(clock)
 if(exchange&&exchange.wear>0)strap(fit,[14,-53],exchange.wear)
 if(load>=0||wear)strap(pack,grip,held)
 if(gesture?.smallBasket){
  const pour=gesture.pour||0
  g.save();g.translate(28+15*pour,-3-21*pour);g.rotate(1.16*pour)
  thread('#b47438',3,-22,-8,-8,-19,15,-5)
  g.scale(.51,.51);basket(0,0,0,0,1)
  if(tale.farm.done.some(Boolean)&&!(tale.mode==='plane'&&tale.age>25.7))thread('#ffcd66',8,-29,-39,0,-50,27,-39)
  g.restore()
 }
 swing(true)
 g.restore()
}

function shade(x,y,w,h){
 g.save();g.translate(x,y);g.scale(w,h)
 const grad=g.createRadialGradient(0,0,0,0,0,1)
 grad.addColorStop(0,'#34120ddb');grad.addColorStop(1,'#43191000')
 g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore()
}







