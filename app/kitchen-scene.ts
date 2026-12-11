import * as THREE from 'three'
export function createScene(host:HTMLElement){
 const scene=new THREE.Scene()
 scene.background=new THREE.Color('#d7cbb9')
 const camera=new THREE.PerspectiveCamera(42,1,.1,80)
 const renderer=new THREE.WebGLRenderer({antialias:true})
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.6))
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=THREE.PCFSoftShadowMap
 renderer.toneMapping=THREE.ACESFilmicToneMapping
 host.append(renderer.domElement)
 const cabinet=new THREE.MeshStandardMaterial({roughness:.7})
 const stone=new THREE.MeshStandardMaterial({roughness:.35})
 const floor=new THREE.MeshStandardMaterial({roughness:.85})
 const wall=new THREE.MeshStandardMaterial({color:'#dbcbb6'})
 const metal=new THREE.MeshStandardMaterial({color:'#332f29',metalness:.65,roughness:.4})
 const fabric=new THREE.MeshStandardMaterial({color:'#eee0be',roughness:.9})
 const geometry=new THREE.BoxGeometry(1,1,1)
 function box(x:number,y:number,z:number,w:number,h:number,d:number,mat:THREE.Material){
  const mesh=new THREE.Mesh(geometry,mat)
  mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh)
 }
 box(0,-.08,0,9,.16,8,floor)
 box(0,1.7,-2.8,8,3.4,.15,wall)
 for(let i=0;i<8;i++){
  const x=(i-3.5)*.8
  box(x,.49,-2.25,.78,.96,.78,cabinet)
  box(x,.68,-1.84,.16,.026,.046,metal)
  if(i<6){box(x,2.4,-2.42,.78,.86,.54,cabinet);box(x,2.08,-2.13,.14,.026,.03,metal)}
 }
 box(0,1.01,-2.24,6.45,.09,.91,stone)
 box(0,.52,.2,2.65,.96,1.1,cabinet)
 box(0,1.04,.24,2.95,.14,1.44,stone)
 box(-1.39,.51,.24,.14,1.03,1.44,stone)
 for(const x of [-.68,.67]){
  box(x,.62,1.44,.45,.11,.44,fabric)
  for(const off of [-.16,.16])for(const offset of [-.16,.16])box(x+off,.29,1.44+offset,.038,.58,.038,metal)
  box(x,2.62,.24,.38,.16,.38,metal);box(x,3.07,.24,.018,.8,.018,metal)
 }
 scene.add(new THREE.HemisphereLight('#fff0d7','#75634e',2.1))
 const sun=new THREE.DirectionalLight('#fff1dd',1.55)
 sun.position.set(-4,7,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0005
 scene.add(sun)
 function render(){renderer.render(scene,camera)}
 const resize=new ResizeObserver(()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);render()})
 resize.observe(host)
 return {update(d:{cabinet:string;stone:string;floor:string;light:number;angle:number;zoom:number}){
  cabinet.color.set(d.cabinet);stone.color.set(d.stone);floor.color.set(d.floor);sun.intensity=d.light
  camera.position.set(Math.sin(d.angle+.34)*8,4.2,Math.cos(d.angle+.34)*8);camera.lookAt(0,1.15,-.55);camera.zoom=d.zoom;camera.updateProjectionMatrix();render()
 },dispose(){resize.disconnect();geometry.dispose();[cabinet,stone,floor,wall,metal,fabric].forEach(m=>m.dispose());sun.dispose();renderer.dispose();renderer.domElement.remove()}}
}