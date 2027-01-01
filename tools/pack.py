from pathlib import Path
import sys
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page(viewport={'width':1376,'height':774})
 a.goto(Path('index.html').resolve().as_uri())
 a.wait_for_function("typeof tale!=='undefined' && BomBo.snapshot().status==='playing'")
 a.keyboard.press('e');a.keyboard.press('e')
 a.wait_for_function('clock>.6')
 a.keyboard.down('d')
 a.wait_for_function('BomBo.snapshot().near')
 a.keyboard.up('d')
 a.keyboard.press('e')
 a.wait_for_function('load===0 && !action')
 a.wait_for_timeout(500)
 assert a.evaluate('heading===-1')
 a.screenshot(path='docs/pack.png',clip={'x':575,'y':200,'width':300,'height':460})
 print('Standing left passed')
 b.close()

