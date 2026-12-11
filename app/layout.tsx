import localFont from 'next/font/local'
import './style.css'
import './tools-v2.css'
import type {Metadata} from 'next'
import {Header, Footer} from './shell'
import {image} from './data'
const vazirmatn=localFont({src:'../node_modules/@fontsource-variable/vazirmatn/files/vazirmatn-arabic-wght-normal.woff2',weight:'100 900',variable:'--font-vazirmatn',display:'swap',adjustFontFallback:false,fallback:['Tahoma','system-ui']})
export const metadata:Metadata={title:'فینسا دیزاین | تجربهٔ معماری',description:'دموی مفهومی معماری داخلی فینسا دیزاین',robots:{index:false,follow:false},metadataBase:new URL(process.env.NEXT_PUBLIC_BASE_PATH?'https://hamidrbi.github.io':'http://127.0.0.1:3128'),openGraph:{images:[image('v2-cover')]}}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="fa" dir="rtl" className={vazirmatn.variable}><body><a className="skip" href="#main">رفتن به محتوا</a><Header/><main id="main">{children}</main><Footer/></body></html>}