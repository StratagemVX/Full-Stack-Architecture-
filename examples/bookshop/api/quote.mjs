import {randomUUID} from 'node:crypto'
import {quote, catalog} from '../service.mjs'
export default async function handle(req,res){
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Content-Type','application/json')
 const send=(status,body)=>{res.statusCode=status;res.end(JSON.stringify(body))}
 if(req.method!=='POST')return send(405,{error:'POST required'})
 try{
  const input=typeof req.body==='string'?JSON.parse(req.body):req.body
  const result=await quote({qty:input?.qty},catalog)
  send(result.status,{...result,requestId:randomUUID(),release:catalog.release})
 }catch{send(500,{error:'Check the service logs.'})}
}