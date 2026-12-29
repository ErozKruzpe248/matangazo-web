import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const basePath = html.match(/<meta name="site-base-path" content="([^"]*)">/)?.[1] || '';
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8'};
http.createServer((req,res)=>{
  const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if (basePath && pathname === basePath) {
    res.writeHead(301, {Location:basePath+'/'});
    res.end();
    return;
  }
  if (!pathname.startsWith(basePath+'/')) {
    res.writeHead(404);
    res.end('Página no encontrada');
    return;
  }
  let file = path.resolve(root,'.'+pathname.slice(basePath.length));
  if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
  if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  if(!fs.existsSync(file)){res.writeHead(404);res.end('Página no encontrada');return;}
  const extension = path.extname(file);
  res.writeHead(200,{'Content-Type':extension === '.jpg' ? 'image/jpeg' : types[extension]||'application/octet-stream'});
  fs.createReadStream(file).pipe(res);
}).listen(4173,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:4173'+basePath+'/'));
