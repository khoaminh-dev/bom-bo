from pathlib import Path
import sys,base64,json
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'.qa'))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
 page=b.new_page(viewport={'width':1024,'height':720})
 files=page.evaluate((root/'tools/draw.js').read_text(encoding='utf8'))
 for key,data in files.items():
  (root/'assets'/(key+'.png')).write_bytes(base64.b64decode(data))
 (root/'assets/hero.json').write_text(json.dumps(dict(textures=['hero.png','carry.png'],frame=[24,32],origin=[12,30],rows=['down','right','up','left'],idle=[0],walk=[1,2,3,4],fps=9,filter='nearest',footBox=[-4,-4,8,4]),indent=2))
 if (root/'pixel.html').exists():
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto((root/'pixel.html').as_uri())
  page.wait_for_function('window.ready===true',timeout=5000)
  page.screenshot(path=str(root/'preview.png'))
  page.keyboard.down('ArrowRight')
  page.wait_for_function('player.x>283',timeout=3000)
  page.keyboard.up('ArrowRight')
  page.keyboard.press('e')
  assert page.evaluate('player.loaded')
  page.keyboard.down('ArrowRight')
  page.wait_for_function('player.x>349',timeout=3000)
  page.keyboard.up('ArrowRight')
  page.keyboard.press('e')
  assert page.evaluate('player.done && !player.loaded')
  page.keyboard.press('r')
  assert page.evaluate('!player.done && player.x===219')
  assert not errors,errors
  print('Passed walking, collection, delivery and reset')
 b.close()

