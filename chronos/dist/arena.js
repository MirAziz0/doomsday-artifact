// Tutulma Arenası: an original third-person arena game. Every fighter, enemy and prop is built here from primitives.
// Crystals ask the questions of the current exam run, so answers count in the normal results.
window.eclipseArena=(()=>{
const T=THREE,V=T.Vector3,pi=Math.PI,tau=pi*2,{sin,cos,min,max,abs,hypot,random,atan2}=Math
const clamp=(x,a=0,b=1)=>max(a,min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,rnd=(a,b)=>a+random()*(b-a)
const turnTo=(a,b,k)=>a+atan2(sin(b-a),cos(b-a))*k
const R=27,EYE=1.7
const kits={
 nur:{name:'Thor',role:'Uzaq məsafə',hp:110,speed:7.4,color:0x7ff5e0,dark:0x17404a,trim:0xf3d48c,
  skills:[['Sol klik','İşıq mərmiləri'],['Sağ klik','Deşən şüa',5],['E','Günəş dairəsi',10],['Q','İşıq yağışı']]},
 qaya:{name:'Hulk',role:'Zirehli',hp:180,speed:6.4,color:0xffa04d,dark:0x4b3a3a,trim:0xd9c3a0,
  skills:[['Sol klik','Daş yumruqlar'],['Sağ klik','Sıçrayıb vur',5],['E','Daş qalxan',11],['Q','Zəlzələ']]},
 kulek:{name:'Black Panther',role:'Yaxın döyüş',hp:130,speed:8.6,color:0xb79bff,dark:0x2a2350,trim:0x8ff0ff,
  skills:[['Sol klik','Qoşa qılınc'],['Sağ klik','Kəsən sıçrayış',4],['E','Burulğan',9],['Q','Fırtına zərbəsi']]}}
const kinds={
 shard:{hp:42,r:.75,y:.95,speed:5.6,dmg:9,color:0xff5f6d},
 eye:{hp:58,r:.8,y:1.9,speed:3.8,dmg:11,color:0xff9d4a},
 brute:{hp:170,r:1.25,y:1.4,speed:3.1,dmg:24,color:0xff4d9a},
 boss:{hp:1500,r:2.3,y:3.2,speed:2.5,dmg:26,color:0xffc35c}}
// Six rounds; the run's questions are split evenly across them. Each round brings its own heroes (roster ids), Doom waits in the last.
const rounds=[['shard','shard','eye','shard','shard','eye','shard'],['shard','eye','shard','brute','shard','eye','shard'],['brute','eye','shard','shard','eye','shard','eye','shard'],
 ['brute','eye','shard','shard','eye','brute','shard','eye'],['brute','eye','shard','brute','eye','shard','eye','shard','brute'],['boss']],lastRound=rounds.length-1
const cast=[{shard:4,eye:19,brute:9},{shard:11,eye:21,brute:12},{shard:10,eye:24,brute:16},{shard:22,eye:25,brute:8},{shard:23,eye:20,brute:29},{shard:6,eye:26,brute:9,boss:0}]
const standIn={12:13,16:13,22:5,24:15,25:27}
for(const c of cast)for(const k in c)if(noModel(c[k]))c[k]=standIn[c[k]]
const heroes=n=>[...new Set(Object.values(cast[n]).filter(id=>id))].map(id=>roster[id][0]).join(' · ')
// Where each round's questions end: 45 questions give 8, 7, 8, 7, 8, 7.
const ends=()=>{const n=state.run?.ids.length||0;return rounds.map((_,i)=>Math.round(n*(i+1)/rounds.length))}
const done=()=>state.run?.answers.length??0
const due=()=>state.run?max(0,ends()[round]-done()):0

let ui,renderer,scene,cam,ready=false,on=false,mode='off',kit='nur',raf=0,last=0,clock=0
let me,foes=[],shots=[],fades=[],queue=[],timers=[],nums=[],round=0,spawnT=0,crystal=null,crystalT=0,shake=0,stopT=0,slowT=0
let yaw=0,pitch=-.12,kills=0,right=0,asked=0,quiz=null,bossRef=null,wasLocked=false,hold={}
const keys=new Set()
// Scenery comes from the GLB files in modeller/; heights of solids are measured from the ground under them.
const around=(n,d,o,turn=0)=>Array.from({length:n},(_,i)=>{const a=i*tau/n+turn;return {x:cos(a)*d,z:sin(a)*d,...o}})
const maps={
 hell:{name:'Cəhənnəm',note:'Lava və daş buynuzlar',credit:'HELL ARENA · 3DMAN · CC BY 4.0',
  sky:[0x120406,0x5a1508,0xff5a1e],disc:0,fog:[0x2a0b08,.013],light:[0xffa070,0xff6a3a,0x4a1a14],ember:0xff8a3c,
  solids:[...around(4,15.6,{r:3.3,h:9,hidden:1},pi/4),...around(4,20.6,{r:3.9,h:7,hidden:1},pi/4),...around(3,9,{r:1.7,h:1.3},.5)],
  pads:[[0,17],[0,-17],[17,0],[-17,0]],spots:[[0,0],[0,21],[0,-21],[21,0],[-21,0],[8,-9],[-9,3]]},
 space:{name:'Kosmos gəmisi',note:'Açıq kosmosda göyərtə',credit:'Spaceship – Evil (Gravity) · Sefkan Kusu · CC BY-NC 4.0',
  sky:[0x02030a,0x16204f,0x3f7dff],disc:1,fog:[0x070b1c,.004],light:[0xcfe0ff,0x7fb0ff,0x30385c],ember:0x9fd0ff,
  solids:[{x:0,z:-9,r:3.4,h:2.2},{x:0,z:9,r:3.4,h:2.2},...around(6,17,{r:1,h:5,pillar:1}),...around(4,11,{r:1.6,h:1.4},pi/4)],
  pads:[[7,0],[-7,0],[0,20],[0,-20]],spots:[[0,0],[0,-9],[0,9],[21,8],[-21,-8],[14,-19],[-14,19]]},
 city:{name:'Dağılmış şəhər',note:'Yolayrıcı və xarabalıqlar',credit:'Ruined city FREE (5) · dasy444 · Sketchfab Standard — Gothic Tower at Dusk · ztrztr · CC BY 4.0 — Ruined Tower · Cianon · CC BY 4.0',
  sky:[0x1c1826,0x8a5040,0xffa45c],disc:0,fog:[0x7a4c40,.0115],light:[0xffd9b0,0xb9a8c8,0x5a463e],ember:0xffc27a,
  solids:[...around(5,12.5,{r:1.75,h:1.15,car:1},.4),...around(4,20,{r:1.9,h:1.6},.2),{x:0,z:0,r:3,h:.7}],
  pads:[[6,-6],[-6,6],[0,18],[0,-18]],spots:[[0,0],[20,-9],[-20,9],[8,20],[-8,-20],[17,14],[-17,-14]]},
 eclipse:{name:'Tutulma',note:'Kosmosda daş meydan',credit:'',
  sky:[0x060512,0x471a5c,0xbf4729],disc:1,fog:[0x241a3a,.0105],light:[0xffd3a0,0x9fb0ff,0x53304a],ember:0,
  solids:[{x:0,z:0,r:4.2,h:.8},{x:13,z:0,r:3.4,h:2.3},{x:-13,z:0,r:3.4,h:2.3},...around(6,10.5,{r:.95,h:5.6,pillar:1},pi/6),...around(4,20,{r:1.7,h:1.5},pi/4)],
  pads:[[8,-2.8],[-8,2.8],[0,17],[0,-17]],spots:[[0,0],[13,0],[-13,0],[0,21],[0,-21],[17,-12],[-17,12]]}}
// Light, air and grade of each place: sky = Cinema sky kind, sun = direction it shines from.
const moods={
 hell:{sky:0,sun:[.38,.72,-.58],light:[0xffa066,5],hemi:1.5,bolts:[7,15],motes:[{count:850,color:0xff7a24,power:5,size:.05,box:[70,26,70],wind:[.5,1.3,.2]},{count:420,color:0x6b4a40,power:.55,size:.09,box:[60,22,60],wind:[.9,-.5,.3]}],
  fog:{color:0xff4a18,ambient:.07,density:.02,falloff:.15,base:-1,far:75,sunColor:0xff7c3a,sunPower:.9},look:{exposure:1.38,bloom:.66,threshold:1.15,contrast:.2,saturation:1.04,vignette:.62,shadows:0x05020a,highlights:0x0a0500,heat:.007,grain:.035}},
 space:{sky:1,sun:[.218,.436,-.873],light:[0xffdcb4,3.6],hemi:.9,motes:[{count:500,color:0x8fc4ff,power:2.2,size:.035,box:[60,24,60],wind:[.15,.08,.25]}],
  fog:{color:0x3f78ff,ambient:.05,density:.011,falloff:.55,base:-.5,far:60,sunColor:0xffc890,sunPower:.9},look:{exposure:1.02,bloom:.6,threshold:1.05,contrast:.24,saturation:1.05,vignette:.55,shadows:0x01030c,highlights:0x080502,aberration:.012,grain:.028},rays:[0xffb878,.55]},
 city:{sky:2,sun:[.5,.4,-.77],light:[0xffae70,4.4],hemi:.75,bolts:[9,20],rain:1,motes:[{count:260,color:0xffa45a,power:2.4,size:.035,box:[60,20,60],wind:[1.1,.5,.2]}],
  fog:{color:0x93a0c4,ambient:.1,density:.017,falloff:.085,base:0,far:85,sunColor:0xffa25c,sunPower:1.05},look:{exposure:1.02,bloom:.55,threshold:1.1,contrast:.22,saturation:.98,vignette:.58,shadows:0x000510,highlights:0x0c0600,grain:.036},rays:[0xffa860,.4]},
 eclipse:{sky:3,sun:[.218,.436,-.873],light:[0xffc48c,3.9],hemi:1,bolts:[16,34],motes:[{count:620,color:0xffb060,power:2.8,size:.04,box:[64,24,64],wind:[.35,.5,.1]},{count:260,color:0x8a6cff,power:2.6,size:.05,box:[60,14,60],wind:[-.2,.12,.3]}],
  fog:{color:0x7a48c8,ambient:.1,density:.017,falloff:.26,base:0,far:60,sunColor:0xffa866,sunPower:.62},look:{exposure:1.04,bloom:.62,threshold:1.05,contrast:.22,saturation:1.06,vignette:.56,shadows:0x050010,highlights:0x0a0500,grain:.03},rays:[0xffa060,.6]}}
const closed=id=>({hell:[33],space:[34],city:[30,31]})[id]?.some(noModel)
let mapId=closed('hell')?'eclipse':'hell',loaded='',world=null,relief=null,solids=[],pads=[],spots=[],lights
const $=s=>ui.querySelector(s),hex=c=>'#'+c.toString(16).padStart(6,'0')
const later=(t,f)=>timers.push({t,f})

/* ---------- sound ---------- */
let noise
function sfx(type){
 if(!sound||!audio)return
 const t=audio.currentTime
 const o=(wave,a,b,d,v=.05)=>{
  const n=audio.createOscillator(),g=audio.createGain();n.type=wave
  n.frequency.setValueAtTime(a,t);n.frequency.exponentialRampToValueAtTime(max(20,b),t+d)
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d)
  n.connect(g).connect(audio.destination);n.start(t);n.stop(t+d)}
 const hiss=(d,f,v=.1)=>{
  if(!noise){noise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);const q=noise.getChannelData(0);for(let i=0;i<q.length;i++)q[i]=random()*2-1}
  const n=audio.createBufferSource(),g=audio.createGain(),l=audio.createBiquadFilter();n.buffer=noise;l.type='lowpass'
  l.frequency.setValueAtTime(f,t);l.frequency.exponentialRampToValueAtTime(80,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d)
  n.connect(l).connect(g).connect(audio.destination);n.start(t,random()*.2);n.stop(t+d)}
 ;({shot:()=>o('triangle',900,300,.09,.035),swing:()=>hiss(.14,2600,.07),hit:()=>{o('square',240,90,.07,.03);hiss(.06,3000,.05)},
  boom:()=>{o('sine',130,32,.5,.16);hiss(.45,900,.2)},hurt:()=>o('sawtooth',190,70,.2,.06),dash:()=>hiss(.22,4200,.08),jump:()=>o('sine',260,520,.12,.04),
  kill:()=>{o('triangle',520,130,.24,.06);hiss(.2,1800,.09)},ult:()=>{o('sawtooth',90,700,.6,.06);hiss(.7,3000,.12)},
  good:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f),i*80)),bad:()=>o('sawtooth',220,90,.4,.06),crystal:()=>o('sine',700,1400,.3,.05)})[type]?.()
}

/* ---------- world ---------- */
const std=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.55,metalness:.25,flatShading:true,...o})
// Glowing parts are brighter than white, so they bloom.
const glowM=(color,o=1)=>new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(o<1?1.5:2.1),transparent:o<1,opacity:o,blending:o<1?T.AdditiveBlending:T.NormalBlending,depthWrite:o===1,side:T.DoubleSide})
function put(parent,geo,mat,x=0,y=0,z=0,cast=true){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=cast;parent.add(m);return m}
function floorTexture(){
 const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');g.translate(512,512)
 g.fillStyle='#17142a';g.fillRect(-512,-512,1024,1024)
 for(let r=0;r<9;r++){const n=8+r*6;for(let i=0;i<n;i++){
  const a=i*tau/n+r*.21;g.beginPath();g.arc(0,0,r*57+55,a,a+tau/n-.012);g.arc(0,0,r*57+2,a+tau/n-.012,a,true);g.closePath()
  g.fillStyle=`hsl(${246+random()*18} 24% ${22+random()*9}%)`;g.fill()}}
 g.strokeStyle='#e0b269';g.lineWidth=3;for(const r of [172,300,498]){g.beginPath();g.arc(0,0,r,0,tau);g.stroke()}
 g.lineWidth=2;for(let i=0;i<72;i++){g.save();g.rotate(i*tau/72);g.strokeStyle=i%6?'#e0b26988':'#7ff5e0';g.beginPath();g.moveTo(304,0);g.lineTo(i%6?316:340,0);g.stroke();g.restore()}
 const t=new T.CanvasTexture(c);t.anisotropy=8;if('colorSpace' in t)t.colorSpace='srgb';return t
}
let floaters=[],sky,cine,air,debris,weather=null,flashes=[],bolt={v:0,next:9},mood={v:.5,pulse:0,fall:0}
const glows=[{at:new V(),color:0x7fffe0,power:0},{at:new V(),color:0xffffff,power:0},{at:new V(),color:0xffffff,power:0}],sunAt=new V()
function buildWorld(){
 cine=Cinema.create(renderer,()=>size());air=Cinema.createAir();sky=Cinema.createSky(renderer);scene.add(sky.mesh)
 scene.fog=new T.FogExp2(0,.01)
 const hemi=new T.HemisphereLight(0x9fb0ff,0x53304a,1.35);scene.add(hemi)
 const sun=new T.DirectionalLight(0xffd3a0,2.6);sun.castShadow=true;Cinema.shadows(sun,2048)
 Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:4,far:130});sun.shadow.bias=-.0005;sun.shadow.normalBias=.05;scene.add(sun)
 const back=new T.DirectionalLight(0x6ad9ff,1.1);back.position.set(-14,10,22);scene.add(back)
 lights={hemi,sun,back}
 // Two moving lights for impacts and spells, one for the question crystal.
 for(let i=0;i<3;i++){const l=new T.PointLight(0xffffff,0,i===2?16:20,1.7);scene.add(l);flashes.push(l)}
 debris=new T.InstancedMesh(new T.IcosahedronGeometry(1,2),Cinema.surface(new T.MeshStandardMaterial({color:0x4a4462,roughness:.85,metalness:.12}),{local:1,scale:.5,bump:.12}),110);const o=new T.Object3D(),P=debris.geometry.attributes.position,v=new V()
 for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const k=.78+.3*sin(v.x*3.1+v.y*2.3)*cos(v.z*2.7+v.y)+.12*sin(v.x*7+v.z*9);P.setXYZ(i,v.x*k,v.y*k,v.z*k)}debris.geometry.computeVertexNormals()
 for(let i=0;i<110;i++){const a=random()*tau,d=rnd(48,112);o.position.set(cos(a)*d,rnd(-20,28),sin(a)*d);o.rotation.set(random()*6,random()*6,0);o.scale.set(rnd(.6,4.4),rnd(.6,3),rnd(.6,4.4));o.updateMatrix();debris.setMatrixAt(i,o.matrix)}
 debris.frustumCulled=false;scene.add(debris)
}
// A light that flares at an impact and dies away.
function flare(p,color,power=26){power=min(power,18);const l=flashes[0].intensity<flashes[1].intensity?0:1;flashes[l].position.copy(p).y+=.3;flashes[l].color.set(color);flashes[l].intensity=power;glows[l+1].at.copy(p);glows[l+1].color=color;glows[l+1].power=power*.004}
function stepAir(real){
 const m=moods[mapId];Cinema.time.value+=real
 if(!stepAir.n||stepAir.n++%3===0)sky.step();stepAir.n??=1
 for(let i=0;i<2;i++){flashes[i].intensity*=Math.exp(-real*7);glows[i+1].power=flashes[i].intensity>.3?flashes[i].intensity*.004:0}
 const c=crystal;flashes[2].intensity=c?13+3*sin(clock*3):0;glows[0].power=c?.075+.015*sin(clock*3):0;if(c){flashes[2].position.copy(c.p).y+=1.8;flashes[2].color.set(0x7fffe0);glows[0].at.copy(c.p).y+=1.5}
 // Lightning: two quick strokes, light from its side, thunder after the distance.
 if(m.bolts&&!state.quiet){bolt.next-=real;if(bolt.next<0){const a=random()*tau;sky.uniforms.bolt.value.set(cos(a),rnd(.16,.34),sin(a)).normalize();bolt.v=1;bolt.again=random()<.6?.16:0;bolt.next=rnd(...m.bolts);air.thunder(rnd(.5,1.6),rnd(.25,.5))}
  if(bolt.again>0&&(bolt.again-=real)<=0)bolt.v=.8;bolt.v*=Math.exp(-real*6.5)}else bolt.v=0
 sky.uniforms.flash.value=bolt.v;if(weather?.rain)weather.rain.material.uniforms.flash.value=bolt.v
 const b=sky.uniforms.bolt.value;lights.back.position.set(-14,10,22).lerp(proj.copy(b).multiplyScalar(30),min(1,bolt.v*3));lights.back.intensity=1.9+bolt.v*5
 // The world follows the exam: right answers bring the light back, wrong ones drain it.
 const n=done(),goal=n?state.run.answers.filter(v=>v===0).length/n:.6;mood.v=lerp(mood.v,goal,1-Math.exp(-real*.8));mood.pulse*=Math.exp(-real*1.7);mood.fall*=Math.exp(-real*1.1)}
