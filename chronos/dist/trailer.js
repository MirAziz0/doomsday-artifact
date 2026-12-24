// Opening trailer: one finished film (art/fraqman.mp4, built by qa/film). Plays on the first visit and from the header.
(()=>{
const KEY='doom.trailer.seen',FILM='art/fraqman.mp4'
let ui,video,bar,timers=[]
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}

function build(){
 ui=el('section','tr');ui.id='trailer';ui.setAttribute('aria-label','Doomsday fraqmanı');ui.hidden=true
 ui.innerHTML=`<video class="trFilm" playsinline preload="metadata" src="${FILM}"></video>
 <div class="trUi"><button class="trMute" type="button">Səs · açıq</button><button class="trSkip" type="button">Keç ›</button></div><div class="trBar"><i></i></div>
 <div class="trGate"><div aria-hidden="true" class="trPortrait"></div><div class="trEclipse"><i></i><i></i><i></i></div><small>İmtahana hazırlıq</small><h1>DOOMSDAY</h1><p>The Last Exam</p>
  <div class="trGateBtns"><button class="trPlay" type="button">▶ Fraqmanı izlə</button><button class="trNo" type="button">Keç, sınağa başla</button></div><em>90 saniyə · səsli</em></div>
 <div class="trEnd" hidden><div class="trEclipse big"><i></i><i></i><i></i></div><small>İmtahana hazırlıq</small><h1>DOOMSDAY</h1><p>The Last Exam</p>
  <div class="trGateBtns"><button class="trPlay go" type="button">Sınağa başla</button><button class="trNo again" type="button">↺ Yenidən bax</button></div></div>`
 document.body.append(ui)
 const $=s=>ui.querySelector(s);video=$('.trFilm');bar=$('.trBar i')
 $('.trGate .trPlay').onclick=$('.again').onclick=play
 $('.trGate .trNo').onclick=$('.trSkip').onclick=$('.go').onclick=()=>close()
 $('.trMute').onclick=e=>{video.muted=!video.muted;e.target.textContent='Səs · '+(video.muted?'bağlı':'açıq')}
 video.ontimeupdate=()=>bar.style.width=100*video.currentTime/(video.duration||1)+'%'
 video.onclick=()=>video.paused?video.play():video.pause()
 video.onended=finish;video.onerror=()=>ui.classList.contains('running')&&finish()
 addEventListener('keydown',e=>{if(!ui.hidden&&e.key==='Escape'){e.stopImmediatePropagation();close()}},true)
}
function finish(){ui.classList.remove('running');const end=ui.querySelector('.trEnd');end.hidden=false;end.querySelector('.go').focus()}

function open(gate=true){
 if(!ui)build()
 window.eclipseArena?.on&&window.eclipseArena.close()
 timers.forEach(clearTimeout);timers=[]
 ui.hidden=false;ui.className='tr'+(gate?' gating':'');document.body.dataset.listening='trailer';try{music.pause()}catch{}
 document.body.classList.add('trOpen')
 if(gate)ui.querySelector('.trPlay').focus();else play()
}
function close(){
 if(!ui||ui.hidden)return
 localStorage.setItem(KEY,'1');ui.classList.add('closing')
 const v=video.volume;for(let k=1;k<=10;k++)timers.push(setTimeout(()=>video.volume=Math.max(0,v*(1-k/10)),k*45))
 timers.push(setTimeout(()=>{video.pause();video.volume=1;ui.hidden=true;ui.className='tr';ui.querySelector('.trEnd').hidden=true;document.body.classList.remove('trOpen')
  if(document.body.dataset.listening==='trailer')delete document.body.dataset.listening;try{ambience()}catch{}},520))
}
function play(){
 ui.classList.remove('gating');ui.classList.add('running');ui.querySelector('.trEnd').hidden=true
 video.currentTime=0;video.volume=1
 // Without a click the browser may refuse sound: then start silently, the sound button turns it on.
 video.play().catch(e=>{if(e.name!=='NotAllowedError')return;video.muted=true;ui.querySelector('.trMute').textContent='Səs · bağlı';video.play().catch(()=>{})})
}

// header button to watch it again
function headerButton(){
 const focus=document.getElementById('focus');if(!focus)return
 const b=el('button');b.id='trailerBtn';b.type='button';b.title=b.ariaLabel='Fraqmanı izlə'
 b.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>'
 b.onclick=()=>open(false);focus.before(b)
}
headerButton()
window.doomTrailer={open,close}
if(!localStorage.getItem(KEY))open(true)
})()
