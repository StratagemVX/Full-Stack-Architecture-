// Local classroom demo only. The names below stand in for a verified identity.
// Run with Node 24.2+ and fictional data. Never expose this server to a network.
import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite'
import { pathToFileURL } from 'node:url'
export function lending(){
 const db=new DatabaseSync(':memory:')
 db.exec(`
  CREATE TABLE loans (id INTEGER PRIMARY KEY, item INTEGER NOT NULL,
   reader TEXT NOT NULL, operation TEXT NOT NULL, returned INTEGER DEFAULT 0,
   UNIQUE(reader,operation));
  CREATE UNIQUE INDEX one_active ON loans(item) WHERE returned=0;
 `)
 const prior=db.prepare('SELECT * FROM loans WHERE reader=? AND operation=?')
 const claim=db.prepare('INSERT OR IGNORE INTO loans (item,reader,operation) VALUES(?,?,?)')
 const lookup=db.prepare('SELECT * FROM loans WHERE id=?')
 let seq=0
 const server=createServer(async(req,res)=>{
  const trace='T'+(++seq)
  const send=(status,body)=>{
   res.writeHead(status,{'content-type':'application/json','x-request-id':trace,'cache-control':'no-store'})
   res.end(JSON.stringify(body))
  }
  const reader=req.headers['x-demo-reader']
  if(!['maya','raj'].includes(reader))return send(401,{error:'Choose a demo reader'})
  const route=req.url.match(/^\/loans\/(\d{1,9})$/)
  if(req.method==='GET'&&route){
   const loan=lookup.get(Number(route[1]))
   if(!loan||loan.reader!==reader)return send(404,{error:'Loan unavailable'})
   return send(200,{id:loan.id,item:loan.item,reader})
  }
  if(req.method!=='POST'||req.url!=='/loans')return send(404,{error:'Unknown route'})
  const key=req.headers['idempotency-key']
  if(!/^[a-zA-Z0-9-]{1,64}$/.test(key||''))return send(400,{error:'Operation key required'})
  let body=''
  try{
   for await(const chunk of req){
    body+=chunk
    if(body.length>1024)return send(413,{error:'Body too large'})
   }
   body=JSON.parse(body)
  }catch{return send(400,{error:'Invalid JSON'})}
  const item=body?.item
  if(!Number.isSafeInteger(item)||item<1||item>1000000)return send(422,{error:'Invalid item'})
  // This handler runs synchronously from here to send. A unique index protects the item.
  const found=prior.get(reader,key)
  if(found){
   if(found.item!==item)return send(409,{error:'Different item for the same key'})
   return send(200,{id:found.id,item,reader,replay:true})
  }
  const result=claim.run(item,reader,key)
  if(!result.changes)return send(409,{error:'Item already on loan'})
  send(201,{id:result.lastInsertRowid,item,reader,replay:false})
 })
 server.on('close',()=>db.close())
 return server
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
 lending().listen(3132,'127.0.0.1',()=>console.log('Classroom service on http://127.0.0.1:3132 · Ctrl+C to stop'))

