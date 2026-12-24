// "Fənlər": the user's subjects. Sources go to the local server, which builds questions and lessons with Claude or Codex.
const subjectPage=(()=>{
 const problems={login:'Hesaba giriş yoxdur. Terminalda «claude» və ya «codex login» yazıb daxil ol, sonra davam et.',limit:'Planının istifadə limiti dolub. Limit yenilənəndə davam et: hazır mövzular saxlanılıb.',
  missing:'Seçilmiş proqram tapılmadı. Claude Code və ya Codex CLI quraşdır.',model:'Suallar hazırlanmadı. Yenidən cəhd et: hazır mövzular saxlanılıb.',stopped:'Hazırlıq yarımçıq qalıb. Davam et: hazır mövzular saxlanılıb.',
  file:'Fayl oxunmadı. PDF, DOCX, PPTX, TXT və ya MD seç.',empty:'Mənbədə mətn çox azdır. Skan edilmiş PDF oxunmur: mətnli fayl seç və ya mətni yapışdır.',large:'Mənbə çox böyükdür. 500 səhifəyə qədər material seç.',
  python:'Mənbələri oxumaq üçün Python və pypdf lazımdır: pip install pypdf',input:'Fənnin adını və mənbələri yoxla.'}
 let data=null,timer=0,busy=false,note=''
 async function call(action,input){
  const r=await fetch('/subjects/'+action,input?{method:'POST',headers:{'Content-Type':'application/json','X-Doom':'exam'},body:JSON.stringify(input)}:{})
  const out=await r.json().catch(()=>({}))
  if(!r.ok)throw Error(problems[out.error]||({413:'Fayllar çox böyükdür. Cəmi 40 MB-a qədər seç.',429:'Başqa fənn hazırlanır. Bitməsini gözlə.'})[r.status]||'Əməliyyat alınmadı. Yenidən yoxla.')
  data=out
 }
 function card(s){
  const on=data.active===s.id,ready=s.status==='ready'
  const info=ready?(s.id?s.questions+' test · '+s.written+' yazılı sual · '+s.total+' mövzu':firstBuiltIn):s.status==='failed'?problems[s.error]||problems.model:s.total?'Hazırlanır · '+s.done+' / '+s.total+' mövzu':'Mənbələr mövzulara bölünür…'
  return `<article class="subjectCard ${on?'on':''}"><div class="row spread wrap"><h3>${esc(s.name)}</h3>${on?'<span class="tag">Seçilib</span>':''}</div>
   <p ${s.status==='failed'?'class="problem"':''}>${esc(info)}</p>${s.files.length?'<small>'+esc(s.files.join(' · '))+'</small>':''}
   ${s.status==='working'?`<div class="progress" role="progressbar" aria-label="Hazırlanır" aria-valuemin="0" aria-valuemax="${s.total||1}" aria-valuenow="${s.done}"><div style="width:${s.total?Math.max(4,100*s.done/s.total):4}%"></div></div>`:''}
   <div class="row wrap">${ready?(on?button('Sınağa keç','home()'):button('Bu fənni seç',`subjectPage.select('${s.id}')`)):s.status==='failed'?button('Davam et',`subjectPage.retry('${s.id}')`):''}
   ${s.id?button(s.status==='working'?'Dayandır və sil':'Sil',`subjectPage.remove('${s.id}')`,'minor'):''}</div></article>`
 }
 const firstBuiltIn='40 test · 36 yazılı sual · 12 mövzu · hazır nümunə'
 function cards(){
  const box=app.querySelector('.subjectList');if(!box)return
  box.innerHTML=[...data.subjects,{id:'',name:'Süni intellekt',files:[],status:'ready'}].map(card).join('')
  app.querySelectorAll('[name=engine]').forEach(r=>r.checked=r.value===data.engine)
  const working=data.subjects.some(s=>s.status==='working')
  app.querySelector('.addSubject [type=submit]').disabled=busy||working
  app.querySelector('.subjectStatus').textContent=note
  clearTimeout(timer)
  if(working)timer=setTimeout(()=>{if(page==='subjects')call('list').then(cards,()=>{timer=setTimeout(refresh,4000)})},2000)
 }
 function refresh(){if(page==='subjects')call('list').then(cards,e=>{note=e.message;const s=app.querySelector('.subjectStatus');if(s)s.textContent=note})}
 async function act(work,wait=''){
  if(busy)return
  busy=true;note=wait;if(data)cards()
  try{await work();note=''}catch(e){note=e.name==='TypeError'?'Yerli server cavab vermir. Doomsday-i yenidən aç.':e.message}
  busy=false;if(page==='subjects'&&data)cards()
 }
 const read=file=>new Promise((ok,no)=>{const r=new FileReader();r.onerror=()=>no(Error('Fayl oxunmadı.'));r.onload=()=>ok({name:file.name,data:r.result.split(',')[1]||''});r.readAsDataURL(file)})
 function submit(e){
  e.preventDefault()
  const f=e.currentTarget,x=f.elements,files=[...x.files.files]
  if(!files.length&&x.notes.value.trim().length<400){note='Ən azı bir fayl seç və ya 400 simvoldan uzun mətn yapışdır.';return cards()}
  act(async()=>{
   if(files.length>20||files.reduce((n,a)=>n+a.size,0)>40*1024*1024)throw Error('Ən çox 20 fayl və cəmi 40 MB seç.')
   await call('add',{name:x.name.value,count:+x.count.value,notes:x.notes.value,files:await Promise.all(files.map(read))})
   f.reset()
  },'Mənbələr oxunur…')
 }
 function show(){
  if(!here){
   view(`<section class="panel wide subjects"><h2>Fənlər</h2><p>Öz fənnin üçün sual hazırlamaq Claude və ya Codex planınla, öz kompüterində işləyir. Layihəni GitHub-dan yüklə və başlat. Bu səhifədə hazır «Süni intellekt» nümunəsini sınaya bilərsən.</p>${button('Sınağa qayıt','home()')}</section>`,'subjects',5);return
  }
  view(`<section class="panel wide subjects"><h2>Fənlər</h2><div class="subjectGrid"><div class="subjectList"></div>
   <form class="addSubject" onsubmit="subjectPage.submit(event)"><h3>Yeni fənn</h3>
   <label>Fənnin adı<input name="name" maxlength="80" required placeholder="Məsələn, Biologiya"></label>
   <label>Mənbələr<input type="file" name="files" multiple accept=".pdf,.docx,.pptx,.txt,.md"><small>PDF, Word, PowerPoint və ya mətn · cəmi 40 MB</small></label>
   <label>Və ya mətni yapışdır<textarea name="notes" rows="3" maxlength="200000"></textarea></label>
   <label>Test suallarının sayı<select name="count"><option value="10">10 · qısa</option><option value="20" selected>20 · orta</option><option value="40">40 · tam sınaq</option></select></label>
   <fieldset><legend>Sualları hazırlayan</legend><label><input type="radio" name="engine" value="claude" onchange="subjectPage.engine(this.value)">Claude</label><label><input type="radio" name="engine" value="codex" onchange="subjectPage.engine(this.value)">Codex</label></fieldset>
   <button class="primary" type="submit">Sualları hazırla</button><p class="subjectStatus" role="status"></p>
   <small>Mənbənin mətni seçdiyin xidmətə göndərilir və planının limitindən istifadə olunur. Fayllar kompüterində saxlanır.</small></form></div></section>`,'subjects',5)
  if(data)cards();refresh()
 }
 return {show,submit,
  select:id=>act(async()=>{await call('select',{id});location.reload()}),
  retry:id=>act(()=>call('retry',{id})),
  remove:id=>{const s=data.subjects.find(s=>s.id===id);if(!s||!confirm(s.name+' fənni və sualları silinsin?'))return
   act(async()=>{const was=data.active===id;await call('remove',{id});try{localStorage.removeItem('doom.subject.'+id)}catch{}if(was)location.reload()})},
  engine:name=>act(async()=>{await call('engine',{engine:name});location.hash='#fenler';location.reload()}),
  fromExam:async id=>{await call('add',{exam:id,count:20});show()}}
})()
addEventListener('DOMContentLoaded',()=>{if(location.hash==='#fenler'){history.replaceState(null,'',location.pathname);subjectPage.show()}})