function present(real){
 stepAir(real);const m=moods[mapId],l=m.look,bright=.86+.2*mood.v,low=mode==='play'&&me&&!me.dead&&me.hp<me.max*.3
 sunAt.copy(lights.sun.position).normalize().multiplyScalar(170).add(cam.position)
 cine.render(scene,cam,{...l,ao:.8,glows,exposure:l.exposure*bright*(1+mood.pulse*.35),bloom:l.bloom*(1+mood.pulse*.9),saturation:l.saturation*(.88+.16*mood.v)*(1-mood.fall*.55),aberration:(l.aberration||0)+(state.quiet?0:shake*.12+(me?.dashT?.1:0)),
  hurt:max(mood.fall*.7,low?.45+.2*sin(clock*6):0),fog:{...m.fog,ambient:m.fog.ambient*(1+bolt.v*5),sun:lights.sun,sunPower:m.fog.sunPower*(.7+.5*mood.v+mood.pulse*1.6)},rays:m.rays&&{at:sunAt,color:m.rays[0],power:m.rays[1]*(.6+.6*mood.v+mood.pulse)}})
 if(cine.pace(real))size()}
// Carved profiles instead of plain cylinders.
const turned=(points,n=40)=>new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),n)
function column(r,h){const g=turned([[0,h],[r*1.22,h],[r*1.26,h-.12],[r*1.2,h-.3],[r*1.02,h-.42],[r*.96,h-.62],[r*.84,h-.74],[r*.8,h*.72],[r*.83,h*.5],[r*.88,h*.28],[r*.92,.95],[r*1.02,.85],[r*1.08,.66],[r*1.3,.58],[r*1.34,.4],[r*1.34,.12],[r*1.42,0],[r*1.42,-.6]],48),P=g.attributes.position
 for(let i=0;i<P.count;i++){const y=P.getY(i),x=P.getX(i),z=P.getZ(i),d=hypot(x,z);if(y>.9&&y<h-.7&&d>.1){const k=1-.085*pow01(abs(sin(atan2(z,x)*6)));P.setX(i,x*k);P.setZ(i,z*k)}}g.computeVertexNormals();return g}
const pow01=v=>1-v*v*v
const dais=(r,h)=>turned([[0,h],[r-.5,h],[r-.46,h-.035],[r-.34,h-.035],[r-.3,h],[r-.1,h],[r,h-.1],[r,h-.3],[r*.95,h-.38],[r*.93,h-.46],[r*.93,min(.5,h*.45)],[r*.97,min(.36,h*.35)],[r*1.06,min(.24,h*.25)],[r*1.08,-.8]],r>3?72:44)
const glb=async name=>{const g=(await new T.GLTFLoader().loadAsync('models/'+name+'.glb')).scene;g.updateMatrixWorld(true);return g}
// Height map of a walkable surface, filled triangle by triangle.
function sample(meshes){
 const n=113,size=2*R+2,step=size/(n-1),h=new Float32Array(n*n).fill(NaN),a=new V(),b=new V(),c=new V(),at=v=>(v+size/2)/step
 for(const m of meshes){const P=m.geometry.attributes.position,I=m.geometry.index,count=I?I.count:P.count,q=(i,v)=>v.fromBufferAttribute(P,I?I.getX(i):i).applyMatrix4(m.matrixWorld)
  for(let i=0;i<count;i+=3){
   q(i,a);q(i+1,b);q(i+2,c);const d=(b.z-c.z)*(a.x-c.x)+(c.x-b.x)*(a.z-c.z);if(abs(d)<1e-9)continue
   const x0=max(0,Math.ceil(at(min(a.x,b.x,c.x)))),x1=min(n-1,Math.floor(at(max(a.x,b.x,c.x)))),z0=max(0,Math.ceil(at(min(a.z,b.z,c.z)))),z1=min(n-1,Math.floor(at(max(a.z,b.z,c.z))))
   for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const X=x*step-size/2,Z=z*step-size/2,u=((b.z-c.z)*(X-c.x)+(c.x-b.x)*(Z-c.z))/d,w=((c.z-a.z)*(X-c.x)+(a.x-c.x)*(Z-c.z))/d
    if(u<-1e-4||w<-1e-4||u+w>1.0001)continue;const y=u*a.y+w*b.y+(1-u-w)*c.y,k=z*n+x;if(!(h[k]>=y))h[k]=y}}}
 return {n,size,step,h}
}
function base(x,z){
 if(!relief)return 0;const {n,size,step,h}=relief,u=clamp((x+size/2)/step,0,n-1.001),v=clamp((z+size/2)/step,0,n-1.001),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,k=j*n+i
 return (h[k]*(1-a)+h[k+1]*a)*(1-b)+(h[k+n]*(1-a)+h[k+n+1]*a)*b}
function smooth(m,limit){
 // Cut out walls, fill the holes from their neighbours, then soften the steps.
 const {n}=m;let h=m.h;for(let i=0;i<h.length;i++)if(h[i]>limit)h[i]=NaN
 for(let pass=0;pass<90;pass++){let gaps=0;const o=h.slice()
  for(let z=0;z<n;z++)for(let x=0;x<n;x++){const k=z*n+x;if(pass<88&&h[k]===h[k])continue
   let t=0,c=0;for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Z=z+dz;if(X<0||Z<0||X>=n||Z>=n)continue;const v=h[Z*n+X];if(v===v){t+=v;c++}}
   if(c)o[k]=t/c;else gaps++}
  h=o;if(!gaps&&pass<87)pass=87}
 for(let i=0;i<h.length;i++)if(h[i]!==h[i])h[i]=0
 m.h=h;return m
}
async function makeScene(id){
 const g=new T.Group(),m=maps[id];let height=null,cars=[]
 const rock=Cinema.surface(std(id==='hell'?0x2a1f1f:id==='city'?0x5c544e:0x453f63,{metalness:.1,roughness:.9}),{bump:.12,scale:.12,crack:id==='eclipse'?0x7a3cff:0,glow:2}),trim=Cinema.surface(std(id==='space'?0x6d7da0:0xc08d48,{metalness:.92,roughness:.3,flatShading:false}),{scale:.6,bump:.012,grime:.45})
 const stone=Cinema.surface(std({hell:0x3a2c2c,space:0x5a6888,city:0x7a7068,eclipse:0x575078}[id],{roughness:id==='space'?.6:.82,metalness:id==='space'?.72:.08,flatShading:false}),{scale:id==='space'?.35:.3,bump:id==='space'?.02:.06,grime:id==='space'?.4:.75,crack:{hell:0xff4a10,eclipse:0x8a4cff}[id]||0,glow:id==='hell'?5:2.4,wet:id==='city'?.8:0}),gemC=Cinema.gem({hell:0xff6a28,space:0x5fa4ff,city:0xffb765,eclipse:0x6ff0dc}[id],1.25),teal=glowM(id==='hell'?0xff7a35:id==='space'?0x6fb4ff:0x6ff0dc),gold=glowM(id==='hell'?0xffb35c:id==='space'?0xff7a4a:0xffc878)
 if(id==='hell'){
  const a=await glb('hell_arena'),floor=[]
  // The file carries its own closed background box; this game has its own sky.
  a.traverse(o=>{if(!o.isMesh)return;const k=o.material;if(k.name==='Material'){o.visible=false;return}
   if(k.name==='Material.002'){floor.push(o);o.castShadow=true}o.receiveShadow=true;k.roughness=1;k.metalness=0;k.side=T.DoubleSide;/* overlapping rock shells carry opposite tangents; one shared relief shades them as a single surface */k.normalMap=null;o.geometry.deleteAttribute('tangent');if(k.name==='Material.001')k.flatShading=true;if(k.map){k.map.anisotropy=8;k.emissiveMap=k.map;k.emissive.set(0xffffff);k.emissiveIntensity=.07}Cinema.surface(k,{scale:.42,bump:.11,grime:.62,lava:1})})
  a.scale.set(14.5,10.5,14.5);a.position.y=-1;a.updateMatrixWorld(true);g.add(a);height=smooth(sample(floor),2.1)
  const lava=put(g,new T.CircleGeometry(150,64),Cinema.surface(new T.MeshStandardMaterial({color:0x140805,roughness:.9}),{scale:.05,bump:.3,crack:0xff4a0c,glow:9}),0,-19,0,false);lava.rotation.x=-pi/2
  const fire=new T.PointLight(0xff5a1e,70,60,1.4);fire.position.set(0,9,0);g.add(fire)
 }else if(id==='space'){
  const a=await glb('spaceship_-_evil_gravity');a.traverse(o=>{if(!o.isMesh)return;const k=o.material;k.metalness=.2;k.roughness=.85;k.roughnessMap=null;k.metalnessMap=null;k.color.set(0xffffff);k.emissiveIntensity=1.3;k.side=T.DoubleSide
   // The hull texture is almost black, so lift it a little to keep the shape readable.
   k.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=diffuseColor.rgb*1.5+vec3(.13,.15,.21);')};k.needsUpdate=true})
  const fleet=a.clone();fleet.scale.setScalar(.035);fleet.position.set(-70,34,-95);fleet.rotation.set(.1,.8,.12);g.add(fleet);const two=fleet.clone();two.position.set(95,18,-60);two.rotation.y=-.6;two.scale.setScalar(.025);g.add(two)
  a.scale.setScalar(.082);a.position.set(0,-5.5,150*.082);g.add(a)
  const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.translate(512,512);x.fillStyle='rgba(16,28,56,.2)';x.beginPath();x.arc(0,0,511,0,tau);x.fill();x.strokeStyle='rgba(120,185,255,.3)';x.lineWidth=2
  for(let i=-22;i<=22;i++)for(let j=-26;j<=26;j++){const X=i*36,Y=j*20.8*2+(i%2?20.8:0);if(hypot(X,Y)>500)continue;x.beginPath();for(let k=0;k<6;k++)x.lineTo(X+cos(k*pi/3)*21,Y+sin(k*pi/3)*21);x.closePath();x.stroke()}
  x.strokeStyle='#ff8a55';x.lineWidth=7;for(const q of [150,330,500]){x.beginPath();x.arc(0,0,q,0,tau);x.stroke()}
  const t=new T.CanvasTexture(c);t.anisotropy=8;if('colorSpace' in t)t.colorSpace='srgb'
  const deck=put(g,new T.CircleGeometry(R+1.2,72),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.36,metalness:.7,emissive:0xffffff,emissiveMap:t,emissiveIntensity:1.5}),0,0,0);deck.rotation.x=-pi/2;Cinema.surface(deck.material,{scale:.3,bump:.004,grime:.2});deck.castShadow=false
  put(g,new T.TorusGeometry(R+1,.16,8,96),trim,0,.05,0).rotation.x=pi/2;put(g,new T.TorusGeometry(R+1,.05,6,96),teal,0,.8,0,false).rotation.x=pi/2
 }else if(id==='city'){
  const [a,tower,ruin]=await Promise.all(['ruined_city_free_5','gothic_tower_at_dusk','ruined_tower'].map((n,i)=>i||!noModel(32)?glb(n):null)),k=5.5,roads=[]
  if(a){
  a.traverse(o=>{if(!o.isMesh)return;const road=o.name.startsWith('Plane_');if(!o.material.userData.cine){o.material.userData.cine=1;o.material.side=T.DoubleSide;if(o.material.map)o.material.map.anisotropy=8;Cinema.surface(o.material,road?{scale:.13,bump:.03,grime:.6,wet:1}:{scale:.12,bump:.03,grime:.55,wet:.25})}o.receiveShadow=true;if(road)roads.push(o)
   const box=new T.Box3().setFromObject(o);if(box.max.y<.4&&!road)cars.push(o)
   // Open the junction: move the buildings back from the middle of the arena.
   if(!road&&box.max.y>=.4){o.updateMatrixWorld();const w=new T.Matrix4().makeTranslation(0,0,-1.9).multiply(o.matrixWorld);o.parent.updateMatrixWorld();w.premultiply(o.parent.matrixWorld.clone().invert());w.decompose(o.position,o.quaternion,o.scale)}})
  const loose=cars.map(o=>{const b=new T.Box3().setFromObject(o),c=b.getCenter(new V()),w=o.matrixWorld.clone(),q=new T.Group(),e=o.clone();e.matrixAutoUpdate=false;e.matrix.copy(new T.Matrix4().makeTranslation(-c.x,-b.min.y,-c.z).multiply(w));e.castShadow=true;q.add(e);q.scale.setScalar(k);o.visible=false;return q});cars=loose
  a.scale.setScalar(k);a.position.set(.2*k,0,-5.4*k);a.updateMatrixWorld(true);g.add(a);height=smooth(sample(roads),1)
  const far=a.clone();far.rotation.y=pi;far.position.set(-.2*k,-.06,5.4*k);g.add(far)
  }else{
   // No city model: a paved square inside a ring of ruined towers.
   put(g,new T.CylinderGeometry(R+1.2,R+.4,1,72),[rock,Cinema.surface(std(0x6b625b,{roughness:.6,flatShading:false}),{scale:.13,bump:.03,grime:.6,wet:1}),rock],0,-.5,0).castShadow=false
   for(let i=0;i<13;i++){const q=i*tau/13+.2,d=R+13+(i*7%5)*3,t=ruin.clone();t.scale.setScalar(.12+(i*5%4)*.035);t.position.set(cos(q)*d,-.4,sin(q)*d);t.rotation.y=i*2.1;g.add(t)}
  }
  tower.traverse(o=>{if(o.isMesh)o.material.roughness=.9});for(const [x,z,q] of [[52,-8,-pi/2],[-54,10,pi/2]]){const t=tower.clone();t.scale.setScalar(32);t.position.set(x,32,z);t.rotation.y=q;g.add(t)}
  ruin.scale.setScalar(.13);ruin.position.set(33,0,20);ruin.rotation.y=2.4;g.add(ruin)
  const land=put(g,new T.CircleGeometry(170,40),Cinema.surface(std(0x4c3b36,{flatShading:false,roughness:1}),{scale:.06,bump:.12,wet:.8}),0,-.45,0,false);land.rotation.x=-pi/2
  put(g,new T.TorusGeometry(R+.6,.06,6,96),gold,0,.75,0,false).rotation.x=pi/2
 }else{
  put(g,new T.CylinderGeometry(R+1.2,R+.4,1,72),[rock,Cinema.surface(std(0xffffff,{map:floorTexture(),roughness:.42,metalness:.3,flatShading:false}),{scale:.22,bump:.012,grime:.6}),rock],0,-.5,0).castShadow=false
  {const k=put(g,new T.ConeGeometry(R,30,48,16),rock,0,-16,0,false),P=k.geometry.attributes.position;k.rotation.x=pi;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),q=1+(y<-14?0:.2*sin(atan2(z,x)*5+y*.7)+.1*sin(atan2(z,x)*13-y));P.setXYZ(i,x*q,y,z*q)}k.geometry.computeVertexNormals()}
  put(g,new T.TorusGeometry(R+1,.22,8,96),trim,0,.05,0).rotation.x=pi/2;put(g,new T.TorusGeometry(R+1,.05,6,96),teal,0,.82,0,false).rotation.x=pi/2
  for(let i=0;i<24;i++){const a=i*tau/24;put(g,new T.CylinderGeometry(.14,.24,.9,6),trim,cos(a)*(R+1),.35,sin(a)*(R+1))}
  for(let i=0;i<7;i++){const a=i*tau/7+.3,q=new T.Group();q.position.set(cos(a)*46,-3,sin(a)*46);q.rotation.y=-a+pi/2;g.add(q);for(const x of [-4,4])put(q,column(1.35,20),stone,x,-2,0,false);put(q,new T.TorusGeometry(4,.9,14,40,i%3?pi:pi*.6),stone,0,18,0,false);put(q,new T.TorusGeometry(3,.07,6,24,pi),gold,0,18,.2,false)}
 }
 return {id,g,height,build(){
  // Runs once this map is current, when base() already reads its heights.
  floaters=[];solids=m.solids.map(s=>({...s,h:s.h+base(s.x,s.z),tall:s.h}));pads=m.pads;spots=m.spots
  solids.forEach((s,i)=>{
   if(s.hidden)return;const b=base(s.x,s.z),q=new T.Group();q.position.set(s.x,b,s.z);g.add(q)
   if(s.car&&cars.length){const c=cars[i%cars.length].clone();c.rotation.y=i*1.9;q.add(c);return}
   if(s.pillar){
    put(q,column(s.r,s.tall),stone)
    for(const y of [.9,s.tall-.68])put(q,new T.TorusGeometry(s.r*.95,.035,8,40),gold,0,y,0,false).rotation.x=pi/2
    const c=put(q,new T.OctahedronGeometry(.42),gemC,0,s.tall+.8,0,false);c.userData.y=s.tall+.8;floaters.push(c)
   }else{put(q,dais(s.r,s.tall),stone);put(q,new T.TorusGeometry(s.r-.4,.028,6,72),s.tall>2?teal:gold,0,s.tall-.015,0,false).rotation.x=pi/2}})
  for(const [x,z] of pads){
   const q=new T.Group();q.position.set(x,base(x,z)+.03,z);g.add(q);put(q,turned([[0,.08],[.95,.08],[1.02,.12],[1.14,.12],[1.2,.04],[1.24,-.1],[1.42,-.2],[1.42,-.5]]),trim);const o=put(q,new T.TorusGeometry(.8,.06,6,32),teal,0,.14,0,false);o.rotation.x=pi/2;o.userData.pad=1;floaters.push(o);put(q,new T.CylinderGeometry(.95,.85,3.4,32,1,true),Cinema.shaft({hell:0xff7a35,space:0x6fb4ff,city:0xffc070,eclipse:0x6ff0dc}[id],1.1),0,1.8,0,false)}
 }}
}
// Bitmaps are left to the collector: the shadow pass may still hold the last map for a frame.
function wipe(g){g.traverse(o=>{if(!o.isMesh)return;o.geometry.dispose();for(const m of [].concat(o.material)){for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose()}})}
let mapJob=0
async function setMap(id){
 mapId=id;const job=++mapJob;if(loaded===id)return true;loaded=''
 let next;try{next=await makeScene(id)}catch(e){console.warn(id,e);if(job===mapJob){toast('Bu ərazinin modeli açılmadı. Başqa ərazi seç.','warn')}return false}
 if(job!==mapJob){wipe(next.g);return false}
 if(world){world.g.removeFromParent();wipe(world.g)}
 const m=maps[id],q=moods[id];world=next;relief=next.height;next.build();scene.add(next.g);loaded=id
 scene.fog.color.set(m.fog[0]).multiplyScalar(id==='city'?.42:.5);scene.fog.density=m.fog[1]*.7
 lights.sun.position.set(...q.sun).normalize().multiplyScalar(62);lights.sun.color.set(q.light[0]);lights.sun.intensity=q.light[1]
 lights.hemi.color.set(m.light[1]);lights.hemi.groundColor.set(m.light[2]);lights.hemi.intensity=q.hemi;scene.environment=sky.set(q.sky,lights.sun.position)
 if(weather){weather.g.removeFromParent();weather.g.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})}
 weather={g:new T.Group()};for(const o of q.motes){const p=Cinema.motes({...o,follow:1,floor:-1});p.material.uniforms.c.value.multiplyScalar(o.power);weather.g.add(p)}if(q.rain)weather.g.add(weather.rain=Cinema.rain());scene.add(weather.g)
 debris.visible=id==='eclipse'||id==='space';bolt={v:0,next:4};air.play(id)
 return true
}
function ground(x,z,y){let h=base(x,z);for(const s of solids)if(s.h<=y+.5&&s.h>h&&hypot(x-s.x,z-s.z)<s.r)h=s.h;return h}
function collide(p,r){
 for(const s of solids){if(s.h<=p.y+.5)continue;const dx=p.x-s.x,dz=p.z-s.z,d=hypot(dx,dz)||.01,q=s.r+r;if(d<q){p.x=s.x+dx/d*q;p.z=s.z+dz/d*q}}
 const d=hypot(p.x,p.z);if(d>R-r){p.x*=(R-r)/d;p.z*=(R-r)/d}}
