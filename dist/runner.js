// This file runs in an opaque-origin iframe. Only a disposable worker receives learner code.
(()=>{
 if(window.parent===window||window.origin!=='null')return
 const report=data=>parent.postMessage(data,'*')
 addEventListener('message',event=>{
  if(event.source!==parent)return
  const {source,inputs}=event.data||{}
  if(typeof source!=='string'||source.length>8000||!Array.isArray(inputs)||inputs.length>16)return
  const harness=`
   self.onmessage=async event=>{
    const results=[]
    for(const value of event.data){
     try{
      const result=await solve(value)
      const text=JSON.stringify(result)
      if(text===undefined)throw Error('Return a JSON value from solve().')
      if(text.length>3000)throw Error('Return a smaller result.')
      results.push({value:JSON.parse(text)})
     }catch(e){results.push({error:String(e?.message||e).slice(0,240)})}
    }
    self.postMessage({results})
   }`
  const link=URL.createObjectURL(new Blob(['"use strict";\n',source,'\n',harness],{type:'text/javascript'}))
  let thread,limit
  function finish(data){
   clearTimeout(limit)
   thread?.terminate()
   URL.revokeObjectURL(link)
   report(data)
  }
  try{
   thread=new Worker(link)
   thread.onmessage=e=>{
    try{
     const text=JSON.stringify(e.data)
     if(text.length>55000)throw Error()
     finish(JSON.parse(text))
    }catch{finish({error:'Output must be short JSON.'})}
   }
   thread.onerror=e=>{e.preventDefault();finish({error:'Check line '+Math.max(1,e.lineno-1)+'. '+String(e.message||'The worker could not run.').slice(0,220)})}
   limit=setTimeout(()=>finish({error:'Time limit reached. Check loop conditions and promise completion.'}),2000)
   thread.postMessage(inputs)
  }catch{finish({error:'This browser could not start an isolated worker.'})}
 },{once:true})
 report({ready:true})
})()
