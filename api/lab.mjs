// One request, one disposable classroom database. No authentication or real accounts.
import { DatabaseSync } from 'node:sqlite'
import { randomUUID } from 'node:crypto'
const setup = `
 CREATE TABLE products(id INTEGER PRIMARY KEY, name TEXT, price INTEGER, stock INTEGER CHECK(stock >= 0));
 INSERT INTO products VALUES (42,'Web Basics',250,3),(73,'Cloud Atlas',400,2),(91,'Field Notes',125,0),(96,'Design Patterns',600,6);
 CREATE TABLE sales(product INTEGER,qty INTEGER);
 INSERT INTO sales VALUES(42,1),(42,2),(73,1),(96,4);
 CREATE TABLE receipts(id INTEGER PRIMARY KEY,owner TEXT,amount INTEGER);
 INSERT INTO receipts VALUES(1,'Maya',250),(2,'Raj',800);
`

// Parse a small SELECT grammar. Only known column names and operators become SQL.
// Every numeric literal is bound as a parameter. No learner SQL is executed directly.
export function plan(input){
 if(typeof input!=='string'||input.length>420)throw Error('Use up to 420 characters.')
 const words=input.trim().toLowerCase().replace(/;$/,'').match(/[a-z_]+|[0-9]+|>=|<=|<>|[^\s]/g)||[]
 let pos=0
 const take=x=>words[pos]===x?(pos++,true):false
 const requireWord=x=>{if(!take(x))throw Error('Expected '+x+' at token '+(pos+1)+'.')}
 const columns=['id','name','price','stock','product','qty']
 const column=()=>{
  const v=words[pos++]
  if(!columns.includes(v))throw Error('Choose a column from the schema.')
  return v
 }
 const args=[]
 const number=(max=1000000)=>{
  const token=words[pos++]
  if(!/^[0-9]{1,7}$/.test(token)||+token>max)throw Error('Use a whole number from 0 to '+max+'.')
  args.push(+token)
  return '?'
 }
 requireWord('select')
 const fields=[],bare=[]
 if(take('*'))fields.push('*')
 else do{
  if(take('count')){requireWord('(');requireWord('*');requireWord(')');fields.push('count(*)')}
  else if(take('sum')){requireWord('(');const c=column();if(c==='name')throw Error('Sum a numeric field.');requireWord(')');fields.push('sum('+c+')')}
  else{let c=column();bare.push(c);fields.push(c)}
 }while(take(','))
 if(new Set(fields).size!==fields.length)throw Error('Choose each column only once.')
 requireWord('from')
 const table=take('products')?'products':take('sales')?'sales':null
 if(!table)throw Error('Use products or sales after FROM.')
 let text='SELECT '+fields.join(', ')+' FROM '+table
 if(take('join')){
  requireWord(table==='products'?'sales':'products')
  requireWord('on')
  const a=column();requireWord('=');const b=column()
  if([a,b].sort().join()!=='id,product')throw Error('Join the product ID to the sale’s product field.')
  text+=' JOIN '+(table==='products'?'sales':'products')+' ON id = product'
 }
 if(take('where')){
  const c=column(),op=words[pos++]
  if(c==='name'||!['=','>','<','>=','<=','<>'].includes(op))throw Error('Compare a numeric field with =, <>, <, >, <= or >=.')
  text+=' WHERE '+c+' '+op+' '+number()
 }
 let group=''
 if(take('group')){requireWord('by');group=column();text+=' GROUP BY '+group}
 if((group||fields.length!==bare.length&&fields[0]!=='*')&&(fields[0]==='*'||bare.some(c=>c!==group)))throw Error('Group by the non-aggregated column, or select only totals.')
 if(take('order')){
  requireWord('by');const c=column()
  if(group&&c!==group)throw Error('Order by the grouping column.')
  text+=' ORDER BY '+c+(take('desc')?' DESC':take('asc')?' ASC':'')
 }
 if(take('limit'))text+=' LIMIT '+number(20)
 if(pos!==words.length)throw Error('Unexpected token '+(pos+1)+'. Check the supported clauses and their order.')
 return {text,args}
}
const validId=n=>Number.isSafeInteger(n)&&n>0&&n<=9999

