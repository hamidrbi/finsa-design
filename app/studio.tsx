'use client'
import {useEffect,useRef,useState} from 'react'
import {image} from './data'
import {initialDesign,finishOptions,normalizeDesign} from './studio-design'
import type {Design} from './studio-design'
type Engine={update:(design:Design)=>void;dispose:()=>void}
const optionLabels={wood:'جنس کابینت',counter:'سنگ کانتر',ground:'جنس کف‌پوش',handle:'پرداخت دستگیره',doors:'طرح درِ کابینت',lighting:'نور روز یا شب'}
export default function Studio(){
 const [design,set]=useState(initialDesign)
 const [active,enable]=useState(false)
 const [status,message]=useState('')
 const [ready,show]=useState(false)
 const [expanded,expand]=useState(false)
 const host=useRef<HTMLDivElement>(null)
 const engine=useRef<Engine|null>(null)
 const state=useRef(design)
 useEffect(()=>{state.current=design;engine.current?.update(design)},[design])
 useEffect(()=>{
  if(!active)return
  let alive=true
  import('./kitchen-scene').then(({createScene})=>{
   if(!alive||!host.current)return
   engine.current=createScene(host.current,()=>{show(false);message('نمای تصویری پس از قطع WebGL فعال شد.')},(angle,zoom)=>set(d=>({...d,angle,zoom})))
   engine.current.update(state.current);show(true);message('')
  }).catch(()=>{if(alive){show(false);message('نمای تصویری فعال است. این دستگاه WebGL را برای استودیو در دسترس قرار نداد.')}})
  return ()=>{alive=false;engine.current?.dispose();engine.current=null}
 },[active])
 useEffect(()=>{
  if(!expanded)return
  function key(e:KeyboardEvent){if(e.key==='Escape')expand(false)}
  window.addEventListener('keydown',key)
  return ()=>window.removeEventListener('keydown',key)
 },[expanded])
 function update<K extends keyof Design>(key:K,value:Design[K]){set(d=>({...d,[key]:value}))}
 return <div className="studio-v2">
  <div className={expanded?'studio-frame expanded':'studio-frame'}><div className="canvas" ref={host} aria-label="پیش‌نمایش آشپزخانه">{!ready&&<img src={image('kitchen-1')} alt="نمای جایگزین آشپزخانهٔ مفهومی"/>}</div>
  {expanded&&<button className="button close-canvas" onClick={()=>expand(false)}>خروج از تمام‌صفحه</button>}</div>
  <div className="toolbar">{!active&&<button onClick={()=>{enable(true);message('مدل در حال بارگذاری است.')}}>بارگذاری مدل سه‌بعدی</button>}{ready&&<button onClick={()=>expand(true)}>نمای تمام‌صفحه</button>}<button onClick={()=>set(initialDesign)}>بازنشانی</button><button onClick={()=>{try{localStorage.setItem('finsa-studio',JSON.stringify(design));message('ترکیب در همین مرورگر ذخیره شد.')}catch{message('ذخیره در دسترس نیست.')}}}>ذخیرهٔ ترکیب</button><button onClick={()=>{try{const raw=localStorage.getItem('finsa-studio');if(!raw){message('ترکیب ذخیره‌شده‌ای وجود ندارد.');return}set(normalizeDesign(JSON.parse(raw)));message('ترکیب بازیابی شد.')}catch{message('بازیابی ترکیب ممکن نیست.')}}}>بازیابی</button></div><p role="status">{status}</p>
  <div className="journal studio-controls">{(Object.keys(finishOptions) as (keyof typeof finishOptions)[]).map(key=><label key={key}>{optionLabels[key]}<select value={design[key]} onChange={e=>update(key,e.target.value)}>{finishOptions[key].map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>)}
   {([['cabinet','رنگ کابینت'],['stone','رنگ کانتر'],['floor','رنگ کف']] as const).map(([key,title])=><label key={key}>{title}<input type="color" value={design[key]} onChange={e=>update(key,e.target.value)}/></label>)}
   <label>شدت نور<input type="range" min=".25" max="3" step=".05" value={design.light} onChange={e=>update('light',+e.target.value)}/></label><label>گردش دوربین<input type="range" min="-1" max="1" step=".025" value={design.angle} onChange={e=>update('angle',+e.target.value)}/></label><label>بزرگ‌نمایی<input type="range" min=".7" max="1.5" step=".05" value={design.zoom} onChange={e=>update('zoom',+e.target.value)}/></label>
  </div>
 </div>
}
