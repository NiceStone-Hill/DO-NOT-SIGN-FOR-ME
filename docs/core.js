'use strict';
const KEY = "personal-mail-hj-1", $id=id=>document.getElementById(id)
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const ic=(k,extras="")=>`<svg class="ico ${extras}" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">${glyphs[k]||''}</svg>`
const defaultData=()=>({tabs:{mail:'mail/offer'},flags:{},seen:{},stars:{},deleted:{},folder:'inbox',draft:{to:[],items:[]},outbox:[],notes:'',inboxScroll:0})
function loadGame(){try{return Object.assign(defaultData(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{return defaultData()}}
let S=loadGame(),route='',current='',flash
let navIndex=0, navEnd=0
const navID=Date.now()
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{window.memoryOnly=true}}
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
function go(r){$id('drawer').close();if($id("lookup"))$id("lookup").reset();let next=r.replace(/^#/,'');if(location.hash.slice(1)===next){render();window.scrollTo(0,0)}else location.hash=next}
const sites={
 chat:['微信','Users','#277757'],mail:['榆川大学邮箱','Mail','#165c9b'],hr:['入职报到','ClipboardList','#3577a7'],sea:['海禾食品','Waves','#047b93'],garden:['明汀幼儿园','Trees','#286452'],paper:['洄津新闻','Newspaper','#ae3031'],notice:['政务公开','Landmark','#af4535'],board:['当晚结','Users','#ad5508'],archive:['声档馆','Ship','#075d88'],atlas:['洄津地图','Map','#227552'],end:['请勿代签','MailOpen','#21262c']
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
   if(route)navEnd=++navIndex
   history.replaceState({session:navID,index:navIndex},'')
 }
 let next=location.hash.slice(1)
 next=normalizeRoute(next)
 if(!canVisit(next)){
   next=next==='mail/doc-file'?'mail/doc-guide':'mail/offer'
 }
 if(location.hash.slice(1)!==next)history.replaceState(history.state,'','#'+next)
 if(route&&route!==next&&document.querySelector('.mailList'))S.inboxScroll=document.querySelector('.mailList').scrollTop
 route=next;current=tabOf(route)
 S.tabs[current]=route
 if($id('matches')){$id('matches').hidden=true;$id('lookup').reset()}
 S.last=route;save()
 $id('drawer').close();window.scrollTo(0,0);tabs();render()
}
function render(){
 const sc=$id("screen"),at=window.scrollY
 sc.querySelectorAll('audio,video').forEach(a=>a.pause())
 let page={chat:window.chatPage,mail:window.mailPage,hr:window.companyPage,sea:window.companyPage,garden:window.gardenPage,paper:window.newsPage,notice:window.newsPage,board:window.newsPage,archive:window.geoPage,atlas:window.geoPage,end:window.endPage}[current]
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
 if(!location.hash)history.replaceState(null,'','#'+(S.last||'mail/offer'))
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
 case 'reset':S=defaultData();document.dispatchEvent(new Event('game-reset'));save();navIndex=navEnd=0;route='';history.replaceState(null,'','#mail/offer');navigate();toast('已回到 5 月 18 日上午');break
 }})
 navigate()
}