// Only classroom stock counts cross requests. Each batch runs in its own SQLite transaction.
function inventory(db,{rows,sql}){
 const bounded=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max
 if(!Array.isArray(rows)||rows.length>20||!rows.every(r=>Array.isArray(r)&&r.length===2&&bounded(r[0],1,9999)&&bounded(r[1],0,9999))||new Set(rows.map(r=>r[0])).size!==rows.length)
  return [422,{error:'Invalid inventory snapshot. Reset the exercise to load the original three rows.'}]
 if(typeof sql!=='string'||sql.length>900)return [422,{error:'Use at most 900 characters.'}]
 const lines=sql.split(';').map(x=>x.trim().replace(/\s+/g,' ')).filter(Boolean)
 if(!bounded(lines.length,1,10))return [422,{error:'Run one to ten statements per batch.'}]
 db.exec('CREATE TABLE inventory(sku INTEGER PRIMARY KEY CHECK(sku BETWEEN 1 AND 9999), stock INTEGER NOT NULL CHECK(stock BETWEEN 0 AND 9999))')
 const insert=db.prepare('INSERT INTO inventory(sku,stock) VALUES (?,?)')
 const list=db.prepare('SELECT sku, stock FROM inventory ORDER BY sku')
 const snapshot=()=>list.all().map(x=>[x.sku,x.stock])
 for(const [sku,qty] of rows)insert.run(sku,qty)
 const log=[]
 db.exec('BEGIN')
 try{
  for(const line of lines){
   let match
   if((match=/^select \* from inventory(?: where sku\s*=\s*(\d{1,4}))?$/i.exec(line))){
    const result=match[1]?db.prepare('SELECT sku,stock FROM inventory WHERE sku=?').all(+match[1]):list.all()
    log.push({operation:'Read',rows:result})
    continue
   }
   if((match=/^insert into inventory\s*\(\s*sku\s*,\s*stock\s*\) values\s*\(\s*(\d{1,4})\s*,\s*(\d{1,4})\s*\)$/i.exec(line))){
    insert.run(+match[1],+match[2])
    if(list.all().length>20)throw Error('Keep at most 20 items.')
    log.push({operation:'Added',sku:+match[1],stock:+match[2]})
    continue
   }
   if((match=/^update inventory set stock\s*=\s*(?:stock\s*([+-])\s*)?(\d{1,4}) where sku\s*=\s*(\d{1,4})$/i.exec(line))){
    const [,op,n,sku]=match
    const statement=op==='+'?'UPDATE inventory SET stock=stock+? WHERE sku=?':op==='-'?'UPDATE inventory SET stock=stock-? WHERE sku=?':'UPDATE inventory SET stock=? WHERE sku=?'
    const {changes}=db.prepare(statement).run(+n,+sku)
    if(!changes)throw Error('That SKU does not exist. Check the ID before adjusting stock.')
    log.push({operation:'Changed',sku:+sku,stock:db.prepare('SELECT stock FROM inventory WHERE sku=?').get(+sku).stock})
    continue
   }
   if((match=/^delete from inventory where sku\s*=\s*(\d{1,4})$/i.exec(line))){
    const {changes}=db.prepare('DELETE FROM inventory WHERE sku=?').run(+match[1])
    if(!changes)throw Error('No matching item to remove.')
    log.push({operation:'Removed',sku:+match[1]})
    continue
   }
   throw Error('Use one of the supported inventory statements. Separate statements with a semicolon.')
  }
  db.exec('COMMIT')
  return [200,{transaction:'Committed',rows:snapshot(),log}]
 }catch(e){
  db.exec('ROLLBACK')
  const error=/UNIQUE/.test(e.message)?'That SKU already exists. Use UPDATE to change it.':/CHECK/.test(e.message)?'Stock must stay between 0 and 9999. Use a SKU from 1 to 9999.':e.code?'SQLite rejected that change.':e.message
  return [409,{transaction:'Rolled back',rows:snapshot(),failed:log.length+1,error,log}]
 }
}


// Bounded, reproducible incidents on isolated data only. Never change the deployed schema.
function diagnostic(db,{incident,change}){
 if(!['index','retry','contract'].includes(incident)||!['baseline','index','key','compat'].includes(change))return [422,{error:'Select an incident and a controlled change.'}]
 const spans=[]
 const measure=(name,op)=>{
  const t=performance.now(),value=op()
  spans.push({name,ms:+(performance.now()-t).toFixed(3)})
  return value
 }
 if(incident==='index'){
  measure('Seed 800 rows',()=>db.exec(`CREATE TABLE parcels(id INTEGER PRIMARY KEY, label TEXT); WITH RECURSIVE n(i) AS (VALUES(1) UNION ALL SELECT i+1 FROM n WHERE i<800) INSERT INTO parcels SELECT i, printf('pkg-%d',i) FROM n;`))
  if(change==='index')measure('Build index',()=>db.exec('CREATE INDEX parcel_label ON parcels(label)'))
  const q='SELECT id FROM parcels WHERE label=?'
  const plan=db.prepare('EXPLAIN QUERY PLAN '+q).all('pkg-712').map(r=>r.detail)
  const result=measure('Lookup',()=>db.prepare(q).get('pkg-712'))
  return [200,{incident,change,spans,plan,result,healthy:plan.some(x=>x.includes('SEARCH'))&&result?.id===712}]
 }
 if(incident==='retry'){
  db.exec('CREATE TABLE jobs(ref TEXT, qty INTEGER)')
  if(change==='key')db.exec('CREATE UNIQUE INDEX job_ref ON jobs(ref)')
  const plan=[]
  for(const attempt of ['Initial POST','Retry after lost reply']){
   const count=measure(attempt,()=>db.prepare('INSERT OR IGNORE INTO jobs VALUES (?,?)').run('r-17',2).changes)
   plan.push(attempt+' · r-17 · rows added '+count)
  }
  const result=db.prepare('SELECT count(*) AS orders,sum(qty) AS units FROM jobs').get()
  return [200,{incident,change,spans,plan,result,healthy:result.orders===1&&result.units===2}]
 }
 const plan=[]
 const result=measure('Render both response versions',()=>[{price:250},{unitPrice:250}].map((obj,i)=>{
  const total=(change==='compat'?obj.unitPrice??obj.price:obj.unitPrice)*2
  plan.push('Client v'+(i+1)+' · '+JSON.stringify(obj)+' × 2 → '+(Number.isFinite(total)?total:'missing price'))
  return Number.isFinite(total)?total:null
 }))
 return [200,{incident,change,spans,plan,result,healthy:result.every(n=>n===500)}]
}

