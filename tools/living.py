from pathlib import Path
import sys
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page(viewport={'width':1200,'height':676})
 errors=[]
 a.on('pageerror',lambda e:errors.append(str(e)))
 a.goto(Path('index.html').resolve().as_uri())
 a.wait_for_function("typeof tale!=='undefined' && BomBo.snapshot().status==='playing'")
 a.keyboard.press('e');a.keyboard.press('e')
 a.wait_for_function('clock>.7',timeout=5000)
 a.keyboard.down('d');a.keyboard.down('Shift')
 a.wait_for_function('run>.85 && skip===0')
 a.keyboard.up('Shift');a.keyboard.down('c')
 a.wait_for_function('skip>.85 && run<.05')
 a.keyboard.up('c');a.keyboard.up('d')
 a.evaluate('BomBo.pause()')
 for key,scene,pos in [('sun','grove',650),('butterfly','grove',520),('wave','wide',650),('look','wide',1390)]:
  result=a.evaluate("""([key,place,pos])=>{
  enter(place,pos,1);load=0;clock=10;fade=0
  if(key==='butterfly')reflex.idle=1
  if(key==='look'){reflex.idle=3;reflex.until.butterfly=99}
  for(let i=0;i<52;i++){update(1/60);think(1/60);rigTick(1/60)}
  paint();document.querySelector('#ui').hidden=true
  return reflex.kind
  }""",[key,scene,pos])
  print(key,result,flush=True)
  a.screenshot(path='docs/'+key+'.png')
  assert result==key
 assert not errors,errors
 b.close()
