// One delivery stream, with distance in metres and speed in kilometres per hour.
export function createTracker(order,code){
 if(typeof code!=='string'||!code.length)throw Error('A handoff code is required')
 let current=null,complete=false
 const seen=new Set()
 const snapshot=()=>({
  order,sequence:current?.sequence??null,remaining:current?.remaining??null,
  minutes:complete?0:!current||current.speed===0?null:Math.ceil(60*current.remaining/(current.speed*1000)),
  complete
 })
 return {
  snapshot,
  update(sample){
   if(sample?.order!==order||!Number.isSafeInteger(sample.sequence)||sample.sequence<1||
      !Number.isFinite(sample.remaining)||sample.remaining<0||!Number.isFinite(sample.speed)||sample.speed<0)
    return 'invalid'
   if(complete)return 'closed'
   if(seen.has(sample.sequence))return 'duplicate'
   seen.add(sample.sequence)
   if(current&&sample.sequence<current.sequence)return 'late'
   current={...sample}
   return 'accepted'
  },
  handoff(value){
   if(complete||!current||current.remaining!==0||value!==code)return false
   complete=true
   return true
  }
 }
}
