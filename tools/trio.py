"""Instrumental voicing of the provided score. No new bars or counterline."""
import numpy as np
from scipy.io.wavfile import read, write
from scipy.signal import fftconvolve
from guitar import bars, rate, unit, size
rng=np.random.default_rng(164)
sr,dry=read('core/guitar.wav')
assert sr==rate and len(dry)==size
keys=np.zeros(size)
bow=np.zeros(size)
def add(track,at,s):
 start=round(at*rate)%size
 n=min(size-start,len(s))
 track[start:start+n]+=s[:n]
 track[:len(s)-n]+=s[n:]
def piano(note,duration):
 f=440*2**((note-69)/12)
 t=np.arange(int(rate*(duration+1.2)))/rate
 y=np.zeros_like(t)
 # Paired strings, mild inharmonicity and a damper release.
 for k in range(1,13):
  hz=k*f*np.sqrt(1+.00014*(k*k-1))
  p=2*np.pi*hz*t
  amp=np.sin(.385*k)/k**1.48
  y+=amp*(.58*np.sin(p)+.42*np.sin(p*1.0017))*np.exp(-(1.1+.28*k**1.38)*t)
 return y*(1-np.exp(-t*480))*np.exp(-np.maximum(t-duration-.07,0)*6)
def violin(note,duration):
 f=440*2**((note-69)/12)
 t=np.arange(int(rate*(duration+.23)))/rate
 vibrato=np.minimum(1,t/.32)*np.sin(2*np.pi*rng.uniform(4.75,5.45)*t)
 phase=np.cumsum(2*np.pi*f/rate*(1+.005*vibrato-.004*np.exp(-t*40)))
 y=np.zeros_like(t)
 for k in range(1,min(27,int(12500/f))):
  hz=f*k
  reson=1+.8*np.exp(-((hz-520)/135)**2)+.72*np.exp(-((hz-2350)/600)**2)
  y+=reson*np.sin(k*phase+.2*np.sin(k*3))/k**1.22
 env=(1-np.exp(-t/.057))*(.9+.1*np.sin(t*4))*np.exp(-np.maximum(t-duration+.044,0)*20)
 return y*env
for j,bar in enumerate(bars):
 # Piano takes over the upper notes on the first repeat, then supports the bass.
 for step,d,*notes in bar:
  at=(8*j+step)*unit
  for i,n in enumerate(notes):
   if j<3 or (j<7 and n>=52):continue
   if j>=13 and n>=52 and len(notes)==1 and j<29:continue
   add(keys,at+.006*i,piano(n+(12 if n>=52 else 0),d*unit)*(.72 if n<52 else 1))
# Follow the top written voice, respecting ties across the bar line.
melody={}
for j,bar in enumerate(bars):
 if j<13:continue
 for step,d,*notes in bar:
  tick=8*j+step
  if max(notes)>=52:melody[tick]=max(melody.get(tick,(0,0)),(max(notes),d))
end=0
for tick,(n,d) in sorted(melody.items()):
 if tick<end:continue
 end=tick+d
 if d<2 and tick<29*8:continue
 add(bow,tick*unit+.009,violin(n+12,d*unit)*(.62 if tick<21*8 else 1))
def rms(s):return np.sqrt(np.mean(s*s))
def room(s,pan):
 t=np.arange(rate*2)/rate
 out=[]
 for side in (-1,1):
  ir=rng.normal(size=len(t))*np.exp(-5.5*t)
  ir[:720]=0
  ir*=.24/np.linalg.norm(ir)
  ir[0]=1+pan*side
  y=fftconvolve(s,ir)
  y[:len(y)-size]+=y[size:]
  out.append(y[:size])
 return np.array(out).T
g=dry.astype(float)/32768
k=keys*.072/rms(keys)
v=bow*.066/rms(bow)
mix=.88*g[:,None]+room(k,-.23)+room(v,.19)
mix=.92*np.tanh(mix*1.05)
print('seconds, RMS, peak, guitar / piano / violin',size/rate,rms(mix),abs(mix).max(),rms(.88*g),rms(k),rms(v))
write('core/trio.wav',rate,np.int16(mix*32767))
