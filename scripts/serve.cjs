const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const root = path.resolve('out');
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};
http.createServer(async (req,res)=>{
 try {
  let name = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if (base && !name.startsWith(base+'/')) {res.writeHead(404).end();return;}
  name = name.slice(base.length);
  const target = path.resolve(root,'.'+name+(name.endsWith('/')?'index.html':''));
  if (!target.startsWith(root+path.sep)) {res.writeHead(404).end();return;}
  const bytes = await fs.readFile(target);
  res.writeHead(200,{'Content-Type':types[path.extname(target)] || 'application/octet-stream'}).end(bytes);
 } catch {res.writeHead(404).end('Not found');}
}).listen(Number(process.env.PORT || 3127),'127.0.0.1');