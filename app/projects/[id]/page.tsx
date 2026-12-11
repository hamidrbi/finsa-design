import Link from '../../link'
import {notFound} from 'next/navigation'
import {projects,image} from '../../data'
import {Compare,Gallery} from '../../tools'
import {relatedImages} from '../../collection-v2'
export function generateStaticParams(){return projects.map(([id])=>({id}))}
export default async function Page({params}:{params:Promise<{id:string}>}){
 const {id}=await params;const project=projects.find(p=>p[0]===id);if(!project)notFound();const [,name,kind,copy]=project
 return <><section className="wrap banner"><img src={image(id)} alt={name}/><div><Link href="/projects">پروژه‌ها</Link><p className="eyebrow">{kind} · کانسپت اختصاصی</p><h1>{name}</h1></div></section><section className="wrap intro"><h2>ایدهٔ طراحی</h2><p>{copy}</p></section><section className="wrap dark"><h2>گالری کانسپت</h2><Gallery ids={relatedImages(id)}/></section>{id==='walnut'&&<section className="wrap"><Compare/></section>}<section className="wrap worklinks"><h2>کانسپت‌های دیگر</h2>{projects.filter(p=>p[0]!==id&&p[2]===kind).slice(0,4).map(p=><Link key={p[0]} href={'/projects/'+p[0]}>{p[1]} ↖</Link>)}<Link href="/contact">مشاوره ↖</Link></section></>
}