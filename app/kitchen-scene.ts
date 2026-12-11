import * as THREE from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import type {Design} from './studio-design'
import {image} from './data'

const clamp=THREE.MathUtils.clamp
function surface(kind:string){
 const textureCanvas=document.createElement('canvas')
 const size=256
 textureCanvas.width=textureCanvas.height=size
 const context=textureCanvas.getContext('2d')!
 const pixels=context.createImageData(size,size)
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const i=(y*size+x)*4
  const waves=Math.sin(y*.115+Math.sin(x*.022)*2.1)+Math.sin(y*.37+Math.cos(x*.033))
  const rough=Math.sin(x*12.98+y*78.23)*43758.55
  const noise=rough-Math.floor(rough)
  const wood=kind==='walnut'||kind==='oak'
  const veins=Math.abs(Math.sin(x*.046+y*.025+Math.sin(y*.046)*1.6+Math.cos(x*.03)))
  const joint=kind==='tile'?(x%64<2||y%64<2):kind==='oak'?(y%48<2):false
  const value=joint?135:wood?222+waves*(kind==='walnut'?12:7)+noise*10:kind==='quartz'?216+noise*37:kind==='concrete'?214+noise*28:225-Math.pow(1-veins,kind==='marble'?14:4)*(kind==='marble'?90:27)+noise*12
  for(let n=0;n<3;n++)pixels.data[i+n]=value
  pixels.data[i+3]=255
 }
 context.putImageData(pixels,0,0)
 const map=new THREE.CanvasTexture(textureCanvas)
 map.wrapS=map.wrapT=THREE.RepeatWrapping
 map.anisotropy=4
 return map
}
export function createScene(host:HTMLElement,onLoss:()=>void,onCamera:(angle:number,zoom:number)=>void){
 const scene=new THREE.Scene()
 const camera=new THREE.PerspectiveCamera(42,1,.1,80)
 const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'low-power'})
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.45))
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=THREE.PCFSoftShadowMap
 renderer.toneMapping=THREE.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.18
 host.append(renderer.domElement)
 const environment=new RoomEnvironment()
 const pmrem=new THREE.PMREMGenerator(renderer)
 const lighting=pmrem.fromScene(environment,.06)
 scene.environment=lighting.texture
 environment.dispose();pmrem.dispose()
 const maps=new Map(['walnut','oak','travertine','marble','quartz','tile','concrete'].map(id=>[id,surface(id)]))
 for(const id of ['oak','tile','concrete']){
  const ground=surface(id);ground.repeat.set(id==='concrete'?3:7,id==='concrete'?3:5);maps.set('floor-'+id,ground)
 }
 const material=(color:string,roughness:number,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness})
 const cabinet=material('#76523b',.64),stone=material('#d0bfa5',.44),floor=material('#846d52',.8)
 const wall=material('#d1c5ae',.91),frame=material('#282624',.48,.5),handle=material('#a08057',.36,.78)
 const fabric=material('#dbc6a0',.95),steel=material('#858381',.27,.85),glass=material('#302d2b',.18,.38)
 const garden=new THREE.MeshBasicMaterial({color:'#fff1d2',toneMapped:false})
 const led=new THREE.MeshStandardMaterial({color:'#fff1cd',emissive:'#ffbc73',emissiveIntensity:2,roughness:.5})
 const blocks=new THREE.BoxGeometry(1,1,1)
 const shapes:THREE.BufferGeometry[]=[blocks]
 const bevels=new Map<string,THREE.BufferGeometry>()
 function box(x:number,y:number,z:number,w:number,h:number,d:number,mat:THREE.Material,radius=0,target:THREE.Object3D=scene){
  let geometry:THREE.BufferGeometry=blocks
  if(radius){
   const key=[w,h,d,radius].join(',')
   geometry=bevels.get(key)||new RoundedBoxGeometry(w,h,d,2,radius)
   if(!bevels.has(key)){bevels.set(key,geometry);shapes.push(geometry)}
  }
  const mesh=new THREE.Mesh(geometry,mat)
  mesh.position.set(x,y,z)
  if(!radius)mesh.scale.set(w,h,d)
  mesh.castShadow=true;mesh.receiveShadow=true;target.add(mesh)
  return mesh
 }
 const cylinder=new THREE.CylinderGeometry(1,1,1,24)
 shapes.push(cylinder)
 function round(x:number,y:number,z:number,r:number,h:number,mat:THREE.Material,group:THREE.Object3D=scene){
  const mesh=new THREE.Mesh(cylinder,mat);mesh.scale.set(r,h,r);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh
 }
 box(0,-.08,0,10,.16,9,floor)
 box(0,1.85,-2.95,9,3.7,.12,wall)
 box(0,3.71,-.25,8.7,.11,5.46,wall)
 const outdoor=box(-4.335,1.94,-.05,.012,2.77,5.83,garden)
 outdoor.castShadow=false;outdoor.receiveShadow=false
 box(-4.3,.5,-.05,.14,1,5.8,wall);box(-4.3,3.38,-.05,.14,.64,5.8,wall)
 for(const z of [-2.95,-.95,1.05,2.85])box(-4.29,1.95,z,.13,2.7,.08,frame)
 box(-4.29,2.1,-.05,.13,.06,5.8,frame)
 box(0,.1,-2.29,7.18,.2,.79,frame)
 const doors={frame:new THREE.Group(),fluted:new THREE.Group()};scene.add(doors.frame,doors.fluted)
 function door(x:number,y:number,z:number,w:number,h:number){
  box(x,y,z,w,h,.051,cabinet,.012)
  for(const i of [-1,1]){
   box(x,y+i*(h/2-.022),z+.035,w,.041,.018,cabinet,0,doors.frame)
   box(x+i*(w/2-.02),y,z+.035,.038,h,.018,cabinet,0,doors.frame)
  }
  for(let s=1;s<12;s++)box(x+(s/12-.5)*w,y,z+.03,.016,h,.016,cabinet,0,doors.fluted)
  box(x+w*.24,y+h*.32,z+.065,.12,.025,.04,handle,.009)
 }
 for(let i=0;i<8;i++){
  const x=(i-3.5)*.88
  box(x,.57,-2.37,.864,.84,.83,cabinet)
  door(x,.57,-1.929,.84,.81)
  if(i<5){box(x,2.63,-2.61,.85,1.03,.56,cabinet);door(x,2.63,-2.301,.82,1.01)}
 }
 box(0,1.025,-2.33,7.15,.095,.99,stone,.025)
 box(2.94,1.6,-2.58,.91,2.97,.65,cabinet,.017)
 door(2.94,2.71,-2.237,.86,.75)
 door(2.94,.55,-2.237,.86,.85)
 box(2.94,1.64,-2.225,.83,.68,.07,frame,.025)
 box(2.94,1.62,-2.181,.689,.45,.022,glass,.021)
 box(2.94,1.89,-2.136,.53,.026,.045,handle,.009)
 box(1.70,2.37,-2.48,.78,.13,.47,steel,.016)
 box(1.70,2.66,-2.68,.28,.54,.24,steel,.012)
 box(-1.28,1.57,-2.86,3.7,.98,.08,stone)
 box(-1.28,2.1,-2.615,3.64,.018,.024,led)
 box(1.7,1.08,-2.27,.66,.021,.49,glass,.009)
 for(const x of [1.52,1.87])for(const z of [-2.38,-2.15])round(x,1.098,z,.079,.008,frame)
 box(-1.7,1.083,-2.24,.62,.018,.39,steel,.016)
 round(-1.95,1.24,-2.5,.024,.32,steel)
 round(-1.85,1.398,-2.5,.016,.23,steel).rotation.z=Math.PI/2
 box(.12,.527,.24,2.66,.983,1.13,cabinet,.02)
 for(const x of [-.74,.12,.98])door(x,.525,.824,.82,.86)
 box(.12,1.056,.28,3.16,.13,1.53,stone,.03)
 box(-1.4,.51,.28,.14,1,1.52,stone,.024)
 for(const x of [-.66,.83]){
  round(x,2.68,.22,.21,.23,frame);round(x,2.553,.22,.166,.018,led);round(x,3.14,.22,.012,.73,frame)
  round(x,.7,1.39,.27,.11,fabric)
  round(x,.35,1.39,.034,.64,steel);round(x,.047,1.39,.23,.06,steel)
 }
 round(-.32,1.18,.1,.125,.11,steel)
 for(const i of [-1,0,1])round(-.32+i*.056,1.25,.1,.035,.07,material('#788057',.65))
 const hemisphere=new THREE.HemisphereLight('#fff0d7','#816e5d',1.45)
 scene.add(hemisphere)
 const sun=new THREE.DirectionalLight('#fff3dc',1.55)
 sun.position.set(-5.3,5.8,3.4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.018
 Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7})
 scene.add(sun)
 const pendant=new THREE.PointLight('#ffd395',19,6,2)
 pendant.position.set(.1,2.52,.23);scene.add(pendant)
 let state:Design|undefined
 let lost=false
 let frameId=0
 function render(){if(!lost&&!frameId)frameId=requestAnimationFrame(()=>{frameId=0;if(!lost)renderer.render(scene,camera)})}
 function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h||lost)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);render()}
 const observer=new ResizeObserver(resize);observer.observe(host);resize()
 function apply(mat:THREE.MeshStandardMaterial,key:string,color:string,roughness:number,bump:number){
  const map=maps.get(key)||null
  if(mat.map!==map){mat.map=map;mat.bumpMap=map;mat.needsUpdate=true}
  mat.color.set(color);mat.roughness=roughness;mat.bumpScale=bump
 }
 let drag:{id:number;x:number;angle:number}|undefined
 let plate:THREE.Texture|undefined
 new THREE.TextureLoader().load(image('studio-orchard'),texture=>{
  if(lost){texture.dispose();return}
  plate=texture;texture.colorSpace=THREE.SRGBColorSpace
  garden.map=texture;garden.needsUpdate=true;render()
 })
 const node=renderer.domElement
 function down(e:PointerEvent){if(!state||drag)return;drag={id:e.pointerId,x:e.clientX,angle:state.angle};node.setPointerCapture(e.pointerId)}
 function move(e:PointerEvent){if(drag?.id===e.pointerId&&state)onCamera(clamp(drag.angle+(e.clientX-drag.x)*.006,-1,1),state.zoom)}
 function up(e:PointerEvent){if(drag?.id===e.pointerId)drag=undefined}
 function loss(e:Event){e.preventDefault();lost=true;node.hidden=true;onLoss()}
 node.addEventListener('pointerdown',down);node.addEventListener('pointermove',move);node.addEventListener('pointerup',up);node.addEventListener('pointercancel',up);node.addEventListener('webglcontextlost',loss)
 return {
  update(d:Design){
   if(lost)return
   state=d
   apply(cabinet,d.wood,d.cabinet,d.wood==='paint'?.56:.7,.016)
   apply(stone,d.counter,d.stone,d.counter==='marble'?.28:.49,.011)
   apply(floor,'floor-'+d.ground,d.floor,d.ground==='tile'?.38:.77,.022)
   handle.color.set(d.handle==='steel'?'#9fa4a4':d.handle==='black'?'#292725':'#a88252')
   doors.frame.visible=d.doors==='frame';doors.fluted.visible=d.doors==='fluted'
   const night=d.lighting==='night'
   scene.background=new THREE.Color(night?'#242839':'#c6c8c0')
   scene.environmentIntensity=night?.26:.95
   garden.color.set(night?'#3a3f51':'#fff1d2')
   hemisphere.intensity=night?.35:1.45;sun.intensity=night?.05:d.light*1.35;pendant.intensity=night?d.light*31:8
   led.emissiveIntensity=night?3:1.1
   const angle=d.angle+.44
   camera.position.set(Math.sin(angle)*7.4,3.22,Math.cos(angle)*7.4)
   camera.lookAt(0,1.38,-.45);camera.zoom=d.zoom;camera.updateProjectionMatrix();render()
  },
  dispose(){
   lost=true
   observer.disconnect();cancelAnimationFrame(frameId)
   node.removeEventListener('pointerdown',down);node.removeEventListener('pointermove',move);node.removeEventListener('pointerup',up);node.removeEventListener('pointercancel',up);node.removeEventListener('webglcontextlost',loss)
   const materials=new Set<THREE.Material>()
   scene.traverse(obj=>{if(obj instanceof THREE.Mesh&&!Array.isArray(obj.material))materials.add(obj.material)})
   shapes.forEach(shape=>shape.dispose());materials.forEach(mat=>mat.dispose());maps.forEach(map=>map.dispose());lighting.dispose();plate?.dispose();sun.dispose();renderer.dispose();node.remove()
  }
 }
}
