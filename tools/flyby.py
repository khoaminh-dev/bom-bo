from pathlib import Path
import sys,base64,wave
sys.path.insert(0,str(Path('.qa').resolve()))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 page=b.new_page()
 page.add_script_tag(path='core/motion.js')
 page.add_script_tag(path='core/flyby.js')
 result=page.evaluate("""async()=>{
 const rate=24000
 window.audio=new OfflineAudioContext(2,rate*18.6,rate)
 window.master=audio.destination
 window.noise=audio.createBuffer(1,rate*3,rate)
 const data=noise.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 window.flyby=null
 startPlane()
 for(let i=0;i<1116;i++){const t=i/60;planeSound(t<12.4?t*4.6/12.4:4.6+(t-12.4)*.94,true,t)}
 const buf=await audio.startRendering()
 const samples=new Int16Array(buf.length*2),levels=[]
 let peak=0
 for(let c=0;c<2;c++){
  const a=buf.getChannelData(c),rms=[]
  for(let i=0;i<a.length;i++){
   const k=Math.floor(i/rate)
   rms[k]=(rms[k]||0)+a[i]*a[i]/rate
   peak=Math.max(peak,Math.abs(a[i]))
   samples[2*i+c]=Math.round(a[i]*32767)
  }
  levels.push(rms.map(x=>Math.round(10*Math.log10(x))))
 }
 const bytes=new Uint8Array(samples.buffer)
 let s=''
 for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192))
 return {levels,peak,pcm:btoa(s)}
}""")
 print(result['levels'],result['peak'])
 assert .12<result['peak']<.99
 left,right=result['levels']
 assert left[2]>right[2] and left[15]<right[15] and left[12]>left[0]
 with wave.open('docs/flyby.wav','wb') as f:
  f.setparams((2,2,24000,0,'NONE','NONE'))
  f.writeframes(base64.b64decode(result['pcm']))
 b.close()
