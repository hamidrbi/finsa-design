'use client'
import {useEffect} from 'react'
export function HomeMotion(){
 useEffect(()=>{
  const media=matchMedia('(min-width: 850px) and (prefers-reduced-motion: no-preference)')
  let revert:(()=>void)|undefined
  let disposed=false
  async function activate(){
   if(!media.matches||disposed||revert)return
   const [{gsap},{ScrollTrigger}]=await Promise.all([import('gsap'),import('gsap/ScrollTrigger')])
   if(!media.matches||disposed||revert)return
   gsap.registerPlugin(ScrollTrigger)
   const scope=gsap.context(()=>{
    gsap.to('.v2-hero .heroimage',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.v2-hero',start:'top top',end:'bottom top',scrub:true}})
    gsap.utils.toArray<HTMLElement>('[data-editorial]').forEach(section=>{
     const image=section.querySelector('img')
     if(image)gsap.fromTo(image,{scale:1.04},{scale:1,scrollTrigger:{trigger:section,start:'top 96%',end:'center 56%',scrub:.5},ease:'none'})
     const figure=section.querySelector('figure')
     if(figure)gsap.fromTo(figure,{clipPath:'inset(0 3% 0 0)'},{clipPath:'inset(0 0% 0 0)',scrollTrigger:{trigger:section,start:'top 95%',end:'center 66%',scrub:.5},ease:'none'})
    })
   },'.v2-home')
   revert=()=>scope.revert()
  }
  function change(){if(media.matches)void activate();else{revert?.();revert=undefined}}
  let timer=0
  function schedule(){timer=window.setTimeout(change,1400)}
  if(document.readyState==='complete')schedule();else window.addEventListener('load',schedule,{once:true})
  media.addEventListener('change',change)
  return ()=>{disposed=true;clearTimeout(timer);revert?.();media.removeEventListener('change',change);window.removeEventListener('load',schedule)}
 },[])
 return null
}
