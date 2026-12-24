// Cinematic rendering shared by the home stage, the duel and the 3D arena. Everything here is generated in code:
// HDR frame -> ambient occlusion -> fog lit through the shadow map -> bloom -> film grade.
const Cinema=(()=>{
const T=THREE,V=T.Vector3
// One tileable 256px texture feeds every surface, cloud and mist: R soft noise, G fine noise, B cracks, A white noise.
let noiseMap
function noise(){
 if(noiseMap)return noiseMap
 const n=256,data=new Uint8Array(n*n*4)
 let seed=7;const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
 const layer=(cells,octaves)=>{
  const out=new Float32Array(n*n);let amp=.5,sum=0
  for(let o=0;o<octaves;o++,cells*=2,amp*=.55){
   const g=Float32Array.from({length:cells*cells},rand);sum+=amp
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const u=x/n*cells,v=y/n*cells,i=u|0,j=v|0;let a=u-i,b=v-j;a=a*a*(3-2*a);b=b*b*(3-2*b)
    const i1=(i+1)%cells,j1=(j+1)%cells
    out[y*n+x]+=amp*((g[j*cells+i]*(1-a)+g[j*cells+i1]*a)*(1-b)+(g[j1*cells+i]*(1-a)+g[j1*cells+i1]*a)*b)}}
  return out.map(v=>v/sum)}
 const soft=layer(4,5),fine=layer(16,4),k=9,pts=Array.from({length:k*k},()=>[rand(),rand()])
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const q=y*n+x,warp=(soft[q]-.5)*1.1,u=x/n*k+warp,v=y/n*k-warp;let a=9,b=9
  for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){
   const i=Math.floor(u)+di,j=Math.floor(v)+dj,p=pts[((j%k+k)%k)*k+(i%k+k)%k],d=Math.hypot(i+p[0]-u,j+p[1]-v)
   if(d<a){b=a;a=d}else if(d<b)b=d}
  data[q*4]=255*Math.min(1,Math.max(0,(soft[q]-.5)*1.7+.5));data[q*4+1]=255*Math.min(1,Math.max(0,(fine[q]-.5)*1.6+.5))
  data[q*4+2]=255*Math.min(1,(b-a)*2.2);data[q*4+3]=255*rand()}
 noiseMap=new T.DataTexture(data,n,n,T.RGBAFormat);noiseMap.wrapS=noiseMap.wrapT=T.RepeatWrapping
 noiseMap.magFilter=T.LinearFilter;noiseMap.minFilter=T.LinearMipmapLinearFilter;noiseMap.generateMipmaps=true;noiseMap.anisotropy=8;noiseMap.needsUpdate=true
 return noiseMap}
const time={value:0}

