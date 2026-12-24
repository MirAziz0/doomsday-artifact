// Keep the HUD and renderer on the same shot, including during retries.
const missionShots={
 0:['tide','Dalğa divarı','Qalxan yarat'],
 2:['meteor','Alov yağışı','Meteoru yayındır'],
 4:['bridge','Uçmuş körpü','Körpünü bərpa et'],
 6:['rescue','Xilasetmə dronu','Kapsulu qaldır'],
 8:['rift','Şəhər burulğanı','Yarığı bağla'],
 10:['council','Holoqram','Nüvəni doldur'],
 12:['orbit','Günəş tutulması','İşığı qaytar'],
 14:['satellite','Orbital stansiya','Panelləri aç'],
 16:['reactor','Plazma reaktoru','Nüvəni sabitləşdir'],
 18:['warp','Ulduz dəhlizi','Sürətlən'],
 20:['cathedral','Vitrajlı zal','Sehr et'],
 22:['gate','Qala qapısı','Qapını aç'],
 24:['stairs','Asma pillələr','Yolu qur'],
 26:['axes','Sarkaçlar','Sarkaçları saxla'],
 28:['phoenix','Od quşu','Qanadları aç'],
 36:['storm'],37:['storm'],38:['storm'],39:['seal','Son möhür','Vaxtı saxla']
}
function createMission(T,renderer,{build,node,box},cine){
const pi=Math.PI,tau=2*pi,{sin,cos}=Math,cache={},camera=new T.PerspectiveCamera(43,1,.06,160)
const texture=document.createElement('canvas')
texture.width=texture.height=128
const ctx=texture.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
for(const [k,a] of [[0,1],[.1,.74],[.35,.24],[.75,.035],[1,0]])g.addColorStop(k,'rgba(255,255,255,'+a+')')
ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
const glowMap=new T.CanvasTexture(texture),gold=0xffcf81,blue=0x6eefff,green=0x50ffbe
function add(p,m,x=0,y=0,z=0){p.add(m);m.position.set(x,y,z);return m}
function mesh(p,geo,material,...pos){return add(p,new T.Mesh(geo,material),...pos)}
const flat=(color,extra)=>new T.MeshBasicMaterial({color,...extra})
function glow(p,c,x,y,z,r,opacity=.75){
 const s=add(p,new T.Sprite(new T.SpriteMaterial({map:glowMap,color:c,blending:T.AdditiveBlending,opacity,depthWrite:false,transparent:true})),x,y,z)
 s.scale.set(r,r,1);return s
}
function ring(p,r,w,c,x=0,y=0,z=0){return mesh(p,new T.TorusGeometry(r,w,6,104),flat(c),x,y,z)}
function actor(p,id,x,z,yaw,scale=1){
 const a=build(id)
 add(p,a.root,x,1.864*scale,z).rotation.y=yaw
 a.root.scale.multiplyScalar(scale)
 a.legs[0].rotation.z=-.13;a.legs[1].rotation.z=.13
 const shadow=mesh(p,new T.PlaneGeometry(4.4*scale,3*scale),flat(0x000000,{map:glowMap,transparent:true,opacity:.92,depthWrite:false}),x,.01,z)
 shadow.rotation.x=-pi/2
 return a
}
function dust(p,c,n,w,h,d,size){
 let ar=Array.from({length:n*3},(_,k)=>(Math.random()-.5)*[w,h,d][k%3])
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(ar,3))
 return add(p,new T.Points(geo,new T.PointsMaterial({color:c,map:glowMap,size,transparent:true,depthWrite:false,blending:T.AdditiveBlending})),0,h*.5,-d*.25)
}
function light(p,c,x,y,z,power=50){return add(p,new T.PointLight(c,power,40),x,y,z)}
function base(bg,hemi,rim,dist=48){
 const s=new T.Scene();s.background=new T.Color(bg);s.fog=new T.Fog(bg,8,dist)
 add(s,new T.HemisphereLight(hemi,0x594662,1.32))
 add(s,new T.DirectionalLight(rim,2.1),-4,8,-3)
 return s
}
function floor(s,c,r=25){
 const m=mesh(s,new T.CircleGeometry(r,80),new T.MeshStandardMaterial({color:c,roughness:.39,metalness:.25}),0,-.01,0)
 m.rotation.x=-pi/2
}
function look(x,y,z,tx,ty,tz,spread=1){
 const narrow=Math.max(0,1.27/camera.aspect-1)
 camera.position.set(x+turn,y,z+narrow*spread)
 camera.lookAt(tx,ty,tz)
}
function shield(s,c,r){
 const m=mesh(s,new T.SphereGeometry(r,56,36),new T.ShaderMaterial({
  uniforms:{t:{value:0},tint:{value:new T.Color(c)}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`varying vec3 n,eye;void main(){vec4 pos=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;eye=-pos.xyz;gl_Position=projectionMatrix*pos;}`,
  fragmentShader:`varying vec3 n,eye;uniform float t;uniform vec3 tint;void main(){
   float v=abs(dot(normalize(n),normalize(eye)));
   float a=pow(1.-v,2.3)+.12*pow(.5+.5*sin(44.*v-7.*t),9.);
   gl_FragColor=vec4(tint,a+.025);
  }`}))
 return m
}
function tide(){
 const s=base(0xffdaa6,0xb9e8ff,0xffedbd,60);floor(s,0x978467,54)
 const sue=actor(s,2,0,0,pi-.34,.91),bubble=shield(s,0x82deff,3.5)
 bubble.position.y=1.3
 const sea=mesh(s,new T.PlaneGeometry(1,1,170,92),new T.ShaderMaterial({
  side:T.DoubleSide,uniforms:{p:{value:0},t:{value:0}},
  vertexShader:`uniform float t,p; varying vec2 v; varying vec3 world;
  void main(){v=uv;float x=position.x*88.;float a=uv.y;
   float k=sin(x*.61+t)*.52+cos(x*1.34-.8*t)*.28+sin(x*3.37+t)*.18;
   float h=9.+p*6.+3.3*sin(.18*x+.4)+k;
   world=vec3(x,a*h-.08,-15.+8.*p+5.4*pow(1.-a,4.)+4.8*pow(a,6.)+sin(x*.35+t)*.73+.3*sin(12.*a+x*.85-t*2.)+k*.42);
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
  fragmentShader:`varying vec2 v; varying vec3 world; uniform float t;
  float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
  float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
  float f(vec2 p){return .52*noise(p)+.26*noise(p*2.11)+.14*noise(p*4.3)+.08*noise(p*8.8);}
  void main(){
   float a=v.y;vec2 uv=vec2(world.x,world.y-t*1.6);float n=f(uv*.72);
   float streak=f(uv*vec2(3.,.6)+n*3.);
   float froth=smoothstep(.91,1.04,a+.34*(n-.42)+streak*.09)+smoothstep(.64,.92,streak)*.66+1.-smoothstep(.04,.31,a+.16*(n-.5));
   vec3 c=mix(vec3(.009,.035,.095),vec3(.02,.54,.55),smoothstep(.09,1.2,a+.39*(n-.4)));
   c*=.4+streak*1.1;c+=vec3(.01,.11,.12)*pow(streak*1.4,3.);
   c=mix(c,vec3(.9,1.,.96),clamp(froth,0.,1.));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`
 }))
 sea.frustumCulled=false
 const mist=dust(s,0xc5feff,3600,42,10,7,.19),sun=glow(s,0xffdc86,-9,8,-4,17,1.4)
 const shine=light(s,blue,0,2,-2,48)
 light(s,0xffdbb4,-3,5,4,48)
 const ripples=Array.from({length:6},(_,i)=>ring(s,1,.006,0xc9ffff,0,.03,0))
 return [s,(u,t)=>{
  const k=Math.min(1,u*1.3);sea.material.uniforms.p.value=u;sea.material.uniforms.t.value=t
  mist.position.set(-u*2,5+3*u,-13+10*u);mist.rotation.z=.1*sin(t)
  sue.arms.forEach((a,i)=>{a.rotation.x=-.25-k*1.68;a.rotation.z=(i?1:-1)*(.15+k*.44)})
  sue.body.rotation.x=-.08+.23*k;sue.head.rotation.x=-.35
  bubble.scale.setScalar(.02+1.14*k);bubble.material.uniforms.t.value=t
  shine.intensity=30+80*k
  ripples.forEach((r,i)=>{r.rotation.x=pi/2;r.scale.setScalar(.1+(t*2+i*1.42)%8.52)})
  sun.material.opacity=1.3-u*.5
  look(-4.1+u*6.2,1.3+1.6*sin(u*pi),11.2-1.45*u,0,3.54-.66*u,-2,1.8)
 }]
}
function council(){
 const s=base(0x281912,0xffdea1,0xffcb7b)
 s.fog.near=25;floor(s,0x302c30,49)
 const heroes=[3,1,26,2,9].map((id,i)=>{
  const a=(i-2)*.69
  return actor(s,id,4.4*sin(a),-4.4*cos(a),-.84*a,.95)
 })
 for(let i=-6;i<=6;i++){
  const g=node(s);g.rotation.y=i*tau/24
  box(g,'513b2f',0,4,-10,1,11,1,'cube')
  box(g,'!ffb962',0,5,-9.47,.12,10,.05,'cube')
  glow(g,gold,0,4,-8.9,3,.35)
 }
 for(let y of [0,7,8])ring(s,9,.075,gold,0,y,0).rotation.x=pi/2
 box(s,'3a4348',0,.52,0,4.8,1.04,4.8,'disk')
 for(let i=0;i<4;i++)ring(s,2.4-i*.05,.025,i?blue:gold,0,1.05-i*.28,0).rotation.x=pi/2
 let core=node(s,0,2.96,0),orb=mesh(core,new T.IcosahedronGeometry(1.29,2),flat(blue,{wireframe:true,transparent:true,opacity:.65}))
 glow(core,0x1ddaff,0,0,0,6,.85)
 for(let i=0;i<3;i++){let r=ring(core,1.68+i*.165,.013,i===2?gold:blue);r.rotation.set(pi/2+i*.33,0,i*.75);box(r,'!d9faff',1.68+i*.165,0,0,.16,.16,.16,'ball')}
 const cloud=dust(s,blue,850,4,5,4,.078)
 light(s,blue,0,3,.7,85);light(s,gold,1,6,-5,110)
 return [s,(u,t)=>{
  orb.rotation.y=t*.64+turn;core.rotation.set(.23*sin(t),t*.48,0)
  core.scale.setScalar(.4+.6*Math.min(1,u*3))
  heroes.forEach((a,i)=>{a.head.rotation.y=.2*sin(t+i);a.head.rotation.x=.18*cos(t+i);a.arms[0].rotation.x=-.34-.25*sin(t+i)})
  cloud.rotation.y=-t*.5
  look(6*sin(1.5-u*2.63),7-u*4.65,6.8+u*2,0,2.35,-.5,11.7)
 }]
}
function tracery(p,r){
 const g=node(p)
 for(let j=0;j<32;j++){
  const a=node(g);a.rotation.z=tau*j/32
  const colors=['!268579','!154f52','!69cdc3','!174250']
  for(let k=1;k<=4;k++){
   let h=r*.21,y=r*.12+(k-.5)*h
   let m=box(a,colors[(k+j%2*2)%4],0,y,0,.171*y,h*.94,.09,'cube')
   m.rotation.z=.085*(j%2?1:-1)
  }
  box(a,'967346',0,.5*r,.1,.035,r,.15,'cube')
  box(a,'!a2ffe9',0,.73*r,.16,r*.088,r*.26,.08,'gem')
 }
 for(let k of [.12,.33,.54,.75,.98,1.03])ring(g,k*r,k===.98?.11:.035,k===1.03?green:0xd4ae71,0,0,.14)
 glow(g,green,0,0,.4,r*2,.8)
 return g
}
function cathedral(){
 const s=base(0x051915,0x98cfbd,0x58ffd3)
 floor(s,0x152524)
 const doom=actor(s,0,0,0,0,1.16)
 const rose=tracery(s,7);rose.position.set(0,6.25,-7.6)
 for(let i=-4;i<=4;i++){
  box(s,'142e2d',0,-.14,i*2,6,.26,1.95,'cube')
  for(let d of [-1,1]){
   box(s,'!ae8954',d*2.76,.002,i*2,.06,.02,2,'cube')
   let x=d*5.6,z=i*3.2
   box(s,'164840',x,6,z,1.1,14,1.1,'disk')
   box(s,'!b69554',x-d*.56,6,z,.046,14,.048,'cube')
   for(let y of [.28,1.14,10.4])box(s,'73572e',x,y,z,1.55,.32,1.55,'disk')
   box(s,'41615a',x*.5,11,z,7,.7,.52,'cube',d*-.78)
  }
 }
 const hands=doom.arms.map(a=>glow(a,green,0,-1.3,.26,2))
 const sparks=dust(s,green,1400,14,11,12,.085)
 light(s,green,0,4,-3,95);light(s,0xffdaa4,-2,6,4,58)
 return [s,(u,t)=>{
  let k=u*u*(3-2*u)
  rose.rotation.z=.023*t+turn*.1
  sparks.rotation.y=t*.17
  doom.head.rotation.x=.45-.62*k
  doom.arms.forEach((a,i)=>{a.rotation.set(-.26-k*.9,0,(i?1:-1)*(.21+.72*k));hands[i].material.opacity=.26+k})
  doom.cape.rotation.x=.2+.12*sin(t*3)
  look(-2.7+3.4*k,1.1+1.9*k,13.3-8.3*k,0,5.3-2.2*k,-1+k,1.55)
 }]
}
function storm(){
 const s=base(0x172842,0x9bbdeb,0x94bbff,55);s.fog.near=19
 floor(s,0x172236)
 const thor=actor(s,state.hero,-4,0,1.26),doom=actor(s,0,4,0,-1.17)
 for(let i=0;i<75;i++){
  let x=Math.random()*48-24,z=-5-Math.random()*16
  let rock=box(s,'222e3c',x,0,z,1+Math.random()*3,2+Math.random()*8,2,'gem')
  rock.rotation.z=.44*sin(i)
 }
 const hammer=node(thor.arms[0],0,-1.18,.08);hammer.rotation.x=.29;if(state.hero!==1)hammer.scale.setScalar(.1)
 box(hammer,'5c4438',0,0,0,.15,.15,1.65)
 box(hammer,'879aaa',0,0,1,.65,1.16,.79)
 for(let y of [-.4,.4])box(hammer,'!b4faff',0,y,1,.69,.06,.81)
 const tip=node(hammer,0,-.42,1)
 glow(tip,blue,0,0,0,2.7)
 let blast=glow(s,blue,1.9,2.5,.4,5),flare=glow(s,blue,1.95,2.55,.44,8)
 flare.scale.y=.64
 const wall=shield(s,green,2.79);wall.position.set(4.32,2.11,-.45)
 const l=light(s,0x61b6ff,-2,3,1,90),l2=light(s,green,2,3,1,93)
 const rain=dust(s,0xade2ff,2100,24,18,14,.074)
 const arcs=Array.from({length:10},(_,i)=>{
   const line=node(s),count=18,width=i===0?.074:i===1?.052:.017
   let pieces=Array.from({length:count},()=>box(line,i<2?'!f4ffff':i>6?'!54ffad':'!63c6ff',0,0,0,width,1,width,'cube'))
   const up=new T.Vector3(0,1,0),v=new T.Vector3(),last=new T.Vector3(),point=new T.Vector3()
   return (a,b,amp,t)=>{
    last.copy(a)
    pieces.forEach((m,k)=>{
     let f=(k+1)/count,power=amp*sin(pi*f),seed=k*79.23+Math.floor(t*15)*2.59+i*7
     point.lerpVectors(a,b,f);point.x+=power*sin(seed*6);point.y+=power*cos(seed*13);point.z+=power*sin(seed)
     v.subVectors(point,last);m.position.lerpVectors(last,point,.5);m.scale.y=v.length()+width*.72
     m.quaternion.setFromUnitVectors(up,v.normalize());last.copy(point)
    })
   }
 })
 const start=new T.Vector3(),end=new T.Vector3(),v=new T.Vector3()
 // Captain America throws the shield instead of calling lightning
 const disc=thor.shield,rest=disc&&{p:disc.position.clone(),r:disc.rotation.clone()},grip=new T.Vector3()
 if(disc){hammer.visible=false;s.attach(disc);rest.scale=disc.scale.clone()}
 return [s,(u,t)=>{
  const k=Math.min(1,Math.max(0,(u-.17)*3.15)),hit=sin(k*pi*.5),strike=Math.min(1,Math.max(0,(u-.32)*4))
  thor.arms[0].rotation.x=-2.93+1.38*hit;thor.arms[1].rotation.x=.58*hit
  thor.body.rotation.x=-.19+.42*hit;thor.legs[0].rotation.x=-.42*hit;if(thor.cape)thor.cape.rotation.x=.58+.13*cos(5*t)
  doom.arms[1].rotation.x=-.26-1.46*hit;doom.body.rotation.x=-.22*hit;doom.cape.rotation.x=.22+.18*sin(5*t)
  wall.scale.setScalar(.12+hit*.88);wall.material.uniforms.t.value=t
  tip.getWorldPosition(start)
  end.set(1.91+.15*sin(t*11),2.7+.32*cos(t*7),.6).lerp(start,1-strike)
  blast.position.copy(end);flare.position.copy(end)
  blast.material.opacity=strike*(1+.3*sin(15*t));flare.material.opacity=blast.material.opacity
  l.intensity=62+58*strike+22*sin(t*16);l2.intensity=24+110*hit
  arcs[0](start,end,.35,t)
  arcs[1](start,v.set(-5+cos(t),14,-3),.86,t)
  for(let i=2;i<10;i++){
    if(i<7)arcs[i](start,v.set(-3+sin(i+t)*3,5+cos(i)*4,-.8+i*.23),.48,t)
    else arcs[i](end,v.set(2+sin(i)*2,2.5+sin(t+i*2)*2,cos(i)*2),.46,t)
  }
  if(disc){
   const fly=Math.min(1,Math.max(0,(u-.3)/.5)),ease=fly*fly*(3-2*fly)
   thor.arms[0].rotation.x=-.35-1.3*hit
   thor.arms[0].updateWorldMatrix(true,false)
   thor.arms[0].localToWorld(grip.copy(rest.p))
   end.set(1.95,2.6,.6)
   disc.position.lerpVectors(grip,end,ease);disc.position.y+=.55*sin(pi*ease);disc.position.z+=.5*sin(pi*ease)
   disc.rotation.set(-1.15*ease,.55*(1-ease),ease*tau*2.5)
   blast.position.copy(end);flare.position.copy(end)
   const impact=Math.max(0,(ease-.8)*5)
   blast.material.opacity=impact*(1+.3*sin(15*t));flare.material.opacity=blast.material.opacity
   l.intensity=70;l2.intensity=24+110*impact
   // Keep distant sky strikes and the sparks on Doom's barrier, drop the bolts leaving the hero
   arcs[0](end,v.set(1.95+1.45*impact,2.6+2*impact,.6-.2*impact),.3*impact,t)
   arcs[1](start.set(-9,-1,-14),v.set(-7+cos(t),16,-14),1.3,t)
   for(let i=2;i<10;i++)arcs[i](end,v.set(1.95+sin(i)*2*impact,2.6+sin(t+i*2)*2*impact,.6+cos(i)*2*impact),.4*impact,t)
  }
  rain.position.y=9-(t*3%3);rain.rotation.z=.14
  look(-5.6+u*9,2.6+1.6*cos(u*pi),12.1-1.8*u,-1.1+1.5*u,2.82,-.35,11.4)
 }]
}
function seal(){
 const s=base(0x031210,0x8affd1,0x98ffdb),clock=node(s);s.fog.near=25
 const face=tracery(s,4.7);face.position.z=-.66
 for(let i=0;i<60;i++){
  const g=node(clock);g.rotation.z=i*tau/60
  box(g,i%5?'!71bbaa':'!ffe2aa',0,3.5,.4,i%5?.029:.093,i%5?.21:.48,.07,'cube')
 }
 for(let r of [3.1,3.88,4,4.7])ring(clock,r,.037,r===4?gold:green,0,0,.32)
 const rays=dust(s,0x83ffe2,2100,27,24,24,.095)
 const pointers=[1.95,2.85].map((r,i)=>{
   const g=node(clock);box(g,i?'!effff8':'!ffe395',0,r/2,.67+.15*i,.107,r,.11,'cube');return g
 })
 const centre=box(s,'!fff7cd',0,0,.95,.51,.51,.51,'gem')
 const flash=glow(s,0x75ffda,0,0,1.12,12)
 const shards=Array.from({length:50},(_,i)=>{
  let a=node(clock);a.rotation.z=i*2.4
  return box(a,i%2?'2b936f':'c8ac66',0,5,.5,.33,.83,.35,'gem')
 })
 light(s,green,0,0,5,145)
 return [s,(u,t)=>{
  let k=Math.pow(1-Math.min(1,u/.86),2),wave=Math.max(0,u-.8)*5
  rays.rotation.z=t*.22;rays.position.y=0
  centre.rotation.z=t*2
  pointers[0].rotation.z=k*1.5;pointers[1].rotation.z=k*tau*1.8
  face.rotation.z=k*.7;flash.material.opacity=.34+wave*1.6;flash.scale.setScalar(6+wave*30)
  shards.forEach((a,i)=>{a.rotation.set(t+i,t*1.7,i+t);a.position.y=5.55+sin(i*17+t)+3*wave;a.position.z=sin(i)*2+wave*8})
  look(4.4*k,1.52*k,14-u*4.2,0,0,0,8.7)
  camera.rotation.z=-.28*k
 }]
}

// Each set uses the shared model geometry. Only the active shot is animated.
function setPiece(kind){
 const city=['meteor','bridge','rescue','rift'].includes(kind)
 const space=['orbit','satellite','reactor','warp'].includes(kind)
 const accent=city?0xff9347:space?blue:green
 const s=base(city?0x361923:space?0x030718:0x041c1c,0xb7d9ff,accent,55)
 const motes=dust(s,accent,950,34,24,33,.105)
 motes.position.y=1
 const lamp=light(s,accent,-2,5,4,90)
 light(s,0xffe5c1,5,6,2,60)
 const steel='42556a',brass='c5934d',ice='!8efaff',fire='!ffba58'
 const parts=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
 const orb=(p,c,x,y,z,d)=>box(p,c,x,y,z,d,d,d,'ball')
 const halo=(p,r,c,y,z)=>ring(p,r,.036,c,0,y,z)
 if(city){
  floor(s,0x13202b,45)
  glow(s,accent,0,5,-16,26)
  for(let i=0;i<24;i++){
   const x=(i%12-5.5)*2.5,h=2+Math.abs(x)*.38+sin(i*14)*1.6,z=i<12?-14:-8
   const tower=node(s,x,0,z)
   box(tower,'202739',0,h/2,0,2,h,2,'cube')
   for(let j=1;j<h;j+=.9)box(tower,j%2<1?fire:ice,0,j,1.02,1.45,.06,.04,'cube')
  }
 }else if(!space){
  floor(s,0x153032)
  for(const side of [-1,1])for(let i=0;i<5;i++){
   const pillar=node(s,side*4.6,0,2-i*4)
   box(pillar,'244244',0,5,0,1,10,1,'disk')
   for(const y of [.4,1,7,8])box(pillar,brass,0,y,0,1.3,.24,1.3,'disk')
   box(pillar,'!59edbb',0,4,.5,.055,5,.07)
  }
  glow(s,green,0,4,-11,17)
 }
 let animate
 if(kind==='meteor'){
  const rock=node(s),core=box(rock,'8b3824',0,0,0,2,2,2,'gem')
  glow(rock,0xff5b18,0,0,0,5)
  const trail=parts(26,i=>orb(s,i%2?fire:'!ff6233',0,0,0,.48-i*.016))
  const path=(v,q,u)=>v.set(-4.6+9.2*q,5.65-5*q*q+u*10*Math.max(0,q-.46),1)
  animate=(u,t)=>{
   const q=(.36+t*.24)%1
   path(rock.position,q,u);core.rotation.set(t,2*t,0)
   trail.forEach((m,i)=>path(m.position,q-i*.009,u))
   lamp.position.copy(rock.position);lamp.intensity=200
  }
 }else if(kind==='bridge'){
  const spans=parts(13,i=>{
   const g=node(s,i*.86,0,0)
   box(g,steel,0,0,0,.83,.45,3)
   for(const k of [-1,1])box(g,ice,0,.24,k*1.35,.81,.06,.1)
   return g
  })
  for(const k of [-1,1])box(s,steel,k*5,1,0,1.5,3,3)
  animate=(u,t)=>spans.forEach((g,i)=>{
   const loose=Math.max(0,1-u*1.4-Math.abs(i-6)*.1)
   g.position.set((i-6)*.86,2.8+loose*(2.3*sin(t*2+i)+1),loose*cos(i))
   g.rotation.x=loose*sin(i+t)*2
  })
 }else if(kind==='rescue'){
  const drone=node(s)
  box(drone,steel,0,0,0,3,.6,1.4)
  box(drone,ice,0,0,.72,1.4,.16,.1)
  const props=parts(2,i=>{
   const g=node(drone,i?1.5:-1.5,.45,0)
   halo(g,1.12,blue,0,0).rotation.x=pi/2
   return box(g,brass,0,0,0,2,.1,.21)
  })
  const cable=box(drone,ice,0,0,0,.04,1,.04)
  const pod=node(drone)
  box(pod,brass,0,0,0,1.6,1.8,1.6)
  for(const y of [-.6,.6])box(pod,ice,0,y,0,1.65,.1,1.65)
  animate=(u,t)=>{
   drone.position.set(sin(t)*1.4,4.7+u+sin(3*t)*.18,0)
   props.forEach(m=>m.rotation.y=t*19)
   cable.scale.y=3.5-u*2;cable.position.y=-cable.scale.y/2
   pod.position.y=-cable.scale.y;pod.rotation.y=.45*sin(t)
  }
 }else if(kind==='rift'){
  const vortex=node(s,0,3,0)
  const debris=parts(42,i=>box(vortex,i%4?steel:fire,0,0,0,.29,.65,.32))
  for(let i=0;i<6;i++)halo(vortex,1+i*.22,i%2?gold:blue,0,-i*.52)
  glow(vortex,blue,0,0,-2,8)
  animate=(u,t)=>{
   vortex.scale.setScalar(1.3-u)
   debris.forEach((m,i)=>{
    const q=(i/42+t*.24)%1,a=q*9+i*2.4,r=5-4*q
    m.position.set(r*cos(a),r*sin(a),2-5*q);m.rotation.set(t,i,a)
   })
  }
 }else if(kind==='orbit'){
  const sun=orb(s,'!ffdb9a',0,3,-3,4.9)
  glow(s,0xff9328,0,3,-3,16,1.6)
  const moon=orb(s,'151628',0,3,0,3.9)
  halo(moon.parent,2.52,gold,3,-3)
  lamp.intensity=8
  animate=(u,t)=>{
   moon.position.x=(u-.24)*7+.45*sin(t)
   moon.position.y=3+.32*cos(t);sun.scale.setScalar(4.9+.09*sin(t*4))
  }
 }else if(kind==='satellite'){
  const station=node(s,0,3,0)
  box(station,steel,0,0,0,1.8,3,1.8,'disk')
  for(const y of [-1,1])box(station,ice,0,y,0,1.9,.13,1.9,'disk')
  const wings=[-1,1].map(k=>{
   const g=node(station,k*.9,0,0)
   box(g,brass,k*1.8,0,0,3.6,.2,.25)
   for(let i=0;i<4;i++)for(let j=-1;j<=1;j++)box(g,'2859a3',k*(.45+i*.9),j*.76,.15,.84,.71,.12)
   return g
  })
  orb(s,'164e78',1,-10,-11,23)
  animate=(u,t)=>{
   station.rotation.set(.3,t*.42,.24)
   wings.forEach((w,i)=>w.rotation.y=(i?1:-1)*(1-u)*1.48)
  }
 }else if(kind==='reactor'){
  const core=box(s,ice,0,3,0,2,3,2,'gem')
  const rings=parts(5,i=>halo(s,1.6+i*.36,i%2?gold:blue,3,0))
  const flare=glow(s,blue,0,3,0,8)
  animate=(u,t)=>{
   core.rotation.y=t*2;flare.material.opacity=u+.4
   rings.forEach((m,i)=>m.rotation.set(.4+(1-u)*sin(t+i)*2,(1-u)*cos(t+i)*2,t))
  }
 }else if(kind==='warp'){
  const streaks=parts(88,i=>box(s,i%3?ice:fire,4*cos(i),3+4*sin(i),0,.04,.04,3,'cube'))
  const tunnel=parts(10,i=>halo(s,4.3,i%2?blue:gold,3,0))
  glow(s,blue,0,3,-25,12)
  let distance=0,prev=0
  animate=(u,t)=>{
   distance+=Math.min(.1,Math.max(0,t-prev))*(5+u*24);prev=t
   streaks.forEach((m,i)=>m.position.z=10-(40+i*1.47-distance%40)%40)
   tunnel.forEach((m,i)=>m.position.z=10-(40+i*4-distance%40)%40)
  }
 }else if(kind==='gate'){
  const doors=[-1,1].map(k=>{
   const g=node(s,k*3,0,0)
   box(g,'143d37',-k*1.5,3,0,3,6,.45)
   for(let j=0;j<4;j++)box(g,brass,-k*(.12+.92*j),3,.28,.11,6,.13)
   box(g,ice,-k*1.5,3,.35,1.4,3,.4,'gem')
   return g
  })
  glow(s,green,0,3,-2,10,2)
  animate=(u,t)=>doors.forEach((d,i)=>d.rotation.y=(i?1:-1)*u*1.7)
 }else if(kind==='stairs'){
  const steps=parts(18,i=>{
   const g=node(s)
   box(g,brass,0,0,0,2,.25,.85)
   box(g,ice,0,.14,.38,2,.04,.05)
   return g
  })
  animate=(u,t)=>steps.forEach((g,i)=>{
   const a=i*.39+t*.34,r=2.1+Math.max(0,i/18-u)*5
   g.position.set(r*cos(a),.3+i*.33,r*sin(a));g.rotation.y=-a
  })
 }else if(kind==='axes'){
  const pendulums=parts(3,i=>{
   const g=node(s,(i-1)*2,7,-i*1.7)
   box(g,brass,0,-2.5,0,.14,5,.14)
   box(g,steel,0,-5,0,2.3,2.3,.6,'gem')
   halo(g,1.2,gold,-5,0)
   return g
  })
  animate=(u,t)=>pendulums.forEach((g,i)=>g.rotation.z=sin(2*t+i*2)*(1-u)*1.1)
 }else if(kind==='phoenix'){
  const bird=node(s,0,3,0)
  box(bird,brass,0,0,0,1.2,1.6,2.4,'gem')
  orb(bird,fire,0,.73,.65,.72)
  const wings=[-1,1].map(k=>{
   const g=node(bird,k*.32,0,0)
   for(let i=0;i<9;i++)box(g,i%2?fire:'e35923',k*(.35+i*.37),i*.19,-.14*i,.63,2.7-i*.12,.32,'gem',-k*(.3+i*.09))
   return g
  })
  for(let i=-2;i<=2;i++)box(bird,fire,i*.32,-1.1,-.4,.37,2.5,.26,'gem',i*.23)
  glow(bird,0xff6723,0,0,-1,8)
  animate=(u,t)=>{
   bird.position.y=2.6+u+.36*sin(t*3)
   wings.forEach((g,i)=>g.rotation.z=(i?1:-1)*(.48*sin(t*3)-.76+u))
  }
 }
 return [s,(u,t)=>{
  motes.rotation.y=t*.05
  animate(u,t)
  look(kind==='warp'?0:1.6*sin(t*.38),kind==='bridge'?7:4.3,12.8-u,0,3,0,8)
 }]
}

const chapters3D={tide,council,cathedral,storm,seal}
let last=-1,fired=-100,turn=0,win=false,hit=false,from=0,lastHero
function fire(ok,perfect=false){fired=performance.now();win=ok;hit=perfect}
function render(now,element){
 const z=zone(at),w=element.clientWidth,h=element.clientHeight
 if(last!==at){last=at;fired=-10000;from=now;turn=0}
 if(lastHero!==state.hero){lastHero=state.hero;cache.storm=null}
 const [kind]=missionShots[slot(at)]
 cache[kind]??=chapters3D[kind]?.()??setPiece(kind)
 const [s,move]=cache[kind]
 const time=(now-from)*.001,age=(now-fired)*.001
 const done=state.run.answers.length>state.run.i,success=state.run.answers[state.run.i]===0
 let u=.24+.14*sin(time*1.6)
 let effect=age<1.6?sin(pi*age/1.6):0
 if(done&&z!==3)u=success?.84:.06
 if(z===3)u=.105+.045*sin(time*1.7)
 if(z===4&&done&&success)u=.95
 if(effect>0)u+=((win?.94:.03)-u)*Math.min(1,effect*1.8)
 turn+=((focusChoice<0?0:(focusChoice-1.5)*.66)-turn)*.08
 const r=element.getBoundingClientRect()
 const height=Math.min(w*1.1,Math.max(h*1.27,w*.63))
 camera.setViewOffset(w,height,w/2-r.left-r.width/2,height/2-r.top-r.height/2,innerWidth,innerHeight)
 move(u,time)
 camera.rotation.z=(hit?.012:.026)*effect*sin(age*25)
 if(z===3&&effect)camera.position.x+=sin(age*14)*effect*.51
 cine.render(s,camera,{film:false,ao:.45,bloom:.45,threshold:.85,contrast:.12,saturation:1.04,vignette:.42,grain:.022,fog:{color:s.background?.isColor?s.background:0x223355,ambient:.12,density:.018,falloff:.4,base:-.5,far:40}})
}
return {render,fire}
}
function scenePad(r,z,done){
 const [,label,verb]=missionShots[slot(at)]
 app.querySelector('.hud').innerHTML='<b>'+label+'</b><span class="loot"></span>'
 updateLoot()
 const got=r.gems.includes(at)
 app.querySelector('.pad').innerHTML=done?'<div class="notice">'+(r.answers[r.i]===0?'Uğurlu cavab':'İzahı oxu və davam et')+'</div>':got?'<div class="notice">◆ Kristalı qazandın</div>':'<div class="notice">Xətt yaşıl sahədə olanda bas.</div><div class="track"><i></i><b></b></div><button class="primary timed" onclick="gain()">'+verb+'</button>'
}
function gain(){
 if(!isScene()||battle()||!active()||state.run.gems.includes(at))return
 const target=app.querySelector('.track i').getBoundingClientRect(),mark=app.querySelector('.track b').getBoundingClientRect()
 const yes=mark.x>=target.x&&mark.x<=target.right
 window.mission.fire(yes,yes)
 if(yes){collect();scenePad(state.run,zone(at),false)}
 else{app.querySelector('.notice').textContent='Bir də cəhd et';tone(156)}
}
