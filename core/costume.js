// Garment panels and hands in joint-local coordinates. Keep the weave anchored
// to the garment as the shoulder turns and the weight moves between feet.
function thread(color,width,x,y,cx,cy,ex,ey){
 g.strokeStyle=color;g.lineWidth=width;g.beginPath()
 g.moveTo(x,y);g.quadraticCurveTo(cx,cy,ex,ey);g.stroke()
}
function clothPanel(old,x,y,w,h){
 g.save();g.clip()
 g.fillStyle=old?'#422b24':'#222734';g.fillRect(x,y,w,h)
 part([918,179,228,290],x,y,w,h)
 g.fillStyle=old?'#582a1e60':'#0e20386b';g.fillRect(x,y,w,h)
 const fold=g.createLinearGradient(x,0,x+w,0)
 for(const [at,c] of [[0,'#e39b5159'],[.22,'#23181640'],[.5,'#00000000'],[.8,'#150e125f'],[1,'#ba7c4439']])fold.addColorStop(at,c)
 g.fillStyle=fold;g.fillRect(x,y,w,h);g.restore()
}
function grownShirt(old,beat=clock){
 const w=old?32:35,h=old?97:104
 const hem=9+1.8*Math.sin(beat-.45),side=2*Math.sin(beat+.25)
 g.save();g.lineCap='round'
 g.beginPath();g.moveTo(-w+side,hem)
 g.bezierCurveTo(-w+10,-36,-w-8,-h+8,-13,-h)
 g.quadraticCurveTo(3,-h+13,17,-h+3)
 g.bezierCurveTo(w+9,-h+15,w-13,-32,w+side,hem-4)
 g.quadraticCurveTo(1,hem+4,-w+side,hem);g.closePath()
 clothPanel(old,-w-5,-h-1,2*w+10,h+20)
 thread('#e09853a8',1.6,-w+side,hem,-w+22,-45,-w+9,-74)
 thread('#130f1677',4,-19,-57,-14,-38,12,-27)
 thread('#d89b6239',2,-19,-51,-8,-36,15,-25)
 thread('#180f1477',3,21,-43,9,-25,-16,-18)
 thread('#9e4b2e',3,-12,-h+1,4,-h+14,17,-h+4)
 if(old){
  for(const [dx,c,b] of [[0,'#241819',10],[0,'#ab4f27',6],[1,'#e99d52',1.6]])
   thread(c,b,14+dx,-h+13,24+dx,-63,22+dx,-12)
  for(let i=0;i<6;i++)thread('#f6b970',1.5,18,-77+i*10,21,-75+i*10,24,-77+i*10)
 }
 for(const [dy,c,b] of [[-6,'#281d1c',8],[-6,old?'#b44b25':'#974829',6],[-4,'#e79952',1.6],[-9,'#ec9955',1.3]])
  thread(c,b,-w+side+3,hem+dy,2,hem+dy+3,w+side-3,hem+dy-4)
 if(old)thread('#2b1a19',5,-26,-12,0,-9,28,-14)
 for(let i=-24;i<25;i+=6){
  const y=hem-6-(i+25)*.04
  thread('#f7b968',1.1,i-2,y+1,i,y-3,i+2,y+1)
 }
 g.restore()
}
function wovenBelt(sway){
 g.save();g.lineCap='round'
 for(const [dy,c,size] of [[0,'#251b21',10],[0,'#ae4a25',7],[2,'#e08740',1.4],[-3,'#e7a858',1.1]])
  thread(c,size,-23,dy,0,dy+3+sway,22,dy-4)
 for(let i=-18;i<=18;i+=6){
  const y=-i*.08+sway*.4
  thread('#f3b871',1.3,i-2,y,i,y-3,i+2,y)
 }
 g.restore()
}
function sleeve(rig,sx,sy,kx,ky){
 const old=rig===grown.elder,w=rig.width*(old?14:13),end=old?32:24
 segment(sx,sy,kx,ky,()=>{
  g.beginPath();g.moveTo(-w,end)
  g.bezierCurveTo(-w-3,3,-w,-14,0,-14)
  g.bezierCurveTo(w,-14,w+1,-2,w,end-2)
  g.quadraticCurveTo(0,end-6,-w,end);g.closePath()
  clothPanel(old,-w-4,-15,w*2+8,end+17)
  thread('#e79a4da1',1.6,-w,end-3,-w-4,-13,1,-14)
  thread('#18131b88',2.4,-w+4,end-9,0,end-14,w-4,end-10)
  for(const [offset,c,b] of [[-1,'#35211a',5],[-2,'#b95930',4],[0,'#eaa14e',1.3]])
   thread(c,b,-w+1,end+offset,0,end-6+offset,w-1,end-2+offset)
 })
}
// A tapered skin contour overlaps at the elbow. Paint both outlines before
// either highlight, so the joint has no cut across the flexing surface.
function skinLink(x,y,ex,ey,a,b,c){
 segment(x,y,ex,ey,l=>{
  if(c!=='#60331f'){
   const tone=g.createLinearGradient(-a,0,a,0)
   tone.addColorStop(0,'#e59853');tone.addColorStop(.38,c);tone.addColorStop(.85,c);tone.addColorStop(1,'#834428')
   g.fillStyle=tone
  }else g.fillStyle=c
  g.beginPath();g.moveTo(-a,0)
  g.quadraticCurveTo(-a-1,l*.42,-b,l);g.arc(0,l,b,Math.PI,0,true)
  g.quadraticCurveTo(a+1,l*.32,a,0);g.arc(0,0,a,0,-Math.PI,true);g.fill()
  if(c!=='#60331f'){
   g.save();g.clip();g.globalAlpha*=.33
   part([583,122,67,289],-a,-a,2*a,l+a+b);g.restore()
  }
 })
}
function paintedArm(rig,sx,sy,kx,ky,hx,hy,pose){
 const old=rig===grown.elder,w=rig.width
 const skin=old?'#a36139':'#b96f42',edge='#60331f',light=old?'#cc8853':'#df965b'
 const angle=Math.atan2(hy-ky,hx-kx)
 const wx=hx-7*Math.cos(angle),wy=hy-7*Math.sin(angle)
 g.lineCap='round'
 for(const [extra,c] of [[1.25,edge],[0,skin]]){
  skinLink(sx,sy,kx,ky,8.7*w+extra,6.4*w+extra,c)
  skinLink(kx,ky,wx,wy,6.4*w+extra,4.6*w+extra,c)
 }
 const shade=g.createRadialGradient(kx,ky,0,kx,ky,7*w)
 shade.addColorStop(0,skin);shade.addColorStop(.6,skin+'d0');shade.addColorStop(1,skin+'00')
 g.fillStyle=shade;g.fillRect(kx-7*w,ky-7*w,14*w,14*w)
 segment(kx,ky,wx,wy,l=>{
  thread('#ffbd7577',1.5,-4,2,-6,l*.26,-3,l-2)
  thread('#70382288',1.9,4,1,6,l*.4,3,l-3)
  if(old)thread('#693b2e8a',1.1,-3,l-5,0,l-3,3,l-5)
 })
 segment(sx,sy,kx,ky,l=>thread('#ffc37880',1.6,-6,12,-8,l*.68,-4,l-2))
 if(rig!==grown.woman)sleeve(rig,sx,sy,kx,ky)
 g.fillStyle=skin;g.beginPath();g.arc(wx,wy,4.3*w,0,tau);g.fill()
 g.save();g.translate(hx,hy)
 if(pose?.kind==='pestle'){
  // Palm behind the wood, curled fingers across the front, thumb opposed.
  g.rotate(pose.tilt)
  g.fillStyle=skin;g.beginPath();g.ellipse(-3,0,9,9,0,0,tau);g.fill()
  const wood=g.createLinearGradient(-6,0,6,0)
  for(const [n,c] of [[0,'#472419'],[.3,'#a06232'],[.55,'#91532a'],[1,'#49261a']])wood.addColorStop(n,c)
  g.fillStyle=wood;g.fillRect(-6,-96,12,189)
  for(const end of [-95,65]){
   g.fillStyle='#69391e';g.fillRect(-9,end,18,31)
   g.fillStyle='#ba7741';g.fillRect(-7,end,3,30)
  }
  for(let i=0;i<4;i++){
   const y=5.8-i*3.7
   thread(edge,4.8,-8,y,-1,y-1,5-i*.4,y+1)
   thread(i===3?light:skin,3,-8,y,-1,y-1,5-i*.4,y+1)
  }
  thread(skin,6,-10,0,-7,1,-4,1)
  thread(edge,5,-8,1,-6,-6,0,-9);thread(light,3.3,-8,1,-6,-6,0,-9)
 }else if(pose?.kind==='support'){
  g.rotate(pose.tilt)
  g.fillStyle=skin;g.beginPath();g.ellipse(3,-2,8,5,-.2,0,tau);g.fill()
  for(const [b,c] of [[11,edge],[9.7,skin]]){
   thread(c,b,-4,-4,-4,5,6,2)
   thread(c,b*.56,4,2,12,0,14,-6)
  }
  thread(skin,8,-5,-7,-5,-3,-3,0);thread(light,3,-6,-3,-1,-3,2,-10)
  thread(light,2,1,2,9,1,12,-4)
  thread(edge,1.3,7,3,12,1,14,-3)
 }else{
  g.rotate(angle)
  for(const [b,c] of [[10,edge],[8,skin]]){
   thread(c,b,-5,0,0,-1,6,1)
   thread(c,b*.55,-3,-2,0,-6,4,-5)
  }
  thread(skin,7.8,-8,0,-4,0,0,0);thread(light,1.5,-5,-3,2,-3,7,-1)
  thread(edge,1,3,1,7,2,9,1)
 }
 g.restore()
}
