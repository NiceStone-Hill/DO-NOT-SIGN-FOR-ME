(()=>{
'use strict'
const stamp=`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" aria-hidden="true" class="yc-stamp"><circle cx="32" cy="32" r="30" stroke-width="2"/><circle cx="32" cy="32" r="26.8"/><path d="M15 24 32 14 49 24H15Zm4 3h26m-26 3v11m6-11v11m7-11v11m7-11v11m6-11v11M15 44h34M18 48q7-3 14 0t14 0m-26 4q6-2 12 0t12 0" stroke-width="2"/><path d="m32 17 2 4h-4z" fill="currentColor"/><circle cx="10" cy="32" r="1"/><circle cx="54" cy="32" r="1"/></svg>`
const logo=()=>window.hhIcon?hhIcon():'海'
const student='2022040719@stu.ycu.edu.cn'
const update=['update','海禾食品人力资源部','交接材料已更新','05-18 10:48','您名下的电子卷宗已导出。','campus@haihe-food.cn','work','水记 移交 登记 待移交材料']
const messages=[
 ['offer','海禾食品人力资源部','行政管理岗录用通知书','05-18 09:12','沈同学，你表姐江澄的寻人启事我转给车队了。','campus@haihe-food.cn','work','免面试 钥匙 交接单 offer 待移交材料 洄津 K17 海禾协作 新员工注册 预入职工号 HH-26184 公司官网 www.haihe-food.cn'],
 ['jobs','榆川大学就业指导中心','关于毕业生三方协议集中盖章的通知','05-17 16:45','各学院毕业生，现将本周办理时间通知如下。','career@ycu.edu.cn','campus','',`各学院毕业生：<p>本周二、周四下午 14:00 至 17:00 在学生活动中心一楼集中办理。请携带协议原件及本人学生证。还未确定就业去向的同学无需排队。</p><p>用人单位如安排异地报到，请先核实岗位、地点及联系人，保留书面录用材料。</p>学生就业指导中心<br>2026 年 5 月 17 日`],
 ['reject','宜联商贸招聘组','关于您应聘运营助理岗位的反馈','05-16 10:20','很遗憾，本次未能进入下一轮面试。','jobs@yilian.example','work','',`沈同学好，<p>谢谢你上周三抽空来我们这边。业务部门最终决定优先考虑有门店轮岗经验的同学，这次就不约复试啦。</p>春招还在继续，预祝一切顺利！<p>小吕　宜联商贸招聘组</p>`],
 ['apply','投递助手','投递成功｜海禾食品已收到您的简历','05-12 15:36','本月累计投递 63 个岗位，查看最新进展。','push@joblist.example','work','海投 洄津 63 行政管理岗',`<h3>简历已投递</h3>沈沐清，本月累计投递 63 个职位，已有 18 家查看。<p>最近投递记录</p><ul><li>洄津海禾食品股份有限公司　行政管理岗　已查看</li><li>北堤海运代理　业务内勤　已投递</li><li>鹤林百货　管理培训生　已投递</li></ul>`],
 ['paper','洄津新闻 · 采访组','回复：北堤夜班人员失联的情况','05-09 08:41','沈女士，昨天的报道发出后，有人认出了照片里的候车点。','tao@newsdesk.example','other','表姐 陶敏 记者 北堤 失联 B6',`沈女士，您好。<p>昨天《去北堤上夜班后，三人先后失联》在洄津新闻客户端上线。有人认出了照片里的候车点，暂时还没人能说清这趟车最后停在哪儿。</p><p>我会继续跟进。您之前提到的派工单和签领记录，麻烦留一下原件。如果有录音，请尽量保留完整文件，我们还得核对时间和地点，弄清楚人为什么没能回来。</p>陶敏<br>洄津新闻　调查组`],
 ['store','榆川大学图书馆','图书归还提醒','05-06 07:30','您借阅的《组织行为学》即将到期。','lib@ycu.edu.cn','campus','',`读者沈沐清，您好。<p>您借阅的《组织行为学》将于 2026 年 5 月 20 日到期。毕业生离校前请还清全部图书。</p>本邮件由系统自动发出，请勿直接回复。`],
 ['grad','管理学院办公室','2026 届毕业生信息核对','04-02 10:24','工商管理专业同学请于本周完成学籍核对。','biz@ycu.edu.cn','campus','学号 沈沐清 籍贯 洄津',`<h3>学籍登记摘要</h3><p>姓名　沈沐清　　性别　女<br>出生年月　2004 年 2 月<br>籍贯　洄津市北堤区<br>学号　2022040719<br>院系　管理学院　工商管理专业</p>核对状态　本人已确认`],
 ['fair','东禾物流校园招聘','春招宣讲会席位预约成功','03-20 09:30','请于 3 月 23 日在大学生活动中心签到。','join@donghe.example','work','',`沈沐清同学，您已成功预约东禾物流 2026 春招宣讲会。现场可提交纸质简历，应聘岗位不限专业。<p>管理培训生面谈安排在次日上午 9 点，地点另行通知。</p>`]
]
const addrs=[['press','陶敏（洄津新闻）','tao@newsdesk.example'],['hr','海禾人力资源部','campus@haihe-food.cn']]
const proof=[
 ['location','旧站定位图','archive/plan','带台号的旧园舍位置图'],['signature','两张签领原件','hr/check','4 月领餐回单、5 月钥匙签单'],['jiang','B6 派工单','chat/jiang','表姐保留的原件'],['glyph','夜班原带（27 秒）','board/work','恢复帖子附件'],['record','07-19 复听批注','mail/doc-file','翻看移交档案背面'],['rollcall','夜班会议签到记录','team/meetings','5 月 17 日　北堤站'],['code','单独的三位台号','archive/code','电码翻译结果']
]
const folderDefs=[['inbox','Inbox','收件箱'],['stars','Star','星标邮件'],['draft','FileText','草稿箱'],['sent','Send','已发送'],['deleted','Trash2','已删除'],['work','Folder','校园招聘'],['campus','Folder','学校通知']]
function attachment(href,title,tip,type='PDF'){
 return `<button type="button" class="attachment" data-doc="${href}"><span class="fileType ${type}">${type}</span><span><b>${title}</b><small>${tip}</small></span>${ic('ChevronRight')}</button>`
}
function body(m){
 switch(m[0]){
 case 'update':return `沈沐清同学，你好！<p>早上那份交接材料里只附了清单，少了一份历史登记表。我从员工报到系统里重新导出了一份，麻烦以这封邮件的附件为准。</p><p>纸质原件由北堤档案室留存，到岗当天一并签收。</p><p>综合管理部　薛洋<br>2026 年 5 月 18 日</p><div class="attachRow">${attachment('mail/doc-file','01  行政岗待移交材料.pdf','4.1 MB')}</div>`
 case 'offer':return `<div class="mailNote">沈同学，你表姐江澄的寻人启事我转给车队了。4 月 6 号那晚开车的师傅已经离职了，电话还没打通。<br>你上次说想趁面试过来问问，名单今天定了，你这个岗免面试，别白跑一趟。<br>薛洋</div><div class="offerletter"><div class="offerPic"><div class="mailLogo">${logo()}海禾食品</div><div>录用通知书</div><small>OFFER OF EMPLOYMENT</small></div>
 <div class="offerText"><p>沈沐清同学，你好！</p><p>经综合评估，我司决定<b>免除面试</b>，正式录用你担任<b>行政管理岗</b>。</p><p class="mailTerms"><span>工作地点<b>洄津市 · 北堤区</b></span><span>税前月薪<b>7,800 元</b></span><span>住宿安排<b>提供周转房</b></span></p><p>请先核对附件 02 中的钥匙交接记录。如上一位领用人尚未归还钥匙，请暂缓报到，核实签领情况。交接须由本人办理，请勿代签。</p>
 <div class="hireID"><span>预入职工号　<b>HH-26184</b><br>请凭工号注册海禾协作账号。报到前即可查阅本部门的交接资料。</span>
 <a class="hireRegister" href="#sea/register">新员工注册</a></div>
 <div class="mailSign"><span>公司官网　<a href="#sea"><bdi>www.haihe-food.cn</bdi></a></span><span>洄津海禾食品股份有限公司　人力资源部</span></div></div></div><div class="attachCap">${ic('Paperclip')} 附件（2）</div><div class="attachRow">${attachment('mail/doc-guide','01  行政岗待移交材料.pdf','416 KB') }${attachment('mail/doc-key','02  周转房钥匙交接单.pdf','128 KB')}</div>`
 default:return m[8]||''
 }}
function readPane(m,idx,rows){
 if(!m)return `<div class="emptyMail">${ic('MailOpen')}<p>请选择一封邮件查看</p></div>`
 const [id,from,subj,date,preview,email]=m
 const badge=id==='offer'?logo():esc(from[0])
 return `<div class="mailTools"><button class="mbBack plain" data-em="list">${ic('ChevronLeft')} 列表</button><button data-em="reply">${ic('Reply')} 回复</button><button data-em="forward">${ic('Forward')} 转发</button><i></i><button data-em="star" data-id="${id}">${ic('Star',S.stars[id]?'lit':'')}<span>星标</span></button><button data-em="remove">${ic(S.deleted[id]?'ArchiveRestore':'Trash2')} <span>${S.deleted[id]?'还原':'删除'}</span></button><button data-em="detail" title="邮件详情">${ic('Ellipsis')}</button><button style="margin-left:auto" data-nav="${rows[idx-1]?.[0]||''}" aria-label="上一封" ${idx<=0?'disabled':''}>${ic('ChevronUp')}</button><button aria-label="下一封" data-nav="${rows[idx+1]?.[0]||''}" ${idx<0||idx>=rows.length-1?'disabled':''}>${ic('ChevronDown')}</button></div>
 <div class="msgScroll"><article class="letterInside"><h1>${esc(subj)}</h1><div class="mailMeta"><div class="mailBadge ${id==='offer'?'hhbadge':''}">${badge}</div><div><b>${esc(from)}</b> <span class="mailAddr">&lt;${esc(email)}&gt;</span><br><button class="plain" data-em="detail">收件人：沈沐清 ${ic("ChevronDown")}</button></div><time>2026-${date}</time></div>
 <div class="letterBody">${body(m)}</div></article></div>`
}
let selected='',q=''
window.mailIndex=()=>messages.map(([id,from,title,,desc,addr])=>['mail/'+id,title,from+'　'+desc,addr])
const initiallyUnread=new Set(['jobs','offer','reject','paper','store','update'])
const isUnread=id=>initiallyUnread.has(id)&&!S.seen[id]
function inFolder(m,id){
 const key=m[0]
 if(id==='deleted')return !!S.deleted[key]
 return !S.deleted[key]&&(id==='inbox'||id===m[6]||id==='stars'&&S.stars[key])
}
function hasMail(id){
 if(id==='draft'){
  const {items,to,subject,text}=S.draft
  return !!(items.length||to.length||subject?.trim()||text?.trim())
 }
 if(id==='sent')return S.outbox.length>0
 return messages.some(m=>inFolder(m,id))
}
const defaultFolder=()=>hasMail('inbox')?'inbox':'deleted'
function folderAttrs(id){
 return `data-folder="${id}"${hasMail(id)?'':' disabled'}`
}
function countBadge(id){
 if(id==='draft')return hasMail(id)?'1':''
 return messages.filter(m=>inFolder(m,id)&&isUnread(m[0])).length||''
}
function refreshDelivery(){
 if(S.flags.water&&messages[0]!==update)messages.unshift(update)
 if(!S.flags.water&&messages[0]===update)messages.shift()
 const icon=$id('mailApp')
 if(icon){
   const pending=S.flags.water&&isUnread('update')
   icon.classList.toggle('pending',!!pending)
   window.setTabTarget(icon,pending?'mail/update':S.tabs.mail||'mail/offer')
 }
}
document.addEventListener('clue-change',refreshDelivery)
function syncReadState(){
 refreshDelivery()
 document.querySelectorAll('.inrow[data-mail]').forEach(row=>{
   const unread=isUnread(row.dataset.mail)
   row.classList.toggle('unread',unread)
   row.querySelector('a').setAttribute('aria-label',(unread?'未读，':'已读，')+row.querySelector('.insub').textContent)
 })
 syncFolders()
}
function syncFolders(){
 document.querySelectorAll('button[data-folder]').forEach(button=>{
   const id=button.dataset.folder
   button.disabled=!hasMail(id)
   const count=button.querySelector('[data-count]')
   if(count)count.textContent=countBadge(id)
 })
}
document.addEventListener('page-ready',syncReadState)
document.addEventListener('game-reset',()=>{q='';selected=''})
document.addEventListener('game-sync',e=>{
 syncReadState()
 const area=document.querySelector('.proofList')
 if(area&&e.detail.changed.some(k=>['submitted','flags','draft'].includes(k))){
  area.innerHTML=proofItems(S.draft)
 }
})
const activeMail=()=>messages.find(m=>m[0]===selected)
function profile(){popup('学生邮箱',`<div class="dlgRow">${stamp} <b>沈沐清　2022 级工商管理</b></div><p>${student}<br>学号　2022040719<br>榆川大学管理学院　毕业生<br>籍贯　洄津市北堤区</p><button class="dBtn" data-u="settings">邮箱与存档设置</button>`)}
function folderRows(){
 return messages.filter(m=>q?m.join(' ').toLowerCase().includes(q.toLowerCase())||((q==='K-17'||q==='k-17')&&m[0]==='offer'):inFolder(m,S.folder))
}
function mainMail(){
 let rows=folderRows(),m=activeMail(),idx=rows.indexOf(m)
 if(m&&idx===-1){q='';S.folder=S.deleted[selected]?'deleted':'inbox';rows=folderRows();idx=rows.indexOf(m)}
 if(S.folder==='sent'&&!q)return sentHTML()
 let list=rows.map(([id,from,subj,date,desc,,,meta],i)=>{
 let unread=isUnread(id)
 return `<div data-mail="${id}" class="inrow ${id===selected?'selected':''} ${unread?'unread':''}"><a href="#mail/${id}"><div class="infrom"><b>${from}</b><time>${date.startsWith('05-18')?date.slice(6):date.slice(0,5).replace('-','月')+'日'}</time></div><div class="insub">${['offer','update'].includes(id)?ic('Paperclip'):''}${subj}</div><div class="inprev">${desc}</div></a><button class="starToggle plain" data-em="star" data-id="${id}" title="星标邮件">${ic('Star',S.stars[id]?'lit':'')}</button></div>`}).join('')
 return `<div class="mailMiddle"><div class="mlTitle"><strong>${q?'搜索结果':folderDefs.find(x=>x[0]===S.folder)?.[2]||'收件箱'} <small>${rows.length}</small></strong>${ic("RefreshCw")}<button class="plain" data-em="filter" title="筛选邮件">${ic('Filter')}</button></div><div class="mailList">${list||'<div class="emptyMail"><p>没有找到邮件</p><button class="linkbtn" data-em="resetSearch">返回邮件列表</button></div>'}</div></div><div class="mailRead">${readPane(m,idx,rows)}</div>`
}
function navMail(){
 return `<aside class="mailSide"><button class="writeBtn" data-em="new">${ic('SquarePen')} 写信</button>
 ${folderDefs.map(([id,icon,title],i)=>`${i===5?'<div class="folderCap">我的文件夹</div>':''}<button ${folderAttrs(id)} class="${S.folder===id&&!q?'active':''}">${ic(icon)}${title}<span data-count>${countBadge(id)}</span></button>`).join('')}
 <div class="sideBottom"><button data-em="contacts">${ic("BookUser")} 通讯录</button><div class="mailQuota"><div><i></i></div>已用 1.27 GB / 5 GB</div></div></aside>`
}
window.mailPage=p=>{
 refreshDelivery()
 if(/^mail\/doc-(key|guide|file)$/.test(p))return companyPage('hr/'+p.slice(9))
 const composing=p==='compose'
 selected=p.split('/')[1]||''
 if(selected==='update'&&!S.seen.update){q='';S.folder='inbox';S.inboxScroll=0}
 if(composing){S.folder='draft';q=''}
 else if(!q&&(S.folder==='draft'||!hasMail(S.folder))){
  S.folder=defaultFolder()
  S.inboxScroll=0
 }
 if(selected&&activeMail()){S.seen[selected]=true;if(selected==='offer')mark('offer');if(selected==='update'||selected==='offer')$id('dmAlert')?.remove()}
 const pane=composing?composeHTML():mainMail()
 save()
 return `<div class="mailer ${selected?'showLetter':''} ${composing||S.folder==='sent'?'writing':''}"><header class="mailTop"><button class="plain sideToggle" data-em="menu" title="邮箱目录">${ic('Menu')}</button><button class="ycName plain" data-folder="inbox">${stamp}<strong>榆川大学</strong><span>学生邮箱</span></button><form class="mailFind" id="mailSearch"><button title="搜索" class="plain">${ic('Search')}</button><input name="query" placeholder="搜索本邮箱" aria-label="搜索本邮箱" autocomplete="off" value="${esc(q)}">${q?'<button type="button" class="plain" data-em="resetSearch" aria-label="清除搜索">×</button>':''}</form>
 <button class="plain mailUser" data-em="profile"><span>沈</span><b>沈沐清</b>${ic('ChevronDown')}</button></header><div class="mailWork">${navMail()}${pane}</div></div>`
}
function sentHTML(){return `<section class="editor"><h2>已发送</h2>${S.outbox.slice().reverse().map(x=>`<details class="sentItem"><summary>${esc(x.subject)}　·　${esc(x.to.join('、'))}</summary><p>${esc(x.text)}</p>附件　${esc(x.items.join('、'))||'无'}<blockquote>${esc(x.note)}</blockquote></details>`).join('')}<p><a href="#mail/offer">返回录用信</a></p></section>`}
function proofItems(d){return proof.filter(([key])=>S.flags[key]).map(([key,name,url,memo])=>`<div><label><input type="checkbox" data-item="${key}" ${d.items.includes(key)?'checked':''}> ${name}</label><small>${S.submitted?.includes(key)?'已寄给陶记者':memo}</small></div>`).join('')||'暂无附件'}
function composeHTML(){
 let d=S.draft
 return `<section class="editor"><div class="mailTools"><button class="sendBtn" data-em="send">${ic('Send')} 发送</button><button data-em="temp">存草稿</button><button data-em="cancel">取消</button><small class="mlauto">草稿已自动保存</small></div><div class="composeInner">
 <div class="editorRow"><label>收件人</label><div>${addrs.concat(d.extra?[[d.extra,d.extra]]:[]).map(([k,n])=>`<label><input type="checkbox" data-rcpt="${esc(k)}" ${d.to.includes(k)?'checked':''}> ${esc(n)}</label>`).join('')}</div></div>
 <div class="editorRow"><label for="eSub">主　题</label><input id="eSub" data-compose="subject" value="${esc(d.subject??(S.flags.jiang?'关于江澄失联的补充线索':''))}"></div>
 <textarea aria-label="邮件正文" data-compose="text">${esc(d.text??(S.flags.jiang?'陶记者，您好。我是江澄的表妹沈沐清。附件里有我姐姐那天上班留下的材料，麻烦您帮忙核实一下。':''))}</textarea>
 <h3>${ic('Paperclip')} 从最近的附件中选取</h3>
 <div class="proofList">${proofItems(d)}</div>

 </div></section>`
}
window.checkRescue=()=>{
 if(!S.flags.alerted||!proof.slice(0,5).every(([k])=>S.submitted?.includes(k)))return false
 mark('complete')
 go('end/home')
 return true
}
function send(){
 let d=S.draft;if(!d.to.length)return toast("收件人不能为空")
 let subject=document.querySelector('#eSub').value||'无主题',txt=document.querySelector('[data-compose=text]').value
 let replies=[]
 if(d.to.includes('press')){
 S.submitted=[...new Set([...(S.submitted||[]),...d.items])]
 const missing=proof.slice(0,5).filter(x=>!S.submitted.includes(x[0]))
 if(missing.length){
 const questions={location:'站房的位置有图吗？我得跟另外两家核对地点。',signature:'麻烦把四月和五月的签单原件一起发来，好核对签名。',jiang:'车上那张派工单还在吗？上面有用工单位。',glyph:'夜班那段录音我需要没剪过的版本。',record:'还有没有材料能说明她为什么没能离开？'}
 replies.push('陶敏　收到，谢谢你。'+missing.map(x=>questions[x[0]]).join(''))
 }else replies.push('陶敏　原件收到了。我这就去联系另外两家。'+(S.flags.alerted?'':'你姨妈知道这个地址吗？'))
 }
 if(d.to.includes('hr'))replies.push('海禾人事　此为校招专用发信账号。交接问题请登录报到系统办理。')
 if(!replies.length)replies.push('邮件已放入已发送。')
 S.outbox.push({subject,text:txt,to:d.to.map(k=>addrs.find(a=>a[0]===k)?.[1]||k),items:d.items.map(k=>proof.find(a=>a[0]===k)?.[1]),note:replies.join(' ')})
 S.draft={to:[],items:[]};save()
 if(checkRescue())return
 render()
 popup('已发送　·　收到回信',replies.map(r=>`<p>${esc(r)}</p>`).join('')+`<div class="dlgRow"><button class="dBtn" data-u="close">关闭</button></div>`)
}
function chooseFolder(id){
 if(id==='draft')return go('compose')
 q='';S.folder=id;S.inboxScroll=0;save();go('mail')
}
document.addEventListener('submit',e=>{
 if(e.target.id==='mailSearch'){e.preventDefault();q=e.target.query.value.trim();S.folder='inbox';S.inboxScroll=0;go('mail')}
})
document.addEventListener('input',e=>{
 const t=e.target,d=t.dataset
 if(d.compose)S.draft[d.compose]=t.value
 else if(d.item||d.rcpt){let field=d.item?'items':'to',v=d.item||d.rcpt;S.draft[field]=S.draft[field].filter(x=>x!==v);if(t.checked)S.draft[field].push(v)}
 else return
 save()
 syncFolders()
})
document.addEventListener('click',e=>{
 const doc=e.target.closest('[data-doc]')
 if(doc)return go(doc.dataset.doc)
 if(e.target.closest('[data-close-preview]'))return go(route==='mail/doc-file'?'mail/update':'mail/offer')
 const b=e.target.closest('[data-em],[data-to],[data-folder],[data-nav]');if(!b)return
 let d=b.dataset,m=activeMail()
 if(d.to){S.draft.to=[...new Set([...S.draft.to,d.to])];save();return}
 if(d.nav)return go('mail/'+d.nav)
 if(d.folder){
  if(b.disabled||!hasMail(d.folder))return
  $id('drawer').close()
  return chooseFolder(d.folder)
 }
 switch(d.em){
 case 'profile':profile();break
 case 'contacts':popup('通讯录',addrs.map(([k,n,address])=>`<p><a href="#compose" data-to="${k}">${n}</a>　${address}</p>`).join(''));break
 case 'menu':popup('邮箱目录',`<div class="mobFolders">${navMail()}</div>`);break
 case 'new':go('compose');break
 case 'list':go('mail');break
 case 'resetSearch':chooseFolder(defaultFolder());break
 case 'filter':popup('筛选邮件',folderDefs.filter(([id])=>!['draft','sent'].includes(id)).map(([id,icn,t])=>`<div><button class="linkbtn" ${folderAttrs(id)}>${ic(icn)}　${t}</button></div>`).join(''));break
 case 'remove':S.deleted[selected]=!S.deleted[selected];save();go('mail');break
 case 'star':S.stars[d.id]=!S.stars[d.id];save();document.querySelectorAll('[data-id="'+d.id+'"] svg').forEach(el=>el.classList.toggle('lit',S.stars[d.id]));syncReadState();if(S.folder==='stars'&&!S.stars[d.id])go('mail');break
 case 'detail':popup('邮件详情',`发件人　${m[1]}<br>${m[5]}<p>收件人　沈沐清<br>${student}</p>发送时间　2026-${m[3]}`);break
 case 'reply':case 'forward':{
 let target={offer:'hr',update:'hr',paper:'press'}[selected]||m[5]
 const reply=d.em==='reply'
 S.draft={to:reply?[target]:[],extra:reply&&target.includes('@')?target:'',subject:(reply?'回复：':'转发：')+m[2],text:'\n\n---- 原邮件 ----\n'+m[1]+'　'+m[3]+'\n'+document.querySelector('.letterBody').innerText,items:[]};save();go('compose');break}
 case 'send':send();break
 case 'temp':case 'cancel':{
  S.draft.subject=$id('eSub').value
  S.draft.text=document.querySelector('[data-compose=text]').value
  const saved=hasMail('draft')
  if(!saved&&d.em==='temp')return
  if(!saved)S.draft={to:[],items:[]}
  save();go('mail/offer')
  if(saved)toast('已保留在草稿箱')
  break
 }
 }
})
})()
