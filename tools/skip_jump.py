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
 def wait(js):a.wait_for_function(js,timeout=8000)
 wait('clock>.6')
 a.keyboard.down('c')
 a.keyboard.down('d')
 wait('!guitar.paused && guitar.currentTime>.1 && skip>.88')
 assert a.evaluate("guitar.currentSrc.endsWith('/core/ensemble.wav') && guitar.loop && guitar.duration===61.5")
 a.evaluate('guitar.currentTime=guitar.duration-.22')
 wait('guitar.currentTime<1 && !guitar.paused && !guitar.seeking')
 a.keyboard.up('d')
 a.keyboard.up('c')
 a.keyboard.press('m')
 wait('guitar.paused')
 a.locator('#music').click()
 wait('!guitar.paused')
 a.keyboard.press('Escape')
 wait('guitar.paused')
 a.keyboard.press('Escape')
 wait('!guitar.paused')
 a.keyboard.press('Space')
 wait('hop>85')
 wait('landing>0')
 wait('landing===0')
 print(a.evaluate("""()=>{
 BomBo.pause();document.querySelector('#ui').hidden=true
 enter('grove',350,1);load=0;inputs.add('skip');inputs.add('right')
 const out=document.createElement('canvas')
 out.width=1200;out.height=676
 const ctx=out.getContext('2d')
 let steps=0
 function tick(){update(1/120);think(1/120);rigTick(1/120);steps++}
 function capture(n){paint();ctx.drawImage(canvas,(x-cam)*832/1672-75,165,150,252,n%6*200,Math.floor(n/6)*338,200,338)}
 while(steps<140)tick()
 for(let i=0;i<6;i++){capture(i);for(let j=0;j<10;j++)tick()}
 jumpUntil=clock+.16
 let start=steps,peak=0
 for(const [i,n] of [10,32,59,95,121,145].entries()){
  while(steps<start+n){tick();peak=Math.max(hop,peak)}
  capture(i+6)
 }
 canvas.width=1200;canvas.height=676;g.resetTransform();g.drawImage(out,0,0)
 return [peak,landing,guitar.duration,guitar.loop]
}"""))
 a.screenshot(path='docs/skip-jump.png')
 assert not errors,errors
 b.close()
