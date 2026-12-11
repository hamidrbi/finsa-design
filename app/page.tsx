import Link from './link'
import {ArrowDown,ArrowUpLeft} from 'lucide-react'
import {image,projects} from './data'
import {articles} from './articles'
import {HomeMotion} from './home-motion'
import './v2.css'

const subjects=[
 ['آشپزخانه','kitchen-1','مسیرهای آماده‌سازی و پخت، محل جزیره و دسترسی به وسایل را شکل می‌دهند.','/services/2'],
 ['نشیمن','living-1','اختلاف تراز، نور و جهت مبلمان، مرز مکث و حرکت را تعریف می‌کنند.','/services/7'],
 ['اتاق خواب','rest-1','نور جانبی و سطح بافت‌دار، دامنهٔ روشنایی و بازتاب را آرام می‌کنند.','/services/8'],
 ['فضای تجاری','commerce-2','دید از ورودی به ویترین و پیشخوان، نحوهٔ خواندن فضا را ساده می‌کند.','/services/11'],
 ['طراحی دفتر','commerce-4','آکوستیک، دید به بیرون و گذر میان ایستگاه‌ها در یک پلان سنجیده می‌شوند.','/services/12'],
 ['جزئیات نور','living-8','نور مستقیم برای فعالیت و نور بازتابی برای خواندن شکل فضا به کار می‌رود.','/services/13'],
]
const interactions=[
 ['آزمایشگاه متریال','۴۰ نمونه برای مقایسهٔ رنگ، بافت و پرداخت.','/materials','material'],
 ['مدل سه‌بعدی آشپزخانه','نور روز و شب، درهای کابینت و کانتر را در یک مدل تغییر دهید.','/studio','kitchen-3'],
 ['تور ۳۶۰ درجه','با لمس، ماوس یا کنترل زاویه در فضای داخلی بچرخید.','/tour','living-3'],
 ['چیدمان اتاق','ابعاد اتاق را وارد کنید و موقعیت مبلمان را تغییر دهید.','/planner','rest-9'],
 ['برآورد بازسازی','متراژ، سطح متریال و دامنهٔ کار را برای برآورد آزمایشی وارد کنید.','/estimate','after-2'],
 ['برآورد کابینت','طول زمینی و دیواری، صفحه و تجهیزات را جداگانه محاسبه کنید.','/kitchen-estimate','kitchen-5'],
 ['آزمون سبک','ویژگی‌های دلخواه را انتخاب کنید و سبک و پالت پیشنهادی را ببینید.','/style','rest-8'],
 ['تابلوی الهام','تصاویر و متریال انتخابی را در ترکیبی قابل مرتب‌سازی کنار هم بگذارید.','/materials/#mood','commerce-6'],
 ['طرح‌های ذخیره‌شده','ترکیب استودیو، چیدمان و تابلوی الهام را در همین مرورگر مدیریت کنید.','/saved','rest-4'],
]
function Frame({id,alt}:{id:string;alt:string}){
 return <picture>{id.endsWith('-full')&&<source media="(max-width: 700px)" srcSet={image(id+'-mobile')}/>}<img width="720" height="500" loading="lazy" decoding="async" fetchPriority="low" src={image(id)} alt={alt}/></picture>
}
export default function Home(){
 return <div className="v2-home"><HomeMotion/>
 <link rel="preload" as="image" href={image('v2-cover-mobile')} media="(max-width: 650px)" fetchPriority="high"/>
 <link rel="preload" as="image" href={image('v2-cover')} media="(min-width: 651px)" fetchPriority="high"/>
 <section className="hero v2-hero" aria-labelledby="v2-title">
  <picture><source media="(max-width: 650px)" srcSet={image('v2-cover-mobile')}/><img className="heroimage" src={image('v2-cover')} fetchPriority="high" alt="حیاط داخلی تراورتن در گرگ‌ومیش، با درخت زیتون و انعکاس آب"/></picture>
  <div className="v2-hero-layout"><div className="heroContent">
   <p className="v2-label" dir="ltr">FINSA DESIGN <span/> ARCHITECTURE & INTERIORS</p>
   <h1 id="v2-title">فضا را دوباره <br/>تصور کنید<span>.</span></h1>
   <p>طراحی داخلی و بازسازی در شاهرود</p>
   <div className="actions"><Link className="button" href="/projects">کشف پروژه‌ها <ArrowUpLeft size={18}/></Link><Link className="outline" href="/studio">شروع طراحی فضای من <ArrowUpLeft size={17}/></Link></div>
  </div>
  <svg className="blueprint" viewBox="0 0 160 160" aria-hidden="true"><path pathLength="1" d="M12 14H146V145H12ZM12 62H62V14M62 145V104H146M80 14V47H111V104M12 82H35V118H12M90 69H125V90H90Z"/><path pathLength="1" d="M6 22V9H21M137 9H152V22M6 139V151H21M137 151H152V139M52 62a10 10 0 0 1 10 10M80 47a12 12 0 0 0 12 12"/></svg>
  </div>
  <div className="herofoot"><a href="#philosophy"><ArrowDown size={16}/> آغاز روایت</a><span>فینسا دیزاین · گالری مفهومی</span><span dir="ltr">SHAHROUD, IRAN</span></div>
 </section>
 <section className="wrap intro v2-intro" id="philosophy"><div><p className="v2-cap">بیانیهٔ طراحی</p><h2>از رفتارِ نور<br/>تا زندگی در فضا.</h2></div><p>طراحی از مشاهده شروع می‌شود. در خانه‌ای که نور از یک سو وارد می‌شود، از خط پلان تا پرداخت آخرین سطح، هر انتخاب روی جریان روزمره اثر دارد.</p></section>
 <section className="wrap v2-exhibit"><div className="sectionhead"><div><p className="v2-cap">پروژه‌های مفهومی</p><h2>فضاهای منتخب</h2></div><Link className="underlink" href="/projects">مشاهدهٔ مجموعه <ArrowUpLeft size={16}/></Link></div>
 <div className="v2-strip" aria-label="گالری افقی کانسپت‌ها" tabIndex={0}>{[projects[5],projects[12],projects[22],projects[8],projects[18]].map(([id,title,category])=><Link className="v2-strip-item" key={id} href={'/projects/'+id}><Frame id={id} alt={title}/><div><h3>{title}</h3><span>{category}</span></div></Link>)}</div></section>
 <section className="v2-feature v2-dark" data-editorial><figure><Frame id="atrium-full" alt="حیاط داخلی با درخت زیتون"/></figure><div><p className="v2-cap">پروژهٔ مفهومی</p><h2>خانه‌ای گردِ درخت زیتون</h2><p>دید به درخت از سه سمت حفظ شده است. اختلاف تراز سنگی، ناحیهٔ نشستن را از مسیر روزمره جدا می‌کند.</p><Link className="underlink" href="/projects/living-3">مطالعهٔ کانسپت <ArrowUpLeft size={16}/></Link></div></section>
 <section className="wrap intro" id="services"><div><p className="v2-cap">خدمات معرفی‌شدهٔ مجموعه</p><h2>طراحی داخلی<br/>و بازسازی</h2></div><div><p>بررسی ابعاد، نیازهای روزمره و ظرفیت بازسازی، مسیر انتخاب پلان و مصالح را مشخص می‌کند.</p><Link className="underlink" href="/services">مشاهدهٔ خدمات <ArrowUpLeft size={16}/></Link></div></section>
 <div className="v2-subjects wrap">{subjects.map(([title,id,copy,href])=><section className="v2-subject" key={id} data-editorial><Frame id={id} alt={title+'، مطالعهٔ مفهومی'}/><div><h2>{title}</h2><p>{copy}</p><Link className="underlink" href={href}>معرفی زمینهٔ طراحی <ArrowUpLeft size={14}/></Link></div></section>)}</div>
 <section className="v2-feature v2-dark v2-reverse" data-editorial><figure><Frame id="after-1" alt="آشپزخانهٔ مفهومی پس از طراحی مجدد"/></figure><div><p className="v2-cap">مطالعات بازسازی</p><h2>قبل و بعد<br/>در قاب ثابت</h2><p>نمونه‌ها را با اسلایدر مقایسه کنید و تغییر سطوح، نور و چیدمان را در هر اتاق ببینید.</p><Link className="button" href="/before-after">مقایسهٔ بازسازی‌ها <ArrowUpLeft size={17}/></Link></div></section>
 <section className="wrap intro"><h2>آزمایش طرح<br/>پیش از اجرا</h2><p>با تغییر ترکیب متریال و چیدمان در ابزارها، تصمیم‌ها را برای گفت‌وگو با طراح آماده کنید.</p></section>
 <div className="v2-workbench wrap">{interactions.map(([title,copy,href,id])=><section className="v2-tool" key={id}><Link href={href}><Frame id={id} alt="فضای مفهومی مرتبط"/></Link><div><h2><Link href={href}>{title}</Link></h2><p>{copy}</p></div><Link aria-label={'باز کردن '+title} className="outline" href={href}><ArrowUpLeft size={18}/></Link></section>)}</div>
 <section className="wrap v2-dark v2-steps"><h2>مسیر همکاری</h2><ol><li><h3>شناخت فضا</h3><p>معرفی ملک، برداشت و ثبت اولویت‌ها.</p></li><li><h3>تصمیم دربارهٔ طرح</h3><p>بررسی پلان، تصویر مفهومی و نمونهٔ متریال.</p></li><li><h3>برنامه‌ریزی اجرا</h3><p>تنظیم جزئیات، بودجه و ترتیب کارها.</p></li></ol></section>
 <section className="wrap v2-feature v2-detail" data-editorial><figure><Frame id="stone-full" alt="جزیرهٔ تراورتن سرخ و چوب شیاردار"/></figure><div><h2>هم‌نشینی سنگ و چوب</h2><p>سایهٔ کنار هر شیار، ریتم پیشانی جزیره را مشخص می‌کند. سنگ مات نقش پررنگ‌تری در نور روز پیدا می‌کند.</p><Link className="underlink" href="/projects/kitchen-6">جزئیات کانسپت <ArrowUpLeft size={16}/></Link></div></section>
 <section className="wrap v2-library"><div className="sectionhead"><h2>مجلهٔ معماری</h2><Link className="underlink" href="/journal">همهٔ مقالات <ArrowUpLeft size={16}/></Link></div><div className="journal">{articles.slice(0,3).map(a=><article key={a.id}><Link href={'/journal/'+a.id}><Frame id={a.image} alt=""/><h3>{a.title}</h3></Link><p>{a.sections[0][1].split('。')[0].split('. ')[0]}.</p></article>)}</div></section>
 <section className="wrap intro"><h2>پرسش‌های متداول</h2><div><details><summary>تصاویر چه فضاهایی را نشان می‌دهند؟</summary><p>گالری، مطالعات مفهومی اختصاصی این نسخه را نمایش می‌دهد.</p></details><details><summary>مبلغ برآورد چگونه محاسبه می‌شود؟</summary><p>با ضرایب آزمایشی و گزینه‌هایی که انتخاب می‌کنید.</p></details><Link className="underlink" href="/faq">همهٔ پرسش‌ها <ArrowUpLeft size={16}/></Link></div></section>
 <section className="wrap v2-feature v2-detail v2-reverse" data-editorial><figure><Frame id="commerce-8" alt="جانمایی میزها و تیغه‌های چوبی در دفتر مفهومی"/></figure><div><h2>پلان در مقیاس زندگی</h2><p>پهنای مسیر، شعاع باز شدن درها و فاصلهٔ میزها تعیین می‌کنند که پلان در زمان استفاده چطور کار کند.</p><Link className="underlink" href="/planner">آزمایش در ابزار چیدمان <ArrowUpLeft size={16}/></Link></div></section>
 <section className="wrap intro"><h2>برای جلسهٔ طراحی چه آماده کنیم؟</h2><div><p>ابعاد اولیه، سه تصویر الهام، زمان تقریبی و مهم‌ترین محدودیت بودجه را یادداشت کنید. در درخواست مشاوره، یک خلاصهٔ قابل کپی می‌گیرید.</p><Link className="underlink" href="/contact/#request">آماده‌سازی خلاصه <ArrowUpLeft size={16}/></Link></div></section>
 <section className="wrap intro v2-contact"><h2>مشاوره در شاهرود</h2><div><p>شاهرود، خیابان تهران، کوچه ۲۱، جنب لوازم یدکی جعفر آقایی</p><Link className="underlink" href="/contact">شماره‌ها و نشانی <ArrowUpLeft size={16}/></Link></div></section>
 <section className="wrap v2-dark finalcta"><p className="v2-cap">درخواست مشاوره</p><h2>از فضای شما شروع می‌کنیم.</h2><Link className="button" href="/contact/#request">آماده‌سازی درخواست <ArrowUpLeft size={16}/></Link></section>
 </div>
}
