from pathlib import Path
import base64,sys,subprocess
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 a=b.new_page()
 a.route('http://localhost/**',lambda r:r.fulfill(path=r.request.url.split('/',3)[3].split('?')[0]))
 a.goto('http://localhost/index.html')
 a.wait_for_function("typeof clock!=='undefined'&&clock>.5")
 a.evaluate('''()=>{
  window.requestAnimationFrame=()=>{}
  advanceBeat();advanceBeat(true)
  scene='wide';cam=0;x=995;load=1;fade=0
  tale.friendMet=true;tale.farm.stage='alarm';tale.farm.loose=true;tale.farm.done=[3,3,3]
  tale.mother.u=fieldStart+1348;tale.friend.u=fieldStart+1190
  cue('plane')
  // Check actual palm endpoints in the hand renderer, independently of reach.
  const original=paintedArm
  paintedArm=(rig,sx,sy,kx,ky,hx,hy,pose)=>{
   if(rig===grown.woman){
    const r=planePose(),near=sx<0
    if((near?r.shield:r.gather)===1){
     const target=near?contacts.boy.transformPoint({x:7,y:-67}):contacts.girl.transformPoint({x:10,y:-65})
     const palm=g.getTransform().transformPoint({x:hx,y:hy})
     if(Math.hypot(target.x-palm.x,target.y-palm.y)>.01)throw Error('lost shoulder '+tale.age)
    }
   }
   original(rig,sx,sy,kx,ky,hx,hy,pose)
  }
  const renderArm=arm
  arm=(...args)=>{
   const verify=args[6]&&contacts.wrist&&planePose().grip===1
   const grip=contacts.wrist
   renderArm(...args)
   if(verify){
    const wrist=contacts.wrist
    if(Math.abs(Math.hypot(grip.x-wrist.x,grip.y-wrist.y)-8*.937*832/1672)>.04)throw Error('lost wrist '+tale.age)
   }
  }
  window.check=(t,img)=>{
   while(tale.age<t){update(1/60);think(1/60);rigTick(1/60)}
   paint()
   const r=planePose(),c=contacts
   const d=[r.grip===1?c.tugDistance:0,r.shield===1?c.boyDistance:0,r.gather===1?c.girlDistance:0]
   return [d,img?canvas.toDataURL('image/jpeg',.97).split(',')[1]:null]
  }
 }''')
 movie='--video' in sys.argv
 if movie:
  film=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','30','-i','-','-ss','4','-i','docs/flyby.wav','-vf','crop=276:224:428:186,scale=1104:896:flags=neighbor','-af','apad','-shortest','-pix_fmt','yuv420p','-c:v','libx264','-crf','16','-movflags','+faststart','docs/embrace.mp4'],stdin=subprocess.PIPE)
 frames=[7.8,8.6,9.2,10.3,10.8,11.2,11.6,12,12.5,13.2,15,20.8,21.5,22,23]
 peak=[(0,0)]*3
 for i in range(420,1440,2 if movie else 1):
  t=i/60
  d,img=a.evaluate('([t,img])=>check(t,img)',[t,movie or t in frames])
  peak=[max(m,(v,t)) for v,m in zip(d,peak)]
  if t in frames:Path(f'.qa/t{i}.jpg').write_bytes(base64.b64decode(img))
  if movie:film.stdin.write(base64.b64decode(img))
 if movie:film.stdin.close();assert film.wait()==0
 print(peak)
 assert all(0<m[0]<lim for m,lim in zip(peak,[86,89,89]))
 b.close()
