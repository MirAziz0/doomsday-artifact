(()=>{
const T=THREE,canvas=document.querySelector('#space'),pi=Math.PI,tau=pi*2
let renderer
try{renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance'})}catch{document.body.classList.add('flat');document.querySelector('#focus').style.display='none';home();return}
const scene=new T.Scene(),cam=new T.PerspectiveCamera(49,1,.1,135)
// Every stage goes through one cinematic frame: HDR light, bloom, mist and grading.
const cine=Cinema.create(renderer,()=>resize()),air=Cinema.createAir()
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const {build,node,box}=forge(T),portal=node(scene),bridge=node(scene)

const palettes=[['#5fffd7','#09414d','#030813'],['#58d5ff','#21114a','#030212'],['#ffc16d','#411833','#0a0511'],['#ff9562','#4c1426','#18051c'],['#99ffec','#10504c','#050921']]
let phase=-1,t=0,anchor=null,last=0,frameId=0
const gold=0xdcb772,lit=new T.MeshBasicMaterial({color:gold}),shine=new T.MeshBasicMaterial(),stone=new T.MeshStandardMaterial({color:0x192228,roughness:.55,metalness:.42}),brass=new T.MeshStandardMaterial({color:0xb08142,roughness:.34,metalness:.64})
let sky=new T.SphereGeometry(76,48,24),uni={time:{value:0},a:{value:new T.Color()},b:{value:new T.Color()},c:{value:new T.Color()}}
scene.add(new T.Mesh(sky,new T.ShaderMaterial({side:T.BackSide,uniforms:uni,vertexShader:`varying vec3 pos;void main(){pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
varying vec3 pos;uniform vec3 a,b,c;uniform float time;
float hash(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){float r=0.,k=.5;for(int i=0;i<6;i++){r+=k*noise(p);p=mat2(1.63,1.22,-1.22,1.63)*p+2.8;k*=.51;}return r;}
void main(){vec2 uv=normalize(pos).xy;vec2 p=uv*4.;float k=fb(p+time*.012);float f=fb(p*2.+k*4.);float glow=exp(-3.*length(uv-vec2(0.,.08)));float streak=pow(abs(sin(uv.x*15.+k*4.)),6.);vec3 col=c+b*(.17+f*f*3.8)+a*(glow*(f*.36+streak*.03)+.06*pow(f,3.));gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`})))
scene.fog=new T.FogExp2(0x0a2923,.019)
const keyLight=new T.DirectionalLight(0xffe1be,3.5),rim=new T.DirectionalLight(0xffffff,5),fill=new T.HemisphereLight(0xe1ffff,0x405073,1.28),flare=new T.PointLight(0x70ffce,0,6)
keyLight.position.set(4,6,6);rim.position.set(-2,5,-8);scene.add(keyLight,rim,fill,flare)
function circle(group,r,radius,mat){let m=new T.Mesh(new T.TorusGeometry(r,radius,8,128),mat);group.add(m);return m}
let dial=node(portal),core=node(portal)
for(let i=0;i<7;i++)circle(portal,[3.13,3.25,3.32,3.72,3.84,4.28,4.34][i],i===1?.053:.019,i<2?shine:lit)
for(let j=0;j<72;j++){let a=tau*j/72;box(dial,j%6?lit:shine,Math.sin(a)*3.58,Math.cos(a)*3.58,.05,j%6?.023:.078,j%6?.198:.385,.05,'box',-a)}
for(let j=0;j<12;j++){let a=tau*j/12;box(dial,lit,Math.sin(a)*4.05,Math.cos(a)*4.05,.02,.185,.32,.13,'gem',-a)}
for(let j=0;j<5;j++){let m=circle(core,2.25+j*.17,.012,j%2?lit:shine);m.rotation.x=.6;m.rotation.z=j*.72;m.rotation.order='ZXY'}
let art=new T.ShaderMaterial({uniforms:uni,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float time;uniform vec3 a;
void main(){float r=length(v);float q=atan(v.y,v.x);float s=sin(8.*q+40.*r-time*1.4+sin(3.*q-time*.5)*3.);
float l=.028/(.026+abs(r-.602))+.12*(1.+s)*smoothstep(.23,.62,r)*(1.-smoothstep(.6,.74,r))+.11*(1.-r);
gl_FragColor=vec4(sqrt(a)*l,1.-smoothstep(.64,1.,r));}`})
let lightDisk=new T.Mesh(new T.PlaneGeometry(10.8,10.8),art);lightDisk.position.z=-.1;portal.add(lightDisk)
let orb=new T.Mesh(new T.IcosahedronGeometry(.68,0),shine);core.add(orb);core.add(new T.LineSegments(new T.EdgesGeometry(new T.IcosahedronGeometry(.96,0)),new T.LineBasicMaterial({color:gold})))
function batches(geometry,material,arr,parent=scene){const mesh=new T.InstancedMesh(geometry,material,arr.length),o=new T.Object3D()
arr.forEach(([x,y,z,w,h,d,a=0,b=0,c=0],i)=>{o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(a,b,c);o.updateMatrix();mesh.setMatrixAt(i,o.matrix)});parent.add(mesh);return mesh}

let shadow=new T.Mesh(new T.CircleGeometry(.7,36),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.62}));shadow.rotation.x=-pi/2;shadow.position.y=.035;scene.add(shadow)
const pit=node(scene)
const barrier=new T.Mesh(new T.IcosahedronGeometry(1.31,1),new T.MeshBasicMaterial({color:0x52dcff,transparent:true,opacity:.43,wireframe:true,blending:T.AdditiveBlending}))
const wave=new T.Mesh(new T.SphereGeometry(1,28,16),new T.MeshBasicMaterial({color:0x59baff,transparent:true,opacity:.32,blending:T.AdditiveBlending,depthWrite:false}))
pit.add(barrier,wave)
const cache=new Map(),actors=[],shadows=[shadow,shadow.clone()]
scene.add(shadows[1])
const plinth=new T.Mesh(new T.CylinderGeometry(3.04,3.22,.22,80),new T.MeshStandardMaterial({color:0x10161d,metalness:.6,roughness:.62}))
plinth.position.y=.04;pit.add(plinth)
for(let radius of [2.9,2.8,2.46,1.02,.94]){let r=circle(pit,radius,.016,radius===2.8?shine:lit);r.rotation.x=-pi/2;r.position.y=.163}
const sigils=node(pit)
for(let i=0;i<36;i++){let a=i*tau/36;box(sigils,i%3?lit:shine,2.64*Math.cos(a),.17,2.64*Math.sin(a),.03,.025,i%3?.1:.25,'box',0).rotation.y=pi/2-a}
let action=null
function loadActors(){
let ids=[state.hero,enemy()]
actors.forEach(f=>scene.remove(f.root))
ids.forEach((id,j)=>{if(!cache.has(id))cache.set(id,build(id));actors[j]=cache.get(id);let m=actors[j].root;m.traverse(o=>{if(o.isMesh)o.castShadow=true});scene.add(m);m.visible=true;m.scale.setScalar(id===19?.565:.62)})}
const fx=new T.MeshBasicMaterial({color:0xbcffff,blending:T.AdditiveBlending,transparent:true,depthWrite:false})
const energy=new T.Mesh(new T.IcosahedronGeometry(.22,2),fx);pit.add(energy)
const ripple=circle(pit,1,.04,fx),ripple2=circle(scene,1,.022,fx)
const blast=new T.Mesh(new T.CylinderGeometry(.135,.25,1,12),fx);blast.rotation.z=pi/2;pit.add(blast)
let glowCanvas=document.createElement('canvas');glowCanvas.width=glowCanvas.height=128
let gc=glowCanvas.getContext('2d'),g=gc.createRadialGradient(64,64,0,64,64,64)
g.addColorStop(0,'white');g.addColorStop(.31,'#ffffff71');g.addColorStop(1,'#fff0');gc.fillStyle=g;gc.fillRect(0,0,128,128)
let glow=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(glowCanvas),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));pit.add(glow)
const bolts=new T.BufferGeometry(),wire=new Float32Array(3*29)
bolts.setAttribute('position',new T.BufferAttribute(wire,3))
let bolt=new T.Line(bolts,new T.LineBasicMaterial({color:0xffffff}));bolt.frustumCulled=false;pit.add(bolt)
const flecks=batches(new T.OctahedronGeometry(1),fx,Array.from({length:90},()=>[0,0,0,1,1,1])),tmp=new T.Object3D()
flecks.frustumCulled=false;pit.add(flecks)
function strike(ok,hit,special,ko){
action={start:performance.now(),ok,hit,special,ko,melee:ok&&(state.hero===3||!special&&state.run.i%2===0)}
fx.color.set(!ok?'#ff613b':state.hero===3?'#8ccaff':state.hero===1?'#52baff':'#61ffef')
flare.color.copy(fx.color);glow.material.color.copy(fx.color)}
const sat=x=>Math.max(0,Math.min(1,x))
function animateBattle(now){
let a=action,u=a?(now-a.start)/1350:2
if(u>1)a=null
let ready=a?Math.sin(pi*sat(u/.29)):0,land=a?Math.sin(pi*sat((u-.38)/.45)):0,impact=a?Math.sin(pi*sat((u-.39)/.29)):0
let from=a?.ok?-1:1,dodge=a&&!a.ok&&a.hit
let flight=sat((u-.21)/.2),leap=a?Math.sin(pi*sat((u-.12)/.6)):0
let rush=a?.melee?2.04*Math.sin(pi*sat((u-.19)/.46)):0
let guard=dodge&&a.special
let power=guard?.77:a?.special?1.6:a?.hit&&a?.ok?1.22:1
if(guard)dodge=false
let dest=guard?-.5:-from*1.45
let activePower=a?.special&&a.ok
let storm=activePower&&state.hero===1, force=activePower&&state.hero===2, captain=activePower&&state.hero===3
if(captain)rush*=1.13
if(actors[0].shield){
 const sh=actors[0].shield
 sh.rotation.y=-.42-(captain?.38*leap:0)
 sh.rotation.z=captain?tau*leap:0
 sh.position.z=.46+(captain?.41*leap:0)
}
barrier.visible=!!guard&&u<.84;barrier.position.set(-1.45,1.42,0);barrier.rotation.y=t*3;barrier.scale.setScalar(.65+.4*leap)
wave.visible=!!(guard||force)&&u>.08&&u<.8
wave.position.set(guard?-1.45:-1.45+flight*2.9,1.42,0);wave.scale.setScalar(guard?1.25:.2+leap*1.24);wave.material.opacity=.41*leap
actors.forEach((f,i)=>{
let dir=i?1:-1,atk=dir===from&&a,def=dir!==from&&a,fall=def&&a.ko?sat((u-.5)*3):0
let hop=def&&dodge?leap*1.45:atk&&captain?leap*.77:atk&&a.special?leap*.63:atk&&a.melee?rush*.26:0
let recoil=def&&!dodge&&!guard?land*.59:0,px=dir*(1.45+(atk?ready*.16-rush:recoil)),pz=def&&dodge?-.95*leap:0
f.root.position.set(px,.16+(i&&enemy()===19?1.06:1.16)+hop+.02*Math.sin(t*3+i)-fall*.57,pz)
f.root.rotation.order='ZXY'
f.root.rotation.set(0,-dir*(page==='home'?.54:.98)+(atk?ready*dir*.48:0),-dir*(recoil*.55+fall*1.18)+(def&&dodge?leap*.68:0))
shadows[i].position.set(px,.181,pz);shadows[i].scale.setScalar(.94-.23*hop)
f.head.rotation.y=-dir*.14;f.head.rotation.x=.045*Math.sin(t*2+i)
f.body.position.y=-.04+.021*Math.sin(3*t+i);if(f.cape)f.cape.rotation.x=.12+.07*Math.sin(t*2)+.16*rush
f.arms.forEach((arm,j)=>{let sign=j?1:-1,front=sign===dir
arm.rotation.x=-.37-.09*Math.sin(t*3+j)-(atk?(front?1.24*leap+ready*.68:ready*1.1):0)-(def?land:0)
arm.rotation.z=sign*(.22+.05*Math.sin(t*3+j)+(atk?.42*ready:0)+(def?.31*land:0))})
f.legs.forEach((leg,j)=>{leg.rotation.x=(j?1:-1)*(.21+.46*hop);leg.rotation.z=(j?1:-1)*.14})
})
let beam=!!a&&!a.melee&&u>.13&&u<.56,burst=!!a&&!dodge&&u>.39&&u<.92
energy.visible=beam;bolt.visible=blast.visible=beam&&u>.21
let start=from*.97,end=start+(dest-start)*flight
energy.position.set(end,1.43,.4);energy.scale.setScalar(power*(.93+.21*Math.sin(u*42)))
let length=Math.abs(end-start)
blast.position.set((end+start)/2,1.43,.4);blast.scale.set(power*.62,length,power*.62)
for(let j=0;j<29;j++){wire[3*j]=start+(end-start)*j/28;wire[3*j+1]=1.43+(Math.random()-.5)*.41*power;wire[3*j+2]=.6}if(storm){
bolt.visible=u>.14&&u<.68;blast.visible=false;energy.position.set(dest,6-4.65*flight,.5)
for(let j=0;j<29;j++){wire[3*j]=dest+Math.sin(j*.42)*.21+(Math.random()-.5)*.32;wire[3*j+1]=6-flight*4.82*j/28;wire[3*j+2]=.6}}
bolts.attributes.position.needsUpdate=true
ripple.visible=ripple2.visible=flecks.visible=burst
let f=sat((u-.39)/.53)
fx.opacity=1-f;glow.visible=beam||burst;glow.position.set(burst?dest:end,1.46,.69);glow.scale.setScalar((burst?impact*3:1.45)*power)
if(burst){
for(let m of [ripple,ripple2]){m.position.set(dest,1.4,.59);m.scale.setScalar(.06+power*(m===ripple?2:1.36)*f);m.rotation.y=m===ripple?.46:-.8}
for(let j=0;j<90;j++){let ang=j*2.4,d=(.55+(j%11)*.25)*power*f
tmp.position.set(dest+Math.cos(ang)*d,1.4+Math.sin(ang)*d-.7*f*f,.56+Math.cos(j)*d*.46);tmp.rotation.z=ang;tmp.scale.set(.13,.03,.03);tmp.updateMatrix();flecks.setMatrixAt(j,tmp.matrix)}flecks.instanceMatrix.needsUpdate=true}
flare.position.set(burst?dest:end,1.6,1);flare.intensity=burst?impact*19*power:beam?7:0
cam.position.set(.06*Math.sin(t*.56)+.052*impact*Math.sin(u*130),2.02+impact*.056*Math.cos(u*108),6.13-.44*leap);cam.rotation.x=-.095
sigils.rotation.y=t*.11}


const rng=(()=>{let s=24731;return ()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)})()
const cube=new T.BoxGeometry(),basic=(color,params={})=>new T.MeshBasicMaterial({color,...params})
const crystal=new T.OctahedronGeometry(1),V=T.Vector3
const smoother=v=>{v=sat(v);return v*v*(3-2*v)}
function mesh(parent,g,m,x=0,y=0,z=0){let obj=new T.Mesh(g,m);parent.add(obj);obj.position.set(x,y,z);return obj}
function texture(w,h,paint){const el=document.createElement('canvas');el.width=w;el.height=h;paint(el.getContext('2d'),w,h);let tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;return tex}
const softMap=texture(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.18,'#ffffff88');g.addColorStop(.53,'#ffffff21');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,128,128)})
function halo(parent,color,x,y,z,w,h=w,opacity=.7){
let s=new T.Sprite(new T.SpriteMaterial({map:softMap,blending:T.AdditiveBlending,transparent:true,depthWrite:false,color,opacity,fog:false}));parent.add(s);s.position.set(x,y,z);s.scale.set(w,h,1);return s}
const moonGroup=node(scene)
let earth=new T.ShaderMaterial({uniforms:uni,vertexShader:`varying vec3 n,v; void main(){n=normalMatrix*normal;v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
varying vec3 n,v;uniform vec3 a;uniform float time;
float h(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec3 q=vec3(0,1,0);
return mix(mix(mix(h(i),h(i+q.yxx),f.x),mix(h(i+q),h(i+q.yyx),f.x),f.y),mix(mix(h(i+q.xxy),h(i+q.yxy),f.x),mix(h(i+q.xyy),h(i+1.),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,b=.5;for(int i=0;i<6;i++){s+=noise(p)*b;p=p*2.09+4.1;b*=.5;}return s;}
void main(){
vec3 N=normalize(n);float f=fb(v*3.2);float g=fb(v*6.+3.*f);float light=max(0.,dot(N,normalize(vec3(.8,.65,-.16))));
float rim=pow(1.-abs(N.z),2.4);float vein=exp(-165.*abs(g-.5))*smoothstep(.44,.7,f);
vec3 col=vec3(.0015,.004,.008)+a*(.05*f*f+light*(.1+g*g*1.6)+rim*.87)+vec3(1.,.52,.15)*(vein*.7+pow(rim,2.)*.45);
col+=vec3(.95,.89,.76)*light*light*smoothstep(.45,.8,g)*.7;
gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`})
let moon=mesh(moonGroup,new T.SphereGeometry(1,72,48),earth)
let corona=halo(moonGroup,0x4effc5,0,0,-.16,4,4,1.4)
let sun=halo(moonGroup,0xffc472,.74,.68,.36,1.4,1.4,1.25)
halo(moonGroup,0xffd49b,.74,.68,.38,2.2,.035,1.4)
let orbits=node(moonGroup)
for(let j=0;j<4;j++){let ring=circle(orbits,1.09+j*.07,.0025,basic(j%2?0xffffff:0xffcc79,{transparent:true,opacity:.64,fog:false}));ring.rotation.order='ZXY';ring.rotation.set(.12+j*.39,0,.43)}
let cosmos=node(scene),pts=[]
for(let j=0;j<3400;j++)pts.push(100*rng()-50,64*rng()-26,-43*rng()-7)
let starGeo=new T.BufferGeometry();starGeo.setAttribute('position',new T.Float32BufferAttribute(pts,3))
let stars=new T.Points(starGeo,new T.PointsMaterial({map:softMap,size:.085,color:0xffffff,transparent:true,opacity:.86,fog:false}));cosmos.add(stars)
let fragments=[],sparkArray=[]
for(let i=0;i<270;i++){
let s=.04+Math.pow(rng(),5)*.78
fragments.push([(i%2?-1:1)*(3.8+rng()*19),rng()*17-4,-rng()*29,s,s*.6,s,rng()*pi,i,rng()*pi])}
let asteroids=batches(new T.DodecahedronGeometry(.91),new T.MeshStandardMaterial({color:0x354047,roughness:.68,metalness:.37,flatShading:true}),fragments)
for(let i=0;i<560;i++)sparkArray.push(22*rng()-11,12*rng()-3,6-rng()*23)
let sparksG=new T.BufferGeometry();sparksG.setAttribute('position',new T.Float32BufferAttribute(sparkArray,3))
let ashes=new T.Points(sparksG,new T.PointsMaterial({map:softMap,color:0xffc483,size:.075,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));scene.add(ashes)
const city=node(scene),cityBlocks=[],cityRims=[],spires=[],fire=[]
const windowsMap=texture(128,512,(c,w,h)=>{
c.fillStyle='#080f19';c.fillRect(0,0,w,h)
for(let i=0;i<14;i++)for(let j=0;j<57;j++){let a=rng();c.fillStyle=a>.94?'#ffcf80':a>.79?'#66ada6':a>.6?'#1c3640':'#101d27';c.fillRect(2+i*9,4+j*9,5,4)}
for(let i=0;i<6;i++){c.fillStyle='#050a11';c.fillRect(22*i,0,2,h)}})
const skyline=basic(0xbed1d4,{map:windowsMap})
for(let i=0;i<135;i++){
let s=i%2?-1:1,w=.9+rng()*2.2,x=s*(5.6+rng()*25),z=-rng()*64,y=rng()*Math.min(17,3+.64*(Math.abs(x)-4)+.15*Math.abs(z))-2,h=14+y,d=.94+rng()*2.2,lean=(rng()-.5)*.17
cityBlocks.push([x,y-h/2,z,w,h,d,0,0,lean])
cityRims.push([x-lean*h*.5,y,z,w*1.05,.2,d*1.05,0,0,lean])
spires.push([x-lean*h*.5,y+.9,z,.07,1.94,.07])
if(i%4===0)fire.push([x-lean*h*.5,y+1.9,z,.09,.09,.09])}
batches(cube,skyline,cityBlocks,city);batches(cube,stone,[...cityRims,...spires],city);batches(cube,basic(0xff8157),fire,city)
const road=node(scene),paving=[],markings=[],lamps=[],rails=[]
for(let j=-7;j<=25;j++){let z=-j*1.6
for(let n=0;n<4;n++){let x=(n-1.5)*1.96;paving.push([x,-.195,z,1.925,.35,1.56]);markings.push([x+.975,.004,z,.019,.025,1.51])}
for(let s of [-1,1]){rails.push([s*4,.035,z,.27,.32,1.55]);lamps.push([s*3.9,.21,z,.08,.05,1.41]);if(j%2===0)rails.push([s*4,.32,z,.21,.62,.22])}}
let street=new T.MeshStandardMaterial({color:0x15212e,roughness:.32,metalness:.66})
batches(cube,street,paving,road);batches(cube,lit,markings,road);batches(cube,stone,rails,road);batches(cube,shine,lamps,road)
const vault=node(scene),columns=[],trim=[],ground=[],candles=[],vaultSteps=[]
for(let i=0;i<=18;i++)for(let j=-4;j<=4;j++)ground.push([j*1.62,-.12,7-i*1.62,1.59,.22,1.59])
for(let i=0;i<7;i++)for(let s of [-1,1]){
let z=4-i*3.7,x=s*5.05
columns.push([x,3.8,z,.83,8,.86],[s*6.42,4,z,.55,9,3.69])
for(let y of [.18,.56,2.5,5.2,6.3])trim.push([x,y,z,1.02,.12,1.02])
for(let dx of [-.29,.29])trim.push([x+dx,3.3,z+.444,.047,6.7,.055])
for(let y of [3.2,3.38,3.56,3.74,3.92,4.1,4.28])candles.push([s*6.12,y,z,.088,.163,1.34])
trim.push([s*2.85,6.34,z,.22,6.44,.22,0,0,s*.823])
columns.push([s*2.85,6.56,z,.52,6.55,.53,0,0,s*.823])
trim.push([s*1.85,.016,z,.044,.025,3.7])
if(i<5){halo(vault,0xff993a,x*.885,1.9,z+.42,2.2,3.7,.86);candles.push([x*.885,1.9,z+.42,.14,.61,.14])}
}
for(let j=0;j<13;j++)vaultSteps.push([0,j*.21-.09,-6-j*.66,10,.26,.68])
batches(cube,new T.MeshStandardMaterial({color:0x272132,metalness:.35,roughness:.48}),[...ground,...vaultSteps],vault)
batches(cube,new T.MeshStandardMaterial({color:0x43243c,roughness:.6}),columns,vault);batches(cube,brass,trim,vault);batches(cube,basic(0xffcd81),candles,vault)
box(vault,'621735',0,.006,-1,3.52,.012,14,'box')
const rose=node(vault,0,4.8,-13)
for(let i=0;i<12;i++){let a=tau*i/12;let r=circle(rose,1.28,.04,lit);r.position.set(1.6*Math.cos(a),1.6*Math.sin(a),0);r.scale.set(1.52,.39,1);r.rotation.z=a}
circle(rose,3.6,.073,lit);circle(rose,3.78,.19,brass)
halo(rose,0xff7711,0,0,-1,12,12,1.4)
const castleLight=new T.PointLight(0xff9027,33,13);castleLight.position.set(0,3.4,-3);vault.add(castleLight)

const portalColors=[0x38f4dc,0x72acff,0xffb14d,0xf581ee]
const carved=node(vault),doors=[],archBlocks=[],jambs=[]
let panelSkin=texture(128,512,(c,w,h)=>{
c.fillStyle='#241b22';c.fillRect(0,0,w,h)
for(let j=0;j<8;j++){c.fillStyle=j%2?'#452632':'#361f2b';c.fillRect(1+j*16,0,14,h)}
c.strokeStyle='#dab270';c.lineWidth=4
for(let y of [10,268]){c.strokeRect(9,y,110,225);c.strokeRect(18,y+10,92,205)
c.beginPath();c.moveTo(64,y+21);c.lineTo(106,y+114);c.lineTo(64,y+205);c.lineTo(22,y+114);c.closePath();c.stroke()}
for(let y of [0,243,490]){c.fillStyle='#d19d54';c.fillRect(0,y,w,19);for(let j=0;j<5;j++){c.fillStyle='#4b2f1c';c.fillRect(j*24+13,y+5,8,8)}}})
const panelMat=basic(0xffffff,{map:panelSkin,side:T.DoubleSide})
for(let i=0;i<4;i++){
let x=(i-1.5)*1.96,gate=node(carved,x,0,-4.12),pair=[]
for(let s of [-1,1]){
let hinge=node(gate,s*.81,1.28,.05)
mesh(hinge,new T.PlaneGeometry(.806,2.53),panelMat,-s*.403,0,0)
box(hinge,lit,-s*.68,-.06,.041,.098,.16,.089,'gem');pair.push(hinge)
jambs.push([x+s*.892,1.23,-4.04,.176,2.55,.28])
for(let y of [.13,2.43])archBlocks.push([x+s*.87,y,-4.03,.24,.21,.31])
}
let ceiling=mesh(gate,new T.CircleGeometry(.814,36,0,pi),basic(portalColors[i]),0,2.5,-.04)
for(let j=0;j<13;j++){let angle=j*pi/12
archBlocks.push([x+.9*Math.cos(angle),2.5+.9*Math.sin(angle),-4.05,.195,.22,.26,0,0,angle])
let line=box(gate,brass,.4*Math.cos(angle),2.5+.4*Math.sin(angle),0,.8,.047,.083,'box',angle)}
box(gate,lit,0,3.44,0,.23,.42,.19,'gem')
mesh(gate,new T.PlaneGeometry(1.61,2.53),basic(portalColors[i]),0,1.26,-.17)
halo(gate,portalColors[i],0,2.83,.13,2.21,2.04,.64)
doors.push(pair)}
batches(cube,brass,archBlocks,carved);batches(cube,stone,jambs,carved)
const hurdle=node(scene),danger=basic(0xff4927)
for(let s of [-1,1]){
box(hurdle,stone,s*3.97,.52,0,.18,1.04,.19)
box(hurdle,danger,s*3.97,1.08,0,.14,.21,.17,'gem')}
box(hurdle,danger,0,.26,0,7.94,.051,.074,'box')
box(hurdle,danger,0,.41,0,7.94,.051,.074,'box')
halo(hurdle,0xff3016,0,.32,0,13,.51,1.2)
let jumped=-2,hurdlePassed=false,failedAt=-2
function jump(){if(!active()||mode!==0||t-jumped<.68)return;jumped=t;chime([350,575],.06)}

const answers=node(scene),gates=[]
const glyphs=Array.from('ABCD',letter=>texture(160,160,c=>{c.fillStyle='#05111fed';c.beginPath();c.arc(80,80,72,0,tau);c.fill();c.lineWidth=4;c.strokeStyle='#ffe6ac';c.stroke();c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffefcd';c.font='bold 94px Georgia';c.fillText(letter,80,85)}))
for(let i=0;i<4;i++){
let group=node(answers),swirl=node(group),col=portalColors[i],ink=basic(col,{fog:false}),sculpt=node(group)
let surface=mesh(swirl,new T.CircleGeometry(.88,64),new T.ShaderMaterial({uniforms:{time:uni.time,hue:{value:ink.color}},vertexShader:`varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
varying vec2 q;uniform vec3 hue;uniform float time;
void main(){float d=length(q),a=atan(q.y,q.x);
float u=sin(a*8.+d*23.-time*2.+2.*cos(a*4.-time));
float f=.145+.27*u*u+.56*d*d;gl_FragColor=vec4(sqrt(hue)*f*(.16+d*d)+.16*pow(d,9.),1.);}`}))
circle(swirl,.89,.038,ink);circle(swirl,.97,.019,lit)
let runes=node(swirl);for(let j=0;j<16;j++){let r=tau*j/16;box(runes,j%4?ink:lit,.997*Math.cos(r),.997*Math.sin(r),0,.034,j%4?.072:.19,.048,'box',r+pi/2)}
let aura=halo(group,col,0,0,.02,3.5,3.5,.5)
let gem=mesh(sculpt,crystal,new T.MeshStandardMaterial({color:col,roughness:.15,metalness:.45,emissive:col,emissiveIntensity:.31}));gem.scale.set(.61,.95,.61)
let cage=mesh(sculpt,new T.OctahedronGeometry(1),basic(col,{wireframe:true}));cage.scale.set(.71,1.08,.71);cage.rotation.y=.65
let marker=new T.Sprite(new T.SpriteMaterial({map:glyphs[i],transparent:true,depthTest:false,depthWrite:false,fog:false}));marker.renderOrder=12;group.add(marker)
let foot=halo(group,col,0,-1.05,.16,2.9,.46,.9)
let glyphMat=new T.MeshBasicMaterial({color:col})
let sigil=circle(group,1.14,.032,glyphMat);sigil.rotation.x=pi/2;sigil.position.y=-1.03
gates.push({group,swirl,ink,runes,aura,sculpt,marker,foot,sigil,gem,cage})}
const reactor=node(scene),cloud=new T.BufferGeometry(),data=[],tints=[],delays=[]
for(let i=0;i<18000;i++){
let a=rng()*tau,b=Math.acos(2*rng()-1),r=(.73+.32*rng())*(i%3?1:1.22)
let c=new T.Color([0x5097ff,0x9a65ff,0x47eaff,0xffe9c1][i%4])
data.push(r*Math.cos(a)*Math.sin(b),r*Math.cos(b),r*Math.sin(a)*Math.sin(b));tints.push(c.r,c.g,c.b);delays.push(rng())}
cloud.setAttribute('position',new T.Float32BufferAttribute(data,3));cloud.setAttribute('color',new T.Float32BufferAttribute(tints,3));cloud.setAttribute('seed',new T.Float32BufferAttribute(delays,1))
let cloudMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexColors:true,uniforms:{time:uni.time,surge:{value:0},strength:{value:.25}},vertexShader:`
uniform float time,surge,strength;attribute float seed;varying vec3 tint;
void main(){vec3 p=position;float a=time*(.28+seed*.19)+p.y*2.5;
p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
p*=(.82+.18*strength+.065*sin(p.x*7.+time*1.6)*sin(p.z*6.+time)+surge*seed*2.);
tint=color*(.58+.42*sin(time*1.7+seed*45.));vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=(1.2+seed*2.7)*6./-mv.z;}`,
fragmentShader:`varying vec3 tint; void main(){float d=distance(gl_PointCoord,vec2(.5));gl_FragColor=vec4(tint,.77*(1.-smoothstep(.05,.5,d)));}`})
let particles=new T.Points(cloud,cloudMat);reactor.add(particles)
const inside=mesh(reactor,new T.IcosahedronGeometry(.49,2),basic(0xa5ffff))
halo(reactor,0x428bff,0,0,.4,5.6,5.6,1.55)
let paths=[]
for(let i=0;i<5;i++){let c=circle(reactor,1.28+i*.094,.009,i%2?shine:lit);c.rotation.order='ZXY';c.rotation.x=1.1;c.rotation.z=i*.78;paths.push(c)}
const treasure=node(scene)
mesh(treasure,crystal,basic(0xffdd71)).scale.set(.185,.34,.185)
circle(treasure,.39,.016,lit);halo(treasure,0xffae26,0,0,0,1.8,1.8,1.3)
const beams=node(scene),conduit=mesh(beams,new T.CylinderGeometry(.03,.055,1,10),basic(0x8affef,{blending:T.AdditiveBlending,transparent:true}))
function connect(p,q){conduit.position.copy(p).lerp(q,.5);conduit.scale.y=p.distanceTo(q);conduit.quaternion.setFromUnitVectors(new V(0,1,0),q.clone().sub(p).normalize())}
const flash=halo(scene,0x70ffff,0,0,0,4,4)
const ringBlast=circle(scene,1,.04,basic(0x82ffde,{blending:T.AdditiveBlending,transparent:true}))
const decor=node(scene)
for(let i=0;i<6;i++){
let ring=circle(decor,2.84+.06*i,.009,i%2?lit:shine);ring.rotation.order='ZXY';ring.rotation.set(.4+i*.082,0,i*.4)}
let clockFace=node(decor)
for(let i=0;i<60;i++){let a=tau*i/60;box(clockFace,lit,2.66*Math.sin(a),2.66*Math.cos(a),.06,.025,i%5?.089:.24,.03,'box',-a)}
let castleChest=mesh(vault,new T.IcosahedronGeometry(.57,1),shine,0,4.8,-12.3)
const endings=node(scene)
let firefly=mesh(endings,new T.SphereGeometry(.17),basic(0xfff3cf))
halo(endings,0xffba5c,0,0,0,4.8,4.8,1.65);halo(endings,0xffcf6c,0,0,0,19,.21,1.4)
const sunrise=node(scene),meteorGeometry=new T.BufferGeometry(),skyBurst=[],lines=[]
for(let j=0;j<700;j++){
let a=j*2.3999,b=2*rng()-1,v=Math.sqrt(1-b*b),sp=.7+2.4*rng()
let dx=v*Math.cos(a)*sp,dy=v*Math.sin(a)*sp,dz=b*sp
lines.push(dx,dy,dz,dx*.88,dy*.88,dz*.88)}
meteorGeometry.setAttribute('position',new T.Float32BufferAttribute(lines,3))
for(let j=0;j<5;j++){
let m=new T.LineSegments(meteorGeometry,new T.LineBasicMaterial({color:[0x66f6ff,0xffad56,0xfff3a3,0x6affb6,0xde8eff][j],transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
sunrise.add(m);skyBurst.push(m)}
const fissure=node(sunrise)
for(let j=0;j<6;j++){
let w=j*.53,points=[]
for(let k=0;k<=20;k++)points.push(new V((k-10)*.46*Math.cos(w)+rng()*.28,(k-10)*.46*Math.sin(w)+rng()*.3,0))
fissure.add(new T.Line(new T.BufferGeometry().setFromPoints(points),basic(0xff9165,{transparent:true,blending:T.AdditiveBlending})))}
let cinemaStart=0
function endFX(time,level,lift){
let full=level>=.8,mid=level>=.5
let warmth=lift*(full?1:mid?.42:.06)
endings.position.set(-5.7,-2+lift*(full?9:mid?6:3),-18)
endings.scale.setScalar(.77+warmth*1.99)
moonGroup.position.x=1.46+lift*(mid?6:-1.4);moonGroup.position.y=7.25+lift*(mid?4:-3.5)
moonGroup.scale.setScalar(8.87+lift*(mid?-3.5:2.8))
city.position.y=-9+9*lift*(mid?1:.5);city.rotation.z=.19*(1-(mid?lift:0))
asteroids.position.y+=lift*(mid?12:-2)
uni.b.value.set(palettes[phase][1]).lerp(new T.Color(0xba5331),warmth*.65)
uni.c.value.set(palettes[phase][2]).lerp(new T.Color(0x65b3ed),warmth*.73)
scene.fog.color.set(palettes[phase][1]).multiplyScalar(.48).lerp(new T.Color(0xff9977),warmth*.45)
skyline.color.setRGB(.74+warmth,.88+warmth,.85+warmth)
fissure.visible=!mid;fissure.position.set(0,3.45,-5);fissure.scale.setScalar(.35+.57*lift)
fissure.children.forEach((l,i)=>l.material.opacity=.6+.25*Math.sin(t*3+i))
actors[0].arms[1].rotation.x-=full?lift*.86:0
for(let j=0;j<5;j++){let star=skyBurst[j],s=(time-1.1-j*.74)%6
star.visible=mid&&s>=0&&s<2.44&&(full||j%2===0)
if(star.visible){star.position.set((j%2===0?1:-1)*(1.95+.55*j),2.94+Math.sin(j*5)*.84-s*s*.24,-2.1-j*.89)
star.rotation.z=j+.15*s;star.scale.setScalar(.18+Math.sqrt(s)*.67);star.material.opacity=Math.pow(1-s/2.44,1.64)}}
}
const keys=new Set()
let mode=-1,entered=0,picked=-1,success=false,choiceAt=-10,rot=0,spin=0,drag=null,avatarX=0,avatarZ=0,heading=0,auto=false,previous=-2,story=0,chapter=0,goldLane=0
const lane=i=>(i-1.5)*1.96
function total(){let r=state.run;return r?score(r):0}
function align(){
if(!anchor)return
let w=innerWidth,h=innerHeight,r=anchor.getBoundingClientRect()
let unit=mode===3?Math.min(r.height*1.41,r.width*.94):mode===-1||mode===5?Math.min(r.height*1.33,r.width*1.09):Math.min(r.height*(mode===1||mode===4?1.23:1.47),r.width*.98)
if(unit<1)return
cam.setViewOffset(w,unit,w/2-r.left-r.width/2,unit/2-r.top-r.height*.5,w,h)}
function resize(){renderer.setSize(innerWidth,innerHeight);align()}
function moveAvatar(f,x,z,size,yaw,speed,lift=0){
f.root.scale.setScalar(size);f.root.rotation.set(0,yaw,0,'YXZ')
let walk=Math.sin(t*12)*speed
f.root.position.set(x,.03+size*1.86+.064*Math.abs(walk)+lift,z)
f.head.rotation.set(.04*Math.sin(t*1.6),.11*Math.sin(t*1.3),0)
f.body.position.y=-.04+.021*Math.sin(t*2.24)
if(f.cape)f.cape.rotation.x=.1+speed*.54+.07*Math.sin(t*3.1)
for(let j=0;j<2;j++){let s=j?1:-1;f.arms[j].rotation.set(-.14-walk*s*.69,0,s*(.18+.09*speed+.04*Math.sin(t*2)));f.legs[j].rotation.set(walk*s*.79,0,s*.116)}
shadow.position.set(x,.025+lift*.02,z);shadow.scale.setScalar(size*1.48)}
// Home stage: an eclipse behind a suspended basalt stronghold.
const keep=node(scene)
let fortress=true
try{fortress=localStorage.getItem('doom.landscape')!=='city'}catch{}
const eclipse=mesh(keep,new T.PlaneGeometry(38,38),new T.ShaderMaterial({
 uniforms:{time:uni.time},transparent:true,depthWrite:false,
 vertexShader:`varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 p;uniform float time;
 void main(){
 float r=length(p),a=atan(p.y,p.x),d=r-.422;
 float f=sin(a*15.+time*.4+sin(27.*a-time))+sin(a*57.-time*1.5)*.53+sin(a*117.+time*.85)*.24;
 float light=.68+.31*cos(a-2.35);
 float edge=abs(d-.0017*f);
 vec3 c=vec3(.019,.015,.065)+vec3(.19,.057,.067)*pow(min(1.,r/.422),5.);
 if(d>0.)c=vec3(.36,.073,.097)+vec3(.47,.2,.05)*light*exp(-d*12.);
 c+=light*(vec3(1.,.32,.04)*exp(-edge*(48.+f*15.))+vec3(1.,.86,.52)*exp(-edge*175.));
 c=pow(max(c,0.),vec3(2.2))*(1.+2.2*exp(-edge*70.)*light);
 gl_FragColor=vec4(c,1.-smoothstep(.42,1.,r));
 }`
}),0,4.4,-24)
eclipse.material.userData.linear=true
const darkRock=new T.MeshStandardMaterial({color:0x222038,roughness:.78,flatShading:true})
const walls=[],caps=[],windows=[],edges=[],needles=[],chains=[],islands=[]
for(const side of [-1,1]){
 for(let j=0;j<14;j++){
  const z=-6-(j%4)*3.6,x=side*(3.3+j*.89+Math.sin(j*3.7)),y=2.1+Math.sin(j*4.6)*2.25+j*.27
  const r=.6+.44*(j%3),h=7+y
  walls.push([x,y-h/2,z,r,h,r])
  caps.push([x,y+1.4*r,z,r*1.12,r*2.8,r*1.12])
  needles.push([x,y+3*r,z,.035,r*1.7,.035])
  for(let k=0;k<4;k++){
   edges.push([x,y-k*.32*r,z,r*1.09,.064,r*1.09])
   const a=k*pi/2+.38
   walls.push([x+r*.82*Math.cos(a),y-2.25,z+r*.82*Math.sin(a),.16*r,5,.16*r])
  }
  for(let k=0;k<7;k++){
   const a=k*pi/6
   windows.push([x+.97*r*Math.cos(a),y-1.3*r,z+.97*r*Math.sin(a),.054,.72*r,.054])
  }
 }
 for(let i=0;i<30;i++){
  const u=i/29
  chains.push([side*(1.6+4.8*u),.04+2.3*u*u,-1.4-u*4.7,.22,.1,.13,i%2?1.5:0,side*.77,side*.62*u])
 }
 for(let j=0;j<32;j++){
  const a=j*7.13
  islands.push([side*(3.6+j*.36),-3+Math.sin(a)*1.8,-5-j%10,1.14,2.7,1.4,.12,j,.22])
 }
}
batches(new T.CylinderGeometry(1,1.22,1,8),darkRock,walls,keep)
batches(new T.ConeGeometry(1,1,8),darkRock,caps,keep)
batches(new T.CylinderGeometry(1,1,1,8),brass,edges,keep)
batches(cube,lit,needles,keep)
batches(cube,basic(new T.Color(0xff8030).multiplyScalar(3.2)),windows,keep)
batches(new T.TorusGeometry(.87,.19,6,14),brass,chains,keep)
batches(new T.DodecahedronGeometry(1),darkRock,islands,keep)
const dais=node(keep),tiles=[],inlays=[]
for(let i=0;i<56;i++){
 const a=i*tau/56
 tiles.push([1.91*Math.sin(a),.145,1.91*Math.cos(a),.147,.048,1.48,0,a])
 inlays.push([2.47*Math.sin(a),.174,2.47*Math.cos(a),.024,.012,i%7?.15:.72,0,a])
}
batches(cube,darkRock,tiles,dais).receiveShadow=true
batches(cube,basic(new T.Color(0xff9a48).multiplyScalar(2.6)),inlays,dais)
for(const r of [1.15,1.19,2.72,2.84]){
 const line=circle(dais,r,.012,lit);line.rotation.x=pi/2;line.position.y=.18
}
/* ---------- atmosphere of the home stage ---------- */
Cinema.surface(darkRock,{bump:.05,scale:.42,grime:.5,crack:0xff5a1c,glow:1.3})
brass.metalness=.95;brass.roughness=.3;Cinema.surface(brass,{bump:.006,scale:1.6,grime:.35})
const keepEnv=Cinema.stageLight(renderer,[[0,5,-12,13,11,0xff7a35,5],[-9,4,3,4,9,0x5a5cff,2.4],[9,3,4,3,8,0xffb070,2.2],[0,11,2,9,6,0x8a6cff,1.1],[0,3,11,7,3,0xffe8d0,1.1]])
const cityEnv=Cinema.stageLight(renderer,[[0,5,-12,13,9,0x46ffd8,3.2],[-9,4,3,4,9,0x3c8cff,2.2],[9,3,4,3,8,0xffc890,2.2],[0,11,2,9,6,0x5fd0ff,1],[0,3,11,7,3,0xfff0dc,1.2]])
// The sun sits inside the eclipse, so the fighter throws a long shadow towards the viewer.
const eclipseSun=new T.DirectionalLight(0xff9a58,0);eclipseSun.position.set(-1.6,6.4,-11);eclipseSun.target.position.set(0,.6,0);eclipseSun.castShadow=true
Cinema.shadows(eclipseSun,1024);Object.assign(eclipseSun.shadow.camera,{left:-7,right:7,top:7,bottom:-5,near:.5,far:26});eclipseSun.shadow.bias=-.0006;eclipseSun.shadow.normalBias=.03;eclipseSun.shadow.radius=3
scene.add(eclipseSun,eclipseSun.target)
const embers=Cinema.motes({count:420,color:new T.Color(0xff8a34).multiplyScalar(4),size:.03,box:[17,10,17],wind:[.18,.42,.12],floor:-1.5});embers.position.set(0,0,-4);keep.add(embers)
const dust=Cinema.motes({count:160,color:new T.Color(0x9a7cff).multiplyScalar(1.6),size:.022,box:[9,5,8],wind:[-.08,.05,.05],floor:.1});scene.add(dust)
// Polished floor of the dais: a real mirror, broken up by scratches and wet patches.
const mirrorRT=new T.WebGLRenderTarget(512,512,{type:T.HalfFloatType}),mirrorCam=new T.PerspectiveCamera(),mirrorM=new T.Matrix4()
const mirror=new T.Mesh(new T.CircleGeometry(2.7,72),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:mirrorRT.texture},m:{value:mirrorM},nz:{value:Cinema.noise()},k:{value:2.1}},
 vertexShader:`uniform mat4 m;varying vec4 s;varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;s=m*p;gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`varying vec4 s;varying vec3 w;uniform sampler2D map,nz;uniform float k;void main(){vec4 a=texture2D(nz,w.xz*.31),b=texture2D(nz,w.xz*1.7);vec2 u=s.xy/s.w+(vec2(a.r,b.g)-.5)*.018;
 float wet=smoothstep(.36,.62,a.r+b.r*.22-.08),r=length(w.xz);vec3 v=normalize(cameraPosition-w);float f=.16+.84*pow(1.-max(v.y,0.),3.2);
 vec3 c=vec3(0.);for(int i=0;i<5;i++){float o=(float(i)-2.)*mix(.011,.0022,wet);c+=texture2D(map,u+vec2(o*.6,o)).rgb;}c*=.2;
 gl_FragColor=vec4(min(c,vec3(3.))*mix(.5,1.1,wet),min(.86,k*f*mix(.5,1.,wet))*(1.-smoothstep(2.45,2.7,r)));}`}))
mirror.material.userData.linear=true;mirror.rotation.x=-pi/2;mirror.position.y=.1715;mirror.renderOrder=2;scene.add(mirror)
const flipY=new T.Matrix4().makeScale(1,-1,1),plane4=new T.Vector4(),planeQ=new T.Vector4(),planeN=new V(),planeP=new V()
mirrorCam.matrixAutoUpdate=mirrorCam.matrixWorldAutoUpdate=false
function reflect(){
 // The same lens looking up through the floor; everything below the plane is cut by a tilted near plane.
 const h=mirror.position.y;cam.updateMatrixWorld()
 mirrorCam.matrixWorld.set(1,0,0,0, 0,-1,0,2*h, 0,0,1,0, 0,0,0,1).multiply(cam.matrixWorld).multiply(flipY)
 mirrorCam.matrixWorldInverse.copy(mirrorCam.matrixWorld).invert()
 const p=mirrorCam.projectionMatrix.copy(flipY).multiply(cam.projectionMatrix).multiply(flipY),e=p.elements
 mirrorM.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1).multiply(p).multiply(mirrorCam.matrixWorldInverse)
 planeN.set(0,1,0).transformDirection(mirrorCam.matrixWorldInverse);planeP.set(0,h,0).applyMatrix4(mirrorCam.matrixWorldInverse)
 plane4.set(planeN.x,planeN.y,planeN.z,-planeP.dot(planeN))
 planeQ.set((Math.sign(plane4.x)+e[8])/e[0],(Math.sign(plane4.y)+e[9])/e[5],-1,(1+e[10])/e[14]);plane4.multiplyScalar(2/plane4.dot(planeQ))
 e[2]=plane4.x;e[6]=plane4.y;e[10]=plane4.z+1;e[14]=plane4.w
 mirrorCam.projectionMatrixInverse.copy(p).invert()
 const auto=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;mirror.visible=embers.visible=dust.visible=false
 renderer.setRenderTarget(mirrorRT);renderer.render(scene,mirrorCam);renderer.setRenderTarget(null)
 mirror.visible=embers.visible=dust.visible=true;renderer.shadowMap.autoUpdate=auto
}
const stageFog={density:.03,falloff:.75,base:-.4,far:34,ambient:.1,color:0x9a4cff,sun:eclipseSun,sunColor:0xff8038,sunPower:.55}
const bolt3={v:0,again:0,next:5},eclipseAt=new V(0,4.4,-24),handGlow={at:new V(),color:0x6bedff,power:0},look3={x:0,y:0}
const stormLight=new T.DirectionalLight(0xa9b6ff,0);stormLight.position.set(-9,8,-6);scene.add(stormLight)
addEventListener('pointermove',e=>{look3.tx=e.clientX/innerWidth-.5;look3.ty=e.clientY/innerHeight-.5},{passive:true})
function present(real){
 air.play(sound&&mode===-1&&!document.body.dataset.listening?'home':null)
 const home=mode===-1||mode===5,active=mode===-1&&fortress
 // Distant storm behind the stronghold.
 if(active&&!state.quiet){bolt3.next-=real;if(bolt3.next<0){bolt3.v=1;bolt3.again=.15;bolt3.next=7+Math.random()*9;stormLight.position.x=Math.random()<.5?-9:9;air.thunder(.7+Math.random(),.22)}
  if(bolt3.again>0&&(bolt3.again-=real)<=0)bolt3.v=.8;bolt3.v*=Math.exp(-real*6)}else bolt3.v=0
 stormLight.intensity=bolt3.v*5;stormLight.visible=active
 if(!home){cine.render(scene,cam,{film:false,ao:.45,bloom:.42,threshold:.85,contrast:.1,saturation:1.04,vignette:.4,grain:.022,fog:{color:uni.a.value,ambient:.035,density:.02,falloff:.5,base:-.5,far:40}});return}
 if(cine.quality>0)reflect();else mirror.visible=false
 handGlow.at.copy(flare.position);handGlow.power=flash.visible?.035:0
 stageFog.color=active?0xa050ff:0x2fa89a;stageFog.sunPower=active?.55:.25;stageFog.sunColor=active?0xff8038:0x8affea;stageFog.ambient=(active?.1:.07)*(1+bolt3.v*3)
 cine.render(scene,cam,{ao:.5,exposure:1.08,bloom:.62,threshold:1,contrast:.16,saturation:1.05,vignette:.42,grain:.026,shadows:0x04020c,highlights:0x080400,glows:[handGlow],fog:stageFog,rays:active&&{at:eclipseAt,color:0xff8a48,power:.85}})
}
function landscape(){
 const home=mode===-1||mode===5,active=mode===-1&&fortress
 keep.visible=active
 scene.environment=home?(active?keepEnv:cityEnv):null
 mirror.visible=dust.visible=home
 eclipseSun.intensity=home?(active?5:1.5):0;eclipseSun.color.set(active?0xff9250:0x9affea);eclipseSun.castShadow=home;eclipseSun.visible=home
 shadow.material.opacity=home?0:.62;mirror.material.uniforms.k.value=active?2.1:1.5
 keyLight.intensity=home?(active?3.1:3):3.5;rim.intensity=home?3.2:5;fill.intensity=home?.95:1.28
 plinth.receiveShadow=home
 if(!active)return
 city.visible=moonGroup.visible=decor.visible=false
 uni.a.value.set(0xff9462);uni.b.value.set(0x432966);uni.c.value.set(0x070b23)
 shine.color.set(0xff9452);rim.color.set(0xff8752)
 scene.fog.color.set(0x4a2645);scene.fog.density=.044
}
function changeLandscape(){
 fortress=!fortress
 try{localStorage.setItem('doom.landscape',fortress?'keep':'city')}catch{}
 sync()
}
function sync(){
anchor=document.querySelector('.stage');keys.clear();drag=null;action=null

canvas.style.opacity=anchor?'1':'.14'
if(!dueling())window.duel?.leave()
window.duel?.selectPreview(state.hero,(page==='home'||page==='ending')&&anchor&&fighting()?scene:null)
if(!anchor||!fighting())return
let old=mode;mode=page==='home'?-1:page==='ending'?5:zone(at)
let changed=mode!==old||previous!==at
if(changed||mode===5){entered=t;avatarX=0;avatarZ=0;heading=0;spin=rot=0;goldLane=(at*3+1)%4;jumped=failedAt=-2;hurdlePassed=false}
if(old!==mode)chapter=performance.now()
previous=at;picked=-1;choiceAt=-10;auto=false
if(page==='test'&&!active()){
let r=state.run;picked=Math.max(0,r.order[r.i].indexOf(r.answers[r.i]));success=r.answers[r.i]===0;choiceAt=t-2}
phase=mode===-1?0:mode===5?(score(finalData)>=finalData.ids.length*.8?4:score(finalData)>=finalData.ids.length*.5?0:3):mode
let [a,b,c]=palettes[phase];document.body.style.setProperty('--glow',a)
uni.a.value.set(a);uni.b.value.set(b);uni.c.value.set(c);shine.color.set(a);rim.color.set(a);corona.material.color.set(a);scene.fog.color.set(b).multiplyScalar(.44)
sunrise.visible=mode===5;if(mode===5)cinemaStart=performance.now()
loadActors();actors[1].root.visible=shadows[1].visible=mode===3
actors[0].root.visible=shadow.visible=mode!==1&&mode!==4
actors[0].root.rotation.set(0,0,0)
pit.visible=mode===3||mode===-1||mode===5
portal.visible=mode===3||mode===4;reactor.visible=mode===1||mode===4;answers.visible=[0,1,2,4].includes(mode)
road.visible=mode===0;city.visible=[-1,0,3,5].includes(mode);vault.visible=mode===2
moonGroup.visible=mode!==2;decor.visible=mode===-1||mode===5
asteroids.visible=mode!==2;endings.visible=mode===5
hurdle.visible=treasure.visible=beams.visible=flash.visible=ringBlast.visible=false
if(mode!==3)for(let m of [energy,bolt,blast,barrier,wave,ripple,ripple2,flecks,glow])m.visible=false
scene.fog.density=.019
landscape()
const switcher=app.querySelector('.landscape')
if(switcher){
 if(!app.querySelector('.gfx'))switcher.insertAdjacentHTML('afterend',Cinema.picker())
 switcher.textContent=fortress?'☾  Tutulma qalası  ⇄':'◈  Gecə şəhəri  ⇄'
 switcher.onclick=changeLandscape
}
flare.intensity=0;cam.rotation.set(0,0,0)
align()
if(!frameId){last=performance.now();frameId=requestAnimationFrame(frame)}}
function aim(idx){if(mode===1||mode===4)spin=-idx*pi/2
if(mode===2)auto=true}
function respond(j,ok){picked=j;success=ok;choiceAt=t;auto=false
if(mode===1||mode===4)spin=-j*pi/2
if(ok)chime([392,494,659],.11);else chime([196,146],.16)}

function spinCore(dt){
rot+=Math.atan2(Math.sin(spin-rot),Math.cos(spin-rot))*Math.min(1,dt*8)
let elapsed=t-choiceAt,u=selectedTime(),pulse=Math.sin(pi*u)
reactor.position.set(0,1.52,-.4);reactor.scale.setScalar(mode===4?.84:1)
particles.rotation.set(t*.12,t*.25,0);inside.rotation.y=t
inside.scale.setScalar(.57+.25*Math.sin(t*1.8)+total()*.013)
cloudMat.uniforms.surge.value=pulse*.45;cloudMat.uniforms.strength.value=total()/40
paths.forEach((m,j)=>{m.rotation.z=t*(j%2?.19:-.19)+j*.78;m.rotation.x=1.22+Math.sin(t*.7+j)*.25})
cam.position.set(.25*Math.sin(t*.36),1.58,7.25-.52*pulse)
cam.lookAt(0,1.52,0)
let target=focusChoice>=0?focusChoice:0
if(mode===1&&active()){
let targetRot=-goldLane*pi/2
if(Math.cos(rot-targetRot)>.996&&focusChoice===goldLane)collect()}
}
function selectedTime(){return picked<0?0:sat((t-choiceAt)/1.24)}
function moveThrough(dt){
let u=selectedTime(),cityPath=mode===0,prevX=avatarX,prevZ=avatarZ
let x=focusChoice<0?0:lane(focusChoice)
if(picked>=0){
avatarX+=(lane(picked)-avatarX)*Math.min(dt*10,1)
avatarZ+=((-4.65*smoother(u)-.3*u)-avatarZ)*Math.min(1,dt*16)
}else if(cityPath||auto){
avatarX+=(x-avatarX)*Math.min(1,dt*8)
if(auto)avatarZ+=(-2.38-avatarZ)*Math.min(1,dt*5)
}else{
let dx=(+keys.has('d')-keys.has('a'))+(drag?.dx||0),dz=(+keys.has('s')-keys.has('w'))+(drag?.dz||0)
let mag=Math.max(1,Math.hypot(dx,dz))
avatarX=T.MathUtils.clamp(avatarX+dx*dt*4.72/mag,-4.08,4.08)
avatarZ=T.MathUtils.clamp(avatarZ+dz*dt*4.72/mag,-3.98,2.63)
if(dx||dz){let candidate=T.MathUtils.clamp(Math.floor(avatarX/1.96+2),0,3);if(focusChoice!==candidate)choose(candidate)}
}
let speed=Math.min(1,Math.hypot(avatarX-prevX,avatarZ-prevZ)/Math.max(.001,dt)/2.4)
let theta=cityPath?pi-(avatarX-prevX)*1.7:speed>.05?Math.atan2(avatarX-prevX,avatarZ-prevZ):pi
heading+=Math.atan2(Math.sin(theta-heading),Math.cos(theta-heading))*Math.min(1,dt*12)
let progress=smoother(u),runSpeed=cityPath?1-progress:speed
moveAvatar(actors[0],avatarX,avatarZ,.414,heading,runSpeed,cityPath?.1*Math.abs(Math.sin(t*12))*runSpeed:0)
let high=sat((t-jumped)/.71),height=4*high*(1-high)*1.21
if(cityPath&&picked<0){
let f=actors[0];f.root.position.y+=height;f.legs[0].rotation.x+=height*.82;f.arms[1].rotation.z+=height*.7;shadow.scale.multiplyScalar(1-height*.25)
if(t-failedAt<.41){f.root.rotation.z=.19*Math.sin((t-failedAt)*16);flare.position.set(avatarX,1,1);flare.color.set(0xff4316);flare.intensity=8*(1-(t-failedAt)/.41)}else flare.intensity=0}
if(picked>=0&&u>.9){let shrink=1-smoother((u-.90)*10);actors[0].root.scale.multiplyScalar(shrink);shadow.scale.multiplyScalar(shrink)}
let cx=avatarX*.21*(1-progress)+avatarX*progress*.68
let cz=cityPath?6.12:6.54+Math.min(1,Math.max(-.8,avatarZ*.27))
cam.position.set(cx,(cityPath?2.43:2.36)+.025*runSpeed*Math.sin(t*12),cz-2.22*progress)
cam.lookAt(cx*.69,1.05+progress*.29,-3)
let d=(t-entered)*3.75
hurdle.visible=cityPath&&picked<0&&active()&&!state.run.gems.includes(at)
if(hurdle.visible){
hurdle.position.z=-4.3+(d+1)%10
if(hurdle.position.z<-2)hurdlePassed=false
if(hurdle.position.z>=0&&!hurdlePassed){
hurdlePassed=true
if(height>.39){collect();treasure.visible=hurdle.visible=false}
else{failedAt=t;tone(93)}
}}
if(cityPath){road.position.z=d%3.2;city.position.z=6+6*Math.sin(d*.13)
let restored=total()/10
city.rotation.z=(1-restored)*.075*Math.sin(t*.67);city.position.y=-2+restored*2;skyline.color.multiplyScalar(.75+restored*.54)}
castleChest.rotation.y=t
if(!treasure.visible)return
let gx=lane(goldLane),gz=cityPath?-4.7+(d+5)%10:-.88
treasure.position.set(gx,.77+.12*Math.sin(t*2.6),gz)
if(Math.hypot(avatarX-gx,avatarZ-gz)<.89){collect();treasure.visible=false}
}
function gateMotion(){
let u=selectedTime(),orbital=mode===1||mode===4
gates.forEach((g,j)=>{
let mark=j===picked,hot=focusChoice===j,chosen=mark||hot,angle=j*pi/2+rot
let color=mark?(success?0x66ff9e:0xff595c):portalColors[j]
g.ink.color.set(color);g.gem.material.emissive.set(color);g.cage.material.color.set(color)
g.swirl.visible=mode===0;g.sculpt.visible=orbital
if(mode===2){doors[j].forEach((door,k)=>door.rotation.y=(k?1:-1)*(mark?1.47*smoother(u*1.95):hot?.25:0));g.aura.material.opacity=.31}
g.runes.rotation.z=t*(chosen?1.26:.43);g.sculpt.rotation.y=t*1.38+j
let x=orbital?Math.sin(angle)*2.33:lane(j),y=orbital?1.52-1.82*Math.cos(angle):1.55,z=orbital?.16+.31*Math.cos(angle):-4.16
let radius=orbital?.79:.93
g.group.position.set(x,y,z);g.group.scale.set(radius,orbital?radius:1.44,radius)
g.aura.material.color.set(color);g.aura.material.opacity=chosen?.93:.42
g.foot.visible=!orbital;g.sigil.visible=mode===0
g.foot.material.color.set(color);g.sigil.material.color.set(color)
let size=chosen?.98:.81
g.marker.scale.set(size,orbital?size:size*.646,1)
g.marker.position.set(0,orbital?0:mode===2?.23:.14,orbital?.14:.18)
if(picked>=0&&!mark){g.marker.material.opacity=.48;g.aura.material.opacity=.1}
else g.marker.material.opacity=1
g.marker.visible=true
if(orbital&&treasure.visible&&j===goldLane)treasure.position.set(x+.55,y+.54,z+.23)
})
if(picked>=0){let g=gates[picked],f=Math.sin(pi*u)
flare.position.copy(g.group.position);flare.position.z+=1;flare.intensity=f*22
flash.position.copy(g.group.position);flash.position.z+=.35;flash.scale.setScalar(7*f)
flash.visible=ringBlast.visible=f>.01
flash.material.color.set(success?0x66ffba:0xff6039);flare.color.copy(flash.material.color);ringBlast.material.color.copy(flash.material.color)
ringBlast.position.copy(flash.position);ringBlast.scale.setScalar(.1+3.7*u);ringBlast.material.opacity=1-u
beams.visible=orbital&&u<1
if(beams.visible){connect(g.group.position,reactor.position);conduit.material.color.copy(flash.material.color)}
}}
function showcase(now,dt){
let final=mode===5,age=(now-cinemaStart)/1000,tier=final?score(finalData)/finalData.ids.length:1
let lift=final?smoother(age/4.5):0
let turn=final?pi*(1-smoother((age-1)/3)):.14+.16*Math.sin(t*.51)+rot
moveAvatar(actors[0],0,0,.663,turn,0,.16)
if(!final){
 const beat=t*2.1+state.hero*.42,stance=actors[0]
 stance.root.position.x=.18*Math.sin(beat)
 stance.root.position.y+=.085*Math.pow(Math.cos(beat),2)
 stance.body.rotation.y=.15*Math.sin(beat)
 stance.legs.forEach((leg,i)=>leg.rotation.x=.19*Math.cos(beat+i*pi))
 stance.arms[0].rotation.x-=.28+.22*Math.sin(beat)
}
if(actors[0].shield){actors[0].shield.rotation.set(.22,-.28,.025*Math.sin(t));actors[0].arms[0].rotation.x=-.22}
actors[0].arms[1].rotation.x=-.7-.16*Math.sin(t*2)-lift
shadow.position.y=.181;sigils.rotation.y=t*.16
if(keep.visible){
 dais.rotation.y=t*.045
 eclipse.rotation.z=t*.012
}
let f=actors[0],hand=new V(0,-1.34,.14);f.arms[1].localToWorld(hand)
flash.visible=true;flash.material.color.set(state.hero===3?0x8ccaff:0x6bedff);flash.position.copy(hand);flash.scale.setScalar(.93+.18*Math.sin(t*3.3))
{
 // The final also shows the fighter picked on the home screen, not the generic stand-in.
 const imported=duel.posePreview(t,dt,turn)
 const busy=duel.previewBusy(),note=anchor.querySelector('.duelLoad')
 f.root.visible=flash.visible=!imported&&!busy
 if(busy&&!note)anchor.innerHTML='<span class="duelLoad" role="status">Model yüklənir…</span>'
 else if(!busy&&note)note.remove()
}
flare.color.copy(flash.material.color);flare.position.copy(hand).add(new V(.1,0,.38));flare.intensity=1.45+.44*Math.sin(t*3.3)
cam.position.set(final?Math.sin(age*.97)*2.8*(1-lift):.21*Math.sin(t*.34),final?2.1+1.25*(1-lift):1.68,final?8.6-lift*3.34:5.45+.09*Math.sin(t*.38))
if(!final&&!state.quiet){look3.x+=((look3.tx||0)-look3.x)*Math.min(1,dt*2.5);look3.y+=((look3.ty||0)-look3.y)*Math.min(1,dt*2.5);cam.position.x+=look3.x*.7;cam.position.y-=look3.y*.32}
cam.lookAt(0,1.46,0)
decor.position.set(0,1.61,-1.4);decor.rotation.z=t*.04
if(final)endFX(age,tier,lift)
}
function frame(now){
frameId=0;if(!anchor||!fighting()){air.stop();return}
frameId=requestAnimationFrame(frame);if(now-last<12)return
const real=(now-last)/1000;Cinema.time.value+=Math.min(real,.1);if(cine.pace(real))resize()
if(dueling()||isScene())air.stop()
if(dueling()){duel.render(now,anchor);last=now;return}
if(isScene()){window.mission.render(now,anchor);last=now;return}
let dt=Math.min(.105,(now-last)/1000);last=now;t+=dt;uni.time.value=t
let age=(now-chapter)/1000
treasure.visible=active()&&mode>=0&&mode<3&&!state.run.gems.includes(at)
treasure.rotation.y=t*2;treasure.rotation.z=.15*Math.sin(t*1.82)
skyline.color.set(0xdce6f6);city.rotation.z=0;city.position.set(0,0,0)
moonGroup.position.set(mode===0?0:mode===1?-14:mode===3?9:1.46,mode===0?8.1:7.25,-24)
moonGroup.scale.setScalar(mode===1?6.35:mode===3?7.4:mode===4?9.8:8.87)
moon.rotation.y=t*.021;orbits.rotation.z=.21+.17*Math.sin(t*.14)
portal.position.set(mode===3?-4.3:0,mode===3?4.8:1.48,-9)
portal.scale.setScalar(mode===3?1.46:1.61);dial.rotation.z=t*.058;core.rotation.z=t*.21;orb.rotation.y=t
asteroids.rotation.z=Math.sin(t*.1)*.132;asteroids.position.y=Math.sin(t*.5)*.38
stars.rotation.z=.02*t;ashes.position.y=.8*Math.sin(t*.32)
ashes.position.x=Math.sin(t*.38);ashes.material.color.set(mode===1?0x73eaff:0xffcb78)
cam.rotation.z=0;if(mode===3){animateBattle(now)}
else if(mode===-1||mode===5)showcase(now,dt)
else{
if(mode===0||mode===2)moveThrough(dt)
else spinCore(dt)
gateMotion()
}
if(age<2.6&&mode>=0&&mode<5){let m=(1-smoother(age/2.6));cam.position.z+=m*4.4;cam.position.y+=m*1.36;cam.rotation.z=m*.09}
present(Math.min(real,.1))}

function findGate(e){
let nearest=1e9,found=-1
for(let j=0;j<4;j++){
let pos=gates[j].group.getWorldPosition(new V()).project(cam)
let x=(1+pos.x)*innerWidth*.5,y=(1-pos.y)*innerHeight*.5
let r=anchor.getBoundingClientRect()
let d=Math.hypot((e.clientX-x)/(r.width*.11),(e.clientY-y)/(r.height*(mode===0||mode===2?.24:.19)))
if(d<1.16&&d<nearest){nearest=d;found=j}}
return found}
app.addEventListener('pointerdown',e=>{
if(dueling()||isScene()||typing()||!anchor||e.target!==anchor||mode===3||!fighting())return
anchor.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,rot:mode===-1?rot:spin,dx:0,dz:0,dist:0,prev:focusChoice}
})
app.addEventListener('pointermove',e=>{
if(!drag)return
let dx=e.clientX-drag.x,dy=e.clientY-drag.y
drag.dist=Math.max(drag.dist,Math.hypot(dx,dy))
if(mode===-1){rot=drag.rot+dx*.015;return}
if(!active()||drag.dist<7)return
if(mode===2){auto=false;drag.dx=T.MathUtils.clamp(dx/41,-1,1);drag.dz=T.MathUtils.clamp(dy/41,-1,1)}
else if(mode===0){let r=anchor.getBoundingClientRect();choose(T.MathUtils.clamp(Math.floor((e.clientX-r.x)/r.width*4),0,3))}
else{spin=drag.rot+dx*.014;choose((-Math.round(spin/(pi/2))%4+4)%4)}
})
app.addEventListener('pointerup',e=>{
if(!drag)return;let tap=drag.dist<7;drag=null
if(!active()||!fighting()||mode===3)return
if(tap){let j=findGate(e);if(j>=0)answer(j)}
else if(mode===1||mode===4)aim(focusChoice)
})
app.addEventListener('pointercancel',()=>drag=null)
addEventListener('keydown',e=>{
let k=e.key.toLowerCase()
if(!dueling()&&!typing()&&!isScene()&&active()&&mode===2&&fighting()&&['a','s','w','d'].includes(k)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
keys.add(k);auto=false;e.preventDefault()}})
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
addEventListener('blur',()=>{keys.clear();drag=null})
addEventListener('resize',resize);addEventListener('scroll',align);new ResizeObserver(align).observe(app)
window.duel=createDuel(T,renderer,cine)
window.mission=createMission(T,renderer,{build,node,box},cine)
window.journey={sync,strike,aim,respond,jump};resize();sync()
})()
