// World coordinates, in pixels at the original 1672px width.
function breeze(t,u){
 return .64*wind(t,u)+.40*Math.sin(2.35*t-u*.014)+.16*Math.sin(4.3*t-u*.022)
}
const fract=n=>n-Math.floor(n)
const seed=i=>fract(Math.sin(i*57.439)*45231.33)
function branches(t,camera,field){
 const end=field?1672:3344
 for(let i=0;i<36;i++){
  const base=seed(i+11)*end
  if(base<camera-180||base>camera+1830)continue
  if(field&&base>730&&base<1350)continue
  const len=55+seed(i+86)*176
  const dir=base%1672<836?1:-1
  g.save();g.translate(base-camera,-12)
  g.rotate(-dir*(.28+seed(i)*.82)+.118*breeze(t,base))
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(5,len*.65,21,len)
  g.strokeStyle=field?'#393624':'#23382c';g.lineWidth=3;g.stroke()
  for(let j=0;j<11;j++){
   const f=.15+j*.077,side=j%2?1:-1
   const r=28+seed(i*5+j)*40
   g.save();g.translate(19*f*f,len*f)
   g.rotate(side*(.89-f*.56)+breeze(t,base+f*120)*.18)
   g.fillStyle=field?['#383d1d','#515327','#293725','#74712a'][j%4]:['#193831','#244739','#304b32'][j%3]
   g.beginPath();g.moveTo(0,0)
   const w=field?12:8
   g.bezierCurveTo(-w,r*.22,-w,r*.65,5,r)
   g.quadraticCurveTo(w*1.6,r*.38,0,0);g.fill()
   if(j%3===0){g.strokeStyle='#ffc86185';g.lineWidth=1.3;g.stroke()}
   g.restore()
  }
  g.restore()
 }
}
function sunPools(field){
 if(field)return [[130,620,370]]
 return [[246,654,325],[3098,2690,325],[1390,1120,180],[1954,2224,180]]
}
function lightShafts(t,camera,field){
 g.save()
 g.globalCompositeOperation='lighter'
 for(const [origin,end,r] of sunPools(field)){
  const cx=origin-camera,foot=end-camera
  if(Math.max(cx,foot)<-r||Math.min(cx,foot)>1672+r)continue
  const drift=breeze(t,end)
  const rays=g.createLinearGradient(cx,65,foot,803)
  rays.addColorStop(0,'#ffdd89b5');rays.addColorStop(.42,'#ffca653b');rays.addColorStop(1,'#ffb84a00')
  for(let j=-5;j<=5;j++){
   const u=cx+j*12,y=field?103:48
   const k=foot+j*r*.18+drift*33+13*Math.sin(t+j)
   g.globalAlpha=clamp(.17+.14*Math.sin(1.7*t+j*5)+.08*drift)
   g.fillStyle=rays;g.beginPath();g.moveTo(u,y);g.lineTo(u+11,y)
   g.lineTo(k+41+19*Math.sin(j*13),837);g.lineTo(k-32,837);g.fill()
  }
  for(let j=0;j<37;j++){
   const px=foot+(seed(j+3)-.5)*r*1.7+drift*35+9*Math.cos(t+j)
   g.globalAlpha=.23+.19*Math.sin(t*2.1+j)
   g.save();g.translate(px,752+seed(j+40)*70);g.scale(1,.18)
   glow(0,0,16+seed(j*7)*47,'#ffd974ba');g.restore()
  }
 }
 g.restore()
}
// One harvest cycle consists of a reach, a pull and the return of the sheaf.
function harvester(x,y,scale,dir,t,offset,greets){
 const u=(t/(4.8+offset)+offset)%1
 const down=ramp(u,.05,.40)*(1-ramp(u,.50,.83))
 const pull=ramp(u,.39,.66)*(1-ramp(u,.78,.99))*(1-tale.alert)
 const bend=mix(.25,1.06,down)*(1-greets)*(1-tale.alert)-tale.alert*.14
 g.save();g.translate(x,y);g.scale(scale*dir,scale)
 function piece(sx,sy,w,h,dx,dy,dw,dh){
  g.drawImage(art.harvest,sx,sy,w,h,dx,dy,dw,dh)
 }
 polygon('#30232a',-19,-6,16,-6,26,49,-26,49)
 g.rotate(bend)
 function reach(near){
  const salute=near?greets:0
  g.save();g.translate(near?-4:6,-46)
  const angle=mix(-.51+down*.9+pull*.45+(near?.16:-.18),-1.58,salute)
  g.rotate(angle-bend)
  piece(218,675,202,483,-9,-9,18,48)
  g.translate(-1,33)
  g.rotate(mix(-.82-pull*.78+.24*down,-.93+.24*Math.sin(t*9),salute))
  if(near&&pull>.01&&salute<.1){
   g.save();g.translate(1,36);g.rotate(.3-angle+pull*.28);g.scale(pull,pull)
   g.fillStyle='#f2bc50'
   for(let j=0;j<10;j++)g.fillRect(13*seed(j)-6,26*((u*4+seed(j+8))%1),2,4)
   g.restore()
  }
  g.rotate(.55)
  piece(720,741,350,460,-5,-4,32,42)
  g.restore()
 }
 reach(false)
 piece(735,52,356,573,-24,-65,46,75)
 g.save();g.translate(-3,-59);g.rotate(-bend*.61+.09*Math.sin(t*2+offset))
 piece(90,92,438,455,-26,-37,49,49);g.restore()
 reach(true)
 g.restore()
}
function grainRow(t,start,end,row){
 const dark=row===1
 for(let i=start;i<end;i+=dark?8:12){
  const n=seed(i+row*446),u=i+n*5
  const y=(dark?746:716)-seed(i+99)*13
  const h=(dark?24:57)+n*(dark?44:58)+(i-720)*.029
  const sway=breeze(t,i)*h*.185
  const k=u+sway+10,s=y-h+Math.abs(sway)*.13
  g.beginPath();g.moveTo(u,y);g.quadraticCurveTo(u+sway*.21,y-h*.67,k,s)
  g.lineWidth=2;g.strokeStyle=dark?'#96732d':'#c99032';g.stroke()
  const side=n>.48?1:-1
  polygon(dark?(n<.5?'#495426':'#877329'):'#b59232',u-2,y,k+side*24,s+8,u+2,y-29)
  g.beginPath();g.moveTo(k-2,s+3);g.quadraticCurveTo(k+13,s-17,k+26,s+13)
  g.strokeStyle=dark?'#d3922c':'#ecab37';g.lineWidth=4;g.stroke()
  g.lineWidth=2;g.strokeStyle=dark?'#ffca51':'#ffe598';g.stroke()
  for(let j=0;j<5;j++)g.fillRect(k+4+j*4,s-3+j*j*.64,2,5)
 }
}
function livingField(t){
 const greet=reflex.kind==='wave'?reflex.strength:0
 grainRow(t,225,1430,0)
 harvester(1462,638,1.02,1,tale.fieldTime,.67,0)
 harvester(695,657,1.14,-1,tale.fieldTime,.13,greet)
 grainRow(t,195,1430,1)
}
function butterflyPosition(i,t,field=scene==='wide'){
 const base=field?[468,903,1515][i]:[624,1570,2460][i]
 const u=base+(field?fieldStart:0)-areaOffset()+65*Math.sin(1.65*t+i)
 const dist=Math.abs(x-u)
 const evade=clamp((170-dist)/120)*clamp(Math.abs(v)/300)
 const sign=x>u?-1:1
 return [u+sign*evade*116,567+30*Math.cos(2.15*t+i)-evade*77]
}
function butterflies(t,camera){
 for(const field of [false,true]){
 for(let i=0;i<3;i++){
  let [u,y]=butterflyPosition(i,t,field)
  if(field===(scene==='wide')&&reflex.kind==='butterfly'&&reflex.index===i){
   const f=reflex.strength
   const fly=ramp(reflex.age,1.15,1.95)
   u=mix(u,x+heading*(76+fly*111),f);y=mix(y,579-125*fly,f)
  }
  g.save();g.translate(u+areaOffset()-camera,y);g.rotate(.36*Math.sin(t*4))
  g.scale(.22+Math.abs(Math.sin(t*15+i)),1)
  for(let side of [-1,1]){
   polygon('#48241f',0,0,side*17,-15,side*14,0,side*5,7)
   polygon(i===1?'#fff3c5':'#ffb929',0,0,side*14,-11,side*12,0,side*5,5)
  }
  g.restore()
 }
}

}
// Moving cloud bank clipped to the opening between the bamboo and the ridge.
// The offscreen layers are reusable even when launched from a file URL.
let cloudBank, mistBank, skyBuffer
const skyMasks=[]
function weatherLayers(){
 cloudBank=document.createElement('canvas')
 cloudBank.width=320;cloudBank.height=110
 const c=cloudBank.getContext('2d')
 c.drawImage(art.valley,822,190,320,110,0,0,320,110)
 // Crossfade the ends of adjacent tiles.
 c.globalCompositeOperation='destination-in'
 const fade=c.createLinearGradient(0,0,320,0)
 fade.addColorStop(0,'transparent');fade.addColorStop(.16,'black')
 fade.addColorStop(.84,'black');fade.addColorStop(1,'transparent')
 c.fillStyle=fade;c.fillRect(0,0,320,110)
 const vertical=c.createLinearGradient(0,0,0,110)
 for(const [a,v] of [[0,'transparent'],[.26,'black'],[.69,'black'],[1,'transparent']])vertical.addColorStop(a,v)
 c.fillStyle=vertical;c.fillRect(0,0,320,110)
 skyBuffer=document.createElement('canvas');skyBuffer.width=740;skyBuffer.height=160
 mistBank=document.createElement('canvas')
 mistBank.width=384;mistBank.height=72
 const m=mistBank.getContext('2d')
 for(let i=1;i<=230;i++){
  const x=seed(i)*384,y=35+Math.sin(x/42)*7+(seed(i+604)-.5)*20
  m.save();m.translate(x,y);m.scale(2.7,1)
  const w=5+seed(i+232)*16, haze=m.createRadialGradient(0,0,0,0,0,w)
  haze.addColorStop(0,'#fff8e644');haze.addColorStop(1,'#efffff00')
  m.globalAlpha=Math.sin(Math.PI*x/384)
  m.fillStyle=haze;m.fillRect(-w,-w,w*2,w*2);m.restore()
 }
}
function valleyWeather(t,camera,field){
 if(!cloudBank)weatherLayers()
 g.save()
 if(!field){g.translate(1120-camera,0);g.scale(2224/1672,708/650)}
 const drift=9*t+2*Math.sin(.75*t)-camera*.19
 g.save()
 if(field){g.translate(0,-94);g.scale(1,.99)}
 // Feather the sky into the original painting along the canopy and hilltops.
 const id=Number(field)
 if(!skyMasks[id]){
  const mask=skyMasks[id]=document.createElement('canvas')
  mask.width=740;mask.height=160
  const f=mask.getContext('2d')
  f.translate(-580,-166);f.filter='blur(13px)'
  const edge=field?[[680,272],[925,269],[943,175],[1100,149],[1167,189],[1160,258],[1025,285],[870,305],[766,311]]:
   [[658,282],[792,275],[864,225],[964,191],[1090,207],[1137,262],[1252,287],[1230,310],[1080,292],[926,321],[761,341]]
  for(const [x,y] of edge)f.lineTo(x,y)
  f.closePath();f.fill()
 }
 const sky=skyBuffer.getContext('2d')
 sky.globalCompositeOperation='source-over'
 sky.clearRect(0,0,740,160)
 for(let i=0;i<5;i++){
  const left=300+i*267+((drift%267)+267)%267
  sky.drawImage(cloudBank,left-580,22,320,122)
 }
 sky.globalCompositeOperation='destination-in'
 sky.drawImage(skyMasks[id],0,0)
 g.drawImage(skyBuffer,580,166)
 g.restore()
 for(let i=0;i<11;i++){
  const speed=field?12:9
  const pos=fract(seed(i+92)+(t*(speed+i%4*2)-camera*.12)/1100)
  const y=field?302+i%4*35:381+i%4*24
  const w=235+seed(i+28)*238
  g.globalAlpha=(field?.36:.32)*Math.sin(pos*Math.PI)*(.8+.2*Math.sin(.64*t+i))
  g.drawImage(mistBank,318+pos*1100-w/2,y-43+9*Math.sin(t*.54+i),w,64+24*seed(i+292))
 }
 g.restore()
 // Cloud shadows and a moving veil of dust just above the dirt.
 g.save()
 for(let i=0;i<4;i++){
  const p=fract(i*.25+(t*42-camera*.7)/2600)
  g.save();g.translate(p*2600-460,658+Math.sin(i*9)*95);g.scale(1,.55)
  glow(0,0,480,'#18344935');g.restore()
 }
 for(let i=0;i<5;i++){
  const p=fract(i*.21+(t*31-camera)/2380)
  g.globalAlpha=.09+.05*Math.sin(t+i)
  g.drawImage(mistBank,2380*p-610,680+25*Math.sin(i*19+t*.42),580,88)
 }
 g.restore()
}
