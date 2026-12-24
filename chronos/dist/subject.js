// When the user has picked a subject of their own, its questions replace the built-in bank before the game starts.
// All generated text is escaped here once, because the pages below insert these strings as HTML.
const subject=(function safe(x){
 if(typeof x==='string')return esc(x)
 if(Array.isArray(x))return x.map(safe)
 return x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,safe(v)])):x
})(window.subjectData||null)
const engineName=window.aiEngine||'Claude'
// "2:7" is page 7 of the subject's second file
function sourceLabel([f,page]){const {name,ext}=subject.files[f-1];return name+(ext==='.pdf'?' · səh. ':ext==='.pptx'?' · slayd ':' · hissə ')+page}
if(subject){
 for(const list of [readings,optionsPDF,bank,tickets])list.length=0
 subject.questions.forEach((q,i)=>{
  const [t,k]=[String(q.topic),i+1],[f,page]=q.at
  readings.push([t,String(page),k,q.question,q.explanation]);optionsPDF.push(q.options)
  bank.push([t,String(page),q.question,q.explanation,...q.options.slice(1),q.explanation,k,q.question])
 })
 firstTicket=bank.length
 for(const w of subject.written){
  tickets.push({lecture:w.topic,n:w.n,tickets:[w.topic],pages:w.pages,question:w.question,answer:w.answer,note:''})
  readings.push([String(w.topic),String(w.pages[0][1]),w.n,w.question,w.answer])
  bank.push([String(w.topic),String(w.pages[0][1]),w.question,w.answer.replaceAll('\n','<br>'),null,null,null,w.answer,w.n,w.question])
 }
}
const subjectName=subject?subject.name:'Süni intellekt'
function subjectLessons(){
 if(!subject)return
 lessons.length=0;lessons.push(null,...subject.lessons.map(parts=>parts.map(p=>[p.title,p.summary,p.paragraphs])))
 for(const box of [partQuiz,ticketTexts])for(const k of Object.keys(box))delete box[k]
 subject.lessons.forEach((parts,t)=>parts.forEach((p,j)=>{partQuiz[(t+1)+'.'+(j+1)]=p.quiz.map(q=>[q.question,q.options,q.paragraph])}))
 for(const w of subject.written){
  const all=subject.lessons[w.topic-1].flatMap(p=>p.paragraphs),near=all.filter(([at])=>w.pages.some(p=>p.join(':')===at))
  ticketTexts[w.topic+'/'+w.n]=near.length?near:all.slice(0,3)
 }
}
