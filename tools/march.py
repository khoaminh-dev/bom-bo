from pathlib import Path
import sys
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page(viewport={'width':1152,'height':648})
 errors=[]
 a.on('pageerror',lambda e:(print(e,flush=True),errors.append(str(e))))
 a.goto(Path("march.html").resolve().as_uri())
 a.wait_for_function("typeof meeting!=='undefined'&&clock>.05",timeout=12000)
 a.evaluate("BomBo.pause();document.querySelector('#ui').hidden=true")
 for t,name in [(.5,'first'),(1.21,'march'),(2.84,'past'),(5,'later'),(7.35,'tail')]:
  print(a.evaluate("""n=>{while(greetingTime()<n&&clock<14){update(1/60);think(1/60);rigTick(1/60)}paint();return [x,v,clock,meeting]}""",t),flush=True)
  if name in ('march','later','tail'):a.screenshot(path='docs/'+name+'.png')
  if name=='first':assert a.evaluate('meeting.reply===0 && meeting.look>.5 && v<50')
  if name=='march':assert a.evaluate('meeting.reply>.95')
  if name=='past':assert a.evaluate('v>300 && !meeting.reply')
 a.keyboard.press('r')
 a.wait_for_function("meeting.auto && !meeting.active && BomBo.snapshot().status==='playing'")
 a.goto(Path('index.html').resolve().as_uri())
 a.add_script_tag(path='tools/field-route.js')
 a.wait_for_function("BomBo.snapshot().status==='playing'")
 for mode in ('walk','run','skip','stop'):
  result=a.evaluate('''mode=>{
   BomBo.restart();advanceBeat();advanceBeat(true)
   function tick(){update(1/60);think(1/60);rigTick(1/60)}
   function until(test){for(let i=0;i<5200;i++){if(test())return;tick()}throw Error('timeout '+scene+' '+x+' '+objective()[0])}
   function visit(key){
    inputs.add(key);until(()=>snapshot().near&&!talking());clear();interact()
    until(()=>!action&&!talking())
   }
   visit('right')
   inputs.add('right');inputs.add(mode)
   until(()=>meeting.active)
   if(mode==='stop')clear()
   until(()=>greetingTime()>=1.2);paint()
   const reply=meeting.reply, speed=v
   until(()=>greetingTime()>3.3)
   const after=v
   playFarm();paint()
   const previous=meeting.distance
   visit('left')
   if(previous!==meeting.distance||meeting.reply)throw Error('repeat')
   visit('left');inputs.add('right');until(()=>status==='complete')
   return [reply,speed,after,snapshot().status]
  }''',mode)
  print(mode,result,flush=True)
  assert result[0]>.95 and result[1]<50 and result[3]=='complete'
  assert result[2]==0 if mode=='stop' else result[2]>190
 assert not errors
 b.close()

