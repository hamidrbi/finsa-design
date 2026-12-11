'use client'
import {useEffect,useState} from 'react'
import {image,projects} from './data'
import {materialGroups} from './collection-v2'
import Link from './link'
const format=new Intl.NumberFormat('fa-IR')
const materialMap=new Map(materialGroups.flatMap(group=>group.entries))
type Tile={type:'material'|'project';id:string}
function isTile(value:unknown):value is Tile{
 if(!value||typeof value!=='object'||!('type' in value)||!('id' in value)||typeof value.id!=='string')return false
 return value.type==='material'?materialMap.has(value.id):value.type==='project'&&projects.some(p=>p[0]===value.id)
}
export function MaterialsV2(){
 const [category,choose]=useState('همه')
 const [board,edit]=useState<Tile[]>([])
 const [status,message]=useState('')
 const [query,filter]=useState('')
 const [preview,setPreview]=useState('')
 function toggle(tile:Tile){edit(current=>current.some(t=>t.type===tile.type&&t.id===tile.id)?current.filter(t=>!(t.type===tile.type&&t.id===tile.id)):[...current,tile])}
 function move(i:number,by:number){edit(current=>{const output=[...current];[output[i],output[i+by]]=[output[i+by],output[i]];return output})}
 function restore(){
  try{
   const stored:unknown=JSON.parse(localStorage.getItem('finsa-mood')||'[]')
   if(!Array.isArray(stored))throw Error()
   edit(stored.map(x=>typeof x==='string'?{type:'material',id:x}:x).filter(isTile));message('ترکیب ذخیره‌شده باز شد.')
  }catch{message('خواندن ترکیب ممکن نبود.')}
 }
 return <>
  <div className="toolbar"><label>جستجوی متریال<input value={query} onChange={e=>filter(e.target.value)}/></label></div>
  <div className="filters">{['همه',...materialGroups.map(g=>g.name)].map(name=><button key={name} aria-pressed={name===category} onClick={()=>choose(name)}>{name}</button>)}</div>
  <div className="material-shelf">{materialGroups.filter(g=>category==='همه'||g.name===category).flatMap(g=>g.entries.filter(([name])=>name.includes(query.trim())).map(([name,color])=><button key={name} aria-pressed={board.some(t=>t.type==='material'&&t.id===name)} onClick={()=>{toggle({type:'material',id:name});setPreview(name)}}><span className="swatch" data-kind={g.name} style={{backgroundColor:color}}/><b>{name}</b><small>{g.name}</small></button>))}</div>
  {preview&&<p aria-live="polite">نمونهٔ انتخاب‌شده {preview} · <bdi>{materialMap.get(preview)}</bdi></p>}
  <section id="mood" className="mood-v2"><h2>مودبرد متریال</h2><label>افزودن تصویر به مودبرد<select value="" onChange={e=>e.target.value&&toggle({type:'project',id:e.target.value})}><option value="">انتخاب پروژهٔ مفهومی</option>{projects.map(([id,title])=><option value={id} key={id}>{title}</option>)}</select></label>
  {board.length?<ol className="mood-grid">{board.map((tile,i)=>{const title=tile.type==='project'?projects.find(p=>p[0]===tile.id)?.[1]:tile.id;return <li key={tile.type+tile.id}>{tile.type==='project'?<img src={image(tile.id)} loading="lazy" alt={title}/>:<span className="swatch" style={{backgroundColor:materialMap.get(tile.id)}}/>}<b>{title}</b><div className="toolbar"><button disabled={i===0} onClick={()=>move(i,-1)} aria-label={'انتقال به قبل '+title}>↑</button><button disabled={i===board.length-1} onClick={()=>move(i,1)} aria-label={'انتقال به بعد '+title}>↓</button><button onClick={()=>toggle(tile)} aria-label={'حذف '+title}>حذف</button></div></li>})}</ol>:<p>یک نمونهٔ متریال یا تصویر را برای شروع انتخاب کنید.</p>}
  <div className="toolbar"><button onClick={()=>{try{localStorage.setItem('finsa-mood',JSON.stringify(board));message('در همین مرورگر ذخیره شد.')}catch{message('ذخیره در دسترس نیست.')}}}>ذخیره</button><button onClick={restore}>باز کردن</button><button onClick={()=>{edit([]);message('')}}>پاک کردن انتخاب</button></div><p role="status">{status}</p></section>
 </>
}
const saved=[['finsa-studio','ترکیب آشپزخانه','/studio'],['finsa-plan','چیدمان اتاق','/planner'],['finsa-mood','تابلوی الهام','/materials/#mood']]
function available(){try{return saved.filter(([key])=>localStorage.getItem(key)!==null).map(([key])=>key)}catch{return []}}
export function SavedDesigns(){
 const [items,set]=useState<string[]>([])
 useEffect(()=>{const timer=setTimeout(()=>set(available()),0);return()=>clearTimeout(timer)},[])
 return <div className="worklinks">{saved.map(([key,title,href])=><section className="toolbar saved-row" key={key}><h3>{title}</h3><span>{items.includes(key)?'ذخیره‌شده در این مرورگر':'ذخیره‌ای وجود ندارد'}</span><Link className="outline" href={href}>باز کردن ابزار</Link></section>)}</div>
}
export function KitchenEstimate(){
 const [base,setBase]=useState('5')
 const [wall,setWall]=useState('3')
 const [depth,setDepth]=useState(1)
 const [top,setTop]=useState(2.5)
 const [island,setIsland]=useState(false)
 const [hardware,setHardware]=useState(false)
 const numbers=[base,wall].map(value=>Number(value))
 const valid=[base,wall].every(value=>value.trim()!=='')&&numbers.every(value=>Number.isFinite(value)&&value>=0&&value<=150)&&numbers.some(value=>value>0)
 const rows=[['یونیت‌های زمینی',numbers[0]*9*depth],['یونیت‌های دیواری',numbers[1]*6*depth],['صفحهٔ کابینت',(numbers[0]+(island?2:0))*top],['جزیره و تجهیزات',(island?27:0)+(hardware?12:0)]] as const
 const total=rows.reduce((sum,[,amount])=>sum+amount,0)
 return <div className="split"><div><label>طول کابینت زمینی (متر)<input type="number" min="0" max="150" step=".1" value={base} onChange={e=>setBase(e.target.value)}/></label><label>طول کابینت دیواری (متر)<input type="number" min="0" max="150" step=".1" value={wall} onChange={e=>setWall(e.target.value)}/></label>
  <label>متریال بدنه<select value={depth} onChange={e=>setDepth(+e.target.value)}><option value="1">MDF</option><option value="1.5">روکش چوب</option><option value="2">چوب و یراق ویژه</option></select></label>
  <label>صفحه<select value={top} onChange={e=>setTop(+e.target.value)}><option value="2.5">لمینت</option><option value="7">کوارتز</option><option value="10">سنگ طبیعی</option></select></label>
  <div className="filters"><button aria-pressed={island} onClick={()=>setIsland(!island)}>جزیره</button><button aria-pressed={hardware} onClick={()=>setHardware(!hardware)}>یراق و نور تکمیلی</button></div>
 </div><section aria-live="polite"><p className="eyebrow">برآورد آزمایشی · میلیون تومان</p>{valid?<><h2>{format.format(Math.round(total*.85))} تا {format.format(Math.round(total*1.15))}</h2><dl className="estimate-lines">{rows.map(([title,amount])=><div key={title}><dt>{title}</dt><dd>{format.format(amount)}</dd></div>)}</dl></>:<p>طول‌ها باید بین صفر و ۱۵۰ باشند و یکی بیش از صفر باشد.</p>}<Link className="outline" href="/contact/#request">درخواست مشاوره ↖</Link></section></div>
}
