// Pick the most relevant nearby stimulus. Never change movement or facing.
const reflex={kind:'',age:0,strength:0}
function clearReflex(){
 Object.assign(reflex,{kind:'',age:0,strength:0,wait:0,idle:0,until:{},index:-1})
}
function think(dt){
 const r=reflex
 r.idle=Math.abs(v)<5?r.idle+dt:0
 r.wait=Math.max(0,r.wait-dt)
 const blocked=talking()||meeting.look>.01||scene==='home'||action||load===2||hop>0||Math.abs(v)>232
 if(r.kind){
  r.age+=dt
  const cancel=blocked||heading!==r.dir||(r.kind==='butterfly'&&Math.abs(v)>5)
  r.strength=cancel?Math.max(0,r.strength-dt*9):ramp(r.age,0,.39)*(1-ramp(r.age,r.duration-.4,r.duration))
  if(cancel)r.duration=Math.min(r.duration,r.age+.12)
  if(r.age>=r.duration||cancel&&!r.strength){
   r.kind='';r.strength=0;r.wait=.65
  }
  return
 }
 if(blocked||r.wait>0||fade>.1)return
 let best=null
 function offer(kind,score,duration,cool,index=-1){
  if(clock<(r.until[kind]||0)||score<=0||best&&score<=best.score)return
  best={kind,score,duration,cool,index}
 }
 for(let i=0;i<3;i++){
  const [px]=butterflyPosition(i,clock),d=(px-x)*heading
  if(d>0&&d<245&&r.idle>.32)offer('butterfly',120-d*.1,2.18,6,i)
 }
 if(scene==='wide'&&heading>0&&x>550&&x<892)offer('wave',90,1.62,13)
 for(const [,center,width] of sunPools(scene==='wide')){
  const strength=1-Math.abs(x-center)/width
  if(strength>.52)offer('sun',60*strength,1.58,5.5)
 }
 if(r.idle>1.8)offer('look',18,2.05,5.4)
 if(!best)return
 Object.assign(r,best,{age:0,strength:0,dir:heading})
 r.until[r.kind]=clock+r.cool
}
function gestureArm(gesture,t){
 const w=gesture.strength
 switch(gesture.kind){
 case 'sun':return [32,-121,w]
 case 'march':return [47+13*Math.sin((greetingTime()-.68)*9),-124+3*Math.sin(greetingTime()*8),w]
 case 'wave':return [45+10*Math.sin(t*10),-119,w]
 case 'butterfly':return [68,-77+4*Math.sin(t*4),w]
 default:return null
 }
}
