"""Render only the user-supplied page using local Windows DLS instruments."""
from instruments import instruments, waves, chunks, sub, struct
from guitar import bars, rate, unit, size
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io.wavfile import write
import numpy as np
from functools import lru_cache
rng=np.random.default_rng(902)
@lru_cache(None)
def sample(p,n):
 for _,r in chunks(sub(instruments[p],'lrgn')):
  lo,hi=struct.unpack_from('<HH',sub(r,'rgnh'))
  if lo<=n<=hi:
   w=waves[struct.unpack_from('<I',sub(r,'wlnk'),8)[0]]
   sr=struct.unpack_from('<I',sub(w,'fmt '),4)[0]
   root,tune,_,_,loops=struct.unpack_from('<HhiII',sub(r,'wsmp'),4)
   a=np.frombuffer(sub(w,'data'),'<i2').astype(float)
   a-=a.mean()
   a/=np.sqrt(np.mean(a*a))
   start,count=struct.unpack_from('<II',sub(r,'wsmp'),28) if loops else (len(a)-1,1)
   return np.r_[a[:start+count],a[start]],sr/rate*2**((n-root+tune/100)/12),start,count
 raise ValueError((p,n))
voices={p:np.zeros(size) for p in [0,24,48,40,60,73]}
def when(tick):
 return unit*tick+.046*np.sin(tick*np.pi/16)+.026*np.sin(tick*np.pi/8)+.018*np.sin(tick*np.pi/32)
def play(p,n,at,stop,vol,delay=0):
 a,speed,start,count=sample(p,n)
 smooth=p not in [0,24]
 attack={48:.29,40:.07,60:.17,73:.06}.get(p,.003)
 release={48:.55,40:.19,60:.32,73:.14,0:.52,24:.34}[p]
 t0=when(at)+delay+rng.uniform(-.009,.009)
 length=max(.09,when(stop)-t0)
 if smooth: t0-=min(.11,attack*.58)
 t=np.arange(int((length+release+.12)*rate))/rate
 cents=rng.normal(0,1.2)
 if smooth:
  cents+=({40:12,73:6,60:2,48:2}[p]*np.sin(t*rng.uniform(29,34)+rng.uniform(0,6))*np.minimum(t/.35,1)-6*np.exp(-t*35))
 idx=np.cumsum(np.broadcast_to(speed*2**(cents/1200),t.shape))
 idx=np.where(idx<start,idx,start+(idx-start)%count)
 k=idx.astype(int)
 y=a[k]+(idx-k)*(a[k+1]-a[k])
 env=np.sin(np.minimum(t/attack,1)*np.pi/2)**2
 env*=np.cos(np.clip((t-length)/release,0,1)*np.pi/2)**2
 if smooth:env*=.86+.14*np.sin(np.pi*t/length)
 else:env*=np.exp(-t*(1.06 if p==24 else .78))
 out=y*env*vol
 i=round(t0*rate)%size
 m=min(len(out),size-i)
 voices[p][i:i+m]+=out[:m]
 voices[p][:len(out)-m]+=out[m:]
# Shape the accompaniment in phrases. Reserve the highest voice for the soloist.
mel={}
for j,bar in enumerate(bars):
 lead={}
 for step,d,*ns in bar:
  tick=j*8+step
  if max(ns)>=52:lead[tick]=max(lead.get(tick,(0,0)),(max(ns),d))
  for u,n in enumerate(ns):
   bass=n<52
   if j==40 and step>2:continue
   weight=(.64 if bass else 1)*rng.uniform(.83,1.06)
   if j<7 or bass or n<max(ns) or j in (20,28,29,37):
    play(24,n,tick,tick+max(3,d),weight*(.93 if j<3 else .64),.017*u)
   if (j>=7 and n>=52) or (bass and step==0 and j>=13):
    solo=(n==max(ns) and n>=52)
    play(0,n+(12 if solo else 0),tick,tick+max(3.6,d),weight*(.93 if solo else .48),.014*u+.019)
 if j>=2:mel.update(lead)
 # Give the bass and the inner voices a sustained bow instead of repeating attacks.
 if j>=1:
  n=min(bar[0][2:])
  if n<52:play(48,n,j*8,j*8+7.95,.58 if j<7 else .78)
  inner=sorted(set(k for _,d,*ns in bar for k in ns if 52<=k<=59))
  if inner and j>=1:
   play(48,inner[0],j*8,j*8+7.95,.33 if j<7 else .44)
   if j>=21 and len(inner)>1 and inner[-1]-inner[0]>=3:play(48,inner[-1],j*8,j*8+7.9,.29)
events=[]
end=0
for tick,(n,d) in sorted(mel.items()):
 if tick<end:continue
 events.append((tick,n,d));end=tick+d
for i,(tick,n,d) in enumerate(events):
 j=tick//8
 gap=events[i+1][0]-tick if i+1<len(events) else 8
 hold=min(gap,max(d,4))
 # Alternating breath and bow. Long written notes pass to the horn.
 if j in (20,28):hold=min(hold,2.8)
 if j==40:hold=min(hold,6.5)
 if j<13 or 21<=j<25 or 36<=j<=37:
  play(73,n+12,tick,tick+hold,.52 if j<7 else .84 if j<13 else .97)
 elif j!=29:
  play(40,n+12,tick,tick+hold,.78 if d>1 else .62)
  play(48,n+12,tick,tick+hold,.43)
 if (d>=8 and j>=30) or (j in (14,22,27) and d>=3):
  play(60,n,tick,tick+d-.22,.93)
def rms(x):return np.sqrt(np.mean(x*x))
stereo=np.zeros((size,2))
for p,level,pan,cut in [(24,.047,-.23,5500),(0,.063,.17,6100),(48,.062,.03,3400),(40,.031,-.14,4600),(73,.035,.12,4800),(60,.021,.27,3200)]:
 y=sosfilt(butter(2,[60,cut],fs=rate,btype='bandpass',output='sos'),voices[p])
 y*=level/rms(y)
 for c,side in enumerate([-1,1]):
  t=np.arange(rate*2)/rate
  ir=rng.normal(size=len(t))*np.exp(-4.45*t)
  ir[:round(.026*rate)]=0
  ir=sosfilt(butter(2,4100,fs=rate,output='sos'),ir)
  ir*=.32/np.linalg.norm(ir)
  ir[0]=1+pan*side
  z=fftconvolve(y,ir)
  z[:len(z)-size]+=z[size:]
  stereo[:,c]+=z[:size]
# Leave the final chord room to decay under the pickup without a hard cut.
stereo*=np.interp(np.arange(size)/rate,[0,.7,1.5,58,60,61.5],[.39,.89,1,1,.91,.39])[:,None]
stereo=.935*np.tanh(stereo*1.34)
print(rms(stereo),abs(stereo).max(),[round(rms(a),3) for a in np.array_split(stereo,12)])
write('core/ensemble.wav',rate,np.int16(stereo*32767))
