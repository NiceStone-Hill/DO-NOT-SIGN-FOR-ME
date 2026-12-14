'use strict';
const KEY = "personal-mail-hj-1", $id=id=>document.getElementById(id)
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const ic=(k,extras="")=>`<svg class="ico ${extras}" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">${glyphs[k]||''}</svg>`
const defaultData=()=>({tabs:{mail:'mail/offer'},flags:{},seen:{},stars:{},deleted:{},folder:'inbox',draft:{to:[],items:[]},outbox:[],notes:'',inboxScroll:0})
const cloneState=value=>JSON.parse(JSON.stringify(value))
const different=(a,b)=>JSON.stringify(a)!==JSON.stringify(b)
function loadGame(){
 try{return Object.assign(defaultData(),JSON.parse(localStorage.getItem(KEY)||'{}'))}
 catch{window.memoryOnly=true;return defaultData()}
}
let S=loadGame(),route='',current='',flash
let baseline=cloneState(S)
const entry=document.body.dataset.entry||'web'
const entryFile={mail:'mail.html',chat:'wechat.html',web:'index.html'}
const initialPage=()=>entry==='mail'?'mail/offer':entry==='chat'?'chat':S.last||'mail/offer'
const ownerOf=p=>/^(?:mail|compose)(?:\/|$)/.test(p)?'mail':/^chat(?:\/|$)/.test(p)?'chat':'web'
const splitApps=()=>/^https?:$/.test(location.protocol)&&!window.memoryOnly

// Diff against the state this window actually saw. A chat read receipt must
// never write a stale mail draft, and a keystroke must not erase a new clue.
function mergeChanges(remote){
 const mine=S, base=baseline
 for(const key of new Set([...Object.keys(base),...Object.keys(mine)])){
  if(!different(mine[key],base[key]))continue
  if(!Object.hasOwn(mine,key)){delete remote[key];continue}
  if(['tabs','flags','seen','stars','deleted','draft'].includes(key)){
   for(const name of new Set([...Object.keys(base[key]),...Object.keys(mine[key])])){
    if(!different(base[key][name],mine[key][name]))continue
    if(Object.hasOwn(mine[key],name))remote[key][name]=mine[key][name]
    else delete remote[key][name]
   }
  }else if(key==='submitted'){
   remote.submitted=[...new Set([...(remote.submitted||[]),...mine.submitted])]
  }else if(key==='outbox'&&mine.outbox.length>base.outbox.length){
   remote.outbox.push(...mine.outbox.slice(base.outbox.length))
  }else remote[key]=mine[key]
 }
 return remote
}
function save(){
 if(window.memoryOnly)return
 try{
  const remote=loadGame()
  if(remote.resetAt!==baseline.resetAt){queueMicrotask(syncGame);return}
  const original=JSON.stringify(remote)
  const merged=mergeChanges(remote)
  const value=JSON.stringify(merged)
  if(value!==original)localStorage.setItem(KEY,value)
  // Never borrow another mail window's current folder or scroll position.
  merged.folder=S.folder;merged.inboxScroll=S.inboxScroll
  const previous=S
  S=merged;baseline=cloneState(S)
  if(route&&different(previous,S))queueMicrotask(()=>notifySync(previous))
 }catch{window.memoryOnly=true}
}
function syncGame(){
 if(window.memoryOnly)return
 const remote=loadGame()
 if(remote.resetAt!==baseline.resetAt){restart(remote,true);return}
 if(!remote.revision)return
 const previous=S
 remote.folder=S.folder;remote.inboxScroll=S.inboxScroll
 S=remote;baseline=cloneState(S)
 if(route)notifySync(previous)
}
let pendingChat=''
function notifySync(previous){
 const changed=Object.keys(S).filter(key=>different(previous[key],S[key]))
 if(!changed.length)return
 const flagsChanged=(...keys)=>keys.some(k=>!!previous.flags[k]!==!!S.flags[k])
 const newMail=flagsChanged('water')||changed.some(k=>['deleted','stars','outbox'].includes(k))
 const newChat=flagsChanged('grad','home','location','alerted','record','replyPress','complete')||
  previous.seen.auntSite!==S.seen.auntSite||previous.seen.auntWork!==S.seen.auntWork||changed.includes('submitted')
 if(newMail&&current==='mail'&&route!=='compose'&&!route.startsWith('mail/doc-'))refreshApp()
 if(newChat&&current==='chat'){
  const updateThread=route==='chat/mom'&&flagsChanged('grad')||
    route==='chat/aunt'&&(flagsChanged('location','alerted','record','replyPress','complete')||changed.includes('submitted'))
  if(updateThread&&!document.hidden)refreshApp()
  else{
   // Do not mark a message as read in a hidden conversation or interrupt
   // a voice message just because another contact received a reply.
   if(updateThread)pendingChat=route
   document.querySelector('[data-chat-find]')?.dispatchEvent(new Event('input',{bubbles:true}))
  }
 }
 if(changed.includes('notes')&&$id('pad')&&document.activeElement!==$id('pad'))$id('pad').value=S.notes
 if($id('showPages'))$id('showPages').checked=!!S.showPages
 updateTrail()
 document.dispatchEvent(new CustomEvent('game-sync',{detail:{previous,changed}}))
}
function refreshApp(){
 const field=current==='chat'?'[data-chat-find]':'#mailSearch input'
 const input=document.querySelector(field),focused=document.activeElement===input
 const list=document.querySelector('.mailList'),scroll=document.querySelector('.mailRead')?.scrollTop
 if(list)S.inboxScroll=list.scrollTop
 render()
 if(scroll&&document.querySelector('.mailRead'))document.querySelector('.mailRead').scrollTop=scroll
 const restored=document.querySelector(field)
 if(restored&&input){
  restored.value=input.value
  if(current==='chat'&&input.value)restored.dispatchEvent(new Event('input',{bubbles:true}))
  if(focused){restored.focus({preventScroll:true});restored.setSelectionRange(input.selectionStart,input.selectionEnd)}
 }
}

