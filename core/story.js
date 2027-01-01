// Chapter one. Story time advances only inside the gameplay update.
const lines={
 dream:[
  [1.35,'','[ Mưa rơi trên mái tranh ]'],
  [2.9,'Mẹ','Hai cha con ơi, về ăn cơm thôi!'],
  [2.3,'Cậu bé','Cha ơi, cao nữa đi cha!'],
  [3.6,'Cha','Khi nào gió thổi, nó sẽ quay. Con giữ lấy nhé.'],
  [1.6,'Cậu bé','Cha…'],
  [2.7,'Mẹ','Dậy đi con, chiều rồi!']
 ],
 tease:[[1.5,'Cậu bé','Ú… òa!'],[1.45,'','[ Em bật cười ]']],
 gift:[[2.3,'Cậu bé','Ông ơi, ông lại đan gùi à?'],[3.1,'Ông ngoại','Ông buộc lại cái quai. Đấy, chắc rồi.'],[2.85,'Ông ngoại','Của cháu đấy. Ra nương giúp mẹ đi.']],
 field:[[2.3,'Bạn','Đố cậu đuổi kịp tớ!'],[2.7,'Mẹ','Hai đứa ơi, đuổi chim giúp mẹ với!'],[1.8,'Bạn','Để tớ lo bên kia!']],
 rice:[[2.6,'Bạn','Mai ra suối bắt cá nhé?'],[2.1,'Cậu bé','Ừ. Lần này tớ mang cái giỏ.'],[3.1,'Bạn','Khi cha cậu về, cậu muốn làm gì nhất?'],[2.4,'Cậu bé','… Ăn cơm cùng cha.'],[3.15,'Cậu bé','Rồi nhờ cha làm cho một cái chong chóng mới.'],[2.45,'Bạn','Lớn thế rồi còn chơi chong chóng!']],
 plane:[[3,'Bạn','Suỵt… còn một con kìa!'],[3,'','[ Tiếng động cơ từ xa ]'],[2.8,'',''],[1.6,'Bạn','Cậu nghe thấy không?'],[2.4,'Mẹ','Cúi xuống! Lại đây với mẹ!'],[5.5,'',''],[3.6,'','[ Tiếng thở giữa ruộng lúa ]'],[2.6,'Mẹ','Có sao không con?'],[3.5,'Mẹ','Xa rồi. Con trút lúa vào gùi đi, mình về thôi.']],
 ashes:[[3.2,'Cậu bé','Mẹ ơi, trước đây chỗ này cũng có lúa phải không?'],[1.3,'Mẹ','Có.'],[2.75,'Mẹ','Nhưng mất rồi thì mình lại trồng.']],
 memory:[[2.95,'Cậu bé','Ông ơi, nhà mình ở sóc cũ cũng thế này à?'],[3.05,'Ông ngoại','Nhà cũ gần suối. Hồi ấy cháu còn bé lắm.'],[3.65,'Ông ngoại','Bị dồn đi, cả sóc đành bỏ nhà. Ai mang được gì thì mang.'],[3.75,'Ông ngoại','Cha cháu cõng cháu qua suối. Ông đi sau, xách theo cái chày.'],[3.7,'Ông ngoại','Đến Nửa Lon, người dựng nhà, người phát nương…'],[3.85,'Ông ngoại','Nhà cửa dựng lại được. Nương rẫy cũng làm lại được.'],[2.9,'Ông ngoại','Chỉ cần mọi người còn ở bên nhau.'],[2.25,'Mẹ','Hai ông cháu vào ăn đi!']],
 supper:[[2.2,'','[ Bên bếp, trời đã ngả chiều ]'],[3.7,'Cậu bé','Mẹ ơi, hôm nay mang về nhiều lúa mà. Sao mình không ăn cơm?'],[3.25,'Mẹ','Lúa mới còn phải phơi. Chỗ kia mẹ để dành, con à.'],[2.35,'Cậu bé','Để dành đến khi nào?'],[1.7,'',''],[3.6,'Cậu bé','Hay mình để dành đến khi cha về?'],[2.6,'Mẹ','Đây, con ăn thêm miếng khoai này đi.'],[3.1,'Tiếng ngoài sóc','Bà con ơi! Ra họp thôi, có tin từ bộ đội!'],[2.3,'Mẹ','Con đi với mẹ nhé.']]
}
const tale={}
function resetTale(){
 if(rainNode){rainNode.source.stop();rainNode=null}
 if(flyby){flyby.rotors.forEach(o=>o.stop());flyby=null}
 Object.assign(tale,{mode:previewMarch?'road':'start',part:0,elapsed:0,age:0,teased:false,gift:false,
  farm:newFarm(),hello:false,greetAt:0,friendMet:false,ashes:false,stored:false,called:false,aside:'',until:0,
  friend:{u:fieldStart+926,v:0,dir:-1,cycle:0},mother:{u:previewMarch?fieldStart+1450:-141,v:0,dir:-1,cycle:0},
  alert:0,turn:0,sunset:0,ready:0,depart:0,fieldTime:0})
}
function talking(){return !!lines[tale.mode]}
function cue(mode){
 tale.mode=mode;tale.age=tale.elapsed=tale.part=0
 v=run=skip=windup=0;jumpUntil=-1;clearReflex();notice=''
 if(mode==='gift')tale.rush=false
 if(mode==='supper')tale.entry=tale.mother.u+door
 if(mode==='plane'){heading=1;clear();tale.until=0;tale.rush=false}
 if(mode==='tease'||mode==='gift'||mode==='memory')heading=-1
 if(mode==='ashes'||mode==='rice')heading=1
}
function aside(who,text,duration=2.9){
 tale.aside=[duration,who,text];tale.until=clock+duration
}
function storyState(){
 const q=tale
 const l=talking()?lines[q.mode][q.part]:clock<q.until?q.aside:null
 return {sequence:q.mode,speaker:l?.[1]||'',caption:l?.[2]||'',cinema:talking()||q.mode==='start',
  chapterScene:q.mode==='start'||q.mode==='dream'?'1.1':q.called||q.mode==='supper'?'1.7':q.stored||load===2&&scene==='home'?'1.6':load===2||q.mode==='plane'?'1.5':scene==='wide'?'1.4':scene==='grove'?'1.3':'1.2'}
}
function endBeat(){
 const q=tale,was=q.mode
 q.mode='road';q.age=q.elapsed=q.part=0
 if(was==='dream'){q.ready=clock;fade=0;heading=1;tell('Đi về trái trêu em hoặc sang phải nhận gùi.')}
 if(was==='tease'){q.teased=true;heading=1;tell('Đến bên ông để nhận gùi.')}
 if(was==='gift'){q.gift=true;finish('basket')}
 if(was==='field'){q.friendMet=true;q.farm.stage='birds';q.farm.started=clock}
 if(was==='plane'){
  q.farm.stage='home';heading=1
  action={id:'shoulder',field:true,pick:true,from:x,stop:x,start:clock,progress:0,approach:0,facing:1,duration:1.9}
 }
 if(was==='ashes'){q.ashes=true;heading=-1}
 if(was==='memory'){heading=-1}
 if(was==='supper'){q.called=true;heading=1;x=362;q.mother.u=-320;q.mother.v=0;q.mother.dir=-1}
}
function advanceBeat(manual=false){
 const q=tale
 if(q.mode==='start'){cue('dream');startRain();return}
 if(!talking())return
 if(manual&&q.mode==='dream'){endBeat();fade=.65;return}
 if(manual&&q.mode==='plane'){q.rush=true;return}
 if(manual&&q.mode==='gift'&&q.part>0){q.rush=true;return}
 q.elapsed=0
 if(++q.part>=lines[q.mode].length){endBeat();return}
 q.age=lines[q.mode].slice(0,q.part).reduce((sum,row)=>sum+row[0],0)
}
function storyUse(){
 if(tale.mode==='start'||talking()){advanceBeat(true);return true}
 return false
}
function nearBaby(){return load<0&&!tale.teased&&!tale.stored&&scene==='home'&&x<285}
function storyTick(dt){
 const q=tale,u=x+areaOffset()
 if(q.mode==='start')return true
 const storyDt=(q.mode==='gift'||q.mode==='plane')&&q.rush?dt*2.1:dt
 q.age+=storyDt;q.turn+=dt*(.6+wind(clock)*1.5)
 q.sunset+=((load===2?1:0)-q.sunset)*(1-Math.exp(-dt*.24))
 q.alert+=((q.mode==='plane'?ramp(q.age,4.7,6.9)*(1-ramp(q.age,20,23)):0)-q.alert)*(1-Math.exp(-dt*3.3))
 q.fieldTime+=dt*(1-q.alert)
 if(q.mode==='plane')heading=q.age>23.15&&q.age<27.64?-1:1
 if(q.mode==='memory'&&q.part===7)heading=1
 storySound(dt)
 if(!action&&!talking()&&!hop&&!windup){
  if(load===0&&scene==='grove'&&u>165&&!q.hello&&!previewMarch){
   q.hello=true;q.greetAt=clock;notice='';aside('Cậu bé','Cháu chào bà! Chú đã về chưa ạ?',2.1)
  }
  if(q.hello&&q.greetAt&&clock-q.greetAt>2.1){
   q.greetAt=0;aside('Bà','Chưa con ạ. Bà vẫn đợi đây.',2.2)
  }
  if(load===0&&u>=fieldStart+430&&!q.friendMet){heading=1;cue('field')}
  if(load===2&&!q.stored&&u<2530&&!q.ashes)cue('ashes')
  if(q.called&&u>=-52){status='complete';clear();v=0;q.mode='end';return true}
 }
 fieldTick(storyDt,u)
 moveCompany(storyDt,u)
 if(!talking())return false
 const mode=q.mode
 q.elapsed+=storyDt
 if(q.elapsed>=lines[mode][q.part][0])advanceBeat()
 if(mode!=='dream')followTrail(dt)
 return true
}
function moveCompany(dt,u){
 const q=tale,homeward=load===2&&q.mode!=='plane'
 function follow(a,goal,look,top){
  const delta=goal-a.u
  a.v+=Math.max(-560*dt,Math.min(560*dt,Math.max(-top,Math.min(top,delta*3.3))-a.v))
  if(talking()&&Math.abs(delta)<47&&Math.abs(look-a.u)>40)a.dir=Math.sign(look-a.u)
  else if(Math.abs(a.v)>12)a.dir=Math.sign(a.v)
  else if(Math.abs(look-a.u)>35)a.dir=Math.sign(look-a.u)
  a.u+=a.v*dt;a.cycle=(a.cycle+Math.abs(a.v)*dt/181)%1
 }

 const f=q.farm,t=q.age,plane=q.mode==='plane'
 let friend=fieldStart+703,mom=fieldStart+1450,pace=210
 if(q.mode==='field'){
  friend=fieldStart+mix(686,1010,ramp(t,1,4.5));pace=318
 }else if(plane){
  // Approach, tug, then take two backward steps while still facing the boy.
  // The mother runs up behind them and plants her feet before reaching.
  if(t>=6.7){
   const stepTo=(actor,offset)=>{
    const next=u+offset,delta=next-actor.u
    actor.v=dt>0?delta/dt:0;actor.u=next;actor.dir=-1
    actor.cycle=(actor.cycle-delta/181+1)%1
   }
   stepTo(q.friend,195-102*ramp(t,7.13,8.45)+15*ramp(t,8.62,9.23)+68*ramp(t,10.02,11.21)+90*ramp(t,22,24.25))
   stepTo(q.mother,353-260*ramp(t,9.77,11.39)+98*ramp(t,22.56,24.23))
   return
  }
  friend=u+195;mom=u+353
 }else if(action?.id==='shoulder'){
  friend=u+266;mom=u+191
 }else if(homeward){
  friend=Math.max(365,u+156+315*ramp(3130-u,0,475));pace=242
 }else if(f.stage==='birds'){
  friend=fieldStart+mix(1010,1190,ramp(clock-f.started,0,2.85));pace=292
 }else if(q.friendMet){
  friend=fieldStart+(f.stage==='work'?Math.min(1510,Math.max(640,u-fieldStart+197)):1190)
  mom=fieldStart+(f.water||action?.id==='giveWater'?1163:1348)
 }
 follow(q.friend,friend,u,pace)
 if(!homeward&&q.ready&&clock>q.ready+2.35){
  follow(q.mother,mom,u,plane?340:235)
  if(plane&&q.mother.v<32||action?.id==='giveWater')q.mother.dir=-1
  return
 }
 if(q.called)follow(q.mother,240,240,139)
 else if(q.stored)follow(q.mother,q.mode==='supper'? -320:-207,u,185)
 else if(homeward)follow(q.mother,Math.max(-163,u+319-112*ramp(3130-u,0,475)),u,243)

}
function storyGesture(){
 const q=tale
 if(scene==='wide'&&q.friendMet&&!q.farm.packed){
  const gesture=actOnFarm()
  if(q.farm.loose&&action?.id!=='shoulder')return {kind:'listen',strength:0,smallBasket:true,...gesture}
  if(gesture)return gesture
 }
 if(q.mode==='tease')return {dialogue:true,kind:'butterfly',strength:ramp(q.age,0,.45)*(1-ramp(q.age,1.75,2.86)),look:.18}
 if(q.alert>.05)return {kind:'sun',strength:q.alert*.86,look:q.alert*.85,dialogue:true}
 if(q.hello&&clock<q.until&&heading===1&&scene==='grove'&&x<500)return {
  kind:'wave',dialogue:true,angle:eyeLine(porch.x-x,porch.y-183*porch.scale-trailFloor(x)+243*trailScale(x))+lineAct('boy').nod,
  strength:q.greetAt?Math.sin(Math.PI*clamp((q.until-clock)/2.1)):0
 }
 if(talking())return {...dialogPose(),dialogue:true}
 return null
}
// Procedural environment sounds use the same pause and mute bus as footsteps.
let rainNode,flyby
function startRain(){
 if(!audio)return
 const f=audio.createBiquadFilter()
 f.type='highpass';f.frequency.value=1300
 const source=audio.createBufferSource();source.buffer=noise;source.loop=true
 const gain=audio.createGain();gain.gain.value=.035
 source.connect(f).connect(gain).connect(master);source.start()
 rainNode={source,gain}
}
function storySound(dt){
 const q=tale
 const level=q.mode==='dream'?0:q.mode==='plane'?.2*(1-ramp(q.age,2.8,5.9))+.085*ramp(q.age,23,28):q.stored?.102:load===2?.085:.2
 guitar.volume+= (level-guitar.volume)*(1-Math.exp(-dt*3))
 if(rainNode){
  const amp=q.mode==='dream'?.035*(1-ramp(q.age,9,13)):0
  rainNode.gain.gain.setTargetAtTime(amp,audio.currentTime,.05)
  if(!amp){rainNode.source.stop(audio.currentTime+.25);rainNode=null}
 }
 if(flyby)planeSound(q.age<15.4?(q.age-3)*4.6/12.4:4.6+(q.age-15.4)*.94,q.mode==='plane'&&q.age<21.6)
}
