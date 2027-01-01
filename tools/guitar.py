"""Render the supplied page 1 of the Ta Tan guitar score. Sounding pitches, 16th grid."""
from pathlib import Path
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
from scipy.io.wavfile import write
rng=np.random.default_rng(195)
rate=32000
unit=60/80/4
# Each event is (sixteenth, sustained length, pitches low to high).
A=[(0,4,40),(0,2,52),(4,2,52,55),(6,2,47)]
B=[(0,4,40),(0,2,52),(2,2,55),(4,2,47),(4,1,54),(5,1,52),(6,2,50)]
C=[(0,4,40),(0,2,52),(4,2,52),(6,2,47)]
part=[A,B,C,C,B,[(0,4,40),(0,2,52),(4,2,55),(6,2,47)]]
verse=[
 [(0,4,40),(0,2,52),(2,2,47),(4,4,50),(4,1,52),(5,1,55),(6,2,59)],
 [(0,4,50,55,59),(4,4,47),(4,2,62),(6,2,59)],
 [(0,4,43),(0,2,55,59),(2,1,57),(3,1,57,59),(4,2,50),(4,1,57,62),(5,1,62),(6,2,54)],
 [(0,4,43,55,59),(4,4,47),(4,2,55),(6,2,50,57)],
 [(0,4,54,57),(2,1,55),(3,2,57),(4,4,50),(5,1,59),(6,1,57),(7,1,55)],
 [(0,4,50),(0,3,57),(3,1,57),(4,4,40),(4,1,59),(5,1,52),(6,2,55)],
 [(0,4,47),(0,2,55),(2,2,52),(4,2,47),(4,1,52),(5,1,55),(6,2,52)],
]
end1=[(0,4,40),(0,2,52),(2,2,55,59,62),(4,2,52,55),(6,2,47)]
end2=[(0,8,52),(3,1,55,59,62),(4,2,55,59,62),(6,2,55,59,62)]
last=[
 [(0,2,47,52),(2,2,45),(4,2,43),(6,2,42)],
 [(0,4,40),(0,10,64),(2,1,55,59),(3,1,55,59),(4,2,55,59),(6,2,55,59)],
 [(0,4,40),(2,2,55,59),(4,4,47),(4,2,64),(6,2,55,59)],
 [(0,4,43),(0,10,62),(2,1,57),(3,1,55),(4,2,50),(6,2,47)],
 [(0,4,43),(2,2,55,59),(4,4,47),(4,2,62),(6,2,55,62)],
 [(0,4,43),(0,2,62),(2,2,55,59,64),(4,4,50),(4,2,59),(6,2,62)],
 [(0,4,43),(0,2,62),(2,2,55,59,64),(4,4,47),(4,2,62),(6,2,55,59,64)],
 [(0,4,40),(0,10,55,59),(2,1,52),(3,1,55),(4,1,52),(5,1,55),(6,1,57),(7,1,55)],
 [(0,4,43),(2,2,55,59,64),(4,4,40),(4,2,55,59,64),(6,2,55,59,64)],
 [(0,4,40),(0,10,62),(2,1,52,55),(3,1,52,55),(4,2,52,55),(6,2,52,55)],
 [(0,4,47),(2,2,54),(4,4,59,62),(6,2,54)],
 [(0,4,47),(0,8,59),(2,1,62,66),(3,1,62,66),(4,2,62,66),(6,2,62,66)]]
bars=[[(4,2,55),(6,2,47)]]+part*2+verse+[end1]+verse+[end2]+last
size=round(len(bars)*8*unit*rate)
mix=np.zeros(size+rate*4)
def pluck(note,hold):
 f=440*2**((note-69)/12)
 t=np.arange(int(rate*(hold+.38)))/rate
 pos=rng.uniform(.139,.19)
 s=np.zeros_like(t)
 for k in range(1,16):
  amp=np.sin(np.pi*k*pos)*np.sin(np.pi*k*.46)/k**1.42
  fk=f*k*np.sqrt(1+.000055*k*k)
  s+=amp*np.cos(2*np.pi*fk*(t+.000045*(1-np.exp(-t*65))))*np.exp(-t*(1.38+.26*k**1.4))
 noise=sosfilt(butter(2,[550,4500],fs=rate,btype='bandpass',output='sos'),rng.normal(size=len(t)))
 s+=.038*noise*np.exp(-t*115)
 return s*(1-np.exp(-t*560))*np.exp(-np.maximum(t-hold,0)*17)
if __name__=="__main__":
 for j,bar in enumerate(bars):
  for step,d,*notes in bar:
   start=(8*j+step)*unit+rng.uniform(-.009,.009)
   for index,n in enumerate(notes):
    s=pluck(n,d*unit)
    i=round(rate*(start+.011*index))
    volume=(.72 if n<52 else 1)*rng.uniform(.91,1.06)*(1 if step%4 else 1.08)
    mix[i:i+len(s)]+=s*volume
 # Short, diffuse wooden room and a circular tail for a seamless return to bar one.
 t=np.arange(rate)/rate
 ir=rng.normal(size=rate)*np.exp(-t*6.7)
 ir[:600]=0
 ir*=.16/np.linalg.norm(ir)
 for delay,gain in [(.025,.11),(.044,.08),(.078,.056)]:ir[int(delay*rate)]+=gain
 mix+=fftconvolve(mix,ir)[:len(mix)]
 mix[:len(mix)-size]+=mix[size:]
 mix=mix[:size]
 mix=.82*mix/np.max(np.abs(mix))
 write(Path('core/guitar.wav'),rate,np.int16(32767*mix))
 print(len(bars),size/rate,np.sqrt(np.mean(mix**2)))
