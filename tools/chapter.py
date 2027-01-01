from pathlib import Path
import sys
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page(viewport={'width':1032,'height':581})
 errors=[]
 a.on('pageerror',lambda e:errors.append(str(e)))
 a.on('console',lambda m:print(m.text) if m.type=='error' else None)
 a.goto(Path('index.html').resolve().as_uri())
 a.add_script_tag(path='tools/field-route.js')
 a.wait_for_function("typeof tale!=='undefined' && BomBo.snapshot().status==='playing'")
 a.keyboard.press('e');a.keyboard.press('e')
 def wait(s):a.wait_for_function(s,timeout=90000)
 wait("BomBo.snapshot().status==='playing' && clock>.8")
 a.screenshot(path='docs/home.png')
 a.keyboard.press('Space')
 wait('hop>85')
 a.screenshot(path='docs/jump.png')
 wait('hop===0')
 a.keyboard.down('Shift')
 a.keyboard.down('d')
 wait('run>.82 && v>440')
 a.keyboard.up('d')
 a.keyboard.up('Shift')
 a.keyboard.press('Escape')
 wait("status==='paused' || BomBo.snapshot().status==='paused'")
 a.keyboard.press('Escape')
 for task,key in [('basket','d'),('arrival','d'),('store','a'),('meal','a')]:
  print(task,flush=True)
  wait("BomBo.snapshot().task==='"+task+"' && !BomBo.snapshot().busy")
  a.keyboard.down(key)
  if task=='arrival':
   a.keyboard.down('Shift')
   wait("scene==='wide'")
   a.keyboard.up(key);a.keyboard.up('Shift')
   a.evaluate('playFarm()')
   continue
  if task=='store':
   a.keyboard.down('Shift')
   a.keyboard.press('Space')
   a.wait_for_timeout(300)
   assert a.evaluate('hop===0 && skip<.01 && !BomBo.snapshot().canSkip')
  wait('BomBo.snapshot().near')
  a.keyboard.up(key)
  a.keyboard.up('Shift')
  a.keyboard.press('e')
  wait('!BomBo.snapshot().busy')
 a.keyboard.down('d')
 wait("BomBo.snapshot().status==='complete'")
 a.keyboard.up('d')
 a.locator('#use').click()
 wait("tale.mode==='start'")
 assert not errors,errors
 print('PASS')
 b.close()

