// 海禾协作 · local, fictional employee workspace
(()=>{
'use strict'
const roster=[
 ['汪海宁','董事长','董事会办公室','22:11:43','电脑端'],
 ['陶润','总经理','总经理办公室','22:14:06','会议室终端'],
 ['周沛','副总经理','生产管理部','22:18:32','移动端']
]
const rooms=[
 ['handover','北堤交接组','焦然：人已经加进来了。','09:07','Users'],
 ['hr','综合管理部','周四下午拍工牌照。','08:41','Building2'],
 ['desk','信息服务台','校招账号的使用范围','08:30','Bell']
]
const meetings=[
 ['night','北堤夜班交接会','05/17','22:10','23:05','焦然'],
 ['supply','夏季配送协调会','05/15','14:00','14:35','陶润'],
 ['work','行政例会','05/11','09:30','09:52','薛洋']
]
const stamp=()=>`<span class="hx-mark">${hhIcon()}海禾协作</span>`
function identityFields(){
 return `<label for="hxID">工号</label><input id="hxID" name="employee" type="text" placeholder="请输入工号" spellcheck="false" autocapitalize="characters" maxlength="16" required>
  <label for="hxSchool">身份核验</label><input id="hxSchool" name="school" type="text" inputmode="numeric" placeholder="入职登记的学号后四位" maxlength="4" required>`
}
window.hhRegistration=()=>{
 const registered=S.workAccount||S.workRegistered
 return `<section class="hhRegister">
 <h2>海禾协作账号${registered?'已开通':'注册'}</h2>
 ${registered?`<p>沈沐清　综合管理部　HH-26184</p>
 <a class="hhSubmit" href="#team">${S.workAccount?'进入海禾协作':'员工登录'}</a>`:`
 <p>2026 届校园招聘人员请使用录用通知书中的预入职工号办理注册。每个工号仅需注册一次。</p>
 <form id="hxLogin" autocomplete="off">
 ${identityFields()}
 <div role="alert"></div><button class="hhSubmit" type="submit">注册并进入海禾协作</button>
 </form>`}
 <small>登记信息如有误，请直接回复人力资源部发来的录用邮件。</small>
 </section>`
}
function login(){
 return `<main class="hx-login">
 <header>${stamp()}<span>洄津海禾食品股份有限公司</span></header>
 <div class="hx-center"><section class="hx-box">
 <div class="hx-cover"><span>HAIHE FOODS</span><div><p>北堤 · 洄津</p><strong>海禾食品<br>统一身份认证</strong></div></div>
 <form id="hxLogin" autocomplete="off">
  <h1>工号登录</h1><p>校园招聘　/　预入职人员</p>
  ${identityFields()}
  <div role="alert"></div><button class="hx-go" type="submit">登 录</button>
  <small>${ic('LockKeyhole')} 仅限本企业成员使用</small>
 </form></section></div>
 <footer>海禾食品　信息管理中心</footer></main>`
}
function message(who,time,body,group=''){
 return `<div class="hx-msg"><span class="hx-head hx-${who[0]}">${who.slice(-1)}</span><div><small>${who} ${group}<time>${time}</time></small><div>${body}</div></div></div>`
}
function chats(id){
 if(id==='hr')return `<p class="hx-day">5 月 18 日　星期一</p>`+
 message('薛洋','08:33','新厂区那台打印机修好了，报销单还是去二楼打。前台那个只能印黑白。')+
 message('朱晓','08:38','洋姐，周四人齐吗？我把拍工牌的师傅约到那天了。')+
 message('薛洋','08:41','周四下午拍工牌照。穿深色上衣，夜班的交完班再来。')
 if(id==='desk')return `<p class="hx-day">5 月 18 日　星期一</p><section class="hx-notice"><small>信息管理中心　08:30</small><h2>校招账号的使用范围</h2><p>您好，沈沐清。您的工号 HH-26184 已加入洄津海禾食品股份有限公司。</p><p>报到前可阅读所在交接组的历史消息、会议资料及部门通知。业务审批、考勤和文件外发权限在报到后开通。</p><p>预入职期间如需更正姓名、学号等信息，请联系综合管理部。</p></section>`
 return `<p class="hx-day">5 月 17 日　星期日</p>`+
 message('梁海','22:03',`晚班的车出齐了。B6 等了趟送餐车，我跟门岗对过时间了。<div class="hx-slip"><b>北堤车队　出车记录</b><span>2026-05-17　/　夜班</span><table><thead><tr><th>线路</th><th>计划发车</th><th>实际发车</th></tr></thead><tbody><tr><td>A6</td><td>21:20</td><td>21:19</td></tr><tr><td>B2</td><td>21:35</td><td>21:35</td></tr><tr><td>B6</td><td>21:40</td><td>21:52</td></tr></tbody></table><small>北堤客运站外　调度联</small></div>`,'车队')+
 message('焦然','23:09','北堤夜班交接会的签到表又退回来了，说有三个人的头像跟通讯录对不上。汪董他们也没换过照片啊，明早行政帮忙看一眼。')+
 message('薛洋','23:12','会议资料换码了？我用 2140 打不开。')+
 message('焦然','23:13','没改啊，还是 B6 实际发车的点。今晚车晚了。')+
 `<p class="hx-day">今天</p>`+message('焦然','09:07','人已经加进来了。')+
 `<p class="hx-system">焦然邀请你加入群聊，可查看入群前的消息</p>`
}
const description={
 supply:'北堤、老港区两条配送线从六月起提前半小时装车。周三送到各园的样品另装一箱，外箱贴蓝签。社区食堂的鱼蓉粥照原计划走下午那班车。',
 work:'本月住宿清册由后勤统一收取。西翼的老钥匙编号沿用移交台账，钥匙牌字迹模糊的，登记后送总务室换牌。'
}
function sessionRow(data,active,group){
 const [id,title,a,b]=data
 return `<button type="button" data-hx-page="${id}" aria-pressed="${id===active}">
 <span class="hx-sicon">${ic(group?data[4]:'FileVideo')}</span><span><b>${title}</b><small>${group?a:a+'　'+b}</small></span>
 ${group?`<time>${b}</time>`:ic('ChevronRight')}</button>`
}
function photo(i,kind){
 return `<div class="hx-portrait hx-${kind}${i===2?' hhTurn':''}" style="background-position:${i*50}% center" role="img" aria-label="${roster[i][0]}的${kind==='staff'?'登记照':'签到表头像'}"></div>`
}
function contacts(){
 return `<article class="hx-agenda"><div class="hx-small">组织架构　/　洄津海禾食品股份有限公司</div>
 <h2>公司管理层</h2>${roster.map(([n,role,dep],i)=>`<div class="hx-person">${photo(i,'staff')}<b>${n}</b><div>${dep}<small>${role}</small></div></div>`).join('')}
 <h2>北堤交接组</h2>${[['焦然','后勤管理处','夜班负责人'],['薛洋','综合管理部','招聘专员'],['梁海','后勤管理处','调度员'],['朱晓','综合管理部','行政助理'],['沈沐清','综合管理部','行政管理岗 · 待报到']].map(([n,dep,job])=>`<div class="hx-person"><span class="hx-head hx-${n[0]}">${n.slice(-1)}</span><b>${n}</b><div>${dep}<small>${job}</small></div></div>`).join('')}</article>`
}
let privateUrl='',accessCode='',packing
function forget(){
 if($id('hxViewer')){
  $id('drawer').close()
  $id('drawer').replaceChildren()
 }
 if(privateUrl)URL.revokeObjectURL(privateUrl)
 privateUrl='';accessCode=''
}
function loadFile(){
 if(!packing)packing=new Promise((resolve,reject)=>{
  const tag=document.createElement('script')
  tag.src='img/attendance.js?v=5'
  tag.onload=()=>{tag.remove();resolve(window.hhCheckFile)}
  tag.onerror=()=>{tag.remove();packing=null;reject(new Error('unavailable'))}
  document.head.append(tag)
 })
 return packing
}
async function openMinutes(code){
 const account=S.workAccount
 if(!account)return
 const box=$id('hxMinutes')
 if(!box||box.dataset.busy)return
 box.dataset.busy='1'
 try{
  const bytes=Uint8Array.from(atob(await loadFile()),ch=>ch.charCodeAt(0))
  const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(account+'/20260517/'+code))
  const key=await crypto.subtle.importKey('raw',buf,'AES-GCM',false,['decrypt'])
  const img=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,bytes.slice(12))
  if(account!==S.workAccount||!box.isConnected)return
  forget()
  privateUrl=URL.createObjectURL(new Blob([img],{type:'image/webp'}))
  accessCode=code
  S.workMinutes=code
  mark('rollcall');save()
  box.innerHTML=report(0)
  showCheck(0)
 }catch(e){
  if(!box.isConnected)return
  box.querySelector('[role=alert]').textContent=e.name==='OperationError'?'访问码不正确。':'会议资料载入失败，请重试。'
  box.querySelector('input').select()
 }finally{delete box.dataset.busy}
}
function report(i){
 return `<div class="hx-report"><div class="hx-count"><h3>签到复核</h3><span>应到 8 人　已通过 5 人　待核 3 人</span></div>
 <div class="hx-switch" role="group" aria-label="待复核人员">${roster.map(([name],j)=>`<button data-roll="${j}" aria-pressed="${i===j}">${name}</button>`).join('')}</div>
 <div id="hxCompare"></div><details open><summary>会议纪要</summary><p>一、4 号间两份晚餐仍记北堤留样组，餐盒次日回收。</p>
 <p>二、江澄（临 2716）的手机、外套暂存西翼值班柜，今晚先不随车带回。</p>
 <p>三、综合管理部明早发录用通知。以前家长来过的，不用再安排面谈。</p><small>记录人　焦然　　05/17 23:07</small></details></div>`
}
function showCheck(i){
 const row=roster[i], target=$id('hxCompare')
 if(!target||!row||!privateUrl||!S.workAccount||accessCode!==S.workMinutes)return
 document.querySelectorAll('[data-roll]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.roll===i?'true':'false'))
 target.innerHTML=`<p><b>${row[0]}</b>　${row[1]} <span>${row[4]}　${row[3]}</span></p><div class="hx-pair">
 ${Object.entries(photoLabels).map(([kind,label])=>`<figure><button type="button" data-hx-zoom="${kind}" data-person-index="${i}" aria-label="放大${label}">${photo(i,kind)}</button><figcaption>${label}</figcaption></figure>`).join('')}</div>`
 target.querySelector('.hx-check').style.backgroundImage='url("'+privateUrl+'")'
}
const photoLabels={staff:'通讯录登记照',check:'签到表头像'}
function zoom(i,kind){
 if(!privateUrl||!S.workAccount||accessCode!==S.workMinutes)return
 popup(roster[i][0]+' · 签到复核',`<div id="hxViewer">
 <div class="hx-switch" role="group" aria-label="照片来源">${Object.entries(photoLabels).map(([key,label])=>`<button data-hx-photo="${key}">${label}</button>`).join('')}</div>
 ${photo(i,'staff')}${photo(i,'check')}</div>`)
 $id('hxViewer').querySelector('.hx-check').style.backgroundImage='url("'+privateUrl+'")'
 selectPhoto(kind)
}
function selectPhoto(kind){
 const viewer=$id('hxViewer')
 for(const b of viewer.querySelectorAll('[data-hx-photo]')){
  const active=b.dataset.hxPhoto===kind
  b.setAttribute('aria-pressed',String(active))
  viewer.querySelector('.hx-'+b.dataset.hxPhoto).hidden=!active
 }
}
function meeting(id){
 const [,title,day,start,end,host]=meetings.find(a=>a[0]===id)
 const protectedFile=id==='night'
 return `<article class="hx-agenda"><div class="hx-small">会议记录　/　已结束</div><h2>${title}</h2>
 <div class="hx-info">${ic('Clock')} 2026/${day}　${start} – ${end}　　主持人　${host}</div>
 ${protectedFile?`<section id="hxMinutes">${privateUrl&&accessCode===S.workMinutes?report(0):`<form id="hxAccess" autocomplete="off">
 <h3>${ic('LockKeyhole')} 会议资料</h3><p>签到记录与会议纪要仅对交接组成员开放。</p>
 <label for="hxCode">资料访问码</label><div><input type="text" id="hxCode" placeholder="4 位数字" inputmode="numeric" maxlength="5" required><button class="hx-go">查看资料</button></div><div role="alert"></div></form>`}</section>`:
 `<section class="hx-minutes"><h3>会议纪要</h3><p>${description[id]}</p><small>本次会议未开启签到</small></section>`}</article>`
}
window.teamPage=path=>{
 if(S.workAccount!=='HH-26184'){forget();return login()}
 const page=path.split('/')[1]
 const id=page==='contacts'||[...rooms,...meetings].some(r=>r[0]===page)?page:page==='meetings'?'night':'handover'
 const group=rooms.some(a=>a[0]===id),people=id==='contacts'
 const section=people?'contacts':group?'handover':'meetings'
 const label=group?rooms.find(a=>a[0]===id)[1]:people?'通讯录':'会议详情'
 return `<main class="hx-app">
 <header>${stamp()}<span>洄津海禾食品股份有限公司</span><b>沈沐清</b><small>HH-26184</small><button data-hx-out>退出登录</button></header>
 <div class="hx-space"><nav>${[['handover','消息','Mail'],['meetings','会议','FileVideo'],['contacts','通讯录','BookUser']].map(([k,title,symbol])=>`<button type="button" data-hx-page="${k}" aria-pressed="${section===k}">${ic(symbol)}${title}</button>`).join('')}</nav>
 ${people?'':`<aside><h2>${group?'消息':'历史会议'}</h2>${(group?rooms:meetings).map(row=>sessionRow(row,id,group)).join('')}</aside>`}
 <section class="hx-main"><header><b>${label}${id==='handover'?' (8)':''}</b><span>${group?'历史消息 · 只读':people?'我的企业':'海禾会议'}</span></header>
 <div class="hx-scroll">${group?`<div class="hx-log">${chats(id)}</div>`:people?contacts():meeting(id)}</div></section></div></main>`
}
document.addEventListener('submit',e=>{
 if(e.target.id==='hxLogin'){
  e.preventDefault()
  const employee=$id('hxID').value.normalize('NFKC').toUpperCase().replace(/[\s\-–—]/g,'')
  const school=$id('hxSchool').value.normalize('NFKC').trim()
  if(employee!=='HH26184'||school!=='0719'){
   e.target.querySelector('[role=alert]').textContent='工号与校招登记信息不符。';return
  }
  S.workAccount='HH-26184';S.workRegistered=true;save()
  if(current==='sea')go('team')
  else render()
 }else if(e.target.id==='hxAccess'){
  e.preventDefault();openMinutes($id('hxCode').value.normalize('NFKC').replace(/[:\s]/g,''))
 }
})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-hx-page],[data-roll],[data-hx-out],[data-hx-zoom],[data-hx-photo]')
 if(!b||current!=='team'||!S.workAccount)return
 if(b.dataset.hxZoom)return zoom(+b.dataset.personIndex,b.dataset.hxZoom)
 if(b.dataset.hxPhoto)return selectPhoto(b.dataset.hxPhoto)
 if(b.hasAttribute('data-hx-out')){
  forget();delete S.workAccount;delete S.workMinutes;save();go('team')
 }else if(b.dataset.roll!==undefined)showCheck(+b.dataset.roll)
 else go('team/'+b.dataset.hxPage)
})
document.addEventListener('page-ready',()=>{
 if(!$id('hxMinutes')||!S.workAccount)return
 if(privateUrl&&accessCode===S.workMinutes)showCheck(0)
 else if(S.workMinutes)openMinutes(S.workMinutes)
})
document.addEventListener('game-sync',e=>{
 if(!e.detail.changed.some(k=>k==='workAccount'||k==='workMinutes'))return
 if(!S.workAccount||!S.workMinutes)forget()
 if(current==='team'||route==='sea/register')render()
})
document.addEventListener('game-reset',forget)
})()
