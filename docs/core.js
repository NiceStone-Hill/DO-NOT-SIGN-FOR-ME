'use strict';
const KEY = "personal-mail-hj-1", $id=id=>document.getElementById(id)
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const ic=(k,extras="")=>`<svg class="ico ${extras}" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">${glyphs[k]||''}</svg>`
const defaultData=()=>({tabs:{mail:'mail/offer'},flags:{},seen:{},stars:{jiang:true,lost:true},deleted:{},folder:'inbox',draft:{to:[],items:[]},outbox:[],notes:'',inboxScroll:0})
function loadGame(){try{return Object.assign(defaultData(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{return defaultData()}}
let S=loadGame(),route='',current='',flash
let navIndex=0, navEnd=0
const navID=Date.now()
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{window.memoryOnly=true}}
function mark(k){if(!S.flags[k]){S.flags[k]=true;save()}}
function toast(msg){clearTimeout(flash);$id('notice').textContent=msg;flash=setTimeout(()=>$id('notice').textContent='',3300)}
function popup(title,html){
 const d=$id("drawer");d.innerHTML=`<div class="dialoghead">${esc(title)}<button class="plain" data-u="close" aria-label="关闭">${ic('X')}</button></div><div class="dialogbody">${html}</div>`
 if(!d.open)d.showModal();d.scrollTop=0
}
function go(r){$id('drawer').close();let next=r.replace(/^#/,'');if(location.hash.slice(1)===next){render();window.scrollTo(0,0)}else location.hash=next}
const sites={
 mail:['榆川大学邮箱','Mail','#165c9b'],hr:['入职报到','ClipboardList','#3577a7'],sea:['海禾食品','Waves','#047b93'],garden:['明汀幼儿园','Trees','#286452'],paper:['洄津日报','Newspaper','#ae3031'],notice:['政务公开','Landmark','#af4535'],board:['当晚结','Users','#ad5508'],archive:['声档馆','Ship','#075d88'],atlas:['洄津地图','Map','#227552'],end:['请勿代签','MailOpen','#21262c']
}
function tabOf(p){let id=p.split('/')[0];return p==='paper/notice'?'notice':id in sites?id:'mail'}
function tabs(){
 let list=Object.entries(S.tabs).filter(([k])=>sites[k]).map(([k,url])=>{
 const [title,icon,tone]=sites[k];return `<div class="${k===current?'on':''}" style="--tab-tone:${tone}"><a href="#${esc(url)}">${ic(icon)}${title}</a>${k==='mail'?'':`<button title="关闭此页" data-xt="${k}">×</button>`}</div>`}).join('')
 $id('bar').innerHTML=`<button title="上一页" data-u="back">${ic('ArrowLeft')}</button><button title="下一页" data-u="next">${ic('ArrowRight')}</button><div class="tabs-x">${list}</div><span class="barTime">${current==="end" && route!=="end/wait"?"2026年5月19日　星期二":"2026年5月18日　星期一"}</span><button data-u="notes" title="便笺">${ic('NotebookPen')}<span class="barLabel">便笺</span></button><button data-u="help" title="帮助和提示">${ic('CircleHelp')}<span class="barLabel">帮助</span></button><button title="设置" data-u="settings">${ic('Settings')}</button>`
 const bar=$id('bar'),tabstrip=bar.querySelector('.tabs-x')
 bar.querySelector('[data-u=back]').disabled=navIndex===0
 bar.querySelector('[data-u=next]').disabled=navIndex===navEnd
 tabstrip.insertAdjacentHTML('afterend','<button data-u="tablist" aria-label="全部页签" title="全部页签">'+ic('ChevronDown')+'</button>')
 function fit(){
   const menu=bar.querySelector('[data-u=tablist]')
   menu.hidden=true
   const overflow=tabstrip.scrollWidth>tabstrip.clientWidth
   menu.hidden=!overflow
   if(overflow){
     const active=bar.querySelector('.on')
     tabstrip.scrollLeft=active.offsetLeft-tabstrip.offsetLeft-(tabstrip.clientWidth-active.clientWidth)/2
   }
 }
 fit()
 tabstrip.onwheel=e=>{if(tabstrip.scrollWidth>tabstrip.clientWidth && e.deltaY){tabstrip.scrollLeft+=e.deltaY;e.preventDefault()}}
}
function navigate(){
 if(history.state?.session===navID)navIndex=history.state.index
 else{
   if(route)navEnd=++navIndex
   history.replaceState({session:navID,index:navIndex},'')
 }
 let next=location.hash.slice(1)
 if(!/^(mail|compose|sea|hr|paper|board|garden|archive|atlas|end)(\/[\w-]+)?$/.test(next))next='mail/offer'
 if(route&&route!==next&&document.querySelector('.mailList'))S.inboxScroll=document.querySelector('.mailList').scrollTop
 route=next;current=tabOf(route);S.tabs[current]=route;S.last=route;save()
 $id('drawer').close();window.scrollTo(0,0);tabs();render()
}
function render(){
 const sc=$id("screen"),at=window.scrollY
 sc.querySelectorAll('audio,video').forEach(a=>a.pause())
 let page={mail:window.mailPage,hr:window.companyPage,sea:window.companyPage,garden:window.gardenPage,paper:window.newsPage,notice:window.newsPage,board:window.newsPage,archive:window.geoPage,atlas:window.geoPage,end:window.endPage}[current]
 document.title=sites[current][0]+(current==='mail'?' - 沈沐清':'')
 sc.className='site-'+current;sc.innerHTML=page? page(route) : '<p>正在载入文档…</p>'
 if(document.querySelector('.mailList'))document.querySelector('.mailList').scrollTop=S.inboxScroll||0
 if(at)window.scrollTo(0,at)
 document.dispatchEvent(new CustomEvent('page-ready',{detail:route}))
}
const advice=[
 ['key','第一封录用信','点击录用通知下面的第二份附件。','留意上次领用的临时工号，回邮箱搜索。','hr/key','钥匙交接单'],
 ['jiang','上次是谁领的钥匙？','搜 2716，或看看姨妈发来的寻人启事。','打开江澄 4 月 6 日发来的信。领餐单、派工单和原帖都值得留意。','mail/jiang','表姐的邮件'],
 ['senior','钥匙牌上的图案','去海禾的企业沿革找旧门牌。','看不到全图时，可以从官网页头换成长辈版。别忘了再看管理团队。','sea/history','海禾沿革'],
 ['cabinet','毕业纪念照片','园庆照片能翻面。看完背面的印章顺序，再对照柜门。','按鲸、帆、星、贝依次点 07、02、11、04。','garden/album','园庆相册'],
 ['vote','谁能认出自己的孩子？','把四位毕业生的柜号和复评票上的号码对起来。','选 07、02、11、04，核对后翻看顺序表。试着听一听典礼的水下声道。','garden/vote','复评票根'],
 ['signature','签名是真的，日期呢？','派工单上有接驳车线路。去人事系统提取第二张签单。','读过江澄的信后，选 B6，把两张单的定位十字对齐，选污渍和上行残笔。','hr/check','交接异议'],
 ['glyph','招工帖里多出来的偏旁','去看论坛引用的四行旧帖。把不像正常字的四个字依次点出来。','每行选一个多了三点水的字。取右半边，依次是“我、在、水、下”。','board/work','夜班招工帖'],
 ['code','完整录音的开头','短声记点，长声记划。每五声一组，长停顿换下一位。','对照声档馆数字表，三短两长、五长、两短三长，台号 302。','archive/code','台号查询'],
 ['map','找出旧站','地图朝上是北方。先找红灯桩，再找并排的两棵杨树。','红灯桩正西、双杨树以南的 B 点。','atlas','洄津地图'],
 ['location','午睡室改成了什么？','先把北针转正，再找楼梯和两棵树。','旋转半圈后选北排楼梯以东第二间，4 号听音间。','archive/plan','两版图纸'],
 ['home','她从小怎么喊表姐？','回邮箱找“小时候”。','家庭录像和退园收条都在母亲 3 月 22 日的邮件里。','mail/home','家庭档案'],
 ['record','姓名里的水与笔落地之后','查阅声档馆的“水记”。找出待移交档案里自己的旧卡。分开听 02:34 的两条独立声轨。','2007 年入园、月亮班、次年六月退园，沈沐清三字各一水。选 07-19，登记“墙内拾音”，翻到背面。','hr/file','待移交材料'],
 ['hear-grad-1','当年是谁毕业了？','首届典礼的声音有两个来源。','切到池底声道，听完或展开字幕，留心 07 号。','archive/grad','典礼录音'],
 ['complete','如何让求救有用？','在邮箱里写信，给家属发位置，给记者发证据。','通讯录勾选姨妈与记者，附定位图、签单对照、派工单、原带和复听批注。先发一部分也能再补。','compose','写信']
]
function help(){
 let next=advice.find(x=>!S.flags[x[0]])
 popup('使用帮助与调查提示',`<p>你是大四学生沈沐清。表姐江澄六周前失联，今天你收到了海禾的录用信。查清她在哪里，再决定要不要去报到。</p><p>邮箱可搜旧邮件。网站会保留在顶部页签，便笺随时可记。录音有分轨和文字稿。各条线可穿插查，点开问题才会看到提示。</p>${advice.map(a=>`<details><summary>${a[1]}${a===next?'　· 建议看看':''}</summary><div>${a[2]}</div><details><summary>直接看解法</summary>${a[3]} <a href="#${a[4]}">打开${a[5]} ›</a></details></details>`).join('')}<p class="subtle">全部人物、学校、城市及机构均为虚构。游戏内邮件不会寄往现实世界。</p>`)
}
function settings(){
 popup('本地设置',`<p>当前登录　沈沐清　·　榆川大学工商管理 2022 级</p><p>${window.memoryOnly?'当前浏览器限制了本地存储，关闭后可能会丢失进度。':'调查进度和便笺自动保存在当前浏览器。'} 无倒计时，可以随时退出。全部站点、附件及收发均为游戏内模拟。</p><div class="dlgRow"><button class="dBtn" data-u="home">返回录用信</button><button class="dBtn" data-u="help">调查提示</button><button class="dBtn" data-u="clear">清除存档并重来</button></div><p class="subtle">内含人脸异变、儿童哭声与失联情节。建议使用耳机，可随时静音并查看文字。部分图片与角色配音由模型生成。</p>`)
}
function initGame(){
 if(!location.hash)history.replaceState(null,'','#'+(S.last||'mail/offer'))
 if('scrollRestoration'in history)history.scrollRestoration='manual'
 window.addEventListener('hashchange',navigate)
 window.addEventListener('resize',tabs)
 document.addEventListener('click',e=>{
 const b=e.target.closest('[data-u]'),x=e.target.closest('[data-xt]'),a=e.target.closest('a[href^="#"]')
 if(x){const k=x.dataset.xt;delete S.tabs[k];save();if(k===current)go(Object.values(S.tabs).at(-1)||'mail/offer');else tabs();return}
 if(a&& !e.ctrlKey && !e.metaKey && !e.defaultPrevented && a.getAttribute('href').length>1){e.preventDefault();go(a.getAttribute('href'));return}
 if(e.target===$id('drawer')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}
 if(!b)return
 switch(b.dataset.u){
 case 'tablist':popup('全部页签',Object.entries(S.tabs).map(([k,url])=>'<div class="dlgRow"><a href="#'+esc(url)+'">'+ic(sites[k][1])+'　'+sites[k][0]+'</a></div>').join('')+'<div class="dlgRow"><a href="#mail">回到收件箱</a></div>');break
 case 'notes':popup('便笺 · 自动保存',`<textarea id="pad" placeholder="记下工号、姓名、听见的话……">${esc(S.notes)}</textarea>`);$id('pad').oninput=e=>{S.notes=e.target.value;save()};$id('pad').focus();break
 case 'close':$id('drawer').close();break
 case 'home':go('mail/offer');break
 case 'back':history.back();break
 case 'next':history.forward();break
 case 'help':help();break
 case 'settings':settings();break
 case 'clear':popup('重新开始？','所有本地邮件标记、便笺与调查记录将被清除。<div class="dlgRow"><button class="dBtn" data-u="close">取消</button><button class="dBtn major" data-u="reset">确认重新开始</button></div>');break
 case 'reset':S=defaultData();save();navIndex=navEnd=0;route='';history.replaceState(null,'','#mail/offer');navigate();toast('已回到 5 月 18 日上午');break
 }})
 navigate()
}
