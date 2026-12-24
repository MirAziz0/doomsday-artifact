const app=document.querySelector('main'),key=subject?'doom.subject.'+subject.id:'doom.ai.pdf.v3'
const topics=subject?['',...subject.topics]:['','Sİ-nin tarixi','İntellektual agentlər','Verilənlər','Maşın öyrənməsi','Neyron şəbəkələr','Mətn və görüntü','Generativ Sİ','Dil modelləri','Promptlar','Ekspert sistemləri və RAG','Avtomatlaşdırma','Dövlət idarəçiliyində Sİ']
let state={hero:1,wrong:{},past:[],run:null,quiet:matchMedia('(prefers-reduced-motion: reduce)').matches},sound=false,audio,at=0,page=''
try{state=JSON.parse(localStorage.getItem(key))||state}catch{}
if(!subject&&!state.study){try{const prior=JSON.parse(localStorage.getItem('doom.ai.40.v2'));if(prior){state.hero=prior.hero;state.quiet=prior.quiet;state.study=prior.study}}catch{}}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{document.querySelector('footer span').textContent='Bu brauzerdə yaddaş əlçatan deyil.'}}
// Position on the 40-step story, so a 10 or 20 question exam still visits all five chapters.
const tests=Math.min(40,firstTicket) // the built-in bank has one spare question after its 40
function slot(n){return n>=tests?100+n:tests<2?39:Math.round(n*39/(tests-1))}
function zone(n){const s=slot(n);return s<39?Math.floor(s/10):4}
function tone(hz){if(!sound||!audio)return
let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=hz;g.gain.value=.065;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.43);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.43)}
const music=new Audio()
music.preload='none'
// Background playlist: each track plays to the end, then the next one starts; after the last it wraps round.
const tracks=['doomsday.mp3','teaser.mp3']
let track=0
music.src=tracks[0]
music.addEventListener('ended',()=>{track=(track+1)%tracks.length;music.src=tracks[track];ambience()})
function musicOn(){return state.music!==false}
function setMusic(on){state.music=on;save();ambience()}
function ambience(){
  if(!sound||!musicOn()||document.body.dataset.listening||document.hidden||!['home','test','ending','study'].includes(page)){
    music.pause()
    return
  }
  if(music.paused)music.play().catch(error=>{
    if(error.name!=='AbortError')console.warn('Fon musiqisi səslənmədi',error)
  })
}
document.addEventListener('visibilitychange',ambience)
function modes(){
document.body.classList.toggle('quiet',state.quiet)
for(let [id,title,path] of [['focus',state.quiet?'Macəra rejimini aç':'Yalnız sualları göstər',state.quiet?'M12 2 22 7V17L12 22 2 17V7ZM2 7 12 12 22 7M12 12V22':'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15M8 12H16'],['sound',sound?'Səsi söndür':'Səsi aç','M3 9H7L12 5V19L7 15H3Z M16 9'+(sound?'Q19 12 16 15 M19 6Q25 12 19 18':'L22 15M22 9L16 15')]]){
let b=document.getElementById(id);b.title=title;b.setAttribute('aria-label',title);b.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="'+path+'"/></svg>'}}
document.querySelector('#focus').onclick=()=>{state.quiet=!state.quiet;save();modes();if(page==='test')question();else if(page==='home')home();else if(page==='ending')result(0);else window.journey?.sync()}
document.querySelector('#sound').onclick=()=>{sound=!sound;modes();if(sound){audio??=new AudioContext();audio.resume();tone(520)}ambience()};modes()
function button(text,act,cls='primary'){return '<button class="'+cls+'" onclick="'+act+'">'+text+'</button>'}
function view(content,name,nav=0,scene=false){
if(page==='planner' && name!=='planner' && location.hash==='#plan')history.replaceState(null,'',location.pathname+location.search)
page=name;roundToken++;locked=false;document.body.dataset.page=name;document.body.dataset.zone=zone(at);stageFooter();ambience()
app.innerHTML=content+(scene?arena():'');if(scene)pad()
document.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('active',i===nav));artDirection.draw(name);scrollTo(0,0);window.journey?.sync()}
const chapters=[
['Şəhərin süqutu','Zolağı dəyiş. Kristalı tut və ya qırmızı xətdən tullan.','Şəhər dağılır. On portalı keç və nüvəyə çat.'],
['Ulduz nüvəsi','Qızılı kristalı aşağı gətir. Cavab üçün A–D kristalına toxun.','Enerji dörd orbitə səpələnib. Nüvəni yenidən işə sal.'],
['Doom qalası','Zalda gəz, qızılı kristalı tap və cavab qapısını seç.','Qalanın yaddaşı möhürlənib. On zalın sirrini aç.'],
['Kainatların toqquşması','Düzgün cavab hücum, səhv cavab yayınma imkanı verir.','Qapılar açıldı. İndi Doom və müttəfiqləri ilə üz-üzəsən.'],
['Son möhür','Son cavabını seçərək zamanın axınını dəyiş.','Son bir seçim qalıb. Üç kainatın taleyi sənin əlindədir.']]
let focusChoice=-1,finalData=null
function battle(){return zone(at)===3}
function active(){let r=state.run;return page==='test'&&r&&r.answers.length===r.i&&!locked}
function dueling(){return page==='test'&&fighting()&&!typing()&&!!window.duel&&!state.classicArena&&!window.noModels}
function isScene(){return !dueling()&&page==='test'&&fighting()&&Object.hasOwn(missionShots,slot(at))}
function chime(notes,step=.08){if(!sound)return;notes.forEach((hz,i)=>setTimeout(()=>tone(hz),step*i*1000))}
function setupRun(r){if(!r)return;r.gems??=[];r.fight.phase=zone(r.ids[r.i]);r.fight.index%=4}
setupRun(state.run)
function choose(n){if(!active()||battle()&&!dueling()||typing())return;focusChoice=(n+4)%4
document.querySelectorAll('.answer').forEach((b,i)=>b.classList.toggle('target',focusChoice===i))
if(dueling())duel.aim(focusChoice)
let out=app.querySelector('.confirm');if(out){out.textContent='ABCD'[focusChoice]+' · Seç';out.disabled=false}}
function shiftBy(step){if(!active()||typing())return;choose(focusChoice===-1?(step===1?0:3):focusChoice+step);window.journey?.aim(focusChoice);tone(320+focusChoice*60)}
function collect(){
let r=state.run;if(!active()||r.gems.includes(at))return
r.gems.push(at)
if(r.gems.length%3===0)r.fight.energy=Math.min(3,r.fight.energy+1)
save();chime([580,780,980]);updateLoot()
let label=document.querySelector('.loot');if(label)label.animate([{transform:'scale(1.24)',color:'#fff'},{transform:'none'}],420)}
function updateLoot(){let r=state.run,tag=document.querySelector('.loot');if(tag)tag.textContent='◆ '+r.gems.length+'   ⚡ '+r.fight.energy+'/3'}
function journeyUI(){
let r=state.run,z=zone(at),already=r.answers.length>r.i
if(isScene())return scenePad(r,z,already)
let label=chapters[z][0],prompt=chapters[z][1]
if(already)prompt=r.answers[r.i]===0?['Portal açıldı','Nüvə enerji aldı','Möhür açıldı','','Zaman bərpa olunur'][z]:'Düzgün cavab · '+ 'ABCD'[r.order[r.i].indexOf(0)]
app.querySelector('.hud').innerHTML='<div><small>'+['I','II','III','IV','V'][z]+' / V</small><b>'+label+'</b></div><span class="loot" title="Hər 3 kristal 1 döyüş enerjisi verir"></span>'
updateLoot()
if(typing())prompt=already?'Cavab yoxlanıldı':'Cavabını mətn sahəsinə yaz.'
let controls=already||typing()?'':'<div class="pilot">'+(z===0?button('Tullan','window.journey?.jump()','jump'):'')+'<button aria-label="Əvvəlki seçim" onclick="shiftBy(-1)">‹</button><button class="confirm" disabled onclick="answer(focusChoice)">Seç</button><button aria-label="Növbəti seçim" onclick="shiftBy(1)">›</button></div>'
app.querySelector('.pad').innerHTML='<div class="command"><span>'+prompt+'</span>'+controls+'</div>'
}
function epilogue(record){
finalData=record;let n=score(record),total=record.ids.length,tier=n>=total*.8?2:n>=total*.5?1:0
view('<section class="intro"><div class="label">Final · '+n+' / '+total+'</div><h2 class="ending">'+['Zaman çatladı','Şəhər xilas oldu','Kainatlar birləşdi'][tier]+'</h2><p>'+['Portal açıq qaldı. Səhv etdiyin suallara qayıdıb növbəti cəhdə hazırlaş.','Şəhərdə işıqlar yenidən yandı. Qalan çatları bağlamaq üçün səhvlərini təkrarla.','Nüvə sabitləşdi. Qalanın üzərində yeni gün başlayır.'][tier]+'</p><div class="row wrap">'+button('Nəticəni gör','result(0)')+button('Finalı yenidən göstər','epilogue(state.past[0])','line')+'</div></section>','ending',2,true)
chime(tier===2?[196,294,392,494,587,784]:[164,246,329,392],.3)}
function span(z){const all=[...Array(tests).keys()].filter(n=>zone(n)===z);return all.length>1?(all[0]+1)+'–'+(all.at(-1)+1):all.length?all[0]+1:''}
function mapBar(){
let z=zone(at),r=state.run
return '<ol class="route">'+chapters.map(([name],i)=>'<li class="'+(z===i?'current':z>i?'lit':'')+'"><span>'+span(i)+'</span><b>'+['Şəhər','Nüvə','Qala','Döyüş','Final'][i]+'</b></li>').join('')+'</ol>'}
function home(){
let r=state.run;at=r?r.ids[r.i]:0
view(`<section class="intro"><div class="label">İmtahana hazırlıq · ${tests} sual</div><h1>DOOMSDAY</h1><div class="subtitle">THE LAST EXAM</div>
<p>${r?(r.retry?'Səhvlərin təkrarı':worlds[zone(at)])+' · '+r.answers.length+' / '+r.ids.length+' sual cavablandırılıb.':!fighting()?'Seçdiyin fənnin suallarını cavablandır və səhvlərini izahlarla təkrarla.':'Dağılan şəhərdən Doom qalasına qədər beş mərhələni keç. Hər düzgün cavabla kainatı bərpa et.'}</p>
<button class="subjectPick" onclick="subjectPage.show()"><small>Fənn</small><b>${subjectName}</b><small>Dəyiş ›</small></button>${mapBar()}<div class="row wrap">${button(r?'Davam et':fighting()?'Macəraya başla':'Sınağa başla',r?'question()':'start()')}${button('⚔ 3D arena','eclipseArena.open()','line arenaOpen')}${r?button('Yeni sınaq','start()','line'):''}${button(fighting()?'Yalnız test':'3D rejim',"document.getElementById('focus').click()",'line')}</div>
<div class="homeExtra"><button onclick="study.open()"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20"/></svg>${state.study?.opened?'Oxumağa davam et':'Dərsləri oxu'}</button>
<button onclick="study.practice()"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 16L17 3L21 7L8 20L3 21Z M14 6L18 10"/></svg>Yazılı məşq</button></div></section>`,'home',0,true)}
function stageFooter(){
let n=document.querySelector('footer span:last-child')
if(dueling()){n.textContent=pending()?'Space · Döyüş':battle()&&active()?'1–4 · Cavab    A / D · Seç    Enter · Təsdiq':active()?'A / D · Seç    Enter · Təsdiq    Space · Kristal':'Enter · Davam';return}
if(page==='test'&&isScene()&&!battle()){n.textContent=active()?'Space · Kristal qazan':'Enter · Davam';return}
if(typing()){n.textContent='Yazılı cavab · mənbə üzrə yoxlama';return}
n.textContent=page==='test'&&!battle()&&fighting()?['A / D · Zolaq    Space · Tullan    Enter · Seç','A / D · Fırlat    Enter · Seç','W A S D · Gəz    E · Qapını aç','','A / D · Möhürü dəyiş    Enter · Seç'][zone(at)]:page==='test'?'1–4 · Cavab    Space · Döyüş    Enter · Davam':page==='home'?'Doomsday  /  The Last Exam':'Nəticələr bu brauzerdə saxlanır.'}

const worlds=chapters.map(c=>c[0])
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// The 3D arena runs 45 questions: the 40 PDF questions plus 5 written exam tickets, one closing each of rounds 1–5.
function arenaIds(){
 let picked=[],seen=new Set()
 for(const k of shuffle(tickets.map((_,i)=>i)))if(picked.length<5&&!seen.has(tickets[k].lecture)){seen.add(tickets[k].lecture);picked.push(k)}
 picked.sort((a,b)=>tickets[a].lecture-tickets[b].lecture)
 let ids=bank.slice(0,tests).map((_,i)=>i)
 picked.forEach((k,j)=>ids.splice(Math.round([7,14,22,29,37][j]*tests/40),0,firstTicket+k))
 return ids}
// Five more arena questions become open (typed, graded by Claude): one explanatory PDF question in each of rounds 2–6.
const openable=subject?subject.questions.flatMap((q,i)=>q.open?[i]:[]):[3,4,5,7,8,11,12,13,16,17,18,20,21,22,24,25,26,27,28,29,30,33,35,36,37,38,39]
function arenaOpen(ids,from=0){
 // Ten typed questions per run: written tickets count, the rest are explanatory PDF questions spread across the six rounds.
 const want=Math.round(ids.length*10/45)-ids.filter(id=>id>=firstTicket).length,ends=[0,8,15,23,30,38,45].map(e=>Math.round(ids.length*e/45))
 const parts=ends.slice(1).map((e,k)=>shuffle(ids.map((_,i)=>i).filter(i=>i>=ends[k]&&i<e&&i>=from&&openable.includes(ids[i])))),open=[]
 const turn=[1,2,3,4,5,0]
 while(open.length<want&&parts.some(p=>p.length))for(const k of turn)if(open.length<want&&parts[k].length)open.push(parts[k].pop())
 return open.sort((x,y)=>x-y)}
function openAt(r=state.run,i=r?.i){
 if(!r?.ids)return false
 if(!r.retry&&!r.open){r.open=arenaOpen(r.ids,r.answers.length);save()}
 return r.ids[i]>=firstTicket||!!r.open?.includes(i)}
function start(retry=false,arena=false){
if(state.run&&!confirm('Yarımçıq cəhdi dayandırıb yenisinə başlamaq istəyirsən?'))return
let ids=retry?Object.keys(state.wrong).map(Number):arena?arenaIds():bank.slice(0,tests).map((_,i)=>i)
if(!ids.length)return home()
let slots=shuffle(ids.map((_,i)=>i%4))
state.run={gems:[],fight:newFight(zone(ids[0])),ids,i:0,answers:[],retry,order:ids.map((_,i)=>{let a=shuffle([1,2,3]);a.splice(retry?Math.floor(Math.random()*4):slots[i],0,0);return a})}
if(arena){state.run.arena=true;state.run.open=arenaOpen(ids)}
save();tone(392);question()}
function ref(id){if(subject)return topics[bank[id][0]]+' · '+(id>=firstTicket?tickets[id-firstTicket].pages:[subject.questions[id].at]).map(sourceLabel).join('; ');if(id>=firstTicket)return ticketRef(tickets[id-firstTicket]);let [m,p,no]=readings[id];return 'M'+m+' · səh. '+p+' · № '+no}
function typing(){return page==='test'&&(state.run?.type==='text'||openAt())}
function setType(type){if(!active())return;state.run.type=type?'text':0;save();question()}
function question(){
 const r=state.run,{ids,i,answers,order,retry}=r
 at=ids[i];focusChoice=-1
 let [m,p,q,...o]=bank[at],a=answers[i],done=a!=null,ok=a===0,item=r.written?.[i]
 const ticket=openAt(r,i)
 let options=ticket?'':completion(at)+order[i].map((v,j)=>'<button class="answer" onclick="answer('+j+')"><b>'+ 'ABCD'[j]+'</b><span>'+optionsPDF[at][v]+'</span></button>').join('')
 let entry=ticket?writing(at,r.draft||''):'<div class="switcher"><button class="'+(r.type!=='text'?'on':'')+'" onclick="setType(0)">Variantlar</button><button class="'+(r.type==='text'?'on':'')+'" onclick="setType(\'text\')">Özün yaz</button></div>'+(r.type==='text'?writing(at,r.draft||''):options)
 let report=done?'<div class="reason" role="status">'+(item?'<blockquote>'+esc(item.text)+'</blockquote>'+feedback(at,item):'<h3 class="'+(ok?'correct':'incorrect')+'">'+(ok?'Düzdür':'Səhvdir')+'</h3>'+(!ok?'<small>Seçimin</small><p>'+o[a]+'</p>':'')+'<small>Düzgün cavab · '+ 'ABCD'[order[i].indexOf(0)]+' · '+optionsPDF[at]?.[0]+'</small><p>'+o[0]+'</p>')+source(at)+'</div><div class="turn">'+(pendingFor(i)?'<small>Arenada hərəkətini seç.</small>':button(nextLabel(),'next()'))+'</div>':''
 view(`<section class="panel exam" translate="no"><div class="row spread"><span class="label">${retry?'Təkrar':topics[m]}</span><b>${i+1} / ${ids.length}</b></div><div class="progress"><div style="width:${100*answers.length/ids.length}%"></div></div><small>${ref(at)}</small><h2 class="question">${q}</h2>${done?report:entry}</section>`,'test',0,true)
 if(done&&pending())app.querySelector('.scene').scrollIntoView({block:'nearest'})
}
function recordText(item){
 if(!active())return
 const r=state.run
 ;(r.written??={})[r.i]=item
 if(item.verdict!=='correct')(state.missed??={})[at]=item
 submitAnswer(item.verdict==='correct'?0:4,0)
}
function pendingFor(i){return battle()&&fighting()&&!state.run.fight.log[i]}
function answer(j){
let r=state.run;if(!active()||typing()||!Number.isInteger(j)||j<0||j>3)return
submitAnswer(r.order[r.i][j],j)}
function submitAnswer(v,j){const r=state.run;r.draft='';r.answers.push(v)
if(dueling())duel.result(j,v===0)
if(v===0){delete state.wrong[at];tone(660)}else{state.wrong[at]=v;tone(175)}
save();question();if(dueling())return;if(isScene()&&!battle())window.mission?.fire(v===0);else if(fighting()&&!battle())window.journey?.respond(j,v===0)}
function next(){if(page!=='test')return;let r=state.run;if(!r||r.answers.length<=r.i||pending()||locked)return
let f=r.fight
if(f.enemy===0){f.index++;f.enemy=5}
if(f.hp===0){f.hp=4;f.energy=0}
if(slot(r.ids[r.i+1])>=36&&slot(at)<36){f.enemy=5;f.index=0}if(r.i+1<r.ids.length&&zone(r.ids[r.i+1])!==zone(at)){f.index=0;f.hp=4;f.enemy=5;f.phase=zone(r.ids[r.i+1])}

if(++r.i<r.ids.length){save();question();return}
let record={victories:r.victories||0,written:r.written,gems:r.gems,fight:r.fight,ids:r.ids,answers:r.answers,date:Date.now(),retry:r.retry}
state.past.unshift(record);state.run=null;save();tone(780);if(!record.retry&&fighting())epilogue(record);else result(0)}
function score(r){return r.answers.filter(v=>v===0).length}
function review(id,v,item=state.missed?.[id]){let [m,p,q,...o]=bank[id];return `<div class="item"><small>${ref(id)}</small><b>${q}</b><p>Seçimin · ${v===4?esc(item?.text||''):o[v]}</p>${v===4&&item?feedback(id,item):'<p>Düzgün cavab · '+o[0]+'</p>'}${source(id)}</div>`}
function result(i){let r=state.past[i],s=score(r),n=r.ids.length
let stats=topics.map((t,m)=>{let list=r.ids.map((id,j)=>+bank[id][0]===m?r.answers[j]:null).filter(v=>v!==null);return list.length?'<div class="row spread"><span>'+t+'</span><b>'+list.filter(v=>!v).length+' / '+list.length+'</b></div>':''}).join('')
view(`<section class="panel wide"><div class="label">${r.retry?'Təkrar':'Sınaq'} · Nəticə</div><div class="score">${Math.round(100*s/n)}%</div><h2>${s} düzgün · ${n-s} səhv</h2>${summary(r)}
<div class="row wrap">${Object.keys(state.wrong).length?button('Qalan səhvləri təkrarla','start(true)'):''}${button('Yeni sınaq','start()','line')}</div>
<h2>Mövzular üzrə</h2>${stats}${n>s?'<h2>Bu cəhddəki səhvlər</h2>':''}${r.ids.map((id,j)=>r.answers[j]?review(id,r.answers[j],r.written?.[j]):'').join('')}</section>`,'result',2)}
function errors(){let a=Object.entries(state.wrong)
view('<section class="panel wide"><h2>Səhvlərim ('+a.length+')</h2>'+(a.length?button('Səhvləri təkrarla','start(true)')+a.map(([id,v])=>review(id,v)).join(''):'<p>Hələlik təkrarlanacaq səhv yoxdur.</p>'+button('Sınağa qayıt','home()'))+'</section>','errors',1)}
function archive(){
 try{
 const old=['v2','v1'].flatMap(v=>JSON.parse(localStorage.getItem('doom.ai.40.'+v))?.past||[])
 return old.length?'<h2>Əvvəlki sınaqlar</h2>'+old.map(r=>'<div class="item">'+new Date(r.date).toLocaleString('az-AZ')+' · '+score(r)+' / '+r.ids.length+'</div>').join(''):''
 }catch{return ''}
}
function historyPage(){view('<section class="panel wide"><h2>Nəticələr</h2>'+ (state.past.map((r,i)=>`<div class="item row spread wrap"><div>${r.retry?'Təkrar':'Sınaq'} · ${score(r)} / ${r.ids.length}<small>${new Date(r.date).toLocaleString('az-AZ')}</small></div>${button('Ətraflı','result('+i+')','line')}</div>`).join('')||'<p>İlk sınağını tamamlayanda nəticən burada görünəcək.</p>'+button('Sınağa qayıt','home()'))+archive()+'</section>','history',2)}
addEventListener('keydown',e=>{
if(e.altKey||e.ctrlKey||e.metaKey)return
if(e.target.matches('textarea,input,select'))return
if(page!=='test')return
let k=e.key.toLowerCase()
if(dueling()&&active()){
 if(e.code==='Space'&&!e.target.matches('button:not(.duelCatch)')){e.preventDefault();if(!e.repeat)duel.catchGem();return}
 if(['arrowleft','arrowright','a','d'].includes(k)){e.preventDefault();if(!e.repeat)shiftBy(k==='a'||k==='arrowleft'?-1:1);return}
 if(k==='enter'&&focusChoice>=0&&!e.target.matches('button')){e.preventDefault();if(!e.repeat)answer(focusChoice);return}
}
if(isScene()&&active()&&!battle()&&e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)gain();return}
if(active()&&typing())return
if(!dueling()&&!battle()&&active()&&fighting()){
if(zone(at)===0&&e.code==='Space'&&(e.target.tagName!=='BUTTON'||e.target.closest('.pilot'))){e.preventDefault();window.journey?.jump();return}
if(!isScene()&&zone(at)===2&&'wasd'.includes(k))return
if(['arrowleft','arrowright','a','d'].includes(k)){e.preventDefault();if(!e.repeat)shiftBy(k==='arrowleft'||k==='a'?-1:1);return}
if(k==='e'||(k==='enter'&&(e.target.tagName!=='BUTTON'||e.target.closest('.pilot')))){e.preventDefault();if(!e.repeat&&focusChoice>=0)answer(focusChoice);return}}
if(e.repeat)return
if(/^[1-4]$/.test(e.key))answer(+e.key-1)
if(e.code==='Space'&&pending()&&e.target.tagName!=='BUTTON'){e.preventDefault();playTurn()}
if(k==='enter'&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='SUMMARY')next()})
// Playable characters (roster index: special move). Each one has a GLB in modeller/ and a portrait in art/
const opponents=[19,21,0,14],powers={0:'Yaşıl ildırım',1:'İldırım',2:'Enerji dalğası',3:'Qalxan zərbəsi',4:'Metal qol',5:'Vibranium pəncə',6:'Nəhəng zərbə',8:'Okean qəzəbi',9:'Daş yumruq',10:'On halqa',11:'Dul sancması',12:'Vəhşi sıçrayış',13:'Qamma gücü',15:'Alov dalğası',16:'Qırmızı zərbə',19:'İllüziya',20:'Zehin dalğası',21:'Maqnit sahəsi',22:'Teleport zərbəsi',23:'Forma dəyişmə',24:'Optik şüa',25:'Kinetik kart',26:'Elastik zərbə',27:'Qanad hücumu',28:'Pəncə hücumu',29:'Üçlü zərbə'}
const noModel=id=>!!window.missingModels?.includes(id)
const fighters=[1,2,3,27,4,28,5,6,8,9,10,11,12,13,15,16,20,22,23,24,25,26,19,21,0,29].filter(id=>!noModel(id))
if(!powers[state.hero]||noModel(state.hero))state.hero=1
let locked=false,roundToken=0
function newFight(z){return {hp:4,enemy:5,energy:0,kills:0,falls:0,perfect:0,phase:z,index:0,log:[],played:0}}
function fighting(){return !window.eclipseArena?.on&&!state.quiet&&!document.body.classList.contains('flat')}
function enemy(){let f=state.run?.fight;
// A battle cannot show one model on both sides.
return [slot(at)>=36?0:opponents[(f?.index||0)%2],19,21,0].find(id=>id!==state.hero&&id!==state.run?.duelHero)}
function selectFighter(n){
if(n===state.hero||!powers[n])return
state.hero=n;save();tone(440);showFighter('smooth');window.journey?.sync()}
function stepFighter(d){selectFighter(fighters[(fighters.indexOf(state.hero)+d+fighters.length)%fighters.length])}
function showFighter(behavior='instant'){
const list=app.querySelector('.cast');if(!list)return
for(const b of list.children){const on=+b.dataset.hero===state.hero;b.classList.toggle('picked',on);b.setAttribute('aria-pressed',on);if(on)list.scrollTo({left:b.offsetLeft-(list.clientWidth-b.offsetWidth)/2,behavior:state.quiet?'instant':behavior})}
app.querySelector('.castTitle').innerHTML='<small>Personajını seç</small><b>'+roster[state.hero][0]+'</b><small>⚡ '+powers[state.hero]+'</small>'}
function selectors(){return '<div class="castTitle" aria-live="polite"></div><div class="choose"><button class="castStep" aria-label="Əvvəlki personaj" onclick="stepFighter(-1)">‹</button><div class="cast" role="group" aria-label="Personajını seç">'+fighters.map(n=>'<button data-hero="'+n+'" title="'+powers[n]+'" onclick="selectFighter('+n+')"><img src="art/cast-'+n+'.webp" alt="">'+roster[n][0]+'</button>').join('')+'</div><button class="castStep" aria-label="Növbəti personaj" onclick="stepFighter(1)">›</button></div>'}
function arena(){return '<div class="scene"><div class="hud"></div><div class="stage" aria-label="3D səhnə"></div><div class="pad"></div></div>'}
function hud(){
let f=state.run?.fight||newFight(0),n=enemy()
const hp=(id,v,max)=>'<div><b>'+roster[id][0]+'</b><small>'+v+' / '+max+'</small><div class="hp"><i style="width:'+100*v/max+'%"></i></div></div>'
app.querySelector('.hud').innerHTML=hp(state.hero,f.hp,4)+'<em>VS</em>'+hp(n,f.enemy,5)}
function pending(){let r=state.run;return battle()&&page==='test'&&r&&r.answers.length>r.i&&!r.fight.log[r.i]&&fighting()}
function pad(){
let area=app.querySelector('.pad');if(!area)return
let r=state.run,f=r?.fight||newFight(0)
if(page==='home'||page==='ending'){app.querySelector('.hud').remove();area.innerHTML=page==='ending'?'':'<button class="landscape" title="3D mühiti dəyiş"></button>'+selectors();showFighter();return}
if(dueling()){
 duel.panel()
 if(!battle()||active())return
}else if(!typing()&&fighting()&&window.duel)duel.switchButton()
if(!battle())return journeyUI()
if(!dueling())hud()
let msg=f.log[r.i],ok=r.answers[r.i]===0
let status='<div class="details"><span>⚡ '+f.energy+' / 3</span><span>'+worlds[zone(at)]+'</span><span>Qələbə · '+f.kills+'</span></div>'
if(!pending()){area.innerHTML=status+'<div class="notice">'+(msg||'Cavabını seç. Düz tapsan, hücum səndədir.')+'</div>';return}
area.innerHTML=status+'<div class="notice">'+(ok?'Ağ xətt yaşıl sahədə olanda vur. Zərbə ikiqat olsun!':'Ağ xətt yaşıl sahədə olanda bas və yayın!')+'</div><div class="track"><i></i><b></b></div><div class="row wrap fightBtns">'+button(ok?'Hücum et':'Yayın','playTurn(false)')+(ok&&f.energy===3?button('⚡ '+powers[state.hero]+' · 3','playTurn(true)','line'):!ok&&f.energy?button('Qalxan · 1 ⚡','playTurn(true)','line'):'')+'</div>'

}
function nextLabel(){let {ids,i}=state.run;return i===ids.length-1?(fighting()&&!state.run.retry?'Finalı aç':'Nəticəni gör'):zone(at)!==zone(ids[i+1])&&fighting()?worlds[zone(ids[i+1])]+' · Davam':'Növbəti sual'}
function playTurn(special=false){
if(!pending()||locked)return
let r=state.run,f=r.fight,ok=r.answers[r.i]===0
if(special&&f.energy<(ok?3:1))return
let needle=app.querySelector('.track b').getBoundingClientRect(),area=app.querySelector('.track i').getBoundingClientRect()
let hit=special||needle.x+needle.width/2>=area.x&&needle.x+needle.width/2<=area.right
let damage=special?3:hit?2:1
if(ok){f.enemy=Math.max(0,f.enemy-damage);f.energy=special?0:Math.min(3,f.energy+1);if(!f.enemy)f.kills++}
else if(special){f.energy--}else if(!hit){f.hp--;if(!f.hp)f.falls++}
if(hit&&!special)f.perfect++
f.played++
let text=ok?(special?powers[state.hero]:hit?'İkiqat zərbə':'Zərbə')+' · −'+damage+' HP'+(!f.enemy?' · Qələbə!':''):special?'Qalxan hücumu dayandırdı':hit?'Hücumdan yayındın!':f.hp?'Rəqib səni vurdu · −1 HP':'Rəqib qalib gəldi. Növbəti sualda yenidən başla.'
f.log[r.i]=text;save();locked=true
let id=++roundToken
app.querySelector('.pad').innerHTML='<div class="notice">'+(special?ok?powers[state.hero]:'Qalxan!':ok?'Hücum!':'Rəqibin hücumu!')+'</div>'
if(dueling())duel.strike(ok,hit,special);else window.journey?.strike(ok,hit,special,!f.hp||!f.enemy);if(isScene())window.mission?.fire(ok,hit)
tone(ok?392:175)
setTimeout(()=>{if(roundToken!==id)return;hud();if(dueling())duel.battleNames();tone(ok?hit?825:510:hit?610:112)},560)
setTimeout(()=>{if(roundToken!==id)return;locked=false;pad()
let turn=app.querySelector('.turn');turn.innerHTML=button(nextLabel(),'next()')
if(innerWidth<=760)app.querySelector('.reason').scrollIntoView({block:'center',behavior:'smooth'})
},1370)}
function source(id){return button('Mövzunu oxu','study.topic('+id+')','linkNote')}
function summary(r){let f=r.fight;return f?.played||r.victories||r.gems?.length?'<div class="stats">◆ '+(r.gems?.length||0)+' kristal · '+(f.kills+(r.victories||0))+' qələbə · '+f.falls+' məğlubiyyət · '+f.perfect+' dəqiq hərəkət</div>':''}

home()
