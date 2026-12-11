'use client'
import {useState} from 'react'
import Link from './link'
const styles=[
 {name:'مینیمال',project:'kitchen-5',colors:['#E4D9C5','#AE9F88','#3B3834'],material:'گچ آهکی، بلوط روشن، سنگ مات'},
 {name:'ژاپندی',project:'rest-1',colors:['#DFD1B8','#94714D','#5C5544'],material:'کتان، پارکت بلوط، گچ آهکی'},
 {name:'مدرن',project:'kitchen-3',colors:['#D5C9B6','#838581','#2F3130'],material:'کوارتز، فولاد ساتن، شیشهٔ دودی'},
 {name:'کلاسیک',project:'kitchen-9',colors:['#F0E7D7','#A9A17C','#79553E'],material:'آجر دستی، چوب قاب‌دار، برنج مات'},
 {name:'نئوکلاسیک',project:'rest-2',colors:['#E7DCCC','#B8A086','#744D3B'],material:'گچ آهکی، تراورتن، پارچهٔ کرم'},
 {name:'صنعتی',project:'commerce-4',colors:['#B0A797','#5E625F','#292C2A'],material:'بتن، فلز زغالی، چوب دودی'},
 {name:'اسکاندیناوی',project:'living-1',colors:['#F0EEE4','#C6AF88','#868B79'],material:'توس، کتان، سنگ آهک'},
 {name:'لوکس معاصر',project:'kitchen-6',colors:['#CFB89D','#9A5943','#554239'],material:'تراورتن سرخ، گردو، برنز'}
]
const questions=[
 ['فرم غالب',['خطوط صاف و حجم ساده','لبه‌های نرم و فرم طبیعی','قاب‌بندی و تقارن','حجم‌های سنگین و سازهٔ نمایان'],[[0,2],[1,6],[3,4],[5,7]]],
 ['پالت ترجیحی',['کرم و زغالی','بژ و چوب روشن','عاجی و طلایی مات','سنگ تیره و رنگ معدنی'],[[0,2],[1,6],[3,4],[5,7]]],
 ['متریال مورد علاقه',['گچ و سنگ ساده','پارچه و چوب روشن','چوب قاب‌دار و برنج','سنگ رگه‌دار و فلز'],[[0,4],[1,6],[3,7],[2,5]]],
 ['حس فضا',['آرام و بسیار خلوت','صمیمی و طبیعی','منظم و رسمی','جسور و سینمایی'],[[0,1],[1,6],[3,4],[5,7]]],
 ['نور شب',['نور خطی با منبع پنهان','آباژور کوچک و نور نرم','چراغ شاخص و قرینه','نور متمرکز روی بافت'],[[0,2],[1,6],[3,4],[5,7]]],
] as const
export function StyleQuiz(){
 const [answers,set]=useState(questions.map(()=>0))
 const [result,show]=useState<number|null>(null)
 const current=result===null?null:styles[result]
 return <div className="split"><form onSubmit={e=>{e.preventDefault();const count=styles.map(()=>0);answers.forEach((value,i)=>questions[i][2][value].forEach((styleIndex)=>count[styleIndex]++));show(count.indexOf(Math.max(...count)))}}>
  {questions.map(([title,options],i)=><label key={title}>{title}<select value={answers[i]} onChange={e=>set(a=>a.map((value,j)=>i===j?+e.target.value:value))}>{options.map((item,j)=><option value={j} key={item}>{item}</option>)}</select></label>)}
  <button className="button">مشاهده سبک پیشنهادی</button>
 </form>{current?<section role="status"><p className="eyebrow">سبک پیشنهادی</p><h2>{current.name}</h2><div className="quiz-swatches">{current.colors.map(color=><span key={color} style={{background:color}} aria-label={color}/>)}</div><p>{current.material}</p><Link className="outline" href={'/projects/'+current.project}>مشاهدهٔ کانسپت مرتبط</Link></section>:<p>گزینه‌های نزدیک به سلیقه‌تان را انتخاب کنید تا سبک، پالت و متریال پیشنهادی را ببینید.</p>}</div>
}
