const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const {promisify}=require('node:util');
const {gzip}=require('node:zlib');
const compress=promisify(gzip);
const root = path.resolve('out');
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const cache=new Map();
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};
const textTypes=new Set(['.html','.js','.css','.svg','.txt']);
http.createServer(async (req,res)=>{
 try {
  let name = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if (base && !name.startsWith(base+'/')) {res.writeHead(404).end();return;}
  name = name.slice(base.length);
  const target = path.resolve(root,'.'+name+(name.endsWith('/')?'index.html':''));
  if (!target.startsWith(root+path.sep)) {res.writeHead(404).end();return;}
  const ext=path.extname(target);
  const acceptsGzip=/(^|,|\s)gzip(,|;|\s|$)/.test(req.headers['accept-encoding']||'');
  const headers={'Content-Type':types[ext]||'application/octet-stream'};
  let bytes;
  if(textTypes.has(ext)){
   headers.Vary='Accept-Encoding';
   if(acceptsGzip){
    const details=await fs.stat(target);
    let entry=cache.get(target);
    if(!entry||entry.modified!==details.mtimeMs||entry.size!==details.size){
     entry={modified:details.mtimeMs,size:details.size,body:fs.readFile(target).then(buffer=>compress(buffer))};
     cache.set(target,entry);
    }
    bytes=await entry.body;
    headers['Content-Encoding']='gzip';
   }
  }
  bytes=bytes||await fs.readFile(target);
  headers['Content-Length']=bytes.length;
  res.writeHead(200,headers).end(req.method==='HEAD'?undefined:bytes);
 } catch {res.writeHead(404).end('Not found');}
}).listen(Number(process.env.PORT || 3127),'127.0.0.1');
