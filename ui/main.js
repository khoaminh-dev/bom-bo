// Minimal development controls. Replace this file and style.css for the final shell.
(()=>{
 const game=window.BomBo,root=document.querySelector('#ui')
 root.innerHTML='<div id="chapter"><small></small><strong></strong></div><div id="caption" aria-live="polite"><b></b><span></span></div><button id="music" title="Bật hoặc tắt nhạc (M)"></button><div id="hint" aria-live="polite"></div><div id="keys">A D · Đi &nbsp; Shift · Chân sáo &nbsp; Space · Nhảy &nbsp; Esc · Dừng</div><div id="pad"><button data-key="left">◀</button><button data-key="right">▶</button><button data-key="run">Chạy</button><button data-key="skip">Chân sáo</button><button data-key="jump">Nhảy</button></div><button id="use"></button>'
 const hint=root.querySelector('#hint'),btn=root.querySelector('#use')
 const music=root.querySelector('#music')
 music.onclick=()=>{game.toggleGuitar();music.blur()}
 function render(s){
  music.textContent=s.music?'♫ Nhạc':'♫ Tắt'
  music.setAttribute('aria-pressed',String(s.music))
  if(s.status==='ready'){game.start();return}
  const start=s.sequence==='start',end=s.status==='complete',playing=s.status==='playing'
  const title=root.querySelector('#chapter'),caption=root.querySelector('#caption')
  root.classList.toggle('cinema',s.cinema||end)
  root.classList.toggle('bookend',start||end)
  title.hidden=!start&&!end
  title.querySelector('small').textContent=end?'HẾT CHƯƠNG 01':'SÓC BOM BO   /   1965'
  title.querySelector('strong').textContent=end?'Có tin từ bộ đội':'Khi chiều buông xuống'
  caption.hidden=!s.caption||!playing
  caption.querySelector('b').textContent=s.speaker
  caption.querySelector('span').textContent=s.caption
  hint.hidden=(s.cinema||end)&&s.status!=='paused'
  root.querySelector('#keys').textContent=s.canSkip?'A/D · Đi   Shift · Chạy   C · Chân sáo   Space / ↑ · Nhảy   Esc · Dừng':'A/D · Đi   Gùi đầy · Chỉ đi bộ   Esc · Dừng'
  root.querySelector('[data-key=run]').hidden=!s.canRun
  root.querySelector('[data-key=skip]').hidden=!s.canSkip
  root.querySelector('[data-key=jump]').hidden=!s.canJump
  if(location.search.includes('march=1'))root.querySelector('#keys').textContent+='   R · Xem lại'
  hint.textContent=s.status==='error'?'Không tải được cảnh':s.status==='paused'?'Tạm dừng':s.status==='complete'?'Hết chương 01':s.message||s.label+(s.near?'':s.direction>0?'  →':'  ←')
  if(playing&&!s.airborne&&!s.cinema&&s.task==='strip'&&s.near){btn.hidden=false;btn.textContent='Giữ E · Tuốt lúa';return}
  if(s.cinema&&playing){
   btn.hidden=false
   btn.textContent=start?'Bắt đầu  ·  E':s.sequence==='dream'?'Bỏ qua  ·  E':s.sequence==='plane'?'Xem nhanh · E':'Tiếp  ·  E'
   return
  }
  btn.hidden=s.status==='loading'||s.status==='error'||(s.status==='playing'&&(!s.near||s.busy||s.airborne))
  btn.textContent=s.status==='paused'?'Tiếp tục':s.status==='complete'?'Chơi lại':'E · '+s.label
 }
 let holding=false
 btn.onpointerdown=e=>{
  const s=game.snapshot()
  if(s.task==='strip'&&s.near&&!s.cinema&&s.status==='playing'){
   holding=true;btn.setPointerCapture(e.pointerId);game.input('use')
  }
 }
 btn.onlostpointercapture=()=>game.input('use',false)
 btn.onclick=()=>{
  if(holding){holding=false;return}
  const s=game.snapshot().status
  if(s==='paused')game.resume()
  else if(s==='complete')game.restart()
  else {game.input('use');game.input('use',false)}
 }
 for(const b of root.querySelectorAll('[data-key]')){
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);game.input(b.dataset.key)}
  b.onlostpointercapture=()=>game.input(b.dataset.key,false)
 }
 addEventListener('keydown',e=>{
  if(e.repeat)return
  if(e.code==='Escape')game.snapshot().status==='paused'?game.resume():game.pause()
 })
 game.addEventListener('state',e=>render(e.detail));render(game.snapshot())
})()
