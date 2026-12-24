(()=>{
 const $=id=>document.getElementById(id)
 const panel=$('player'),toggle=$('listen'),input=$('spotifyUrl')
 const stations=[['Gecə orbiti','Sakit sintezator'],['Yağışlı şəhər','Yumşaq yağış səsi'],['Son işıq','Sakit piano']]
 const buttons=panel.querySelectorAll('.stations button')
 const library=$('spotifyLink').href
 const hint=$('spotifyHint').textContent
 let ctx,gain,source,station=0
 const bars=$('radioPane').querySelector('.bars')
 for(let i=0;i<45;i++){
  const bar=document.createElement('i')
  bar.style.height=(12+Math.abs(Math.sin(i*.45)*Math.cos(i*.14))*86)+'%'
  bar.style.animationDelay=-i*.19+'s'
  bars.append(bar)
 }
 function show(open){
  panel.hidden=!open
  toggle.setAttribute('aria-expanded',open)
  if(open)panel.style.top=Math.max(8,toggle.getBoundingClientRect().bottom+10)+'px'
 }
 toggle.onclick=()=>show(panel.hidden)
 $('fold').onclick=()=>{show(false);toggle.focus()}
 document.addEventListener('pointerdown',e=>{
  if(!panel.hidden&&!panel.contains(e.target)&&!toggle.contains(e.target))show(false)
 })
 document.addEventListener('keydown',e=>{
  if(!panel.hidden&&e.key==='Escape')$('fold').click()
 })
 for(const el of [panel,toggle])el.addEventListener('keydown',e=>{
  if(e.key==='Escape')$('fold').click()
  e.stopPropagation()
 })
 function listening(mode){
  if(mode)document.body.dataset.listening=mode
  else delete document.body.dataset.listening
  $('playRadio').textContent=mode==='radio'?'Dayandır':'Dinlə'
  $('unload').hidden=!['spotify','external'].includes(mode)
  $('unload').textContent=mode==='external'?'Saytın fon musiqisinə qayıt':'Önizləməni dayandır'
  $('spotifyHint').textContent=mode==='external'?'Spotify-da ▶ düyməsinə bas. Musiqini oradan idarə et.':hint
  ambience()
 }
 function stop(){
  if(source){source.stop();source.disconnect();source=null}
  $('embed').replaceChildren()
  listening('')
 }
 function tab(spotify){
  if(spotify===$('radioPane').hidden)return
  stop()
  $('musicError').textContent=''
  $('radioPane').hidden=spotify
  $('spotifyPane').hidden=!spotify
  $('radioTab').setAttribute('aria-pressed',!spotify)
  $('spotifyTab').setAttribute('aria-pressed',spotify)
 }
 $('radioTab').onclick=()=>tab(false)
 $('spotifyTab').onclick=()=>tab(true)
 // Generate seamless loops locally so playback continues when the panel is folded.
 function loop(index){
  const rate=24000,buffer=ctx.createBuffer(1,rate*32,rate),data=buffer.getChannelData(0)
  if(index===1){
   let low=0,slow=0
   for(let i=0;i<data.length;i++){
    const noise=Math.random()*2-1
    low+=.21*(noise-low)
    slow+=.018*(low-slow)
    data[i]=(low*.23+slow*.6+noise*.045)*(.82+.16*Math.sin(8*Math.PI*i/data.length))
   }
   return buffer
  }
  function note(midi,start,length,amp){
   const step=2*Math.PI*440*Math.pow(2,(midi-69)/12)/rate
   for(let j=0;j<length*rate;j++){
    const phase=step*j,t=j/rate
    const env=index===0?Math.sin(Math.PI*t/length)**2:Math.min(1,t*75)*Math.exp(-1.6*t)*Math.min(1,length-t)
    data[(start*rate+j)%data.length]+=amp*env*(Math.sin(phase)+.22*Math.sin(phase*2)+.09*Math.sin(phase*3))
   }
  }
  const chords=[[50,57,62,65,69],[46,53,60,65,69],[41,48,57,60,67],[48,55,62,64,67],[50,57,60,65,72],[43,50,58,65,69],[46,53,57,62,65],[48,55,60,62,67]]
  chords.forEach((chord,k)=>{
   if(index===0)chord.forEach((n,i)=>note(n,k*4+i*.25,8,.072))
   else [0,1,2,4,3,2,1,3].forEach((j,i)=>note(chord[j],4*k+i*.5,4,i%3?.13:.2))
  })
  return buffer
 }
 async function play(){
  try{
   if(!ctx){
    ctx=new AudioContext()
    gain=ctx.createGain()
    gain.connect(ctx.destination)
    gain.gain.value=$('level').value/100
   }
   const ready=ctx.resume()
   if(source){source.stop();source.disconnect()}
   source=ctx.createBufferSource()
   source.buffer=loop(station)
   source.loop=true
   source.connect(gain)
   source.start()
   listening('radio')
   $('musicError').textContent=''
   await ready
  }catch{stop();$('musicError').textContent='Səs açılmadı. Brauzerin səs icazəsini yoxla.'}
 }
 $('level').oninput=e=>{if(gain)gain.gain.setTargetAtTime(e.target.value/100,ctx.currentTime,.02)}
 $('playRadio').onclick=()=>source?stop():play()
 buttons.forEach((b,i)=>b.onclick=()=>{
  if(station===i)return
  station=i
  buttons.forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
  $('stationTitle').textContent=stations[i][0]
  $('genre').textContent=stations[i][1]
  if(source)play()
 })
 $('unload').onclick=stop
 function spotifyPath(){
  const match=input.value.trim().match(/^https:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(playlist|album|track)\/([A-Za-z0-9]{22})\/?(?:[?#].*)?$/)
  return match?match[1]+'/'+match[2]:''
 }
 function updateLink(){
  const path=spotifyPath()
  $('spotifyLink').href=path?'https://open.spotify.com/'+path:library
  return path
 }
 input.oninput=()=>{
  $('musicError').textContent=''
  updateLink()
 }
 function validate(e){
  const path=updateLink()
  if(!path){
   e.preventDefault()
   $('musicError').textContent='open.spotify.com ünvanlı pleylist, albom və ya mahnı linki daxil et.'
  }else $('musicError').textContent=''
  return path
 }
 $('spotifyLink').onclick=e=>{
  if(!input.value){updateLink();return}
  if(!validate(e))return
  $('embed').replaceChildren()
  listening('external')
 }
 $('spotifyPane').querySelector('form').onsubmit=e=>{
  e.preventDefault()
  const path=validate(e)
  if(!path)return
  const frame=document.createElement('iframe')
  frame.title='Spotify'
  frame.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
  frame.src='https://open.spotify.com/embed/'+path+'?theme=0'
  frame.height=path.startsWith('track/')?152:352
  $('embed').replaceChildren(frame)
  listening('spotify')
 }
})()
