'use strict'
// Pages in reading order. Optional page numbers are kept outside the simulated sites.
const trailSteps=[
 ['mail/offer','offer'],['mail/doc-key','key'],['chat/jiang','jiang'],['hr/check','signature'],
 ['board/work','glyph'],['archive/code','code'],['atlas','map'],['archive/plan','location'],
 ['sea/history','history'],['garden/history','gardenHistory'],['garden/album','cabinet'],
 ['paper/people','people'],['archive/grad','hear-grad-1'],['chat/home','home'],
 ['archive/ship','hear-ship-1'],['archive/water','water'],['mail/doc-file','record'],
 ['chat/aunt','alerted'],['compose','complete']
]
const stepDone=s=>!!S.flags[s[1]]
const stepNumber=i=>String(i+1).padStart(2,'0')
function nextIndex(){
 const i=trailSteps.findIndex(s=>!stepDone(s))
 return i<0?trailSteps.length:i
}
function resumeRoute(){
 const i=nextIndex()
 return i===trailSteps.length?'end/home':trailSteps[Math.max(0,i-1)][0]
}
const oldFamily=/^mail\/(lost|jiang|home|aunt)$/
function normalizeRoute(p){
 if(/^hr\/(key|file|guide)$/.test(p))return p.replace('hr/','mail/doc-')
 if(p==='garden/vote')return 'garden/history'
 if(oldFamily.test(p))return p.replace('mail/','chat/')
 return /^(mail|chat|compose|sea|hr|paper|board|garden|archive|atlas|end)(\/[\w-]+)?$/.test(p)?p:'mail/offer'
}
function canVisit(p){
 if(['compose','chat/aunt','chat/lost'].includes(p))return true
 if(p==='mail/update')return !!S.flags.water
 if(p==='garden/album'&&!S.classYear&&!S.flags.cabinet)return false
 const i=trailSteps.findIndex(s=>s[0]===p)
 if(i>=0)return i<=nextIndex()
 const required={
   'hr/receipt':'jiang','hr/sign':'record','chat/home':'hear-grad-1',
   'chat':'key','board':'signature','archive':'glyph','atlas':'code','sea':'location','garden':'history'
 }
 const req=required[p]||required[p.split('/')[0]]
 return !req||!!S.flags[req]
}
function migrateProgress(){
 if(S.flags.senior||S.flags.gardenHistory||S.flags.cabinet)S.flags.history=true
 if(S.folder==='family')S.folder='inbox'
 if(oldFamily.test(S.tabs.mail))S.tabs.mail='mail/offer'
 S.draft.to=S.draft.to.filter(k=>!['mom','aunt'].includes(k))
 if(/^(yun-72|xinghe521)@/.test(S.draft.extra))delete S.draft.extra
 // Keep evidence and notes in old saves. Private correspondence belongs in chat.
 if(!S.revision){
   for(const id of ['jiang','home','aunt','lost']){
     delete S.stars[id];delete S.deleted[id];delete S.seen[id]
   }
   S.outbox=S.outbox.filter(x=>{
     x.to=x.to.filter(n=>!['妈妈','姨妈'].includes(n))
     x.note=x.note.split(/(?=妈妈　|姨妈　|陶记者　|海禾人事　)/).filter(part=>!/^(妈妈|姨妈)　/.test(part)).join('').trim()
     return x.to.length
   })
   if(S.flags.complete)S.flags.offer=true
   if(S.flags.cabinet)S.classYear='1986'
   if(S.flags['hear-grad-1']&&S.flags.cabinet)S.flags.people=true
   if(S.flags.cabinet&&S.flags.senior)S.flags.gardenHistory=true
   S.revision=2
 }
 for(const [k,v] of Object.entries(S.tabs)){
   if(!Object.hasOwn(sites,k)||!canVisit(v)||tabOf(v)!==k)delete S.tabs[k]
 }
 S.tabs.mail??='mail/offer'
 save()
}
function updateTrail(){
 const i=trailSteps.findIndex(s=>s[0]===route)
 const visible=!!S.showPages&&i>=0&&i<=nextIndex()
 document.body.classList.toggle('with-folio',visible)
 $id('trail').textContent=visible?stepNumber(i)+' / '+trailSteps.length:''
 syncChatIcon()
}
function syncChatIcon(){
 const msg=$id('msgApp')
 if(!msg)return
 const waiting=S.flags.record&&!S.flags.alerted&&!S.seen.auntNotice
 const pending=S.flags['hear-grad-1']&&!S.flags.home
 msg.classList.toggle('pending',!!pending||!!waiting)
 msg.href=waiting?'#chat/aunt':pending?'#chat/home':'#'+(S.tabs.chat||'chat/lost')
}
document.addEventListener('clue-change',e=>{
 updateTrail()
 if(e.detail==='water'&&!S.seen.update){
   const a=document.createElement('div')
   a.id='dmAlert';a.role='status';a.innerHTML=ic('Mail')+' 海禾人事　交接材料已更新'
   $id('bar').append(a)
   setTimeout(()=>a.remove(),8500)
 }
 if(e.detail==='hear-grad-1'&&!S.flags.home||e.detail==='record'&&!S.flags.alerted){
   const a=document.createElement('div')
   a.id='dmAlert';a.role='status';a.innerHTML=ic('Users')+(e.detail==='record'?' 姨妈　沐沐，你方便说话吗？':' 妈妈　[视频]')
   $id('bar').append(a)
   setTimeout(()=>a.remove(),8500)
 }
})
document.addEventListener('page-ready',()=>$id('dmAlert')?.remove())
