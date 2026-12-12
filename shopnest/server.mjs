import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'

export function createShop(file=':memory:'){
 const db=new DatabaseSync(file)
 db.exec(`
 CREATE TABLE IF NOT EXISTS products(id INTEGER PRIMARY KEY,name TEXT,price INTEGER,stock INTEGER CHECK(stock>=0));
 INSERT OR IGNORE INTO products VALUES(42,'Web Basics',250,3),(73,'Cloud Atlas',400,2);
 CREATE TABLE IF NOT EXISTS orders(id INTEGER PRIMARY KEY,product INTEGER REFERENCES products(id),qty INTEGER,total INTEGER);`)
 const page=readFileSync(new URL('index.html',import.meta.url))
 const server=createServer(async(req,res)=>{
  function send(code,body){
   res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'})
   res.end(JSON.stringify(body))
  }
  if(req.method==='GET'&&req.url==='/'){
   res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});return res.end(page)
  }
  if(req.method==='GET'&&req.url==='/products')return send(200,db.prepare('SELECT * FROM products ORDER BY id').all())
  if(req.url!=='/orders')return send(404,{error:'Route missing'})
  if(req.method!=='POST')return send(405,{error:'Use POST'})
  if(req.headers['content-type']?.split(';')[0]!=='application/json')return send(415,{error:'Use application/json'})
  let input='',data
  try{
   req.setEncoding('utf8')
   for await(const chunk of req){
    input+=chunk
    if(input.length>2048)return send(413,{error:'Too large'})
   }
   data=JSON.parse(input)
  }catch{return send(400,{error:'Invalid JSON'})}
  if(!Number.isSafeInteger(data?.id))return send(404,{error:'Unknown product'})
  const {id,qty}=data
  if(!Number.isSafeInteger(qty)||qty<1)return send(422,{error:'Invalid quantity'})
  try{
   db.exec('BEGIN IMMEDIATE')
   const item=db.prepare('SELECT price, stock FROM products WHERE id=?').get(id)
   if(!item||qty>item.stock){
    db.exec('ROLLBACK')
    return item?send(409,{error:'Insufficient stock'}):send(404,{error:'Unknown product'})
   }
   const total=item.price*qty
   db.prepare('UPDATE products SET stock=stock-? WHERE id=?').run(qty,id)
   const result=db.prepare('INSERT INTO orders(product,qty,total) VALUES(?,?,?)').run(id,qty,total)
   db.exec('COMMIT')
   send(201,{orderId:result.lastInsertRowid,total})
  }catch{
   if(db.isTransaction)db.exec('ROLLBACK')
   send(500,{error:'Order failed'})
  }
 })
 server.on('close',()=>db.close())
 return server
}
if(import.meta.main)createShop('shop.db').listen(3000,'127.0.0.1',()=>console.log('Open http://127.0.0.1:3000'))
