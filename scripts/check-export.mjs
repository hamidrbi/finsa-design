import {readdir,readFile,stat} from 'node:fs/promises'
import path from 'node:path'

const root=path.resolve('out')
const prefix=(process.env.NEXT_PUBLIC_BASE_PATH||'').replace(/\/$/,'')
const entries=await readdir(root,{recursive:true})
const pages=entries.filter(name=>name.endsWith('index.html')&&!name.startsWith('_'))
const references=new Set()
for(const name of pages){
 const body=await readFile(path.join(root,name),'utf8')
 for(const match of body.matchAll(/\b(?:src|href|srcSet)="(\/[^"]+)"/g)){
  if(match[1].startsWith('//'))continue
  for(const candidate of match[1].split(/,\s*(?=\/)/))references.add(candidate.split(/\s/)[0].split(/[?#]/)[0])
 }
}
const missing=[]
for(const link of references){
 if(prefix&&!link.startsWith(prefix+'/')){
  missing.push(link+' (outside base path)')
  continue
 }
 const route=link.slice(prefix.length)
 const file=path.join(root,route,route.endsWith('/')?'index.html':'')
 try{if(!(await stat(file)).isFile())missing.push(link)}
 catch{missing.push(link)}
}
if(missing.length)throw Error('Missing local references:\n'+missing.join('\n'))
if(pages.length<74)throw Error('Too few content pages: '+pages.length)
console.log(`${pages.length} HTML pages, ${references.size} unique local URLs, base path ${prefix||'/'}.`)