function blocked(p){if(p.y<base(p.x,p.z))return true;for(const s of solids)if(p.y<s.h&&hypot(p.x-s.x,p.z-s.z)<s.r)return true;return false}

/* ---------- fighters ---------- */
// Bodies are turned from profiles: smooth muscle and cloth under hard armour plates.
function buildFighter(id){
 const k=kits[id],G=()=>new T.Group(),root=G(),hips=G(),torso=G(),head=G();root.add(hips);hips.add(torso);torso.add(head)
 const big=id==='qaya',slim=id==='kulek',w=big?1.34:slim?.94:1
 const soft=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.82,metalness:.05,...o}),metal=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.3,metalness:.72,...o})
 const suit=soft(k.dark),under=soft(big?0x2a2424:slim?0x14122a:0x0d2329),plate=metal({nur:0xd9dfe0,qaya:0x8a7c70,kulek:0x3d3a66}[id],big?{roughness:.75,metalness:.2,flatShading:true}:{}),edge=metal({nur:0xd8a952,qaya:0xc98a42,kulek:0x9fc4dc}[id]),lum=glowM(k.color)
 const lathe=(p,m,par,x=0,y=0,z=0,n=20)=>put(par,new T.LatheGeometry(p.map(([a,b])=>new T.Vector2(a,b)),n),m,x,y,z)
 const ball=(r,m,par,x,y,z,sx=1,sy=1,sz=1)=>{const o=put(par,new T.SphereGeometry(r,18,14),m,x,y,z);o.scale.set(sx,sy,sz);return o}
 // A curved plate: a slice of a sphere, opening towards +z.
 const shell=(r,m,par,x,y,z,arc=2,top=.5,tall=1.4)=>{const o=put(par,new T.SphereGeometry(r,18,12,pi/2-arc/2,arc,top,tall),m,x,y,z);m.side=T.DoubleSide;return o}
 hips.position.y=1;head.position.y=.8
 const waist=lathe([[.001,-.17],[.13,-.15],[.185,-.06],[.17,.05],[.15,.14],[.18,.28],[.225,.42],[.235,.52],[.19,.62],[.085,.68],[.07,.8],[.001,.8]],suit,torso);waist.scale.set(w*1.12,1,w*.78)
 for(const s of [-1,1]){
  shell(.2*w,plate,torso,s*.085*w,.47,.035*w,2.1,.75,1.25).scale.z=.95                 // chest
  for(let i=0;i<3;i++)ball(.055*w,under,torso,s*.052*w,.29-i*.095,(.135-.012*i)*w,1.05,.8,.5) // abdomen
  ball(.12*w,under,torso,s*.15*w,.4,-.07*w,.8,1.5,.8);shell(.17*w,plate,torso,s*.1*w,.47,-.03*w,1.9,.7,1.3).rotation.y=pi
 }
 const belt=put(torso,new T.TorusGeometry(.175*w,.033,8,28),edge,0,-.03,0);belt.rotation.x=pi/2;belt.scale.y=.78;put(torso,new T.BoxGeometry(.11,.085,.05),edge,0,-.03,.15*w)
 put(torso,new T.OctahedronGeometry(.048,1),lum,0,.45,.215*w,false);const collar=put(torso,new T.TorusGeometry(.115*w,.03,8,24),edge,0,.655,-.01);collar.rotation.x=pi/2+.15
 const arms=[],legs=[],tails=[],spin=G();torso.add(spin)
 for(const s of [1,-1]){
  const a=G(),f=G(),l=G(),n=G();a.position.set(s*.285*w,.565,0);f.position.y=-.3;a.add(f);torso.add(a);arms.push({a,f})
  ball(.095*w,suit,a,0,0,0);lathe([[.001,-.32],[.052,-.31],[.06,-.24],[.078,-.14],[.074,-.04],[.04,.04],[.001,.05]],suit,a).scale.set(w,1,w)
  lathe([[.001,-.3],[.034,-.28],[.044,-.2],[.063,-.08],[.052,.01],[.001,.03]],under,f).scale.set(w,1,w)
  for(let i=0;i<3;i++){const p=put(a,new T.SphereGeometry((.135-.013*i)*w,18,8,0,tau,0,1.25),i===1?edge:plate,s*(.02+.016*i),.015-i*.05,0);p.rotation.z=-s*(.35+.16*i)}
  lathe([[.052,-.265],[.06,-.25],[.075,-.07],[.083,-.05],[.074,-.045]],plate,f,0,0,0,14).scale.set(w,1,w);put(f,new T.TorusGeometry(.061*w,.011,6,20),edge,0,-.25,0).rotation.x=pi/2;ball(.052*w,plate,f,0,0,-.04*w)
  // hand: palm, curled fingers and thumb
  const h=G();h.position.y=-.33;f.add(h);const hs=big?1.75:1;h.scale.setScalar(hs);ball(.045,under,h,0,0,0,.62,1.1,1);for(let i=0;i<4;i++){const q=put(h,new T.CapsuleGeometry(.0115,.04,3,7),under,-s*.004,-.052,-.03+i*.02);q.rotation.z=-s*.35;const e=put(h,new T.CapsuleGeometry(.0105,.028,3,7),under,-s*.022,-.078,-.03+i*.02);e.rotation.z=-s*1.3}put(h,new T.CapsuleGeometry(.013,.035,3,7),under,-s*.018,-.02,.045).rotation.x=-.6
  l.position.set(s*.105*w,-.07,0);n.position.y=-.43;l.add(n);hips.add(l);legs.push({l,n})
  lathe([[.001,-.46],[.06,-.45],[.07,-.36],[.1,-.16],[.108,-.04],[.075,.05],[.001,.07]],suit,l).scale.set(w,1,w);lathe([[.001,-.43],[.043,-.42],[.05,-.3],[.074,-.15],[.06,-.02],[.001,.02]],under,n).scale.set(w,1,w)
  const th=shell(.118*w,plate,l,s*.012,-.17,.004,2.5,.75,1.5);th.scale.y=1.5;th.rotation.y=s*.5
  ball(.063*w,plate,n,0,.005,.035*w,1,1.15,.75);ball(.025*w,edge,n,0,.01,.083*w)
  lathe([[.056,-.4],[.063,-.39],[.084,-.15],[.09,-.07],[.078,-.06]],plate,n,0,0,.004,14).scale.set(w,1,w);put(n,new T.BoxGeometry(.014,.24,.012),lum,0,-.22,.08*w,false)
  const foot=put(n,new T.CapsuleGeometry(.053*w,.13,5,12),plate,0,-.46,.055);foot.rotation.x=pi/2;foot.scale.z=.8;put(n,new T.BoxGeometry(.11*w,.03,.27),under,0,-.505,.05);shell(.06*w,edge,n,0,-.455,.1,2.6,.6,1)
 }
 const skull=ball(.115,under,head,0,.1,0,.9,1.15,1);skull.visible=true
 if(id==='nur'){
  // Light weaver: white mask, split visor, deep hood, long coat and a sun disc.
  const hood=put(head,new T.SphereGeometry(.172,24,16,pi*.82,pi*1.36,0,2.35),suit,0,.1,-.018);suit.side=T.DoubleSide;hood.scale.set(1,1.2,1.12);hood.rotation.y=-pi*0
  ball(.108,metal(0xf1f1ea,{roughness:.24,metalness:.3}),head,0,.09,.028,.88,1.2,.92);for(const s of [-1,1]){const e=put(head,new T.CapsuleGeometry(.008,.042,3,8),lum,s*.04,.108,.121,false);e.rotation.z=s*1.25;e.rotation.y=s*.35}put(head,new T.BoxGeometry(.008,.13,.012),edge,0,.06,.128);put(head,new T.OctahedronGeometry(.02),lum,0,.185,.112,false)
  spin.position.set(0,.6,-.3);for(const [r,q,m] of [[.43,.012,edge],[.36,.008,lum],[.26,.006,lum]])put(spin,new T.TorusGeometry(r,q,8,56),m,0,0,0,false);for(let i=0;i<12;i++){const a=i*tau/12,c=put(spin,new T.ConeGeometry(.018,i%3?.09:.2,4),i%3?edge:lum,cos(a)*(i%3?.48:.53),sin(a)*(i%3?.48:.53),0,false);c.rotation.z=a-pi/2}
  for(const s of [-1.5,-.5,.5,1.5]){const g=G();g.position.set(s*.085,-.02,-.13+abs(s)*.03);g.rotation.y=-s*.25;const c=put(g,new T.BoxGeometry(.11,.82,.014,3,8,1),suit,0,-.41,0),P=c.geometry.attributes.position;for(let i=0;i<P.count;i++){const q=(.41-P.getY(i))/.82;P.setX(i,P.getX(i)*(1+q*.75));P.setZ(i,P.getZ(i)+.03*sin(P.getX(i)*30)*q)}c.geometry.computeVertexNormals();put(g,new T.BoxGeometry(.18,.016,.02),edge,0,-.81,0);hips.add(g);tails.push(g)}
  for(const {f} of arms){put(f,new T.OctahedronGeometry(.042,1),lum,0,-.43,.02,false);put(f,new T.TorusGeometry(.085,.006,6,28),lum,0,-.41,.02,false).rotation.x=1.2}
 }else if(big){
  // Stone warden: layered rock, ember seams and heavy gauntlets.
  const stone=new T.MeshStandardMaterial({color:0x6b6058,roughness:.95,metalness:.05,flatShading:true})
  const rockAt=(par,r,x,y,z,seed)=>{const g=new T.IcosahedronGeometry(r,1),P=g.attributes.position,v=new V();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const q=1+.16*sin(v.x*41+seed)*cos(v.y*37+seed*2)+.1*sin(v.z*53+seed);P.setXYZ(i,v.x*q,v.y*q,v.z*q)}g.computeVertexNormals();return put(par,g,stone,x,y,z)}
  skull.visible=false;rockAt(head,.145,0,.1,0,2).scale.set(.95,1.1,1);put(head,new T.BoxGeometry(.2,.035,.06),stone,0,.145,.115).rotation.x=.25;for(const s of [-1,1]){const e=put(head,new T.BoxGeometry(.05,.016,.02),lum,s*.045,.115,.137,false);e.rotation.z=s*.2}rockAt(head,.085,0,.0,.07,7).scale.set(1.15,.75,.9)
  for(const s of [-1,1]){rockAt(torso,.21,s*.39,.64,-.02,s+4);rockAt(torso,.13,s*.5,.74,-.07,s+9);const c=put(torso,new T.ConeGeometry(.06,.28,5),stone,s*.42,.86,-.1);c.rotation.z=-s*.5;for(let i=0;i<2;i++)rockAt(torso,.12,s*.14,.4-.2*i,-.2,i+s)}
  for(const {f} of arms){rockAt(f,.19,0,-.36,.02,5).scale.set(.9,1,1.05);for(let i=0;i<4;i++)rockAt(f,.058,-.0,-.49,-.1+i*.075,i);for(const y of [-.17,-.25])put(f,new T.TorusGeometry(.125,.014,6,24),lum,0,y,0,false).rotation.x=pi/2}
  for(const {n} of legs)rockAt(n,.13,0,-.3,.01,3).scale.set(1,1.3,1)
 }else{
  // Wind duelist: narrow helm, swept crest, twin scarves and curved blades.
  ball(.118,plate,head,0,.1,0,.88,1.2,1.02);const v=put(head,new T.SphereGeometry(.122,20,10,pi/2-1.05,2.1,1.28,.3),lum,0,.1,.004,false);v.scale.set(.88,1.2,1.02)
  for(let i=0;i<5;i++){const c=put(head,new T.ConeGeometry(.026,.3-.03*abs(i-2),5),i%2?edge:plate,(i-2)*.032,.2-.02*abs(i-2),-.14);c.rotation.x=-1.85}put(head,new T.BoxGeometry(.016,.05,.17),edge,0,.232,.02).rotation.x=.15;shell(.12,edge,head,0,.075,.008,1.1,1.75,.6)
  for(const s of [-1,1]){const g=G();g.position.set(s*.06,.62,-.15);let p=g;for(let i=0;i<5;i++){const q=G();q.position.y=i?-.2:0;put(q,new T.BoxGeometry(.1-.011*i,.215,.009),i===4?lum:soft(0x7c62c9),0,-.1,0,i<4);p.add(q);p=q}torso.add(g);tails.push(g)}
  const blade=new T.Shape();blade.moveTo(-.03,0);blade.quadraticCurveTo(-.085,.5,.06,.98);blade.quadraticCurveTo(.0,.5,.035,0);const bg=new T.ExtrudeGeometry(blade,{depth:.008,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:1,curveSegments:14})
  for(const {f} of arms){const b=G();b.position.set(0,-.36,0);b.rotation.x=pi/2;f.add(b);put(b,new T.CylinderGeometry(.016,.018,.24,10),under,0,-.02,0);put(b,new T.TorusGeometry(.045,.01,6,20),edge,0,.1,0).rotation.x=pi/2;put(b,bg.clone(),metal(0xd9e4ff,{roughness:.16}),0,.11,-.004);const e=put(b,new T.CapsuleGeometry(.005,.72,2,6),lum,-.035,.5,0,false);e.rotation.z=-.04}bg.dispose()
 }
 duel.arenaActor(root,{nur:1,qaya:13,kulek:28}[id],.91,0)
 return {root,hips,torso,head,arms,legs,tails,spin}
}
function animate(f,dt,s){
 const {run=0,phase=0,air=false,swing=0,hand=0,cast=0,dash=0,whirl=0,block=0,vy=0}=s,t=clock,k=1-Math.exp(-dt*18)
 if(f.root.userData.poseModel?.(dt,t,run,Math.max(swing,cast)))return
 const set=(o,x,y=0,z=0)=>{o.rotation.x=lerp(o.rotation.x,x,k);o.rotation.y=lerp(o.rotation.y,y,k);o.rotation.z=lerp(o.rotation.z,z,k)}
 f.hips.position.y=lerp(f.hips.position.y,1+(air?0:.05*abs(sin(phase))*run+.015*sin(t*2.2)*(1-run)),k)
 set(f.hips,dash?.55:.14*run);set(f.torso,.05+.1*run,swing?(hand?1:-1)*(.9-1.7*swing):sin(phase)*.16*run)
 for(let i=0;i<2;i++){
  const d=i?-1:1,g=sin(phase)*d,{l,n}=f.legs[i],{a,f:e}=f.arms[i]
  if(air){set(l,i?-.9:.25);set(n,i?1.3:.7)}else{set(l,-g*.95*run,0,d*.05);set(n,max(0,cos(phase)*d)*1.35*run+.06)}
  let x=g*.8*run+.05*sin(t*2+i),z=d*(.16+.05*run),b=-.35-.7*run
  if(air){z=d*.75;x=-.3}
  if(swing&&i===hand){x=-2.3+2.1*(1-swing);b=-.25;z=d*.2}else if(cast&&i===1){x=-1.55;b=-.08;z=0}
  if(block){x=-1.25;b=-1.1;z=-d*.35}
  if(whirl){x=-.2;z=d*1.5;b=0}
  set(a,x,0,z);set(e,b)}
 f.tails.forEach((g,i)=>{
  g.rotation.x=lerp(g.rotation.x,.15+run*.75+(air?clamp(-vy*.07,-.2,1):0)+.1*sin(t*4+i),k*.5)
  let c=g.children[g.children.length-1],q=0;while(c&&c.isGroup){c.rotation.x=.16*sin(t*6+i-q++);c=c.children[c.children.length-1]}})
 f.spin.rotation.z=t*.7
}

