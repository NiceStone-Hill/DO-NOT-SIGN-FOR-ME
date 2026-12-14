'use strict'
// Two stable application tabs. Online, an explicit tab switch also selects
// that app's named browser context. File URLs share one document and save.
const panePrefix='do-not-sign-'+new URL('.',location.href).pathname+'-'
const paneName=key=>panePrefix+key
function setupWindow(){
 if(!splitApps())return
 if(entry!=='web')window.name=paneName(entry)
 else if(window.name!==paneName('chat'))window.name=paneName('mail')
}
function setTabTarget(link,next){
 link.dataset.route=next
 const owner=ownerOf(next)
 link.href=(splitApps()?entryFile[owner]:'')+'#'+next
}
function focusApp(next){
 const owner=ownerOf(next)
 if(!splitApps()||owner==='web'||window.name===paneName(owner))return false
 const dest=new URL(entryFile[owner]+'#'+next,location.href)
 let other
 try{
  other=window.open('',paneName(owner))
  if(!other||other===window)return false
  if(other.location.href==='about:blank')other.location.replace(dest.href)
  else if(other.location.pathname!==dest.pathname||other.location.hash!==dest.hash)other.location.assign(dest.href)
  other.focus()
  return true
 }catch{return false}
}
function appTab(key,id,title,icon){
 return `<a id="${id}" data-app="${key}" class="siteTab" style="--ink:${sites[key][2]}">${icon}<span>${title}</span></a>`
}
const chatSymbol=`<svg class="ico" viewBox="0 0 26 24" aria-hidden="true"><path fill="currentColor" d="M9.9 2C4.9 2 1 5.2 1 9.3c0 2.4 1.4 4.4 3.5 5.8l-.9 3 3.5-1.8 2.3.4a7 7 0 0 1-.1-1.2c0-4.5 4-7.8 8.7-7.8h.7C17.8 4.4 14.2 2 9.9 2Zm8.1 7c-4.1 0-7.5 2.8-7.5 6.3s3.4 6.3 7.5 6.3c.9 0 1.7-.1 2.5-.3l2.9 1.5-.7-2.6c1.7-1.1 2.8-2.9 2.8-4.9C25.5 11.8 22.1 9 18 9Z"/><g fill="white"><circle cx="6.9" cy="7.2" r="1.1"/><circle cx="13" cy="7.2" r="1.1"/><circle cx="15.4" cy="13.8" r="1"/><circle cx="20.4" cy="13.8" r="1"/></g></svg>`
function webPages(){
 const opened={...S.tabs,[current]:route}
 return Object.entries(opened).filter(([k,target])=>k!=='mail'&&k!=='chat'&&Object.hasOwn(sites,k)&&canVisit(target)&&tabOf(target)===k)
}
function refreshTabs(){
 const list=$id('siteTabs')
 if(!list)return
 const pages=webPages()
 list.innerHTML=pages.map(([key,target])=>{
  const [title,icon,ink]=sites[key]
  return `<div class="pageTab" style="--ink:${ink}"><a class="siteTab" data-app="${key}" href="#${esc(target)}" title="${title}">${ic(icon)}<span>${title}</span></a><button data-close-page="${key}" aria-label="关闭${title}" title="关闭标签页">${ic('X')}</button></div>`
 }).join('')
 for(const el of $id('bar').querySelectorAll('[data-app]')){
  if(el.dataset.app===current)el.setAttribute('aria-current','page')
  else el.removeAttribute('aria-current')
 }
 setTabTarget($id('mailApp'),S.flags.water&&!S.seen.update?'mail/update':S.tabs.mail||'mail/offer')
 syncChatIcon()
 fitTabs()
}
function fitTabs(){
 const list=$id('siteTabs')
 if(!list)return
 const menu=$id('tabMenu')
 menu.hidden=true
 menu.hidden=list.scrollWidth<=list.clientWidth+1
 const active=list.querySelector('[aria-current]')?.parentElement
 if(active)list.scrollLeft=active.offsetLeft-(list.clientWidth-active.offsetWidth)/2
}
function tabs(){
 const bar=$id('bar')
 if(!bar.querySelector('#lookup')){
  bar.innerHTML=`<div class="tabLine">
    ${appTab('mail','mailApp','学生邮箱',ic('Mail'))}
    ${appTab('chat','msgApp','微信',chatSymbol)}
    <div id="siteTabs"></div>
    <button id="tabMenu" title="所有标签页" aria-label="所有标签页" hidden>${ic('ChevronDown')}</button>
   </div><div class="toolLine">
   <button title="上一页" data-u="back">${ic('ArrowLeft')}</button><button title="下一页" data-u="next">${ic('ArrowRight')}</button>
   <form role="search" id="lookup">${ic('Search')}<input type="search" name="query" aria-label="搜索网页、邮件和聊天记录" placeholder="搜索网页、邮件和聊天记录" maxlength="80" autocomplete="off"><button type="submit">搜索</button><section id="matches" aria-live="polite" hidden></section></form>
   <span class="barTime"></span><button data-u="notes" title="便笺">${ic('NotebookPen')}<span class="barLabel">便笺</span></button><button title="设置" data-u="settings">${ic('Settings')}</button></div>`
  window.addEventListener('resize',fitTabs)
  const list=$id('siteTabs')
  list.addEventListener('wheel',e=>{
   if(list.scrollWidth>list.clientWidth&&e.deltaY&&!e.ctrlKey){list.scrollLeft+=e.deltaY;e.preventDefault()}
  },{passive:false})
 }
 refreshTabs()
 bar.querySelector('.barTime').textContent=current==='end'&&route!=='end/wait'?'5 月 19 日　星期二':'5 月 18 日　星期一'
 bar.querySelector('[data-u=back]').disabled=navIndex===0
 bar.querySelector('[data-u=next]').disabled=navIndex===navEnd
}
function handleTabClick(e){
 const b=e.target.closest('[data-close-page],#tabMenu,[data-route],#matches a')
 if(!b||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.defaultPrevented)return false
 if(b.id==='tabMenu'){
  popup('已打开的标签页',`<div class="allPages">${webPages().map(([key,target])=>`<a href="#${esc(target)}">${ic(sites[key][1])}${sites[key][0]}</a>`).join('')}</div>`)
  return true
 }
 if(b.dataset.closePage){
  const key=b.dataset.closePage
  const pages=webPages(),i=pages.findIndex(([k])=>k===key)
  delete S.tabs[key];save()
  if(key===current)go((pages[i+1]||pages[i-1])?.[1]||(window.name===paneName('chat')?$id('msgApp'):$id('mailApp')).dataset.route)
  else refreshTabs()
  return true
 }
 const next=b.dataset.route||b.hash.slice(1)
 if(ownerOf(next)==='web')return false
 e.preventDefault()
 $id('matches').hidden=true
 $id('lookup').reset()
 if(next!==route&&!focusApp(next))go(next)
 return true
}
