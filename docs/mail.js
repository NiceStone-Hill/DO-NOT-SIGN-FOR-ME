(()=>{
'use strict'
const stamp=`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" aria-hidden="true" class="yc-stamp"><circle cx="32" cy="32" r="30" stroke-width="2"/><circle cx="32" cy="32" r="26.8"/><path d="M15 24 32 14 49 24H15Zm4 3h26m-26 3v11m6-11v11m7-11v11m7-11v11m6-11v11M15 44h34M18 48q7-3 14 0t14 0m-26 4q6-2 12 0t12 0" stroke-width="2"/><path d="m32 17 2 4h-4z" fill="currentColor"/><circle cx="10" cy="32" r="1"/><circle cx="54" cy="32" r="1"/></svg>`
const logo=()=>window.hhIcon?hhIcon():'海'
const student='2022040719@stu.ycu.edu.cn'
const messages=[
 ['offer','海禾食品人力资源部','行政管理岗录用通知书','05-18 09:12','沈沐清同学，你好！经综合评估，我司决定免除面试。','campus@haihe-food.cn','work','免面试 钥匙 交接单 offer 待移交材料 洄津 K17'],
 ['jobs','榆川大学就业指导中心','关于毕业生三方协议集中盖章的通知','05-17 16:45','各学院毕业生，现将本周办理时间通知如下。','career@ycu.edu.cn','campus','',`各学院毕业生：<p>本周二、周四下午 14:00 至 17:00 在学生活动中心一楼集中办理。请携带协议原件及本人学生证。还未确定就业去向的同学无需排队。</p><p>用人单位如安排异地报到，请先核实岗位、地点及联系人，保留书面录用材料。</p>学生就业指导中心<br>2026 年 5 月 17 日`],
 ['reject','宜联商贸招聘组','关于您应聘运营助理岗位的反馈','05-16 10:20','很遗憾，本次未能进入下一轮面试。','jobs@yilian.example','work','',`沈同学好，<p>谢谢你上周三抽空来我们这边。业务部门最终决定优先考虑有门店轮岗经验的同学，这次就不约复试啦。</p>春招还在继续，预祝一切顺利！<p>小吕　宜联商贸招聘组</p>`],
 ['lost','妈妈','寻人启事改好啦，照片用第二张','05-14 21:07','沐沐，你姨说电话号码写她的就行了。','xinghe521@box.example','family','姨妈 报案回执 江澄 六周 表姐 失踪 寻亲 失联 4月6日'],
 ['thesis','宋老师','回复：论文终稿（已改目录）','05-13 18:26','小沈，数据来源在表下面写一遍。','song.j@ycu.edu.cn','campus','',`小沈，数据来源在表下面写一遍。第 13 页右边那列总数你再算算。<p>上次你说回老家找人的事，有消息了吗？周五赶不回来的话，我跟答辩组商量一下。先顾好自己。</p>宋老师`],
 ['apply','投递助手','投递成功｜海禾食品已收到您的简历','05-12 15:36','本月累计投递 63 个岗位，查看最新进展。','push@joblist.example','work','海投 洄津 63 行政管理岗',`<h3>简历已投递</h3>沈沐清，本月累计投递 63 个职位，已有 18 家查看。<p>最近投递记录</p><ul><li><a href="#sea">洄津海禾食品股份有限公司</a>　行政管理岗　已查看</li><li>北堤海运代理　业务内勤　已投递</li><li>鹤林百货　管理培训生　已投递</li></ul><blockquote>我的求职备注　海禾是澄姐那张单子上的用工方。后勤的电话还是没人接，先试试能不能约到面试。问清楚车把她们接哪儿去了。</blockquote>`],
 ['room','何小雨','拍完毕业照了！！！','05-11 12:09','你的学士帽还在我柜子里，下周给你带过去哈','xiaoyu11@stu.ycu.edu.cn','campus','',`你要借我那件衬衫就拿走。对了，帽子上有别人写的名字，是学院的，别给我洗掉了啊。<p>等你回来一起吃顿火锅吧，南门那家快关了。</p>`],
 ['paper','洄津日报 · 读者来信','关于您反映的北堤夜班用工情况','05-09 08:41','沈女士，来信收悉。我们已联系另外两户家属。','letters@hjrb.example','family','表姐 记者 北堤 失联 B6',`沈女士：<p>来信收悉。我们已联系另外两户家属。目前有重合的车次，缺的是落车地点。走到哪一步都请您跟家人说一声，千万别一个人去现场。</p><p><a href="#paper/missing">报纸刊出后的电子版在这里</a>。手头有原始单据的话，请与跑这条线的陶记者联系。她这几天回省里了，信箱照收。</p>读者部　吴编辑`],
 ['store','榆川大学图书馆','图书归还提醒','05-06 07:30','您借阅的《组织行为学》即将到期。','lib@ycu.edu.cn','campus','',`读者沈沐清，您好。<p>您借阅的《组织行为学》将于 2026 年 5 月 20 日到期。毕业生离校前请还清全部图书。</p>本邮件由系统自动发出，请勿直接回复。`],
 ['aunt','姨妈','你姐那天穿的外套','04-19 22:15','衣服找着了，是挂在厨房门后面那件。','yun-72@box.example','family','江澄 澄姐 表姐',`沐沐，藏蓝的外套找着了，在厨房门后边。那天她穿的应该是灰的，这个别写死。我明儿再去车站一趟。<p>手机我都开着，还是没响。你有信儿了就往这个邮箱发，我在派出所那边也能看。</p>`],
 ['jiang','江澄','帮我存一下，群一散就看不见了','04-06 21:48','沐沐，我在车上了，天亮就下班。','jcheng99@box.example','family','姐姐 表姐 澄姐 2716 临2716 B6 夜班 派工单 领餐回单 海禾 钥匙 北堤 夜间听录 兼职 日结 4月6日'],
 ['grad','管理学院办公室','2026 届毕业生信息核对','04-02 10:24','工商管理专业同学请于本周完成学籍核对。','biz@ycu.edu.cn','campus','学号 沈沐清 籍贯 洄津',`<h3>学籍登记摘要</h3><p>姓名　沈沐清　　性别　女<br>出生年月　2004 年 2 月<br>籍贯　洄津市北堤区<br>学号　2022040719<br>院系　管理学院　工商管理专业</p>核对状态　本人已确认`],
 ['home','妈妈','你要的小时候的照片','03-22 19:33','清清，收条在相册里夹了十几年了。','xinghe521@box.example','family','童年 录像 小时候 退园 幼儿园 明汀 2008 月亮班 姜葱 家庭 妈妈 江澄'],
 ['fair','东禾物流校园招聘','春招宣讲会席位预约成功','03-20 09:30','请于 3 月 23 日在大学生活动中心签到。','join@donghe.example','work','',`沈沐清同学，您已成功预约东禾物流 2026 春招宣讲会。现场可提交纸质简历，应聘岗位不限专业。<p>管理培训生面谈安排在次日上午 9 点，地点另行通知。</p>`]
]
const addrs=[['aunt','姨妈','yun-72@box.example'],['press','陶记者','tao@newsdesk.example'],['hr','海禾人力资源部','campus@haihe-food.cn'],['mom','妈妈','xinghe521@box.example']]
const proof=[
 ['location','旧站定位图','archive/plan','带台号的旧园舍位置图'],['signature','两次签领原件对照','hr/check','4 月 6 日和 5 月 15 日'],['jiang','B6 派工单','mail/jiang','表姐保留的原件'],['glyph','夜班原带（27 秒）','board/work','恢复帖子附件'],['record','07-19 复听批注','hr/file','翻看移交档案背面'],['senior','长辈版截图','sea/history','官网改版存图'],['code','单独的三位台号','archive/code','电码翻译结果']
]
const folderDefs=[['inbox','Inbox','收件箱'],['stars','Star','星标邮件'],['draft','FileText','草稿箱'],['sent','Send','已发送'],['deleted','Trash2','已删除'],['work','Folder','校园招聘'],['campus','Folder','学校通知'],['family','Folder','家人来信']]
function attachment(href,title,tip,type='PDF'){
 return `<a class="attachment" href="#${href}"><span class="fileType ${type}">${type}</span><span><b>${title}</b><small>${tip}</small></span>${ic('ChevronRight')}</a>`
}
function body(m){
 switch(m[0]){
 case 'offer':return `<div class="offerletter"><div class="offerPic"><div class="mailLogo">${logo()}海禾食品</div><div>录用通知书</div><small>OFFER OF EMPLOYMENT</small></div>
 <div class="offerText"><p>沈沐清同学，你好！</p><p>经综合评估，我司决定<b>免除面试</b>，正式录用你担任<b>行政管理岗</b>。</p><p class="mailTerms"><span>工作地点<b>洄津市 · 北堤区</b></span><span>税前月薪<b>7,800 元</b></span><span>住宿安排<b>提供周转房</b></span></p><p>请先核对附件中的<a href="#hr/key">住宿交接记录</a>，再前往 <a href="#hr">新员工报到系统</a> 办理入职。如上一位领用人未归还钥匙，请在交接单中提出异议。交接须由本人办理，请勿代签。</p>
 <div class="mailSign"><a href="#sea">海禾食品官网 ${ic('ExternalLink')}</a><span>洄津海禾食品股份有限公司　人力资源部</span></div></div></div><div class="attachCap">${ic('Paperclip')} 附件（2）</div><div class="attachRow">${attachment('hr/file','01  行政岗待移交材料.pdf','416 KB') }${attachment('hr/key','02  周转房钥匙交接单.pdf','128 KB')}</div>`
 case 'jiang':return `<p>沐沐，我在车上了，天亮就下班。不用等我。</p><p>你看这活儿，坐着听小孩说话就给一千六。群里有人说老板挺痛快，散班结。<br>之前那条帖子改了好几回，幸好我存了 <a href="#board/work">当晚结的原帖</a>。</p><p>给你也留一份单子。万一明天装不认识我，就拿这个找他要钱，哈哈哈哈</p><p>还有！！我窗台上那盆花是塑料的，别再浇了。</p><section class="scanSlip"><small>北堤劳务服务处　／　派工联</small><h3>短期用工派工单</h3><hr>姓名　江澄　　　工号　临 2716<br>接驳线　<b>B6</b>　　　 4 月 6 日　21:40<br>用工单位　洄津海禾食品股份有限公司<br>工种　夜间听录　　　联系人　焦然<hr><a href="#hr/check">签领存疑，请按接驳线核对原件 ›</a></section><div class="attachRow">${attachment('hr/receipt','车上领餐回单.jpg','04.06　·　查看原图','JPG') }${attachment('board/work','夜班招工帖','当晚结 · 北堤招工','HTM')}</div>`
 case 'lost':return `沐沐，你姨说电话号码写她的就行了。照片用第二张，第一张刘海都盖住眼睛了。派出所那边已经登记，回执在你姨手里。<p>你姐那封派工的信，你千万留好。人家问起她离家那天的事，别只顾着说自己记得准，要把单子拿给人家看。</p><blockquote><h3>寻人启事</h3>江澄，女，26 岁，洄津市人。4 月 6 日晚至北堤乘车做夜班临工后失去联系。最后一次与家人联系是当晚 21:48。<p>有线索烦请<a href="#compose" data-to="aunt">联系家属</a>。感谢每一位帮忙转发的好心人。</p></blockquote>报社那边也 <a href="#paper/missing">发出来了</a>。妈知道你想回去帮忙。先别急着买票。`
 case 'home':return `清清，收条在相册里夹了十几年了。那时咱家拿了助学名额，楼上还特意拿一袋水果来道喜。后来退得匆忙，跟谁都没说。<p>还翻出来一小段你俩在外婆家门口的带子。你表姐一听你这么喊她就翻白眼。你把声音打开听听。</p><div class="vhs"><img src="img/home.webp" alt="楼道里，姐姐俯身给妹妹系起红球鞋的鞋带"><span>2008. 06. 13</span></div>${tape('home')}<section class="scanSlip"><small>明汀幼儿园　幼儿家长留存</small><h3>退园结算收条</h3>幼儿姓名　沈沐清<br>入园时间　2007 年 9 月　　月亮班<br>退园时间　2008 年 6 月　　监护人申请<br>备注　致远班助学名额退回，胸针未发放。</section><a href="#garden/admit">查看明汀幼儿园的招生办法 ›</a>`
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
let selected='',q='',outMode=false
const activeMail=()=>messages.find(m=>m[0]===selected)
function profile(){popup('学生邮箱',`<div class="dlgRow">${stamp} <b>沈沐清　2022 级工商管理</b></div><p>${student}<br>榆川大学管理学院　毕业生<br>籍贯　洄津市北堤区</p><button class="dBtn" data-u="settings">邮箱与存档设置</button>`)}
function folderRows(){
 return messages.filter(m=>q?m.join(' ').toLowerCase().includes(q.toLowerCase())||((q==='K-17'||q==='k-17')&&m[0]==='offer'):(S.folder==='deleted'?S.deleted[m[0]]:!S.deleted[m[0]]&&(S.folder==='inbox'||S.folder===m[6]||S.folder==='stars'&&S.stars[m[0]])))
}
function mainMail(){
 let rows=folderRows(),m=activeMail(),idx=rows.indexOf(m)
 if(m&&idx===-1){q='';S.folder=S.deleted[selected]?'deleted':'inbox';rows=folderRows();idx=rows.indexOf(m)}
 if(S.folder==='sent'&&!q)return sentHTML()
 let list=rows.map(([id,from,subj,date,desc,,,meta],i)=>{
 let unread=!S.seen[id]&&['jobs','offer','reject','thesis','paper','store'].includes(id)
 return `<div class="inrow ${id===selected?'selected':''} ${unread?'unread':''}"><a href="#mail/${id}"><div class="infrom"><b>${from}</b><time>${date.startsWith('05-18')?date.slice(6):date.slice(0,5).replace('-','月')+'日'}</time></div><div class="insub">${['offer','jiang','home','lost'].includes(id)?ic('Paperclip'):''}${subj}</div><div class="inprev">${desc}</div></a><button class="starToggle plain" data-em="star" data-id="${id}" title="星标邮件">${ic('Star',S.stars[id]?'lit':'')}</button></div>`}).join('')
 return `<div class="mailMiddle"><div class="mlTitle"><strong>${q?'搜索结果':folderDefs.find(x=>x[0]===S.folder)?.[2]||'收件箱'} <small>${rows.length}</small></strong><button class="plain" title="收取邮件" data-em="refresh">${ic("RefreshCw")}</button><button class="plain" data-em="filter" title="筛选邮件">${ic('Filter')}</button></div><div class="mailList">${list||'<div class="emptyMail"><p>没有找到邮件</p><button class="linkbtn" data-folder="inbox">返回收件箱</button></div>'}</div></div><div class="mailRead">${readPane(m,idx,rows)}</div>`
}
function navMail(){
 const unread=messages.filter(m=>!S.seen[m[0]]&&['jobs','offer','reject','thesis','paper','store'].includes(m[0])&&!S.deleted[m[0]]).length
 return `<aside class="mailSide"><button class="writeBtn" data-em="new">${ic('SquarePen')} 写信</button>
 ${folderDefs.map(([id,icon,title],i)=>`${i===5?'<div class="folderCap">我的文件夹</div>':''}<button data-folder="${id}" class="${S.folder===id&&!q?'active':''}">${ic(icon)}${title}<span>${id==='inbox'&&unread?unread:id==='draft'&&S.draft.items.length?'1':''}</span></button>`).join('')}
 <div class="sideBottom"><button data-em="contacts">${ic("BookUser")} 通讯录</button><div class="mailQuota"><div><i></i></div>已用 1.27 GB / 5 GB</div></div></aside>`
}
window.mailPage=p=>{
 const composing=p==='compose'
 selected=p.split('/')[1]||''
 if(composing){S.folder='draft';q=''}
 else if(S.folder==='draft')S.folder='inbox'
 if(selected){S.seen[selected]=true;mark(selected)}
 const pane=composing?composeHTML():mainMail()
 save()
 return `<div class="mailer ${selected?'showLetter':''} ${composing||S.folder==='sent'?'writing':''}"><header class="mailTop"><button class="plain sideToggle" data-em="menu" title="邮箱目录">${ic('Menu')}</button><button class="ycName plain" data-folder="inbox">${stamp}<strong>榆川大学</strong><span>学生邮箱</span></button><form class="mailFind" id="mailSearch"><button title="搜索" class="plain">${ic('Search')}</button><input name="query" placeholder="搜索邮件、联系人或附件" aria-label="搜索邮件、联系人或附件" autocomplete="off" value="${esc(q)}">${q?'<button type="button" class="plain" data-folder="inbox">×</button>':''}</form>
 <button class="plain mailUser" data-em="profile"><span>沈</span><b>沈沐清</b>${ic('ChevronDown')}</button></header><div class="mailWork">${navMail()}${pane}</div></div>`
}
function sentHTML(){return `<section class="editor"><h2>已发送</h2>${S.outbox.length?S.outbox.slice().reverse().map(x=>`<details class="sentItem"><summary>${esc(x.subject)}　·　${esc(x.to.join('、'))}</summary><p>${esc(x.text)}</p>附件　${esc(x.items.join('、'))||'无'}<blockquote>${esc(x.note)}</blockquote></details>`).join(''):'暂无已发送邮件。'}<p><a href="#mail/offer">返回录用信</a></p></section>`}
function composeHTML(){
 let d=S.draft
 return `<section class="editor"><div class="mailTools"><button class="sendBtn" data-em="send">${ic('Send')} 发送</button><button data-em="temp">存草稿</button><button data-em="cancel">取消</button><small class="mlauto">模拟邮箱 · 仅本地保存</small></div><div class="composeInner">
 <div class="editorRow"><label>收件人</label><div>${addrs.concat(d.extra?[[d.extra,d.extra]]:[]).map(([k,n])=>`<label><input type="checkbox" data-rcpt="${esc(k)}" ${d.to.includes(k)?'checked':''}> ${esc(n)}</label>`).join('')}</div></div>
 <div class="editorRow"><label for="eSub">主　题</label><input id="eSub" data-compose="subject" value="${esc(d.subject??'关于江澄失联的补充线索')}"></div>
 <textarea aria-label="邮件正文" data-compose="text">${esc(d.text??'你们好，我是江澄的表妹沈沐清。我查到了一些和她最后一班夜班有关的材料，麻烦尽快帮忙核查。')}</textarea>
 <h3>${ic('Paperclip')} 从最近的附件中选取</h3>
 <div class="proofList">${proof.map(([key,name,url,memo])=>`<div><label><input type="checkbox" data-item="${key}" ${d.items.includes(key)?'checked':''} ${!S.flags[key]?'disabled':''}> ${S.flags[key]?name:'尚未取得'}</label><a href="#${url}">${memo} ›</a></div>`).join('')}</div>
 <p>姨妈需要确切位置。陶记者还需要签字的原件对照、派工单、完整录音和留站原因。可先寄一部分，余下的再补。</p>
 ${S.flags.alerted?'<p>姨妈已收到定位。<a href="#end/wait">只等待家属消息，结束调查 ›</a></p>':''}
 </div></section>`
}
function send(){
 let d=S.draft;if(!d.to.length)return toast("请勾选收件人")
 let subject=document.querySelector('#eSub').value||'无主题',txt=document.querySelector('[data-compose=text]').value
 let replies=[]
 if(d.to.includes('aunt')){
 if(d.items.includes('location')){mark('alerted');replies.push('姨妈　我收到图了！刚交给办案的人。你留在学校，答应我别自己去。')}
 else replies.push('姨妈　北堤光是旧楼就有好几栋，到底是哪一间？能给我一张标了记号的图吗？')}
 if(d.to.includes('press')){
 S.submitted=[...new Set([...(S.submitted||[]),...d.items])]
 const missing=proof.slice(0,5).filter(x=>!S.submitted.includes(x[0]))
 replies.push(missing.length?'陶记者　我得把资料留全，麻烦再补一下'+missing.map(x=>x[1]).join('、')+'。':'陶记者　两次签字和扣留的证据都有了。我这边马上联系协查，请同步把位置发给家属。')
 }
 if(d.to.includes('hr'))replies.push('海禾人事　此为校招专用发信账号。交接问题请登录报到系统办理。')
 if(d.to.includes('mom'))replies.push('妈妈　先把地址给你姨吧，她在等着呢。你可别去！')
 if(!replies.length)replies.push('邮件已放入已发送。')
 S.outbox.push({subject,text:txt,to:d.to.map(k=>addrs.find(a=>a[0]===k)?.[1]||k),items:d.items.map(k=>proof.find(a=>a[0]===k)?.[1]),note:replies.join(' ')})
 S.draft={to:[],items:[]};save()
 if(S.flags.alerted&&proof.slice(0,5).every(x=>S.submitted?.includes(x[0]))){mark('complete');return go('end/home')}
 render();popup('已发送　·　收到回信',replies.map(r=>`<p>${esc(r)}</p>`).join('')+`<div class="dlgRow"><button class="dBtn" data-u="close">继续补充</button><a href="#mail/offer">返回邮箱</a>${S.flags.alerted?'<a href="#end/wait">结束调查，等待回信</a>':''}</div>`)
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
})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-em],[data-to],[data-folder],[data-nav]');if(!b)return
 let d=b.dataset,m=activeMail()
 if(d.to){S.draft.to=[...new Set([...S.draft.to,d.to])];save();return}
 if(d.nav)return go('mail/'+d.nav)
 if(d.folder){$id('drawer').close();return chooseFolder(d.folder)}
 switch(d.em){
 case 'profile':profile();break
 case 'contacts':popup('通讯录',addrs.map(([k,n,address])=>`<p><a href="#compose" data-to="${k}">${n}</a>　${address}</p>`).join(''));break
 case 'menu':popup('邮箱目录',`<div class="mobFolders">${navMail()}</div>`);break
 case 'new':go('compose');break
 case 'list':go('mail');break
 case 'filter':popup('筛选邮件',folderDefs.filter((_,i)=>![2,3].includes(i)).map(([id,icn,t])=>`<div><button class="linkbtn" data-folder="${id}">${ic(icn)}　${t}</button></div>`).join(''));break
 case 'refresh':toast('已同步，暂无新邮件');break
 case 'remove':S.deleted[selected]=!S.deleted[selected];save();go('mail');break
 case 'star':S.stars[d.id]=!S.stars[d.id];save();document.querySelectorAll('[data-id="'+d.id+'"] svg').forEach(el=>el.classList.toggle('lit',S.stars[d.id]));if(S.folder==='stars'&&!S.stars[d.id])go('mail');break
 case 'detail':popup('邮件详情',`发件人　${m[1]}<br>${m[5]}<p>收件人　沈沐清<br>${student}</p>发送时间　2026-${m[3]}`);break
 case 'reply':case 'forward':{
 let target={offer:'hr',lost:'mom',home:'mom',aunt:'aunt',paper:'press'}[selected]||m[5]
 const reply=d.em==='reply'
 S.draft={to:reply?[target]:[],extra:reply&&target.includes('@')?target:'',subject:(reply?'回复：':'转发：')+m[2],text:'\n\n---- 原邮件 ----\n'+m[1]+'　'+m[3]+'\n'+document.querySelector('.letterBody').innerText,items:[]};save();go('compose');break}
 case 'send':send();break
 case 'temp':case 'cancel':save();go('mail/offer');toast('已保留在草稿箱');break
 }
})
})()
