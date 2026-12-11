import Link from '../../link'
import {notFound} from 'next/navigation'
import {services,image} from '../../data'
export function generateStaticParams(){return services.map((_,i)=>({id:String(i+1)}))}
export default async function Page({params}:{params:Promise<{id:string}>}){
 const {id}=await params;const name=services[Number(id)-1];if(!name)notFound()
 return <><section className="wrap banner"><img src={image(Number(id)<6?'stone':'hero')} alt="فضای مفهومی"/><div><Link href="/services">خدمات پیشنهادی</Link><h1>{name}</h1></div></section><section className="wrap intro"><h2>فرآیند پیشنهادی</h2><ol><li>ثبت نیازها و برداشت ابعاد فضا</li><li>بررسی طرح و انتخاب نمونهٔ متریال</li><li>آماده‌سازی جزئیات طرح برای بررسی اجرایی</li></ol></section><section className="wrap actions"><Link className="outline" href="/projects">گالری مفهومی</Link><Link className="button" href="/contact">مشاوره ↖</Link></section></>
}