import Link from '../link'
import {notFound} from 'next/navigation'
import {nav,image,services,profile} from '../data'
import {Social} from '../shell'
import {StyleQuiz} from '../style-quiz'
import {Estimate,Planner,ProjectList} from '../tools'
import {KitchenEstimate,MaterialsV2,SavedDesigns} from '../design-tools-v2'
import {ProjectRequest} from '../project-request'
import {articles} from '../articles'
import Studio from '../studio'
const pages=[...nav,['planner','چیدمان اتاق'],['style','شناخت سبک طراحی'],['kitchen-estimate','برآورد کابینت'],['saved','طرح‌های ذخیره‌شده']]
export function generateStaticParams(){return pages.map(([slug])=>({slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const entry=pages.find(p=>p[0]===slug);if(!entry)notFound()
 const asset=slug==='studio'?'stone':slug==='materials'?'material':slug==='projects'?'walnut':'hero'
 return <><section className="banner wrap"><img src={image(asset)} alt="تصویر مفهومی معماری داخلی"/><div><Link href="/">خانه</Link><p className="eyebrow">فینسا دیزاین · دموی مفهومی</p><h1>{entry[1]}</h1></div></section><section className="wrap">
 {slug==='projects'&&<ProjectList/>}
 {slug==='services'&&<><p>طبق بیو اینستاگرام، حوزهٔ فعالیت مجموعه طراحی داخلی و بازسازی صفر تا صد است. زیرخدمات زیر برای دمو پیشنهاد شده‌اند.</p><div className="worklinks">{services.map((name,i)=><Link key={name} href={'/services/'+(i+1)}>{name}<span>↖</span></Link>)}</div></>}
 {slug==='studio'&&<Studio/>}{slug==='materials'&&<MaterialsV2/>}{slug==='estimate'&&<Estimate/>}{slug==='kitchen-estimate'&&<KitchenEstimate/>}{slug==='saved'&&<SavedDesigns/>}{slug==='planner'&&<Planner/>}{slug==='style'&&<StyleQuiz/>}
 {slug==='journal'&&<div className="journal">{articles.map(a=><article className='journal-article' key={a.id}><Link href={'/journal/'+a.id}><img loading='lazy' src={image(a.image)} alt=''/><h3>{a.title}</h3></Link><p>{a.sections[0][1].split('. ')[0]}.</p></article>)}</div>}
 {slug==='about'&&<div className="intro"><h2>هنر زندگی در فضایی متفاوت</h2><p>امیر اسماعیلی در بیوی اینستاگرام فینسا دیزاین، طراحی داخلی و بازسازی صفر تا صد را معرفی می‌کند. این دمو هویت تیره و برنزی پیج را در یک گالری مفهومی معماری بازتاب می‌دهد.</p></div>}
 {slug==='contact'&&<div className="split"><div><h2>ارتباط با فینسا</h2><Social label/><p>مشاوره و هماهنگی با {profile.name}</p><p>{profile.address}</p><div className="toolbar">{profile.phones.map(phone=><a className="outline" key={phone} href={'tel:+98'+phone.slice(1)}><bdi>{phone}</bdi></a>)}</div><p>منبع اطلاعات تماس: بیو اینستاگرام فینسا دیزاین</p></div><ProjectRequest/></div>}
 </section></>
}