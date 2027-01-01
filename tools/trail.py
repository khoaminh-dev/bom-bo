from pathlib import Path
import sys
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page(viewport={'width':1080,'height':608})
 errors=[]
 a.on('pageerror',lambda e:(print(e,flush=True),errors.append(str(e))))
 a.goto(Path('index.html').resolve().as_uri())
 a.add_script_tag(path='tools/field-route.js')
 a.wait_for_function("typeof clock!=='undefined'&&clock>.55",timeout=9000)
 a.evaluate("""()=>{window.requestAnimationFrame=()=>{};document.querySelector('#ui').hidden=true
 advanceBeat();advanceBeat(true);fade=0;window.go=(target,dir)=>{
 inputs.clear();inputs.add(dir>0?'right':'left');inputs.add('run')
 let u=x+areaOffset(), count=0
 while((target-u)*dir>0 && count++<4000){
  const before=cam+areaOffset(),area=scene
  update(1/60);think(1/60);rigTick(1/60)
  if(Math.abs(before-cam-areaOffset())>19||fade>0||Math.abs(x+areaOffset()-u)>12)throw Error('cut '+u)
  if(area!==scene && (!v || action))throw Error('stop')
  u=x+areaOffset()
 }
 if(count>=4000)throw Error('stuck '+u)
 paint();return [scene,u,cam+areaOffset(),load]
 }
 window.pick=()=>{BomBo.resume();clear();interact();if(!action&&!talking())throw Error('too far');while(action||talking()){update(1/60)}}
 }""")
 for u,dir,name,pick in [(-470,1,'room',1),(-30,1,'door',0),(270,1,'out',0),(3030,1,'edge',0),(3500,1,'arrival',0),(3090,-1,'back',0),(5,-1,'threshold',0),(-638,-1,'',1),(-868,-1,'',1),(-52,1,'',0)]:
  print(a.evaluate('([u,d])=>go(u,d)',[u,dir]),flush=True)
  if name:a.screenshot(path='docs/'+name+'.png')
  if u==3500:a.evaluate('playFarm()')
  if pick:a.evaluate('pick()')
 a.evaluate("update(1/60)")
 assert a.evaluate("BomBo.snapshot().status==='complete'") and not errors
 a.evaluate('''()=>{
 BomBo.restart();advanceBeat();advanceBeat(true);fade=0;go(-470,1);pick()
 for(const edge of [0,fieldStart]){
  go(edge-100,1);inputs.delete('run');inputs.add('skip')
  input('jump')
  for(let i=0;i<36;i++){update(1/60);think(1/60);rigTick(1/60)}
  if(x+areaOffset()<edge||hop<=0||fade||skip<.85)throw Error('jump lost')
  go(edge-120,-1)
  if(x+areaOffset()>=edge||fade)throw Error('reverse')
 }
 }''')
 print('PASS: jumps, reverse, return, no cuts')
 b.close()

