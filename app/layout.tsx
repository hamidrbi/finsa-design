import '@fontsource-variable/vazirmatn'
import './style.css'
import type {Metadata} from 'next'
import {Header, Footer} from './shell'
import {image} from './data'
export const metadata:Metadata={title:'فینسا دیزاین | هنر زندگی',description:'دموی مفهومی معماری داخلی فینسا دیزاین',robots:{index:false,follow:false},metadataBase:new URL(process.env.NEXT_PUBLIC_BASE_PATH?'https://hamidrbi.github.io':'http://127.0.0.1:3128'),openGraph:{images:[image('hero')]}}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="fa" dir="rtl"><body><a className="skip" href="#main">رفتن به محتوا</a><Header/><main id="main">{children}</main><Footer/></body></html>}