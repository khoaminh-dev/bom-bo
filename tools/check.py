import sys
from pathlib import Path
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page(viewport={'width':1100,'height':620})
 a.goto(Path('wide.html').resolve().as_uri())
 a.wait_for_function("button.textContent.includes('Đi đến')")
 a.screenshot(path='wide-preview.png')
 a.keyboard.down('d')
 a.wait_for_function('x>846')
 a.screenshot(path='.qa/moving.png')
 a.keyboard.up('d')
 a.keyboard.press('e')
 assert a.evaluate('stage===1')
 a.screenshot(path='.qa/load.png')
 a.locator('button').click()
 a.wait_for_function('x>1320')
 a.keyboard.press('e')
 assert a.evaluate('stage===2')
 a.keyboard.press('r')
 assert a.evaluate('stage===0 && x===403')
 b.close()


