'use client'
import {Component,useState} from 'react'
import type {ReactNode} from 'react'
import dynamic from 'next/dynamic'
import {image} from './data'
const Scene=dynamic(()=>import('./tour-scene'),{ssr:false,loading:()=> <p className="tool-loading">در حال بارگذاری نما…</p>})
class TourBoundary extends Component<{children:ReactNode;fallback:ReactNode},{failed:boolean}>{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?this.props.fallback:this.props.children}
}
export default function Tour(){
 const [active,set]=useState(false)
 const [center,setCenter]=useState({yaw:-Math.PI/2,pitch:0})
 const fallback=<div className="tour-fallback"><img src={image('living-3')} alt="نمای جایگزین فضای مفهومی"/><p>نمای ثابت جایگزین برای دستگاه‌های بدون WebGL</p></div>
 return <><div className="canvas tour-canvas" aria-label="تور تعاملی فضای داخلی">{active?<TourBoundary fallback={fallback}><Scene center={center} onHeading={setCenter} fallback={fallback}/></TourBoundary>:<img src={image('living-3')} alt="پیش‌نمایش فضای تور مفهومی"/>}</div>
 <div className="toolbar">{!active?<button className="button" onClick={()=>set(true)}>ورود به تور ۳۶۰ درجه</button>:<><button onClick={()=>setCenter(v=>({...v,yaw:v.yaw-.35}))}>چرخش راست</button><button onClick={()=>setCenter(v=>({...v,yaw:v.yaw+.35}))}>چرخش چپ</button><button onClick={()=>setCenter(v=>({...v,pitch:Math.min(1.25,v.pitch+.25)}))}>بالا</button><button onClick={()=>setCenter(v=>({...v,pitch:Math.max(-1.25,v.pitch-.25)}))}>پایین</button><button onClick={()=>set(false)}>بستن تور</button></>}</div>
 <p>در نمای ۳۶۰ درجه، تصویر را با ماوس یا لمس بکشید. دکمه‌ها کنترل زاویه را با صفحه‌کلید فراهم می‌کنند.</p></>
}
