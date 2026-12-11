const prefix=process.env.FINSA_TEST_URL ? new URL(process.env.FINSA_TEST_URL).pathname.replace(/\/$/,'') : ''
const at=(path:string)=>prefix+path
const shots=process.env.FINSA_TEST_URL?'qa/public':'qa/v2'
import {test,expect,devices} from '@playwright/test'
import type {Page} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import {articles} from '../app/articles'
import {projects,services} from '../app/data'
const instagram='https://www.instagram.com/finsa_design/'
async function fullScreenshot(page:Page,name:string){
 await page.addStyleTag({content:'.v2-home *{content-visibility:visible!important}'})
 await page.evaluate(async()=>{
  const visibleImages=[...document.querySelectorAll<HTMLImageElement>('main img')].filter(img=>img.getClientRects().length)
  await Promise.allSettled(visibleImages.map(img=>{img.loading='eager';return img.decode()}))
 })
 await page.screenshot({path:shots+'/'+name+'.png',fullPage:true,animations:'disabled'})
}
test('home, social links, route integrity, mobile Safari and reduced motion',async({page,request},testInfo)=>{
 const errors:string[]=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.goto(at('/'))
 await expect(page.locator('h1')).toContainText('فضا را دوباره')
 await expect(page.locator('.v2-home section')).toHaveCount(30)
 for(const width of [320,360,375,390,414,430,768,1024,1440,1920]){
  await page.setViewportSize({width,height:844})
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
 }
 await expect(page.locator('header a[href="'+instagram+'"]')).toBeVisible()
 await expect(page.locator('footer a[href="'+instagram+'"]')).toBeVisible()
 await page.getByRole('button',{name:'باز کردن منو'}).click()
 await expect(page.getByRole('dialog')).toBeVisible()
 await page.getByLabel('جستجوی پروژه').fill('تالار')
 await expect(page.getByRole('dialog').getByRole('link',{name:'تالار شام'})).toBeVisible()
 await page.keyboard.press('Escape')
 await expect(page.getByRole('dialog')).not.toBeVisible()
 const routes=['projects','services','studio','materials','estimate','journal','about','contact','planner','style','faq','privacy','before-after','tour','saved','kitchen-estimate',...projects.map(([id])=>'projects/'+id),...services.map((_,i)=>'services/'+(i+1)),...articles.map(a=>'journal/'+a.id)]
 for(const path of routes)expect((await request.get(at('/'+path+'/'))).ok(),path).toBe(true)
 await page.goto(at('/contact/'))
 await expect(page.locator('main a[href="'+instagram+'"]')).toBeVisible()
 await expect(page.locator('main a[href="tel:+989123733328"]')).toBeVisible()
 await expect(page.locator('main a[href="tel:+982332343327"]')).toBeVisible()
 await expect(page.getByText('شاهرود، خیابان تهران، کوچه ۲۱ (جنب لوازم یدکی جعفر آقایی)')).toBeVisible()
 await page.getByLabel('متراژ تقریبی (متر مربع)').fill('50')
 await page.getByRole('button',{name:'ادامه',exact:true}).click()
 await page.getByRole('combobox',{name:'سبک',exact:true}).selectOption('مینیمال')
 await page.getByRole('button',{name:'ادامه',exact:true}).click()
 await page.getByLabel('توضیحات').fill('آشپزخانه با نور طبیعی')
 await page.getByRole('button',{name:'مشاهدهٔ خلاصه'}).click()
 await expect(page.getByLabel('متن خلاصه')).toHaveValue(/آشپزخانه با نور طبیعی/)
 await expect(page.getByLabel('متن خلاصه')).toHaveValue(/مینیمال/)
 if(testInfo.project.name==='chromium'){
  await page.context().grantPermissions(['clipboard-read','clipboard-write'])
  await page.getByRole('button',{name:'کپی خلاصه'}).click()
  await expect(page.getByRole('status')).toContainText('خلاصه کپی شد')
  expect(await page.evaluate(()=>navigator.clipboard.readText())).toContain('آشپزخانه با نور طبیعی')
 }
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto(at('/'))
 await expect(page.locator('.blueprint path').first()).toHaveCSS('animation-name','none')
 expect(errors).toEqual([])
 if(testInfo.project.name==='chromium'){
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()
  expect(result.violations.map(v=>v.id)).toEqual([])
 }
})
test('projects, comparison, estimates, planner, moodboard and quiz',async({page})=>{
 await page.goto(at('/projects/'))
 await page.getByRole('button',{name:'آشپزخانه',exact:true}).click()
 await expect(page.locator('.projectgrid a')).toHaveCount(7)
 await page.locator('.projectgrid a').last().click()
 await page.waitForLoadState('networkidle')
 await page.getByRole('button',{name:'بزرگ‌نمایی'}).click()
 await expect(page.getByRole('dialog',{name:'تراورتن سرخ'})).toBeVisible()
 await page.keyboard.press('Escape')
 await page.goto(at('/before-after/'))
 await expect(page.getByRole('combobox',{name:'فضای بازسازی‌شده'}).locator('option')).toHaveCount(9)
 await page.getByRole('combobox',{name:'فضای بازسازی‌شده'}).selectOption({label:'اتاق زیر نورگیر'})
 await expect(page.locator('.compare img').last()).toHaveAttribute('src',/after-3.webp/)
 await page.getByRole('slider').press('End')
 await expect(page.locator('.compare img').last()).toHaveAttribute('style',/inset\(0(?:px)? 0(?:px)? 0(?:px)? 0%\)/)
 await page.goto(at('/estimate/'))
 const modes=page.locator('.filters').first()
 await modes.getByRole('button',{name:'کابینت',exact:true}).click()
 await expect(page.getByLabel('طول کابینت (متر)')).toBeVisible()
 await modes.getByRole('button',{name:'بازسازی',exact:true}).click()
 const area=page.getByLabel('متراژ (متر مربع)')
 await area.press('Control+a');await area.press('0')
 await expect(page.getByText('عددی بین ۱ تا ۲۰۰۰ وارد کنید.')).toBeVisible()
 await page.goto(at('/kitchen-estimate/'))
 const total=page.getByRole('heading',{name:/تا/}).last()
 const before=await total.textContent()
 await page.getByRole('button',{name:'جزیره',exact:true}).click()
 await expect(total).not.toHaveText(before||'')
 await page.goto(at('/planner/'))
 await page.getByRole('button',{name:'افزودن مبل'}).click()
 await page.getByRole('button',{name:'چرخش'}).click()
 await page.getByRole('button',{name:'ذخیره',exact:true}).click()
 await page.reload()
 await page.getByRole('button',{name:'باز کردن',exact:true}).click()
 await expect(page.locator('.plan')).toContainText('مبل')
 await page.goto(at('/materials/'))
 await expect(page.locator('.material-shelf button')).toHaveCount(40)
 await page.getByRole('button',{name:'گردو چوب'}).click()
 await page.getByRole('combobox',{name:'افزودن تصویر به مودبرد'}).selectOption('living-1')
 await page.getByRole('button',{name:'انتقال به قبل خانهٔ آفتاب'}).click()
 await expect(page.locator('.mood-grid li').first()).toContainText('خانهٔ آفتاب')
 await page.getByRole('button',{name:'ذخیره',exact:true}).click()
 await expect(page.getByRole('status')).toContainText('ذخیره شد')
 await page.goto(at('/saved/'))
 await expect(page.getByText('ذخیره‌شده در این مرورگر')).toHaveCount(2)
 await page.goto(at('/style/'))
 await page.getByRole('button',{name:'مشاهده سبک پیشنهادی'}).click()
 await expect(page.getByRole('status')).toContainText('مینیمال')
 await page.goto(at('/journal/'))
 await expect(page.locator('.journal-article')).toHaveCount(12)
})
test('studio and panorama with WebGL and fallback, final screenshots',async({page},testInfo)=>{
 const edge=testInfo.project.name==='chromium'
 if(!edge)await page.addInitScript(()=>{
  const original=HTMLCanvasElement.prototype.getContext
  Object.defineProperty(HTMLCanvasElement.prototype,'getContext',{value:function(this:HTMLCanvasElement,type:string,...args:unknown[]){
   return type.startsWith('webgl')?null:Reflect.apply(original,this,[type,...args])
  }})
 })
 await page.setViewportSize({width:1440,height:950})
 await page.goto(at('/studio/'))
 await expect(page.locator('.canvas img')).toBeVisible()
 await page.getByRole('button',{name:'بارگذاری مدل سه‌بعدی'}).click()
 if(edge)await expect(page.locator('.canvas canvas')).toBeVisible({timeout:18000})
 else await expect(page.getByRole('status')).toContainText('WebGL')
 await page.getByRole('combobox',{name:'نور روز یا شب'}).selectOption('night')
 await page.getByRole('combobox',{name:'طرح درِ کابینت'}).selectOption('fluted')
 await page.getByRole('combobox',{name:'پرداخت دستگیره'}).selectOption('steel')
 if(edge){
  await page.getByRole('button',{name:'نمای تمام‌صفحه'}).click()
  await expect(page.locator('.studio-frame')).toHaveClass(/expanded/)
  await page.keyboard.press('Escape')
  await expect(page.locator('.studio-frame')).not.toHaveClass(/expanded/)
  await page.locator('.canvas').scrollIntoViewIfNeeded()
  await page.locator('.canvas').screenshot({path:shots+'/studio.png',animations:'disabled'})
 }
 await page.getByRole('button',{name:'ذخیرهٔ ترکیب'}).click()
 await expect(page.getByRole('status')).toContainText('ذخیره شد')
 await page.getByRole('button',{name:'بازنشانی'}).click()
 await page.getByRole('button',{name:'بازیابی'}).click()
 await expect(page.getByRole('combobox',{name:'طرح درِ کابینت'})).toHaveValue('fluted')
 await page.goto(at('/tour/'))
 await page.getByRole('button',{name:'ورود به تور ۳۶۰ درجه'}).click()
 if(edge){
  const canvas=page.locator('.tour-canvas canvas')
  await expect(canvas).toBeVisible({timeout:18000})
  const response=await page.request.get(at('/images/panorama.webp'))
  expect(response.ok()).toBe(true)
  await canvas.scrollIntoViewIfNeeded()
  const original=await canvas.screenshot()
  await page.getByRole('button',{name:'چرخش راست'}).click()
  await expect.poll(async()=>!(await canvas.screenshot()).equals(original)).toBe(true)
  await expect.poll(async()=>await canvas.evaluate(node=>node instanceof HTMLCanvasElement&&node.width>0)).toBe(true)
  await page.locator('.tour-canvas').screenshot({path:shots+'/tour.png'})
 }else await expect(page.getByText('نمای ثابت جایگزین برای دستگاه‌های بدون WebGL')).toBeVisible()
 if(edge){
  for(const [route,name] of [['/','home-desktop'],['/projects/kitchen-6/','project'],['/kitchen-estimate/','estimate'],['/before-after/','compare'],['/materials/','materials']]){
   await page.goto(at(route))
   await fullScreenshot(page,name)
  }
  await page.setViewportSize({width:390,height:844})
  await page.goto(at('/'))
  const current=await page.locator('.heroimage').evaluate(node=>(node as HTMLImageElement).currentSrc)
  expect(current).toContain('v2-cover-mobile.webp')
  await fullScreenshot(page,'home-mobile')
 }
})