/* ---------- enemies ---------- */
function buildFoe(type){
 const k=kinds[type],g=new T.Group(),dark=std(type==='boss'?0x2c2440:0x2b1f33,{metalness:.5,roughness:.4}),lum=glowM(k.color),plate=std(0x6d5468,{metalness:.6}),limbs=[],parts={limbs,mats:[dark,plate]}
 if(type==='shard'){
  const c=parts.core=put(g,new T.OctahedronGeometry(.42),dark);c.scale.y=1.4;put(c,new T.OctahedronGeometry(.2),lum,0,.05,.26,false)
  for(let i=0;i<5;i++){const l=new T.Group();l.rotation.y=i*tau/5;put(l,new T.ConeGeometry(.12,.95,4),plate,0,-.12,.62).rotation.x=2.1;g.add(l);limbs.push(l)}
 }else if(type==='eye'){
  const c=put(g,new T.SphereGeometry(.42,10,8),dark);put(c,new T.SphereGeometry(.2,10,8),lum,0,0,.3,false)
  for(const r of [.68,.84])limbs.push(put(g,new T.TorusGeometry(r,.05,5,28,pi*1.5),r<.7?lum:plate,0,0,0,r>.7))
 }else if(type==='brute'){
  put(g,new T.DodecahedronGeometry(.95),dark,0,.2,0).scale.set(1.15,1,.9);put(g,new T.CylinderGeometry(.35,.35,.1,6),lum,0,.2,.88,false).rotation.x=pi/2;put(g,new T.ConeGeometry(.4,.6,4),plate,0,1.15,.1)
  for(const s of [-1,1]){const l=new T.Group();l.position.set(s*1.15,.5,0);put(l,new T.IcosahedronGeometry(.45,0),plate);put(l,new T.CylinderGeometry(.25,.5,1.2,6),dark,0,-.8,.1);g.add(l);limbs.push(l);put(g,new T.CylinderGeometry(.3,.42,.8,6),plate,s*.45,-1,0)}
 }else{
  put(g,new T.CylinderGeometry(1.3,.6,2.2,8),dark);put(g,new T.CylinderGeometry(1.45,1.2,.6,8),plate,0,.9,0);put(g,new T.OctahedronGeometry(.55),lum,0,.1,1,false);put(g,new T.ConeGeometry(.9,2.2,8),dark,0,-2,0).rotation.x=pi
  const h=new T.Group();h.position.y=2.1;g.add(h);put(h,new T.SphereGeometry(.62,14,10),std(0x08060f));const c=parts.crown=put(h,new T.TorusGeometry(.95,.1,8,48),lum,0,0,0,false)
  for(let i=0;i<8;i++){const a=i*tau/8;put(c,new T.ConeGeometry(.1,.5,4),plate,cos(a)*1.2,sin(a)*1.2,0).rotation.z=a-pi/2}
  for(const s of [-1,1]){const l=new T.Group();l.position.set(s*2.1,.9,0);put(l,new T.DodecahedronGeometry(.7),plate);put(l,new T.CylinderGeometry(.3,.65,1.8,6),dark,0,-1.4,.2);put(l,new T.IcosahedronGeometry(.6,0),plate,0,-2.5,.3);put(l,new T.TorusGeometry(.5,.07,6,20),lum,0,-1.9,.22,false).rotation.x=pi/2;g.add(l);limbs.push(l)}
  parts.seal=put(g,new T.IcosahedronGeometry(3.5,1),new T.MeshBasicMaterial({color:0xffd27a,wireframe:true,transparent:true,opacity:.4}),0,.2,0,false);parts.seal.visible=false}
 duel.arenaActor(g,type==='boss'?0:cast[round][type],type==='boss'?2.5:type==='brute'?1.4:.92,-k.y,parts.seal)
 return {g,parts}
}
function spawn(type,x,z){
 const k=kinds[type],{g,parts}=buildFoe(type)
 if(x==null){let a=random()*tau;for(let i=0;i<8&&hypot(cos(a)*22-me.p.x,sin(a)*22-me.p.z)<13;i++)a=random()*tau;x=cos(a)*22;z=sin(a)*22}
 const bar=document.createElement('div');bar.className='eaBar';bar.innerHTML='<i></i>';if(type!=='boss')$('.eaMarks').append(bar)
 const e={type,k,g,parts,bar,p:new V(x,base(x,z),z),v:new V(),hp:k.hp*(type==='boss'?1:1+round*.12),max:k.hp*(type==='boss'?1:1+round*.12),r:k.r,t:rnd(1,2.2),state:'move',born:clock,face:0,flash:0,side:random()<.5?-1:1,rage:0,slow:0,seals:type==='boss'?[.66,.33]:[],sealed:false}
 g.scale.setScalar(.01);scene.add(g);foes.push(e);ring(x,base(x,z)+.1,z,k.color,k.r*2.6,.7);burst(new V(x,base(x,z)+1,z),k.color,16,5)
 if(type==='boss'){bossRef=e;$('.eaBoss').hidden=false;shake=.7;sfx('boom')}
}
function center(e,out=new V()){return out.set(e.p.x,e.p.y+e.k.y,e.p.z)}

/* ---------- effects ---------- */
const N=420,bits=[],ringPool=[],dummy=new T.Object3D(),tint=new T.Color(),proj=new V();let bitMesh,bitI=0,ringI=0
function buildFx(){
 bitMesh=new T.InstancedMesh(new T.TetrahedronGeometry(.11),new T.MeshBasicMaterial({color:0xffffff}),N);bitMesh.frustumCulled=false;dummy.scale.setScalar(0);dummy.updateMatrix()
 for(let i=0;i<N;i++){bits.push({p:new V(),v:new V(),life:0,max:1,s:1});bitMesh.setMatrixAt(i,dummy.matrix);bitMesh.setColorAt(i,tint.set(0xffffff))}scene.add(bitMesh)
 for(let i=0;i<26;i++){const m=new T.Mesh(new T.RingGeometry(.86,1,48),glowM(0xffffff,.9));m.rotation.x=-pi/2;m.visible=false;scene.add(m);ringPool.push({m,t:1,d:1,r:1})}
}
function burst(p,color,n=12,speed=6,up=2){
 if(n>=4)flare(p,color,min(60,6+n*1.6))
 for(let i=0;i<n;i++){const j=bitI++%N,b=bits[j];b.p.copy(p);b.v.set(rnd(-1,1),rnd(-.6,1),rnd(-1,1)).normalize().multiplyScalar(speed*rnd(.4,1));b.v.y+=up;b.life=b.max=rnd(.3,.75);b.s=rnd(.6,1.6);bitMesh.setColorAt(j,tint.set(random()<.25?0xffffff:color).multiplyScalar(2.4))}
 bitMesh.instanceColor.needsUpdate=true}
function ring(x,y,z,color,r,d=.45){const q=ringPool[ringI++%ringPool.length];q.m.position.set(x,y+.06,z);q.m.material.color.set(color).multiplyScalar(1.8);q.t=0;q.d=d;q.r=r;q.m.visible=true}
function fade(mesh,d,tick,done,extra){scene.add(mesh);fades.push({mesh,t:0,d,tick,done,extra,o:mesh.material.opacity})}
function endFade(f){for(const m of [f.mesh,f.extra])if(m){m.removeFromParent();m.geometry.dispose();m.material.dispose()}}
function beam(a,b,color,w=.12,d=.22){
 const m=new T.Mesh(new T.CylinderGeometry(w,w,a.distanceTo(b),8,1,true),glowM(color,.9));m.position.copy(a).lerp(b,.5)
 m.quaternion.setFromUnitVectors(new V(0,1,0),b.clone().sub(a).normalize());fade(m,d,(q,u)=>{q.scale.x=q.scale.z=1-u})}
function slash(color,reach,dir){
 const m=new T.Mesh(new T.RingGeometry(reach*.5,reach,28,1,-.1,pi*1.1),glowM(color,.7));m.position.set(me.p.x,me.p.y+1.2,me.p.z)
 m.rotation.set(-pi/2+dir*.18,me.face+pi,0,'YXZ');fade(m,.2,(q,u)=>{q.rotateZ(dir*.12);q.scale.setScalar(.85+.25*u)})}
// Lay a flat ring geometry on the terrain. Radii are given per frame so it can grow.
function drape(q,x,z,r0,r1,lift){const P=q.geometry.attributes.position,n=q.userData.n+1,rows=P.count/n;for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const r=lerp(r0,r1,j/(rows-1)),a=i/(n-1)*tau,X=x+cos(a)*r,Z=z+sin(a)*r;P.setXYZ(j*n+i,X,base(X,Z)+lift,Z)}P.needsUpdate=true}
function cloth(n,rows,mat){const m=new T.Mesh(new T.RingGeometry(.5,1,n,rows),mat);m.userData.n=n;m.frustumCulled=false;return m}
function telegraph(x,z,r,d,done){
 const m=cloth(40,5,glowM(0xff3b4e,.28)),o=cloth(48,1,glowM(0xff6a70,.9));drape(o,x,z,r-.12,r,.12);scene.add(o)
 fade(m,d,(q,u)=>{drape(q,x,z,0,r*max(.02,u),.1);q.material.opacity=.4},done,o)}
function number(p,text,cls=''){const el=document.createElement('span');el.className='eaNum '+cls;el.textContent=text;$('.eaMarks').append(el);nums.push({el,p:p.clone().add(new V(rnd(-.4,.4),rnd(0,.5),0)),t:0})}
function place(el,p,edge){
 proj.copy(p).project(cam);const behind=proj.z>1,w=innerWidth,h=innerHeight;let x=(proj.x*.5+.5)*w,y=(.5-proj.y*.5)*h
 if(edge){if(behind){x=x<w/2?w:0;y=h*.6}x=clamp(x,60,w-60);y=clamp(y,90,h-170)}
 el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;el.style.visibility=behind&&!edge?'hidden':'visible'
}

/* ---------- combat ---------- */
function hurt(e,d,from,big){
 if(e.dead||clock-e.born<.35)return
 d*=me.boost>0?1.4:1;if(e.sealed)d*=.08
 d=max(1,Math.round(d*rnd(.92,1.1)));e.hp-=d;e.flash=1
 const c=center(e),cross=$('.eaCross');number(c,e.sealed?'Qalxan':d,e.sealed?'soft':big?'big':'');burst(c,e.k.color,big?14:5,big?8:5);sfx('hit')
 cross.classList.remove('hit');void cross.offsetWidth;cross.classList.add('hit')
 if(from&&e.type!=='boss')e.v.add(c.sub(from).setY(0).normalize().multiplyScalar((big?9:2.6)*(e.type==='brute'?.35:1)))
 if(big){stopT=.045;shake=max(shake,.22)}
 me.ult=min(100,me.ult+d*.11)
 if(e.seals.length&&due()&&e.hp/e.max<=e.seals[0]&&!e.sealed){
  e.hp=max(e.hp,e.max*e.seals[0]);e.seals.shift();e.sealed=true;toast('Boss möhürləndi! Kristaldakı suala düz cavab ver, qalxan sınsın.','warn');if(!crystal)crystalT=0}
 // Doom cannot fall while questions of the final round are still unanswered.
 if(e.hp<=0&&e.type==='boss'&&!e.sealed&&due()){e.hp=1;e.sealed=true;toast('Doom son qalxanını qaldırdı! Qalan suallara cavab ver.','warn');if(!crystal)crystalT=0}
 if(e.hp<=0){if(e.sealed)e.hp=1;else kill(e)}
}
function kill(e){
 e.dead=true;kills++;const c=center(e),b=e.type==='boss';burst(c,e.k.color,b?90:26,b?15:9,3);ring(c.x,e.p.y+.1,c.z,e.k.color,b?14:4,.6);shake=max(shake,b?1.2:.2);sfx(b?'boom':'kill')
 e.bar.remove();e.ray?.removeFromParent();e.g.removeFromParent();free(e.g);if(!me.dead)me.hp=min(me.max,me.hp+(e.type==='brute'?10:4))
 if(e===bossRef){bossRef=null;$('.eaBoss').hidden=true;slowT=1.4;queue=[];for(const o of foes)if(!o.dead)kill(o)}
}
function area(p,r,d,big=true){for(const e of [...foes])if(!e.dead&&hypot(e.p.x-p.x,e.p.z-p.z)<r+e.r&&abs(e.p.y+e.k.y-p.y)<5)hurt(e,d,p,big)}
function cone(range,angle,d,big){
 for(const e of [...foes]){if(e.dead)continue;const dx=e.p.x-me.p.x,dz=e.p.z-me.p.z,q=hypot(dx,dz),a=atan2(dx,dz)-me.face
  if(q<range+e.r&&abs(atan2(sin(a),cos(a)))<angle+(q<1.8+e.r?.5:0)&&abs(e.p.y+e.k.y-me.p.y-1)<3.6)hurt(e,d,me.p,big)}}
const low=h=>me.p.y-base(me.p.x,me.p.z)<h
function damage(d,from){
 if(mode!=='play'||me.inv>0||me.dead)return
 if(me.shield>0){const a=min(me.shield,d);me.shield-=a;d-=a;ring(me.p.x,me.p.y+1,me.p.z,kits[kit].color,2,.3)}
 if(d<=0)return
 me.hp-=d;me.inv=.3;shake=max(shake,.35);sfx('hurt');$('.eaHurt').animate([{opacity:.9},{opacity:0}],420)
 if(from){const a=atan2(from.x-me.p.x,from.z-me.p.z),el=$('.eaDir');el.style.transform=`rotate(${yaw+pi-a}rad)`;el.animate([{opacity:1},{opacity:0}],800)}
 if(me.hp<=0){
  me.hp=0;me.dead=true;hold.fire=false;burst(me.p.clone().setY(me.p.y+1),kits[kit].color,30,8)
  if(!me.saved&&state.run){me.saved=true;later(.7,()=>ask('revive'))}else later(1,()=>finish(false))}
}
let ballGeo
function shoot(o){
 const m=new T.Mesh(ballGeo??=new T.IcosahedronGeometry(1,1),glowM(o.color)),h=new T.Mesh(ballGeo,glowM(o.color,.28));m.scale.setScalar(o.r);m.position.copy(o.p);h.scale.setScalar(2);m.add(h)
 scene.add(m);shots.push({life:2.4,...o,m,p:o.p.clone(),v:o.v.clone()})}
function dropShot(s){s.m.removeFromParent();s.m.material.dispose();s.m.children[0].material.dispose()}
const aimP=new V(),camF=new V()
function aim(){
 cam.getWorldDirection(camF);const o=cam.position,skip=hypot(o.x-me.p.x,o.z-me.p.z)*.9;let best=62,hit=null
 for(let t=skip;t<62;t+=.35)if(blocked(proj.copy(o).addScaledVector(camF,t))){best=t;break}
 for(const e of foes){if(e.dead)continue;const c=center(e).sub(o),t=c.dot(camF);if(t<skip||t>best+e.r)continue;if(c.lengthSq()-t*t<(e.r+.35)**2){best=t;hit=e}}
 aimP.copy(o).addScaledVector(camF,best);if(hit)center(hit,aimP);$('.eaCross').classList.toggle('on',!!hit)}