/* ---------- surfaces ---------- */
// Adds world-space relief, colour variation and weather to a standard material. o: scale, bump, grime, crack (glow colour), wet, lava, local
const done=new WeakSet()
function surface(m,o={}){
 if(done.has(m))return m;done.add(m)
 const uniforms={nz:{value:noise()},cT:time,cS:{value:o.scale||.16},cB:{value:o.bump??.05},cG:{value:o.grime??.55},cC:{value:new T.Color(o.crack||0).multiplyScalar(o.crack?o.glow||5:0)},cW:{value:o.wet||0},cL:{value:o.lava||0}}
 const before=m.onBeforeCompile
 m.onBeforeCompile=(s,r)=>{
  before?.call(m,s,r);Object.assign(s.uniforms,uniforms)
  s.vertexShader='varying vec3 cP;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 {vec4 q=vec4(transformed,1.);
 #ifdef USE_INSTANCING
  q=instanceMatrix*q;${o.local?'q.xyz=position*length(instanceMatrix[0].xyz)+instanceMatrix[3].xyz*.37;':''}
 #endif
 cP=${o.local?'q.xyz':'(modelMatrix*q).xyz'};}`)
  s.fragmentShader=`varying vec3 cP;uniform sampler2D nz;uniform float cT,cS,cB,cG,cW,cL;uniform vec3 cC;
 vec4 tri(vec3 p,vec3 w){return texture2D(nz,p.zy)*w.x+texture2D(nz,p.xz)*w.y+texture2D(nz,p.xy)*w.z;}
 float rip(vec2 p){float h=0.;for(int i=0;i<2;i++){vec2 q=p*(3.1+float(i)*1.7)+float(i)*3.7,c=floor(q),f=fract(q)-.5;float r=texture2D(nz,(c+.5)/256.).a,a=fract(cT*(.8+r*.5)+r*7.),d=length(f-(r-.5)*.4);h+=sin((d-a*.5)*26.)*smoothstep(.13,0.,abs(d-a*.5))*(1.-a)*(1.-a)*.45*step(.45,fract(r*17.));}return h;}
 `+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 cN=normalize(cross(dFdx(cP),dFdy(cP)));vec3 cA=pow(abs(cN),vec3(4.));cA/=cA.x+cA.y+cA.z;
 vec4 cK=tri(cP*cS*.37,cA),cD=tri(cP*cS*1.9+cK.r*.06,cA);
 float cUp=smoothstep(.55,.95,abs(cN.y)),cLine=tri(cP*cS*.8+cK.r*.05,cA).b;
 float cH=cK.r*1.1+cD.r*.5+cD.g*.12-smoothstep(.16,0.,cLine)*.5;
 diffuseColor.rgb*=mix(1.,.38+cK.r*.75+cD.g*.45,cG);
 float cPud=cW*cUp*smoothstep(.5,.62,cK.r+cD.r*.12);
 diffuseColor.rgb*=1.-.42*cW-.3*cPud;
 float cHot=${o.lava?'smoothstep(.05,.3,diffuseColor.r-max(diffuseColor.b,diffuseColor.g)*1.15)*(.35+.9*texture2D(nz,cP.xz*.045+cT*vec2(.006,.004)).r)':'0.'};`)
  .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor*(.7+cD.g*.62),.05,1.);roughnessFactor=mix(roughnessFactor,.34,cW*.55);roughnessFactor=mix(roughnessFactor,.045,cPud);`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {float near=1./(1.+dot(vViewPosition,vViewPosition)*.0016);float h=cH*cB*(1.-cPud)*near${o.wet?'+rip(cP.xz)*.004*cPud*near':''};
 vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;
 vec3 gr=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2)*6.;normal=normalize(abs(dt)*normal-gr);
 vec3 dn=fwidth(normal);roughnessFactor=max(roughnessFactor,min(.62,length(dn)*1.1));}`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 float cFlow=.55+.75*texture2D(nz,cP.xz*.05+cP.y*.03+cT*vec2(.011,-.007)).r;
 totalEmissiveRadiance+=cC*smoothstep(.13,.0,cLine)*smoothstep(.45,.75,cK.r)*cFlow*cFlow;
 totalEmissiveRadiance+=vec3(17.,3.6,.35)*cHot*cHot*cL*(.75+.35*sin(cT*1.3+cK.r*22.));`)}
 m.customProgramCacheKey=()=>'cine'+[!!o.local,!!o.wet,!!o.lava]+(before?before.toString().length:'')
 m.needsUpdate=true;return m}
const facing=`varying vec3 n,w;varying vec2 q;void main(){q=uv;vec4 p=vec4(position,1.);vec3 k=normal;
#ifdef USE_INSTANCING
 p=instanceMatrix*p;k=mat3(instanceMatrix)*k;
#endif
 w=(modelMatrix*p).xyz;n=normalize(mat3(modelMatrix)*k);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`
// A cut crystal: bright facets at grazing angles and light moving inside.
function gem(color,power=1){const m=new T.ShaderMaterial({uniforms:{nz:{value:noise()},cT:time,c:{value:new T.Color(color)},k:{value:power}},vertexShader:facing,
 fragmentShader:`varying vec3 n,w;uniform sampler2D nz;uniform float cT,k;uniform vec3 c;void main(){vec3 v=normalize(cameraPosition-w),f=normalize(cross(dFdx(w),dFdy(w)));float d=abs(dot(v,f)),e=pow(1.-d,2.4);
 vec3 r=refract(-v,f,.62);float g=texture2D(nz,r.xy*.55+w.xz*.12+cT*.03).b*texture2D(nz,r.zy*.8-cT*.02).r;float s=pow(max(dot(reflect(-v,f),normalize(vec3(.3,.8,-.5))),0.),26.);
 gl_FragColor=vec4((c*(.22+g*1.5+e*2.6)+vec3(1.)*(e*e*.7+s*2.4))*k,1.);
 #include <colorspace_fragment>
 }`});m.userData.linear=true;return m}
// A soft column of light that fades upwards and at its silhouette.
function shaft(color,power=1){const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{nz:{value:noise()},cT:time,c:{value:new T.Color(color)},k:{value:power}},vertexShader:facing,
 fragmentShader:`varying vec3 n,w;varying vec2 q;uniform sampler2D nz;uniform float cT,k;uniform vec3 c;void main(){vec3 v=normalize(cameraPosition-w);v.y=0.;float e=pow(abs(dot(normalize(v),normalize(vec3(n.x,0.,n.z)))),2.2);
 float f=.45+.9*texture2D(nz,vec2(q.x*2.,q.y*.5-cT*.06)).r;float z=length(cameraPosition-w);gl_FragColor=vec4(c*k*f*e*pow(clamp(1.-q.y,0.,1.),1.7)*smoothstep(1.2,7.,z),1.);}`});m.userData.linear=true;return m}
// Glowing motes drifting in the wind. o: count, box [w,h,d], size, color, wind, rise, flicker, floor
function motes(o){
 const n=o.count,g=new T.BufferGeometry(),b=o.box,m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{cT:time,c:{value:new T.Color(o.color)},box:{value:new V(...b)},wind:{value:new V(...(o.wind||[0,0,0]))},size:{value:o.size||.05},far:{value:1},amount:{value:1},floor:{value:o.floor||0},px:{value:900},follow:{value:o.follow?1:0}},
  vertexShader:`attribute vec4 s;uniform float cT,size,floor,px,follow;uniform vec3 box,wind;varying float a;void main(){vec3 o=vec3(cameraPosition.x,0.,cameraPosition.z)*follow;vec3 p=position*box+wind*cT*(.5+s.x);p+=vec3(sin(cT*(.4+s.y)+s.z*40.),sin(cT*.7+s.x*30.)*.5,cos(cT*(.5+s.x)+s.y*40.))*.6*s.z;
  p-=o;p=mod(p,box)-box*vec3(.5,0.,.5)+o;p.y+=floor;vec4 e=viewMatrix*modelMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;float z=max(.2,-e.z);gl_PointSize=clamp(size*(.4+s.w*1.5)*px/z,1.5,46.);
  a=(.35+.65*pow(.5+.5*sin(cT*(2.+s.y*5.)+s.z*50.),2.))*smoothstep(.3,1.6,z)*smoothstep(0.,.12,(p.y-floor)/box.y)*smoothstep(1.,.7,(p.y-floor)/box.y);}`,
  fragmentShader:`varying float a;uniform vec3 c;uniform float amount;void main(){float r=length(gl_PointCoord-.5)*2.;float k=exp(-r*r*5.)+.6*exp(-r*r*40.);gl_FragColor=vec4(c*k*a*amount*(1.-smoothstep(.8,1.,r)),1.);}`})
 const at=[],s=[];for(let i=0;i<n;i++){at.push(Math.random(),Math.random(),Math.random());s.push(Math.random(),Math.random(),Math.random(),Math.random()**3)}
 g.setAttribute('position',new T.Float32BufferAttribute(at,3));g.setAttribute('s',new T.Float32BufferAttribute(s,4));m.userData.linear=true
 const p=new T.Points(g,m);p.frustumCulled=false;return p}
// Rain wrapped around the camera: one draw call of thin streaks.
function rain(n=1600){
 const g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(1,1);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('s',new T.InstancedBufferAttribute(Float32Array.from({length:n*4},Math.random),4));g.instanceCount=n
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{cT:time,flash:{value:0}},
  vertexShader:`attribute vec4 s;uniform float cT;varying vec2 q;varying float a;void main(){vec3 box=vec3(30.,20.,30.),fall=vec3(-3.4,-25.,1.2)*(.85+.3*s.w);vec3 p=s.xyz*box+fall*cT;p=mod(p-cameraPosition,box)-box*.5+cameraPosition;vec3 d=normalize(fall),v=normalize(p-cameraPosition),r=normalize(cross(d,v));float z=distance(p,cameraPosition);
  p+=r*position.x*(.007+z*.0009)+d*position.y*(.55+.5*s.w);q=position.xy+.5;a=smoothstep(1.,3.5,z)*smoothstep(15.,7.,z);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`varying vec2 q;varying float a;uniform float flash;void main(){gl_FragColor=vec4(vec3(.34,.4,.5)*(.5+flash*3.)*a*(1.-abs(q.x*2.-1.))*sin(q.y*3.14),1.);}`})
 m.userData.linear=true;const mesh=new T.Mesh(g,m);mesh.frustumCulled=false;return mesh}

