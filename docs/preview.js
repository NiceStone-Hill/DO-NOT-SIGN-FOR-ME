// Original photographs and facsimiles share the same local, non-navigating viewer.
(()=>{
'use strict'
const targets=[
  '.dm-film','.dm-paper','.dm-slip','.dm-pin',
  '.mt-print','figure img:not(.mt-print img)','.gj-feature img',
  '.hhWorks','.foodImg','.hhProfile .hhFace','.hx-person .hx-staff',
  '.keyFob','.hcOriginal .hhSlip','.hcOverlay'
].join(',')
const viewer=document.createElement('dialog')
viewer.id='imagePreview'
viewer.setAttribute('aria-labelledby','pvTitle')
viewer.innerHTML=`
  <div class="pv-head"><span id="pvTitle"></span>
   <button aria-label="关闭预览" title="关闭预览 (Esc)" autofocus>${ic('X')}</button>
  </div>
  <div class="pv-stage"><div class="pv-content"></div></div>
  <div class="pv-tools">
   <button aria-label="缩小" title="缩小 (−)">${ic('Minus')}</button>
   <button aria-label="还原大小" title="还原大小 (0)">100%</button>
   <button aria-label="放大" title="放大 (+)">${ic('Plus')}</button>
  </div>`
document.body.append(viewer)
const stage=viewer.querySelector('.pv-stage'), picture=viewer.querySelector('.pv-content')
const [close,minus,reset,plus]=viewer.querySelectorAll('button')
let fit=1,zoom=1,x=0,y=0
const pointers=new Map()
const clamp=(v,limit)=>Math.max(-limit,Math.min(limit,v))
function draw(){
  const scale=fit*zoom
  x=clamp(x,Math.max(0,(picture.offsetWidth*scale-stage.clientWidth)/2))
  y=clamp(y,Math.max(0,(picture.offsetHeight*scale-stage.clientHeight)/2))
  picture.style.transform=`translate(${x}px,${y}px) scale(${scale})`
  picture.classList.toggle('pv-enlarged',zoom>1)
  reset.textContent=Math.round(zoom*100)+'%'
  minus.disabled=zoom<=.5
  plus.disabled=zoom>=8
}
function restore(){
  x=y=0
  zoom=1
  draw()
}
function fitToWindow(){
  if(!viewer.open)return
  const gap=stage.clientWidth<600?16:48
  fit=Math.min(1,(stage.clientWidth-gap)/picture.offsetWidth,(stage.clientHeight-12)/picture.offsetHeight)
  restore()
}
function point(event){
  const rect=stage.getBoundingClientRect()
  return {x:event.clientX-rect.left-rect.width/2,y:event.clientY-rect.top-rect.height/2}
}
function scaleTo(value,from={x:0,y:0},to=from){
  const next=Math.max(.5,Math.min(8,value))
  x=to.x+(x-from.x)*next/zoom
  y=to.y+(y-from.y)*next/zoom
  zoom=next
  draw()
}
function imageOf(node){
  // Album flips replace the contents of the print in place.
  return node.matches('.mt-print')?node.firstElementChild:node
}
function label(node){
  const item=imageOf(node)
  if(item.matches('.mt-back'))return '毕业纪念照背面'
  if(item.matches('.dm-film'))return '家庭录像　2008.06.13'
  if(item.matches('.dm-pin'))return '北堤东端旧水听站'
  if(item.matches('.hcOverlay'))return '签领单对照'
  if(item.matches('.hhSlip'))return '四月领餐回单'
  return item.alt||item.querySelector('h3')?.textContent||item.getAttribute('aria-label')||item.querySelector('small')?.textContent||'图片预览'
}
function preview(node){
  if(viewer.open)return
  const source=imageOf(node)
  const copy=source.cloneNode(true)
  copy.removeAttribute('data-enlarge')
  copy.removeAttribute('tabindex')
  copy.removeAttribute('aria-haspopup')
  copy.removeAttribute('role')
  // Keep the overlaid sheets aligned and avoid duplicate SVG or page ids.
  for(const el of copy.querySelectorAll('[id]')){
    if(el.id==='shiftDoc')el.classList.add('pv-layer')
    el.id='pv-'+el.id
  }
  for(const el of copy.querySelectorAll('[fill^="url(#"]'))el.setAttribute('fill',el.getAttribute('fill').replace('url(#','url(#pv-'))
  viewer.querySelector('#pvTitle').textContent=label(node)
  picture.classList.toggle('site-chat',!!source.closest('.site-chat'))
  picture.replaceChildren(copy)
  viewer.showModal()
  fitToWindow()
}
function register(root){
  for(const node of root.querySelectorAll(targets)){
    if(node.hasAttribute('data-enlarge')||node.closest('a,button'))continue
    node.dataset.enlarge=''
    node.tabIndex=0
    node.setAttribute('role','button')
    node.setAttribute('aria-haspopup','dialog')
    if(!node.hasAttribute('aria-label'))node.setAttribute('aria-label',node.matches('.mt-print')?'1986 届毕业纪念照':label(node))
    node.addEventListener('click',()=>preview(node))
    node.addEventListener('keydown',e=>{
      if(e.key!=='Enter'&&e.key!==' ')return
      e.preventDefault()
      preview(node)
    })
  }
}
document.addEventListener('page-ready',()=>{
  viewer.close()
  register($id('screen'))
})
register($id('screen'))
new MutationObserver(()=>register($id('drawer'))).observe($id('drawer'),{childList:true})
const resizer=new ResizeObserver(fitToWindow)
resizer.observe(picture)
resizer.observe(stage)
viewer.addEventListener('close',()=>{
  if(viewer.open)return
  pointers.clear()
  lastTap=0
  picture.replaceChildren()
})
close.onclick=()=>viewer.close()
reset.onclick=restore
minus.onclick=()=>scaleTo(zoom/1.4)
plus.onclick=()=>scaleTo(zoom*1.4)
viewer.addEventListener('keydown',e=>{
  e.stopPropagation()
  if(e.ctrlKey||e.metaKey||e.altKey)return
  if(e.key==='+'||e.key==='=')plus.click()
  else if(e.key==='-')minus.click()
  else if(e.key==='0')restore()
  else if(e.key.startsWith('Arrow')){
    x+=e.key==='ArrowLeft'?48:e.key==='ArrowRight'?-48:0
    y+=e.key==='ArrowUp'?48:e.key==='ArrowDown'?-48:0
    draw()
  }else return
  e.preventDefault()
})
stage.addEventListener('wheel',e=>{
  e.preventDefault()
  scaleTo(zoom*Math.exp(clamp(-e.deltaY*.003,.35)),point(e))
},{passive:false})
function gesture(){
  const [a,b]=pointers.values()
  if(!b)return a
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}
}
let origin,dragged,backdrop,lastTap=0
stage.addEventListener('pointerdown',e=>{
  if(e.button!==0||pointers.size>=2)return
  stage.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,point(e))
  origin=gesture()
  dragged=pointers.size>1
  backdrop=e.target===stage
})
stage.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId))return
  pointers.set(e.pointerId,point(e))
  const here=gesture()
  if(!dragged&&Math.hypot(here.x-origin.x,here.y-origin.y)<4)return
  dragged=true
  scaleTo(origin.d?zoom*here.d/origin.d:zoom,origin,here)
  origin=here
})
function release(e){
  if(!pointers.delete(e.pointerId))return
  if(pointers.size){origin=gesture();return}
  if(dragged||e.type!=='pointerup')return
  if(backdrop){viewer.close();return}
  if(e.timeStamp-lastTap<250&&lastTap)return
  lastTap=e.timeStamp
  if(zoom>1)restore()
  else scaleTo(2,point(e))
}
stage.addEventListener('pointerup',release)
stage.addEventListener('pointercancel',release)
stage.addEventListener('lostpointercapture',release)
})()
