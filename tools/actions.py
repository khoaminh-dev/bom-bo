from pathlib import Path
import sys
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page(viewport={'width':1250,'height':960})
 a.on('pageerror',lambda e:print(e))
 a.goto(Path('index.html').resolve().as_uri())
 a.wait_for_function("typeof tale!=='undefined' && BomBo.snapshot().status==='playing'")
 a.keyboard.press('e');a.keyboard.press('e')
 a.wait_for_function('clock>.6',timeout=6000)
 a.evaluate("""()=>{
 BomBo.pause();document.querySelector('#stage').style.overflow='visible'
 canvas.width=1250;canvas.height=960
 g.resetTransform();g.fillStyle='#f1ce92';g.fillRect(0,0,1250,960)
 for(let j=0;j<3;j++)for(let i=0;i<5;i++){
  const progress=[.01,.30,.5,.70,.96][i],id=['basket','rice','store'][j]
  g.save();g.translate(108+250*i,305+320*j)
  g.fillStyle='#9b5534';g.fillRect(-100,0,234,2)
  hero(0,0,0,[-1,0,2][j],0,0,0,0,{id,progress});g.restore()
 }
 document.querySelector('#ui').hidden=true
}""")
 a.locator('canvas').screenshot(path='docs/actions.png')
 b.close()

