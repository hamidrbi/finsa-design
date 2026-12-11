'use client'
import {useState} from 'react'
const labels=['نوع پروژه','نوع ملک','متراژ تقریبی (متر مربع)','سبک','محدوده بودجه','خدمات موردنیاز','زمان تقریبی شروع','توضیحات']
const fields=[
 ['طراحی فضای داخلی','آشپزخانه و کابینت','بازسازی','طراحی تجاری'],
 ['آپارتمان','خانهٔ مستقل','ملک تجاری','دفتر'],
 [],
 ['مدرن','مینیمال','طبیعی معاصر','نئوکلاسیک','نیاز به راهنمایی'],
 ['در مرحله بررسی','زیر ۵۰۰ میلیون تومان','۵۰۰ میلیون تا ۱ میلیارد تومان','بیش از ۱ میلیارد تومان'],
 ['طراحی و اجرا','طراحی و انتخاب متریال','بازسازی کامل','کابینت و جزئیات'],
 ['کمتر از یک ماه','یک تا سه ماه','بیش از سه ماه','هنوز مشخص نیست'],
 []
]
const sections=[[0,1,2],[3,4,5],[6,7]]
export function ProjectRequest(){
 const [step,set]=useState(0)
 const [values,update]=useState(fields.map(options=>options[0]||''))
 const [status,message]=useState('')
 const summary=labels.map((label,i)=>label+' — '+(values[i]||'—')).join('\n')
 function save(i:number,value:string){update(current=>current.map((x,j)=>i===j?value:x))}
 async function copy(){
  try{await navigator.clipboard.writeText('درخواست مشاوره فینسا دیزاین\n'+summary);message('خلاصه کپی شد.')}
  catch{message('کپی خودکار در دسترس نبود. می‌توانید متن خلاصه را انتخاب و کپی کنید.')}
 }
 return <div id="request" className="consultation-v2"><p className="eyebrow">درخواست مشاوره · {new Intl.NumberFormat('fa').format(step+1)} از ۴</p>
  {step<3?<form onSubmit={e=>{e.preventDefault();set(step+1);message('')}}>
   <h3>{['اطلاعات ملک','دامنه و بودجه','زمان‌بندی'][step]}</h3>
   {sections[step].map(i=><label key={i}>{labels[i]}{fields[i].length?<select value={values[i]} onChange={e=>save(i,e.target.value)}>{fields[i].map(value=><option key={value}>{value}</option>)}</select>:i===2?<input required type="number" min="1" max="10000" value={values[i]} onChange={e=>save(i,e.target.value)}/>:<textarea maxLength={1000} rows={4} value={values[i]} onChange={e=>save(i,e.target.value)}/>}</label>)}
   <div className="toolbar">{step>0&&<button type="button" onClick={()=>set(step-1)}>مرحلهٔ قبل</button>}<button className="button" type="submit">{step===2?'مشاهدهٔ خلاصه':'ادامه'}</button></div>
  </form>:<div><h3>خلاصهٔ درخواست</h3><p>این خلاصه آمادهٔ کپی است. برای ارسال، می‌توانید آن را در گفت‌وگو با فینسا قرار دهید.</p>
   <label>متن خلاصه<textarea readOnly rows={9} value={summary}/></label>
   <div className="toolbar"><button onClick={()=>set(2)}>ویرایش پاسخ‌ها</button><button className="button" onClick={copy}>کپی خلاصه</button></div><p role="status">{status}</p>
  </div>}
 </div>
}
