const here=location.protocol==='http:'&&location.hostname==='127.0.0.1'
const localStudy='http://127.0.0.1:48561',hostedStudy='https://doomsday-az-miri-81.lemonyskink64.chatgpt.site'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const marks={correct:'Düzdür',partial:'Qismən düzdür',incorrect:'Səhvdir'}
function writing(id,draft=''){
 return `<form class="writing" onsubmit="evaluateText(event,${id})">
 <textarea required maxlength="1800" aria-label="Yazılı cavab" placeholder="Fikri öz sözlərinlə yaz…" oninput="saveDraft(${id},this.value)">${esc(draft)}</textarea>
 <div class="row wrap"><button class="primary" type="submit">${engineName} ilə yoxla</button>
 <small>${here?engineName+' planınla yoxlanır':'Kompüterində Doomsday.cmd açıq olmalıdır.'}</small></div>
 <div role="status"></div></form>`
}
function saveDraft(id,text){
 if(page==='test')state.run.draft=text
 else (state.drafts??={})[id]=text
 save()
}
function feedback(id,item){
 return `<div class="verdict ${item.verdict}"><small>${esc(item.mode||'Claude')} · ${ref(id)}</small><h3>${marks[item.verdict]}</h3><p>${esc(item.feedback)}</p>${item.missing?'<p><b>Çatışmayan fikir</b> · '+esc(item.missing)+'</p>':''}<details><summary>${id>=firstTicket?'Materiallar əsasında cavab':subject?'Mənbədəki cavab':'PDF-dəki cavab'}</summary><p>${bank[id][3]}</p>${gap(id)}</details></div>`
}
const gap=id=>tickets[id-firstTicket]?.note?'<p class="gap"><b>Qeyd</b> · '+esc(tickets[id-firstTicket].note)+'</p>':''
let remote=null
function fromPC(id,text){
 return new Promise((resolve,reject)=>{
  const win=window.open(localStudy+'/#verify-'+id,'_blank','popup,width=640,height=740')
  if(!win){reject(Error('popup'));return}
  let connected=false
  const cancel=()=>{clearTimeout(timer);removeEventListener('message',listen);clearInterval(watch);remote=null}
  const timer=setTimeout(()=>{if(!connected){cancel();reject(Error('local'))}},6500)
  function listen(e){
    if(e.source!==win||e.origin!==localStudy||e.data?.id!==id)return
    if(e.data.ready){connected=true;win.postMessage({id,text},localStudy)}
    else if(Object.hasOwn(marks,e.data.verdict)){cancel();resolve(e.data)}
  }
  const watch=setInterval(()=>{if(win.closed){cancel();reject(Error('local'))}},650)
  addEventListener('message',listen)
  remote=cancel
 })
}
async function askModel(id,text){
 if(!here)return fromPC(id,text)
 const response=await fetch('/evaluate',{method:'POST',headers:{'Content-Type':'application/json','X-Doom':'exam'},body:JSON.stringify({id,text,subject:subject?.id}),signal:AbortSignal.timeout(95000)})
 if(!response.ok)throw Error(response.status===429?'busy':(await response.json().catch(()=>({}))).error||'model')
 return response.json()
}
async function evaluateText(e,id){
 e.preventDefault()
 const form=e.currentTarget,area=form.querySelector('textarea'),status=form.querySelector('[role=status]'),text=area.value.trim()
 if(!text||area.readOnly){area.focus();return}
 const submit=form.querySelector('button')
 submit.disabled=area.readOnly=true
 status.textContent=here?'Cavab dərs materialları ilə tutuşdurulur…':'Yerli pəncərədə cavabı təsdiqlə. Nəticə buraya qayıdacaq.'
 try{
  let {verdict,feedback:note,missing}=await askModel(id,text)
  if(!form.isConnected)return
  const item={text,verdict,feedback:note,missing}
  if(page==='verify'){
   window.opener?.postMessage({id,...item},hostedStudy)
   form.outerHTML=feedback(id,item)+button('Pəncərəni bağla','window.close()','line')
  }else if(page==='test')recordText(item)
  else study.graded(id,item)
 }catch(err){
   status.innerHTML=err.message==='busy'?'Əvvəlki yoxlama hələ davam edir.':err.message==='limit'?engineName+' planının istifadə limiti dolub. Limit yenilənəndə yenidən yoxla. Cavab saxlanıldı.':here?engineName+' yoxlaması alınmadı. İnterneti və hesaba girişi yoxla. Cavab saxlanıldı.':'Doomsday.cmd faylını aç və brauzerdə yeni pəncərəyə icazə ver. Sonra yenidən yoxla.'
   submit.disabled=area.readOnly=false
 }
}
function acceptLocal(){
 if(!here||!window.opener||!/^#verify-\d+$/.test(location.hash))return
 const id=Number(location.hash.slice(8))
 if(!bank[id])return
 view('<section class="panel wide">Cavab gözlənilir…</section>','verify')
 function receive(e){
  if(e.origin!==hostedStudy||e.source!==window.opener||e.data?.id!==id||typeof e.data.text!=='string')return
  removeEventListener('message',receive)
  view('<section class="panel wide"><small>'+ref(id)+'</small><h2>'+bank[id][2]+'</h2>'+writing(id,e.data.text.slice(0,1800))+'</section>','verify')
 }
 addEventListener('message',receive)
 window.opener.postMessage({id,ready:true},hostedStudy)
}
