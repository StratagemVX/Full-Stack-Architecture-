function present(reply) {
  if (reply.status === 200) return "₹" + reply.total
  return reply.error
}
const ui=document.querySelector('form'),out=document.querySelector('output')
ui.onsubmit=async e=>{
 e.preventDefault()
 const qty=Number(ui.elements.qty.value)
 out.textContent='Requesting a quote…'
 try{
  const r=await fetch('/api/quote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({qty})})
  const reply=await r.json()
  document.querySelector('pre').textContent=JSON.stringify({qty,status:r.status,release:reply.release,requestId:reply.requestId,total:reply.total},null,2)
  out.textContent=await present(reply)
 }catch{out.textContent='No usable response. Check the network and service.'}
}