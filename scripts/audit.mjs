import {chromium} from '@playwright/test'
import lighthouse from 'lighthouse'
import {mkdir,writeFile} from 'node:fs/promises'
const port=39349
const output=process.env.FINSA_AUDIT_OUTPUT||'qa/v2'
await mkdir(output,{recursive:true})
const proxy=process.env.FINSA_TEST_PROXY?{server:process.env.FINSA_TEST_PROXY}:undefined
const browser=await chromium.launch({channel:'msedge',proxy,args:[`--remote-debugging-port=${port}`]})
try {
 for(const mode of ['mobile','desktop']){
  const flags={port,logLevel:'error',onlyCategories:['performance','accessibility','best-practices'],output:'json'}
  const result=await lighthouse(process.env.FINSA_TEST_URL||'http://127.0.0.1:3128/',flags,mode==='desktop'?{extends:'lighthouse:default',settings:{formFactor:'desktop',screenEmulation:{mobile:false,width:1350,height:940,deviceScaleFactor:1,disabled:false},throttling:{rttMs:40,throughputKbps:10240,cpuSlowdownMultiplier:1}}}:undefined)
  if(!result)throw new Error('Empty Lighthouse result')
  await writeFile(output+'/lighthouse-'+mode+'.json',result.report)
  console.log(mode,Object.fromEntries(Object.entries(result.lhr.categories).map(([key,value])=>[key,value.score])))
 }
} finally { await browser.close() }