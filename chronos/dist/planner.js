const examPlanner = (() => {
  const content = document.createElement('div')
  content.className='plannerGrid'
  content.innerHTML = `<section class="plannerCard"><h3>İmtahan cədvəli</h3>
    <div class="examList"></div>
    <details><summary>İmtahan əlavə et</summary><form>
    <div class="plannerFields"><label>Fənn<input name="subject" maxlength="120" required></label>
    <label>İmtahan günü<input name="date" type="date" required></label></div>
    <label>Mövzular və qeydlər<textarea name="notes" maxlength="12000" rows="2"></textarea></label>
    <label>Materiallar<input type="file" name="files" multiple accept=".pdf,.docx,.pptx,.txt,.md"></label>
    <small>PDF, Word, PowerPoint və ya mətn · cəmi 20 MB</small>
    <button class="primary">İmtahanı saxla</button></form></details>
    <small class="plannerReminder">Hər imtahana 7 gün qalmış, server işləyərkən kompüterdə bildiriş görünür.</small></section>
    <section class="plannerCard"><h3>Hazırlıq planı</h3><div class="planText"></div><button class="makePlan primary">${engineName} ilə plan qur</button><p class="planStatus" role="status"></p>
    </section>`
  const find = selector=>content.querySelector(selector)
  const form=find('form'),status=find('.planStatus'),generate=find('.makePlan')
  const localDate=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
  let data={exams:[],plan:''},working=false
  async function request(action,input){
    const response=await fetch('/planner/'+action,input===undefined?{}:{
      method:'POST',headers:{'Content-Type':'application/json','X-Doom':'exam'},body:JSON.stringify(input)})
    if(!response.ok){
      const result=await response.json().catch(()=>({}))
      throw Error(({login:engineName+' hesabına daxil ol və yenidən yoxla.',limit:engineName+' istifadə limiti dolub.',missing:engineName+' proqramı tapılmadı.'})[result.error]||
        ({413:'Materialları 20 MB-dək seç.',422:'Material oxunmadı. Mətnli fayl seç və ya mövzuları qeydlərə yaz.',503:engineName+' planı hazırlaya bilmədi. Yenidən yoxla.',429:'Plan hazırlanır. Bir az gözlə.'})[response.status]||'Əməliyyat alınmadı. Yenidən yoxla.')
    }
    data=await response.json()
    render()
  }
  function render(){
    const list=find('.examList')
    list.replaceChildren()
    for(const exam of data.exams){
      const row=document.createElement('section'),label=document.createElement('strong'),info=document.createElement('small'),remove=document.createElement('button')
      label.textContent=exam.subject+' · '+new Date(exam.date+'T12:00:00').toLocaleDateString('az-AZ')
      info.textContent=[exam.notes,...exam.files].filter(Boolean).join(' · ')
      remove.textContent='Sil';remove.type='button';remove.setAttribute('aria-label',exam.subject+' imtahanını sil')
      remove.onclick=()=>{if(confirm(exam.subject+' imtahanı və materialları silinsin?'))perform(()=>request('remove',{id:exam.id}))}
      row.append(label,remove,info)
      if(exam.files.length||exam.notes.length>=400){
        const make=document.createElement('button')
        make.type='button';make.className='makeExam';make.textContent='Bu materiallardan sınaq hazırla'
        make.onclick=()=>perform(()=>subjectPage.fromExam(exam.id),'Mənbələr oxunur…')
        row.append(make)
      }
      list.append(row)
    }
    find('.planText').textContent=data.plan||(data.exams.length?'Cədvələ və materiallara əsasən gündəlik planını hazırla.':'Plan qurmaq üçün ilk imtahanını əlavə et.')
    generate.disabled=working||!data.exams.some(e=>e.date>=localDate())
    find('details').open=!data.exams.length
  }
  async function perform(fn,message=''){
    if(working)return
    working=true;status.textContent=message
    const controls=content.querySelectorAll('form button,.makePlan,.examList button')
    controls.forEach(b=>b.disabled=true)
    try{await fn();status.textContent=''}catch(e){status.textContent=e.message}
    finally{working=false;controls.forEach(b=>b.disabled=false);generate.disabled=!data.exams.some(e=>e.date>=localDate())}
  }
  function fileData(file){
    return new Promise((resolve,reject)=>{
      const reader=new FileReader()
      reader.onerror=()=>reject(Error('Fayl oxunmadı.'))
      reader.onload=()=>resolve({name:file.name,data:reader.result.split(',')[1]})
      reader.readAsDataURL(file)
    })
  }
  form.onsubmit=e=>{
    e.preventDefault()
    perform(async()=>{
      const fields=form.elements,files=Array.from(fields.files.files)
      if(files.length>20||files.reduce((n,f)=>n+f.size,0)>20*1024*1024)throw Error('Bir imtahan üçün ən çox 20 fayl və cəmi 20 MB seç.')
      await request('add',{subject:fields.subject.value,date:fields.date.value,notes:fields.notes.value,files:await Promise.all(files.map(fileData))})
      form.reset()
    },'Saxlanılır…')
  }
  generate.onclick=()=>perform(()=>request('plan',{}),engineName+' materiallara uyğun plan hazırlayır…')
  function show(){
    view('<section class="panel wide examPlanner" aria-labelledby="plannerTitle"><h2 id="plannerTitle">İmtahan planım</h2></section>','planner',4)
    app.querySelector('.examPlanner').append(content)
    if(location.hash!=='#plan')history.replaceState(null,'','#plan')
    form.elements.date.min=localDate()
    perform(()=>request('list'))
  }
  window.addEventListener('DOMContentLoaded',()=>{if(location.hash==='#plan')show()})
  return {show}
})()