// History entries live in the browser, not the save. Hand a new HTML
// document its index through tab-local storage and keep Back/Forward native.
const navKey=KEY+':navigation'
let navIndex=0,navEnd=0,navID=Date.now()
function restoreNavigation(){
 let state=history.state
 try{
  const pending=JSON.parse(sessionStorage.getItem(navKey))
  sessionStorage.removeItem(navKey)
  if(!state&&pending?.url===location.href)state=pending
 }catch{}
 if(state?.session){navID=state.session;navIndex=state.index}
 navEnd=navIndex
 try{navEnd=Math.max(navEnd,Number(sessionStorage.getItem(navKey+navID))||0)}catch{}
 history.replaceState({session:navID,index:navIndex},'')
}
function setEnd(index){
 navEnd=index
 try{sessionStorage.setItem(navKey+navID,String(index))}catch{}
}
function switchDocument(next,replace=false){
 const owner=ownerOf(next)
 if(!splitApps()||owner===entry)return false
 const list=document.querySelector('.mailList')
 if(list){S.inboxScroll=list.scrollTop;save()}
 if(!splitApps())return false
 const url=new URL(entryFile[owner]+'#'+next,location.href).href
 const index=navIndex+(replace?0:1)
 if(!replace)setEnd(index)
 try{sessionStorage.setItem(navKey,JSON.stringify({session:navID,index,url}))}catch{}
 if(replace)location.replace(url)
 else location.assign(url)
 return true
}
function restart(data,remote=false){
 S=data;baseline=cloneState(S)
 if(!remote)try{localStorage.setItem(KEY,JSON.stringify(S))}catch{window.memoryOnly=true}
 document.dispatchEvent(new Event('game-reset'))
 $id('drawer').close();$id('dmAlert')?.remove()
 navID=Date.now();navIndex=navEnd=0;route=''
 const next=remote&&entry==='chat'?'chat':'mail/offer'
 history.replaceState({session:navID,index:navIndex},'','#'+next)
 navigate()
}
function mark(k){
 if(S.flags[k])return
 S.flags[k]=true
 save()
 queueMicrotask(()=>document.dispatchEvent(new CustomEvent('clue-change',{detail:k})))
}
function toast(msg){clearTimeout(flash);$id('notice').textContent=msg;flash=setTimeout(()=>$id('notice').textContent='',3300)}
function popup(title,html){
 const d=$id("drawer");d.innerHTML=`<div class="dialoghead">${esc(title)}<button class="plain" data-u="close" aria-label="关闭">${ic('X')}</button></div><div class="dialogbody">${html}</div>`
 if(!d.open)d.showModal();d.scrollTop=0
}
function go(r){
 $id('drawer').close()
 if($id('lookup'))$id('lookup').reset()
 const next=normalizeRoute(r.replace(/^#/,''))
 if(switchDocument(next))return
 if(location.hash.slice(1)===next){render();window.scrollTo(0,0)}
 else location.hash=next
}
const sites={
 team:['海禾协作','Users','#2060b8'],chat:['微信','Users','#277757'],mail:['榆川大学邮箱','Mail','#165c9b'],hr:['入职报到','ClipboardList','#3577a7'],sea:['海禾食品','Waves','#047b93'],garden:['明汀幼儿园','Trees','#286452'],paper:['洄津新闻','Newspaper','#ae3031'],notice:['政务公开','Landmark','#af4535'],board:['当晚结','Users','#ad5508'],archive:['声档馆','Ship','#075d88'],atlas:['洄津地图','Map','#227552'],end:['请勿代签','MailOpen','#21262c']
}
function tabOf(p){let id=p.split('/')[0];return p==='paper/notice'?'notice':id in sites?id:'mail'}
function tabs(){
 const bar=$id('bar'),[name,icon,color]=sites[current]
 if(!bar.querySelector('#lookup')){
  bar.innerHTML=`<button title="上一页" data-u="back">${ic('ArrowLeft')}</button><button title="下一页" data-u="next">${ic('ArrowRight')}</button>
   <a class="appIcon" id="mailApp" href="#mail/offer" title="学生邮箱" aria-label="学生邮箱">${ic('Mail')}</a>
   <a class="appIcon" id="msgApp" href="#chat" title="微信" aria-label="微信">${ic('Users')}</a>
   <span id="siteCaption"></span>
   <form role="search" id="lookup">${ic('Search')}<input type="search" name="query" aria-label="搜索网页、邮件和聊天记录" placeholder="搜索网页、邮件和聊天记录" maxlength="80" autocomplete="off"><button type="submit">搜索</button><section id="matches" aria-live="polite" hidden></section></form>
   <span class="barTime"></span><button data-u="notes" title="便笺">${ic('NotebookPen')}<span class="barLabel">便笺</span></button><button title="设置" data-u="settings">${ic('Settings')}</button>`
 }
 $id('siteCaption').innerHTML=`<span style="color:${color}">${ic(icon)}</span>${name}`
 bar.querySelector('.barTime').textContent=current==='end'&&route!=='end/wait'?'5 月 19 日　星期二':'5 月 18 日　星期一'
 bar.querySelector('[data-u=back]').disabled=navIndex===0
 bar.querySelector('[data-u=next]').disabled=navIndex===navEnd
 syncChatIcon()
}
function navigate(){
 if(history.state?.session===navID)navIndex=history.state.index
 else{
   if(route)setEnd(++navIndex)
   history.replaceState({session:navID,index:navIndex},'')
 }
 let next=normalizeRoute(location.hash.slice(1)||initialPage())
 if(!canVisit(next)){
   next=next==='mail/doc-file'?'mail/doc-guide':'mail/offer'
 }
 if(switchDocument(next,true))return
 if(location.hash.slice(1)!==next)history.replaceState(history.state,'','#'+next)
 if(route&&route!==next&&document.querySelector('.mailList'))S.inboxScroll=document.querySelector('.mailList').scrollTop
 pendingChat=''
 route=next;current=tabOf(route)
 S.tabs[current]=route
 if($id('matches')){$id('matches').hidden=true;$id('lookup').reset()}
 S.last=route;save()
 $id('drawer').close();window.scrollTo(0,0);tabs();render()
}
function render(){
 const sc=$id("screen"),at=window.scrollY
 sc.querySelectorAll('audio,video').forEach(a=>a.pause())
 let page={team:window.teamPage,chat:window.chatPage,mail:window.mailPage,hr:window.companyPage,sea:window.companyPage,garden:window.gardenPage,paper:window.newsPage,notice:window.newsPage,board:window.newsPage,archive:window.geoPage,atlas:window.geoPage,end:window.endPage}[current]
 document.title=sites[current][0]+(current==='mail'?' - 沈沐清':'')
 sc.className='site-'+current;sc.innerHTML=page? page(route) : '<p>正在载入文档…</p>'
 if(document.querySelector('.mailList'))document.querySelector('.mailList').scrollTop=S.inboxScroll||0
 if(at)window.scrollTo(0,at)
 updateTrail()
 document.dispatchEvent(new CustomEvent('page-ready',{detail:route}))
}
function settings(){
 popup('本地设置',`<p>当前登录　沈沐清　·　榆川大学工商管理 2022 级</p><p>${window.memoryOnly?'当前浏览器限制了本地存储，关闭后可能会丢失进度。':'调查进度和便笺自动保存在当前浏览器。'} 无倒计时，可以随时退出。全部站点、附件及收发均为游戏内模拟。</p><div class="dlgRow"><button class="dBtn" data-u="home">返回录用信</button><label><input type="checkbox" id="showPages" ${S.showPages?'checked':''}> 显示页码</label><button class="dBtn" data-u="clear">清除存档并重来</button></div><p class="subtle">内含人脸异变、儿童哭声与失联情节。部分线索需要收听录音，建议使用耳机。部分图片与角色配音由模型生成。</p>`)
}
function initGame(){
 migrateProgress()
 restoreNavigation()
 window.addEventListener('storage',e=>{if(e.key===KEY)syncGame()})
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)return
  syncGame()
  if(pendingChat&&route===pendingChat){pendingChat='';refreshApp()}
 })
 window.addEventListener('pageshow',e=>{
  if(!e.persisted)return
  restoreNavigation();syncGame()
  if(route)tabs()
 })
 if('scrollRestoration'in history)history.scrollRestoration='manual'
 window.addEventListener('hashchange',navigate)
 document.addEventListener('change',e=>{if(e.target.id==='showPages'){S.showPages=e.target.checked;save();updateTrail()}})
 document.addEventListener('click',e=>{
 const b=e.target.closest('[data-u]'),a=e.target.closest('a[href^="#"]')
 if(a&& !e.ctrlKey && !e.metaKey && !e.defaultPrevented && a.getAttribute('href').length>1){e.preventDefault();go(a.getAttribute('href'));return}
 if(e.target===$id('drawer')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}
 if(!b)return
 switch(b.dataset.u){
 case 'notes':popup('便笺 · 自动保存',`<textarea id="pad" placeholder="输入文字">${esc(S.notes)}</textarea>`);$id('pad').oninput=e=>{S.notes=e.target.value;save()};$id('pad').focus();break
 case 'close':$id('drawer').close();break
 case 'home':go('mail/offer');break
 case 'back':history.back();break
 case 'next':history.forward();break
 case 'settings':settings();break
 case 'clear':popup('重新开始？','所有本地邮件标记、聊天进度、便笺与调查记录将被清除。<div class="dlgRow"><button class="dBtn" data-u="close">取消</button><button class="dBtn major" data-u="reset">确认重新开始</button></div>');break
 case 'reset':restart({...defaultData(),revision:2,resetAt:Date.now()});toast('已回到 5 月 18 日上午');break
 }})
 navigate()
}
