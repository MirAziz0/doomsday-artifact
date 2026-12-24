// Film art, chapter insignia and page transitions
const artDirection=(()=>{
 const icons={
  subjects:'M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM16.500 13.500v5.500M13.700 16.300h5.600',
  calendar:'M3 5h18v16H3z M3 10h18 M7 3v4 M17 3v4 M7 14h3 M14 14h3',
  trial:'M4 4h16L13 13v5l4 3H7l4-3v-5ZM8 8h8M8 21h8',
  flaws:'M12 2L3 5v6q1 8 9 11 8-3 9-11V5Z M13 3l-4 8h5l-3 9',
  record:'M4 20V9M10 20V5M16 20V2M22 20V12M2 21H23',
  study:'M12 6Q7 2 2 4V18Q8 16 12 20Q16 16 22 18V4Q17 2 12 6V20 M5 8l4 1M15 9l4-1',
  quill:'M3 21L16 8M6 18L7 12L17 2L22 2L22 7L18 11L14 11L15 14L10 18Z',
  thunder:'M14 2L4 14H11L9 22L20 9H13Z',
  star:'M12 2L14.5 8.8L22 9L16 13.7L18.3 21L12 16.8L5.7 21L8 13.7L2 9L9.5 8.8Z',
  four:'M15 21V3L4 15H20M4 15L11 4',
  rings:'M10 4a8 8 0 1 0 .1 0M15 7a6 6 0 1 0 .1 0M18 10a3 3 0 1 0 .1 0',
  ocean:'M12 22V2M8 6L12 2L16 6M4 6L5 14L12 17L19 14L20 6M2 9L4 6L7 8M17 8L20 6L22 9',
  widow:'M4 2H20L14.5 12L20 22H4L9.5 12Z M8 5H16L12 11ZM8 19H16L12 13Z',
  horns:'M8 21V14Q1 10 5 2Q5 9 12 11Q19 9 19 2Q23 10 16 14V21M8 14L12 17L16 14',
  crown:'M3 6L8 10L12 3L16 10L21 6L18 18H6ZM7 21H17M12 8V17M4 12L20 12',
  mutant:'M12 2A10 10 0 1 0 12.01 2 M5 5L19 19M19 5L5 19',
  wing:'M2 5L10 8L12 14L14 8L22 5L19 13L12 20L5 13ZM4 10L10 13M14 13L20 10',
  doom:'M5 6L12 2L19 6L21 15L16 22H8L3 15ZM5 9L10 12H6M19 9L14 12H18M12 7V15M9 20V17H15V20',
  portal:'M12 1L21 6V18L12 23L3 18V6ZM4 6L20 18M20 6L4 18M12 1V23'
 }
 const icon=k=>'<svg class="insignia" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[k]+'"/></svg>'
 const motifs=['','thunder','star','four','rings','ocean','widow','horns','crown','four','mutant','wing','portal']
 const images=['','thor','captain','scientist','shang','namor','yelena','loki','wakanda','reed','magneto','wilson','cathedral']
 const arts={
   planner:['cathedral','calendar','#cbaa74'],subjects:['team','subjects','#f7d09a'],notes:['thor','study','#78f4d5'],write:['mjolnir','quill','#f7d09a'],again:['alliance','wing','#8ee0e7'],
   errors:['doom','doom','#85ecd2'],history:['hammer','thunder','#83ddff'],result:['team','star','#f7d491'],
   verify:['cathedral','quill','#94f3d1'],test:['thunder','portal','#a0dbff']
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const nav=document.querySelectorAll('nav button')
 nav.forEach((b,i)=>b.insertAdjacentHTML('afterbegin',icon(['trial','flaws','record','study','calendar','subjects'][i])))
 let previous='',previousLesson='',previousStep=-1
 const ring=(mark)=>`<svg aria-hidden="true" viewBox="0 0 100 100" class="sigil">
 <g fill="none" stroke="currentColor" stroke-width=".7"><circle cx="50" cy="50" r="47" opacity=".38"/>
 <circle cx="50" cy="50" r="42" stroke-dasharray="1 4.5" class="gears"/>
 <path d="M50 4L90 27V73L50 96L10 73V27Z" opacity=".36"/><circle cx="50" cy="50" r="36"/>
 <path d="M50 5L54 10L50 15L46 10ZM50 85L54 90L50 95L46 90Z" fill="currentColor"/></g>
 <svg x="26" y="26" width="48" height="48" viewBox="0 0 24 24"><path d="${icons[mark]}" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg></svg>`
 const curtain=document.createElement('div')
 curtain.className='jumpcut';curtain.setAttribute('aria-hidden','true');document.body.append(curtain)
 function enter(kind,mark,color,from){
   curtain.getAnimations().forEach(a=>a.cancel())
   curtain.style.setProperty('--spark',color)
   curtain.dataset.effect=kind
   curtain.innerHTML=ring(mark)
   const shape=curtain.firstElementChild
   const opts={duration:640},settle='cubic-bezier(.19,.67,.22,1)' // per keyframe, so the sigil holds mid-transition
   const start=kind==='errors'?'rotate(-34deg) scale(1.75)':kind==='history'?'scale(.72) rotate(75deg)':kind==='notes'?'rotateY(-80deg) scale(1.3)':'scale(.46)'
   shape.animate([{transform:start,opacity:.2,easing:settle},{transform:'none',opacity:.98,offset:.5,easing:'ease-in'},{transform:'scale(1.72)',opacity:0}],opts)
   curtain.animate([{opacity:0},{opacity:1,offset:.17},{opacity:.88,offset:.52},{opacity:0}],opts)
   const section=app.querySelector('.intro,.panel,.read')
   if(section)section.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:365,easing:'ease-out'})
 }
 let bannerPaused=false
 function addLessonVideo(frame,picture){
   const clip=document.createElement('video')
   clip.muted=true
   clip.loop=true
   clip.playsInline=true
   clip.preload='none'
   clip.poster=picture.src
   clip.setAttribute('aria-hidden','true')
   clip.src='art/'+frame.dataset.shot+'.mp4'
   const control=document.createElement('button')
   control.className='clipControl'
   function update(){
     const title=clip.paused?'Videonu oynat':'Videonu dayandır'
     control.title=title
     control.setAttribute('aria-label',title)
     control.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="'+
       (clip.paused?'M7 4L20 12 7 20Z':'M6 5H10V19H6ZM14 5H18V19H14Z')+'"/></svg>'
   }
   function play(){clip.play().catch(update)}
   clip.onplay=clip.onpause=update
   clip.onplaying=()=>{picture.hidden=true}
   clip.onerror=()=>{picture.hidden=false;clip.remove();control.remove()}
   control.onclick=()=>{
     bannerPaused=!clip.paused
     if(bannerPaused)clip.pause()
     else play()
   }
   frame.append(clip,control)
   update()
   if(!bannerPaused&&!reduced.matches&&!state.quiet)play()
 }
 function draw(page){
  const reader=app.querySelector('.read')
  const mode=reader?.dataset.mode||page,n=Number(reader?.dataset.lesson)||0,j=Number(reader?.dataset.step)
  const [image,glyph,color]=arts[mode]||['','portal','#88f2d1']
  const mark=mode==='notes'?motifs[n]:glyph
  const file=mode==='notes'?images[n]:image
  document.body.dataset.screen=mode
  const panel=app.querySelector('.wide')
  const target=reader||panel||(page==='test'&&!fighting()?app.querySelector('.exam'):null)
  if(target&&file){
   const frame=document.createElement('div')
   frame.className='keyArt';frame.dataset.shot=file
   frame.style.setProperty('--spark',color)
   const heading=document.createElement('div')
   heading.className='keyTitle'
   if(reader){
    const top=reader.firstElementChild
    heading.append(top.firstElementChild,reader.querySelector('h2'))
    const action=top.querySelector('button')
    action.classList.add('keyAction')
    action.insertAdjacentHTML('afterbegin',icon(mode==='notes'?'quill':'study'))
    const pdf=top.querySelector('.pdfOpen')
    if(pdf){pdf.classList.add('keyAction');const box=document.createElement('div');box.className='keyActions';box.append(pdf,action);frame.append(box)}
    else frame.append(action)
    top.remove()
    let face=reader.querySelector('.paperNote img')
    if(face){
     let crest=document.createElement('div');crest.className='crest';crest.innerHTML=ring(mark)
     face.replaceWith(crest)
    }
   }else if(page==='result'){
     heading.append(target.querySelector('.label'),target.querySelector('.score'))
   }else if(page==='test'){
     heading.append(target.querySelector('.label'))
   }else if(page==='verify'){
     heading.append(target.querySelector('small')||document.createElement('span'))
   }else{
     const title=target.querySelector('h2')
     heading.innerHTML='<div class="issue">'+icon(mark)+' DOOMSDAY</div>'
     if(title)heading.append(title)
   }
   const picture=new Image()
   picture.alt='';picture.src='art/'+file+'.webp';picture.fetchPriority='high'
   frame.prepend(picture,heading)
   if(mode==='notes')addLessonVideo(frame,picture)
   const accents=document.createElement('div')
   accents.className='embers'
   accents.setAttribute('aria-hidden','true')
   for(let k=0;k<16;k++){
     let particle=document.createElement('i')
     particle.style.cssText='left:'+(35+(k*47)%65)+'%;top:'+(k*13%97)+'%;animation-delay:-'+(k*.83)+'s;animation-duration:'+(4+k%5)+'s'
     accents.append(particle)
   }
   frame.append(accents)
   target.prepend(frame)
  }
  const focused=mode==='notes'&&previous===mode
  if(!reduced.matches&&!state.quiet){
    if(previous&&previous!==mode)enter(mode,mark,color,previous)
    else if(focused){
      const changed=previousLesson!==n
      const direction=changed?1:(previousStep<j?1:-1)
      for(const el of reader.querySelectorAll(changed?'.keyArt,.paperNote,.lectureText,.partQuiz,.flash':'.paperNote,.lectureText,.partQuiz,.flash')){
       el.animate([{opacity:0,transform:'translateX('+(direction*14)+'px)'},{opacity:1,transform:'none'}],{duration:310,easing:'ease-out'})
      }
    }else if(mode==='test'){
      app.querySelector('.question')?.animate([{opacity:.35},{opacity:1}],{duration:210})
    }
  }
  nav.forEach(b=>{if(b.classList.contains('active'))b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})
  previous=mode;previousLesson=n;previousStep=j
 }
 return {draw}
})()
