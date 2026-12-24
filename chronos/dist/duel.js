// Local GLBs share the quiz renderer. No model is loaded until a duel starts.
function createDuel(T,renderer,cine){
 const files=[
 'victor_von_doom','thor_textured_no_rig','invisible_womantexturedrigged','captain_america',
 'winter_soldierfreetexturedrigged','shuriblack_panther_texturedrigged','ant_man_fortnite_skin',
 null,'namor_ucm','the_thing_mcu','shang-chi','yelena_belovatexturedrigged','hank_mccoy_-_beast',
 'hulk_rigged_with_animation',null,'human_torchtexturedrigged','red_guardian',null,null,
 'loki_textured_rigged','professor_x','magneto_avengers_doomsday_low_poly','kurt_wagner_-_nightcrawler',
 'mystique','scott_summers_-_cyclops','remy_le_beau_-_gambit','mr_fantastic_mcu',
 'falcon_textured_rigged','black_panther_-_marvel_rivals_-_animated','haazareth_three_avengers_doomsday_low_poly',
 'ruined_tower','gothic_tower_at_dusk','ruined_city_free_5','hell_arena','spaceship_-_evil_gravity']
 const names={13:'Hulk',27:'Falcon',28:'Black Panther',29:'Haazareth'}
 const title=id=>names[id]||roster[id][0]
 const pi=Math.PI,tau=pi*2,V=T.Vector3,Q=T.Quaternion
 const {sin,cos}=Math,clamp=x=>Math.max(0,Math.min(1,x))
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.05,130)
 const loader=new T.GLTFLoader()
 // Older exports store the base colour in KHR_materials_pbrSpecularGlossiness.
 loader.register(parser=>({name:'LocalLegacyDiffuse',beforeRoot(){
  for(const mat of parser.json.materials||[]){
   const old=mat.extensions?.KHR_materials_pbrSpecularGlossiness
   if(old)mat.pbrMetallicRoughness={baseColorTexture:old.diffuseTexture,baseColorFactor:old.diffuseFactor,metallicFactor:0,roughnessFactor:.74}
  }
 }}))
 const hidden={33:[4],27:[6,9,10],19:[6,12,14],23:[4],10:[10],4:[10,11],11:[6,8,10,12,14,16,18,26,28,30,32]}
 // Each GLB is downloaded and parsed once; every actor is a clone that shares its geometry, materials and textures.
 // Before, each arena enemy re-parsed its file and re-uploaded the textures, which froze the game on every spawn.
 const cache=new Map(),shared=new WeakSet()
 function source(id){
  if(!cache.has(id))cache.set(id,loader.loadAsync('models/'+files[id]+'.glb').then(gltf=>{
   gltf.scene.traverse(o=>{if(!o.isMesh)return;shared.add(o.geometry);for(const m of [].concat(o.material)){shared.add(m);for(const v of Object.values(m))if(v?.isTexture)shared.add(v)}})
   return gltf
  }).catch(err=>{cache.delete(id);throw err}))
  return cache.get(id)
 }
 function preload(id){if(files[id])source(id).catch(()=>{})}
 // Clone with skeletons rebound to the cloned bones (what SkeletonUtils.clone does).
 function cloneModel(src){
  const copy=src.clone(),from=new Map(),to=new Map()
  ;(function walk(a,b){from.set(b,a);to.set(a,b);a.children.forEach((c,i)=>walk(c,b.children[i]))})(src,copy)
  copy.traverse(o=>{
   if(!o.isSkinnedMesh)return
   const orig=from.get(o)
   o.skeleton=orig.skeleton.clone();o.bindMatrix.copy(orig.bindMatrix)
   o.skeleton.bones=orig.skeleton.bones.map(b=>to.get(b))
   o.bind(o.skeleton,o.bindMatrix)
  })
  return copy
 }
 // Frees what belongs to one actor only; the cached originals stay for the next clone.
 function dispose(root){
  const textures=new Set()
  root.traverse(o=>{
   if(!o.isMesh)return
   if(!shared.has(o.geometry))o.geometry.dispose()
   for(const m of [].concat(o.material)){
    if(shared.has(m))continue
    for(const value of Object.values(m))if(value?.isTexture&&!shared.has(value))textures.add(value)
    m.dispose()
   }
   o.skeleton?.dispose()
  })
  for(const texture of textures){texture.dispose();texture.image?.close?.()}
 }
 // The Thor file leaves the hammer on the floor beside an open hand. Close the fingers and seat the handle in them.
 const palm={x:.727,y:1.27,dx:.55,dy:-.835,t:.035,h:.03}
 function holdHammer(geo,part){
  const P=geo.attributes.position,N=geo.attributes.normal,{x,y,dx,dy,t:t0,h:h0}=palm
  // t runs along the fingers, h points out of the palm.
  const put=(attr,i,t,h,z,ox,oy)=>attr.setXYZ(i,ox+t*dx+h*dy,oy+t*dy-h*dx,z)
  if(part==='hand')for(let i=0;i<P.count;i++){
   const px=P.getX(i)-x,py=P.getY(i)-y
   if(P.getX(i)<.6||P.getY(i)>1.45)continue
   const t=px*dx+py*dy,h=px*dy-py*dx
   if(t<t0||h>.035)continue
   const a=(t-t0)/.06,r=h0-h
   put(P,i,t0+r*sin(a),h0-r*cos(a),P.getZ(i),x,y)
   const nx=N.getX(i),ny=N.getY(i),nt=nx*dx+ny*dy,nh=nx*dy-ny*dx
   put(N,i,nt*cos(a)-nh*sin(a),nt*sin(a)+nh*cos(a),N.getZ(i),0,0)
  }else{
   const box=new T.Box3().setFromBufferAttribute(P),grip=.47,end=.34
   const cx=(box.min.x+box.max.x)/2,cz=(box.min.z+box.max.z)/2
   for(let i=0;i<P.count;i++){
    const along=P.getY(i)-grip,w=P.getZ(i)-cz
    let z=along,t=-w,nz=N.getY(i),nt=-N.getZ(i)
    // The leather strap hangs down behind the fist.
    const slack=end-P.getY(i)
    if(slack>0){
     const a=Math.min(slack/.09,pi/2),rest=Math.max(0,slack-.09*pi/2),r=.09+w
     z=end-grip-r*sin(a);t=.09-r*cos(a)+rest
     const q=nz;nz=q*cos(a)-nt*-sin(a);nt=nt*cos(a)-q*sin(a)
    }
    const h=P.getX(i)-cx,nh=N.getX(i)
    put(P,i,t0+t,h0+h,z,x,y);put(N,i,nt,nh,nz,0,0)
   }
  }
 }
 // Add arm joints to the rigid, front-facing figurines. Work in normalized coordinates.
 function articulate(root,id){
  const arms=[]
  if(![1,3,12,22,24,25].includes(id))return arms
  root.updateMatrixWorld(true)
  const pieces=[]
  root.traverse(o=>{if(o.isMesh)pieces.push(o)})
  const width=id===12?.34:id===1?.29:.24
  for(const o of pieces){
   const geo=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(!shared.has(o.geometry))o.geometry.dispose()
   const part=id!==1?'':({'07___Default':'hammer',eyeball_l:'hand',eyeball_r:'cape'}[o.material.name]||'')
   if(part==='hammer'||part==='hand')holdHammer(geo,part)
   const indices=[],weights=[],v=new V()
   for(let i=0;i<geo.attributes.position.count;i++){
    v.fromBufferAttribute(geo.attributes.position,i)
    // Gambit's file has a loose fragment floating in front of him; collapse it.
    if(id===25&&v.z>.55&&Math.abs(v.x)<.3){geo.attributes.position.setXYZ(i,0,1.3,0);v.set(0,1.3,0)}
    const weight=part==='cape'?0:part==='hammer'?1:clamp((Math.abs(v.x)-width+.035)/.16)*clamp((1.84-v.y)/.14)*Math.max(clamp((v.y-.95)/.12),clamp((Math.abs(v.x)-.44)/.06))
    indices.push(0,v.x>0?1:2,0,0);weights.push(1-weight,weight,0,0)
   }
   geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4))
   geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
   const skin=new T.SkinnedMesh(geo,o.material)
   const base=new T.Bone(),bones=[base]
   for(const side of [1,-1]){
    const bone=new T.Bone()
    bone.position.set(side*width,1.61,0)
    base.add(bone);bones.push(bone);arms.push({bone,side,rest:bone.quaternion.clone(),synthetic:true})
   }
   skin.add(base);skin.bind(new T.Skeleton(bones))
   o.removeFromParent();root.add(skin)
  }
  return arms
 }
 // Find both arms of a rig and lower them from the bind pose to the sides of the body.
 function relaxArms(root,model,id){
  const found=[]
  const skip=/twist|roll|end|vol|helper|ik_|fx|socket/
  const label=bone=>bone.name.toLowerCase().replaceAll(' ','_')
  const child=(bone,test)=>{
   let hit=null
   bone.traverse(o=>{if(!hit&&o!==bone&&o.isBone&&test.test(label(o))&&!skip.test(label(o)))hit=o})
   return hit
  }
  root.updateMatrixWorld(true)
  model.traverse(bone=>{
   const n=label(bone)
   if(!bone.isBone||skip.test(n)||!/upper_?arm|leftarm|rightarm/.test(n))return
   if(found.some(arm=>{let p=bone.parent;while(p&&p!==arm.bone)p=p.parent;return p}))return
   const side=/left|(^|_)l(_|$)|lupper/.test(n)?1:-1
   found.push({bone,side,fore:child(bone,/fore_?arm|lower_?arm/),hand:child(bone,/hand/)})
  })
  // Doom, Professor X and the Haazareth already have a deliberate pose.
  const posed=[0,20,29].includes(id)
  const aim=(bone,tip,target)=>{
   root.updateMatrixWorld(true)
   const from=tip.getWorldPosition(new V()).sub(bone.getWorldPosition(new V())).normalize()
   const turn=new Q().setFromUnitVectors(from,target.normalize())
   const parent=bone.parent.getWorldQuaternion(new Q())
   bone.quaternion.premultiply(parent).premultiply(turn).premultiply(parent.invert())
  }
  const out=({9:.42,16:.36,21:.5,8:.34,5:.34})[id]||.25
  if(!posed)for(const {bone,fore,hand,side} of found){
   if(!fore||!hand)continue
   aim(bone,fore,new V(side*out,-1,-.04))
   aim(fore,hand,new V(side*out*.55,-1,.3))
  }
  root.updateMatrixWorld(true)
  return found.map(({bone,side})=>({bone,side,posed,rest:bone.quaternion.clone()}))
 }
 function prepare(gltf,id){
  const model=gltf.scene,root=new T.Group(),pivot=new T.Group()
  root.add(pivot);pivot.add(model)
  const omit=[]
  model.traverse(o=>{
   if(!o.isMesh)return
   if(hidden[id]?.includes(+o.name.split('_')[1]))omit.push(o)
   o.frustumCulled=false;o.castShadow=true
   const mat=o.material
   if(mat.metalness>.6)mat.metalness=.38
   if(id===33){mat.roughness=1;mat.metalness=0;mat.emissiveMap=mat.map;mat.emissive.set(0xffffff);mat.emissiveIntensity=.6}
   if(id===34){
    // The hull texture is almost black; lift it so the shape stays readable.
    mat.metalnessMap=null;mat.emissiveIntensity=1.4
    mat.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=diffuseColor.rgb*1.5+vec3(.12,.14,.2);')}
   }
  })
  for(const o of omit)o.removeFromParent()
  const mixer=new T.AnimationMixer(model)
  const animation=id===28?gltf.animations.find(a=>a.name==='Idle_C'):id===13?gltf.animations[0]:id===23?gltf.animations.find(a=>a.name==='Action'):null
  if(animation){mixer.clipAction(animation).play();mixer.update(0)}
  pivot.rotation.y=id===21||id===29?pi:id===16?pi/2:0
  root.updateMatrixWorld(true)
  const bounds=new T.Box3().setFromObject(model,true),size=bounds.getSize(new V()),center=bounds.getCenter(new V())
  const height=id>=30?[10,12,12,40.2,4.41][id-30]:id===13||id===9?2.46:id===17?1.96:id===27?1.94:2.2
  const scale=height/size.y
  pivot.scale.setScalar(scale)
  pivot.position.set(-center.x,-bounds.min.y,-center.z).multiplyScalar(scale)
  // The loose hammer widens the bounds, so the body itself sits off centre.
  if(id===1)pivot.position.x+=.127
  else if([22,25].includes(id)){
   // Same for a sword or a staff: centre on the head instead.
   root.updateMatrixWorld(true)
   let low=9,high=-9
   const v=new V()
   model.traverse(o=>{
    if(!o.isMesh)return
    for(let i=0;i<o.geometry.attributes.position.count;i++){
     v.fromBufferAttribute(o.geometry.attributes.position,i).applyMatrix4(o.matrixWorld)
     if(v.y>height*.95){low=Math.min(low,v.x);high=Math.max(high,v.x)}
    }
   })
   pivot.position.x-=(low+high)/2
  }
  const arms=articulate(root,id)
  if(!animation)arms.push(...relaxArms(root,model,id))
  const sprint=id===28?mixer.clipAction(gltf.animations.find(a=>a.name==='Run_Fwd_C')).setEffectiveWeight(0).play():null
  return {root,id,arms,mixer,animation,model,omit,sprint}
 }
 function animateArms(actor,time,power){
  const parentQ=new Q(),rot=new Q()
  // Arm angles are relative to the fighter, whichever way it faces.
  const facing=actor.root.getWorldQuaternion(new Q()).invert()
  for(const {bone,rest,side,synthetic,posed} of actor.arms){
   const reach=side===1?power:power*.24
   const beat=time*2.65+actor.id*.81
   const guard=posed?0:.06+.07*sin(beat+side)
   const swing=guard*(1-power)+reach*1.32
   const drop=posed?0:(synthetic?.42:0)+.03*sin(beat*.8)
   rot.setFromEuler(new T.Euler(-swing,side*(-.75*reach),-side*(drop-.35*reach),'YXZ'))
   if(!synthetic){
    bone.parent.getWorldQuaternion(parentQ).premultiply(facing)
    rot.premultiply(parentQ.clone().invert()).multiply(parentQ)
   }
   bone.quaternion.copy(rot).multiply(rest)
  }
 }
 const slots=[{},{},{}]
 function release(slot){
  const obj=slot.actor
  if(obj){
   obj.root.removeFromParent()
   for(const mesh of obj.omit)obj.root.add(mesh)
   dispose(obj.root)
   slot.actor=null
  }
  slot.id=null
 }
 function request(slot,id,parent=scene){
  if(slot.id===id)return
  release(slot)
  slot.id=id
  const token=slot.token={}
  source(id).then(src=>{
   if(slot.token!==token||slot.id!==id)return
   const actor=prepare({scene:cloneModel(src.scene),animations:src.animations},id)
   slot.actor=actor
   parent.add(actor.root)
   if(id===33)actor.root.position.set(0,-23,0)
   else if(id===34){
    const escort=actor.root.clone()
    actor.root.position.set(0,-6.1,4.5)
    actor.root.add(escort)
    escort.scale.setScalar(.2);escort.position.set(7,11,-24);escort.rotation.set(.2,.7,.1)
   }else if(id>=30){
    actor.root.position.set(id===32?0:-6.2,id===32?-8:-6,id===32?-19:-11)
    actor.root.rotation.y=id===32?pi/2:.45
    if(id===30){
     const twin=actor.root.clone()
      twin.rotation.y=-.8
     actor.root.add(twin)
     twin.position.set(12.3,0,3.4)
    }
   }
   loading()
  },err=>{
   if(slot.token!==token)return
   console.warn(files[id],err)
   slot.id=null
   const label=app.querySelector('.duelLoad')
   if(label)label.textContent='3D model açılmadı. Cavab seçə bilərsən.'
  })
 }
 // A split arena with two floating basalt platforms and a moving plasma gate.
 function add(parent,item,x=0,y=0,z=0){parent.add(item);item.position.set(x,y,z);return item}
 function mesh(parent,geo,mat,...pos){return add(parent,new T.Mesh(geo,mat),...pos)}
 const basic=color=>new T.MeshBasicMaterial({color})
 const cyan=0x57edff,amber=0xffbc69,red=0xff5f60,green=0x60ffbe
 const slate=new T.MeshStandardMaterial({color:0x211f3c,metalness:.52,roughness:.43,flatShading:true})
 const gold=basic(amber),aqua=basic(cyan)
 add(scene,new T.DirectionalLight(0xffede0,2.5),2,5,5)
 add(scene,new T.HemisphereLight(0xcce0ff,0xe0b5f4,1.72))
 add(scene,new T.DirectionalLight(0xffae80,3.8),-2,3,-3)
 scene.fog=new T.FogExp2(0x263152,.052)
 const sky=mesh(scene,new T.PlaneGeometry(130,70),new T.ShaderMaterial({
  uniforms:{t:{value:0},a:{value:new T.Color()},b:{value:new T.Color()}},
  vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 p;uniform vec3 a,b;uniform float t;
   float hash(vec2 p){return fract(sin(dot(p,vec2(43.64,72.34)))*4237.13);}
   float noise(vec2 q){
    vec2 i=floor(q),f=smoothstep(0.,1.,fract(q));
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
   }
   void main(){
    vec2 q=p*.14+vec2(t*.035,0.);float m=0.,s=.6;
    for(int i=0;i<5;i++){m+=noise(q)*s;q=mat2(1.68,1.22,-1.22,1.68)*q+1.;s*=.53;}
    float rim=length(p-vec2(2.,0.))-5.;
    vec3 c=mix(a,b,smoothstep(.13,1.15,m))*exp(-abs(p.y)*.08);
    c+=b*exp(-abs(rim)*.65)*(.6+m)+vec3(1.,.72,.3)*exp(-abs(rim)*6.);
    if(rim<0.)c*=.12+exp(rim*5.);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 }),0,0,-30)
 const platforms=[]
 for(const side of [-1,1]){
  const island=add(scene,new T.Group(),side*1.48,0,0)
  const ink=side<0?aqua:gold
  mesh(island,new T.CylinderGeometry(1.29,.94,.32,12),slate,0,-.18,0)
  mesh(island,new T.ConeGeometry(1.03,1.52,9),slate,0,-1,0).rotation.z=pi
  for(const r of [.83,1.11,1.27])mesh(island,new T.TorusGeometry(r,.013,6,72),ink,0,-.008,0).rotation.x=pi/2
  const marks=add(island,new T.Group())
  const markers=new T.InstancedMesh(new T.BoxGeometry(.032,.025,.12),ink,32)
  const dummy=new T.Object3D()
  for(let i=0;i<32;i++){
   dummy.rotation.y=i*pi/16;dummy.position.set(sin(dummy.rotation.y)*.98,0,cos(dummy.rotation.y)*.98)
   dummy.scale.z=i%4?.45:1.44;dummy.updateMatrix();markers.setMatrixAt(i,dummy.matrix)
  }
  marks.add(markers)
  const halo=add(island,new T.Group(),0,1.4,-1.05)
  for(const r of [1.35,1.42])mesh(halo,new T.TorusGeometry(r,.008,5,88),ink)
  platforms.push({island,marks,halo})
 }
 const stars=new T.BufferGeometry()
 stars.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:2100},(_,i)=>i%3===2?-Math.random()*14:(Math.random()-.5)*24),3))
 const dust=add(scene,new T.Points(stars,new T.PointsMaterial({color:0xffda98,size:.025,transparent:true,opacity:.72})))
 const energy=basic(cyan)
 const orb=mesh(scene,new T.OctahedronGeometry(.17),energy)
 const aura=mesh(scene,new T.IcosahedronGeometry(.27,0),new T.MeshBasicMaterial({wireframe:true,color:0xffeca5}))
 const flash=add(scene,new T.PointLight(cyan,4,6))
 const boom=mesh(scene,new T.TorusGeometry(1,.025,6,52),energy)
 const barrier=mesh(scene,new T.SphereGeometry(1.28,14,10),new T.MeshBasicMaterial({color:green,wireframe:true,transparent:true,opacity:.22}))
 const tracks=Array.from({length:3},()=>add(scene,new T.Line(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(new Float32Array(81),3)),new T.LineBasicMaterial({color:cyan}))))
 const shards=new T.InstancedMesh(new T.OctahedronGeometry(.055),energy,52)
 scene.add(shards)
 const temp=new T.Object3D()
 const rings=Array.from({length:8},()=>mesh(scene,new T.TorusGeometry(.19,.022,6,28),energy))
 const skyBolt=add(scene,new T.Line(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(new Float32Array(108),3)),new T.LineBasicMaterial({color:0xd5faff})))
 skyBolt.frustumCulled=false
 let event=null,last=0,stamp=0
 function launch(from,letter,block=false,boost=false){
  const id=from===1?rival():hero()
  const style=[1,15,21,0].includes(id)?'storm':[3,4,5,9,12,13,16,28].includes(id)?'rush':'orbit'
  event={start:performance.now(),from,letter,block,boost,style}
 }
 function impact(now){
  const u=event?(now-event.start)/1320:2
  const live=u>=0&&u<1,source=event?.from||-1,target=-source
  const travel=clamp((u-.12)/.39),burst=clamp((u-.51)/.49)
  const color=event?.block?green:source===1?red:[cyan,0xb199ff,amber,green][event?.letter||0]
  const x=live?source*1.36*(1-2*travel):0
  const y=live?1.32+.31*sin(travel*pi):1.37+.13*sin(now*.0026)
  orb.position.set(x,y,.43);aura.position.copy(orb.position);flash.position.copy(orb.position)
  orb.rotation.set(now*.001,now*.002,0);aura.rotation.set(0,-now*.001,now*.0013)
  orb.scale.setScalar(live?(event.boost?1.8:1)+sin(pi*travel):.78)
  orb.visible=aura.visible=!live||burst<.06
  energy.color.set(live?color:amber);flash.color.copy(energy.color)
  flash.intensity=live?5+18*sin(pi*burst):1.75
  barrier.visible=live&&!!event.block&&u>.22
  barrier.position.set(-1.48,1.14,0)
  skyBolt.visible=live&&event.style==='storm'&&u>.33&&u<.76
  if(skyBolt.visible){
   const points=skyBolt.geometry.attributes.position
   for(let j=0;j<36;j++){
    const f=j/35
    points.setXYZ(j,x+sin(j*1.71+now*.043)*.27*f+f*.6,y+f*5,.46+f*.18)
   }
   points.needsUpdate=true
  }
  rings.forEach((ring,i)=>{
   ring.visible=live&&(event.boost||event.style==='orbit')&&burst<.6
   if(!ring.visible)return
   const a=i*pi/4+u*6,r=.32+.2*sin(travel*pi)+burst
   ring.position.set(x,y+cos(a)*r,.4+sin(a)*r)
   ring.rotation.set(a,.9,a)
  })
  boom.visible=shards.visible=live&&burst>0
  boom.position.set(x,1.29,.5);boom.scale.setScalar(2.1*Math.sqrt(burst))
  boom.rotation.y=target*.54
  for(let k=0;k<tracks.length;k++){
   const line=tracks[k]
   line.visible=live&&travel>0&&burst<.26
   if(!line.visible)continue
   line.material.color.set(k?color:0xfff7dd)
   const pos=line.geometry.attributes.position
   for(let i=0;i<27;i++){
    const f=i/26,amp=sin(f*pi)
    pos.setXYZ(i,source*1.36*(1-f)+x*f,1.32*(1-f)+y*f+amp*(.17*sin(f*11+k*2+u*22)+Math.random()*.085),.44+.12*k)
   }
   pos.needsUpdate=true;line.frustumCulled=false
  }
  if(shards.visible)for(let i=0;i<52;i++){
   const a=i*2.4,v=burst*(1.5+(i%7)*.36)
   temp.position.set(x+v*cos(a),1.37+v*sin(a)-burst*burst*1.9,.44+sin(i)*v*.6)
   temp.scale.set(1-burst,2*(1-burst),1-burst)
   temp.rotation.z=a-pi/2;temp.updateMatrix();shards.setMatrixAt(i,temp.matrix)
   shards.instanceMatrix.needsUpdate=true
  }
  return {u,source,live,burst}
 }
 function render(now,element){
  const dt=Math.min(.06,(now-last)/1000),t=now*.001
  last=now
  const r=element.getBoundingClientRect()
  if(!r.width||!r.height)return
  const height=Math.min(r.height*1.13,r.width*.64)
  camera.setViewOffset(innerWidth,height,innerWidth/2-r.left-r.width/2,height/2-r.top-r.height*.5,innerWidth,innerHeight)
  const {u,source,live,burst}=impact(now)
  const jolt=live?.042*sin(40*u)*sin(pi*burst):0
  camera.position.set(.26*sin(t*.4)+jolt,2.5+jolt,5.3-(live?.5*sin(pi*u):0))
  camera.lookAt(0,1.15,0)
  sky.material.uniforms.t.value=t;dust.position.y=sin(t*.24)*1.4
  for(let i=0;i<2;i++){
   const side=i?1:-1
   const {marks,halo}=platforms[i]
   marks.rotation.y=t*.37*side;halo.rotation.y=side*(.33+.12*sin(t))
   const actor=slots[i].actor
   if(!actor)continue
   const attack=live&&side===source?sin(pi*clamp(u/.63)):0
   const hit=live&&side!==source?sin(pi*burst):0
   const {root,id}=actor
   const rush=event?.style==='rush'
   const leap=attack*(rush?.76:.39)
   root.position.set(side*(1.48-(rush?1.52:.71)*attack+.24*hit),leap+.18*hit+.021*(1+sin(t*2.7+i))+.42*Number([21,27,15].includes(id)),0)
   root.rotation.set(.05*attack,-side*(.59+.38*attack+.06*sin(t*1.4)),side*(attack*.17-.23*hit))
   // Crouch, push off and land on the opposite side of the platform.
   const phase=t*(id===13?1.5:2.15)+id*.71+i
   const stride=sin(phase),air=Math.abs(cos(phase))
   const guardWeight=1-Math.max(attack,hit)
   const floating=[15,21,27].includes(id)
   const travel=id===20?.12:id===13?.24:.34
   root.position.x+=travel*stride*guardWeight
   root.position.z+=.17*cos(phase*.5)*guardWeight
   root.position.y+=(floating?.19*sin(phase):id===20?0:.17*air*air)*guardWeight
   root.rotation.y+=.24*sin(phase+.4)*guardWeight
   root.rotation.z+=.085*stride*guardWeight
   root.rotation.x+=.075*sin(phase*2)*guardWeight
   const fallen=i===1&&state.run.duelWonAt===state.run.i
   const fade=fallen?(live?burst:1):0
   root.rotation.z+=fade*1.1
   root.position.y-=fade*fade*2.4
   root.scale.setScalar(1-.99*fade)
   if(actor.sprint){
    actor.sprint.setEffectiveWeight(attack)
    actor.mixer.clipAction(actor.animation).setEffectiveWeight(1-attack)
   }
   if(actor.animation)actor.mixer.update(dt*(attack?1.5:.72))
   else animateArms(actor,t,attack)
  }
  cine.render(scene,camera,{film:false,exposure:1.22,ao:.45,bloom:.58,threshold:.85,contrast:.14,saturation:1.05,vignette:.45,grain:.024,fog:{color:sky.material.uniforms.b.value,ambient:.05,density:.03,falloff:.6,base:-.3,far:40}})
 }
 const playable=fighters
 const rivals=[21,19,27,28,13,16,6,29,9,8,23,0].filter(id=>!noModel(id))
 function hero(){return state.run.duelHero??(files[state.hero]?state.hero:({7:27,17:28,18:23}[state.hero]||1))}
 function rival(){
  if(battle())return enemy()
  const wins=(state.run.victories||0)-Number(state.run.duelWonAt===state.run.i)
  const id=slot(at)===39?0:rivals[wins%rivals.length]
  return id!==hero()?id:id===19?21:19
 }
 const places={auto:['Ərazi · Avtomatik',null],hell:['Cəhənnəm',33],space:['Kosmos gəmisi',34],city:['Dağılmış şəhər',32],tower:['Qotik qala',31]}
 if(noModel(32))delete places.city
 function loadActors(){
  request(slots[0],hero());request(slots[1],rival())
  const z=zone(at)
  const place=places[state.duelPlace]?.[1]??[noModel(32)?31:32,34,31,33,33][z]
  request(slots[2],place)
  const {a,b}=sky.material.uniforms
  const look={32:[0x1d1830,0xca624e],33:[0x1c0606,0xe7431c],34:[0x050a20,0x387cff]}[place]||[0x071728,0x8668f3]
  a.value.set(look[0])
  b.value.set(look[1])
  scene.fog.density=place>=33?.03:.052
  scene.fog.color.copy(a.value).lerp(b.value,.12)
  loading()
 }
 function loading(){
  const tag=app.querySelector('.duelLoad')
  if(tag)tag.textContent=slots[0].actor&&slots[1].actor?'':'Modellər yüklənir…'
 }
 function switchButton(){
  const sceneEl=app.querySelector('.scene')
  if(sceneEl.querySelector('.duelToggle')||!active())return
  const control=document.createElement('button')
  control.className='duelToggle'
  control.textContent=dueling()?'Klassik rejim':'3D duel'
  if(window.noModels)control.style.display='none'
  control.onclick=()=>{state.classicArena=!state.classicArena;save();question()}
  sceneEl.append(control)
  if(dueling()){
   const play=document.createElement('button')
   play.className='duelArena'
   play.textContent='⚔ 3D arena'
   play.onclick=()=>eclipseArena.open()
   sceneEl.append(play)
  }
 }
 function battleNames(){
  const labels=app.querySelectorAll('.hud b')
  if(labels.length===2){labels[0].textContent=title(hero());labels[1].textContent=title(rival())}
 }
 function scoreHud(){
  const r=state.run
  if(battle()){hud();battleNames();return}
  const hp=Math.max(0,3-(r.duelDamage||0))
  app.querySelector('.hud').innerHTML=`<div><b>${title(hero())}</b><small>◆ ${r.gems.length}</small><div class="duelDots">${[0,1,2].map(i=>'<i class="'+(i<Math.min(r.streak||0,3)?'lit':'')+'"></i>').join('')}</div></div><em>VS</em><div><b>${title(rival())}</b><small>${hp} / 3</small><div class="hp"><i style="width:${hp*100/3}%"></i></div></div>`
 }
 let current=null
 function panel(){
  const r=state.run,done=r.answers.length>r.i
  if(current!==r||stamp!==r.i){
   current=r;stamp=r.i;event=null
   if(r.duelDamage>=3&&r.duelWonAt!==r.i){r.duelDamage=0;save()}
  }
  const outer=app.querySelector('.scene'),stage=outer.querySelector('.stage'),pad=outer.querySelector('.pad')
  outer.classList.add('duelScene')
  stage.innerHTML='<span class="duelLoad" role="status"></span>'
  scoreHud();loadActors()
  if(battle()&&done)return
  if(done){
   const correct=r.order[r.i].indexOf(0)
   const ok=r.answers[r.i]===0
   pad.innerHTML=`<div class="duelOutcome ${ok?'win':'loss'}">${ok?(r.duelDamage>=3?'Qələbə · '+r.victories:r.gems.includes(at)?'İkiqat zərbə!':'Düzgün cavab!'):'Rəqib hücum etdi'}<small>${ok?'Ardıcıl düzgün cavablar · '+(r.streak||0):'Düzgün cavab · '+'ABCD'[correct]}</small></div>`
   return
  }
  switchButton()
  outer.querySelectorAll('.duelSwap').forEach(el=>el.remove())
  const chooser=document.createElement('select')
  chooser.className='duelSwap'
  chooser.setAttribute('aria-label','Qəhrəmanı dəyiş')
  chooser.add(new Option('⇄  Qəhrəmanı dəyiş','',true,true))
  chooser.options[0].disabled=true
  for(const id of playable)chooser.add(new Option(title(id),id))
  chooser.onchange=()=>{
   r.duelHero=Number(chooser.value)
   chooser.selectedIndex=0;chooser.blur()
   save();scoreHud();loadActors()
  }
  outer.append(chooser)
  const where=document.createElement('select')
  where.className='duelSwap duelPlace'
  where.setAttribute('aria-label','Ərazini dəyiş')
  for(const [id,[name]] of Object.entries(places))where.add(new Option(name,id,false,id===(state.duelPlace||'auto')))
  where.onchange=()=>{state.duelPlace=where.value;where.blur();save();loadActors()}
  outer.append(where)
  const got=r.gems.includes(at)
  pad.innerHTML=`<div class="duelPrompt"><span>${battle()?'Düz cavabla hücum et':'Cavabı seç'}</span><span>Qələbə · ${(r.victories||0)+r.fight.kills}</span></div><div class="runes"></div>
  ${battle()?'':got?'<div class="charged">◆ Kristal hazırdır · Düz cavab ikiqat zərbə vurur</div>':'<div class="bonus"><div class="track"><i></i><b></b></div><button class="duelCatch" title="Xətt yaşıl sahədə olanda bas. Düz cavab ikiqat zərbə vurur.">◆ Kristalı tut</button></div>'}`
  for(let i=0;i<4;i++){
   const btn=document.createElement('button')
   btn.textContent='ABCD'[i]
   btn.setAttribute('aria-label',btn.textContent+' cavabını seç')
   btn.onpointerenter=()=>{if(active())choose(i)}
   btn.onfocus=()=>choose(i)
   btn.onclick=()=>answer(i)
   pad.querySelector('.runes').append(btn)
  }
  app.querySelectorAll('.exam .answer').forEach((b,i)=>{b.onpointerenter=()=>choose(i);b.onfocus=()=>choose(i)})
  const catchButton=pad.querySelector('.duelCatch')
  if(catchButton){
   catchButton.onclick=catchGem
   const label=pad.querySelector('.duelPrompt span')
   label.textContent='Yaşıl sahədə kristalı tut · ×2'
   label.title='Kristal könüllüdür. Cavab vermək üçün vaxt məhdudiyyəti yoxdur.'
  }
  const combo=outer.querySelector('.duelDots')
  if(combo){
   combo.title='Ardıcıl düzgün cavablar · '+(r.streak||0)
   combo.setAttribute('aria-label',combo.title)
  }
  aim(focusChoice)
 }
 function catchGem(){
  if(!active()||battle()||state.run.gems.includes(at))return
  const bar=app.querySelector('.bonus')
  if(!bar)return
  const target=bar.querySelector('i').getBoundingClientRect(),line=bar.querySelector('b').getBoundingClientRect()
  if(line.left+line.width/2>=target.left&&line.left+line.width/2<=target.right){
   collect();panel()
  }else{
   tone(143)
   bar.querySelector('button').textContent='Bir də cəhd et'
   bar.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:180})
  }
 }
 function aim(i){app.querySelectorAll('.runes button').forEach((b,j)=>b.classList.toggle('marked',i===j))}
 function result(j,ok){
  const r=state.run
  r.streak=ok?(r.streak||0)+1:0
  if(battle())return
  if(ok){
   r.duelDamage=Math.min(3,(r.duelDamage||0)+(r.gems.includes(at)?2:1))
   if(r.duelDamage===3){r.duelWonAt=r.i;r.victories=(r.victories||0)+1}
  }
  launch(ok?-1:1,j,false,ok&&r.gems.includes(at))
  chime(ok?[392,523,784]:[246,146],.13)
 }
 function strike(ok,hit,special){
  launch(ok?-1:1,special?2:0,!ok&&(hit||special),special||hit)
 }
 function leave(){for(const slot of slots)release(slot);event=null}
 function arenaActor(parent,id,scale,y,keep){
  const slot={}
  request(slot,id,parent)
  const old=parent.children.filter(child=>child!==keep)
  parent.userData.releaseModel=()=>release(slot)
  parent.userData.poseModel=(dt,time,run,power)=>{
   const a=slot.actor
   if(!a)return false
   for(const child of old)child.visible=false
   a.root.scale.setScalar(scale)
   a.root.position.y=y+.085*Math.abs(Math.sin(time*8))*run
   a.root.rotation.x=.09*run
   a.root.rotation.z=.065*Math.sin(time*8)*run
   if(a.animation){
    a.mixer.update(dt*(1+run))
    if(a.sprint){a.sprint.setEffectiveWeight(run);a.mixer.clipAction(a.animation).setEffectiveWeight(1-run)}
   }else animateArms(a,time*(1+run),power)
   return true
  }
 }
 const preview={}
 function selectPreview(id,parent){
  if(parent&&files[id])request(preview,id,parent)
  else release(preview)
 }
 const previewBusy=()=>preview.id!=null&&!preview.actor
 function posePreview(time,dt,yaw){
  const actor=preview.actor
  if(!actor)return false
  const beat=time*2+actor.id*.4
  actor.root.scale.setScalar(1.2)
  actor.root.position.set(.09*sin(beat),.175+.045*Math.abs(cos(beat)),0)
  actor.root.rotation.set(.018*cos(beat),yaw,.025*sin(beat))
  if(actor.animation)actor.mixer.update(dt)
  else animateArms(actor,time,0)
  return true
 }
 return {panel,aim,result,strike,render,leave,switchButton,battleNames,catchGem,arenaActor,selectPreview,posePreview,previewBusy,preload}
}
