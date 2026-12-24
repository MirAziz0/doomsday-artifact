const roster=[
['Doctor Doom','244c38','b99b51','182e2a','868a97','hood'],
['Thor','162945','e3ae50','192237','f5b67e','e8ad48','long beard cape'],
['Sue Storm','1585cf','edf6ff','ffffff','ffce9c','f2d082','long four'],
['Captain America','273950','edece8','961e33','794129','21181a','goggles beard'],
['Bucky Barnes','16161c','414246','141317','ebb184','231c1b','long beard'],
['Shuri','101422','daa341','181921','151723','cat'],
['Ant-Man','242431','cf1932','15151d','585964','ant'],
['U.S. Agent','181925','b63c40','30171e','e9ab80','mask'],
['Namor','244336','e9ba52','826337','a3633e','191419','beard'],
['The Thing','197abd','f0fafb','edf7ff','bb713e','rock','four'],
['Shang-Chi','831b27','201922','1a1c21','f3be91','21171a'],
['Yelena Belova','222e35','495254','101317','f4bc92','f3e6cb','bob'],
['Beast','f4f6fc','e9b344','1b345a','25395b','101932','coat'],
['Hulk','7c9289','46524a','564d44','e6ab79','30201d','bob'],
['Zirehli keşikçi','555844','ba8641','38372d','614936','guard'],
['Johnny Storm','1689cd','ffffff','edf6ff','ffcb99','f0d294','four'],
['Red Guardian','7e1d2b','f6e9cc','efede4','e1a880','mask','beard'],
['M’Baku','49362d','ab9670','403323','683c29','1d1516','beard'],
['Ghost','171724','3c3949','141521','ad6b49','1d1618','long'],
['Loki','102c23','d7aa51','13201d','f3be8a','191518','long cape'],
['Professor X','20212a','f2e9ce','1d2026','f5bc86','bald'],
['Magneto','1c1b25','485061','181721','efb784','f0f3fc','cape'],
['Nightcrawler','1a1823','763d3a','3e313b','2c3c70','111525','coat'],
['Mystique','1847a7','2664cd','173994','2861c6','a13d27','long'],
['Cyclops','18181e','f6f2ed','1b191e','edb685','603f31','goggles'],
['Gambit','865036','b064a0','595469','e9af7c','42291f','coat'],
['Reed Richards','1686c5','f6faff','f8fcff','eab083','52382b','four beard']
]
// Characters that exist only as GLB files. Classic scenes reuse an existing figure for them.
for(const [id,name,base] of [[27,'Falcon',3],[28,'Black Panther',5],[29,'Haazareth',14]])roster[id]=[name,...roster[base].slice(1).map((v,i)=>i<5&&!/^[0-9a-f]{6}$/.test(v)?'151723':v)]
function forge(T){
const mats=new Map(),geos=new Map()
function geo(type){
if(!geos.has(type)){
let g
if(type==='stamp')g=new T.CircleGeometry(.5,32);else if(type==='round'||type==='block'){
g=new T.BoxGeometry(1,1,1,6,6,6)
const p=g.attributes.position,r=type==='round'?.26:.13
for(let i=0;i<p.count;i++){let v=new T.Vector3().fromBufferAttribute(p,i),u=v.clone().clampScalar(r-.5,.5-r);v.sub(u).normalize().multiplyScalar(r).add(u);p.setXYZ(i,v.x,v.y,v.z)}
g.computeVertexNormals()
}else g=type==='ball'?new T.SphereGeometry(.5,18,12):type==='disk'?new T.CylinderGeometry(.5,.5,1,24):type==='tip'?new T.CylinderGeometry(.02,.5,1,8):type==='gem'?new T.OctahedronGeometry(.5):new T.BoxGeometry(1,1,1)
geos.set(type,g)}
return geos.get(type)}
function mat(c){
if(typeof c!=='string')return c
if(!mats.has(c))mats.set(c,c.startsWith('!')?new T.MeshBasicMaterial({color:'#'+c.slice(1)}):new T.MeshStandardMaterial({color:'#'+c,roughness:.48,metalness:.22}))
return mats.get(c)}
function node(parent,x=0,y=0,z=0){let g=new T.Group();parent?.add(g);g.position.set(x,y,z);return g}
function box(p,c,x,y,z,w,h,d,type='block',a=0){let m=new T.Mesh(geo(type),mat(c));p.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.z=a;return m}
function rod(p,c,A,B,w,end=w){
let a=new T.Vector3(...A),b=new T.Vector3(...B),mid=a.clone().lerp(b,.5),m=box(p,c,...mid.toArray(),w,a.distanceTo(b),w,end?'disk':'tip')
m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());return m}
function badge(p,txt,bg,fg,y=.65,z=.39,size=.37){
const k=txt+bg+fg
if(!mats.has(k)){let el=document.createElement('canvas');el.width=el.height=128
let c=el.getContext('2d');c.fillStyle='#'+bg;c.fillRect(0,0,128,128);c.fillStyle='#'+fg;c.font='900 108px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,64,70)
let tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;mats.set(k,new T.MeshBasicMaterial({map:tex}))}
let m=box(p,mats.get(k),0,y,z,size,size,1,'stamp')}
function build(id){
let [name,suit,trim,boot,skin,hair,tags='']=roster[id],has=x=>tags.includes(x),is=(...a)=>a.includes(id)
let black='10111b',gold='e8ad49',white='e8eef1',steel='8493a5',red='b51b31',glow='!71ffdd',eye=is(22,23)?'!ffdd32':is(0,5,12)?glow:'!f7f6f2'
let root=node(null),body=node(root,0,-.04),head=node(body,0,1.42),arms=[],cape,legs=[]
let heavy=is(0,1,9,17),wide=heavy?1.18:1
const b=(...args)=>box(body,...args),h=(...args)=>box(head,...args)
b(suit,0,.33,0,wide,1.13,.67,'round');b(suit,0,-.22,0,.84,.47,.61)
b(is(13,23)?suit:black,0,-.09,0,.96,.145,.69)
if(!is(13,23))b(trim,0,-.09,.36,.26,.15,.065)
b(skin,0,.97,0,.42,.38,.43)
h(skin,0,.12,0,1.09,1.08,.92,'round')
let helmet=is(0,5,6,14),masked=is(7,16)
if(has('cape')||is(0,18)){
cape=node(body,0,.87,-.29)
for(let j=-4;j<=4;j++){let m=box(cape,id===1?'941929':id===0?'143a2c':suit,j*.169,-1.26,-.23+.03*Math.cos(j*3),.232,2.74-.045*Math.abs(j),.13,'block',j*.038);m.rotation.x=.16}
}
for(let i of [-1,1]){
let arm=node(body,i*(wide/2+.105),.72,0);arms.push(arm)
box(arm,is(1,8)?skin:suit,0,-.29,0,.37,.72,.45,'round')
box(arm,is(1,8,14)?boot:suit,0,-.86,.055,.345,.57,.4)
box(arm,is(2,3,15,26)?boot:is(4,5,6,7,11,18,19,21,24)?black:skin,0,-1.17,.105,.33,.35,.38,'round')
if(!is(4,10,13,18,23,24))box(arm,trim,0,-.97,.07,.37,.105,.42)
if(heavy||helmet||is(3,7,16,19)){
box(arm,is(0,6,14)?steel:suit,0,-.04,0,.51,.37,.57,'round')
box(arm,trim,0,-.14,0,.52,.07,.56)
}
let leg=node(root,i*.254,-.33);legs.push(leg)
box(leg,is(4,7,10,12,17,22,25)?black:suit,0,-.42,0,.417,.94,.51)
box(leg,boot,0,-1.08,.02,.405,.68,.49)
box(leg,boot,0,-1.405,.105,.444,.274,.69)
if(!is(4,10,13,18,23,24))box(leg,trim,0,-.79,.03,.443,.105,.505)
if(is(0,5,6,14,17))box(leg,id===0?steel:trim,0,-.76,.255,.32,.36,.11,'gem')
if(!helmet&&!masked){
h(skin,i*.538,.055,-.01,.135,.278,.22,'round')
if(!is(9,20)){
h(hair,i*.493,.337,0,.164,.51,.833)
h(hair,i*.293,.626,.025,.59,.234,.965,'block',i*.06)
h(hair,i*.241,.54,.432,.493,.172,.194,'block',i*(is(2,11,18,23)?.28:-.13))
if(has('long')||has('bob'))h(hair,i*.558,.01,-.157,.26,has('bob')?.897:1.36,.727,'round',i*.09)
if(has('beard'))h(hair,i*.397,-.205,.297,.187,.31,.269,'round',-i*.26)
}
}
if(masked||helmet){
let shell=id===0?suit:id===6?'383c48':id===14?'454538':suit
h(shell,0,.36,-.048,1.19,.85,1.05,'round')
h(shell,i*.49,.055,.094,.21,.7,.728)
if(!masked)h(id===0?steel:shell,i*.31,-.164,.434,.348,.322,.147,'block',i*.29)
}
h(black,i*.227,.096,.469,.343,.195,.069,'block',i*.12)
h(eye,i*.222,.094,.51,.26,.111,.04,'box',i*.122)
if(!is(5,6,14,22,23))h('191922',i*.194,.092,.538,.107,.119,.02,'box')
h(helmet?trim:black,i*.249,.233,.498,.362,.076,.068,'block',i*(helmet?.34:.161))
if(is(5,12,22))h(id===5?suit:hair,i*.449,.776,.02,.309,.57,.369,'tip',-i*.305)
if(is(3,7,16))for(let j=0;j<3;j++)b(j%2?red:white,i*.194,.44-j*.137,.35,.409,.094,.062,'box',i*(id===3?.448:0))
if(is(1,6,14,17,5,0,19)){
for(let j=0;j<3;j++)b(id===0?'375c49':trim,i*.238,.65-j*.244,.342,.478,.074,.073,'block',i*.392)
if(is(1,0,19))for(let j=0;j<(id===1?3:1);j++)b(id===1?steel:gold,i*.402,.73-j*.297,.356,.252,.252,.126,'ball')
}
if(is(19,0)){
if(id===19){
let pts=[[i*.33,.49,.33],[i*.49,.87,.34],[i*.54,1.17,.27],[i*.44,1.49,.15]]
for(let j=0;j<3;j++)rod(head,gold,pts[j],pts[j+1],.173-j*.025,j===2?0:1)
h(gold,i*.33,.416,.474,.512,.111,.126,'block',i*.43)}
else{
h('173326',i*.558,.136,.159,.292,1.256,.934,'round',i*.129)
h('35654b',i*.329,.559,.486,.769,.246,.24,'block',-i*.416)
h('a7afb8',i*.168,-.043,.521,.196,.173,.077,'gem')
b('29533e',i*.432,.85,.078,.816,.346,.878,'round',-i*.226)
b(gold,i*.373,.735,.491,.124,.124,.065,'ball')
}
}
if(id===6){h(red,i*.213,.106,.54,.247,.117,.052,'round',i*.239);h(steel,i*.59,.216,0,.168,.427,.376);h(red,i*.273,.597,.469,.072,.375,.081)}
if(id===5||id===14){h(trim,i*.273,.326,.505,.094,.565,.092,'block',-i*.737);h(trim,i*.301,-.227,.512,.354,.046,.048,'box',i*.556)}
if(has('coat'))b(suit,i*.536,-.428,-.18,.313,1.874,.594,'block',i*.136)
if(id===12||id===25||id===22)b(id===12?'25395b':id===22?'684332':'924e78',i*.117,.434,.355,.231,.864,.068)
if(id===12)b(white,i*.249,.491,.398,.121,.773,.064,'block',-i*.312)
if(id===8){b(gold,i*.208,.646,.368,.492,.079,.09,'block',i*.477);b('194238',i*.138,.16,.354,.23,.217,.066,'gem')}
if(is(7,16))h(id===16?white:steel,i*.092,.471,.48,.079,.193,.071,'block',-i*.44)
if(id===5)h(gold,i*.449,.78,.079,.208,.306,.254,'tip',-i*.305)
if(id===11||id===18)b('101821',i*.203,.415,.359,.114,.871,.075,'block',i*.39)
if(id===21)b('353040',i*.211,.605,.369,.443,.229,.092,'block',i*.36)
if(id===26)h(steel,i*.514,.253,.235,.177,.281,.384)
if(id===20){b('f6ac13',i*.733,-.686,.15,.309,1.536,1.47,'round');box(leg,black,0,-.578,.252,.347,1.025,.361)}
}
if(!helmet&&!masked&&!is(9,20))h(hair.length===6?hair:suit,0,.247,-.35,1.106,.877,.422)
if(has('long'))h(hair,0,-.071,-.413,1.194,1.461,.334)
if(has('beard')||id===16){h(id===16?steel:hair,0,-.308,.31,.789,.332,.325,'round');h(id===16?steel:hair,0,-.12,.479,.539,.095,.06)}
if(!helmet)h(is(2,11,18,23)?'913640':'3b2023',0,-.203,.485,.256,.045,.033)
if(id===0||id===6){
h(id===0?'abbac2':steel,0,.018,.533,.144,.425,.137,'gem')
h(black,0,-.257,.475,.421,.171,.08)
for(let j=-2;j<=2;j++)h(steel,j*.079,-.253,.526,.025,.144,.04)
if(!id){h('1c432f',0,.71,-.072,1.273,.372,1.082,'round');h('234b36',0,.289,-.452,1.334,1.302,.658,'round')
for(let j=-3;j<=3;j++)b(gold,j*.105,.605+j*j*.013,.494,.126,.041,.05,'ball')}
}
if(id===9)for(let i=-2;i<=2;i++)for(let j=-1;j<=2;j++)h((i+j)%2?'ae6033':'d28447',i*.2,.108+j*.211,.441,.189,.184,.087)
if(has('goggles')){h(trim,0,.107,.531,1.033,.27,.133);h('!fb303a',0,.113,.611,.937,.124,.043)}
if(has('four')){b(white,0,.842,.017,1.04,.134,.745);badge(body,'4',white,'095e99')}
if(is(3,7,16))badge(body,'★',suit,white,.668,.376,.365)
if(id===20){b(gold,0,-1.216,.473,1.665,1.24,1.21,'round');b(black,0,.155,-.399,1.653,2.406,.457,'round');b('ffffff',0,.558,.334,.291,.573,.097,'gem')}
if(id===22)for(let j=0;j<18;j++)b(skin,.82+Math.sin(j*.242)*.371,-1.55+j*.101,-.46,.153,.167,.15,'ball')
if(id===25)b(trim,0,.436,.327,.612,.757,.121,'gem')
if(id===24||id===20)b('e3dcca',0,.57,.344,.345,.562,.093,'gem')
if(id===24)b('6c2b37',0,.5,.402,.104,.407,.061,'gem')
if(id===10)for(let j=0;j<5;j++)b('5e101b',0,.21+j*.129,.345,.779,.044,.034)
if(id===12||id===17)root.scale.set(1.12,1,1.08)
let shield
if(id===3){
  shield=node(arms[0],-.25,-.94,.46)
  shield.rotation.y=-.24
  const bands=[['8c1629',1.61],['cedae4',1.34],['aa1830',1.06],['123968',.79]]
  bands.forEach(([tone,r],j)=>{
    const disc=box(shield,tone,0,0,j*.037,r,.1,r,'disk')
    disc.rotation.x=Math.PI/2
  })
  const star=new T.Shape()
  for(let i=0;i<10;i++){
    const a=(.5+.2*i)*Math.PI,r=i%2?.152:.36
    star[i?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a))
  }
  star.closePath()
  const badge=new T.Mesh(new T.ExtrudeGeometry(star,{depth:.025,bevelSegments:1,bevelSize:.012,bevelThickness:.01}),mat('ecf6ff'))
  badge.position.z=.17;shield.add(badge)
}
return {root,body,head,arms,legs,cape,shield}
}
return {build,box,node}
}