const hand=()=>new V(me.p.x+sin(me.face)*.5-cos(me.face)*.35,me.p.y+1.45,me.p.z+cos(me.face)*.5+sin(me.face)*.35)
const faceAim=()=>{me.face=atan2(aimP.x-me.p.x,aimP.z-me.p.z);me.aimT=.45}
function primary(){
 if(me.cd0>0||me.dead||me.dashT>0||me.leap>0)return;const c=kits[kit].color;faceAim()
 if(kit==='nur'){me.cd0=.17;me.cast=.25;const a=hand(),v=aimP.clone().sub(a).normalize();shoot({p:a,v:v.multiplyScalar(52),r:.13,color:c,dmg:9,mine:1});sfx('shot');return}
 me.chain=(me.chain+1)%3;me.hand=me.chain%2;me.swing=1;const end=me.chain===2;sfx('swing')
 if(kit==='qaya'){
  me.cd0=end?.62:.42;me.v.x+=sin(me.face)*5;me.v.z+=cos(me.face)*5
  later(.13,()=>{cone(end?4.4:3.1,end?1.5:.9,end?40:26,true);if(end){ring(me.p.x+sin(me.face)*1.6,me.p.y,me.p.z+cos(me.face)*1.6,c,4,.35);shake=max(shake,.3);sfx('boom')}else slash(c,2.6,me.hand?1:-1)})
 }else{
  me.cd0=end?.36:.23;me.v.x+=sin(me.face)*6;me.v.z+=cos(me.face)*6;slash(c,end?3.6:2.8,me.hand?1:-1);later(.06,()=>cone(end?3.7:2.9,end?1.6:1.1,end?26:15,end))
  if(end){const a=hand();shoot({p:a,v:aimP.clone().sub(a).normalize().multiplyScalar(30),r:.35,color:c,dmg:18,mine:1,life:.8,pierce:1})}}
}
function skill(i){
 if(me.dead||mode!=='play')return;const k=kits[kit],c=k.color
 if(i===3){
  if(me.ult<100)return toast('Ultimativ hələ hazır deyil. Kristal suallarına düz cavab onu sürətlə doldurur.')
  me.ult=0;sfx('ult');ring(me.p.x,me.p.y+.1,me.p.z,c,9,.7);shake=.5;$('.eaFlash').animate([{opacity:.45},{opacity:0}],500);me.inv=1;me.cast=1
 }else{if(me.cds[i]>0)return;me.cds[i]=k.skills[i][2]}
 faceAim()
 if(kit==='nur'){
  if(i===1){
   const a=hand(),d=aimP.clone().sub(a).normalize(),b=a.clone().addScaledVector(d,45);beam(a,b,c,.28,.35);beam(a,b,0xffffff,.1,.4);me.cast=.5;shake=max(shake,.25);sfx('boom')
   for(const e of [...foes]){if(e.dead)continue;const q=center(e).sub(a),t=q.dot(d);if(t>0&&t<45&&q.lengthSq()-t*t<(e.r+.5)**2)hurt(e,58,a,true)}}
  if(i===2){
   const p=aimP.clone();if(p.distanceTo(me.p)>24)p.copy(me.p).addScaledVector(camF.clone().setY(0).normalize(),14);p.y=ground(p.x,p.z,9)
   const m=new T.Mesh(new T.CylinderGeometry(5,5,.6,40,1,true),glowM(c,.12));m.position.copy(p).setY(p.y+.3);let n=0;sfx('crystal')
   fade(m,5,(q,u)=>{q.material.opacity=.1*(1-u*.6);if(u*10>n){n++;ring(p.x,p.y,p.z,c,5,.5);for(const e of [...foes])if(!e.dead&&hypot(e.p.x-p.x,e.p.z-p.z)<5+e.r){hurt(e,11,null);e.slow=.7}}})}
  if(i===3)for(let n=0;n<16;n++)later(.12*n+.1,()=>{
   const l=foes.filter(e=>!e.dead),e=l[n%max(1,l.length)],p=e?e.p.clone():me.p.clone().add(new V(rnd(-9,9),0,rnd(-9,9)));p.y=ground(p.x,p.z,9)
   beam(p.clone().setY(26),p,c,.6,.4);ring(p.x,p.y,p.z,c,4,.4);area(p,3,e?.type==='boss'?26:44);sfx('boom')})
 }else if(kit==='qaya'){
  if(i===1){const d=aimP.clone().sub(me.p).setY(0),l=clamp(d.length(),3,14);d.normalize().multiplyScalar(l/.74);me.v.set(d.x,9.3,d.z);me.leap=.74;me.air=true;me.slam=true;me.inv=.5;sfx('jump')}
  if(i===2){me.shield=90;me.shieldT=6;ring(me.p.x,me.p.y+.1,me.p.z,c,3,.5);sfx('crystal')}
  if(i===3)for(let n=0;n<3;n++)later(.3+n*.38,()=>{
   shake=.8;sfx('boom');ring(me.p.x,me.p.y,me.p.z,c,7+n*4,.6);area(me.p,7+n*3.5,62)
   for(let j=0;j<10;j++){const a=j*tau/10+n,r=3+n*3.4;burst(new V(me.p.x+cos(a)*r,.4,me.p.z+sin(a)*r),c,4,6,6)}})
 }else{
  if(i===1){const d=aimP.clone().sub(me.p).setY(0).normalize();me.dashT=.22;me.inv=.4;me.v.set(d.x*44,2,d.z*44);me.cut=new Set();me.face=atan2(d.x,d.z);me.swing=1;sfx('dash')}
  if(i===2){me.whirl=2.6;me.whirlN=0;sfx('swing')}
  if(i===3){me.inv=2;for(let n=0;n<9;n++)later(.1+n*.14,()=>{
   const l=foes.filter(q=>!q.dead),e=l[n%max(1,l.length)];if(!e)return
   const a=me.p.clone().setY(me.p.y+1.2),g=random()*tau;me.p.set(e.p.x+cos(g)*(e.r+1.3),e.p.y,e.p.z+sin(g)*(e.r+1.3));collide(me.p,.45);me.face=atan2(e.p.x-me.p.x,e.p.z-me.p.z);me.aimT=.4;me.swing=1;me.hand^=1
   beam(a,me.p.clone().setY(me.p.y+1.2),c,.14,.3);slash(0xffffff,3.4,1);hurt(e,54,me.p,true);sfx('swing')})}
 }
}
function wish(){
 const a=(x,y)=>keys.has(x)||keys.has(y),f=a('KeyW','ArrowUp')-a('KeyS','ArrowDown'),s=a('KeyD','ArrowRight')-a('KeyA','ArrowLeft')
 return new V(-sin(yaw)*f+cos(yaw)*s,0,-cos(yaw)*f-sin(yaw)*s)}
function dash(){
 if(me.dead||me.dashes<1||me.dashT>0||mode!=='play')return;me.dashes--;me.dashT=.19;me.inv=max(me.inv,.28)
 const d=wish();if(!d.lengthSq())d.set(-sin(yaw),0,-cos(yaw));d.normalize();me.v.set(d.x*27,max(me.v.y,.5),d.z*27);burst(me.p.clone().setY(me.p.y+1),kits[kit].color,10,4);sfx('dash')}
function jump(){if(me.dead||mode!=='play'||me.jumps<1)return;me.jumps--;me.v.y=me.jumps?9.8:9;me.air=true;if(!me.jumps)ring(me.p.x,me.p.y,me.p.z,kits[kit].color,1.6,.3);sfx('jump')}

/* ---------- simulation ---------- */
function stepPlayer(dt){
 const k=kits[kit],p=me.p,w=wish();for(const n of ['cd0','inv','cast','aimT','boost','shieldT','dashT','leap','whirl'])me[n]=max(0,me[n]-dt)
 me.cds=me.cds.map(c=>max(0,c-dt));me.dashes=min(2,me.dashes+dt/2.2);me.swing=max(0,me.swing-dt*4.2);if(!me.shieldT)me.shield=0
 if(me.dead)w.set(0,0,0);me.body.root.rotation.z=me.dead?lerp(me.body.root.rotation.z,1.4,dt*6):0
 const move=w.lengthSq()>0;if(move)w.normalize()
 if(!me.dashT&&!me.leap){const a=1-Math.exp(-dt*(me.air?4.5:13)),s=k.speed*(me.whirl?1.15:1)*(me.boost?1.12:1);me.v.x=lerp(me.v.x,w.x*s,a);me.v.z=lerp(me.v.z,w.z*s,a)}
 me.v.y-=25*dt;const was=me.v.y,steps=me.dashT?3:1
 for(let i=0;i<steps;i++){p.addScaledVector(me.v,dt/steps);collide(p,.42)
  if(me.cut&&me.dashT)for(const e of [...foes])if(!e.dead&&!me.cut.has(e)&&hypot(e.p.x-p.x,e.p.z-p.z)<e.r+1.7){me.cut.add(e);hurt(e,46,p,true);slash(k.color,3,1)}}
 if(!me.dashT)me.cut=null
 const g=ground(p.x,p.z,p.y)
 if(p.y<=g+.02&&me.v.y<=0){
  if(me.air&&was<-9)burst(new V(p.x,g+.1,p.z),0xb8a9d8,6,3,1)
  p.y=g;me.v.y=0;me.air=false;me.jumps=2
  if(me.slam){me.slam=false;me.leap=0;area(p,5.2,54);ring(p.x,g,p.z,k.color,6,.5);burst(new V(p.x,g+.2,p.z),k.color,26,8,5);shake=.6;sfx('boom')}
  for(const [x,z] of pads)if(hypot(p.x-x,p.z-z)<1.1){me.v.y=14.5;me.air=true;me.jumps=1;ring(x,base(x,z)+.1,z,0x6ff0dc,2.6,.4);sfx('jump')}
 }else if(!me.air){if(p.y-g<.55&&me.v.y<=0)p.y=g;else{me.air=true;me.jumps=min(me.jumps,1)}}
 if(me.whirl&&(me.whirlN-=dt)<0){
  me.whirlN=.22;slash(k.color,3.6,1);sfx('swing');area(p,3.6,13,false)
  for(const e of foes)if(!e.dead&&e.type!=='boss'&&hypot(e.p.x-p.x,e.p.z-p.z)<7)e.v.add(p.clone().sub(e.p).setY(0).normalize().multiplyScalar(4.5))}
 if(hold.fire)primary()
 const sp=hypot(me.v.x,me.v.z),run=clamp(sp/k.speed);me.phase+=min(sp,12)*dt*1.55
 if(!me.aimT&&move)me.face=turnTo(me.face,atan2(me.v.x,me.v.z),1-Math.exp(-dt*14))
 const root=me.body.root;root.position.copy(p);root.rotation.y=me.whirl?clock*17:me.face
 animate(me.body,dt,{run,phase:me.phase,air:me.air,vy:me.v.y,swing:me.swing,hand:me.hand,cast:me.cast,dash:me.dashT,whirl:me.whirl>0,block:me.shield>0&&!me.swing})
 me.bubble.visible=me.shield>0;me.bubble.position.set(p.x,p.y+1.05,p.z);me.bubble.rotation.y=clock;me.halo.visible=me.boost>0;me.halo.position.set(p.x,p.y+.08,p.z);me.halo.rotation.z=clock*2
}
function stepFoe(e,dt){
 const p=e.p,dx=me.p.x-p.x,dz=me.p.z-p.z,d=hypot(dx,dz)||.1,ux=dx/d,uz=dz/d,age=clock-e.born,alive=!me.dead
 e.t-=dt;e.flash=max(0,e.flash-dt*7);e.slow=max(0,e.slow-dt);e.rage=max(0,e.rage-dt)
 const fast=(e.slow?.45:1)*(e.rage?1.35:1);let mx=0,mz=0,sp=age<.6?0:e.k.speed*fast
 if(e.type==='shard'){
  if(e.state==='move'){mx=ux;mz=uz;if(d<2.6&&e.t<0&&alive){e.state='wind';e.t=.42}}
  else if(e.state==='wind'){if(e.t<0){e.state='lunge';e.t=.3;e.v.set(ux*13,0,uz*13);e.hit=false;sfx('swing')}}
  else{if(!e.hit&&d<1.35&&abs(me.p.y-p.y)<1.5){e.hit=true;damage(e.k.dmg,p)}if(e.t<0){e.state='move';e.t=rnd(.7,1.4)}}
  e.parts.core.position.y=e.state==='wind'?.3:0;e.parts.limbs.forEach((l,i)=>l.rotation.x=.2*sin(clock*14+i*2)+(e.state==='wind'?-.6:0))
 }else if(e.type==='eye'){
  const want=d>13?1:d<8?-1:0;mx=ux*want-uz*e.side*.8;mz=uz*want+ux*e.side*.8
  if(e.t<0&&alive){
   if(e.state==='move'){e.state='wind';e.t=.6}
   else{
    e.state='move';e.t=rnd(1.8,3);const a=center(e),q=new V(me.p.x+me.v.x*.25,me.p.y+1.05,me.p.z+me.v.z*.25).sub(a).normalize()
    for(const s of e.rage?[-.14,0,.14]:[0]){const v=q.clone().applyAxisAngle(new V(0,1,0),s);shoot({p:a.clone().addScaledVector(v,e.r),v:v.multiplyScalar(17),r:.22,color:0xff6a5c,dmg:e.k.dmg,life:4.5})}
    if(random()<.4)e.side*=-1;sfx('shot')}}
  e.parts.limbs.forEach((l,i)=>{l.rotation.set(clock*(i?1.2:-.9),clock*.7,0);l.scale.setScalar(e.state==='wind'?.75+.1*sin(clock*40):1)})
 }else if(e.type==='brute'){
  if(e.state==='move'){
   mx=ux;mz=uz
   if(e.t<0&&alive&&d<13){
    if(d<4.6){const x=p.x+ux*1.6,z=p.z+uz*1.6;e.state='slam';e.t=.95;telegraph(x,z,3.6,.9,()=>{if(e.dead)return;ring(x,base(x,z)+.1,z,0xff5570,4,.4);shake=max(shake,.35);sfx('boom');if(hypot(me.p.x-x,me.p.z-z)<3.7&&low(1.6))damage(e.k.dmg,p)})}
    else{e.state='aim';e.t=.75;e.dx=ux;e.dz=uz;for(let i=1;i<7;i++)telegraph(p.x+ux*i*2,p.z+uz*i*2,.9,.7)}}}
  else if(e.state==='aim'){if(e.t<0){e.state='rush';e.t=.75;e.hit=false;sfx('dash')}}
  else if(e.state==='rush'){
   e.v.set(e.dx*19,0,e.dz*19);if(!e.hit&&d<2.1&&me.p.y<p.y+2){e.hit=true;damage(e.k.dmg,p);me.v.set(e.dx*14,7,e.dz*14);me.air=true}
   if(e.t<0){e.state='rest';e.t=1.1}}
  else if(e.t<0){e.state='move';e.t=rnd(.6,1.5)}
  e.parts.limbs.forEach((l,i)=>l.rotation.x=e.state==='slam'?(e.t<.15?0:-2.4):sin(clock*5+i*pi)*.45)
 }else{bossStep(e,dt,d,ux,uz,fast,alive);if(e.state==='move'&&d>6){mx=ux;mz=uz}}
 if(e.type!=='boss')for(const o of foes)if(o!==e&&!o.dead){const ox=p.x-o.p.x,oz=p.z-o.p.z,q=hypot(ox,oz)||.1;if(q<e.r+o.r+.3){mx+=ox/q*1.2;mz+=oz/q*1.2}}
 // Walk around tall obstacles instead of pushing into them.
 for(const s of solids){if(s.h<=p.y+.5)continue;const sx=p.x-s.x,sz=p.z-s.z,q=hypot(sx,sz);if(q<s.r+e.r+.9&&sx*mx+sz*mz<0){mx+=-sz/q*e.side*1.3;mz+=sx/q*e.side*1.3}}
 if(e.state==='move'||e.type==='eye'){const a=1-Math.exp(-dt*5),m=max(1,hypot(mx,mz));e.v.x=lerp(e.v.x,mx/m*sp,a);e.v.z=lerp(e.v.z,mz/m*sp,a)}
 else if(!['lunge','rush'].includes(e.state)){const a=Math.exp(-dt*6);e.v.x*=a;e.v.z*=a}
 p.x+=e.v.x*dt;p.z+=e.v.z*dt;collide(p,e.r*.8);p.y=e.type==='boss'?lerp(p.y,base(p.x,p.z),1-Math.exp(-dt*4)):lerp(p.y,ground(p.x,p.z,p.y+.6),1-Math.exp(-dt*9))
 if(e.state!=='rush')e.face=turnTo(e.face,atan2(ux,uz),1-Math.exp(-dt*7))
 e.g.position.set(p.x,p.y+e.k.y+(e.type==='brute'?0:.12*sin(clock*2.6+e.born)),p.z);e.g.rotation.y=e.face;e.g.scale.setScalar(clamp(age*2.2,.01)*(1+e.flash*.07))
 e.g.userData.poseModel?.(dt,clock+e.born,clamp(hypot(e.v.x,e.v.z)/6),e.state==='move'?0:.9)
 for(const m of e.parts.mats){m.emissive.set(e.flash>0?0xffffff:0xff2b3c);m.emissiveIntensity=e.flash>0?e.flash*(e.type==='boss'?.22:.7):e.rage?.25:0}
}
function bossStep(e,dt,d,ux,uz,fast,alive){
 const p=e.p,s=e.parts.seal,weak=e.hp/e.max<.5;e.parts.crown.rotation.z=clock*.8;s.visible=e.sealed;s.rotation.y=clock*.5;s.material.opacity=.3+.15*sin(clock*4)
 e.parts.limbs.forEach((l,i)=>l.rotation.x=lerp(l.rotation.x,e.state==='slam'?-2.5:e.state==='volley'?-1.2:.16*sin(clock*1.7+i*pi),min(1,dt*6)))
 if(e.state==='move'){
  if(e.t>=0||!alive)return
  const o=['slam','volley','sweep'].concat(foes.filter(f=>!f.dead).length<4?['call']:[]).filter(x=>x!==e.prev);e.state=e.prev=o[Math.floor(random()*o.length)];e.n=0
  if(e.state==='slam'){
   e.t=1.05;const x=me.p.x+me.v.x*.35,z=me.p.z+me.v.z*.35
   telegraph(x,z,4.2,1,()=>{if(e.dead)return;shake=.7;sfx('boom');burst(new V(x,base(x,z)+.3,z),0xffc35c,26,9,6);if(hypot(me.p.x-x,me.p.z-z)<4.3&&low(2))damage(e.k.dmg,new V(x,0,z));wave(x,z)})
   if(weak)telegraph(p.x,p.z,5,1.3,()=>{if(e.dead)return;ring(p.x,p.y+.1,p.z,0xffc35c,5.5,.4);if(hypot(me.p.x-p.x,me.p.z-p.z)<5.2&&low(2))damage(18,p)})}
  if(e.state==='volley')e.t=.55
  if(e.state==='sweep'){e.t=1;e.a=atan2(ux,uz)-1.2*e.side;toast('Şüanın üstündən tullan!','warn')}
  if(e.state==='call'){e.t=1;for(let i=0;i<(weak?3:2);i++){const a=random()*tau;spawn(i===2?'eye':'shard',p.x+cos(a)*5,p.z+sin(a)*5)}}
 }else if(e.state==='volley'){
  if(e.t>=0)return;const n=weak?20:15;for(let i=0;i<n;i++){const a=i*tau/n+e.n*.2;shoot({hug:1.15,p:new V(p.x+sin(a)*2,p.y+1.15,p.z+cos(a)*2),v:new V(sin(a)*10.5,0,cos(a)*10.5),r:.27,color:0xffa24a,dmg:12,life:4})}
  sfx('shot');if(++e.n<3)e.t=.55;else{e.state='move';e.t=1.6/fast}
 }else if(e.state==='sweep'){
  if(!e.ray){e.ray=new T.Mesh(new T.BoxGeometry(.3,.3,30,1,1,40),glowM(0xff6a3c,.85));e.ray.geometry.translate(0,0,15);scene.add(e.ray)}
  const live=e.t<0;e.ray.scale.set(live?1:.2,live?1:.2,1);e.ray.position.set(p.x,0,p.z);if(live)e.a+=e.side*dt*(weak?1.5:1.15);e.ray.rotation.y=e.a
  {const P=e.ray.geometry.attributes.position,half=P.count;for(let i=0;i<half;i++){const z=P.getZ(i);e.flat??=Float32Array.from({length:half},(_,k)=>P.getY(k));P.setY(i,base(p.x+sin(e.a)*z,p.z+cos(e.a)*z)/(live?1:.2)+.75/(live?1:.2)+e.flat[i])}P.needsUpdate=true}
  if(live){const rx=sin(e.a),rz=cos(e.a),lx=me.p.x-p.x,lz=me.p.z-p.z;if(lx*rx+lz*rz>0&&abs(lx*rz-lz*rx)<.5&&low(.75))damage(16,p)}
  if(e.t<-3){e.ray.removeFromParent();e.ray=null;e.state='move';e.t=1.5;e.side*=-1}
 }else if(e.t<0){e.state='move';e.t=(weak?1:1.6)/fast}
}
function wave(x,z){
 const m=cloth(72,1,glowM(0xffb04d,.95));let hit=false
 fade(m,1.7,(q,u)=>{const r=3+u*20,d=hypot(me.p.x-x,me.p.z-z);drape(q,x,z,r-.5,r+.1,.4);if(!hit&&abs(d-r)<.6&&low(.7)){hit=true;damage(15,new V(x,0,z))}})}