test('iPhone 13 mobile WebKit interaction and screenshots',async({browser},testInfo)=>{
 test.skip(testInfo.project.name!=='webkit','Use the Safari rendering engine for this case')
 const context=await browser.newContext({...devices['iPhone 13'],baseURL:process.env.FINSA_TEST_URL||'http://127.0.0.1:3127',reducedMotion:'reduce'})
 try{
  const page=await context.newPage()
  await page.goto(at('/'))
  const sizes=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth}))
  expect(sizes).toEqual({viewport:390,document:390})
  await expect(page.locator('.heroimage')).toBeVisible()
  expect(await page.locator('.heroimage').evaluate(node=>(node as HTMLImageElement).currentSrc)).toContain('v2-cover-mobile.webp')
  const heights=await page.locator('.v2-hero .actions a').evaluateAll(elements=>elements.map(node=>node.getBoundingClientRect().height))
  expect(heights[0]).toBe(heights[1])
  await page.getByRole('button',{name:'باز کردن منو'}).tap()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('button',{name:'بستن'}).tap()
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await page.locator('.heroimage').evaluate(node=>(node as HTMLImageElement).decode())
  await page.screenshot({path:shots+'/iphone-13-webkit.png',animations:'disabled',scale:'css'})
 }finally{await context.close()}
})