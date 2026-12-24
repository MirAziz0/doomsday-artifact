subjectLessons()
const study=(()=>{
 const last=n=>lessons[n].length // the ticket step comes after the lesson parts
 const mem=state.study??={id:1,done:{},cards:{}}
 const num=n=>String(n).padStart(2,'0')
 const pack=()=>bank.map((_,i)=>i).filter(i=>i>=firstTicket&&mem.cards[i]==='again')
 const lectureDeck=n=>bank.map((_,i)=>i).filter(i=>i>=firstTicket&&+bank[i][0]===n)
 const written=subject?'Yazılı sual':'Bilet sualı'
 mem.quiz??={}
 if(!topics[mem.id])mem.id=1
 let full=false,id=1,step=0,index=0,deck=[],mode='notes',quizAt=0
 // step 0-3: lesson parts; step 4: the ticket questions, each under its own lecture text
 function open(n=mem.id||1,j=n===mem.id?mem.step||0:0,k=0){
   mode='notes';id=mem.id=n;step=mem.step=j;mem.opened=true
   deck=lectureDeck(n)
   index=k
   draw()
 }
 function topic(i){const n=+bank[i][0],k=lectureDeck(n).indexOf(i);k<0?open(n):open(n,last(n),k)}
 function practice(n){
   mode='write';id=n||1;full=!n
   deck=n?lectureDeck(n):tickets.map((_,i)=>firstTicket+i)
   index=n?0:mem.ticketCursor||0
   draw()
 }
 function repeat(){if(!pack().length)return;mode='again';deck=pack();index=0;draw()}
 function goto(k){
   index=(k+deck.length)%deck.length
   if(mode==='write'&&full)mem.ticketCursor=index
   draw()
   if(mode==='notes')app.querySelector('.paperNote').scrollIntoView({block:'center'})
 }
 function draw(){
   save()
   const i=deck[index],lesson=+bank[i][0],read=mode==='notes',ask=!read||step===last(id)
   quizAt=0
   if(!read)id=lesson
   const count=Object.keys(mem.done).length
   const entries=topics.slice(1).map((name,j)=>'<button data-topic="'+(j+1)+'" class="'+(id===j+1?'reading':'')+'" onclick="study.open('+(j+1)+')"><span>'+num(j+1)+'</span>'+name+(mem.done[j+1]?'<b>✓</b>':'')+'</button>').join('')
   const side=`<aside class="book"><div class="row spread"><b>${subject?'Mövzular':'Mühazirələr'}</b><small>${count} / ${topics.length-1}</small></div>
    <input type="search" class="term" placeholder="Termin axtar" aria-label="Termin axtar" oninput="study.find(this.value)" onkeydown="if(event.key==='Enter')document.querySelector('.matches button')?.click()">
    <div class="matches"></div>
    <div class="directory">${entries}</div>
    <select aria-label="Mühazirə" onchange="study.open(+this.value)">${topics.slice(1).map((t,j)=>'<option value="'+(j+1)+'" '+(id===j+1?'selected':'')+'>'+num(j+1)+' / '+t+'</option>').join('')}</select>
    <div class="studyActions"><button id="reviewPack" onclick="study.repeat()" ${pack().length?'':'disabled'}>Təkrar · ${pack().length}</button>
    ${state.run?button('Sınağa qayıt','question()','returnTest'):''}</div></aside>`
   const t=tickets[i-firstTicket]
   const [title,text,long=[]]=step<last(id)?lessons[id][step]:[written+' '+(index+1)+' / '+deck.length,'Əvvəl sualın cavabı olan hissəni oxu, sonra suala cavab ver.',ticketTexts[t.tickets[0]+'/'+t.n]]
   const note=`<div class="row spread wrap"><div class="issue">Dərs ${num(id)} / ${topics.length-1}</div><div class="row wrap">${subject||window.noLectures?'':`<a class="pdfOpen" href="pdf/${id}.pdf" target="_blank" rel="noopener" title="Mühazirənin orijinal PDF faylını yeni pəncərədə aç"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 14h8M8 17h5"/></svg>Mühazirəni aç · PDF</a>`}<button class="minor" onclick="study.practice(${id})">Yazılı məşq · ${deck.length}</button></div></div>
    <h2>${topics[id]}</h2>
    <div class="steps">${lessons[id].map(([name],j)=>'<button class="'+(step===j?'on':'')+'" onclick="study.open('+id+','+j+')" title="'+name+'">0'+(j+1)+'</button>').join('')}<button class="${step===last(id)?'on':''}" onclick="study.open(${id},${last(id)})" title="${written}lar">${subject?'Yazılı':'Bilet'} · ${deck.length}</button></div>
    <section class="paperNote"><img alt="" src="faces/${[0,1,3,26,10,8,11,18,21,26,21,2,14][id]??0}.png"><div><h3>${title}</h3><p>${text}</p></div></section>
    <div class="lessonBody"><section class="lectureText" aria-label="${subject?'Mənbədən':'Mühazirədən'}"><h4>${subject?'Mənbədən':'Mühazirədən'}</h4>${long.map(([at,p],j)=>{
     const where=pages(at)
     return '<p>'+p+(where===pages(long[j+1]?.[0])?'':'<small>'+pdfLink(at,where)+'</small>')+'</p>'}).join('')}</section>`
   const card=ask?`<section class="flash">
    <div class="row spread wrap"><small>${ref(i)}</small><span class="tag">${written}</span></div><h3>${bank[i][2]}</h3>
    <div id="recall">${read?button('Cavabı aç','study.reveal()','line')+button('Özün yaz','study.write()','primary'):writing(i,state.drafts?.[i])}</div>
    </section>`:'<section class="partQuiz" aria-label="Bu hissənin testi">'+quiz()+'</section>'
   const drill=`<div class="row spread wrap"><div class="issue">${mode==='again'?'Təkrar':'Yazılı məşq'} · ${index+1} / ${deck.length}</div><button class="minor" onclick="study.topic(${i})">Mətnini oxu</button></div><h2>${topics[id]}</h2>`
   view(side+`<article class="read" data-mode="${mode}" data-lesson="${id}" data-step="${step}">${read?note+card+'</div>':drill+card}<div class="row spread wrap finish">${read?
     (ask&&index?button('Əvvəlki sual','study.goto('+(index-1)+')','minor'):step?button('Əvvəlki hissə','study.open('+id+','+(step-1)+')','minor'):'<small>1 / '+last(id)+'</small>')+(step<last(id)?button(step===last(id)-1?(subject?'Yazılı suallara keç':'Bilet suallarına keç'):'Növbəti hissə','study.open('+id+','+(step+1)+')'):index<deck.length-1?button('Növbəti sual','study.goto('+(index+1)+')'):button(id===topics.length-1?'Dərsi tamamla':'Bitir və növbəti dərsə keç','study.complete()')):
     button('Əvvəlki sual','study.goto('+(index-1)+')','minor')+button('Növbəti sual','study.goto('+(index+1)+')')}</div></article>`,'study',3)
 }
 // Three questions about the part on screen. mem.quiz[part]: option order and the picked option of each question
 function sheet(){
   const key=id+'.'+(step+1)
   return mem.quiz[key]??={order:partQuiz[key].map(()=>{const o=[0,1,2,3];for(let a=3;a;a--){const b=Math.floor(Math.random()*(a+1));[o[a],o[b]]=[o[b],o[a]]}return o}),picked:[null,null,null]}
 }
 function quiz(){
   const all=partQuiz[id+'.'+(step+1)],{order,picked}=sheet(),[q,options]=all[quizAt],mine=picked[quizAt],open=mine===null
   const left=picked.filter(x=>x===null).length,right=picked.filter(x=>x===0).length
   return '<div class="row spread"><h4>Bu hissədən test</h4><div class="quizTabs">'+all.map((_,k)=>'<button class="'+(k===quizAt?'on ':'')+(picked[k]===null?'':picked[k]===0?'right':'wrong')+'" aria-label="Sual '+(k+1)+(picked[k]===null?'':picked[k]===0?', düzgün':', səhv')+'" '+(k===quizAt?'aria-current="step"':'')+' onclick="study.ask('+k+')">'+(k+1)+'</button>').join('')+'</div></div><h3>'+q+'</h3>'
    +order[quizAt].map((o,k)=>'<button class="answer '+(open?'':o===0?'yes':o===mine?'no':'')+'" '+(open?'':'disabled')+' onclick="study.pick('+o+')"><b>'+'ABCD'[k]+'</b><span>'+options[o]+'</span></button>').join('')
    +(open?'':'<div class="quizEnd"><p role="status"><b>'+(mine===0?'Düzdür':'Səhvdir')+'</b>'+(left?'':' · Nəticə: '+right+' / 3')+'</p><div class="row wrap">'+button('Mətndə göstər','study.show()','line')+(left?button('Növbəti sual','study.ask('+[1,2,0].map(d=>(quizAt+d)%3).find(k=>picked[k]===null)+')','primary'):button('Yenidən həll et','study.again()','line'))+'</div></div>')
 }
 function ask(k){quizAt=k;app.querySelector('.partQuiz').innerHTML=quiz();mark(false);app.querySelector('.partQuiz .answer:enabled')?.focus({preventScroll:true})}
 function pick(o){
   const s=sheet();if(s.picked[quizAt]!==null)return
   s.picked[quizAt]=o;save();tone(o?170:620)
   app.querySelector('.partQuiz').innerHTML=quiz();mark(true)
   app.querySelector('.quizEnd .row button:last-child').focus({preventScroll:true})
 }
 function again(){delete mem.quiz[id+'.'+(step+1)];ask(0);save()}
 // light up the paragraph that holds the answer
 function mark(on){
   const p=app.querySelectorAll('.lectureText p')
   p.forEach(x=>x.classList.remove('proof'))
   const el=p[partQuiz[id+'.'+(step+1)][quizAt][2]];if(on)el.classList.add('proof');return el
 }
 function show(){mark(true).scrollIntoView({block:'center',behavior:state.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 // "8:8+8:9" -> "Mühazirə 8 · səh. 8-9"
 function pages(at){
   if(!at)return ''
   const all=at.split('+').map(x=>x.split(':'))
   if(subject)return sourceLabel(all[0])
   return 'Mühazirə '+all[0][0]+' · səh. '+all.map(x=>x[1]).join('-')
 }
 // the citation opens the lecture PDF on that page
 function pdfLink(at,text){const [n,page]=at.split('+')[0].split(':');if(subject?subject.files[n-1].ext!=='.pdf':window.noLectures)return text;return '<a class="pdfPage" href="'+(subject?'source/'+subject.id+'/':'pdf/')+n+'.pdf#page='+page+'" target="_blank" rel="noopener" title="PDF-də bu səhifəni aç">'+text+' ↗</a>'}
 function write(){let i=deck[index];app.querySelector('#recall').innerHTML=writing(i,state.drafts?.[i]);app.querySelector('textarea').focus()}
 function reveal(){
   const i=deck[index]
   app.querySelector('#recall').innerHTML='<p>'+bank[i][3]+'</p>'+gap(i)+button('Təkrarla','study.rate(false)','line')+button('Bildim','study.rate(true)')
 }
 function rate(ok){
   const i=deck[index]
   mem.cards[i]=ok?'known':'again';save()
   app.querySelector('#reviewPack').textContent='Təkrar · '+pack().length
   app.querySelector('#reviewPack').disabled=!pack().length
   app.querySelector('#recall').innerHTML='<p>'+bank[i][3]+'</p>'+gap(i)+'<b>'+(ok?'✓ Yadda qaldı':'Təkrara əlavə olundu')+'</b>'
 }
 function graded(i,item){
   mem.cards[i]=item.verdict==='correct'?'known':'again';save()
   app.querySelector('#reviewPack').disabled=!pack().length
   app.querySelector('#reviewPack').textContent='Təkrar · '+pack().length
   app.querySelector('#recall').innerHTML='<blockquote>'+esc(item.text)+'</blockquote>'+feedback(i,item)+button('Bir də yaz','study.write()','line')
   app.querySelector('.verdict').scrollIntoView({block:'nearest'})
 }
 function complete(){mem.done[id]=true;save();if(id===topics.length-1)home();else open(id+1,0)}
 function find(str){
   const fold=x=>x.toLocaleLowerCase('az').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i').replaceAll('ə','e')
   const query=fold(str.trim())
   let html=''
   if(query)lessons.forEach((notes,n)=>notes?.forEach(([title,text,long=[]],j)=>{
     if(fold(title+' '+text+' '+long.map(p=>p[1]).join(' ')+(j?'':' '+topics[n])).includes(query))html+='<button onclick="study.open('+n+','+j+')">'+num(n)+' / '+title+'</button>'
   }))
   app.querySelector('.matches').innerHTML=html||(query?'<small>Tapılmadı</small>':'')
 }
 return {open,topic,practice,repeat,goto,find,complete,rate,reveal,write,graded,ask,pick,again,show}
})()
acceptLocal()
