// 海禾协作 · local, fictional employee workspace
(()=>{
'use strict'
const roster=[
 ['汪海宁','董事长','22:11'],
 ['陶润','总经理','22:14'],
 ['周沛','副总经理','22:18']
]
const stamp=()=>`<span class="hx-mark">${hhIcon()}海禾协作</span>`
function identityFields(){
 return `<label for="hxID">工号</label><input id="hxID" name="employee" type="text" placeholder="请输入工号" spellcheck="false" autocapitalize="characters" maxlength="16" required>
  <label for="hxSchool">学号后四位</label><input id="hxSchool" name="school" type="text" inputmode="numeric" placeholder="校园招聘身份核验" maxlength="4" required>`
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
 const service=({'hr/check':'后勤服务　/　签字记录','hr/receipt':'后勤服务　/　领餐回单','hr/sign':'员工报到　/　预约登记','team/records':'海禾协作　/　北堤交接组','team/meetings':'海禾协作　/　会议资料','team/batches':'海禾协作　/　会议附件'})[route]||'校园招聘　/　预入职人员'
 return `<main class="hx-login">
 <header>${stamp()}<span>洄津海禾食品股份有限公司</span></header>
 <div class="hx-center"><section class="hx-box">
 <div class="hx-cover"><span>HAIHE FOODS</span><div><p>北堤 · 洄津</p><strong>海禾食品<br>统一身份认证</strong></div></div>
 <form id="hxLogin" autocomplete="off">
  <h1>工号登录</h1><p>${service}</p>
  ${identityFields()}
  <div role="alert"></div><button class="hx-go" type="submit">登 录</button>
  <small>${ic('LockKeyhole')} 仅限本企业成员使用</small>
 </form></section></div>
 <footer>海禾食品　信息管理中心</footer></main>`
}
function message(who,time,body){
 return `<div class="hx-msg"><span class="hx-head hx-${who[0]}">${who.slice(-1)}</span><div><small>${who}<time>${time}</time></small><div>${body}</div></div></div>`
}
function chat(){
 const runs=[['A6','21:20','21:19'],['B2','21:35','21:35'],['B6','21:40','21:52'],['C3','22:00','22:01']]
 const slip=`<div class="hx-slip"><b>北堤车队 · 出车记录</b><span>2026-05-17</span>
 <table><thead><tr><th>线路</th><th>计划发车</th><th>实际发车</th></tr></thead>
 <tbody>${runs.map(([line,plan,actual])=>`<tr${line==='B6'?' class="hx-emphasis"':''}><td>${line}</td><td>${plan}</td><td>${actual}</td></tr>`).join('')}</tbody></table></div>`
 return `<div class="hx-log"><p class="hx-day">今天　5 月 18 日</p>
 ${message('焦然','09:01','昨天那几份家长面谈录音放哪儿了？我这儿少了个 07-19。')}
 ${message('薛洋','09:02','都在昨晚的<b>北堤夜班交接会</b>里，跟签到表放一块儿了。')}
 ${message('焦然','09:03','你发的签到截图里，汪董的照片放错了吧？')}
 ${message('薛洋','09:03','签到的时候系统自己拍的，我没动过啊')}
 ${message('焦然','09:04','先别往外发。我照时刻表输的，怎么会说访问码不对？')}
 ${message('薛洋','09:05','用 B6 开出厂门的时间。昨晚等了趟送餐车，晚点了。'+slip)}
 <p class="hx-system">薛洋邀请你加入群聊</p></div>`
}
function photo(i,kind){
 return `<div class="hx-portrait hx-${kind}${i===2?' hhTurn':''}" style="background-position:${i*50}% center" role="img" aria-label="${roster[i][0]}的${kind==='staff'?'登记照':'签到表头像'}"></div>`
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
  if(!signedInAtHaihe()||account!==S.workAccount||!box.isConnected)return
  forget()
  privateUrl=URL.createObjectURL(new Blob([img],{type:'image/webp'}))
  accessCode=code
  S.workMinutes=code
  mark('rollcall');save()
  box.innerHTML=report()
  setupReport()
 }catch(e){
  if(!box.isConnected)return
  box.querySelector('[role=alert]').textContent=e.name==='OperationError'?'访问码不正确。':'会议资料载入失败，请重试。'
  box.querySelector('input').select()
 }finally{delete box.dataset.busy}
}
function batchSheet(){
 const rows=[
  ['鳕鱼蔬菜泥','明汀幼儿园 · 蓝船标袋装','YN260513-1','GX-04'],
  ['鳕鱼蔬菜泥','零售 · 80 克装','YN260513-2',''],
  ['海禾深海鱼油','委托加工 · 60 粒装','HY260514-1','GX-04'],
  ['海禾深海鱼油家庭装','委托加工 · 90 粒装','HY260514-2',''],
  ['长者鲜鱼蓉粥','社区助餐点 · 220 克装','YZ260516-1','GX-04']
 ]
 return `<details id="hxLots" class="hx-lots" ${route==='team/batches'?'open':''}>
 <summary><b>配料复核单</b><small>品控部　2026-05-17</small></summary>
 <table aria-label="配料复核单"><thead><tr><th>品名及规格</th><th>成品批号</th><th>追加配料</th></tr></thead>
 <tbody>${rows.map(([name,spec,lot,code])=>`<tr><td>${name}<small>${spec}</small></td><td>${lot}</td><td>${code?`<b>${code}</b>`:'—'}</td></tr>`).join('')}</tbody></table>
 <p>原料登记　<b>GX-04</b>　深海提取物<br>批号 W260512　北堤站西翼试验室</p>
 <p class="hx-batch-note">周沛　22:36<br>鱼油那笔别记两遍。咱们的出库单和代工厂的签收单是同一批料。</p></details>`
}
function setupReport(){
 showCheck(0)
 const sheet=$id('hxLots')
 const reveal=()=>{if(sheet.open)sheet.scrollIntoView({block:'nearest'})}
 sheet.addEventListener('toggle',reveal)
 reveal()
}
function report(){
 return `<div class="hx-report"><h3>签到照片核对</h3>
 <div class="hx-switch" role="group" aria-label="待核对人员">${roster.map(([name],j)=>`<button data-roll="${j}" aria-pressed="${j===0}">${name}</button>`).join('')}</div>
 <div id="hxCompare"></div>
 <h3>会议附件　<small>家庭面谈录音（3）</small></h3>
 <table class="hx-files"><thead><tr><th>档案号</th><th>班级</th><th>面谈日期</th><th>原件</th></tr></thead>
 <tbody>
 <tr><td>07-14</td><td>月亮班</td><td>2008-06-05</td><td>已归还</td></tr>
 <tr class="hx-emphasis" data-hx-file="07-19"><td>07-19</td><td>月亮班</td><td>2008-06-12</td><td><button type="button" aria-label="查看 07-19 面谈档案">查看 ${ic('ChevronRight')}</button></td></tr>
 <tr><td>07-26</td><td>太阳班</td><td>2008-09-03</td><td>已归还</td></tr>
 </tbody></table>
 ${batchSheet()}</div>`
}
function showCheck(i){
 const row=roster[i], target=$id('hxCompare')
 if(!target||!row||!privateUrl||!S.workAccount||accessCode!==S.workMinutes)return
 document.querySelectorAll('[data-roll]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.roll===i?'true':'false'))
 target.innerHTML=`<p><b>${row[0]}</b>　${row[1]} <span>${row[2]} 签到</span></p><div class="hx-pair">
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
function meeting(){
 return `<article class="hx-agenda">
 <div class="hx-info">${ic('Clock')} 2026 年 5 月 17 日　22:10 – 23:05</div>
 <section id="hxMinutes">${privateUrl&&accessCode===S.workMinutes?report():`<form id="hxAccess" autocomplete="off">
 <h3>${ic('LockKeyhole')} 会议资料</h3>
 <p class="hx-file-summary">签到表 1 份　·　家庭面谈录音 3 份　·　配料复核单 1 份</p>
 <label for="hxCode">访问码</label><div><input type="text" id="hxCode" placeholder="4 位数字" inputmode="numeric" maxlength="5" required><button class="hx-go">查看</button></div><div role="alert"></div></form>`}</section></article>`
}
function recent(inMeeting){
 const rows=inMeeting?[
  ['北堤夜班交接会','昨天','22:10 – 23:05','FileVideo'],
  ['夏季配送协调会','05/15','14:00 – 14:35','FileVideo'],
  ['综合管理部周会','05/11','09:30 – 09:52','FileVideo']
 ]:[
  ['北堤交接组','09:07','薛洋邀请你加入群聊','Users'],
  ['综合管理部','08:41','朱晓：周四下午拍工牌照','Building2'],
  ['后勤服务','08:30','二楼打印机修好了','Bell']
 ]
 return `<aside><h2>${inMeeting?'历史会议':'消息'}</h2>
 ${rows.map(([title,time,preview,icon],i)=>`<div class="hx-row" ${i===0?'aria-current="true"':''}>
 <span>${ic(icon)}</span><div><b>${title}</b><small>${preview}</small></div><time>${time}</time></div>`).join('')}</aside>`
}
const calendar='<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4m8-4v4M3 10h18M8 15h2"/></svg>'
window.teamPage=path=>{
 if(!signedInAtHaihe()){forget();return login()}
 // Earlier saved meeting URLs also open the one remaining meeting.
 const inMeeting=['meetings','night','supply','work','batches'].includes(path.split('/')[1])
 return `<main class="hx-app">
 <header>${stamp()}<span>洄津海禾食品股份有限公司</span><b>沈沐清</b><small>HH-26184</small><button data-hx-out>退出登录</button></header>
 <div class="hx-space"><nav aria-label="海禾协作">
 <button type="button" data-hx-page="handover" aria-pressed="${!inMeeting}">${ic('Users')}消息</button>
 <button type="button" data-hx-page="meetings" aria-pressed="${inMeeting}">${ic('FileVideo')}会议</button>
 <span>${ic('BookUser')}通讯录</span><span>${calendar}日历</span><span>${ic('FileText')}云文档</span>
 </nav>${recent(inMeeting)}
 <section class="hx-main"><header><b>${inMeeting?'北堤夜班交接会':'北堤交接组 (8)'}</b><span>${inMeeting?'已结束':'历史消息 · 只读'}</span></header>
 <div class="hx-scroll">${inMeeting?meeting():chat()}</div></section></div></main>`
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
 const b=e.target.closest('[data-hx-file],[data-hx-page],[data-roll],[data-hx-out],[data-hx-zoom],[data-hx-photo]')
 if(!b||current!=='team'||!signedInAtHaihe())return
 if(b.dataset.hxFile&&meetingUnlocked())return go('hr/records')
 if(b.dataset.hxZoom)return zoom(+b.dataset.personIndex,b.dataset.hxZoom)
 if(b.dataset.hxPhoto)return selectPhoto(b.dataset.hxPhoto)
 if(b.hasAttribute('data-hx-out')){
  forget();delete S.workAccount;delete S.workMinutes;save();go('team')
 }else if(b.dataset.roll!==undefined)showCheck(+b.dataset.roll)
 else if(b.getAttribute('aria-pressed')!=='true')go('team/'+b.dataset.hxPage)
})
document.addEventListener('page-ready',()=>{
 if(!$id('hxMinutes')||!S.workAccount)return
 if(privateUrl&&accessCode===S.workMinutes)setupReport()
 else if(S.workMinutes)openMinutes(S.workMinutes)
})
document.addEventListener('game-sync',e=>{
 if(!e.detail.changed.some(k=>k==='workAccount'||k==='workMinutes'))return
 if(!S.workAccount||!S.workMinutes)forget()
 if(route==='hr/records'&&!meetingUnlocked()){
  history.replaceState(history.state,'','#team/records')
  navigate()
 }else if(current==='team'||route==='sea/register'||current==='hr'&&e.detail.changed.includes('workAccount'))render()
})
document.addEventListener('game-reset',forget)
})()
