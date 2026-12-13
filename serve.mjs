// Run the real workshop and the static course together on loopback.
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import lab from './api/lab.mjs'
const config=JSON.parse(await readFile(new URL('./vercel.json',import.meta.url)))
const types={js:'text/javascript',html:'text/html',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',zip:'application/zip',txt:'text/plain'}
createServer(async(req,res)=>{
 const {pathname}=new URL(req.url,'http://localhost')
 for(const h of config.headers[0].headers)res.setHeader(h.key,h.value)
 if(pathname==='/api/lab')return lab(req,res)
 const file=pathname==='/'?'index.html':pathname.slice(1)
 const ext=file.split('.').pop()
 if(/^[a-zA-Z0-9_-]+\.[a-z0-9]+$/.test(file)&&Object.hasOwn(types,ext)){
  try{
   const content=await readFile(new URL('./dist/'+file,import.meta.url))
   res.setHeader('Content-Type',types[ext])
   return res.end(content)
  }catch{}
 }
 res.writeHead(404);res.end('File not found')
}).listen(3133,'127.0.0.1',()=>console.log('Workshop ready at http://127.0.0.1:3133/ · Ctrl+C to stop'))
