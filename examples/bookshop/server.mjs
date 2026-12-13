import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import handle from './api/quote.mjs'
const assets=new Map([['/','text/html'],['/app.js','text/javascript'],['/present.mjs','text/javascript'],['/style.css','text/css']])
createServer(async(req,res)=>{
 if(req.method==='GET'&&req.url==='/healthz'){
  res.writeHead(200,{'Content-Type':'text/plain','Cache-Control':'no-store'})
  res.end('ready')
  return
 }
 if(req.url.startsWith('/api/quote?')&&req.method==='GET')return handle(req,res)
 if(req.url==='/api/quote'){
  try{
   let data=''
   for await(const chunk of req){data+=chunk;if(data.length>2048)throw Error()}
   req.body=JSON.parse(data||'{}')
   return handle(req,res)
  }catch{res.writeHead(400);res.end();return}
 }
 if(!assets.has(req.url)){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',assets.get(req.url)+'; charset=utf-8')
 res.end(await readFile('public'+(req.url==='/'?'/index.html':req.url)))
}).listen(3138,process.env.BOOKSHOP_CONTAINER==='1'?'0.0.0.0':'127.0.0.1',()=>console.log('Bookshop listening on port 3138'))
