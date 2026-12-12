// The compact player shares the same clock and transfer groups as the network diagram.
const focusPlayer=(()=>{
 let group=0,legs=[],current=null
 const names={'>':'Request','<':'Response','!':'Error','~':'Event'}
 const colors={'>':'#ffb46b','<':'#a6d38b','!':'#dc6c57','~':'#c5afe5'}
 function render(n){
  const root=$('.focusView')
  if(!root)return
  group=n
  const leg=legs[n]||[],sources=[...new Set(leg.map(v=>v[0]))],ends=[...new Set(leg.map(v=>v[2]))]
  const nodes=arr=>arr.map(k=>{
   const [label,symbol]=entity(k,sceneId)
   return '<button data-focus-node="'+k+'">'+icon(symbol,20)+esc(label)+'</button>'
  }).join('')
  const symbol=leg[0]?.[1]
  const row=leg.length?'<div>'+nodes(sources)+'</div><div class="pass"><i style="background:'+colors[symbol]+'"></i><b>'+names[symbol]+(leg.length>1?' × '+leg.length:'')+' ↓</b></div><div>'+nodes(ends)+'</div>':'<div class="stillNodes">'+nodes([...activeStep.nodes])+'</div>'
  root.innerHTML='<div class="hopArrows"><button data-hop="-1" aria-label="Previous transfer" '+(!n?'disabled':'')+'>←</button><strong>'+(leg.length?'Transfer '+(n+1)+' / '+legs.length:'Components')+'</strong><button data-hop="1" aria-label="Next transfer" '+(n+1>=legs.length?'disabled':'')+'>→</button></div>'+row+'<output>'+esc(activeStep.tag||activeStep.title)+'</output>'
  current=root.querySelector('.pass i')
 }
 function bind(s){
  legs=s.route.trim()?s.route.trim().split(' ').map(g=>g.split('+')):[]
  const root=$('.focusView')
  render(0)
  root.onclick=e=>{
   const b=e.target.closest('button')
   if(!b)return
   if(b.dataset.focusNode)return $('#nodes [data-node="'+b.dataset.focusNode+'"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))
   const index=group+Number(b.dataset.hop)
   const event=events.find(e=>e.index===index)
   if(!event)return
   paused=true;replay(false);activeLeg=-1;clock=-event.start-event.time/2;animate(0)
   root.querySelector('[data-hop="'+b.dataset.hop+'"]:not(:disabled)')?.focus({preventScroll:true})
  }
  const board=root.closest('.board')
  board.classList.toggle('noMotion',!legs.length)
  // Preserve the overview as a readable, pannable full diagram on narrow screens.
  const mobile=board.clientWidth<605
  const minScale=Math.min(...[...$('#world').querySelectorAll('#nodes text')].map(t=>{
   const el=t.closest('.node')
   return parseFloat(getComputedStyle(t).fontSize)*Number(el.style.transform.split('scale(')[1].split(')')[0])
  }))
  $('#world').style.setProperty('--detailWidth',Math.max(760,Math.ceil(760*12/minScale))+'px')
  root.classList.toggle('compactAtLoad',mobile)
 }
 function update(n,p){
  if(n!==group)render(n)
  if(current)current.style.top=Math.max(0,Math.min(1,p))*90+'%'
 }
 return {bind,update}
})()

