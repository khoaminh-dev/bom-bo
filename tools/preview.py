from pathlib import Path
import sys
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page()
 errors=[]
 a.on('pageerror',lambda e:errors.append(str(e)))
 a.goto(Path('motion.html').resolve().as_uri())
 a.wait_for_function('phase>.01',timeout=4000)
 a.locator('button').click()
 a.locator('#bag').select_option('1')
 a.locator('input').fill('250')
 assert a.evaluate('Math.abs(phase-.25)<.001 && load===1 && !playing')
 a.locator('canvas').screenshot(path='docs/skip.png')
 a.locator('button').click()
 a.wait_for_function('phase>.27')
 for mode in ('run','walk','basket','rice','store'):
  a.locator('#mode').select_option(mode)
  a.locator('input').fill('500')
  a.wait_for_timeout(130)
  assert a.evaluate('phase===0.5')
 assert not errors,errors
 print('Preview passed')
 b.close()