function stepShots(dt){
 for(const s of shots){
  s.life-=dt;const n=Math.ceil(s.v.length()*dt/.5)
  for(let i=0;i<n&&s.life>0;i++){
   s.p.addScaledVector(s.v,dt/n);if(s.hug)s.p.y=base(s.p.x,s.p.z)+s.hug;if(blocked(s.p)){burst(s.p,s.color,4,3);s.life=0;break}
   if(s.mine){for(const e of [...foes]){if(e.dead||s.done?.has(e)||center(e,proj).distanceTo(s.p)>e.r+s.r+.12)continue;hurt(e,s.dmg,me.p);if(s.pierce)(s.done??=new Set()).add(e);else{s.life=0;break}}}
   else if(!me.dead&&!me.dashT&&hypot(s.p.x-me.p.x,s.p.z-me.p.z)<.42+s.r&&s.p.y>me.p.y&&s.p.y<me.p.y+2){damage(s.dmg,s.p);s.life=0}}
  s.m.position.copy(s.p);if(s.life<=0)dropShot(s)}
 shots=shots.filter(s=>s.life>0)
}
function dropCrystal(near){
 let best=spots[0],far=-1;for(const s of shuffle([...spots])){const d=hypot(s[0]-me.p.x,s[1]-me.p.z);if(d>6.5&&d<18&&(far<0||near&&d<far)){best=s;far=d;if(!near)break}}
 const [x,z]=best,y=ground(x,z,9),g=new T.Group();g.position.set(x,y,z);scene.add(g)
 const c=put(g,new T.OctahedronGeometry(.55),Cinema.gem(0x4dffd0,1.35),0,1.3,0,false);c.scale.y=1.5;put(g,new T.CylinderGeometry(.75,.7,20,32,1,true),Cinema.shaft(0x4dffd8,.62),0,10,0,false);put(g,new T.TorusGeometry(1.3,.05,6,40),glowM(0xffe2a0),0,.1,0,false).rotation.x=pi/2
 crystal={g,c,p:new V(x,y,z)};sfx('crystal')}
function removeCrystal(){if(crystal){crystal.g.removeFromParent();free(crystal.g)}crystal=null;$('.eaCrystal').hidden=$('.eaUse').hidden=true}
function stepMatch(dt){
 if(!me.dead){
  const alive=foes.filter(e=>!e.dead).length
  if(queue.length){if((spawnT-=dt)<0&&alive<5+round){spawn(queue.shift());spawnT=rnd(.8,1.8)}}
  else if(!alive){
   // A round only ends once its questions are answered: until then a few more of its heroes keep coming.
   if(due()&&round<lastRound){queue=shuffle([...rounds[round]]).slice(0,3);spawnT=2.5;crystalT=min(crystalT,1);toast('Raundu bitirmək üçün kristallardakı suallara cavab ver · qalan '+due(),'warn')}
   else if(round<lastRound){round++;queue=[...rounds[round]];spawnT=3.5;me.hp=min(me.max,me.hp+me.max*.35);announce()}
   else{mode='won';setTimeout(()=>on&&mode==='won'&&finish(true),1700)}}}
 if(!crystal&&due()&&(crystalT-=dt)<0)dropCrystal(!!bossRef?.sealed)
 if(crystal){
  const el=$('.eaCrystal'),d=crystal.p.distanceTo(me.p);crystal.c.rotation.y=clock*1.6;crystal.c.position.y=1.3+.14*sin(clock*2.4);$('.eaUse').hidden=d>2.8||me.dead
  el.hidden=false;el.lastElementChild.textContent=Math.round(d)+' m';place(el,crystal.p.clone().setY(crystal.p.y+3),true)}
}
function stepFx(dt){
 for(let i=0;i<N;i++){const b=bits[i];if(b.life<=0)continue;b.life-=dt;b.v.y-=13*dt;b.p.addScaledVector(b.v,dt);dummy.position.copy(b.p);dummy.rotation.set(b.life*9,b.life*7,0);dummy.scale.setScalar(max(0,b.life/b.max)*b.s);dummy.updateMatrix();bitMesh.setMatrixAt(i,dummy.matrix)}
 bitMesh.instanceMatrix.needsUpdate=true
 for(const q of ringPool){if(!q.m.visible)continue;q.t+=dt/q.d;if(q.t>=1){q.m.visible=false;continue}q.m.scale.setScalar(q.r*(1-(1-q.t)**3));q.m.material.opacity=.9*(1-q.t)}
 for(const f of [...fades]){f.t+=dt;const u=min(1,f.t/f.d);f.mesh.material.opacity=f.o*(1-u*u);f.tick?.(f.mesh,u);if(u>=1){endFade(f);fades.splice(fades.indexOf(f),1);f.done?.()}}
 for(const q of [...timers])if((q.t-=dt)<=0&&timers.includes(q)){timers.splice(timers.indexOf(q),1);q.f()}
 for(const r of floaters){if(r.userData.pad)r.position.y=.14+.5*((clock*.8)%1);else{r.rotation.y=clock;r.position.y=r.userData.y+.15*sin(clock*1.5+r.position.x)}}
 debris.rotation.y=clock*.006
 for(const n of [...nums]){n.t+=dt;n.p.y+=dt*1.6;if(n.t>.7){n.el.remove();nums.splice(nums.indexOf(n),1)}else{place(n.el,n.p);n.el.style.opacity=1-max(0,n.t-.35)/.35}}
}
function stepCamera(dt){
 const b=new V(me.p.x,me.p.y+EYE,me.p.z),d=new V(sin(yaw)*cos(pitch),-sin(pitch),cos(yaw)*cos(pitch));b.addScaledVector(new V(cos(yaw),0,-sin(yaw)),.8);me.camY=lerp(me.camY??b.y,b.y,1-Math.exp(-dt*18));b.y=me.camY
 let far=4.9;for(let t=.4;t<4.9;t+=.2)if(blocked(proj.copy(b).addScaledVector(d,t+.25))){far=max(.6,t-.2);break}
 me.dist=far<(me.dist??9)?far:lerp(me.dist,far,1-Math.exp(-dt*6));cam.position.copy(b).addScaledVector(d,me.dist);cam.position.y=max(base(cam.position.x,cam.position.z)+.25,cam.position.y)
 shake=max(0,shake-dt*1.9);const s=state.quiet?0:shake*shake*.35;cam.rotation.set(pitch+rnd(-s,s)*.12,yaw+rnd(-s,s)*.12,rnd(-s,s)*.1,'YXZ');cam.position.x+=rnd(-s,s)*.5;cam.position.y+=rnd(-s,s)*.5
 const fov=me.dashT?76:68;if(abs(cam.fov-fov)>.1){cam.fov=lerp(cam.fov,fov,1-Math.exp(-dt*10));cam.updateProjectionMatrix()}
 me.body.root.visible=me.dist>1.1
}
function hudTick(){
 const k=kits[kit],h=$('.eaHp');h.querySelector('i').style.width=100*me.hp/me.max+'%';h.querySelector('b').textContent=Math.ceil(me.hp)+(me.shield>0?' + '+Math.ceil(me.shield):'')+' / '+me.max;h.classList.toggle('low',me.hp<me.max*.3)
 ui.querySelectorAll('.eaSkill').forEach((el,i)=>{const em=el.querySelector('em')
  if(i===3){el.style.setProperty('--cd',1-me.ult/100);el.classList.toggle('ready',me.ult>=100);em.textContent=me.ult>=100?'':Math.floor(me.ult)+'%'}
  else{const c=me.cds[i];el.style.setProperty('--cd',i?c/k.skills[i][2]:0);em.textContent=c>0?Math.ceil(c):'';el.classList.toggle('wait',c>0)}})
 ui.querySelectorAll('.eaDash i').forEach((el,i)=>el.style.setProperty('--f',clamp(me.dashes-i)))
 $('.eaGoal b').textContent=round>=lastRound?'Final · Doom':'Raund '+(round+1)+' / '+rounds.length;$('.eaGoal span').textContent=(bossRef?(bossRef.sealed?'Qalxanı sındır: kristala düz cavab ver':'Doctor Doomu məğlub et'):'Qalan düşmən · '+(foes.filter(e=>!e.dead).length+queue.length))+(due()?' · Sual · '+due():'')
 $('.eaBoost').hidden=!me.boost;if(me.boost)$('.eaBoost').textContent='Güc +40% · '+Math.ceil(me.boost)
 if(bossRef){$('.eaBoss i').style.width=100*bossRef.hp/bossRef.max+'%';$('.eaBoss').classList.toggle('sealed',bossRef.sealed)}
 for(const e of foes)if(e.type!=='boss'&&!e.dead){const c=center(e);c.y+=e.r+.55;place(e.bar,c);if(e.hp===e.max)e.bar.style.visibility='hidden';e.bar.firstChild.style.width=64*max(0,e.hp)/e.max+'px'}
}
function free(g){g.userData.releaseModel?.();g.traverse(o=>{if(o.isMesh){o.geometry.dispose();for(const m of [].concat(o.material))m.dispose()}})}
function tick(now){
 if(!on)return;raf=requestAnimationFrame(tick);const real=clamp((now-last)/1000,.001,.05);last=now;let dt=real
 if(mode==='select'){
  clock+=dt;animate(me.body,dt,{});me.body.root.rotation.y+=dt*.55;stepFx(dt);const wide=innerWidth>900
  cam.fov=40;cam.position.set(wide?-1.45:0,me.p.y+1.5,5.6);cam.rotation.set(-.09,0,0);cam.updateProjectionMatrix()
 }else if(mode==='play'||mode==='won'){
  if(stopT>0){stopT-=real;dt*=.08}else if(slowT>0){slowT-=real;dt*=.35}
  clock+=dt;stepCamera(dt);cam.updateMatrixWorld();aim();stepPlayer(dt);for(const e of [...foes])if(!e.dead)stepFoe(e,dt)
  stepShots(dt);foes=foes.filter(e=>!e.dead);if(mode==='play')stepMatch(dt);stepFx(dt);if(mode==='play'||mode==='won')hudTick()}
 present(real)
}

/* ---------- screens ---------- */
function screen(html,cls=''){const el=$('.eaScreen');el.className='eaScreen '+cls;el.innerHTML=html;el.hidden=!html;el.scrollTop=0;ui.classList.toggle('playing',!html)}
let toastT;function toast(text,cls=''){const el=$('.eaToast');el.textContent=text;el.className='eaToast show '+cls;clearTimeout(toastT);toastT=setTimeout(()=>el.className='eaToast',3600)}
function banner(a,b){const el=$('.eaBanner');el.innerHTML='<b>'+a+'</b><span>'+b+'</span>';el.classList.remove('go');void el.offsetWidth;el.classList.add('go')}
function lock(){try{ui.querySelector('canvas').requestPointerLock()?.catch?.(()=>{})}catch{}}
function reset(){
 for(const e of foes){e.bar.remove();e.ray?.removeFromParent();e.g.removeFromParent();free(e.g)}for(const s of shots)dropShot(s);for(const f of fades)endFade(f);for(const n of nums)n.el.remove()
 foes=[];shots=[];fades=[];timers=[];nums=[];queue=[];bossRef=null;quiz=null;removeCrystal();$('.eaBoss').hidden=true;$('.eaToast').className='eaToast';shake=stopT=slowT=0;hold={};keys.clear()}
function makeMe(){
 if(me){me.body.root.removeFromParent();free(me.body.root);me.bubble.removeFromParent();me.halo.removeFromParent()}
 const k=kits[kit],body=buildFighter(kit)
 me={p:new V(0,ground(0,0,9),0),v:new V(),body,face:0,hp:k.hp,max:k.hp,ult:0,cds:[0,0,0],cd0:0,dashes:2,jumps:2,inv:0,cast:0,aimT:0,boost:0,shield:0,shieldT:0,dashT:0,leap:0,swing:0,hand:0,chain:-1,phase:0,whirl:0,air:false}
 me.bubble=new T.Mesh(new T.IcosahedronGeometry(1.45,1),new T.MeshBasicMaterial({color:k.color,wireframe:true,transparent:true,opacity:.5}))
 me.halo=new T.Mesh(new T.RingGeometry(.8,.95,6),glowM(0x8dffd9,.8));me.halo.rotation.x=-pi/2;me.bubble.visible=me.halo.visible=false
 body.root.position.copy(me.p);scene.add(body.root,me.bubble,me.halo);ui.style.setProperty('--c',hex(k.color))}
const bind=o=>{for(const [k,f] of Object.entries(o))$('[data-'+k+']').onclick=()=>f()}
const controls='<p class="eaKeys"><kbd>W A S D</kbd> qaç <kbd>Space</kbd> tullan (×2) <kbd>Shift</kbd> sıçrayış <kbd>F</kbd> kristal <kbd>Esc</kbd> fasilə</p>'
function select(){
 document.exitPointerLock?.();reset();mode='select';clock=0;makeMe()
 screen(`<div class="eaPick"><div class="label">${subjectName} · sınaq</div><h2>Tutulma Arenası</h2><p>Altı raund sağ qal, bütün suallar bitəndən sonra Doctor Doomu məğlub et. Kristallardakı suallar sınağının suallarıdır: düz cavab güc verir.</p>
 <div class="eaCards" role="group" aria-label="Döyüşçünü seç">${Object.entries(kits).map(([id,q])=>`<button data-id="${id}" aria-pressed="${id===kit}" style="--c:${hex(q.color)}"><b>${q.name}</b><small>${q.role}</small><small>HP ${q.hp}</small></button>`).join('')}</div>
 <div class="eaMaps" role="group" aria-label="Ərazini seç">${Object.entries(maps).map(([id,q])=>`<button data-map="${id}" aria-pressed="${id===mapId}"${closed(id)?' disabled style="opacity:.45"':''}><b>${q.name}</b><small>${closed(id)?'3D modeli lazımdır':q.note}</small></button>`).join('')}</div>
 <ul class="eaMoves">${kits[kit].skills.map(([a,b])=>`<li><kbd>${a}</kbd>${b}</li>`).join('')}</ul>${controls}${Cinema.picker()}
 <div class="row wrap"><button class="primary" data-go>Döyüşə başla</button><button class="line" data-exit>Çıx</button></div>${maps[mapId].credit?'<p class="eaCredit">3D model: '+maps[mapId].credit+'</p>':''}</div>`,'pick')
 ui.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{kit=b.dataset.id;tone(440);select();$('[data-id="'+kit+'"]').focus()});bind({go:begin,exit:close})
 ui.querySelectorAll('[data-map]').forEach(b=>b.onclick=()=>{if(b.dataset.map===mapId&&loaded===mapId)return;mapId=b.dataset.map;tone(440);select();$('[data-map="'+mapId+'"]').focus()})
 if(loaded!==mapId){const go=$('[data-go]');go.disabled=true;go.textContent='Ərazi yüklənir…';setMap(mapId).then(ok=>{if(on&&mode==='select'&&ok)select();else if(!ok&&on&&mode==='select'&&!loaded&&$('[data-go]'))$('[data-go]').textContent='Ərazi açılmadı'})}}
