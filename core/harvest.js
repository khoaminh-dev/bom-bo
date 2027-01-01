// All farm positions are relative to the continuous field, never the screen.
const patches=[630,845,1260],packSite=940
function newFarm(){
 return {stage:'arrival',birds:Array.from({length:18},(_,i)=>({
  x:[775,1070,1370][i%3]+seed(i+43)*143-72,y:598+seed(i+7)*112,
  dir:i%2?1:-1,delay:seed(i+21)*.33,flight:null
 })),clap:-10,scare:-10,bug:null,water:false,drank:false,done:[0,0,0],
 chat:0,row:0,next:0,started:0,loose:false,packed:false}
}
function fieldGoal(){
 const f=tale.farm,u=x+areaOffset()-fieldStart
 const at=(task,point,label)=>[task,point+fieldStart-areaOffset(),label]
 if(!tale.friendMet)return at('arrival',430,'Ra nương gặp mẹ')
 if(f.stage==='birds'){
  const next=f.birds.filter(b=>b.flight===null).sort((a,b)=>Math.abs(a.x-u)-Math.abs(b.x-u))[0]
  return at('clap',next?.x??u,'Chạy đuổi chim hoặc vỗ tay')
 }
 if(!f.bug&&Math.abs(u-454)<78&&['drop','work','rest'].includes(f.stage)&&!f.water)
  return at('bug',454,'Bắt châu chấu')
 if(f.stage==='drop')return at('drop',995,'Đặt gùi bên bờ nương')
 if(f.stage==='work'){
  const i=[0,1,2].filter(i=>f.done[i]<3).sort((a,b)=>Math.abs(patches[a]-u)-Math.abs(patches[b]-u))[0]
  return at('strip',patches[i],'Tuốt lúa cùng mẹ')
 }
 if(f.water)return at('giveWater',1010,'Mời mẹ uống nước')
 if(!f.drank&&u<730)return at('water',302,'Lấy bầu nước cho mẹ')
 return at('rest',995,f.drank?'Ngồi nghỉ với bạn':'Nghỉ cùng bạn · Bầu nước ở bên trái')
}
function birdsCall(i){
 if(!audio||muted)return
 const o=audio.createOscillator(),a=audio.createGain(),now=audio.currentTime
 o.type='sine';o.frequency.setValueAtTime(1940+seed(i)*740,now)
 o.frequency.exponentialRampToValueAtTime(3420+seed(i)*400,now+.058)
 o.frequency.exponentialRampToValueAtTime(2300,now+.135)
 a.gain.value=.0001;a.gain.exponentialRampToValueAtTime(.026,now+.018)
 a.gain.exponentialRampToValueAtTime(.0001,now+.14)
 o.connect(a).connect(master);o.start();o.stop(now+.15)
}
function fieldUse(id,to){
 const f=tale.farm
 if(id==='clap'){
  if(clock-f.clap>.88){f.clap=clock;clearReflex();heading=Math.sign(to-x)||1}
  return
 }
 if(id==='arrival')return
 const stop=({drop:995,rest:995,water:350,giveWater:1010,bug:390,strip:to-78})[id]
 const duration=({drop:1.65,rest:.2,water:1.7,giveWater:7.5,bug:3.55,strip:1.66})[id]
 if(!duration)return
 if(id==='bug')f.bug=Math.abs(v)>247?'miss':'caught'
 action={id,from:x,stop,start:clock,approach:Math.abs(stop-x)/255,duration,
  facing:id==='water'?-1:1,pick:id==='drop',field:true,progress:0,index:patches.indexOf(to)}
 if(id==='strip'&&!f.chat){f.chat=clock;f.next=clock+.2}
 clearReflex();v=skip=run=windup=landing=0;jumpUntil=-1;notice=''
}
function fieldFinish(a){
 const f=tale.farm
 switch(a.id){
 case 'drop':
  f.loose=true;f.stage='work';aside('Mẹ','Tay này giữ bông, tay kia tuốt nhẹ thôi con.');break
 case 'strip':
  f.done[a.index]++
  if(f.done.every(n=>n===3)){
   load=1;f.stage='rest';tell('Bầu nước dưới gốc cây bên trái. Mang cho mẹ hoặc nghỉ với bạn.')
  }else if(f.done[a.index]<3&&inputs.has('use')){
   a.start=clock;a.approach=0;a.progress=0;return
  }
  break
 case 'water':f.water=true;break
 case 'giveWater':f.water=false;f.drank=true;break
 case 'rest':f.stage='alarm';cue('plane');break
 case 'shoulder':f.loose=false;f.packed=true;load=2;tale.depart=clock;heading=-1;tell('Cùng mẹ và bạn về nhà');break
 }
 action=null
}
function fieldTick(dt,u){
 const q=tale,f=q.farm,pos=u-fieldStart
 if(f.stage==='arrival'||f.packed)return
 if(f.stage==='birds'){
  const clap=clock-f.clap
  if(clap>=.27&&clap-dt<.27)sound(3300,.45,.16)
  const friend=q.friend.u-fieldStart
  for(const [i,b] of f.birds.entries()){
   if(b.flight!==null)continue
   const d=Math.abs(pos-b.x),g=Math.abs(friend-b.x)
   const buddy=i%3===1&&g<125&&clock-f.started>1.4
   if(d<(Math.abs(v)>245?198:94)||clap>=.27&&clap<.48&&d<355||buddy){
    b.flight=clock+b.delay;b.dir=(b.x<(buddy?friend:pos)?-1:1)
    if(i<6)birdsCall(i)
    if(i<3)sound(1700,.09,.34)
    if(buddy)f.scare=clock
   }
  }
  if(f.birds.every(b=>b.flight!==null)&&!hop){
   f.stage='drop';aside('Bạn','Bay hết rồi! Cậu có thấy con châu chấu kia không?',3.4)
  }
 }
 if(q.mode==='plane'){
  const t=q.age
  if(t>=3&&!f.engine){startPlane();f.engine=true}
  if(t>=6.25&&!f.flush){f.flush=true;sound(840,.25,1.7);birdsCall(32)}
  if(t>=18&&t<22&&(!f.breath||clock-f.breath>1.64)){f.breath=clock;sound(710,.08,.84)}
 }
 if(f.chat&&f.row<lines.rice.length&&clock>=f.next&&!talking()&&clock>=q.until&&scene==='wide'){
  const [duration,role,text]=lines.rice[f.row++]
  aside(role,text,duration);f.next=clock+duration+.4
 }
 if(action?.field){
  const {id,progress:p,duration}=action
  if(id==='strip'&&p>=.49&&p-dt/duration<.49)sound(3800,.16,.44)
  if(id==='bug'&&p>.32&&!f.laugh){f.laugh=true;aside('Bạn',f.bug==='caught'?'Nó nhột tay lắm đấy!':'Ơ kìa, nó nhảy lên tóc cậu rồi!')}
  if(id==='giveWater'&&p>.19&&!f.thanks){f.thanks=true;aside('Mẹ','Mát quá… Con uống một ngụm đi.',3.5)}
 }
}
function planePose(){
 const t=tale.age
 const hold=(a,b,c,d)=>ramp(t,a,b)*(1-ramp(t,c,d))
 const flinch=hold(14.4,15.16,15.6,16.7)
 return {mother:hold(4,5.4,9.45,10.32),friend:hold(6.8,7.56,7.92,8.54),
  boy:hold(8.85,9.64,10.12,11),grip:hold(8.02,8.58,9.94,10.42),
  offer:hold(7.92,8.53,10.22,10.96),pull:hold(8.63,9.18,9.51,10.52),
  tuck:hold(11.62,13.14,20.64,22.68),girl:hold(11.46,12.91,20.25,22.39),
  brace:hold(10.72,11.6,22.05,22.72),kneel:hold(11.57,13,20.95,22.55),
  shield:hold(11.25,11.86,20.85,21.65),gather:hold(11.35,11.86,20.95,21.93),
  flinch,pour:hold(23.4,25,26.1,27.4)}
}
function actOnFarm(){
 const f=tale.farm,a=action,p=a?.progress||0
 if(tale.mode==='plane'){
  const {boy,tuck,shield,pour,offer,pull,flinch}=planePose()
  return {kind:'listen',dialogue:true,strength:0,angle:-.34*boy+.51*tuck+.36*pour+.12*flinch,
   lean:.305*tuck+.22*pour+.115*pull+.048*flinch,
   shift:68*tuck+22*pour+4*pull+4*flinch+1.55*tuck*Math.sin(clock*4.3),pour,
   hand:offer?[37+13*pull,-38-14*pull,offer]:pour?[44,-17,pour]:[28,-94,shield],
   other:pour?[35,-37,pour]:[18,-79,shield]}
 }
 if(a?.field&&clock>=a.start+a.approach){
  const pulse=ramp(p,0,.29)*(1-ramp(p,.74,1))
  if(a.id==='strip'){
   const pull=ramp(p,.25,.63),reach=ramp(p,0,.24)*(1-ramp(p,.8,1))
   return {kind:'listen',strength:0,shift:14*pulse,lean:(.32-.15*pull)*pulse,angle:.35*pulse,
    other:[53,-38,reach],hand:[mix(57,29,pull),mix(-63,-21,pull),reach]}
  }
  if(a.id==='bug')return {kind:'listen',strength:0,angle:.45*pulse,lean:.56*pulse,shift:38*pulse,
   hand:[37,-33,pulse],other:[42,-38,pulse]}
  if(a.id==='water')return {kind:'listen',strength:0,angle:.6*pulse,shift:71*pulse,lean:.86*pulse,hand:[-6,8,pulse]}
  if(a.id==='giveWater'){
   const sip=ramp(p,.71,.76)*(1-ramp(p,.79,.84)),down=ramp(p,.83,.92)*(1-ramp(p,.92,1))
   return {kind:'listen',strength:0,angle:-.16*pulse-.1*sip+.5*down,shift:73*down,lean:.84*down,
    hand:[58-25*sip-62*down,-55-42*sip+65*down,1-ramp(p,.22,.36)+ramp(p,.54,.72)*(1-ramp(p,.92,1))],dialogue:true}
  }
 }
 if(f.water)return {kind:'listen',strength:0,hand:[32,-38,1]}
 if(f.stage==='birds'||clock-f.clap<.9){
  const t=clock-f.clap,k=ramp(t,0,.27)*(1-ramp(t,.37,.82))
  if(k>0)return {kind:'listen',strength:k,lean:.08*k,hand:[63,-68,k],other:[63,-68,k],angle:-.23*k}
  const speed=ramp(Math.abs(v),90,300)
  return {kind:'listen',strength:speed,angle:-.17*speed,hand:[-66,-49+24*Math.sin(clock*8),speed],other:[74,-65-21*Math.sin(clock*8),speed]}
 }
 if(f.loose&&clock<tale.until&&Math.abs(v)<30){
  const act=lineAct('boy')
  return {kind:'listen',strength:0,dialogue:true,angle:act.nod-.13*act.listen,hand:[38,-60,act.stress]}
 }
 return null
}
function finch(px,py,dir,size,t,flying){
 g.save();g.translate(px,py);g.scale(dir*size,size)
 g.rotate(flying?-.22:.27*Math.sin(t*6))
 polygon('#3b2620',-7,-2,-22,-6,-19,0,-6,3)
 g.fillStyle='#5b3723';g.beginPath();g.ellipse(0,0,12,7,-.21,0,tau);g.fill()
 g.fillStyle='#ddac68';g.beginPath();g.ellipse(3,3,8,4,-.26,0,tau);g.fill()
 g.fillStyle='#251c1b';g.beginPath();g.arc(8,-6,5.5,0,tau);g.fill()
 polygon('#ffb84c',12,-7,18,-5,12,-4)
 g.fillStyle='#fff6c1';g.fillRect(9,-8,2,2)
 if(flying){
  const wing=Math.sin(t*29)*17
  polygon('#35211f',4,-2,-6,wing,-19,wing*1.37,-11,wing*.38,-6,1)
  thread('#a97844',1.5,3,-2,-6,wing,-16,wing*1.27)
 }else{
  polygon('#342421',4,-4,-11,-3,-14,2,1,1)
  thread('#3f2715',1.6,-2,5,0,9,-4,10)
 }
 g.restore()
}
function gourd(px,py,tilt){
 g.save();g.translate(px,py);g.rotate(tilt)
 const wash=g.createLinearGradient(-15,0,15,0)
 wash.addColorStop(0,'#633212');wash.addColorStop(.36,'#e6a248');wash.addColorStop(1,'#703515')
 g.fillStyle=wash;g.beginPath();g.moveTo(-5,-26);g.bezierCurveTo(-4,-4,-17,-8,-16,9)
 g.bezierCurveTo(-15,30,15,30,16,9);g.bezierCurveTo(17,-8,4,-4,5,-26);g.fill()
 g.fillStyle='#4e2917';g.fillRect(-6,-27,12,5)
 thread('#eaca89',2,-6,-17,1,-14,6,-17);g.restore()
}
function farmBack(camera){
 const f=tale.farm
 if(camera+1672<fieldStart||load<0)return
 g.save();g.translate(fieldStart-camera,0)
 if(f.drank){shade(1042,795,32,6);gourd(1042,772,-.08)}
 else if(!f.water&&!(action?.id==='water'&&action.progress>.45)){
  shade(302,769,39,6);gourd(302,746,-.08)
 }
 if(!f.packed){
  for(const [pos,start,scale] of [[1235,.16,1.09],[1303,.25,.937]]){
   if(action?.id==='shoulder'&&action.progress>start)continue
   g.save();g.translate(pos,scale>1?753:769);g.scale(scale,scale)
   shade(0,0,59,6);basket(0,-56,0,Number(f.loose));g.restore()
  }
 }
 if(f.loose&&!(action?.id==='shoulder'&&clock>=action.start+action.approach)){
  shade(packSite,795,69,8);basket(packSite,739,0,0)
  if(tale.mode==='plane'&&tale.age>24.5){
   const t=tale.age
   g.fillStyle='#ffd46d'
   for(let i=0;i<55;i++){
    const u=clamp((t-24.5-seed(i)*1.36)/.43)
    if(u>0&&u<1)g.fillRect(mix(919,940,u)+seed(79+i)*17-8,651+70*u*u,3,5)
   }
   if(t>25)thread('#f1b441',6,918,721,940,709,962,721)
  }
 }
 if(f.stage==='arrival'||f.stage==='birds'||f.stage==='drop'){
  for(const [i,b] of f.birds.entries()){
   const age=b.flight===null?-1:clock-b.flight
   if(age>3.8)continue
   const t=Math.max(0,age)
   finch(b.x+b.dir*(t*146+44*t*t),b.y-204*t-35*Math.sin(3*t)+4*Math.sin(clock*3+i),b.dir,.88+.25*seed(i),clock+i,t>0)
  }
 }
 if(tale.mode==='plane'){
  const age=Math.max(0,tale.age-6.21)
  if(age<3)finch(1107-165*age,609-223*age+4*Math.sin(clock*4),-1,1.07,clock,age>0)
  for(let i=0;i<36;i++){
   const t=tale.age-6.1-seed(i)*1.6
   if(t>0&&t<6)finch(1380-175*t+seed(i+7)*388,514-125*t-105*seed(i+43)-26*Math.sin(3*t+i),-1,.35+seed(i)*.34,clock+i,true)
  }
 }
 g.restore()
}
function fieldFeedback(camera){
 const f=tale.farm,a=action,p=a?.progress||0
 g.save();g.translate(fieldStart-camera,0)
 for(const [i,px] of patches.entries()){
  const working=a?.id==='strip'&&a.index===i
  const hand=working?ramp(p,.08,.27)*(1-ramp(p,.6,.86)):0
  for(let j=0;j<18;j++){
   const base=px-37+j*4,h=120+seed(j)*45
   const dx=base-x
   const bend=clamp(1-Math.abs(dx)/92)*Math.sign(dx)*46
   const tip=mix(base+10*breeze(clock,base)+bend,px-6,hand)
   const top=774-h+Math.abs(bend)*.81
   thread('#92812c',2.4,base,774,base,top+67,tip,top)
   polygon('#909035',base,762,base+24+12*Math.sin(j),top+44,base+4,722)
   if(j%3>=f.done[i]+(working&&p>.55?1:0)){
    thread('#a6591c',6,tip,top,tip+16,top-17,tip+26,top+11)
    thread('#ffca50',4,tip,top-1,tip+16,top-18,tip+26,top+10)
   }
  }
  if(working&&p>.42&&p<.94){
   g.fillStyle='#ffe38b'
   for(let j=0;j<28;j++){
    const t=(p-.42-seed(j)*.23)/.28
    if(t>0&&t<1)g.fillRect(px-15-28*t+seed(j+9)*12,605+35*t*t,3,6)
   }
  }
 }
 if(!f.bug||a?.id==='bug'){
  const u=a?.id==='bug'?p:0
  const flight=f.bug==='miss'?ramp(u,.18,.53):ramp(u,.73,1)
  const hair=f.bug==='miss',leave=hair?ramp(u,.7,1):0
  const bugX=454+(hair?6:153)*flight+128*leave,bugY=674-(hair?113:132)*flight-83*arc(flight)-108*leave
  thread('#634b1c',2,454,756,447,722,454,679)
  polygon('#738625',428,669,455,674,471,669,453,680)
  thread('#345b20',5,bugX-11,bugY,bugX,bugY-5,bugX+8,bugY)
  thread('#bcd43a',2,bugX-12,bugY+6,bugX-5,bugY-11,bugX+4,bugY)
 }
 if(a?.id==='water'&&p>.45){
  const up=ramp(p,.45,.93);gourd(mix(302,318,up),mix(746,628,up),-.14)
 }else if(a?.id==='giveWater'&&clock>=a.start+a.approach){
  const give=ramp(p,0,.22),sip=ramp(p,.23,.34)*(1-ramp(p,.46,.59)),back=ramp(p,.58,.73),drink=ramp(p,.71,.76)*(1-ramp(p,.79,.84))
  gourd(x+32+42*(give-back)+46*sip+11*drink,628-26*(give-back)-77*sip-81*drink+144*ramp(p,.83,.92),1.29*sip-1.27*drink)
 }else if(f.water)gourd(x+heading*32,628-hop,-heading*.16)
 g.restore()
}
