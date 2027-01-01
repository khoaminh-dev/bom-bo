// Propeller pass. Engine harmonics, blade pulses and filtered air share one bus.
function startPlane(){
 if(!audio)return
 const gain=audio.createGain(),pan=audio.createStereoPanner()
 gain.gain.value=0;gain.connect(pan).connect(master)
 const rotors=[],voices=[]
 for(const [hz,vol] of [[58,.34],[115,.45],[174,.34],[231,.23],[289,.16],[405,.1],[521,.07],[692,.04]]){
  const o=audio.createOscillator(),level=audio.createGain()
  o.frequency.value=hz;level.gain.value=vol
  o.connect(level).connect(gain);o.start()
  voices.push(o);rotors.push(o)
 }
 const air=audio.createBufferSource(),filter=audio.createBiquadFilter(),rush=audio.createGain()
 air.buffer=noise;air.loop=true;filter.type='bandpass';filter.Q.value=.65
 rush.gain.value=1.1;air.connect(filter).connect(rush).connect(gain);air.start();rotors.push(air)
 const pulse=audio.createOscillator(),depth=audio.createGain()
 pulse.frequency.value=23;depth.gain.value=.36
 pulse.connect(depth).connect(rush.gain);pulse.start();rotors.push(pulse)
 flyby={gain,pan,filter,pulse,voices,rotors}
}
function planeSound(t,active,now=audio.currentTime){
 const {gain,pan,filter,pulse,voices,rotors}=flyby

 const pass=Math.tanh((t-4.6)*1.32)
 const close=1/Math.sqrt(1+((t-4.6)*.89)**2)
 const amp=active?ramp(t,0,.75)*(1-ramp(t,7.2,10.1))*(.038+.245*close):0
 gain.gain.setTargetAtTime(amp,now,.046)
 pan.pan.setTargetAtTime(.82*pass,now,.07)
 filter.frequency.setTargetAtTime(410+1450*close,now,.055)
 pulse.frequency.setTargetAtTime(23-3*pass,now,.06)
 for(const o of voices)o.detune.setTargetAtTime(-235*pass+7*Math.sin(t*8),now,.042)
 if(!active){rotors.forEach(o=>o.stop(now+.22));flyby=null}
}
