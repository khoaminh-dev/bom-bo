// Individual gestures follow the active line, including a short reply delay for listeners.
function lineAct(role){
 const q=tale, l=talking()?lines[q.mode][q.part]:null
 const name={boy:'Cậu bé',father:'Cha',elder:'Ông ngoại',girl:'Bạn',mother:'Mẹ',granny:'Bà'}[role]
 const side=!l&&clock<q.until?q.aside:null
 const line=l||side, age=l?q.elapsed:side?side[0]-(q.until-clock):0
 const active=!!line&&line[1]===name
 const length=line?line[0]:2
 const p=clamp(age/length)
 const pulse=(a,b,c)=>ramp(p,a,b)*(1-ramp(p,b,c))
 const stress=active?(pulse(.04,.28,.62)+.6*pulse(.56,.72,.98)):0
 const listen=line&&!active&&line[1]?pulse(.28,.5,.81):0
 const voice=active?ramp(p,0,.07)*(1-ramp(p,.87,1)):0
 const jaw=voice*clamp(.4+.44*Math.sin(age*24)+.32*Math.sin(age*13+.3))
 const serious=['plane','ashes','memory'].includes(q.mode)||(side&&lines.rice.slice(2,5).some(row=>row[2]===side[2]))
 const joy=q.mode==='tease'||q.mode==='dream'&&q.part<4||q.mode==='field'||side&&side[2]===lines.rice[5][2]
 return {active,stress,jaw,serious,joy,listen,voice,nod:(serious?.065:-.062)*stress+.095*listen}
}
function faceDetail(role,ex,ey,mx,my,r=1){
 const a=lineAct(role)
 const cycle=(clock+{boy:.75,girl:1.76,mother:2.2,elder:.22,father:1.09,granny:2.8}[role])%3.89
 g.save()
 g.lineCap='round'
 if(cycle<.135){
  g.fillStyle='#bb7245'
  g.beginPath();g.ellipse(ex,ey,2.55*r,1.92*r,0,0,tau);g.fill()
  g.strokeStyle='#4b281c';g.lineWidth=1.05*r
  g.beginPath();g.moveTo(ex-2*r,ey);g.lineTo(ex+1.5*r,ey+.5*r);g.stroke()
 }
 if(a.serious||a.stress>.1){
  const h=ey-r*(4+1.4*a.stress)
  g.strokeStyle='#432318';g.lineWidth=1.25*r
  g.beginPath();g.moveTo(ex-3*r,h+1);g.lineTo(ex+1.3*r,h+(a.serious?1.2:-.4));g.stroke()
 }
 if(a.active||a.joy||a.serious||tale.mode==='supper'){
  g.translate(mx,my);g.scale(r,r)
  if((a.serious||tale.mode==='supper')&&(role==='girl'||role==='mother')){
   g.fillStyle='#bd7447';g.beginPath();g.ellipse(-1,0,4,2.65,0,0,tau);g.fill()
  }
  g.fillStyle='#682c21';g.strokeStyle='#56211a';g.lineWidth=.97
  g.beginPath();g.moveTo(-3,a.joy?-1:0)
  g.quadraticCurveTo(-.2,(a.serious?-.7:.45)+3*a.jaw,1.55,0)
  g.lineTo(-.35,-.53*a.jaw);g.fill();g.stroke()
 }
 g.restore()
}
function eyeLine(dx,dy){
 return Math.max(-.38,Math.min(.36,Math.atan2(dy,Math.max(52,Math.abs(dx)))))
}
function elderHead(angle){
 g.save();g.translate(1,-82);g.rotate(angle);fitPortrait('elder')
 g.beginPath();g.moveTo(-30,-57);g.lineTo(31,-57);g.lineTo(31,-9);g.lineTo(17,-2);g.lineTo(7,9);g.lineTo(-21,3);g.closePath();g.clip()
 sprite([147,14,156,159],-29,-54,59,60)
 faceDetail('elder',15,-22,19,-10)
 g.restore()
}
function elderAtBench(gx,exchange){
 const q=tale,a=lineAct('elder')
 const show=q.mode==='gift'||q.mode==='memory'
 const reach=exchange?.reach||0
 const work=!q.stored&&(!show||q.age<3)
 const focus=show?1-ramp(reach,.2,.98):0
 // Preserve the seated figure's own lap, shoulder width and folded legs.
 const lift=focus*(-.46+a.nod)+.03*Math.sin(clock*2.4)
 const lean=(work?.018*Math.sin(clock*5):0)+.19*reach-.045*focus+.018*a.stress+.009*Math.sin(clock*2)
 g.save();g.translate(gx,653);shade(0,2,142,11)
 if(exchange&&reach>0){
  const sx=40+23*reach,sy=-147+10*reach
  g.save();g.translate(sx,sy);g.scale(1.37,1.37);g.translate(0,81)
  const tx=(mix(exchange.palmX,gx+56,exchange.release)-gx-sx)/1.37
  const ty=(mix(exchange.palmY,572,exchange.release)-653-sy)/1.37-81
  grownArm(grown.elder,true,.1,.9,0,[tx,ty,1])
  g.restore()
 }
 g.scale(.65,.65);g.translate(-221,-411)
 function slice(points){
  g.save();g.beginPath()
  for(const [x,y] of points)g.lineTo(x,y)
  g.closePath();g.clip()
  sprite([12,5,406,410],12,5,406,410);g.restore()
 }
 slice([[10,288],[418,288],[418,416],[10,416]])
 g.translate(206,298);g.rotate(lean);g.translate(-206,-298)
 slice([[10,0],[151,0],[162,106],[205,132],[242,160],[320,158],[320,0],[418,0],[418,301],[10,301]])
 g.translate(213,124);g.rotate(lift);fitPortrait('elder',0,14);g.translate(-213,-124)
 slice([[145,0],[315,0],[315,161],[242,163],[193,137],[155,108]])
 faceDetail('elder',262,108,271,137,2.2)
 g.restore()
}
function dialogPose(){
 const q=tale,a=lineAct('boy')
 let dx=200,dy=0,extra=0,hand=null
 if(q.mode==='gift'||q.mode==='memory'){
  dx=x-641;dy=478-(740-243*1.39)
  if(q.mode==='gift'&&q.part===1)extra=.19*ramp(q.elapsed,.3,1)
 }else if(q.mode==='rice'||q.mode==='field'){
  dx=q.friend.u-(x+areaOffset());dy=-9
  if(q.mode==='rice'&&q.part===3)extra=.28*(1-ramp(q.elapsed,.6,2.1))
 }else if(q.mode==='ashes'){dx=q.mother.u-(x+areaOffset());dy=-63}
 if(a.active){
  const soft=a.serious||q.mode==='rice'&&q.part===4
  hand=soft?[22,-59,a.stress]:[62,-43-17*a.stress,a.stress]
 }
 if(q.mode==='gift'&&q.age>3.88){
  const p=giftPose(q.age)
  return {kind:'listen',strength:0,exchange:p,angle:mix(eyeLine(dx,dy),.53,p.dip)-.11*Math.sin(p.wear*Math.PI),shift:p.shift,lean:p.lean}
 }
 if(q.mode==='field'&&q.part===1)hand=[30,-64,a.stress]
 if(q.mode==='memory'&&q.part===7)return {kind:'listen',look:0,strength:0}
 return {kind:'listen',strength:a.stress,angle:eyeLine(dx,dy)+extra+a.nod,
  shift:(a.stress-a.listen)*3,lean:.045*a.stress-.022*a.listen,hand}
}
