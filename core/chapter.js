'use strict'
const canvas=document.querySelector('#world'),g=canvas.getContext('2d'),art={},inputs=new Set()
const api=new EventTarget()
window.BomBo=api
let status='loading',scene,x,heading,clock,cam,v,load,phase,skip,action,fade,notice,until,hop,vy,muted=false,previous='',last=0
const guitar=new Audio('core/ensemble.wav')
guitar.loop=true
guitar.volume=.20
let music=true,unlocked=false,playingMusic=false
function syncGuitar(){
 const on=!['dream','start'].includes(tale.mode)&&music&&unlocked&&!muted&&status==='playing'
 if(on===playingMusic)return
 playingMusic=on
 if(on)guitar.play().catch(()=>{playingMusic=false;unlocked=false})
 else guitar.pause()
}
function toggleGuitar(){
 music=!music;unlocked=true;publish()
}
function enableSound(){
 unlocked=true
 if(!muted&&status==='playing')audioOn()
 syncGuitar()
}
addEventListener('pointerdown',enableSound)
addEventListener('keydown',e=>{if(!e.repeat&&e.code!=='KeyM')enableSound()})
let run=0
let jumpUntil=-1,landing=0,windup=0,launchSpeed=0
function clear(){inputs.clear();jumpUntil=-1;windup=0}
function agile(){return load<2||tale.stored}
function takeOff(dt){
 if(action||!agile()||hop>0||vy>0||landing>.6)return
 if(!windup&&clock>jumpUntil)return
 windup+=dt
 if(windup<.095)return
 windup=0
 jumpUntil=-1
 vy=launchSpeed=load===1?420:510
 landing=0
 sound(570,.06,.14)
}
function reset(){
 newGround();resetRig();clearReflex();run=0;clear();landing=0;scene='home';x=300;heading=1;clock=cam=v=phase=skip=hop=vy=0;load=-1
 action=null;fade=1;notice='';until=0;resetMeeting();resetTale();guitar.currentTime=0
 if(previewMarch){load=0;enter('grove',970,1);cam=289}
}
function tell(text){notice=text;until=clock+3.4}
// Local coordinates for interactions, a single continuous axis for the camera.
const door=1398,fieldStart=3080
reset()
function areaOffset(place=scene){return place==='home'?-door:place==='wide'?fieldStart:0}
function trailScale(u){return 1.39-.39*ramp(u,-265,360)}
function trailFloor(u){return 740+55*ramp(u,-82,282)}
function followTrail(dt){
 const prev=scene,u=x+areaOffset()
 const next=u<0?'home':u<fieldStart?'grove':'wide'
 if(prev!==next){
  const shift=areaOffset(prev)-areaOffset(next)
  scene=next;x+=shift;cam+=shift
  for(const p of dust)p.x+=shift
 
 }
 const ahead=(talking()?0:heading)*(!agile()?82:128)+meeting.look*135
 const goal=Math.min(fieldStart,Math.max(-door,u-836+ahead))
 cam+=(goal-areaOffset()-cam)*(1-Math.exp(-dt*4.8))
}
function objective(){
 if(tale.called)return ['call',-areaOffset(),'Theo mẹ ra cửa']
 if(tale.stored)return ['meal',538-door-areaOffset(),'Ngồi ăn cùng nhà']
 if(nearBaby())return ['baby',180,'Trêu em']
 if(load<0)return ['basket',giftSpot,'Nhận gùi từ ông']
 if(load===2)return ['store',760-door-areaOffset(),scene==='home'?'Đặt gùi cạnh bếp':'Mang lúa về nhà']
 return fieldGoal()
}
function snapshot(){
 const [id,to,label]=objective(),near=id!=='call'&&id!=='arrival'&&Math.abs(to-x)<(id==='clap'?355:138)
 return {...storyState(),status,scene,load,muted,music,task:id,label,near,direction:Math.sign(to-x),
  farm:tale.farm.stage,harvested:tale.farm.done.join(''),message:clock<until?notice:'',busy:!!action||talking()||tale.mode==='start',canRun:agile(),canSkip:agile(),canJump:agile(),airborne:hop>0}
}
function publish(force=false){
 const state=snapshot(),key=JSON.stringify(state)
 if(force||key!==previous){previous=key;api.dispatchEvent(new CustomEvent('state',{detail:state}))}
 syncGuitar();
 if(master){const level=muted||status!=='playing'?0:1;if(master.gain.value!==level)master.gain.value=level}
}
function enter(place,pos,dir){
 resetRig();clearReflex();run=0;dust=[];scene=place;x=pos;heading=dir;cam=place==='grove'&&dir<0?1672:0
 windup=v=hop=vy=skip=phase=landing=0;fade=1
}
function finish(id){
 switch(id){
 case 'rock':cue('tease');break
 case 'approach':cue('gift');break
 case 'basket':load=0;tell('Ra nương giúp mẹ · Giữ C khi đi để bước chân sáo');break
 case 'store':tale.stored=true;cue('memory');break
 }
}
function interact(){
 if(status!=='playing'||hop>0||vy>0||action)return
 const [id,to]=objective()
 if(!snapshot().near)return
 if(id==='baby'){
  if(x<237){action={id:'rock',start:clock,pick:false,from:x,stop:264,approach:(264-x)/235,duration:.04};return}
  cue('tease');return
 }
 if(id==='meal'){heading=1;cue('supper');return}
 if(id==='basket'&&!tale.gift){
  if(x!==giftSpot){action={id:'approach',start:clock,pick:false,from:x,stop:giftSpot,approach:Math.abs(giftSpot-x)/272,duration:.05};return}
  cue('gift');return
 }
 if(id!=='store'&&id!=='basket'){fieldUse(id,to);return}
 const pick=true,facing=id==='basket'?-1:1
 const stop=to+facing*55*1.39
 const approach=Math.abs(stop-x)/292
 action={id,start:clock,pick,from:x,stop,approach,facing,progress:0,duration:pick?1.58:.58}
 windup=run=v=skip=landing=0
}
function input(name,down=true){
 if(!down){inputs.delete(name);return}
 meeting.auto=false
 if(status!=='playing')return
 unlocked=true
 if(!muted&&window.AudioContext&&(!audio||audio.state==='suspended'))audioOn()
 if(name==='use'){inputs.add('use');if(!storyUse())interact()}
 else if(tale.mode==='start')return
 else if(talking()&&name==='jump')return
 else if(name==='jump'){
  if(!agile()){tell('Gùi đầy rồi, đi chậm thôi.');return}
  jumpUntil=clock+.16

 }
 else inputs.add(name)
}
function pause(){
 if(status==='playing'){status='paused';clear();publish()}
}
Object.assign(api,{snapshot,input,pause,toggleGuitar,
 start(){if(status!=='ready'&&status!=='complete')return;reset();status='playing';publish()},
 resume(){if(status==='paused'){status='playing';publish()}},
 restart(){if(['loading','error'].includes(status))return;reset();status='playing';publish()},
 mute(on){muted=!!on;publish()}
})
const binding={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',KeyE:'use',ShiftLeft:'run',ShiftRight:'run',KeyC:'skip',Space:'jump',ArrowUp:'jump',KeyW:'jump'}
addEventListener('keydown',e=>{
 if(e.target.closest?.('input,textarea,[contenteditable]'))return
 if(e.code==='KeyM'&&!e.repeat){toggleGuitar();return}
 if(status==='complete'&&e.code==='KeyE'&&!e.repeat){api.restart();return}
 if(previewMarch&&e.code==='KeyR'&&!e.repeat){api.restart();return}
 const k=binding[e.code]
 if(!k||status!=='playing')return
 e.preventDefault();if(!e.repeat)input(k)
})
addEventListener('keyup',e=>input(binding[e.code],false))
addEventListener('blur',clear)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
function update(dt){
 clock+=dt;fade=Math.max(0,fade-dt*1.9)
 if(storyTick(dt))return
 if(action){
  followTrail(dt)
  const elapsed=clock-action.start
  if(elapsed<action.approach){
   const old=x
   x=mix(action.from,action.stop,ease(elapsed/action.approach))
   v=(x-old)/Math.max(dt,.001);heading=Math.sign(action.stop-action.from)
   phase=(phase+Math.abs(x-old)/(scene==='home'?264:190))%1
   return
  }
  v=0;x=action.stop
  if(action.pick||action.field)heading=action.facing
  const progress=clamp((elapsed-action.approach)/action.duration)
  if(action.pick&&action.progress<.32&&progress>=.32)sound(2100,.07,.42)
  action.progress=progress
  if(progress>=1){if(action.field)fieldFinish(action);else{finish(action.id);action=null}}
  return
 }
 encounter(dt)
 const axis=meeting.auto?1:Number(inputs.has('right'))-Number(inputs.has('left'))
 takeOff(dt)
 const light=agile()
 const sprint=light&&inputs.has('run')&&axis
 const fast=!sprint&&light&&(meeting.auto||inputs.has('skip'))&&axis
 const scale=trailScale(x+areaOffset())
 const hello=tale.hello&&clock<tale.until&&scene==='grove'&&x<540&&!hop
 const slow=axis>0?Math.max(meeting.slow,hello?ramp(x,164,263):0):0
 const maxSpeed=scale*mix((sprint?(load===1?353:447):fast?(load===1?271:325):!light?149:load===1?177:207),42,slow)
 v+=Math.sign(axis*maxSpeed-v)*Math.min(Math.abs(axis*maxSpeed-v),dt*1700*scale)
 const old=x
 const base=areaOffset()
 x=Math.max(110-door,Math.min(tale.called?-52:load<0||tale.stored?-75:fieldStart+1562,x+base+v*dt))-base
 if(x===old)v=0
 if(v)heading=Math.sign(v)
 skip+=((fast&&v?1-slow:0)-skip)*(1-Math.exp(-dt*9))
 run+=((sprint&&v?1-slow:0)-run)*(1-Math.exp(-dt*12))
 const prev=phase
 if(!vy&&!hop)phase=(phase+Math.abs(x-old)/(scale*(mix(mix(190,strideLength,skip),320,run))))%1
 const steps=prev*2,after=phase*2+(phase<prev?2:0)
 const contact=Math.floor(steps)!==Math.floor(after)
 const second=skip>.5&&Math.floor(steps-touchdown)!==Math.floor(after-touchdown)
 if((contact||second)&&!hop&&!vy){
  sound(scene==='home'?286:395,second?.102:.14,.15)
  if(scene!=='home')scuff(x+(second?-9:44)*heading,heading)
 }
 landing=Math.max(0,landing-dt*3.45)
 if(vy||hop){
  const gravity=1240
  hop=Math.max(0,hop+vy*dt-.5*gravity*dt*dt)
  vy-=dt*gravity
  if(hop===0){
   vy=0;landing=1;sound(295,.19,.24)
   if(scene!=='home')scuff(x,heading)
  }
 }
 followTrail(dt)
 const outside=ramp(x+areaOffset(),-240,340)
 groundTick(dt);if(bed)bed.frequency.value=mix(285,430+wind(clock)*440,outside)

}
function paint(){
 const t=clock,indoor=scene==='home',camera=cam+areaOffset(),floor=trailFloor(x+areaOffset())
 g.setTransform(832/1672,0,0,468/941,0,0)
 g.imageSmoothingQuality='low'
 if(tale.mode==='supper'){
  const z=1+.46*ramp(tale.age,0,2)*(1-ramp(tale.age,20,22.4))
  g.translate(550,562);g.scale(z,z);g.translate(-550,-562)
 }
 environment(t,camera,load===2)
 familyScene(camera)
 const pose=action?.pick&&clock-action.start>=action.approach?action:null
 if(indoor&&!pose&&tale.mode!=='gift'&&(load<0||tale.stored)){
  const center=(load<0?810:760)-cam
  shade(center,floor,82,10)
  g.save();g.translate(center,floor);g.scale(load<0?-1.39:1.39,1.39)
  basket(0,-56,0,load,load<0?1:0);g.restore()
 }
 farmBack(camera)
 const [,to]=objective()
 if(status==='playing'&&!talking()&&!tale.called&&!action&&tale.farm.stage!=='birds'&&Math.abs(x-to)>138){
  const u=to-cam
  const y=floor-(scene==='wide'&&load!==2?142:indoor&&load<0?178:56)+6*Math.sin(t*3)
  glow(u,y,37,'#ffbf5180')
  polygon('#fff4ad',u,y-10,u+6,y,u,y+10,u-6,y)
 }
 const scale=trailScale(x+areaOffset())
 const pace=clamp(Math.abs(v)/(scale*185))
 const flight=hop?clamp(.5-.5*vy/launchSpeed):0
 const air=hop?ramp(flight,0,.24)*(1-ramp(flight,.68,1)):0
 const prep=windup?ramp(windup,0,.095):hop?1-ramp(flight,0,.16):0
 const impact=landing?ramp(1-landing,0,.29)*ramp(landing,0,.71):0
 const brace=(hop?ramp(flight,.7,.995):ramp(landing,.18,1))*(.42+.58*pace)
 const grounded=(1-prep)*(1-ramp(hop,0,30))*ramp(1-landing,0,1)
 const prance=skip*pace*grounded
 const sprint=run*pace*grounded
 const bounce=sprint*runHeight(phase)+prance*skipHeight(phase*2%1)*(load===1?.75:1)

 if(tale.mode==='supper')supperActors()
 else {
 g.globalAlpha=1-.58*air
 shade(x-cam+16,floor,94*scale,11);shade(x-cam,floor,50*scale,5)
 g.globalAlpha=1
 g.save();g.translate(x-cam,floor-(hop+bounce)*scale);g.scale(heading*scale,scale)
 hero(phase,pace*(1-.85*(1-grounded)),t,tale.stored||tale.farm.loose&&!pose?-1:pose?.id==='shoulder'?2:load,prance,0,air,impact,pose,sprint,storyGesture()||(meeting.look>.01?{kind:'march',strength:meeting.reply,look:meeting.look}:reflex),prep,flight,brace)
 g.restore()
 }
 if(tale.mode==='plane')drawContacts()
 if(camera+1672>fieldStart&&load>=0)fieldFeedback(camera)
 groundPaint()
 if(camera+1672>0){
  g.save();g.beginPath();g.rect(-camera,0,fieldStart+1672,941);g.clip()
  foreground(t,camera,x);g.restore()
 }
 g.setTransform(832/1672,0,0,468/941,0,0)
 storyOverlay()
 if(fade>0){g.fillStyle='rgba(13,23,20,'+fade+')';g.fillRect(0,0,1672,941)}
}
function loop(ms){
 const dt=Math.min(.05,(ms-last)/1000);last=ms
 if(status==='playing'){update(dt);think(dt);rigTick(dt);publish();paint()}
 requestAnimationFrame(loop)
}
Promise.all(['stream','family','memories','bay','grove','field','harvest','marcher','trail','valley','props','parts','heads'].map(name=>{
 const img=art[name]=new Image();img.src='core/art/'+name+'.png';return img.decode()
})).then(()=>{status='ready';publish();requestAnimationFrame(loop)})
.catch(err=>{status='error';publish();console.error(err)})