function begin(){
 if(loaded!==mapId)return
 reset();makeMe();mode='play';clock=0;round=(k=>k<0?lastRound:k)(ends().findIndex(e=>e>done()));kills=right=asked=0;queue=[...rounds[round]];spawnT=2.2;crystalT=3;yaw=0;pitch=-.1;me.p.set(0,ground(0,0,9),0);me.face=pi
 $('.eaSkills').innerHTML=kits[kit].skills.map(([,b],i)=>`<div class="eaSkill${i===3?' ult':''}"><em></em><kbd>${['LMB','RMB','E','Q'][i]}</kbd><span>${b}</span></div>`).join('');$('.eaHp span').textContent=kits[kit].name
 screen('');last=performance.now();lock();announce();sfx('ult')}
// Fetch this round's and the next round's heroes ahead of time, so a spawn never waits for a download.
function warm(){for(const n of [round,round+1])for(const id of Object.values(cast[n]||{}))duel.preload?.(id)}
function announce(){warm();banner(round===lastRound?'Final':'Raund '+(round+1)+' / '+rounds.length,round===lastRound?'Doctor Doom oyanır':heroes(round))}
function shuffleClip(){const v=$('video.eaClip');if(v)v.onloadedmetadata=()=>{v.currentTime=random()*v.duration*.8;v.playbackRate=rnd(.7,1)}}
function pause(){
 if(mode!=='play')return;mode='pause';hold={};keys.clear();document.exitPointerLock?.()
 const tune=()=>'Fon musiqisi · '+(musicOn()?'Açıq':'Bağlı')
 screen(`<div class="eaBox eaAsk eaPause" translate="no">${clip()}<div class="row spread"><span class="label">Fasilə</span><b>${round>=lastRound?'Final · Doom':'Raund '+(round+1)+' / '+rounds.length}</b></div><h2>Döyüş dayandırıldı</h2>${controls}
 <div class="eaOpts">${[['a','Davam et'],['b','Döyüşçünü dəyiş'],['m',tune()],['c','Arenadan çıx']].map(([k,t],i)=>`<button data-${k}><kbd>${i+1}</kbd><span>${t}</span></button>`).join('')}</div>${Cinema.picker()}<small>Esc · döyüşə qayıt</small></div>`)
 bind({a:resume,b:select,c:close,m:()=>{setMusic(!musicOn());$('[data-m] span').textContent=tune()}});shuffleClip();$('[data-a]').focus()}
function resume(){mode='play';screen('');last=performance.now();hold={};keys.clear();lock()}
function finish(win){
 if(win&&state.run&&done()>=state.run.ids.length){mode='end';document.exitPointerLock?.();state.run.victories=(state.run.victories||0)+1;save();sfx('good')
  screen(`<div class="eaBox"><h2>Doctor Doom məğlub oldu</h2><p>Bütün suallar cavablandı və Doom yıxıldı. İşıq qayıtdı.</p><dl><div><dt>Məğlub edilən</dt><dd>${kills}</dd></div><div><dt>Düzgün cavab</dt><dd>${state.run.answers.filter(v=>v===0).length} / ${state.run.ids.length}</dd></div></dl><div class="row wrap"><button class="primary" data-a>Finalı aç</button></div></div>`);bind({a:()=>close(true)});$('[data-a]').focus();return}
 mode='end';document.exitPointerLock?.();if(win&&state.run){state.run.victories=(state.run.victories||0)+1;save()}sfx(win?'good':'bad')
 screen(`<div class="eaBox"><h2>${win?'Tutulma bitdi':'Arena səni yıxdı'}</h2><p>${win?'Gözətçi məğlub oldu. İşıq qayıtdı.':'Kristallar güc verir: daha çox suala cavab ver və yenidən cəhd et.'}</p><dl><div><dt>Məğlub edilən</dt><dd>${kills}</dd></div><div><dt>Düzgün cavab</dt><dd>${right} / ${asked}</dd></div><div><dt>Sınaq</dt><dd>${state.run?state.run.answers.length+' / '+state.run.ids.length:'bitdi'}</dd></div></dl>
 <div class="row wrap"><button class="primary" data-a>Yenidən döyüş</button><button class="line" data-b>Döyüşçünü dəyiş</button><button class="line" data-c>Arenadan çıx</button></div></div>`);bind({a:begin,b:select,c:close});$('[data-a]').focus()}

/* ---------- questions ---------- */
// Arena options are distinct full answers: index 0 is the PDF answer, 1–3 are wrong ones (same order as optionsPDF).
const full=[null,
 ['Dərin öyrənmə ⊂ Maşın öyrənməsi ⊂ Süni intellekt','Maşın öyrənməsi ⊂ Dərin öyrənmə ⊂ Süni intellekt','Süni intellekt ⊂ Maşın öyrənməsi ⊂ Dərin öyrənmə','Dərin öyrənmə ⊂ Süni intellekt ⊂ Maşın öyrənməsi'],
 ['1955 təklifin hazırlandığı, 1956 isə tədqiqat layihəsinin keçirildiyi ildir','1955 layihənin keçirildiyi, 1956 isə nəticələrin dərc olunduğu ildir','1955 ilk neyron şəbəkənin yaradıldığı, 1956 isə Turinq testinin təklif olunduğu ildir','1955 layihənin maliyyələşdirildiyi, 1956 isə layihənin dayandırıldığı ildir'],
 ['Xeyr. Deep Blue yüksək hesablama gücü, mövqe axtarışı və heuristik qiymətləndirmə funksiyasına əsaslanırdı','Bəli. Deep Blue çoxlaylı neyron şəbəkə ilə milyonlarla partiyadan öyrənmişdi','Bəli. Deep Blue gediş seçmək üçün böyük dil modelindən istifadə edirdi','Xeyr. Deep Blue yalnız əvvəlcədən yazılmış debüt cədvəlindən istifadə edirdi'],
 ['Funksiya müşahidə ardıcıllığını hərəkətə uyğunlaşdıran abstrakt riyazi təsvirdir, proqram isə onu konkret qurğuda həyata keçirən koddur','Funksiya agentin fiziki hissəsidir (sensor və aktuatorlar), proqram isə onun məqsədidir','Funksiya yalnız öyrənən agentlərdə, proqram isə yalnız refleks agentlərdə olur','Fərq yoxdur: hər ikisi bütün müşahidələri saxlayan eyni cədvəldir'],
 ['Xeyr. Rasionallıq mövcud məlumat əsasında ən yaxşı gözlənilən qərardır; o, nə hər şeyi bilmək, nə də uğura zəmanətdir','Bəli. Rasional agent mühit haqqında hər şeyi bilir və buna görə həmişə uğur qazanır','Xeyr. Rasional agent hər şeyi bilir, lakin hesablama gücü çatmadığı üçün bəzən uğursuz olur','Bəli. Rasionallıq mükəmməllik deməkdir: səhv edən agent rasional deyil'],
 ['Tam müşahidə olunan mühitdə, çünki yalnız cari müşahidəyə əsaslanır və yaddaşı yoxdur','Qismən müşahidə olunan mühitdə, çünki keçmiş müşahidələri yaddaşında saxlayır','İstənilən mühitdə, çünki qaydaları bütün mümkün vəziyyətləri əhatə edir','Yalnız stoxastik mühitdə, çünki qərarlarını ehtimallar əsasında verir'],
 ['Xeyr. Bu, daxili vəziyyətin yenilənməsi və yeni qərardır; öyrənmədə isə agentin özü (qaydaları, modeli, məqsədləri) dəyişir','Bəli. Agentin verdiyi hər yeni qərar öyrənmə sayılır','Bəli. Yeni məlumat gələndə agentin qaydaları avtomatik yenidən öyrədilir','Xeyr. Agent planını heç vaxt dəyişə bilməz, bu sistem xətasıdır'],
 ['Alqoritm verilənlər əsasında parametrləri seçən prosedurdur, model isə onun nəticəsi — proqnoz verən proqramdır','Model parametrləri seçən prosedurdur, alqoritm isə həmin prosedurun nəticəsidir','Alqoritm və model eyni şeydir, sadəcə fərqli adlandırılır','Alqoritm yalnız proqnoz verir, model isə yalnız təlim verilənlərini saxlayır'],
 ['Xüsusiyyət girişə verilən ölçülə bilən xassədir, etiket proqnozlaşdırılan cavabdır; burada etiket təşkilati qərardır (müraciəti bağlayan şöbə)','Xüsusiyyət proqnozlaşdırılan cavabdır, etiket isə girişə verilən xassədir; burada etiket birbaşa ölçülmüş kəmiyyətdir','Xüsusiyyət və etiket eyni şeydir; burada etiket müraciət mətninin uzunluğudur','Xüsusiyyət girişdir, etiket isə modelin daxili parametridir; burada etiket qeydə alınmış temperaturdur'],
 ['Əks əlaqənin növünə görə: düzgün cavab verilir, əks əlaqə yoxdur, ya da mükafat verilir','Verilənlərin həcminə görə: kiçik, orta və böyük verilənlər','Modelin ölçüsünə görə: kiçik, orta və dərin modellər','Tətbiq sahəsinə görə: mətn, təsvir və nitq'],
 ['Xeyr. İnsan verilənləri seçir və nəticəni şərh edir; termin yalnız etiketlərin olmamasını bildirir','Bəli. Sistem insan iştirakı olmadan tamamilə özü işləyir','Bəli. Termin təlim verilənlərinin olmamasını bildirir','Xeyr. Termin modelin heç bir parametrinin olmamasını bildirir'],
 ['Xətti reqressiya ədəd proqnozlaşdırır; logistik reqressiya S-şəkilli funksiya ilə 0–1 arası qiymət alıb klassifikasiya edir','Logistik reqressiya ədəd proqnozlaşdırır; xətti reqressiya isə obyekti sinfə aid edir','Logistik reqressiya klasterləşdirmə üçündür və etiket tələb etmir','Fərq yoxdur: logistik reqressiya sadəcə daha çox xüsusiyyəti olan xətti reqressiyadır'],
 ['Model və hiperparametrləri seçmək üçün; seçim testlə aparılsa, yekun qiymət şişirdilmiş olar','Modeli öyrətmək üçün; test verilənləri isə yalnız ehtiyat nüsxədir','Etiketləri yaratmaq üçün, çünki test verilənlərində etiket olmur','Lazım deyil: test verilənləri varsa, validasiya artıqdır'],
 ['Düzgünlük payı 95 %, əhatəlilik 0','Düzgünlük payı 5 %, əhatəlilik 100 %','Düzgünlük payı 95 %, əhatəlilik 95 %','Düzgünlük payı 50 %, əhatəlilik 50 %'],
 ['Həddən artıq uyğunlaşma: modeli sadələşdirmək, requlyarlaşdırma, daha çox verilən, sızmanı yoxlamaq','Yetərsiz uyğunlaşma: modeli daha mürəkkəb etmək və təlimi uzatmaq','Normal haldır: validasiya xətası həmişə təlim xətasından çox olmalıdır','Verilənlərdə etiket çatmır: nəzarətsiz öyrənməyə keçmək lazımdır'],
 ['Girişin neyronun nəticəsinə təsir istiqaməti və gücüdür; kiçik təsadüfi qiymətlə başlayıb öyrənmə zamanı tapılır','Girişin neyronun nəticəsinə təsiridir; qiymətini proqramçı əl ilə seçir','Neyronun çıxış qiymətidir; onu aktivləşdirmə funksiyası hesablayır','Təlim verilənlərindəki nümunələrin sayıdır; hər nümunə ilə bir vahid artır'],
 ['Çəkili cəmə əlavə olunan, girişdən asılı olmayan parametrdir; qərarın başlanğıc nöqtəsini dəyişir və öyrənilir','Ayrıca giriş siqnalıdır; həmişə 1-ə bərabərdir və öyrənmə zamanı dəyişmir','Modelin qərəzlilik (ədalətsizlik) göstəricisidir; onu sıfıra endirmək lazımdır','Öyrənmə sürətidir; parametrlərin nə qədər tez yeniləndiyini təyin edir'],
 ['Geriyə yayılma qradiyenti (hər parametrin itkiyə təsirini) hesablayır, qradiyent enməsi isə parametrləri itkini azaldan istiqamətdə yeniləyir','Qradiyent enməsi qradiyenti hesablayır, geriyə yayılma isə parametrləri yeniləyir','Eyni prosesdir: hər ikisi girişdən çıxışa doğru proqnozu hesablayır','Geriyə yayılma verilənləri təmizləyir, qradiyent enməsi isə modeli test edir'],
 ['Paket bir yeniləmədə birlikdə istifadə olunan nümunələrdir, epoxa bütün verilənlərin bir tam keçidi; parametrlər 100 dəfə yenilənir','Paket bir yeniləmədə birlikdə istifadə olunan nümunələrdir, epoxa bütün verilənlərin bir tam keçidi; parametrlər 10 000 dəfə yenilənir','Epoxa bir yeniləmədə istifadə olunan nümunələrdir, paket bütün verilənlərin keçidi; parametrlər 1 dəfə yenilənir','Paket bütün verilənlərin bir tam keçidi, epoxa isə tək nümunədir; parametrlər 1000 dəfə yenilənir'],
 ['Klassifikasiya bütöv mətnə bir kateqoriya verir; məlumatın çıxarılması mətnin içindən konkret faktları (ad, tarix, ünvan) seçir','Klassifikasiya mətndən ad, tarix, ünvan çıxarır; məlumatın çıxarılması isə mətnə kateqoriya verir','Hər ikisi yeni mətn yaradır, sadəcə nəticənin uzunluğu fərqlidir','Klassifikasiya mətni başqa dilə tərcümə edir, məlumatın çıxarılması isə onu qısaldır'],
 ['Klassifikasiya bütöv təsvirə bir etiket verir; aşkarlama hər obyektin kateqoriyasını və təsvirdəki yerini göstərir','Aşkarlama bütöv təsvirə bir etiket verir; klassifikasiya hər obyektin yerini göstərir','Klassifikasiya təsvirdəki mətni oxuyur, aşkarlama isə yeni təsvir yaradır','Fərq yoxdur: hər ikisi yalnız təsvirdəki obyektlərin sayını tapır'],
 ['Optik simvol tanıma: təsvirdəki mətni oxuna bilən mətnə çevirir; NLP isə həmin mətnin mənasını emal edir','Təbii dilin emalı: mətnin mənasını anlayır; NLP isə yalnız təsvirlərlə işləyir','Nitqin tanınması: səsi mətnə çevirir; NLP isə mətni səsə çevirir','Optik simvol tanıma: mətnin mənasını anlayıb ad və tarix çıxarır; NLP ilə eyni şeydir'],
 ['Birdən çox modalıqdan gələn məlumatı emal etmək və ya birləşdirmək imkanı; hamısından eyni vaxtda istifadə vacib deyil','Çox böyük həcmli mətni emal etmək imkanı; bütün modalıqlar həmişə eyni vaxtda istifadə olunmalıdır','Bir neçə model versiyasının olması; hər sorğuda hamısı birlikdə işə düşməlidir','Yalnız təsvir yarada bilməsi; belə sistem mətnlə işləyə bilməz'],
 ['Nəticənin formasına görə: klassifikasiya hazır siyahıdan kateqoriya seçir, generativ tapşırıq yeni məzmun yaradır','Klassifikasiya yeni məzmun yaradır, generativ tapşırıq isə hazır siyahıdan seçim edir','Generativ tapşırıq yalnız təsvirlə, klassifikasiya isə yalnız mətnlə işləyir','Fərq yoxdur: hər ikisi müraciəti uyğun şöbəyə aid edir'],
 ['Avtoreqressiv model nəticəni hissə-hissə, əvvəlki hissələrə əsasən qurur; diffuziya modeli təsadüfi küydən başlayıb addım-addım təmizləyir','Diffuziya modeli nəticəni hissə-hissə qurur; avtoreqressiv model isə təsadüfi küydən başlayır','Avtoreqressiv model yalnız təsvir, diffuziya modeli isə yalnız mətn yaradır','Hər ikisi küydən başlayır, sadəcə təmizləmə addımlarının sayı fərqlidir'],
 ['Geniş verilənlər üzərində böyük miqyasda öyrədilmiş, çox tapşırığa adaptasiya oluna bilən modeldir; çoxlu tətbiqin bazasıdır','Yalnız bir tapşırıq üçün öyrədilmiş hazır tətbiqdir; ilk yaradılan model olduğu üçün belə adlanır','Kiçik, qaydalara əsaslanan ekspert sistemidir; bütün qaydaların təməlini saxlayır','Verilənlər bazasıdır; digər modellər öz biliklərini oradan oxuyur'],
 ['İnandırıcı görünən, amma faktlara uyğun olmayan məzmundur; düzgün məlumatdan seçilmədiyi üçün insan yoxlamalıdır','Modelin cavab verməkdən imtina etməsidir; insan onu yenidən başlatmalıdır','Modelin şəkil yaratmasıdır; insan şəklin keyfiyyətini yoxlamalıdır','Təlim zamanı modelin yavaşlamasıdır; insan prosesi izləməlidir'],
 ['Token mətnin vahididir və lüğətdə nömrə ilə təmsil olunur; embedding onun öyrənilmiş ədədi təqdimatıdır','Embedding mətnin vahididir; token isə onun öyrənilmiş ədədi təqdimatıdır','Token bütöv cümlədir, embedding isə həmin cümlənin tərcüməsidir','Fərq yoxdur: hər ikisi lüğətdəki sözün sıra nömrəsidir'],
 ['Tokenlər arasındakı əlaqələrə müxtəlif çəkilər verir və hər tokenə eyni mətndəki əlaqəli tokenlərdən məlumat daxil edir','Model insan kimi mətnə «baxıb» vacib sözləri anlayır','Model öz cavabını yoxlayıb səhvləri düzəldir','Tokenləri lüğətdəki nömrələrə çevirir'],
 ['Xeyr. Bu, bir inference zamanı emal oluna bilən tokenlərin həddidir; ümumi bilik isə çəkilərdədir','Bəli. Model bütün keçmiş söhbətləri kontekst pəncərəsində daimi saxlayır','Bəli. Kontekst pəncərəsi modelin çəkilərinin saxlandığı yerdir','Xeyr. Bu, modelin bir saniyədə yarada bildiyi sözlərin sayıdır'],
 ['Konkret və pozitiv yazmaq: «Yalnız mətndəki faktlardan istifadə et, cavab 120–150 söz olsun»; faktiki düzgünlüyə zəmanət vermir','Daha sərt yazmaq: «HEÇ VAXT uydurma!»; bu, uydurmanı tam aradan qaldırır','Məhdudiyyəti silmək lazımdır: model onsuz da uydurmur','Daha ümumi yazmaq: «Yaxşı cavab ver»; bu, faktiki düzgünlüyə zəmanət verir'],
 ['Nümunəsizdə yalnız təlimat, bir nümunəlidə bir, bir neçə nümunəlidə bir neçə nümunə olur; format qeyri-müəyyəndirsə nümunə əlavə edilir','Fərq modelin ölçüsündədir; nümunə hər promptda mütləq əlavə olunmalıdır','Nümunəsiz promptda model yenidən öyrədilir, digərlərində yox; nümunə heç vaxt lazım deyil','Fərq promptun dilindədir; nümunə yalnız ingiliscə promptlara əlavə edilir'],
 ['Promptdakı nümunələr yalnız cari tapşırığa təsir edir və çəkilər dəyişmir; əlavə təlim isə çəkiləri dəyişən ayrıca prosesdir','Bir neçə nümunəli prompt modelin çəkilərini daimi dəyişir; əlavə təlim isə dəyişmir','Hər ikisi çəkiləri dəyişir, sadəcə əlavə təlim daha sürətlidir','Fərq yoxdur: əlavə təlim çox nümunəli promptun başqa adıdır'],
 ['Bilik bazası, faktlar, nəticəçıxarma mexanizmi, izah modulu, interfeys; qayda dəyişəndə yalnız bilik bazası yenilənir','Neyron şəbəkə, təlim verilənləri və optimizator; qayda dəyişəndə bütün sistem yenidən öyrədilir','Bilik bazası və mexanizm vahid blokdur; onları ayırmaq sistemi yavaşladır','Yalnız istifadəçi interfeysi və verilənlər bazası; ayrılmaya ehtiyac yoxdur'],
 ['Xarici mənbədən uyğun məlumatı tapıb kontekstə əlavə edən və onun əsasında cavab yaradan yanaşma: tapma, əlavə etmə, yaratma','Modelin çəkilərini yeni verilənlərlə yenidən öyrədən üsul: yığma, öyrətmə, yoxlama','Modelin cavabını başqa dilə tərcümə edən sistem: oxuma, tərcümə, yazma','Verilənləri sıxışdırıb saxlama üsulu: tapma, sıxma, saxlama'],
 ['Embedding-ləri saxlayıb sorğuya yaxın vektorları tapır; açar söz axtarışı eyni sözləri, semantik axtarış oxşar mənanı axtarır','Mətnin mənasını insan kimi başa düşür; semantik axtarış yalnız eyni sözləri tapır','Cədvəllərdə rəqəmləri saxlayır; açar söz axtarışı oxşar mənanı, semantik axtarış eyni sözləri axtarır','Şəkilləri sıxışdırıb saxlayır; iki axtarış arasında fərq yoxdur'],
 ['Aləti bir dəfə çağırıb cavab verirsə və sonrakı addımı insan seçirsə, o, köməkçidir','Ən azı bir alətdən istifadə edirsə, o, artıq agent sayılır','Çat pəncərəsində işləyirsə, o, heç vaxt agent ola bilməz','Növbəti addımı özü seçib nəticəni yoxlayırsa, o, agent sayılmır'],
 ['Təqvim aləti düzgün parametrlərlə, icazə daxilində çağırılmalı, uğurlu cavab qaytarmalı və görüşün təqvimdə olduğu yoxlanmalıdır','Modelin bu mətni yazması kifayətdir: mətn əməliyyatın icrasıdır','Modeldən «əminsən?» soruşub təsdiq cavabı almaq kifayətdir','Modelin cavabı uzun və ətraflıdırsa, görüş yaradılmış sayılır'],
 ['Agent lazım deyil: sabit proses üçün deterministik iş axını və ya RPA daha ucuz, proqnozlaşdırıla bilən və audit üçün asandır','Düzgün qərardır: agent hər gün eyni addımları ən ucuz və ən sabit şəkildə icra edir','Bir agent azdır: hər sütun üçün ayrıca multi-agent sistemi qurmaq lazımdır','Çatbot daha uyğundur: əməkdaş hər gün ondan cədvəli köçürməsini xahiş edə bilər']]
