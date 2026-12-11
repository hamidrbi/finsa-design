'use client'
import Link from 'next/link'
import {useRef,useState} from 'react'
import {image,projects,materials} from './data'
export function ProjectList({featured=false}:{featured?:boolean}){
 const [category,set]=useState('همه')
 const items=featured?projects.slice(0,3):projects.filter(p=>category==='همه'||p[2]===category)
 return <>{!featured&&<div className="filters">{['همه','نشیمن','آشپزخانه','اتاق خواب'].map(n=><button key={n} aria-pressed={category===n} onClick={()=>set(n)}>{n}</button>)}</div>}<div className="projectgrid">{items.map(([id,name,kind])=><Link className="project" key={id} href={'/projects/'+id}><img loading="lazy" src={image(id)} alt={name}/><h3>{name}</h3><span>{kind} · طرح مفهومی</span></Link>)}</div></>
}
export function Gallery({ids=projects.map(p=>p[0])}:{ids?:string[]}){
 const [pos,set]=useState(0);const dialog=useRef<HTMLDialogElement>(null)
 const id=ids[pos],title=projects.find(p=>p[0]===id)?.[1]||'فضای مفهومی'
 return <div className="gallery"><img src={image(id)} alt={title} loading="lazy"/><div className="toolbar"><button onClick={()=>set((pos+ids.length-1)%ids.length)}>قبلی</button><button onClick={()=>set((pos+1)%ids.length)}>بعدی</button><button onClick={()=>dialog.current?.showModal()}>بزرگ‌نمایی</button><span aria-live="polite">{title}</span></div><dialog className="photo-dialog" ref={dialog} aria-label={title}><button className="icon" onClick={()=>dialog.current?.close()}>بستن</button><img src={image(id)} alt={title}/></dialog></div>
}
export function Compare(){
 const [amount,set]=useState(50)
 return <><div className="compare"><img src={image('before')} alt="آشپزخانهٔ مفهومی پیش از بازسازی" loading="lazy"/><img src={image('after')} alt="آشپزخانهٔ مفهومی پس از بازسازی" loading="lazy" style={{clipPath:'inset(0 0 0 '+(100-amount)+'%)'}}/><label>مقایسهٔ قبل و بعد بازسازی<input type="range" min="0" max="100" value={amount} onInput={e=>set(+e.currentTarget.value)} onChange={e=>set(+e.target.value)}/></label></div><p>بازسازی مفهومی آشپزخانه با کابینت گردویی و کانتر سنگی.</p></>
}
const number=(n:number)=>new Intl.NumberFormat('fa-IR').format(n)
export function Estimate(){
 const [mode,set]=useState('renovation');const [size,measure]=useState('70');const [quality,qualitySet]=useState(1);const [extras,extra]=useState<string[]>([])
 const cabinet=mode==='cabinet', value=Number(size),valid=Number.isFinite(value)&&value>=1&&value<=2000
 const base=value*(cabinet?9:4)*quality,other=extras.length*(cabinet?9:15)
 return <div className="split"><div><div className="filters">{[['renovation','بازسازی'],['cabinet','کابینت']].map(([id,title])=><button key={id} aria-pressed={mode===id} onClick={()=>{set(id);measure(id==='cabinet'?'6':'70');extra([])}}>{title}</button>)}</div><label>{cabinet?'طول کابینت (متر)':'متراژ (متر مربع)'}<input type="number" min="1" max="2000" value={size} onChange={e=>measure(e.target.value)}/></label><label>سطح متریال<select value={quality} onChange={e=>qualitySet(+e.target.value)}><option value="1">پایه</option><option value="1.5">میانی</option><option value="2">ویژه</option></select></label><div className="filters">{(cabinet?['جزیره','نور کابینت','تجهیزات جانبی']:['کف‌پوش','نورپردازی','رنگ‌آمیزی','کابینت']).map(x=><button key={x} aria-pressed={extras.includes(x)} onClick={()=>extra(extras.includes(x)?extras.filter(y=>y!==x):[...extras,x])}>{x}</button>)}</div></div><div aria-live="polite"><p className="eyebrow">برآورد آزمایشی · میلیون تومان</p>{valid?<><h2>{number(Math.round((base+other)*.85))} تا {number(Math.round((base+other)*1.15))}</h2><p>هزینهٔ پایه {number(base)} · گزینه‌های افزوده {number(other)}</p></>:<p>عددی بین ۱ تا ۲۰۰۰ وارد کنید.</p>}<Link className="outline" href="/contact">درخواست مشاوره ↖</Link></div></div>
}
export function MaterialLab(){
 const [selected,set]=useState<string[]>([]);const [status,message]=useState('')
 function load(){try{const data:unknown=JSON.parse(localStorage.getItem('finsa-mood')||'[]');if(Array.isArray(data))set(data.filter(x=>materials.some(m=>m[0]===x)));message('ترکیب ذخیره‌شده باز شد.')}catch{message('ترکیب در دسترس نیست.')}}
 return <><div className="filters palette">{materials.map(([name,color])=><button key={name} aria-pressed={selected.includes(name)} onClick={()=>set(selected.includes(name)?selected.filter(x=>x!==name):[...selected,name])}><b style={{background:color}}/>{name}</button>)}</div><section id="mood"><h2>مودبرد متریال</h2><p>{selected.join('، ')||'متریال موردنظر را انتخاب کنید.'}</p><div className="toolbar"><button onClick={()=>{try{localStorage.setItem('finsa-mood',JSON.stringify(selected));message('در همین مرورگر ذخیره شد.')}catch{message('ذخیره در دسترس نیست.')}}}>ذخیره</button><button onClick={load}>باز کردن</button><button onClick={()=>set([])}>پاک کردن انتخاب</button></div><p role="status">{status}</p></section></>
}
export function StyleQuiz(){
 const options=[['خطوط صاف','سطوح ساده','بدون تزئین'],['چوب و سنگ طبیعی','رنگ‌های گرم','بافت طبیعی'],['قاب‌بندی و تقارن','رنگ‌های ملایم','جزئیات کلاسیک']]
 const [answers,set]=useState([0,0,0]);const [result,show]=useState('')
 return <form onSubmit={e=>{e.preventDefault();const count=[0,0,0];answers.forEach(a=>count[a]++);show(['مینیمال','طبیعی معاصر','نئوکلاسیک'][count.indexOf(Math.max(...count))])}}>{['فرم','پالت','جزئیات'].map((name,i)=><label key={name}>{name}<select value={answers[i]} onChange={e=>set(answers.map((a,j)=>j===i?+e.target.value:a))}>{options.map((group,n)=><option key={n} value={n}>{group[i]}</option>)}</select></label>)}<button className="button">مشاهده سبک پیشنهادی</button><p role="status">{result}</p></form>
}
type Item={id:string;name:string;x:number;y:number;rotation:number}
export function Planner(){
 const [items,set]=useState<Item[]>([]);const [width,w]=useState(5);const [length,l]=useState(4);const [color,c]=useState('#eee7dc');const [selected,s]=useState('');const [status,m]=useState('')
 const update=(patch:Partial<Item>)=>set(items.map(i=>i.id===selected?{...i,...patch}:i))
 const current=items.find(i=>i.id===selected)
 return <div className="split"><div><label>عرض (متر)<input type="number" min="2" max="15" value={width} onChange={e=>w(+e.target.value)}/></label><label>طول (متر)<input type="number" min="2" max="15" value={length} onChange={e=>l(+e.target.value)}/></label><label>رنگ پلان<input type="color" value={color} onChange={e=>c(e.target.value)}/></label><div className="toolbar">{['مبل','میز','تخت'].map(name=><button key={name} onClick={()=>{const id=crypto.randomUUID();set([...items,{id,name,x:50,y:50,rotation:0}]);s(id)}}>افزودن {name}</button>)}</div><label>انتخاب عنصر<select value={selected} onChange={e=>s(e.target.value)}><option value="">انتخاب کنید</option>{items.map((i,n)=><option key={i.id} value={i.id}>{i.name} {number(n+1)}</option>)}</select></label>{current&&<><label>موقعیت افقی<input type="range" min="10" max="90" value={current.x} onChange={e=>update({x:+e.target.value})}/></label><label>موقعیت عمودی<input type="range" min="10" max="90" value={current.y} onChange={e=>update({y:+e.target.value})}/></label><div className="toolbar"><button onClick={()=>update({rotation:(current.rotation+45)%360})}>چرخش</button><button onClick={()=>{set(items.filter(i=>i.id!==selected));s('')}}>حذف</button></div></>}<div className="toolbar"><button onClick={()=>{set([]);s('');w(5);l(4);c('#eee7dc');m('')}}>بازنشانی</button><button onClick={()=>{try{localStorage.setItem('finsa-plan',JSON.stringify({items,width,length,color}));m('در همین مرورگر ذخیره شد.')}catch{m('ذخیره در دسترس نیست.')}}}>ذخیره</button><button onClick={()=>{try{const raw=localStorage.getItem('finsa-plan');if(!raw){m('چیدمان ذخیره‌شده‌ای وجود ندارد.');return}const saved=JSON.parse(raw);set(saved.items);w(saved.width);l(saved.length);c(saved.color);s('');m('چیدمان باز شد.')}catch{m('چیدمان در دسترس نیست.')}}}>باز کردن</button></div><p role="status">{status}</p></div><div className="plan" style={{aspectRatio:Math.max(2,width)/Math.max(2,length),background:color}} aria-label="پلان اتاق">{items.map(i=><span key={i.id} style={{left:i.x+'%',top:i.y+'%',rotate:i.rotation+'deg'}}>{i.name}</span>)}</div></div>
}
export function Consultation(){
 const [ready,set]=useState(false)
 return <form onSubmit={e=>{e.preventDefault();set(true)}}><label>موضوع مشاوره<select onChange={()=>set(false)}><option>طراحی فضای داخلی</option><option>آشپزخانه و کابینت</option><option>بازسازی</option></select></label><label>متراژ تقریبی (متر مربع)<input required type="number" min="1" max="10000" onChange={()=>set(false)}/></label><button className="button">آماده‌سازی درخواست آزمایشی</button>{ready&&<p role="status">درخواست آزمایشی در این صفحه آماده شد. برای ارتباط، از پیوند اینستاگرام استفاده کنید.</p>}</form>
}