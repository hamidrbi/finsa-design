'use client'
import {Canvas,useThree} from '@react-three/fiber'
import {PerspectiveCamera,useTexture} from '@react-three/drei'
import {Suspense,useEffect,useRef} from 'react'
import type {ReactNode} from 'react'
import {BackSide,Euler,SRGBColorSpace} from 'three'
import type {Texture} from 'three'
import {image} from './data'
type Angle={yaw:number;pitch:number}
function setColorSpace(map:Texture){map.colorSpace=SRGBColorSpace;map.needsUpdate=true}
function Panorama({center,onHeading}:{center:Angle;onHeading:(angle:Angle)=>void}){
 const map=useTexture(image('panorama'),setColorSpace)
 const {camera,gl,invalidate}=useThree()
 const heading=useRef({yaw:0,pitch:0})
 const rotation=useRef(new Euler(0,0,0,'YXZ'))
 useEffect(()=>{
  heading.current=center
  camera.quaternion.setFromEuler(rotation.current.set(center.pitch,center.yaw,0,'YXZ'))
  invalidate()
 },[camera,center,invalidate])
 useEffect(()=>{
  const canvas=gl.domElement
  let drag:{id:number;x:number;y:number}|undefined
  function down(e:PointerEvent){if(drag)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)}
  function move(e:PointerEvent){if(drag?.id!==e.pointerId)return;const yaw=heading.current.yaw+(e.clientX-drag.x)*.006;const pitch=Math.max(-1.4,Math.min(1.4,heading.current.pitch+(e.clientY-drag.y)*.006));heading.current={yaw,pitch};drag={id:e.pointerId,x:e.clientX,y:e.clientY};camera.quaternion.setFromEuler(rotation.current.set(pitch,yaw,0,'YXZ'));invalidate()}
  function up(e:PointerEvent){if(drag?.id===e.pointerId){drag=undefined;onHeading(heading.current)}}
  canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up)
  return ()=>{canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointercancel',up)}
 },[camera,gl,invalidate,onHeading])
 return <mesh><sphereGeometry args={[15,40,28]}/><meshBasicMaterial side={BackSide} map={map} toneMapped={false} onBeforeCompile={shader=>{shader.fragmentShader=shader.fragmentShader.replace("#include <map_fragment>","#include <map_fragment> \n diffuseColor.rgb *= 1.04;")}}/></mesh>
}
export default function TourScene({center,fallback,onHeading}:{center:Angle;fallback:ReactNode;onHeading:(angle:Angle)=>void}){
 return <Canvas frameloop="demand" dpr={[1,1.35]} fallback={fallback} gl={{antialias:false}}><PerspectiveCamera makeDefault position={[0,0,0]} fov={75}/><Suspense fallback={null}><Panorama center={center} onHeading={onHeading}/></Suspense></Canvas>
}
