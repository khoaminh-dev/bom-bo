import sys
from pathlib import Path
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page(viewport={'width':1000,'height':680})
 a.on("pageerror",lambda e:print(e))
 a.goto(Path('compare.html').resolve().as_uri())
 def wait(s):a.wait_for_function(s,timeout=8000)
 wait('last>0')
 a.screenshot(path='above.png')
 a.keyboard.press('2')
 a.wait_for_timeout(140)
 a.screenshot(path='depth.png')
 a.keyboard.down('w')
 wait('z<255')
 a.keyboard.press('1')
 a.keyboard.up('w')
 assert a.evaluate('z<255 && !depth')
 for i in range(4):
  a.locator('#action').click()
  wait('distance(next())<=105')
  a.keyboard.press('2' if i%2 else '1')
  a.keyboard.press('e')
  assert a.evaluate('done' if i==3 else 'taken.size==='+str(i+1))
 a.keyboard.press('r')
 assert a.evaluate('!done && !taken.size')
 print('OK')
 b.close()

