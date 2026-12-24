// Runs one structured-output request through the user's own subscription: Claude Code or Codex CLI, no API key.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path')
const {execFile,spawnSync}=require('node:child_process')
const win=process.platform==='win32'
const first=list=>list.find(p=>p&&fs.existsSync(p))
const claudeExe=process.env.DOOM_CLAUDE||first([path.join(os.homedir(),'.local','bin',win?'claude.exe':'claude')])||'claude'
function findCodex(){
 if(process.env.DOOM_CODEX)return process.env.DOOM_CODEX
 if(!win)return 'codex'
 // The VS Code extension ships the same CLI; use it when codex.exe is not on PATH.
 const onPath=first((process.env.PATH||'').split(';').map(d=>d&&path.join(d,'codex.exe')))
 if(onPath)return onPath
 for(const ide of ['.antigravity-ide','.vscode','.cursor']){
  const dir=path.join(os.homedir(),ide,'extensions')
  const found=fs.existsSync(dir)&&first(fs.readdirSync(dir).filter(n=>n.startsWith('openai.chatgpt-')).sort().reverse().map(n=>path.join(dir,n,'bin','windows-x86_64','codex.exe')))
  if(found)return found
 }
 return 'codex.exe'
}
const codexExe=findCodex()
function without(pattern){const env={...process.env};for(const k of Object.keys(env))if(pattern.test(k))delete env[k];return env}
const codexEnv=without(/^(OPENAI_|AZURE_OPENAI_|CODEX_(API_KEY|THREAD_ID|INTERNAL_|BASE_URL))/)
const claudeEnv=without(/^(ANTHROPIC_(API_KEY|AUTH_TOKEN|BASE_URL)|CLAUDECODE|CLAUDE_CODE_(ENTRYPOINT|USE_BEDROCK|USE_VERTEX))$/)
const temp=()=>fs.mkdtempSync(path.join(os.tmpdir(),'DoomStudy-'))
const clean=dir=>fs.rmSync(dir,{recursive:true,force:true})

function codex(task,schema,{timeout=90000}={}){
 const tmp=temp(),opts={windowsHide:true,cwd:tmp,env:codexEnv,timeout,maxBuffer:4*1024*1024}
 return new Promise((resolve,reject)=>{
  const status=spawnSync(codexExe,['login','status'],{...opts,timeout:9000,encoding:'utf8',stdio:['ignore','pipe','pipe']})
  if(status.error?.code==='ENOENT')throw Error('missing')
  if(status.status!==0||!/using ChatGPT/i.test(status.stdout+status.stderr))throw Error('login')
  fs.writeFileSync(path.join(tmp,'schema.json'),JSON.stringify(schema))
  const args=['exec','--ignore-user-config','--ephemeral','--skip-git-repo-check','--sandbox','read-only','--no-subagents','--disable','shell_tool','--disable','apps','--disable','plugins','-c','web_search="disabled"','-c','model_reasoning_effort="low"','--output-schema','schema.json','-o','out.json','-']
  const p=execFile(codexExe,args,opts,(error,stdout,stderr)=>{
   if(error){console.warn('Codex sorğusu alınmadı',error.code||error.signal,String(stderr).slice(-300));return reject(Error(/usage limit/i.test(stdout+stderr)?'limit':'model'))}
   try{resolve(JSON.parse(fs.readFileSync(path.join(tmp,'out.json'),'utf8')))}catch{reject(Error('format'))}
  })
  p.stdin.on('error',()=>{});p.stdin.end(task)
 }).finally(()=>clean(tmp))
}
function claude(task,schema,{timeout=120000,model}={}){
 const tmp=temp()
 const args=['-p','--output-format','json','--json-schema',JSON.stringify(schema),'--tools','','--no-session-persistence','--strict-mcp-config','--model',process.env.DOOM_CLAUDE_MODEL||model||'claude-opus-5-5','--effort','low']
 return new Promise((resolve,reject)=>{
  const p=execFile(claudeExe,args,{windowsHide:true,cwd:tmp,env:claudeEnv,timeout,maxBuffer:8*1024*1024},(error,stdout,stderr)=>{
   if(error?.code==='ENOENT')return reject(Error('missing'))
   let out;try{out=JSON.parse(stdout)}catch{}
   const said=(stderr||'')+(out?.result||(out?'':stdout||''))
   if(error||!out||out.is_error){
    console.warn('Claude sorğusu alınmadı',error?.code||error?.signal||out?.subtype||'',String(out?.result||stderr||'').slice(0,200))
    return reject(Error(/limit|quota|rate/i.test(said)?'limit':/log ?in|auth|credential|401|403/i.test(said)?'login':'model'))
   }
   out.structured_output?resolve(out.structured_output):reject(Error('format'))
  })
  p.stdin.on('error',()=>{});p.stdin.end(task)
 }).finally(()=>clean(tmp))
}
const engines={claude:{name:'Claude',run:claude},codex:{name:'Codex',run:codex}}
const python=process.env.DOOM_PYTHON||(win?'python':'python3')
module.exports={engines,python}
