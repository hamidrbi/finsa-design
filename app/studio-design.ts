export const initialDesign={
 cabinet:'#76523b',stone:'#d0bfa5',floor:'#846d52',light:1.55,angle:0,zoom:1,
 wood:'walnut',counter:'travertine',ground:'oak',handle:'bronze',doors:'flat',lighting:'day'
}
export type Design=typeof initialDesign
export const finishOptions={
 wood:[['walnut','گردو'],['oak','بلوط'],['paint','رنگ مات']],
 counter:[['travertine','تراورتن'],['marble','مرمر'],['quartz','کوارتز']],
 ground:[['oak','پارکت'],['tile','سرامیک'],['concrete','بتن']],
 handle:[['bronze','برنز'],['steel','فولاد ساتن'],['black','زغالی']],
 doors:[['flat','تخت'],['frame','قاب‌دار'],['fluted','شیاردار']],
 lighting:[['day','روز'],['night','شب']]
}
export function normalizeDesign(value:unknown){
 if(!value||typeof value!=='object')throw new Error('Invalid design')
 const saved=value as Partial<Design>
 const design={...initialDesign}
 for(const key of ['cabinet','stone','floor'] as const){
  const color=saved[key];if(typeof color==='string'&&/^#[a-f0-9]{6}$/i.test(color))design[key]=color
 }
 for(const [key,min,max] of [['light',.25,3],['angle',-1,1],['zoom',.7,1.5]] as const){
  const number=saved[key];if(typeof number==='number'&&Number.isFinite(number))design[key]=Math.max(min,Math.min(max,number))
 }
 for(const key of Object.keys(finishOptions) as (keyof typeof finishOptions)[]){
  const option=saved[key];if(option&&finishOptions[key].some(([id])=>id===option))design[key]=option
 }
 return design
}