function choice(id,v){return (subject?null:full[id]?.[v])??optionsPDF[id][v]}
function ask(why,left=why==='crystal'?min(2+(random()<.5),max(1,due())):1,of=left){
 if(mode!=='play')return;const r=state.run;if(!r||!active())return why==='revive'?finish(false):removeCrystal()
 mode='ask';hold={};keys.clear();document.exitPointerLock?.();const id=r.ids[r.i],[m,,q]=bank[id],ticket=openAt(r,r.i);quiz={why,done:false,left,of}
 screen(`<div class="eaBox eaAsk" translate="no">${clip()}<div class="row spread"><span class="label">${why==='revive'?'İkinci şans':bossRef?.sealed?'Möhürü sındır':'Bilik kristalı'}${of>1?' · '+(of-left+1)+' / '+of:''}</span><b>${r.i+1} / ${r.ids.length}</b></div><small>${topics[m]}</small><h2>${q}</h2>
 ${ticket?`<form class="eaWrite"><textarea required maxlength="1800" aria-label="Yazılı cavab" placeholder="Cavabını öz sözlərinlə yaz…"></textarea><div class="row wrap"><button class="primary" type="submit">Cavabı yoxla</button><small>Açıq sual · cavabı ${engineName} dərs materialları ilə yoxlayır</small></div><div class="eaWait" role="status"></div></form>`
 :`<div class="eaOpts">${r.order[r.i].map((v,j)=>`<button data-j="${j}"><kbd>${j+1}</kbd><span>${choice(id,v)}</span></button>`).join('')}</div>`}<div class="eaReply" role="status"></div></div>`,'ask')
 shuffleClip()
 if(ticket){const f=$('.eaWrite');f.onsubmit=e=>{e.preventDefault();written(f)};f.querySelector('textarea').focus()}
 else ui.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>reply(+b.dataset.j))}
// Trailer cuts (art/*.mp4) play behind the question card: a random one each time (never the same twice running),
// started at a random moment. Quiet mode keeps the still frame.
const clips=['loki','wilson','magneto','yelena','shang','captain','namor','wakanda','scientist','reed','cathedral','thor']
let lastClip=''
function clip(){
 const pool=clips.filter(c=>c!==lastClip),name=lastClip=pool[Math.floor(random()*pool.length)],still=state.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches
 const look=`style="--x:${Math.round(rnd(15,85))}%;--f:${random()<.35?-1:1};--z:${rnd(1.06,1.22).toFixed(2)}"`
 return (still?`<img class="eaClip" ${look} src="art/${name}.webp" alt="">`:`<video class="eaClip" ${look} src="art/${name}.mp4" poster="art/${name}.webp" autoplay muted loop playsinline aria-hidden="true"></video>`)+'<i class="eaShade" aria-hidden="true"></i>'}
// Written exam tickets: graded by the local study server, then counted like any other answer.
async function written(f){
 const r=state.run,id=r.ids[r.i],area=f.querySelector('textarea'),send=f.querySelector('button'),wait=f.querySelector('.eaWait'),text=area.value.trim()
 if(!text||area.readOnly||!quiz||quiz.done)return
 area.readOnly=send.disabled=true;wait.textContent='Cavab dərs materialları ilə tutuşdurulur… Bu, bir dəqiqəyə qədər çəkə bilər.'
 let item
 try{item={text,...await askModel(id,text)}}
 catch(err){wait.textContent=err.message==='busy'?'Əvvəlki yoxlama hələ davam edir.':err.message==='limit'?engineName+' planının limiti dolub. Bir az sonra yenidən yoxla.':'Yoxlama alınmadı. '+engineName+' girişini yoxla və yenidən cəhd et.';area.readOnly=send.disabled=false;return}
 if(!on||mode!=='ask'||!quiz||quiz.done)return
 const ok=item.verdict==='correct';Object.assign(quiz,{done:true,ok,last:r.i===r.ids.length-1});asked++;right+=+ok
 if(battle())r.fight.log[r.i]??='Arena'
 recordText(item);wait.textContent=''
 $('.eaReply').innerHTML=feedback(id,item)+`<small>${gainText(ok)}</small><button class="primary">${quiz.last?'Doomla son döyüş':quiz.left>1?'Növbəti sual':'Döyüşə qayıt'}</button>`
 const go=$('.eaReply button');go.onclick=proceed;go.focus();go.scrollIntoView({block:'nearest'});sfx(ok?'good':'bad')}
const gainText=ok=>quiz.why==='revive'?(ok?'Yenidən ayağa qalxırsan.':'Bu döyüş bitdi.'):ok?(bossRef?.sealed?'Bossun qalxanı sınır! ':'')+'+35 HP · Ultimativ +45% · 12 saniyə güc':'Düşmənlər 8 saniyə qəzəblənir.'
function reply(j){
 const r=state.run;if(!quiz||quiz.done||mode!=='ask')return
 const id=r.ids[r.i],order=r.order[r.i],ok=order[j]===0,good=order.indexOf(0);Object.assign(quiz,{done:true,ok,last:r.i===r.ids.length-1});asked++;right+=+ok
 if(battle())r.fight.log[r.i]??='Arena'
 answer(j)
 ui.querySelectorAll('[data-j]').forEach((b,i)=>{b.disabled=true;b.classList.toggle('good',i===good);b.classList.toggle('bad',i===j&&!ok)})
 const gain=gainText(ok)
 $('.eaReply').innerHTML=`<b class="${ok?'ok':'no'}">${ok?'Düzdür!':'Səhvdir · Düzgün cavab '+(good+1)}</b><p>${bank[id][3]}</p><small>${gain}</small><button class="primary">${quiz.last?'Doomla son döyüş':quiz.left>1?'Növbəti sual':'Döyüşə qayıt'}</button>`
 const go=$('.eaReply button');go.onclick=proceed;go.focus();go.scrollIntoView({block:'nearest'});sfx(ok?'good':'bad')}
function proceed(){
 if(!quiz?.done)return;const {ok,why,last:end,left,of}=quiz;quiz=null
 if(end){removeCrystal();resume();reward(ok);toast(bossRef?'Bütün suallar bitdi! İndi Doctor Doomu məhv et.':'Bütün suallar bitdi! Finala qədər döyüş, Doom gözləyir.','ok');return}
 if(why==='crystal'&&left>1){const i=state.run.i;next();if(state.run?.i===i+1){reward(ok);mode='play';return ask(why,left-1,of)}}
 next();if(why==='crystal')removeCrystal();crystalT=bossRef?.sealed&&!ok?1.5:5
 if(why==='revive'&&!ok)return finish(false)
 resume()
 if(why==='revive'){me.dead=false;me.hp=me.max*.6;me.inv=2.5;area(me.p,7,30)}
 reward(ok)
}
function reward(ok){
 if(ok)mood.pulse=1;else mood.fall=1
 if(ok){
  flare(me.p.clone().setY(me.p.y+1.5),0xffe2a0,70)
  me.hp=min(me.max,me.hp+35);me.ult=min(100,me.ult+45);me.boost=12;ring(me.p.x,me.p.y,me.p.z,0x8dffd9,7,.6)
  if(bossRef?.sealed){bossRef.sealed=false;bossRef.t=max(bossRef.t,1);burst(center(bossRef),0xffd27a,60,12,4);shake=.9;sfx('boom');toast('Qalxan sındı! İndi vur!','ok')}
  area(me.p,6,20)
 }else{for(const e of foes)e.rage=8;toast('Düşmənlər qəzəbləndi. Diqqətli ol!','warn')}
}

/* ---------- shell ---------- */
function build(){
 ui=document.createElement('section');ui.id='eclipseArena';ui.hidden=true;ui.setAttribute('aria-label','Tutulma Arenası')
 ui.innerHTML=`<canvas></canvas><div class="eaMarks"></div><div class="eaHud"><div class="eaCross"><i></i><i></i><i></i><i></i></div><div class="eaDir"></div>
 <div class="eaGoal"><b></b><span></span></div><div class="eaBoss" hidden><b>Doctor Doom</b><div><i></i></div></div>
 <div class="eaHp"><span></span><b></b><div><i></i></div><div class="eaDash"><i></i><i></i></div></div><div class="eaBoost" hidden></div><div class="eaSkills"></div>
 <div class="eaCrystal" hidden><b>◆</b><span></span></div><div class="eaUse" hidden><kbd>F</kbd> Sualı aç</div></div>
 <div class="eaHurt"></div><div class="eaFlash"></div><div class="eaBanner"></div><div class="eaToast" role="status"></div><div class="eaScreen" hidden></div>`
 document.body.append(ui);const cv=ui.querySelector('canvas')
 renderer=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 scene=new T.Scene();cam=new T.PerspectiveCamera(68,1,.08,260);buildWorld();buildFx()
 addEventListener('resize',size);ui.addEventListener('contextmenu',e=>e.preventDefault())
 ui.addEventListener('mousemove',e=>{if(mode!=='play')return;yaw-=clamp(e.movementX,-160,160)*.0023;pitch=clamp(pitch-clamp(e.movementY,-160,160)*.0023,-1.15,.95)})
 cv.addEventListener('mousedown',e=>{if(mode!=='play')return;e.preventDefault();if(document.pointerLockElement!==cv)lock();if(e.button===0)hold.fire=true;if(e.button===2)skill(1)})
 addEventListener('mouseup',e=>{if(e.button===0)hold.fire=false})
 document.addEventListener('pointerlockchange',()=>{const l=document.pointerLockElement===cv;if(wasLocked&&!l&&mode==='play')pause();wasLocked=l})
 addEventListener('blur',()=>on&&pause());document.addEventListener('visibilitychange',()=>{if(on&&document.hidden)pause()})
 // While the arena is open, the page behind it must not react to the keyboard.
 addEventListener('keydown',e=>{
  if(!on)return;e.stopImmediatePropagation();const c=e.code
  if(mode==='ask'){if(e.target.tagName==='TEXTAREA')return;const n=/^(?:Digit|Numpad)([1-4])$/.exec(c);if(n&&!e.repeat)reply(+n[1]-1);return}
  if(mode==='pause'&&!e.repeat){if(c==='Escape')return resume();const n=/^(?:Digit|Numpad)([1-4])$/.exec(c);if(n)return $('.eaPause .eaOpts button:nth-child('+n[1]+')')?.click()}
  if(mode!=='play'||e.metaKey||e.ctrlKey)return
  if(['Space','Tab','ArrowUp','ArrowDown','KeyF','Quote','Slash'].includes(c))e.preventDefault()
  keys.add(c);if(e.repeat)return
  if(c==='Space')jump();if(c.startsWith('Shift'))dash();if(c==='KeyE')skill(2);if(c==='KeyQ')skill(3);if(c==='KeyR')skill(1)
  if(c==='KeyF'&&crystal&&!me.dead&&crystal.p.distanceTo(me.p)<2.8)ask('crystal')
  if(c==='Escape')pause()
 },true)
 addEventListener('keyup',e=>{keys.delete(e.code);if(on)e.stopImmediatePropagation()},true)
 ready=true
}
function size(){if(!on)return;renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
function open(){
 if(on)return;const r=state.run
 // The last question is already answered: show its result instead of a match without questions.
 if(r&&r.answers.length>r.i&&r.i===r.ids.length-1){if(battle())r.fight.log[r.i]??='Arena';question();next();return}
 try{if(!ready)build()}catch(e){console.warn(e);ui?.remove();alert('3D arena bu brauzerdə açılmadı. WebGL aktiv olmalıdır.');return}
 on=true
 if(r){r.type=0;if(battle()&&r.answers.length>r.i)r.fight.log[r.i]??='Arena';question();if(r.answers.length>r.i)next()}else start(false,true)
 air.play(loaded);ui.hidden=false;document.body.classList.add('inArena');size();last=performance.now();select();raf=requestAnimationFrame(tick)
}
function close(end){
 document.exitPointerLock?.();reset();mode='off';on=false;air.stop();cancelAnimationFrame(raf);ui.hidden=true;document.body.classList.remove('inArena')
 if(end===true&&state.run)next();else if(state.run)question();else home()
}
return {open,close,get on(){return on},
 // Used by the local checks in qa/.
 test:{get s(){return {me,foes,crystal,mode,round,queue,boss:bossRef,keys,hold,calls:renderer.info.render.calls,quality:cine.quality,ratio:renderer.getPixelRatio()}},cine:()=>cine,scene:()=>scene,strike(){bolt.next=0},answer:ok=>reward(ok),look(y,p){yaw=y;pitch=p},skip(n){queue=[];for(const e of [...foes])if(!e.dead)kill(e);round=n-1},charge(){me.ult=100},base,get map(){return loaded}}}
})()
