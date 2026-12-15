// Standalone in-world image viewer. The picker reads only the fictional desktop.
(()=>{
'use strict'
const {render:receiptScan,offset}=window.receiptScans
const scans=[['meal','B6_领餐回单.png'],['key','K-17_钥匙签领单.png']]
const brand=`<svg aria-hidden="true" viewBox="0 0 32 32" width="30" height="30"><path fill="#047fba" d="M1 2h22v21H1z"/><path fill="#db4350" d="M9 10h22v21H9z"/><path fill="#252952" d="M9 10h14v13H9z"/></svg>`
const hasFiles=()=>S.flags.slipSaved||S.flags.slips||S.flags.signature
const choose=`<button type="button" class="ocOpen" data-oc-pick>${ic('FolderOpen')} 选择图片</button>`
let drag=null
function picker(){
 const files=hasFiles()?scans.map(([type,name])=>`<label><input type="checkbox" name="scan" value="${type}">${receiptScan(type)}<span>${name}</span></label>`).join(''):'<p>暂无可用的图片</p>'
 popup('打开图片',`<form id="ocFiles"><p>${ic(S.flags.slipSaved?'Folder':'History')}　${S.flags.slipSaved?'此电脑　›　下载':'最近使用'}</p><div class="ocGrid">${files}</div>
 <div><small>已选择 0 / 2 张</small><button type="button" class="dBtn" data-u="close">取消</button><button type="submit" class="dBtn major" disabled>打开</button></div></form>`)
}
function compare(){
 const x=S.flags.signature?offset:0
 return `<div class="ocTop"><div role="group" aria-label="查看方式">
 <button data-oc-view="both" aria-pressed="true">红蓝叠印</button><button data-oc-view="meal" aria-pressed="false">原图 A</button><button data-oc-view="key" aria-pressed="false">原图 B</button>
 </div><button type="button" data-oc-pick>${ic('FolderOpen')} 更换图片</button></div>
 <div class="ocStage"><div id="ocPaper" class="ocPaper" data-view="both" style="--move:${x/5.2}%">
 ${receiptScan('meal')}<div class="ocFilm">${receiptScan('key')}</div></div></div>
 <div class="ocLabels"><span>A　${scans[0][1]}</span><span>B　${scans[1][1]}</span></div>
 <div id="ocControls"><label for="ocPosition">水平偏移</label><input type="range" min="-70" max="70" step="1" value="${x}" id="ocPosition"><output for="ocPosition" id="ocValue">${x} px</output></div>
 <div class="ocFoot"><span id="ocStatus" role="status">${x===offset?'表格线已对齐':'左右拖动上层图片或调节水平偏移'}</span><span>重合处显示为深色</span></div>`
}
window.comparePage=()=>`<div class="oc"><header><div>${brand}<h1>叠图对比</h1><span>本地处理　图片不上传</span></div></header>
 <main>${S.compareOpen&&hasFiles()?compare():`<div class="ocEmpty">
 <svg viewBox="0 0 128 82" aria-hidden="true" width="128" height="82"><g fill="none" stroke-width="2">
 <path stroke="#007fac" fill="#ecf8fc" d="M4 6h79v55H4z"/><path stroke="#da4854" fill="#fff3f4" d="M44 21h79v55H44z"/>
 <path fill="#dae0ef" stroke="#34355e" d="M44 21h39v40H44z"/><path stroke="#177ea3" d="m4 49 21-22 19 20"/><path stroke="#3e4972" d="m44 47 11-10 12 11 16-13"/><path stroke="#d44d56" d="m83 35 12 13 12-10 16 15"/></g></svg>
 <h2>两张图片，重叠查看</h2><p>用红、蓝两色区分图层，重合的线条显示为深色。</p>${choose}</div>`}</main></div>`
function position(value,finish=false,snap=true){
 const slider=$id('ocPosition')
 if(!slider)return
 let x=Math.max(-70,Math.min(70,Math.round(value)))
 if(finish&&snap&&Math.abs(x-offset)<=4)x=offset
 slider.value=x
 $id('ocValue').textContent=x+' px'
 $id('ocPaper').style.setProperty('--move',x/5.2+'%')
 $id('ocStatus').textContent=x===offset?'表格线已对齐':'左右拖动上层图片或调节水平偏移'
 if(x===offset&&finish&&S.compareOpen&&hasFiles()){
   mark('signatureAligned')
   mark('signature')
 }
}
document.addEventListener('click',e=>{
 if(current!=='compare')return
 if(e.target.closest('[data-oc-pick]'))return picker()
 const btn=e.target.closest('[data-oc-view]')
 if(!btn)return
 const view=btn.dataset.ocView
 for(const el of document.querySelectorAll('[data-oc-view]'))el.setAttribute('aria-pressed',String(el===btn))
 $id('ocPaper').dataset.view=view
 $id('ocControls').hidden=view!=='both'
 document.querySelector('.ocFoot').hidden=view!=='both'
})
let keyboard=false
document.addEventListener('keydown',e=>{if(e.target.id==='ocPosition')keyboard=true})
document.addEventListener('change',e=>{
 if(e.target.id==='ocPosition')position(+e.target.value,true,!keyboard)
 const form=e.target.closest('#ocFiles')
 if(!form)return
 const n=form.querySelectorAll('input:checked').length
 form.querySelector('small').textContent='已选择 '+n+' / 2 张'
 form.querySelector('[type=submit]').disabled=n!==2
})
document.addEventListener('submit',e=>{
 if(e.target.id!=='ocFiles')return
 e.preventDefault()
 if(current!=='compare'||!hasFiles()||e.target.querySelectorAll('input:checked').length!==2)return
 S.compareOpen=true
 save()
 $id('drawer').close()
 render()
})
document.addEventListener('input',e=>{
 if(e.target.id==='ocPosition')position(+e.target.value)
})
document.addEventListener('pointerdown',e=>{
 keyboard=false
 const layer=e.target.closest('#ocPaper[data-view=both]')
 if(!layer||!e.isPrimary||e.button!==0)return
 layer.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,start:e.clientX,x:+$id('ocPosition').value,scale:520/layer.clientWidth}
})
document.addEventListener('pointermove',e=>{
 if(drag&&drag.id===e.pointerId)position(drag.x+(e.clientX-drag.start)*drag.scale)
})
function release(e){
 if(!drag||drag.id!==e.pointerId)return
 drag=null
 if($id('ocPosition'))position(+$id('ocPosition').value,true)
}
document.addEventListener('pointerup',release)
document.addEventListener('pointercancel',release)
document.addEventListener('page-ready',()=>{drag=null})
document.addEventListener('game-sync',e=>{
 if(current!=='compare')return
 if(e.detail.changed.includes('compareOpen')&&!$id('ocPosition'))render()
 if($id('ocFiles')?.closest('dialog[open]')&&!$id('ocFiles').querySelector('label')&&hasFiles())picker()
})
})()
