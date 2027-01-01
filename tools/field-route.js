window.playFarm=()=>{
 function until(test){
  for(let i=0;i<4000;i++){
   if(test())return
   update(1/60);think(1/60);rigTick(1/60)
  }
  throw Error('Farm stalled '+[tale.mode,x,tale.farm.stage,objective()[0]])
 }
 function walk(to){
  clear()
  const dir=to>x?1:-1
  input(dir>0?'right':'left')
  until(()=>dir*(x-to)>=0)
  clear()
 }
 clear();input('right');input('run')
 until(()=>tale.farm.stage==='drop')
 walk(995);input('use')
 until(()=>tale.farm.loose)
 for(const i of [2,1,0]){
  walk(patches[i]);input('use')
  if(i===2){
   input('use',false);until(()=>!action)
   if(tale.farm.done[i]!==1)throw Error('released hold')
   input('use')
  }
  until(()=>tale.farm.done[i]===3)
 }
 walk(995);input('use');input('use',false)
 until(()=>tale.mode==='plane')
 input('use')
 until(()=>load===2&&!action)
 if(tale.farm.drank||tale.farm.bug||!tale.farm.flush)throw Error('optional path')
 clear()
}