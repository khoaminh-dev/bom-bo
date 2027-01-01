// All scenery uses a 1672 x 941 design space. Wind time stops while paused.
const wind=(t,x=0)=>.6+Math.sin(t*1.4-x*.003)*.45+Math.sin(t*.67)*.24
function glow(x,y,r,color){
 const grad=g.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,color);grad.addColorStop(1,'transparent')
 g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)
}
let homeLayer,fieldLayer
function trailLayers(){
 function make(img){
  const layer=document.createElement('canvas')
  layer.width=1672;layer.height=941
  const c=layer.getContext('2d')
  c.drawImage(img,0,0,1672,941)
  c.globalCompositeOperation='destination-in'
  return c
 }
 const h=make(art.bay)
 // Keep the jamb and the edge of the eaves. The earth continues past the threshold.
 const floor=h.createLinearGradient(door,0,1672,0)
 floor.addColorStop(0,'black');floor.addColorStop(1,'transparent')
 h.fillStyle=floor
 h.beginPath();h.moveTo(0,0);h.lineTo(1518,0);h.lineTo(1440,206)
 h.lineTo(door,217);h.lineTo(door,665);h.lineTo(1672,696)
 h.lineTo(1672,941);h.lineTo(0,941);h.closePath();h.fill()
 homeLayer=h.canvas
 const f=make(art.field)
 const edge=f.createLinearGradient(0,0,256,0)
 edge.addColorStop(0,'transparent');edge.addColorStop(1,'black')
 f.fillStyle=edge;f.fillRect(0,0,1672,941)
 fieldLayer=f.canvas
}
function environment(t,camera,returning){
 if(!homeLayer)trailLayers()
 if(camera<3344){
  g.save();g.beginPath();g.rect(-camera,0,3344,941);g.clip()
  g.drawImage(art.grove,-camera,0,1672,941)
  g.save();g.translate(3344-camera,0);g.scale(-1,1)
  g.drawImage(art.grove,0,0);g.restore()
  if(camera+1672>1120)forestRoad(camera)
  branches(t,camera,false)
  lightShafts(t,camera,false)
  g.restore()
 }
 if(camera+1672>fieldStart){
  g.save();g.translate(fieldStart-camera,0)
  g.drawImage(fieldLayer,0,0)
  g.beginPath();g.rect(0,0,1672,941);g.clip()
  valleyWeather(t,0,true);livingField(t)
  branches(t,0,true);lightShafts(t,0,true)
  g.restore()
 }
 village(camera)
 column()
 if(camera<274){
  g.save();g.translate(-door-camera,0)
  g.drawImage(homeLayer,0,0)
  g.globalCompositeOperation='lighter'
  glow(1076,637,96+Math.sin(9*t)*9+Math.sin(15*t)*6,'#e6581265')
  for(let j=0;j<7;j++){
   const k=(t*.61+j*.17)%1
   g.fillStyle='rgba(255,151,71,'+(1-k)+')'
   g.fillRect(1063+j*4+Math.sin(j+t*6)*5,642-k*98,2,3)
  }
  glow(door,466,285+wind(t)*24,'#ffcf742e')
  g.restore()
 }
 if(returning){g.save();g.globalAlpha=tale.sunset;g.fillStyle='#9a382e43';g.fillRect(0,0,1672,941);g.restore()}
 g.globalCompositeOperation='lighter'
 for(let j=0;j<65;j++){
  const x=(j*233+t*14+18*Math.sin(t+j)+5016-camera*.7)%1672
  const y=200+j*83%587+22*Math.sin(t*.72+j)
  g.globalAlpha=(.48+.4*Math.sin(t*1.3+j))*mix(Math.max(0,1-Math.abs(y+(x+camera+door)*.49-982)/228),.75,ramp(x+camera,-150,80))
  g.fillStyle='#ffdf83';g.fillRect(x,y,1+j%3,2)
 }
 g.globalAlpha=1;g.globalCompositeOperation='source-over'
}
function foreground(t,camera,x){
 for(let i=0;i<22;i++){
  const y=(t*(35+i%7)+i*317)%840
  const px=(i*217+1800+t*32+Math.sin(t+i)*36-camera*.95+3344)%1800-60
  g.save();g.translate(px,y);g.rotate(Math.sin(i+t*2)+i)
  g.fillStyle=['#eaa127','#b28627','#ffe598'][i%3]
  g.globalAlpha=clamp((810-y)/100)*.87
  g.beginPath();g.ellipse(0,0,4+i%6,1.8+Math.sin(i+t*4),0,0,tau);g.fill();g.restore()
 }
 for(let i=0;i<90;i++){
  const u=(i*107+5328-camera*1.24)%1776-50
  const h=24+i*13%80,lean=wind(t,u)*17
  const y=945+Math.sin(i)*18
  polygon(i%2?'#132d28':'#233c2e',u,y,u-6,y-h*.48,u+lean+i%28-14,y-h,u+6,y-h*.5,u+8,y)
 }
 butterflies(t,camera)
}
// Short, filtered noise bursts for soil, straw and fire. No external samples.
let audio,noise,master,bed
function audioOn(){
 if(!window.AudioContext)return
 if(audio){audio.resume();return}
 audio=new AudioContext()
 master=audio.createGain();master.connect(audio.destination)
 noise=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate)
 const samples=noise.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
 bed=sound(480,.018,0)
}
function sound(freq,level,seconds){
 if(!audio)return
 const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),amp=audio.createGain()
 src.buffer=noise;src.loop=!seconds;filter.frequency.value=freq
 src.connect(filter).connect(amp).connect(master)
 amp.gain.value=level
 if(seconds){
  amp.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+seconds)
  src.start(0,Math.random());src.stop(audio.currentTime+seconds)
 }else src.start()
 return filter
}

// World-space particles and a pebble with damped bounces.
let dust=[],stone
function newGround(){
 dust=[]
 stone={x:1120,y:0,vx:0,vy:0,cool:0}
}
function scuff(x,dir){
 for(let i=0;i<6;i++)dust.push({x:x+Math.random()*14,y:0,vx:-dir*(18+Math.random()*60),vy:20+Math.random()*46,life:.48})
}
function groundTick(dt){
 for(const p of dust){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt}
 dust=dust.filter(p=>p.life>0)
 if(scene!=='grove')return
 const s=stone
 if(hop===0&&clock>s.cool&&Math.abs(v)>80&&Math.abs(x-s.x)<29&&s.y<10){
  s.vx=v*1.37;s.vy=120+skip*100;s.cool=clock+.7
  sound(2100,.075,.06)
 }
 if(s.vy||s.y){
  s.vy-=dt*760;s.y+=s.vy*dt
  if(s.y<=0){s.y=0;s.vy=Math.abs(s.vy)>32?-s.vy*.43:0;s.vx*=.72}
 }else s.vx*=Math.exp(-dt*7)
 s.x+=s.vx*dt
}
function groundPaint(){
 if(cam+areaOffset()<stone.x+18){
  const u=stone.x-cam-areaOffset(),y=795-stone.y
  shade(u+5,796,16,4)
  polygon('#56362c',u-9,y,u-5,y-9,u+2,y-12,u+10,y-5,u+7,y)
  polygon('#dc9d69',u-8,y-4,u-4,y-10,u+3,y-12,u+7,y-7)
 }
 for(const p of dust){
  g.globalAlpha=.72*p.life
  g.fillStyle='#ffc077';g.beginPath();g.arc(p.x-cam,trailFloor(p.x+areaOffset())-p.y,11-15*p.life,0,tau);g.fill()
 }
 g.globalAlpha=1
}

