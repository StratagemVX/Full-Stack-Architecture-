import {present} from './present.mjs'
const ui=document.querySelector('form')
const out=document.querySelector('output'),receipt=document.querySelector('#receipt')
let version=0,request
function clearQuote(){
 version++
 request?.abort()
 out.textContent='Ready'
 receipt.textContent=''
}
ui.elements.qty.addEventListener('input',clearQuote)
ui.onsubmit=async e=>{
 e.preventDefault()
 clearQuote()
 const id=version,qty=ui.elements.qty.valueAsNumber
 request=new AbortController()
 out.textContent='Requesting a quote…'
 try{
  const r=await fetch('/api/quote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({qty}),signal:request.signal})
  const reply=await r.json()
  if(id!==version)return
  if(reply.status!==r.status)throw Error('Unexpected status')
  const message=await present({...reply})
  if(id!==version)return
  receipt.textContent=JSON.stringify({qty,status:r.status,release:reply.release,requestId:reply.requestId,total:reply.total},null,2)
  out.textContent=message
 }catch{
  if(id===version)out.textContent='No usable response. Check the network and service.'
 }
}
