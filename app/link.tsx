import type {ComponentProps} from 'react'
const base=process.env.NEXT_PUBLIC_BASE_PATH||''
export default function Link({href,...props}:ComponentProps<'a'> & {href:string}){
 const url=href.startsWith('/')&&!href.startsWith('//')
  ? base+href.replace(/^(\/[^?#]*?)(?=([?#]|$))/,path=>path.endsWith('/')?path:path+'/')
  : href
 return <a href={url} {...props}/>
}