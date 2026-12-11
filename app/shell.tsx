'use client'
import Link from './link'
import {Camera,Menu,X,ArrowUpLeft} from 'lucide-react'
import {useRef,useState} from 'react'
import {instagram,nav,image,projects} from './data'
export function Social({label=false}:{label?:boolean}){return <a className="social" aria-label="اینستاگرام فینسا دیزاین" href={instagram} target="_blank" rel="noopener noreferrer"><Camera size={19}/>{label&&<span dir="ltr">@finsa_design</span>}</a>}
function Brand(){return <Link className="brand brand-v2" href="/" aria-label="فینسا دیزاین"><svg viewBox="0 0 42 46" aria-hidden="true"><path d="M3 19 21 5l18 14M8 16v22h26V16M13 21h16v13H13zM21 21v13M13 27.5h16M4 42h34" fill="none" stroke="currentColor" strokeWidth="1.25"/></svg><span dir="ltr">FINSA<small>INTERIOR DESIGN</small></span></Link>}
export function Header(){
 const panel=useRef<HTMLDialogElement>(null)
 const [query,set]=useState('')
 const filtered=projects.filter(p=>p[1].includes(query.trim())).slice(0,6)
 return <><header className="header-v2"><Brand/><nav aria-label="ناوبری اصلی">{nav.slice(0,5).map(([url,name])=><Link key={url} href={'/'+url}>{name}</Link>)}</nav><div className="actions"><Social/><Link className="outline headercta" href="/contact">رزرو مشاوره <ArrowUpLeft size={15}/></Link><button className="icon" aria-label="باز کردن منو" aria-haspopup="dialog" onClick={()=>panel.current?.showModal()}><Menu size={23}/></button></div></header>
 <dialog ref={panel} className="menu menu-v2" aria-label="منوی سایت"><button className="icon close" onClick={()=>panel.current?.close()} aria-label="بستن"><X/></button><div className="menugrid"><nav>{[['','خانه'],...nav,['tour','تور ۳۶۰ درجه'],['saved','طرح‌های ذخیره‌شده']].map(([url,name])=><Link key={url} href={'/'+url}>{name}<ArrowUpLeft size={16}/></Link>)}</nav><div><img src={image('v2-cover-mobile')} loading="lazy" alt="حیاط داخلی مفهومی"/><label>جستجوی پروژه<input value={query} onChange={e=>set(e.target.value)}/></label><div className="menu-results">{filtered.map(p=><Link key={p[0]} href={'/projects/'+p[0]}>{p[1]}</Link>)}{!filtered.length&&<p>پروژه‌ای یافت نشد.</p>}</div></div></div></dialog></>
}
export function Footer(){return <footer><div><Brand/><p>فینسا دیزاین · دموی مفهومی معماری داخلی</p></div><div className="footlinks"><Link href="/projects">پروژه‌ها</Link><Link href="/about">درباره فینسا</Link><Link href="/contact">تماس</Link><Link href="/faq">پرسش‌ها</Link><Link href="/privacy">حریم خصوصی</Link><Social label/></div><div className="copyright" dir="ltr">DESIGNED BY HAMID.IWEB</div></footer>}
