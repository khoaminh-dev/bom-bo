from pathlib import Path
import sys
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page(viewport={'width':844,'height':390},has_touch=True)
 a.goto(Path('index.html').resolve().as_uri())
 a.wait_for_function("typeof tale!=='undefined' && BomBo.snapshot().status==='playing'")
 a.keyboard.press('e');a.keyboard.press('e')
 def wait(s):a.wait_for_function(s,timeout=30000)
 wait('clock>.6')
 a.locator('[data-key=jump]').tap()
 wait('hop>60')
 wait('hop===0')
 c=a.context.new_cdp_session(a)
 points=[]
 for k in ('right','skip'):
  box=a.locator('[data-key='+k+']').bounding_box()
  points.append(dict(x=box['x']+10,y=box['y']+10,id=len(points)))
  c.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=points))
 wait('skip>.8 && v>380')
 c.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
 wait('v===0 && skip<.01')
 print('Touch passed')
 a.keyboard.down('Shift')
 a.keyboard.down('d')
 for task in ('basket',):
  wait('BomBo.snapshot().task==="'+task+'" && BomBo.snapshot().near')
  a.keyboard.press('e')
 wait("scene==='grove' && x>290 && run>.85")
 print('Held controls passed')
 b.close()
