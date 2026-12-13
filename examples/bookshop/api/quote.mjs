import {randomUUID} from 'node:crypto'
import {quote, catalog} from '../service.mjs'
export default async function handle(req,res){
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Content-Type','application/json')
 const send=(status,body)=>{res.statusCode=status;res.end(JSON.stringify(body))}
 try{
  // Public, read-only quote checks for the course. No cookies or account data.
  if(req.method==='GET'){
   res.setHeader('Access-Control-Allow-Origin','https://full-stack-architecture.vercel.app')
   const args=new URL(req.url,'https://example.invalid').searchParams
   const challenge=args.get('challenge')
   if(!/^[a-f0-9-]{36}$/.test(challenge||''))return send(400,{error:'Missing practice challenge'})
   const qty=Number(args.get('qty'))
   const result=await quote({qty},catalog)
   return send(result.status,{...result,qty,challenge,requestId:randomUUID(),release:catalog.release})
  }
  if(req.method!=='POST')return send(405,{error:'POST required'})
  const input=typeof req.body==='string'?JSON.parse(req.body):req.body
  const result=await quote({qty:input?.qty},catalog)
  send(result.status,{...result,requestId:randomUUID(),release:catalog.release})
 }catch{send(500,{error:'Check the service logs.'})}
}