function execute(db,body){
 if(body?.kind==='diagnostic')return diagnostic(db,body)
 if(body?.kind==='inventory')return inventory(db,body)
 if(body?.kind==='query'){
  let parsed
  try{parsed=plan(body.sql)}catch(error){return [422,{error:error.message}]}
  const {text,args}=parsed
  try{
   const query=db.prepare(text)
   const rows=query.all(...args)
   return [200,{columns:query.columns().map(c=>c.name),rows,plan:db.prepare('EXPLAIN QUERY PLAN '+text).all(...args).map(x=>x.detail),statement:text,bindings:args}]
  }catch{return [422,{error:'Check the column names against the selected tables.'}]}
 }
 if(!validId(body?.id))return [422,{error:'Use a positive integer ID below 10000.'}]
 if(body.kind==='receipt'){
  if(!['Maya','Raj'].includes(body.reader))return [401,{error:'Sign-in required in this exercise.'}]
  const row=db.prepare('SELECT id,amount FROM receipts WHERE id=? AND owner=?').get(body.id,body.reader)
  return row?[200,row]:[404,{error:'Receipt unavailable.'}]
 }
 if(!['product','order'].includes(body.kind))return [400,{error:'Choose a supported experiment.'}]
 const item=db.prepare('SELECT * FROM products WHERE id=?').get(body.id)
 if(!item)return [404,{error:'Product not found.'}]
 if(body.kind==='product')return [200,item]
 if(!Number.isInteger(body.qty)||body.qty<1||body.qty>99)return [422,{error:'Quantity must be an integer between 1 and 99.'}]
 db.exec('BEGIN')
 const reserved=db.prepare('UPDATE products SET stock=stock-? WHERE id=? AND stock>=?').run(body.qty,item.id,body.qty)
 if(!reserved.changes){db.exec('ROLLBACK');return [409,{error:'Insufficient stock.',stock:item.stock}]}
 db.prepare('INSERT INTO sales VALUES(?,?)').run(item.id,body.qty)
 const after=db.prepare('SELECT stock FROM products WHERE id=?').get(item.id)
 db.exec('COMMIT')
 return [201,{id:item.id,name:item.name,ordered:body.qty,total:body.qty*item.price,before:item.stock,remaining:after.stock}]
}
export default async function lab(req,res){
 const started=performance.now()
 const send=(status,payload)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Content-Type','application/json; charset=utf-8')
  res.setHeader('X-Request-Id',randomUUID())
  res.setHeader('Server-Timing','lab;dur='+(performance.now()-started).toFixed(1))
  res.statusCode=status
  res.end(JSON.stringify(payload))
 }
 if(!['GET','POST'].includes(req.method)){res.setHeader('Allow','GET, POST');return send(405,{error:'Use GET or POST.'})}
 let body
 if(req.method==='GET')body={kind:'product',id:Number(new URL(req.url,'http://localhost').searchParams.get('product'))}
 else{
  if(req.headers['content-type']?.split(';')[0].trim()!=='application/json')return send(415,{error:'Use JSON.'})
  if(Number(req.headers['content-length'])>2048)return send(413,{error:'The demo accepts at most 2 KB.'})
  try{
   if(req.body!==undefined)body=typeof req.body==='string'?JSON.parse(req.body):req.body
   else{
    let raw=''
    req.setEncoding('utf8')
    for await(const chunk of req){raw+=chunk;if(Buffer.byteLength(raw)>2048)return send(413,{error:'Request too large.'})}
    body=JSON.parse(raw)
   }
  }catch{return send(400,{error:'Invalid JSON.'})}
 }
 const db=new DatabaseSync(':memory:')
 try{db.exec(setup);send(...execute(db,body))}
 catch{if(!res.headersSent)send(500,{error:'This run could not finish. Start another request.'})}
 finally{db.close()}
}
