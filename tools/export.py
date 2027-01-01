import sys,base64
from pathlib import Path
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page()
 a.route("http://localhost/**",lambda route:route.fulfill(path=Path(route.request.url.split("localhost/")[1])) if route.request.url.split("localhost/")[1] in ("wide.html","painted/play.js","painted/wide.png","painted/idle.png","painted/props.png") else route.abort())
 a.goto("http://localhost/wide.html")
 a.wait_for_function("button.textContent.includes('Đi đến')")
 for i,name in enumerate(('stride','loaded')):
  data=a.evaluate("""load=>{
   canvas.width=8*192;canvas.height=4*320
   for(let i=0;i<32;i++){
    g.save();g.translate(i%8*192+96,Math.floor(i/8)*320+307)
    hero(i/32,1,0,load);g.restore()
   }
   return canvas.toDataURL().split(',')[1]
  }""",bool(i))
  Path('painted/'+name+'.png').write_bytes(base64.b64decode(data))
 b.close()


