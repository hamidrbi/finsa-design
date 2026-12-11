import Link from 'next/link'
import {Compare} from '../tools'
export const metadata={title:'قبل و بعد بازسازی | فینسا دیزاین'}
export default function BeforeAfter(){return <section className="wrap"><p className="eyebrow">کانسپت آشپزخانه</p><h1>قبل و بعد بازسازی</h1><Compare/><p>در این سناریو، محل پنجره و مسیر رفت‌وآمد حفظ می‌شوند و جزیرهٔ سنگی یک سطح کار مرکزی اضافه می‌کند.</p><Link className="button" href="/studio">تجربهٔ استودیوی آشپزخانه ↖</Link></section>}