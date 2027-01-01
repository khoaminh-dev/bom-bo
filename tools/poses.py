from pathlib import Path
import sys
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page(viewport={'width':1248,'height':702})
 a.on('pageerror',lambda e:print(e))
 a.goto(Path('index.html').resolve().as_uri())
 a.wait_for_function("typeof tale!=='undefined' && BomBo.snapshot().status==='playing'")
 a.keyboard.press('e');a.keyboard.press('e')
 a.wait_for_function('clock>.6',timeout=6000)
 a.evaluate("""()=>{
 BomBo.pause()
 canvas.width=1248;canvas.height=702
 g.resetTransform();g.fillStyle='#f1ce92';g.fillRect(0,0,1248,702)
 for(let i=0;i<12;i++){
  const phase=i/12
  g.save();g.translate(99+208*(i%6),323+342*Math.floor(i/6))
  g.fillStyle='#9b5534';g.fillRect(-100,0,200,2)
  g.translate(0,-skipHeight(phase*2%1))
  hero(phase,1,0,i<6?-1:1,1,0,0,0);g.restore()
 }
 document.querySelector('#ui').hidden=true
}""")
 a.screenshot(path='docs/poses.png')
 b.close()
