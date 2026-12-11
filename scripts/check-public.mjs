import {mkdir,readdir,writeFile} from 'node:fs/promises'
const site = new URL(process.env.FINSA_TEST_URL || 'https://hamidrbi.github.io/finsa-design/')
const files = (await readdir('out',{recursive:true})).map(file=>file.replaceAll('\\','/'))
const routes = files
 .filter(file=>file.endsWith('index.html')&&!file.startsWith('_')&&!file.startsWith('404/'))
 .map(file=>file.slice(0,-'index.html'.length))
const assets = files.filter(file=>/^(images\/|_next\/static\/).+\.(webp|woff2|js|css)$/.test(file))
const entries = [...routes.map(path=>({path,html:true})),...assets.map(path=>({path,html:false}))]
if(routes.length!==74)throw new Error('Expected 74 content paths, found '+routes.length)
const results = []
await Promise.all(Array.from({length:8},async(_,worker)=>{
 for(let index=worker;index<entries.length;index+=8){
  const entry=entries[index],url=new URL(entry.path,site)
  try {
   const response=await fetch(url,{signal:AbortSignal.timeout(25000),redirect:'manual'})
   const type=response.headers.get('content-type')||''
   const content=await response.arrayBuffer()
   const noindex=entry.html?/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(new TextDecoder().decode(content)):undefined
   const correctType=entry.html?type.includes('text/html'):entry.path.endsWith('.webp')?type.includes('image/webp'):entry.path.endsWith('.woff2')?/font|octet-stream/.test(type):entry.path.endsWith('.css')?type.includes('text/css'):/javascript/.test(type)
   results.push({...entry,status:response.status,type,noindex,bytes:content.byteLength,ok:response.status===200&&content.byteLength>0&&correctType&&(!entry.html||noindex)})
  } catch(error){results.push({...entry,ok:false,error:String(error)})}
 }
}))
await mkdir('qa/public',{recursive:true})
await writeFile('qa/public/routes-and-assets.json',JSON.stringify({site:site.href,date:new Date().toISOString(),results},null,2))
const failures=results.filter(item=>!item.ok)
console.log({routes:routes.length,assets:assets.length,failures})
if(failures.length)process.exitCode=1
