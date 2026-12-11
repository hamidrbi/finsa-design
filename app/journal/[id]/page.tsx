import {notFound} from 'next/navigation'
import {articles} from '../../articles'
import {image} from '../../data'
import Link from '../../link'
export function generateStaticParams(){return articles.map(({id})=>({id}))}
export default async function Article({params}:{params:Promise<{id:string}>}){
 const {id}=await params
 const article=articles.find(item=>item.id===id)
 if(!article)notFound()
 return <article><section className="wrap banner"><img src={image(article.image)} alt="فضای مفهومی مرتبط با مقاله"/><div><Link href="/journal">مجلهٔ معماری</Link><h1>{article.title}</h1></div></section><div className="wrap reading">{article.sections.map(([title,copy])=><section key={title}><h2>{title}</h2><p>{copy}</p></section>)}<Link className="outline" href="/journal">همهٔ مقاله‌ها</Link></div></article>
}
