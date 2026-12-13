// Each entry describes one change to the same fictional shop.
const academy=(()=>{
const units=[
['Your first file','index.html','A file is a named piece of information. A folder groups files. Your browser is the program that opens a web page. Start with a blank file in the ShopNest folder.',
'Type ShopNest in the box. Watch the blank page change, then press Check my work.',
'','ShopNest','Editor|Saved text|Browser','Typing changes the text in memory.|Saving keeps a copy for later. Here drafts stay in this browser when saving is on.|The browser shows ordinary text. It still has no heading or button.',
'A filename tells the computer which file to open. The text inside decides what you see.'],
['Find a website','address.txt','A browser needs an address (URL). The name identifies the shop. The path after the name identifies a page. DNS is the directory that translates a name into a network address.',
'Keep the secure https beginning. Open the products page at shop.test by replacing /cart with /products.',
'https://shop.test/cart','https://shop.test/products','shop.test|192.0.2.1|/products','The browser separates the name from the path.|Our practice directory points this name to a reserved example address. HTTPS protects the connection.|The server, a program that answers requests, looks up the path and returns a page.',
'Changing the path cannot fix a misspelled host. Check the name first.'],
['Work in a terminal','setup.sh','A terminal lets you give the computer written instructions. A command runs from a working folder. Here you have a private practice filesystem.',
'Write one command per line. Create shop with mkdir shop, enter it with cd shop, create index.html with touch index.html, then list files with ls.',
'ls','mkdir shop\ncd shop\ntouch index.html\nls','Home|shop/|index.html','mkdir makes a folder in your current location.|cd changes the location for later commands. pwd prints it.|touch creates a missing file. ls shows what is here. Each run starts fresh.',
'If the file lands outside shop, move cd shop above touch.'],
['Give the page structure','index.html','HTML describes parts of a page. A tag like <h1> begins a main heading. </h1> ends it. The browser builds a tree of elements called the DOM.',
'Keep the ShopNest heading. Add a button below it labelled Add to cart. Use <button> and </button> around the words.',
'<h1>ShopNest</h1>','<h1>ShopNest</h1>\n<button>Add to cart</button>','HTML|DOM tree|Page','The browser reads opening and closing tags.|It creates one heading and one button as siblings.|The button can receive keyboard focus. It needs JavaScript to change the cart.',
'Use the same tag name on both sides. This preview accepts h1, p and button with plain text.'],
['Style a button','shop.css','CSS describes appearance. A selector picks an element. A rule inside braces changes its look. Padding is the space between the words and the edge.',
'Give the button a green background and 12px of padding. A pixel (px) is a unit of screen space.',
'button { background: gray; padding: 2px; }','button { background: green; padding: 12px; }','Selector|Style rules|Paint','button matches each button in the page.|The browser resolves the background and spacing.|The browser draws the new box. The HTML text stays the same.',
'Separate declarations with a semicolon. This lab supports green, gray, navy and purple and 0–32px padding.'],
['Calculate a cart total','total.js','JavaScript makes a page respond to actions. A variable names a value. Here price is ₹250 per book and qty is the number of books.',
'Write an expression that works for any quantity. Use * for multiplication. Try the preview button twice.',
'price + qty','price * qty','Click|Calculation|Cart','A click increases qty.|Read the two numbers and calculate a new total.|Replace the visible total without reloading the page.',
'Adding gives ₹252 for two books. Multiplication gives ₹500. Try a second price to catch hard-coded answers.'],
['Publish a change','publish.sh','Git records versions of files locally. GitHub can host a shared copy. Staging selects changes, committing saves a snapshot and pushing sends committed history to a remote repository.',
'Your branch tracks a practice remote. Stage only shop.css, commit with a message, push, then check status. Leave total.js uncommitted.',
'git status','git add shop.css\ngit commit -m "Style the button"\ngit push\ngit status','Working files|Commit|GitHub','Two tracked files have changed. git add selects a change for the next snapshot.|git commit records staged content locally.|git push updates the remote branch. Uncommitted edits stay on this device.',
'git add . selects both files here. Remove that line and select shop.css explicitly.'],
['Catch a type mistake','cart.ts','TypeScript checks the kinds of values your code expects before it runs. A number is for maths. Quoted digits are text, also called a string.',
'Make qty a number with the value 2. Keep the number annotation after the colon.',
'const qty: number = "2";','const qty: number = 2;','Source|Type check|JavaScript','const gives a value a name.|The checker compares the declared type with the value.|The type annotation disappears in JavaScript. Data from a network still needs checking.',
'Changing the declaration to string hides the mismatch with our cart design. Remove the quotation marks.'],
['Update React state','Cart.jsx','A component is a reusable piece of a screen. React remembers changing values as state. setQty queues a change. The arrow function receives the latest queued quantity.',
'Fix the update so two quick clicks add two books even when React groups both updates. Use the previous value q.',
'setQty(qty + 1)','setQty(q => q + 1)','Two clicks|Update queue|Render','Both handlers see the same starting snapshot, qty = 1.|A replacement of 2 twice ends at 2. An updater reads the result of the previous update.|React draws the final value after processing the queue.',
'Use q => q + 1 inside setQty. The arrow means take q and return the next quantity.'],
['Route a product page','route.txt','Next.js can use folders to match addresses to pages. A route is a pattern for matching a path. A folder in square brackets captures a changing value.',
'In the App Router, map both /products/42 and /products/73 to one page. Replace the fixed folder with [id].',
'app/products/42/page.tsx','app/products/[id]/page.tsx','/products/42|[id]|page.tsx','The visitor asks for a product.|The route captures the text 42 as id.|The page can use that value to look up the book. Unknown products still need a missing-page response.',
'Keep page.tsx as the filename. Only the product identifier varies.'],
['Protect the order','validate.js','The frontend runs in the browser. The backend runs on a server and decides what is allowed. Here it receives an integer quantity and has only three books left.',
'Accept quantities 1 through stock, including the last book. Use && for “both conditions must hold” and <= for “at most”.',
'qty > 0','qty > 0 && qty <= stock','Quantity|Server check|Decision','The browser sends a number.|The server compares it with available stock.|An invalid quantity stops here. A real checkout must also reserve stock safely during the write.',
'Test zero and four as well as three. The lab assumes integers. Real inputs also need a type check.'],
['Send an API request','order.http','An API is an agreement about how programs communicate. HTTP is the request and reply protocol used here. GET reads. POST submits data. JSON writes named values inside braces.',
'Create an order for two copies of book 42. Use POST /orders on line one and JSON on the next line.',
'GET /orders\n{"id":42,"qty":2}','POST /orders\n{"id":42,"qty":2}','Request|Handler|201 Created','The method and path select server code called a handler.|The handler parses JSON, validates quantity and calculates the price.|201 means a new order was created. The response includes the server total.',
'Use double quotes for JSON keys and numbers without quotes. Try quantity 4 and inspect the response.'],
['Read stored data','products.sql','A database stores information beyond a page visit. A table has named columns and one row per item. SQL is a language for asking the database questions.',
'Return just name and price for book 42. Select those columns from products and filter with WHERE id = 42.',
'SELECT * FROM products;','SELECT name, price FROM products WHERE id = 42;','Products|Filter rows|Select columns','The products table contains two books.|WHERE keeps only matching rows.|SELECT controls which columns appear in the result. The stored rows stay intact.',
'A row filter alone still exposes every column when you use *. List only the columns the screen needs.'],
['Check who may read','policy.txt','Authentication checks identity. Authorization checks permission. This order belongs to Mira. The server knows the signed-in user from a verified session.',
'Pick the narrowest rule that lets Mira read her order, rejects Arun and asks guests to sign in. Enter public, signed-in or owner.',
'signed-in','owner','Session|Owner check|Order','Without a valid session return 401.|Compare the trusted user ID with the owner stored on the order.|Return the order only on a match. This example denies other users with 403.',
'Being signed in alone does not prove ownership. Never trust a user ID supplied by the browser as proof.'],
['Connect both sides','checkout.txt','Integration means the screen and server work together. The shop returns {"total":500}. The browser reads the reply as an object named order. A dot selects a field.',
'Show the server total on the receipt. Replace the mismatched field and try changing the quantity in the preview.',
'order.amount','order.total','Checkout|POST /orders|Receipt','The button sends the book ID and quantity.|The backend checks stock and computes the total from stored prices.|The screen reads the exact response field. A missing field produces undefined.',
'Compare the spelling and capital letters on both sides. The server remains the source of prices.'],
['Prove the fix','cases.csv','A test pairs an input with an expected result. A boundary is the point where behaviour changes. A regression test catches a mistake if it comes back.',
'Write quantity,expected status on separate lines. Cover 0, 1, 3 and 4. Our API returns 422 for nonpositive quantities and 409 for insufficient stock.',
'1,201','0,422\n1,201\n3,201\n4,409','Test cases|Actual reply|Comparison','Each test gets a fresh shop with stock 3.|Run the same order handler for each input.|Compare expected and actual status. The last valid quantity catches a mistaken < comparison.',
'Include both sides of each boundary. One successful order cannot prove that rejection works.'],
['Release safely','release.txt','Continuous integration (CI) checks a change automatically. A deployment makes a built version available. Staging is a private rehearsal before customers see it.',
'Order the release steps, one per line. Run test, build, staging, verify and finally production.',
'build\nproduction','test\nbuild\nstaging\nverify\nproduction','Tests|Staging|Production','Tests stop known errors before packaging.|Build once and verify that exact package in staging.|Promote the verified package. Monitor failures and switch back to the previous working version if needed.',
'A successful build only shows that packaging worked. Check an actual order before release.'],
['Place cloud services','cloud.txt','Cloud providers rent computing and storage. A public service accepts outside requests. A private database is reachable through restricted internal connections.',
'Keep the shop public. Make the database private and send nightly backups to separate storage. Use public, private and separate.',
'shop=public\ndatabase=public\nbackup=none','shop=public\ndatabase=private\nbackup=separate','Public shop|Private data|Backup','Customers reach the web application.|Only authorized application connections should reach the database.|Keep a separate recovery copy and test restoring it.',
'A private network still needs access rules. A backup on the same failed disk cannot restore the shop.'],
['Handle a traffic spike','scale.txt','Throughput is work completed per second. A load balancer shares requests across copies of your app. Each copy can serve 50 requests per second in this simplified model.',
'Expect 120 requests per second. Find the fewest copies that still handle the traffic after one fails. Enter a whole number from 1 to 12.',
'2','4','120 per second|One fails|Capacity','Assume traffic is evenly divided.|Subtract one unavailable copy before counting capacity.|Compare remaining capacity with demand. Real systems also need headroom for slow requests and shared databases.',
'Three healthy copies handle 150 per second, but three deployed copies leave only two after a failure.'],
['Ship a second product','challenge.txt','Work independently. A second book has id 73, costs ₹400 and has stock 2. Apply the same contract to its checkout. Use the project download to build the feature locally.',
'Submit an order for the last two copies, map the receipt field, and specify the expected status for one extra copy. Use four lines as shown.',
'POST /orders\n{"id":42,"qty":1}\norder.amount\n201','POST /orders\n{"id":73,"qty":2}\norder.total\n409','Book 73|Checkout|Test failure','Use a different book without changing the endpoint.|Check the total comes from the server and equals ₹800.|In a fresh shop request three copies. Verify the conflict leaves inventory unchanged.',
'Run the downloadable tests. Then add a third product, write a failing test for its stock limit, implement it and retest.']
]
const links=[0,0,1,3,4,5,5,8,9,1,10,10,11,11,11,12,12,12,18,14,13,13,13,18,18,15,15,15,2,16,16,17,16,18,18,15,18,19,4]
const goods=[{id:42,name:'Web Basics',price:250,stock:3},{id:73,name:'Cloud Atlas',price:400,stock:2}]
function request(line,body){
 const [method,path,...extra]=line.trim().split(/\s+/)
 if(extra.length||path!='/orders')return [404,'Use /orders']
 if(method!=='POST')return [405,'Only POST creates an order here']
 let data
 try{data=JSON.parse(body)}catch{return [400,'Invalid JSON']}
 const item=goods.find(p=>p.id===data?.id)
 if(!item)return [404,'Unknown book ID']
 if(!Number.isSafeInteger(data.qty)||data.qty<1)return [422,'Expected a positive integer']
 if(data.qty>item.stock)return [409,'Insufficient stock']
 return [201,{total:item.price*data.qty}]
}
function shell(text,git){
 let made=false,inside=false,file=false,listed=false,checked=false
 const files=['shop.css','total.js'], staged=new Set(), local=new Set(),remote=new Set(),log=[]
 const left=()=>files.filter(f=>!local.has(f)&&!staged.has(f))
 for(const line of text.split('\n').map(s=>s.trim()).filter(Boolean)){
  if(log.length>80)return [false,'Use fewer commands.']
  log.push('$ '+line)
  if(!git){
   if(line==='mkdir shop'&&!inside&&!made)made=true
   else if(line==='cd shop'&&made&&!inside)inside=true
   else if(line==='pwd')log.push(inside?'/home/shop':'/home')
   else if(line==='ls'){listed=inside&&file;log.push(inside?(file?'index.html':'(empty)'):(made?'shop/':'(empty)'))}
   else if(line==='touch index.html'&&inside)file=true
   else return [false,log.join('\n')+'\nCheck the command and folder. Start with mkdir shop.']
  }else{
   checked=false
   if(line==='git status'){
    checked=true
    log.push('Unstaged: '+(left().join(', ')||'none')+'\nStaged: '+([...staged].join(', ')||'none')+'\nLocal commit changes: '+local.size+'\nOn remote: '+remote.size)
   }else if(/^git add (\.|shop\.css|total\.js)$/.test(line)){
    files.filter(f=>!local.has(f)&&(line.endsWith(' .')||line.endsWith(' '+f))).forEach(f=>staged.add(f))
   }else if(/^git commit -m (".+"|'.+'|\S+)$/.test(line)&&staged.size){
    staged.forEach(f=>local.add(f));log.push('Committed '+[...staged].join(', '));staged.clear()
   }else if(line==='git push'){
    local.forEach(f=>remote.add(f));log.push('Remote changes: '+([...remote].join(', ')||'none'))
   }else return [false,log.join('\n')+'\nCheck spelling, staged changes and commit message.']
  }
 }
 return [git?checked&&remote.has('shop.css')&&left().includes('total.js'):listed,log.join('\n')]
}
// Parse only arithmetic, comparison and conjunction. Never evaluate submitted source.
function calc(src,values){
 const tokens=src.match(/[a-zA-Z]+|\d+|<=|>=|&&|\S/g)||[]
 if(tokens.length>60)throw Error('Shorten the expression.')
 let pos=0
 function atom(){
  const t=tokens[pos++]
  if(t==='('){const v=parse(1);if(tokens[pos++]!==')')throw Error('Missing )');return v}
  if(Object.hasOwn(values,t))return values[t]
  if(/^\d+$/.test(t))return Number(t)
  throw Error('Expected a variable or a number.')
 }
 function parse(min){
  let x=atom()
  const ops={'&&':1,'>':2,'<':2,'<=':2,'>=':2,'+':3,'-':3,'*':4,'/':4}
  while(Object.hasOwn(ops,tokens[pos])&&ops[tokens[pos]]>=min){
   const op=tokens[pos++],y=parse(ops[op]+1)
   x=({'+':x+y,'-':x-y,'*':x*y,'/':x/y,'>':x>y,'<':x<y,'>=':x>=y,'<=':x<=y,'&&':x&&y})[op]
  }
  return x
 }
 const result=parse(1)
 if(pos!==tokens.length||typeof result==='number'&&!Number.isFinite(result))throw Error('Check the operators and numbers.')
 return result
}
function markup(s){return [...s.matchAll(/<(h1|p|button)>([^<>]*)<\/\1>/gi)]}
function style(s){
 const m=/^button\s*\{([^{}]*)\}$/i.exec(s.trim())
 if(!m)return {}
 let rules={}
 for(let r of m[1].split(';').filter(t=>t.trim())){
  const pair=/^\s*(background(?:-color)?|padding)\s*:\s*(green|navy|gray|purple|(?:[0-9]|[12]\d|3[0-2])px)\s*$/i.exec(r)
  if(!pair)return {}
  rules[pair[1].toLowerCase().split('-')[0]]=pair[2].toLowerCase()
 }
 return rules
}
function check(n,src,qty=1){
 const s=src.trim(),lines=s.split('\n').map(x=>x.trim()),[a,b,c,d]=lines
 const flat=s.replace(/\s/g,'').replace(/;$/,'')
 try{
 switch(n){
 case 0:return [s==='ShopNest',s?'File contains '+s.length+' characters.':'The file is empty.']
 case 1:{
  const match=/^https:\/\/shop\.test(\/\w+)$/.exec(s)
  return [match?.[1]==='/products',!match?'Check https://shop.test and the path.':'DNS → 192.0.2.1\nGET '+match[1]+'\n'+({'/products':'200 · Web Basics, Cloud Atlas','/cart':'200 · Empty cart'}[match[1]]||'404 · Page missing')]
 }
 case 2:case 6:return shell(s,n===6)
 case 3:{
  const nodes=markup(s)
  return [nodes.map(m=>m[0]).join('')===s.replace(/>\s+</g,'><')&&nodes[0]?.[1]==='h1'&&nodes[0][2].trim()==='ShopNest'&&nodes.filter(m=>m[1]==='button').length===1&&nodes.some(m=>m[1]==='button'&&m[2].trim()==='Add to cart'),'DOM\n'+(nodes.map(m=>m[1]+' → '+m[2]).join('\n')||'No complete elements yet')]
 }
 case 4:{const r=style(s);return [r.background==='green'&&r.padding==='12px','Background · '+(r.background||'unset')+'\nPadding · '+(r.padding||'unset')]}
 case 5:{
  const total=calc(s,{price:250,qty})
  const fail=[[250,1],[250,2],[400,3],[10,0],[17,6]].find(([price,qty])=>calc(s,{price,qty})!==price*qty)
  return [!fail,'₹250 × '+qty+' → ₹'+total+(fail?'\nCheck ₹'+fail[0]+' × '+fail[1]+'. Expected ₹'+fail[0]*fail[1]:'')]
 }
 case 7:{const ok=/^const\s+qty\s*:\s*number\s*=\s*2\s*;?$/.test(s);return [ok,ok?'Type check passed\nconst qty = 2;':'Expected const qty with type number and numeric value 2.']}
 case 8:{
  const m=/^setQty\(\(?([a-z])\)?=>(.+)\)$/.exec(flat)
  if(!m)return [false,flat==='setQty(qty+1)'?'1 → replace with 2 → replace with 2':'Try setQty(q => …)']
  const update=v=>calc(m[2],{[m[1]]:v})
  return [[0,1,2,20].every(v=>update(v)===v+1),'1 → '+update(1)+' → '+update(update(1))]
 }
 case 9:return [s===units[n][5],[42,73].map(id=>'/products/'+id+' → '+(s===units[n][5]||s==='app/products/'+id+'/page.tsx'?'match':'missing')).join('\n')]
 case 10:{
  const rows=[0,1,3,5].flatMap(stock=>[-1,0,1,2,3,4,5,6].map(qty=>[qty,stock,calc(s,{qty,stock})]))
  const bad=rows.find(([q,k,r])=>r!==(q>0&&q<=k))
  return [!bad,rows.filter(r=>r[1]===3).map(([q,k,r])=>'qty '+q+' → '+r).join('\n')+(bad?'\nRecheck qty '+bad[0]+' with stock '+bad[1]:'')]
 }
 case 11:case 19:{
  const [code,data]=request(a,n===11?lines.slice(1).join('\n'):b)
  const conflict=request('POST /orders','{"id":73,"qty":3}')[0]
  return [code===201&&(n===11?data.total===500:data.total===800&&c==='order.total'&&d===String(conflict)&&lines.length===4),code+' '+JSON.stringify(data)+(n===19?'\nReceipt · '+(c==='order.total'?data.total??'unavailable':'field missing')+'\nThree copies · '+(d===String(conflict)?'test passed':'check expected status'):'')]
 }
 case 12:{
  const m=/^select\s+(\*|(?:id|name|price|stock)(?:\s*,\s*(?:id|name|price|stock))*)\s+from\s+products(?:\s+where\s+id\s*=\s*(\d+))?\s*;?$/i.exec(s)
  if(!m)return [false,'Supported syntax\nSELECT columns FROM products WHERE id = number;']
  const cols=m[1]==='*'?Object.keys(goods[0]):m[1].toLowerCase().split(/\s*,\s*/)
  const rows=goods.filter(g=>!m[2]||g.id===Number(m[2]))
  return [cols.join(',')==='name,price'&&rows.length===1&&rows[0].id===42,[cols.join(' | '),...rows.map(r=>cols.map(k=>r[k]).join(' | ')),rows.length+' row(s)'].join('\n')]
 }
 case 13:return [s==='owner',['owner','signed-in','public'].includes(s)?'Guest → '+(s==='public'?200:401)+'\nArun → '+(s==='owner'?403:200)+'\nMira → 200':'Unknown policy']
 case 14:{
  const [status,data]=request('POST /orders',JSON.stringify({id:42,qty}))
  return [s==='order.total',status+' '+JSON.stringify(data)+'\nReceipt · '+(s==='order.total'?'₹'+data.total:'undefined')]
 }
 case 15:{
  const seen=new Set(),log=[]
  let ok=true
  for(const line of lines){
   if(!/^\d+,\s*\d{3}$/.test(line))return [false,'Use quantity,status on each line.']
   const [qty,want]=line.split(',').map(Number)
   const got=request('POST /orders',JSON.stringify({id:42,qty}))[0]
   seen.add(qty);log.push(qty+' → '+got+(got===want?' ✓':' expected '+want));if(got!==want)ok=false
  }
  const missing=[0,1,3,4].filter(q=>!seen.has(q))
  return [ok&&!missing.length,log.join('\n')+(missing.length?'\nMissing quantities · '+missing.join(', '):'')]
 }
 case 16:{
  const expected=units[n][5].split('\n'),i=expected.findIndex((v,k)=>lines[k]!==v)
  return [i<0&&lines.length===5,i<0?(lines.length===5?'Verified package promoted':'Unexpected extra step'):'Stopped at step '+(i+1)+' · expected '+expected[i]]
 }
 case 17:{
  const list=units[n][5].split('\n').filter(v=>!lines.includes(v))
  return [!list.length&&lines.length===3,list.length?'Review · '+list.map(v=>v.split('=')[0]).join(', '):lines.length===3?'Shop reachable · database internal · recovery copy separate':'Remove duplicate settings']
 }
 case 18:{
  if(!/^([1-9]|1[012])$/.test(s))return [false,'Choose 1–12 copies']
  const capacity=(Number(s)-1)*50
  return [capacity>=120&&capacity-50<120,capacity+' requests/s after failure\n'+(capacity<120?'Short by '+(120-capacity):capacity>=170?'Try one fewer copy':'Spare capacity · '+(capacity-120))]
 }
 }
 }catch(e){return [false,e.message]}
}
const drafts=read('shop',{}),wins=read('shopWins',{})
let n=0,qty=1,frame=0,timer
const url=i=>'#/build/'+(i+1)
const level=i=>'Level '+String(i).padStart(2,'0')
const track=i=>i<3?'Getting started':i<10?'Frontend':i<15?'Backend & data':i<18?'Test & deploy':'System design'
const completed=()=>units.filter((u,i)=>wins[i]).length
const lessonLevel=l=>l.name.includes('Git')?6:links[l.m]
const bridge=l=>'<a class="bridge" href="'+url(lessonLevel(l))+'">ShopNest · '+units[lessonLevel(l)][0]+' ↗</a>'
const terms=[
 ['Browser','The app you use to open websites. It draws pages and runs their JavaScript.'],
 ['Frontend','The part of a shop a visitor sees and uses, including buttons, forms and feedback.'],
 ['Server','A program that receives requests and sends replies. The computer running it is also called a server.'],
 ['Backend','The code that checks orders, calculates prices and reads or writes stored records.'],
 ['Database','An organized collection of saved information, such as books and orders.'],
 ['API','The agreement between programs about what one can ask for and what the other sends back.'],
 ['HTTP','The rules for sending a web request and a response. HTTPS protects that exchange in transit.'],
 ['JSON','A text format that represents values such as an order quantity. Example: {"qty":2}.'],
 ['Cache','A copy kept for faster access. An old copy can show a book as available after it sells out.'],
 ['Gateway','An entry point that directs requests to the appropriate backend.'],
 ['fetch','A JavaScript function that asks for a resource and lets your code handle the response.'],
 ['Deployment','Making a version of the app available in an environment where it can run.']
]
const glossary=()=>terms.map(([k,v])=>'<p><b>'+k+'</b> · '+esc(v)+'</p>').join('')
const draft=i=>drafts[i]??units[i][4]
function list(){
 return units.map(([name,file],i)=>'<a href="'+url(i)+'" '+(n===i?'aria-current="step"':'')+'><b>'+ (wins[i]?'✓':String(i).padStart(2,'0'))+'</b><span>'+name+'<small>'+file+'</small></span></a>').join('')
}
function guidance(n,output,hint){
 if(n!==11&&n!==19)return hint
 const book=n===11?42:73
 switch(output.slice(0,3)){
 case '400':return 'The server could not read the body. Use double quotes around id and qty and close the braces.'
 case '404':return 'Check the /orders path and the numeric book ID. This task uses book '+book+'.'
 case '405':return 'GET reads data. To create an order change the first word to POST.'
 case '422':return 'Use a positive whole number for qty. Remove quotation marks around the number.'
 case '409':return 'The request is valid but the shop has only '+(book===42?'three':'two')+' copies of book '+book+'. Try qty 2.'
 case '201':return n===11?'The order succeeded. Check that you ordered two copies of book 42 for ₹500.':'Check book 73, quantity 2, the receipt field and the status for a separate three-copy order.'
 default:return hint
 }
}
function render(id){
 clearInterval(timer)
 n=/^(?:[1-9]|1\d|20)$/.test(id)?Number(id)-1:-1
 const main=$('main')
 main.className='academy'
 let next=units.findIndex((_,i)=>!wins[i])
 if(n<0){
 main.innerHTML=`<div class="road"><small>BUILD / SHOPNEST · ${completed()} OF 20 PASSED</small><h1>Build a bookstore from scratch</h1><p>Full stack means the page you see, the server that handles requests and the data it stores. Start with a file. By the end you’ll test an order and decide how to serve a busy shop.</p><a class="primary" href="${url(next<0?19:next)}">${next<0?'Revisit challenge':next===0?'Start here':'Continue'} →</a> <a class="download" href="shopnest.zip" download>Download the Node.js project ↓</a><div class="catalog">${list()}</div><p>Each lab starts with a working set of example data. Your drafts stay separate so a mistake in one level won’t block the next. The downloadable app is a standalone reference implementation.</p></div>`
 return
 }
 qty=1;frame=0
 const [name,file,why,task,starter,answer,flow,steps,hint]=units[n]
 const related=modules.filter((m,i)=>links[i]===n).map(m=>m.items[0])
 if(n===6)related.push(...lessons.filter(l=>l.name.includes('Git')))
 if(n===7)related.push(modules[5].items[0])
 const ref=related.map(l=>'<a href="'+href(l,0)+'">'+esc(l.name)+' ↗</a>').join('')
 main.innerHTML=`<div class="worktop"><a href="#/build">← All 20 levels</a><span>${track(n)} / ${level(n)}</span><span id="passed">${completed()} of 20 passed</span></div>
 <div class="workgrid"><div class="shelf panel"><strong>ShopNest / Path</strong><div class="catalog">${list()}</div></div>
 <div class="bench">
 <div class="intro"><h1>${name}</h1><p>${esc(why)}</p></div>
 <section class="taskbox"><b>${n===0?'Start here':'Your task'}</b><p>${esc(task)}</p></section>
 <div class="pair">
 <section class="desk panel"><label for="editor">${icon('file-text')} shopnest / ${file}</label><textarea id="editor" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="2000" placeholder="Type here…">${esc(draft(n))}</textarea><div class="bar"><button class="primary" id="run">${[2,6,11,12,15,19].includes(n)?'Run & check':'Check my work'} →</button><button id="reset">Reset</button></div></section>
 <section class="desk panel"><strong>${icon('monitor')} ${[0,3,4,5,14].includes(n)?'Live preview':'Simulation output'}</strong><div id="sample"></div><pre id="log"></pre></section></div>
 <div id="feedback" role="status"></div>
 <section class="tracebox panel"><div class="bar"><b>How it works</b><button id="play">▷ Play steps</button></div><div id="flow">${flow.split('|').map((t,i)=>'<button data-frame="'+i+'">'+icon((['file-text monitor globe','globe network server','terminal folder file','file-code-2 list-tree monitor','mouse-pointer-2 paintbrush monitor','mouse-pointer-2 braces shopping-cart','folder git-branch cloud','file-code-2 badge-check braces','mouse-pointer-2 list-ordered monitor','globe folder file','shopping-cart server badge-check','send server circle-check','database list-filter columns-2','user lock-keyhole file','shopping-cart server file-text','flask-conical server list-checks','badge-check container cloud','globe database hard-drive','activity server gauge','book shopping-cart flask-conical'][n]).split(' ')[i],18)+'<span>'+esc(t)+'</span></button>').join('')}</div><p id="caption" aria-live="polite"></p></section>
 <div class="extras"><details><summary>Stuck? Get a hint</summary><p>${esc(hint)}</p><details><summary>Show worked example</summary><pre>${esc(answer)}</pre></details></details>
 <details><summary>Project files & further reading</summary><div class="more">${ref}<a href="#/projects">Real-world walkthroughs ↗</a><a href="shopnest.zip" download>Node.js + SQLite shop ↓</a><button id="export">Save my draft</button></div><p>These exercises model a small subset of each language or tool. The download runs a real shop locally with Node.js 24. Drafts stay in this browser when saving is enabled. Use sample data only.</p></details></div>
 <details><summary>Plain English glossary</summary>${glossary()}</details>
 <div class="bar bottom"><a href="${n?url(n-1):'#/build'}">← ${n?units[n-1][0]:'Overview'}</a><a href="${n===19?'#/build':url(n+1)}">${n===19?'Review path':units[n+1][0]} →</a></div>
 </div></div>`
 const active=$('.shelf [aria-current]')
 $('.shelf .catalog').scrollTop=active.offsetTop-130
 const input=$('#editor')
 let captions=steps.split('|')
 function update(run=false){
  const value=input.value,[ok,output]=check(n,value,qty)
  $('#log').textContent=output
  if(n===11){
   const status=output.slice(0,3)
   const label={'400':'Bad JSON','404':'Missing','405':'Method','422':'Invalid','409':'Conflict','201':'Created'}[status]
   $('[data-frame="2"] span').textContent=status+' '+label
   captions=steps.split('|')
   if(status!=='201'){
    captions[1]=status==='405'||status==='404'?'The server checks the route, method and requested resource.':'The server reads the order and checks the submitted data.'
    captions[2]=status+' · No order created. '+guidance(n,output,hint)
   }
   show(frame)
  }
  const sample=$('#sample')
  sample.innerHTML=''
  if(n===0)sample.textContent=value||'Blank page'
  if(n>=3&&n<=5||n===14){
   const rules=style(n===4?value:check(4,draft(4))[0]?draft(4):units[4][5])
   const html=n===3?value:check(3,draft(3))[0]?draft(3):units[3][5]
   for(const [,tag,text] of markup(html)){
    const el=document.createElement(tag.toLowerCase())
    el.textContent=text
    if(el.tagName==='BUTTON'){
     if(n>3){el.style.backgroundColor=rules.background||'gray';el.style.padding=rules.padding||'2px';el.style.color='white'}
     if(n===5||n===14)el.onclick=()=>{qty=qty%3+1;update();$('#sample button')?.focus()}
     else el.onclick=()=>{$('#log').textContent='Click received. Add behaviour in Level 05.'}
    }
    sample.append(el)
   }
   if(n===5||n===14)sample.insertAdjacentHTML('beforeend','<p>Web Basics × '+qty+' · cycles 1–3</p>')
  }
  if(n===18&&/^([1-9]|1[012])$/.test(value))sample.innerHTML='○ '+'● '.repeat(Number(value)-1)
  const fb=$('#feedback')
  fb.className=run?ok?'good':'retry':''
  fb.textContent=run?(ok?'✓ Check passed. '+steps.split('|')[2]:'Try again. '+guidance(n,output,hint)):''
  if(run&&ok){
   wins[n]=true;save('shopWins',wins)
   $('#passed').textContent=completed()+' of 20 passed'
   $('.shelf [aria-current] b').textContent='✓'
   fb.insertAdjacentHTML('beforeend',' <a href="'+(n===19?'#/build':url(n+1))+'">'+(n===19?'Review path':'Next level')+' →</a>')
  }
 }
 input.oninput=()=>{drafts[n]=input.value;save('shop',drafts);update()}
 $('#run').onclick=()=>update(true)
 $('#reset').onclick=()=>{qty=1;input.value=starter;input.oninput();input.focus()}
 $('#export').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([input.value],{type:'text/plain'}));a.download=file+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
 function show(i){
  frame=i
  document.querySelectorAll('[data-frame]').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
  $('#caption').textContent=(i+1)+'/3 · '+captions[i]
 }
 function stop(){clearInterval(timer);timer=null;$('#flow').classList.remove('running');$('#play').textContent='▷ Play steps'}
 stop()
 document.querySelectorAll('[data-frame]').forEach((b,i)=>b.onclick=()=>{stop();show(i)})
 $('#play').onclick=()=>{
  if(timer)return stop()
  if(frame===2)show(0)
  $('#flow').classList.add('running');$('#play').textContent='Ⅱ Pause'
  timer=setInterval(()=>{show(frame+1);if(frame===2)stop()},3200)
 }
 show(0);update()
}
return {wins,stop:()=>clearInterval(timer),guidance,render,bridge,units,check,links,search:units.map((u,i)=>['build/'+(i+1),'ShopNest · '+u[0]])}
})()
