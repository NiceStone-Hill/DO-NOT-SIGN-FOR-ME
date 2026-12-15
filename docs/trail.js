'use strict'
// Reference order for the optional folio. Search and navigation are independent.
const trailSteps=[
 'mail/offer','mail/doc-key','chat/jiang','hr/check','board/work','archive/code','atlas',
 'chat/aunt','garden','garden/album','paper/people','archive/grad','chat/mom','hr/records','compose'
]
const sameScene={'chat/room':'hr/check','mail/practice':'hr/check','compare':'hr/check','team/records':'hr/records','team/meetings':'hr/records','team/batches':'hr/records','team/handover':'hr/records','archive/plan':'atlas','garden/admit':'garden','garden/history':'garden'}
const legacyRoutes={
 'mail/doc-guide':'mail/doc-key','hr/guide':'mail/doc-key','hr/file':'hr/records',
 'mail/doc-file':'hr/records','mail/update':'hr/records',
 'mail/lost':'chat/mom','mail/home':'chat/mom','chat/lost':'chat/mom','chat/home':'chat/mom',
 'mail/mom':'chat/mom','mail/jiang':'chat/jiang','mail/aunt':'chat/aunt',
 'mail/room':'chat/room','mail/thesis':'chat/thesis','garden/vote':'garden/history'
}
const signedInAtHaihe=()=>S.workAccount==='HH-26184'
const meetingUnlocked=()=>signedInAtHaihe()&&!!S.flags.rollcall&&!!S.workMinutes
function normalizeRoute(p){
 if(p==='hr/key')return 'mail/doc-key'
 if(Object.hasOwn(legacyRoutes,p))p=legacyRoutes[p]
 return /^(compare|mail|chat|compose|sea|team|hr|paper|board|garden|archive|atlas|end)(\/[\w-]+)?$/.test(p)?p:'mail/offer'
}
// Public records can be searched in any order. Exclude obsolete entries from old tabs.
function canVisit(p){return !!p&&normalizeRoute(p)===p}
function migrateProgress(){
 if(S.flags['hear-grad-1']||S.flags.home)S.flags.grad=true
 if(S.flags['hear-ship-1'])S.flags.ship=true
 if(S.flags.alerted)S.flags.location=true
 S.draft.items=S.draft.items.filter(k=>!['senior','code','rollcall'].includes(k))
 if(S.line==='B6'||S.flags.signature)S.flags.signatureAligned=S.flags.signature=true
 if(S.flags['ending-wait'])S.flags.declined=true
 if(S.flags.signature&&!S.flags.slips){
   S.flags.slips=true
   S.seen.slips=true
 }
 if(S.tabs.mail&&normalizeRoute(S.tabs.mail).startsWith('chat/'))S.tabs.mail='mail/offer'
 if(S.tabs.chat)S.tabs.chat=normalizeRoute(S.tabs.chat)
 for(const id of ['room','thesis']){
  delete S.stars[id];delete S.deleted[id];delete S.seen[id]
 }
 if(S.folder==='family')S.folder='inbox'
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
   if(!canVisit(v)||tabOf(v)!==k)delete S.tabs[k]
 }
 if(S.tabs.mail?.startsWith('mail/doc-'))S.tabs.mail='mail/offer'
 S.tabs.mail??='mail/offer'
 save()
}
function updateTrail(){
 const i=trailSteps.indexOf(sameScene[route]||route)
 const visible=!!S.showPages&&i>=0&&(route!=='chat/mom'||S.flags.grad)&&(!['chat/room','mail/practice'].includes(route)||S.flags.slips)
 document.body.classList.toggle('with-folio',visible)
 $id('trail').textContent=visible?String(i+1).padStart(2,'0')+' / '+trailSteps.length:''
 syncChatIcon()
}
function chatUnread(id){
 if(id==='room')return S.flags.slips&&!S.seen.slips
 if(id==='mom')return S.flags.grad&&!S.flags.home
 if(id==='aunt')return S.flags.location&&!S.flags.alerted&&!S.seen.auntSite||S.flags.record&&!S.seen.auntWork
 return false
}
function syncChatIcon(){
 const msg=$id('msgApp')
 if(!msg)return
 const latest=chatUnread('aunt')?'aunt':chatUnread('mom')?'mom':chatUnread('room')?'room':''
 msg.classList.toggle('pending',!!latest)
 setTabTarget(msg,latest?'chat/'+latest:S.tabs.chat||'chat')
}
document.addEventListener('clue-change',e=>{
 updateTrail()
 let message=''
 if(e.detail==='slips'&&chatUnread('room'))message='何小雨　你还记得咱院发的那封实习手册的通报吗'
 if(e.detail==='grad'&&chatUnread('mom'))message='妈妈　沐沐，找着你俩那盘老录像了'
 if(e.detail==='location'&&chatUnread('aunt'))message='姨妈　车队那位师傅回电话了'
 if(e.detail==='record'&&chatUnread('aunt'))message='姨妈　沐沐，你方便说话吗？'
 if(!message)return
 $id('dmAlert')?.remove()
 const a=document.createElement('div')
 a.id='dmAlert';a.role='status';a.innerHTML=ic('Users')+' '+message
 $id('bar').append(a)
 setTimeout(()=>a.remove(),3800)
})
document.addEventListener('page-ready',()=>$id('dmAlert')?.remove())
