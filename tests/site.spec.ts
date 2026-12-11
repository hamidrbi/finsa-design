import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test('home, social links, route integrity and responsive widths',async({page,request},testInfo)=>{
 const errors:string[]=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.goto('/')
 await expect(page.locator('h1')).toContainText('فضا را دوباره')
 for(const width of [320,360,375,390,414,430,768,1024,1440,1920]){
  await page.setViewportSize({width,height:900})
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
 }
 const instagram='https://www.instagram.com/finsa_design/'
 await expect(page.locator('header a[href="'+instagram+'"]')).toBeVisible()
 await expect(page.locator('footer a[href="'+instagram+'"]')).toBeVisible()
 await page.getByRole('button',{name:'باز کردن منو'}).click()
 await expect(page.getByRole('dialog')).toBeVisible()
 await page.keyboard.press('Escape')
 await expect(page.getByRole('dialog')).not.toBeVisible()
 for(const path of ['projects','services','studio','materials','estimate','journal','about','contact','planner','style','faq','privacy','before-after',...['walnut','stone','still','ivory','supper'].map(id=>'projects/'+id),...Array.from({length:16},(_,i)=>'services/'+(i+1))]){
  expect((await request.get('/'+path+'/')).ok(),path).toBe(true)
 }
 await page.goto('/contact/')
 await expect(page.locator('main a[href="'+instagram+'"]')).toBeVisible()
 await page.getByLabel('متراژ تقریبی (متر مربع)').fill('50')
 await page.getByRole('button',{name:'آماده‌سازی درخواست آزمایشی'}).click()
 await expect(page.getByRole('status')).toContainText('آماده شد')
 expect(errors).toEqual([])
 if(testInfo.project.name==='chromium'){
  await page.goto('/')
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()
  expect(result.violations.map(v=>v.id)).toEqual([])
 }
})
test('project filter, comparison, studio, estimate and saved selections',async({page},testInfo)=>{
 await page.goto('/projects/')
 await page.getByRole('button',{name:'آشپزخانه',exact:true}).click()
 await expect(page.locator('.projectgrid a')).toHaveCount(1)
 await page.locator('.projectgrid a').click()
 await page.getByRole('button',{name:'بزرگ‌نمایی'}).click()
 await expect(page.getByRole('dialog')).toBeVisible()
 await page.keyboard.press('Escape')
 await page.goto('/')
 await page.getByRole('slider').press('End')
 await expect(page.locator('.compare img').last()).toHaveAttribute('style',/inset\(0(?:px)? 0(?:px)? 0(?:px)? 0%\)/)
 if(testInfo.project.name==='webkit'){
  await page.addInitScript(()=>{
   const original=HTMLCanvasElement.prototype.getContext
   Object.defineProperty(HTMLCanvasElement.prototype,'getContext',{value:function(this:HTMLCanvasElement,type:string,...args:unknown[]){
    return type.startsWith('webgl')?null:Reflect.apply(original,this,[type,...args])
   }})
  })
 }
 await page.goto('/studio/')
 await expect(page.locator('.canvas img')).toBeVisible()
 await page.getByRole('button',{name:'بارگذاری مدل سه‌بعدی'}).click()
 await expect.poll(async()=>await page.locator('canvas').count()||Boolean((await page.getByRole('status').textContent())?.includes('WebGL'))).toBeTruthy()
 if(testInfo.project.name==='webkit')await expect(page.getByRole('status')).toContainText('WebGL')
 await page.getByLabel('شدت نور').fill('2')
 await page.getByLabel('گردش دوربین').fill('.5')
 await page.getByRole('button',{name:'ذخیرهٔ ترکیب'}).click()
 await expect(page.getByRole('status')).toContainText('ذخیره شد')
 await page.goto('/estimate/')
 const modes=page.locator('.filters').first()
 await modes.getByRole('button',{name:'کابینت',exact:true}).click()
 await expect(page.getByLabel('طول کابینت (متر)')).toBeVisible()
 await modes.getByRole('button',{name:'بازسازی',exact:true}).click()
 const area=page.getByLabel('متراژ (متر مربع)')
 await area.press('Control+a')
 await area.press('0')
 await expect(page.getByText('عددی بین ۱ تا ۲۰۰۰ وارد کنید.')).toBeVisible()
 await page.locator('.filters').first().getByRole('button',{name:'کابینت',exact:true}).click()
 await page.getByLabel('طول کابینت (متر)').fill('8')
 await expect(page.getByText(/هزینهٔ پایه/)).toBeVisible()
 await page.goto('/planner/')
 await page.getByRole('button',{name:'افزودن مبل'}).click()
 await page.getByRole('button',{name:'چرخش'}).click()
 await page.getByRole('button',{name:'ذخیره',exact:true}).click()
 await page.reload()
 await page.getByRole('button',{name:'باز کردن',exact:true}).click()
 await expect(page.locator('.plan')).toContainText('مبل')
 await page.goto('/materials/')
 await page.getByRole('button',{name:'گردو',exact:true}).click()
 await page.getByRole('button',{name:'ذخیره',exact:true}).click()
 await expect(page.getByRole('status')).toContainText('ذخیره شد')
 await page.goto('/style/')
 await page.getByRole('button',{name:'مشاهده سبک پیشنهادی'}).click()
 await expect(page.getByRole('status')).toContainText('مینیمال')
 if(testInfo.project.name==='chromium'){
  await page.setViewportSize({width:1440,height:950})
  for(const [route,name] of [['/','home-desktop'],['/studio/','studio'],['/projects/stone/','project'],['/estimate/','estimate']]){
   await page.goto(route)
   if(name==='studio'){await page.getByRole('button',{name:'بارگذاری مدل سه‌بعدی'}).click();await page.locator('.canvas').scrollIntoViewIfNeeded();await expect.poll(async()=>await page.locator('canvas').count()||Boolean((await page.getByRole('status').textContent())?.includes('WebGL'))).toBeTruthy()}
   await page.screenshot({path:'qa/'+name+'.png',fullPage:true,animations:'disabled'})
  }
  await page.setViewportSize({width:390,height:844})
  await page.goto('/')
  await page.screenshot({path:'qa/home-mobile.png',fullPage:true,animations:'disabled'})
 }
})