/* ---------- skies ---------- */
// Clouds are baked into a cube, one face per frame; stars, the sun and the eclipse stay sharp on top. The same cube lights the scene.
const skyLib=`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float r=0.,a=.5;for(int i=0;i<6;i++){r+=a*n3(p);p=mat3(.0,1.6,1.2,-1.6,.72,-.96,-1.2,-.96,1.28)*p+1.7;a*=.5;}return r;}`
function createSky(renderer){
 const u={cT:time,kind:{value:0},sun:{value:new V(0,1,0)},flash:{value:0},bolt:{value:new V(0,.3,-1)}}
 const rt=new T.WebGLCubeRenderTarget(512,{type:T.HalfFloatType,generateMipmaps:false}),bakeScene=new T.Scene(),cube=new T.CubeCamera(.1,10,rt)
 bakeScene.add(new T.Mesh(new T.BoxGeometry(2,2,2),new T.ShaderMaterial({side:T.BackSide,depthTest:false,depthWrite:false,uniforms:u,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 d;uniform float cT;uniform int kind;uniform vec3 sun;${skyLib}
  void main(){vec3 v=normalize(d),c;float up=v.y,s=max(dot(v,sun),0.);
  if(kind==0){ // volcanic: smoke lit from below
   vec3 p=v/(.32+abs(up))*1.25;p.y=up*1.4;vec3 q=p+vec3(cT*.02,-cT*.012,0.);float w=fb(q*1.1),m=fb(q*1.6+w*2.1),e=fb(q*1.6+w*2.1+vec3(0.,.22,0.));
   float low=exp(-max(up,0.)*3.4),under=clamp((m-e)*3.4+.35,0.,1.);
   c=vec3(.018,.006,.008)+vec3(.85,.13,.022)*low*(.25+m*1.05)+vec3(1.5,.34,.05)*under*smoothstep(.38,.72,m)*(.12+low*1.15)+vec3(2.6,.85,.16)*pow(low,5.)*.55;c*=mix(1.,.28,smoothstep(.5,.72,m)*(1.-low));
   if(up<0.)c=mix(c,vec3(.9,.16,.02),smoothstep(0.,-.5,up));
  }else if(kind==1){ // deep space: nebula and a galaxy band
   float w=fb(v*2.+3.),m=fb(v*3.1+w*1.9+cT*.002),z=fb(v*6.2-w*1.4);vec3 ax=normalize(vec3(.35,.82,.3));float b=exp(-pow(dot(v,ax)*2.6,2.));
   c=vec3(.0025,.004,.011)+vec3(.05,.12,.42)*pow(smoothstep(.36,.84,m),2.)*1.5+vec3(.5,.09,.32)*pow(smoothstep(.5,.86,w),2.)*.85+b*(vec3(.22,.24,.4)*z*z*1.5+vec3(.42,.24,.14)*pow(z,4.)*1.6)*(1.-.75*smoothstep(.48,.62,m));
  }else if(kind==2){ // storm at dusk over the city
   vec3 p=v/(.2+max(up,0.));vec3 q=vec3(p.x,p.z,0.)*.55+vec3(cT*.014,cT*.006,cT*.004);float w=fb(q),m=fb(q*1.7+w*1.7),e=fb(q*1.7+w*1.7+sun*.16);
   float low=exp(-max(up,0.)*4.6);vec3 clear=mix(vec3(.12,.13,.2),vec3(1.05,.42,.15),low)+vec3(2.4,.9,.25)*pow(s,9.)*.75;
   float cov=smoothstep(.36,.62,m);vec3 cl=mix(vec3(.03,.033,.048),vec3(.13,.12,.15),e)+vec3(1.9,.62,.18)*clamp((m-e)*3.6,0.,1.)*(.08+.95*pow(s,2.5))+vec3(.55,.2,.08)*low*low;
   c=mix(clear,cl,cov);if(up<0.)c=mix(c,vec3(.09,.06,.05),smoothstep(0.,-.12,up));
  }else{ // totality: violet cloud sea below, aurora above
   float w=fb(v*2.2+1.),m=fb(v*vec3(2.6,4.8,2.6)+w*1.8+cT*.004);float low=exp(-abs(up+.05)*4.);
   c=vec3(.006,.005,.018)+vec3(.13,.035,.27)*pow(smoothstep(.3,.85,m),1.6)*1.25+vec3(1.05,.26,.09)*low*(.15+m*m*1.5)+vec3(1.3,.5,.16)*pow(s,6.)*(.3+m);
   if(up>.02){vec2 a=v.xz/(up+.32);float r=n3(vec3(a*1.3,cT*.03))*2.+a.x*.8;float f=pow(.5+.5*sin(r*4.+n3(vec3(a*3.2,cT*.06))*3.),7.);c+=mix(vec3(.05,.95,.58),vec3(.42,.16,.95),smoothstep(.25,.8,up))*f*smoothstep(.06,.3,up)*smoothstep(1.,.45,up)*.42*(.5+.5*n3(vec3(a*13.,cT*.4)));}
  }
  gl_FragColor=vec4(min(c,vec3(9.)),1.);}`})))
 const mat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{...u,map:{value:rt.texture},nz:{value:noise()}},vertexShader:'varying vec3 d;void main(){vec4 w=modelMatrix*vec4(position,1.);d=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:`varying vec3 d;uniform samplerCube map;uniform sampler2D nz;uniform float cT,flash;uniform int kind;uniform vec3 sun,bolt;
  float hh(vec3 p){p=fract(p*vec3(.1031,.103,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
  float star(vec3 v,float k,float th){vec3 p=v*k,i=floor(p),f=fract(p)-.5;float r=hh(i);if(r<th)return 0.;vec3 o=(vec3(hh(i+7.),hh(i+13.),hh(i+29.))-.5)*.5;float t=.7+.3*sin(cT*(1.+r*400.-floor(r*400.))*2.+r*900.);return exp(-dot(f-o,f-o)*90.)*t*(.3+2.6*fract(r*977.));}
  void main(){vec3 v=normalize(d),c=textureCube(map,v).rgb;float lum=dot(c,vec3(.3,.6,.1));
  if(kind==1||kind==3){float hide=1.-smoothstep(.03,.22,lum);float a=star(v,62.,.93)+star(v,130.,.94)*.6;c+=a*hide*mix(vec3(.7,.82,1.3),vec3(1.3,1.,.75),hh(floor(v*62.)));
   vec3 x=normalize(cross(sun,vec3(0.,1.,0.))),y=cross(x,sun);vec2 p=vec2(dot(v,x),dot(v,y))/max(dot(v,sun),.001);float R=kind==1?.17:.27,r=length(p)/R;
   if(dot(v,sun)>0.){float an=atan(p.y,p.x);float ray=texture2D(nz,vec2(an*.318*2.,.13+cT*.0025)).r*.65+texture2D(nz,vec2(an*.318*5.,.4-cT*.004)).g*.5;float o=max(r-1.,0.);
    vec3 cor=vec3(1.,.5,.2)*exp(-o*(4.4-ray*2.7))*(.35+ray*1.35)+vec3(1.,.83,.58)*exp(-o*17.)*2.3;float beadA=an-2.1;float bead=exp(-beadA*beadA*46.)*exp(-pow((r-1.)*15.,2.));
    if(r<1.)c=vec3(.0015,.001,.003)+vec3(.9,.34,.1)*pow(r,26.)*.7;else c=c*(1.-exp(-o*3.)*.6)+cor;c+=vec3(1.,.93,.8)*bead*16.+vec3(1.,.55,.22)*exp(-pow(length(p-vec2(cos(2.1),sin(2.1))*R)/R*2.4,2.)*2.)*.55;}}
  if(kind==1){vec3 pl=normalize(vec3(-.86,.16,.42));vec3 x=normalize(cross(pl,vec3(.2,1.,0.))),y=cross(x,pl);vec2 p=vec2(dot(v,x),dot(v,y))/max(dot(v,pl),.001)/.44;float r=length(p); // gas giant with rings
   if(dot(v,pl)>0.&&r<3.){vec2 e=vec2(p.x,(p.y+p.x*.12)*4.2);float q=length(e),ring=smoothstep(1.35,1.45,q)*smoothstep(2.35,2.2,q)*(.35+.65*texture2D(nz,vec2(q*.9,.31)).g);vec3 rc=vec3(.55,.44,.34)*ring*.55;
    if(r<1.){vec3 n=vec3(p,sqrt(1.-r*r)),l=normalize(vec3(-.72,.35,.32));float dl=smoothstep(-.12,.9,dot(n,l)),bd=texture2D(nz,vec2(p.x*.05+cT*.0006,(p.y+p.x*.1)*.62+texture2D(nz,p*.35+cT*.0009).r*.09)).r;vec3 al=mix(vec3(.16,.26,.52),vec3(.85,.62,.42),smoothstep(.25,.75,bd));
     c=al*dl*.95+vec3(.2,.5,1.2)*pow(1.-n.z,3.)*(dl*1.5+.04);if(p.y+p.x*.12<0.)c=mix(c,rc*2.,ring*.75);}
    else{c*=1.-ring*.6;c+=rc+vec3(.12,.32,.9)*exp(-(r-1.)*16.)*.6*smoothstep(-.6,.6,dot(p/r,vec2(-.85,.4)));}}}
  if(kind==2){float s=dot(v,sun);c+=vec3(7.,3.6,1.3)*smoothstep(.9991,.9996,s)+vec3(1.5,.6,.2)*pow(max(s,0.),220.);}
  if(flash>.002&&kind!=1){float a=dot(v,bolt);c+=vec3(.62,.7,1.)*flash*(pow(max(a,0.),7.)*1.7*(.3+lum*3.)+.05);
   vec3 x=normalize(cross(bolt,vec3(0.,1.,0.)));float px=dot(v,x),py=v.y;float j=(texture2D(nz,vec2(py*.8+bolt.x*3.,bolt.z)).r-.5)*.34+(texture2D(nz,vec2(py*4.,bolt.x)).g-.5)*.07;if(a>0.&&py<.62)c+=vec3(.8,.88,1.)*flash*(.0011/(abs(px-j)+.0007))*step(-.05,py)*(1.4-py);}
  gl_FragColor=vec4(c,1.);}`})
 mat.userData.linear=true
 const mesh=new T.Mesh(new T.SphereGeometry(180,32,20),mat);mesh.frustumCulled=false;mesh.renderOrder=-10
 let face=0,pmrem,env
 const quietly=f=>{const old=renderer.getRenderTarget(),auto=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;try{return f()}finally{renderer.shadowMap.autoUpdate=auto;renderer.setRenderTarget(old)}}
 return {mesh,uniforms:u,
  // Bakes the whole sky and returns the matching reflection map.
  set(kind,sun){u.kind.value=kind;u.sun.value.copy(sun).normalize();return quietly(()=>{cube.update(renderer,bakeScene);pmrem??=new T.PMREMGenerator(renderer);const next=pmrem.fromCubemap(rt.texture);env?.dispose();env=next;return env.texture})},
  step(){quietly(()=>{renderer.setRenderTarget(rt,face);renderer.render(bakeScene,cube.children[face])});face=(face+1)%6}}}
// Studio reflections for small stages: coloured light panels around the fighter.
function stageLight(renderer,panels){
 const s=new T.Scene();s.background=new T.Color(0x05060a);for(const [x,y,z,w,h,c,k] of panels){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,1,0);s.add(m)}
 const old=renderer.getRenderTarget(),tone=renderer.toneMapping;renderer.toneMapping=T.NoToneMapping;const g=new T.PMREMGenerator(renderer),t=g.fromScene(s,.03).texture;g.dispose();renderer.setRenderTarget(old);renderer.toneMapping=tone;return t}

/* ---------- frame ---------- */
const tapVertex='varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}'
const depthLib=`uniform sampler2D dep;uniform mat4 invP,camW;vec3 vpos(vec2 u){vec4 p=invP*vec4(vec3(u,texture2D(dep,u).x)*2.-1.,1.);return p.xyz/p.w;}`
// Graphics level, shared by every stage and remembered. max never lowers itself; auto follows the frame rate.
const levels={max:'Ən yüksək',high:'Yüksək',auto:'Avtomatik'},stages=[],lamps=[]
let level='max';try{const v=localStorage.getItem('doom.graphics');if(levels[v])level=v}catch{}
const pixels=()=>level==='max'?Math.min(2,Math.max(1,devicePixelRatio)*1.25):Math.min(devicePixelRatio,1.5)
// Registers a shadow light: the highest level doubles its map.
function shadows(light,side){const f=()=>{const n=level==='max'?side*2:side;if(light.shadow.mapSize.x===n)return;light.shadow.mapSize.set(n,n);light.shadow.map?.dispose();light.shadow.map=null};lamps.push(f);light.shadow.mapSize.set(0,0);f()}
function setLevel(v){if(!levels[v])return;level=v;try{localStorage.setItem('doom.graphics',v)}catch{}lamps.forEach(f=>f());stages.forEach(f=>f());document.querySelectorAll('.gfx select').forEach(e=>e.value=v)}
const picker=()=>'<label class="gfx"><span>Qrafika</span><select aria-label="Qrafika keyfiyyəti">'+Object.entries(levels).map(([k,t])=>'<option value="'+k+'"'+(k===level?' selected':'')+'>'+t+'</option>').join('')+'</select></label>'
document.addEventListener('change',e=>{if(e.target.matches?.('.gfx select'))setLevel(e.target.value)})
function create(renderer,resized){
 renderer.toneMapping=T.NoToneMapping
 const flat=new T.OrthographicCamera(-1,1,1,-1,0,1),tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));tri.setAttribute('uv',new T.Float32BufferAttribute([0,0,2,0,0,2],2))
 const quad=new T.Mesh(tri);quad.frustumCulled=false;const pass=new T.Scene();pass.add(quad)
 const mat=(fragmentShader,uniforms)=>new T.ShaderMaterial({vertexShader:tapVertex,fragmentShader:'varying vec2 q;\n'+fragmentShader,uniforms,depthTest:false,depthWrite:false,blending:T.NoBlending})
 const I=()=>new T.Matrix4(),size=new T.Vector2(),U=v=>({value:v})
 const aoMat=mat(`${depthLib}uniform vec2 px;uniform float rad;
  void main(){float z=texture2D(dep,q).x;if(z>=1.){gl_FragColor=vec4(1.);return;}vec3 p=vpos(q),a=vpos(q+vec2(px.x,0.))-p,b=p-vpos(q-vec2(px.x,0.)),c=vpos(q+vec2(0.,px.y))-p,e=p-vpos(q-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
  float an=6.283*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))),o=0.,R=min(rad/-p.z,.16);
  for(int i=0;i<9;i++){float k=(float(i)+.5)/9.,g=an+float(i)*2.4;vec3 d=vpos(q+vec2(cos(g),sin(g)*px.y/px.x)*R*sqrt(k))-p;float l=length(d)+1e-4;o+=max(0.,dot(n,d)/l-.12)*smoothstep(rad*2.2,rad*.3,l);}
  gl_FragColor=vec4(vec3(clamp(1.-o/9.*2.1,0.,1.)),1.);}`,{dep:U(null),invP:U(I()),camW:U(I()),px:U(new T.Vector2()),rad:U(.7)})
 const fogMat=mat(`${depthLib}uniform mat4 shM;uniform sampler2D shT,nz;uniform float hasSh,den,fall,base,far,cT;uniform vec3 eye,sunD,sunC,amb,wind;uniform vec4 gp[4];uniform vec3 gc[4];uniform int steps;
  const vec4 un=vec4(1./(256.*256.*256.),1./(256.*256.),1./256.,1.)*(255./256.);
  float lit(vec3 p){vec4 s=shM*vec4(p,1.);vec3 c=s.xyz/s.w;if(hasSh<.5||c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.)return 1.;return step(c.z,dot(texture2D(shT,c.xy),un)+.002);}
  void main(){vec3 vp=vpos(q);float L=min(length(vp),far);vec3 r=mat3(camW)*normalize(vp);float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));float N=float(steps),ds=L/N,T0=1.;vec3 sum=vec3(0.);
  float c=dot(r,sunD),ph=.16+.9*pow(max(c,0.),5.)+.75*pow(max(c,0.),28.);
  for(int i=0;i<20;i++){if(i>=steps)break;vec3 p=eye+r*ds*(float(i)+j);vec3 w=p*.035+wind*cT;float n=texture2D(nz,w.xz+w.y*.4).r*texture2D(nz,w.xz*2.3-w.y*.6+.3).r;float d=den*exp(-max(p.y-base,0.)*fall)*(.12+n*3.2);float a=1.-exp(-d*ds);sum+=T0*a*(amb+sunC*ph*lit(p));T0*=1.-a;}
  for(int i=0;i<4;i++){if(gp[i].w<=0.)continue;vec3 o=eye-gp[i].xyz;float b=dot(o,r),h=sqrt(max(dot(o,o)-b*b,.02));sum+=gc[i]*gp[i].w*(atan((b+L)/h)-atan(b/h))/h;}
  gl_FragColor=vec4(sum,T0);}`,{dep:U(null),invP:U(I()),camW:U(I()),shM:U(I()),shT:U(null),nz:U(noise()),hasSh:U(0),den:U(0),fall:U(.2),base:U(0),far:U(60),cT:time,eye:U(new V()),sunD:U(new V(0,1,0)),sunC:U(new T.Color()),amb:U(new T.Color()),wind:U(new V(.012,0,.007)),gp:U([0,1,2,3].map(()=>new T.Vector4())),gc:U([0,1,2,3].map(()=>new T.Color())),steps:U(16)})
 const brightMat=mat(`uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 s=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,i==0||i==2?-1.:1.)*px;vec3 c=min(texture2D(t,q+o).rgb,vec3(24.));float l=max(c.r,max(c.g,c.b));c*=max(l-th,0.)/max(l,1e-4);float k=1./(1.+l*.35);s+=c*k;w+=k;}gl_FragColor=vec4(max(s/w,0.),1.);}`,{t:U(null),px:U(new T.Vector2()),th:U(1)})
 const downMat=mat(`uniform sampler2D t;uniform vec2 px;void main(){vec3 s=texture2D(t,q).rgb*4.;s+=texture2D(t,q+px).rgb+texture2D(t,q-px).rgb+texture2D(t,q+vec2(px.x,-px.y)).rgb+texture2D(t,q-vec2(px.x,-px.y)).rgb;gl_FragColor=vec4(s/8.,1.);}`,{t:U(null),px:U(new T.Vector2())})
 const upMat=mat(`uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 s=vec3(0.);s+=texture2D(t,q+vec2(-px.x*2.,0.)).rgb+texture2D(t,q+vec2(px.x*2.,0.)).rgb+texture2D(t,q+vec2(0.,px.y*2.)).rgb+texture2D(t,q-vec2(0.,px.y*2.)).rgb;s+=2.*(texture2D(t,q+px).rgb+texture2D(t,q-px).rgb+texture2D(t,q+vec2(px.x,-px.y)).rgb+texture2D(t,q-vec2(px.x,-px.y)).rgb);gl_FragColor=vec4(texture2D(b,q).rgb+s/12.*k,1.);}`,{t:U(null),b:U(null),px:U(new T.Vector2()),k:U(.85)})
 const endMat=mat(`uniform sampler2D t,ao,fg,bl,dep,nz;uniform vec2 px,hp;uniform float hasAo,hasFg,bloom,expo,film,con,sat,vig,grain,abr,heat,cT,rays,hurt,asp;uniform vec3 lo,hi,rayC,tint;uniform vec2 sunQ;uniform mat4 invP;
  float dz(vec2 u){vec4 p=invP*vec4(0.,0.,texture2D(dep,u).x*2.-1.,1.);return p.z/p.w;}
  vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return b*x;}
  void main(){vec2 u=q;if(heat>0.){float far=smoothstep(8.,45.,-dz(q));u+=(texture2D(nz,q*vec2(2.2,1.3)+vec2(0.,-cT*.09)).rg-.5)*heat*far*smoothstep(.75,.35,q.y);}
  vec2 m=q-.5;float rr=dot(m,m);vec3 c;if(abr>0.){vec2 o=m*rr*abr;c=vec3(texture2D(t,u+o).r,texture2D(t,u).g,texture2D(t,u-o).b);}else c=texture2D(t,u).rgb;c=max(c,0.);
  float z0=dz(u);if(hasAo>.5||hasFg>.5){float w=0.,A=0.;vec4 F=vec4(0.);for(int i=0;i<4;i++){vec2 o=u+(vec2(i==0||i==2?-.5:.5,i<2?-.5:.5)*1.6)*hp;float k=1./(.02+abs(dz(o)-z0)/max(1.,-z0*.05));A+=texture2D(ao,o).r*k;F+=texture2D(fg,o)*k;w+=k;}
   if(hasAo>.5)c*=mix(A/w,1.,smoothstep(.7,2.2,max(c.r,max(c.g,c.b))));if(hasFg>.5){F/=w;c=c*F.a+F.rgb;}}
  if(rays>0.){vec2 dl=(sunQ-u)/18.;vec2 p=u+dl*texture2D(nz,gl_FragCoord.xy/256.).a;float s=0.,g=1.;for(int i=0;i<18;i++){vec3 k=texture2D(bl,p).rgb;s+=max(k.r,k.g)*g*step(.99999,texture2D(dep,clamp(p,0.,1.)).x*step(0.,rays));g*=.93;p+=dl;}c+=rayC*s/18.*rays*exp(-length((sunQ-u)*vec2(asp,1.))*1.5);}
  c+=texture2D(bl,u).rgb*bloom;c*=expo*tint;
  c=film>.5?aces(c):mix(c,.72+.28*(1.-exp(-(c-.72)/.28)),step(.72,c));
  c=pow(clamp(c,0.,1.),vec3(1./2.2));float l=dot(c,vec3(.299,.587,.114));c+=lo*(1.-l)*(1.-l)+hi*l*l;c=mix(vec3(l),c,sat);c=mix(c,c*c*(3.-2.*c),con);
  c=mix(c,vec3(l*1.05,l*.22,l*.2),hurt*smoothstep(.03,.4,rr));c*=1.-vig*smoothstep(.12,.62,rr);c+=(texture2D(nz,gl_FragCoord.xy/256.+fract(cT*vec2(7.13,3.71))).a-.5)*grain*(1.2-l);
  gl_FragColor=vec4(c,1.);}`,{t:U(null),ao:U(null),fg:U(null),bl:U(null),dep:U(null),nz:U(noise()),px:U(new T.Vector2()),hp:U(new T.Vector2()),hasAo:U(0),hasFg:U(0),bloom:U(.6),expo:U(1),film:U(1),con:U(.2),sat:U(1.05),vig:U(.5),grain:U(.035),abr:U(0),heat:U(0),cT:time,rays:U(0),hurt:U(0),asp:U(1),lo:U(new T.Color(0)),hi:U(new T.Color(0)),rayC:U(new T.Color()),tint:U(new T.Color(1,1,1)),sunQ:U(new T.Vector2()),invP:U(I())})
 let main,aoT,fogT,chain=[],W=0,H=0,quality=2,built=-1
 const half={type:T.HalfFloatType,depthBuffer:false,magFilter:T.LinearFilter,minFilter:T.LinearFilter}
 function fit(){
  renderer.getDrawingBufferSize(size);const w=Math.max(2,size.x),h=Math.max(2,size.y);if(w===W&&h===H&&built===quality)return;W=w;H=h;built=quality
  for(const t of [main,aoT,fogT,...chain])t?.dispose();main?.depthTexture?.dispose()
  main=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:quality?4:0,magFilter:T.LinearFilter,minFilter:T.LinearFilter,depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType)})
  const a=w>>1,b=h>>1;aoT=new T.WebGLRenderTarget(a,b,{depthBuffer:false});fogT=new T.WebGLRenderTarget(a,b,half);chain=[]
  for(let i=0,x=a,y=b;i<6&&Math.min(x,y)>7;i++,x>>=1,y>>=1)chain.push([0,1].map(()=>new T.WebGLRenderTarget(x,y,half)))
  chain=chain.flat()}
 const draw=(m,target)=>{quad.material=m;renderer.setRenderTarget(target);renderer.render(pass,flat)}
 // Old shaders wrote display colours straight to the screen; the HDR frame is linear, so convert them once.
 const seen=new WeakSet()
 function adopt(scene){scene.traverse(o=>{for(const m of [].concat(o.material||[]))if(m.isShaderMaterial&&!seen.has(m)){seen.add(m);if(m.userData.linear||m.fragmentShader.includes('<colorspace_fragment>'))continue
  const k=m.fragmentShader.lastIndexOf('}');m.fragmentShader=m.fragmentShader.slice(0,k)+'gl_FragColor.rgb=pow(max(gl_FragColor.rgb,vec3(0.)),vec3(2.2));}';m.needsUpdate=true}})}
 const p=new V(),d=new V();let wait=0,slow=0,calm=0;const times=[]
 function render(scene,cam,look={}){
  fit();if(!(wait--)){adopt(scene);wait=40}
  const ao=quality>1&&look.ao!==0,fog=look.fog&&quality>0,auto=renderer.shadowMap.autoUpdate
  renderer.setRenderTarget(main);renderer.render(scene,cam);renderer.shadowMap.autoUpdate=false
  const inv=cam.projectionMatrixInverse,hx=1/aoT.width,hy=1/aoT.height
  if(ao){const u=aoMat.uniforms;u.dep.value=main.depthTexture;u.invP.value=inv;u.px.value.set(1/W,1/H);u.rad.value=look.ao||.7;draw(aoMat,aoT)}
  if(fog){const u=fogMat.uniforms,f=look.fog,s=f.sun;u.dep.value=main.depthTexture;u.invP.value=inv;u.camW.value=cam.matrixWorld;u.eye.value.setFromMatrixPosition(cam.matrixWorld);u.den.value=f.density;u.fall.value=f.falloff;u.base.value=f.base||0;u.far.value=f.far||60;u.amb.value.set(f.color).multiplyScalar(f.ambient??1);u.sunC.value.set(f.sunColor||0).multiplyScalar(f.sunPower??1);u.steps.value=quality>1?(level==='max'?20:16):9
   if(s){d.setFromMatrixPosition(s.matrixWorld);p.setFromMatrixPosition(s.target.matrixWorld);u.sunD.value.copy(d.sub(p)).normalize()}const map=s?.castShadow&&s.shadow.map;u.hasSh.value=map?1:0;if(map){u.shT.value=map.texture;u.shM.value=s.shadow.matrix}
   for(let i=0;i<4;i++){const g=look.glows?.[i];u.gp.value[i].w=0;if(g&&g.power>0){u.gp.value[i].set(g.at.x,g.at.y,g.at.z,g.power);u.gc.value[i].set(g.color)}}draw(fogMat,fogT)}
  // Bloom: down through the chain, then back up adding each level.
  const n=chain.length/2;brightMat.uniforms.t.value=main.texture;brightMat.uniforms.px.value.set(1/W,1/H);brightMat.uniforms.th.value=look.threshold??1;draw(brightMat,chain[0])
  for(let i=1;i<n;i++){const s=chain[(i-1)*2];downMat.uniforms.t.value=s.texture;downMat.uniforms.px.value.set(1/s.width,1/s.height);draw(downMat,chain[i*2])}
  let last=chain[(n-1)*2];for(let i=n-2;i>=0;i--){upMat.uniforms.t.value=last.texture;upMat.uniforms.b.value=chain[i*2].texture;upMat.uniforms.px.value.set(.5/last.width,.5/last.height);draw(upMat,chain[i*2+1]);last=chain[i*2+1]}
  const u=endMat.uniforms;Object.assign(u.t,{value:main.texture});u.dep.value=main.depthTexture;u.ao.value=aoT.texture;u.fg.value=fogT.texture;u.bl.value=last.texture;u.hp.value.set(hx,hy);u.hasAo.value=+ao;u.hasFg.value=+!!fog;u.invP.value=inv
  u.bloom.value=(look.bloom??.5)/Math.sqrt(n);u.expo.value=look.exposure??1;u.film.value=look.film===false?0:1;u.con.value=look.contrast??.2;u.sat.value=look.saturation??1.05;u.vig.value=look.vignette??.5;u.grain.value=look.grain??.03;u.abr.value=look.aberration||0;u.heat.value=look.heat||0;u.hurt.value=look.hurt||0;u.asp.value=W/H
  u.lo.value.set(look.shadows||0);u.hi.value.set(look.highlights||0);if(look.tint)u.tint.value.copy(look.tint);else u.tint.value.setRGB(1,1,1)
  let rays=0;if(look.rays&&quality>0){p.copy(look.rays.at).project(cam);d.copy(look.rays.at).applyMatrix4(cam.matrixWorldInverse);if(d.z<0){u.sunQ.value.set(p.x*.5+.5,p.y*.5+.5);rays=look.rays.power*Math.max(0,1-Math.max(0,Math.hypot(p.x,p.y)-1.1)*1.6);u.rayC.value.set(look.rays.color)}}u.rays.value=rays
  draw(endMat,null);renderer.shadowMap.autoUpdate=auto}
 renderer.setPixelRatio(pixels());stages.push(()=>{quality=2;slow=calm=0;times.length=0;renderer.setPixelRatio(pixels());resized?.()})
 return {render,get quality(){return quality},set quality(v){quality=v},
  // Watches the typical frame time, so loading hitches do not count. Two slow windows in a row: first drops effects, then resolution.
  // Never flips back during a session, so the picture stays stable.
  pace(real,target=.0186){if(level!=='auto')return;if(document.hidden||real>.2){times.length=slow=0;calm=0;return}if(++calm<60)return;times.push(real);if(times.length<90)return;times.sort((a,b)=>a-b);let sum=0;for(let i=9;i<72;i++)sum+=times[i];const mean=sum/63;times.length=0
   slow=mean>target?slow+1:0;if(slow>1){slow=calm=0;const r=renderer.getPixelRatio();if(quality>1)quality=1;else if(r>.8)renderer.setPixelRatio(Math.max(.75,r*.82));else if(quality)quality=0;else return;return true}}}}

/* ---------- sound of the place ---------- */
// Wind, rain, lava and thunder are synthesised; nothing is downloaded.
function createAir(){
 let bus,nodes=[],kind='',noiseBuf
 function buffer(){if(noiseBuf)return noiseBuf;const b=noiseBuf=audio.createBuffer(1,audio.sampleRate*4,audio.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.97+(Math.random()*2-1)*.03;d[i]=l*6+(Math.random()*2-1)*.18}
  for(let i=0;i<4000;i++){const k=i/4000;d[i]=d[i]*k+d[d.length-4000+i]*(1-k)}return b}
 function wind(type,f,q,vol,lfo=0,depth=0){const s=audio.createBufferSource(),b=audio.createBiquadFilter(),g=audio.createGain();s.buffer=buffer();s.loop=true;s.loopEnd=4-4000/audio.sampleRate;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=vol;s.connect(b).connect(g).connect(bus);s.start(0,Math.random()*3);nodes.push(s)
  if(lfo){const o=audio.createOscillator(),m=audio.createGain();o.frequency.value=lfo;m.gain.value=f*depth;o.connect(m).connect(b.frequency);const v=audio.createGain();v.gain.value=vol*.45;o.connect(v).connect(g.gain);o.start();nodes.push(o)}}
 function drone(f,vol,type='sine'){const o=audio.createOscillator(),g=audio.createGain(),l=audio.createOscillator(),m=audio.createGain();o.type=type;o.frequency.value=f;g.gain.value=vol;l.frequency.value=.05+Math.random()*.08;m.gain.value=vol*.5;l.connect(m).connect(g.gain);o.connect(g).connect(bus);o.start();l.start();nodes.push(o,l)}
 function stop(){if(!bus)return;const b=bus,old=nodes;bus=null;nodes=[];kind='';b.gain.setTargetAtTime(0,audio.currentTime,.3);setTimeout(()=>{old.forEach(n=>{try{n.stop()}catch{}});b.disconnect()},1500)}
 function play(k){
  if(!k||!sound||!audio)return stop();if(k===kind)return;stop();kind=k;bus=audio.createGain();bus.gain.value=0;bus.gain.setTargetAtTime(.5,audio.currentTime,1.1);bus.connect(audio.destination)
  if(k==='hell'){wind('lowpass',120,.8,.3,.07,.4);wind('bandpass',900,1.4,.02,.31,.5);drone(41,.05);drone(61.7,.02,'triangle')}
  if(k==='space'){drone(55,.05);drone(82.6,.028);drone(110.4,.014,'triangle');wind('bandpass',240,3,.035,.05,.4)}
  if(k==='city'){wind('highpass',2600,.4,.055);wind('bandpass',1100,.6,.035,.11,.3);wind('lowpass',260,.7,.11,.06,.5)}
  if(k==='eclipse'){wind('bandpass',340,2.2,.12,.09,.55);wind('bandpass',760,5,.035,.13,.4);drone(73.4,.03);drone(110,.018);drone(146.8,.009,'triangle')}
  if(k==='home'){wind('bandpass',300,2,.06,.08,.5);drone(55,.018)}}
 function thunder(delay=.6,vol=.5){if(!bus)return;const t=audio.currentTime+delay,s=audio.createBufferSource(),b=audio.createBiquadFilter(),g=audio.createGain();s.buffer=buffer();s.playbackRate.value=.6;b.type='lowpass';b.frequency.setValueAtTime(700,t);b.frequency.exponentialRampToValueAtTime(70,t+2.6);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.05);g.gain.exponentialRampToValueAtTime(vol*.35,t+.5);g.gain.exponentialRampToValueAtTime(.0008,t+3.1);s.connect(b).connect(g).connect(bus);s.start(t,Math.random());s.stop(t+3.2)}
 return {play,stop,thunder}}
return {picker,setLevel,shadows,get level(){return level},create,createSky,createAir,stageLight,surface,gem,shaft,motes,rain,noise,time}
})()
