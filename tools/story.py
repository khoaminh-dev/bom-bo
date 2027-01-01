from pathlib import Path
import sys
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page(viewport={'width':1016,'height':572})
 errors=[]
 a.on('pageerror',lambda e:(print(e,flush=True),errors.append(str(e))))
 a.goto(Path('index.html').resolve().as_uri())
 a.wait_for_function("typeof clock!=='undefined'&&clock>.6",timeout=9000)
 a.screenshot(path='docs/start.png')
 a.keyboard.press('e')
 a.wait_for_function("tale.mode==='dream'")
 a.keyboard.press('Escape')
 assert a.evaluate("BomBo.snapshot().status==='paused'")
 a.keyboard.press('Escape')
 a.evaluate("""()=>{window.requestAnimationFrame=()=>{}
 window.tick=()=>{update(1/60);think(1/60);rigTick(1/60)}
 window.seek=(target)=>{
 for(let i=0;i<5500;i++){
 if(eval(target)){paint();publish(true);return [tale.mode,Math.round(x+areaOffset()),load,clock]}
 tick()
 }
 throw Error([target,scene,x,load,tale.mode,clock,status])
 }
 }""")
 a.evaluate('''()=>{
  for(const rig of Object.values(grown)){
   for(let i=0;i<240;i++){
    const phase=i/240,stride=rig.ford,pose=grownGait(rig,phase,stride,true)
    for(const [side,f] of pose.feet.entries()){
     const [kx,ky,ax,ay]=joint2D(0,pose.hip,f.x,f.y,rig.thigh,rig.shin,1)
     if(!(Math.hypot(ax-f.x,ay-f.y)<.01 && Math.abs(Math.hypot(kx,ky-pose.hip)-rig.thigh)<.01 && Math.abs(Math.hypot(kx-ax,ky-ay)-rig.shin)<.01))throw Error('leg reach')
     const u=(phase+(side?0:.5))%1
     if(u<rig.stance && (Math.abs(f.x+stride*u-stride*rig.stance/2)>.001||f.y!==-10))throw Error('sliding foot')
    }
   }
  }
 }''')
 film=None
 harvest='--harvest' in sys.argv
 gift='--gift' in sys.argv
 ford='--ford' in sys.argv
 if '--film' in sys.argv or ford or gift or harvest:
  import subprocess
  film=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','20','-i','-','-an','-pix_fmt','yuv420p','-c:v','libx264','-crf','17','-movflags','+faststart','docs/harvest.mp4' if harvest else 'docs/gift.mp4' if gift else 'docs/ford.mp4' if ford else 'docs/chapter1.mp4'],stdin=subprocess.PIPE)
 frames=0
 def clip(seconds,river=False,exchange=False,field=False):
  global frames
  if film and (not harvest or field) and (not ford or river) and (not gift or exchange):
   for frame in range(round(seconds*20)):
    a.evaluate("""()=>{for(let i=0;i<3;i++)tick();paint();publish(true)}""")
    frames+=1
    film.stdin.write(a.screenshot(type='jpeg',quality=95))
 def step(target,name=None,move=''):
  if move:a.evaluate(move)
  print(a.evaluate("s=>seek(s)",target),flush=True)
  if name:a.screenshot(path='docs/'+name+'.png')
 step('tale.age>1.65')
 clip(3)
 step('tale.age>4.7','shoulders')
 step('tale.age>7.5','father')
 clip(1.8)
 step('tale.age>9.4','handover')
 step("!talking()&&fade===0",'wake')
 step("nearBaby()",None,"input('left')")
 step("tale.age>.85",'baby',"clear();input('use')")
 step("!talking()")
 step('x>812','grandpa',"input('right')")
 step("tale.mode==='gift'&&tale.age>2.3",None,"clear();input('use')")
 if gift:clip(2.2,exchange=True)
 step("tale.mode==='gift'&&tale.age>4.5",'gift')
 if gift:clip(1.3,exchange=True)
 step('tale.age>5.84','receive')
 if gift:clip(.9,exchange=True)
 step('tale.age>6.78','lift')
 if gift:clip(.9,exchange=True)
 step('tale.age>7.7','wear')
 if gift:clip(1.15,exchange=True)
 step("load===0&&!action")
 step("x+areaOffset()>295",'hello',"input('skip');input('right')")
 step("x+areaOffset()>380",'village')
 step('x+areaOffset()>1000','yard')
 step('x+areaOffset()>1270','catch')
 step("greetingTime()>1.2",'march')
 step("tale.mode==='field'&&tale.age>1",'friend')
 step("tale.farm.stage==='birds'",None,"clear()")
 a.evaluate("input('run');input('right')")
 clip(.52,field=True)
 step('x>=638')
 a.evaluate("clear();input('use');input('use',false)")
 clip(.45,field=True)
 step("clock-tale.farm.clap>.46",'birds')
 clip(.85,field=True)
 a.evaluate("input('right');input('run')")
 clip(1.68,field=True)
 step("tale.farm.stage==='drop'")
 step('x<=454',None,"clear();input('left');input('run')")
 step("action?.progress>.49",'bug',"clear();input('use')")
 step("!action")
 step('x>=995',None,"clear();input('right');input('run')")
 step("tale.farm.stage==='work'",None,"clear();input('use')")
 for i,pos in [(1,845),(0,630),(2,1260)]:
  step('x'+('>=' if i==2 else '<=')+str(pos),None,"clear();input('"+('right' if i==2 else 'left')+"')")
  step('action?.progress>.46','strip' if i==1 else None,"clear();input('use')")
  if i==1:clip(2.3,field=True)
  step(f'!action&&tale.farm.done[{i}]===3')
 step('x<=302',None,"clear();input('left');input('run')")
 step('tale.farm.water',None,"clear();input('use')")
 step('x>=1010',None,"clear();input('right')")
 a.evaluate("clear();input('use')")
 clip(2.34,field=True)
 step('action?.progress>.4','water')
 clip(3.45,field=True)
 step('tale.farm.drank')
 step("tale.mode==='plane'&&tale.age>1",None,"clear();input('use')")
 engine_ms=round(1000*(frames/20+3-a.evaluate("tale.age")))
 clip(6.9,field=True)
 step('tale.age>7.97','flock')
 clip(1.68,field=True)
 step('tale.age>9.73','sleeve')
 clip(5.35,field=True)
 step('tale.age>15.2','plane')
 clip(9.92,field=True)
 step('tale.age>25.24','pour')
 clip(4.8,field=True)
 step("load===2&&!action&&!talking()")
 step("tale.mode==='ashes'&&tale.age>1",'ashes',"input('left')")
 step("scene==='home'&&snapshot().near",'back')
 step("tale.mode==='memory'&&tale.age>8",'memory',"clear();input('use')")
 clip(3.45,True)
 step('tale.age>11.5','stream')
 if ford:clip(1.05,True)
 step('tale.age>12.58','ford')
 # Magnify the same two contacts at opposite phases.
 for frame,offset in enumerate([0,.72]):
  a.evaluate('''dt=>{
   canvas.width=1664;canvas.height=936
   g.setTransform(1.88,0,0,1.88,-395-dt*139,-651)
   crossing(tale.age-5.15+dt)
  }''',offset)
  a.screenshot(path='docs/grip'+str(frame)+'.png')
 a.evaluate('()=>{canvas.width=832;canvas.height=468;paint()}')
 clip(3.8,True)
 step("!talking()&&tale.stored",'family')
 step('snapshot().near',None,"input('left')")
 step("tale.mode==='supper'&&tale.age>15.2",None,"clear();input('use')")
 clip(1.8)
 step('tale.age>17.05','supper')
 clip(1.45)
 step('tale.age>18.56','bite')
 clip(1.35)
 if film:
  film.stdin.close()
  assert film.wait()==0
  if harvest:
   subprocess.run(['ffmpeg','-loglevel','error','-y','-i','docs/harvest.mp4','-i','docs/flyby.wav','-af',f'adelay={engine_ms}:all=1,apad','-shortest','-c:v','copy','-c:a','aac','-movflags','+faststart','docs/field-preview.mp4'],check=True)
 step('tale.called')
 assert a.evaluate('snapshot().canRun && snapshot().canJump && snapshot().canSkip')
 step("status==='complete'",'end',"input('right')")
 a.keyboard.press('e')
 assert a.evaluate("tale.mode==='start' && load===-1")
 a.keyboard.press('e');a.keyboard.press('e')
 assert a.evaluate("tale.mode==='road' && !tale.stored")
 a.evaluate("""()=>{
 for(const start of [805,928,1050]){
  BomBo.restart();advanceBeat();advanceBeat(true)
  x=start;interact()
  for(let i=0; i<480 && load<0; i++){
   if(i%5===0)input('use')
   tick()
   if(tale.mode==='gift'&&x!==giftSpot)throw Error('misaligned')
  }
  if(load!==0||!tale.gift||action||talking()||objective()[0]!=='arrival')throw Error('gift failed')
 }
 BomBo.restart()
 }""")
 assert not errors,errors
 print('PASS')
 b.close()

