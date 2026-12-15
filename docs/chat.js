(()=>{
'use strict'
// Each profile picture is a small, local illustration.
const portraits={
 jiang:'<path fill="#84bfbd" d="M0 0h48v48H0z"/><circle cx="38" cy="9" r="5" fill="#fff2ba"/><path fill="#fffaf0" d="M6 48q-5-11 2-21L8 9l12 9h9l9-8 2 16q9 10 2 22Z"/><path fill="#ac683c" d="M8 9l12 9c0 6-5 10-12 9Zm22 9 8-8 2 16q-8 1-10-8Z"/><g stroke="#574735" fill="none" stroke-width="2" stroke-linecap="round"><path d="M16 30v2m15-2v2M19 37q3 3 5 0 3 3 5 0"/></g><path fill="#e48774" d="M21 34h6l-3 3Z"/>',
 room:'<rect width="48" height="48" fill="#d9b7a3"/><path fill="#f9ebd8" d="M0 0h48v18Q25 36 0 20Z"/><path fill="#5a4140" d="M5 48V33C5 2 40 0 41 31l3 17Z"/><ellipse cx="23" cy="28" rx="12" ry="13" fill="#fcd1b5"/><path fill="#5a4140" d="M9 27Q15 8 29 15l9 12q-10 0-14-7-4 5-15 7Z"/><path d="M17 30v1m11-1v1" stroke="#462921" stroke-width="2"/><path fill="#b34448" d="M11 48q13-16 25 0Z"/>',
 thesis:'<rect width="48" height="48" fill="#bfd7eb"/><path fill="#659394" d="M0 36 9 9l9 18L33 6l15 25v17H0Z"/><path fill="#386164" d="M0 48 24 21l10 14 6-8 8 14v7Z"/><path fill="#fafaf2" d="m25 18 8-12 8 14-7-6-4 5-2-3Z"/><circle cx="14" cy="9" r="4" fill="#fffae4"/>',
 mom:'<path fill="#ffe1c6" d="M0 0h48v48H0z"/><path fill="#537f62" d="M9 48Q26 21 38 18 21 32 14 48Zm6-9Q0 36 0 24q16 0 15 15Zm1 3q16-20 32-10-9 17-32 10Z"/><g fill="#dc685e"><circle cx="18" cy="12" r="8"/><circle cx="28" cy="10" r="8"/><circle cx="35" cy="19" r="8"/><circle cx="26" cy="24" r="8"/><circle cx="16" cy="22" r="8"/></g><circle cx="25" cy="17" r="6" fill="#ffdb69"/>',
 aunt:'<path fill="#ceebef" d="M0 0h48v48H0z"/><circle cx="29" cy="14" r="7" fill="#ffaf67"/><path fill="#74a6a0" d="m0 23 9-8 16 12 17-10 6 3v28H0Z"/><path fill="#f8d795" d="M0 38q20 1 48-15v25H0Z"/><path fill="#417863" d="M0 41q36 1 48-10v17H0Z"/><path fill="#fff6eb" d="M10 27h12v9H10z"/><path fill="#a65f42" d="M7 28l9-7 9 7Zm7 3h4v5h-4z"/>',
 me:'<path fill="#314665" d="M0 0h48v48H0z"/><circle fill="#fff6c8" cx="22" cy="20" r="10"/><path fill="#1a2d44" d="m0 23 18 9 30-8v24H0Z"/><path fill="#779bb3" d="M0 32h48v16H0z"/><path fill="none" stroke="#c9decd" d="M17 33h10m-15 4h12m-6 4h12m-16 3h9M6 7h2m25 5h2m5-7h1"/>'
}
const avatar=id=>`<svg aria-hidden="true" class="dm-avatar" viewBox="0 0 48 48">${portraits[id]}</svg>`
function contacts(){
 const family=[
  ['mom','妈妈',S.flags.grad?'今天':'5月14日',S.flags.grad?'我一直没敢再听。':'先别急着买票。','母亲 妈 妈妈 沐沐 家人 寻人启事 报案 江澄 海禾 应聘 失联'+(S.flags.grad?' 语音 录像 老照片 相册 入园照 明汀幼儿园 校友助学金 助学名额 面谈 姜葱 退园 收条 07-19 月亮班 林大夫 船医 归汛号 童年':'')],
  ['thesis','宋老师','5月13日','你先顾家里，答辩的事我去说。','导师 论文 毕业 答辩 终稿 第13页 宋老师 表姐'],
  ['room','何小雨',S.flags.slips?'今天':'5月13日',S.flags.slips?'你还记得咱院发的那封实习手册的通报吗':'你的学士帽还在我柜子里，下周带给你哈','室友 同学 毕业照 何小雨 学士帽 衬衫 表姐 江澄 叠图对比 合照'+(S.flags.slips?' 实习手册 通报 原件 钥匙 领饭 签名':'')],
  ['aunt','姨妈',S.flags.record||S.flags.location?'今天':'4月19日',S.flags.record?(S.flags.replyPress?'陶记者那边我来联系。':'在学校等，别自己过去。'):S.flags.alerted?'我到了给你回电话。':S.flags.location?'车队那位师傅回电话了':'你有信儿就给我发这里。','阿姨 姨妈 家人 家属 外套 车站 定位图'+(S.flags.alerted?' 明汀幼儿园 二厂附幼':'')+(S.flags.record?' 陶敏 陶记者 洄津新闻':'')],
  ['jiang','江澄','4月7日','姐，醒了回我个电话','表姐 姐姐 澄姐 江澄 北堤 临2716 海禾 B6 夜班 兼职 签字 签领记录 派工单 领餐回单 塑料花 1600 向日葵 学士帽 毕业照']
 ]
 return family.sort((a,b)=>Number(!!chatUnread(b[0]))-Number(!!chatUnread(a[0]))||Number(b[2]==='今天')-Number(a[2]==='今天')||(S.flags.record?Number(b[0]==='aunt')-Number(a[0]==='aunt'):0))
}
function conversationList(id,search=''){
 const query=search.toLowerCase().replace(/\s/g,'')
 const rows=contacts().filter(([,name,,preview,tags])=>!query||(name+preview+tags).toLowerCase().replace(/\s/g,'').includes(query))
 return rows.map(([k,name,day,preview])=>`<a href="#chat/${k}" ${k===id?'aria-current="page"':''} class="${chatUnread(k)?'dm-new':''}">
 ${avatar(k)}<span><time>${day}</time><strong>${name}</strong><small>${preview}</small></span></a>`).join('')||'<small>没有找到相关聊天记录</small>'
}
function line(id,...parts){
 return `<div class="dm-row ${id==='me'?'dm-mine':''}">${avatar(id)}<div>${parts.map(x=>`<div class="dm-bubble">${x}</div>`).join('')}</div></div>`
}
const when=t=>`<div class="dm-when"><time>${t}</time></div>`
function jiang(){
 mark('jiang')
 return when('4 月 6 日　16:07')+
 line('jiang','外婆问你几号拍毕业照，非要我去给你捧花')+
 line('me','五月十一！你来我就把学士帽让你戴一会儿')+
 line('jiang','小气，我不光要戴我还要扔')+
 when('4 月 6 日　21:38')+
 line('jiang','沐沐，今晚我去海禾做个兼职，明早再去看外婆')+
 line('me','这么晚了，去干嘛啊')+
 line('jiang','听小孩说话，放两段，挑一段像真的','一晚上1600')+
 line('me','？？？','你可别被骗了')+
 when('4 月 6 日　21:43')+
 line('jiang','上车啦，坐了满满一车人','给你留个底。明天不给钱就拿这个堵他哈哈哈',
 `<section class="dm-paper"><small>北堤劳务服务处　／　工人留存</small><h3>夜班派工单</h3>
 <div>姓名　江澄　　　班车　<b>B6</b></div><div>用工单位　洄津海禾食品</div><div>录音试听　　1,600 元 / 晚</div><div>4 月 6 日　22:00 至次日 06:00</div></section>`,
 `<div class="dm-slip"><small>海禾后勤　B6 班车 · <b>领餐签字记录</b></small>${mealSlip()}</div>`)+
 when('4 月 6 日　21:48')+
 line('jiang','还有！！我窗台上那盆花是塑料的，别再浇了')+
 when('4 月 7 日　10:16')+line('me','姐，醒了回我个电话')
}
function lost(){
 return when('5 月 12 日　15:38')+
 line('me','妈，海禾后勤那个电话还是打不通','他们在我们学校招人，我也投了。万一能去面试呢，到时候当面问问那趟车开哪去了')+
 line('mom','你可别瞒着家里一个人去。')+
 when('5 月 14 日　21:07')+
 line('me','寻人启事我又改了一遍。你给姨妈看看。',`<section class="dm-paper dm-notice"><h3>寻人启事</h3>江澄，女，26 岁，洄津市人。4 月 6 日晚至北堤乘车做夜班临工后失去联系，最后一次与家人联系是当晚 21:48。<p>有线索烦请联系家属，感谢大家帮忙转发！</p></section>`)+
 line('mom','你姨说电话号码写她的就行。照片用第二张，第一张刘海都盖住眼睛了。','派出所那边登记了，回执在你姨那儿。','洄津新闻那篇<b>北堤夜班</b>的报道，你姨昨晚还在往下翻评论，看到两点多才睡。','妈知道你想回来帮忙。先别急着买票。')
}
function home(){
 mark('home')
 const request=S.flags.alerted&&!S.flags.auntLate
  ?line('mom','你姨刚打电话来，想听听你四岁那会儿说话的声音。你爸去翻录像带了。')
  :line('me','妈，家里还有我上幼儿园那会儿的录像吗？我想听听我小时候说话什么样')+
   line('mom','有啊，你爸那几年成天跟在你俩屁股后头拍。我让他找找。')
 return lost()+'<div id="dmToday"></div>'+when('今天　10:08')+request+when('今天　10:26')+
 line('mom','沐沐，找着你俩那盘老录像了。外婆家门口这段，还记得吗？','你爸在电视上放呢。我不会往手机上拷，给你录一段啊。',
 `<div class="dm-film"><img src="img/home.webp" alt="楼道里，姐姐俯身给妹妹系起红球鞋的鞋带"><span>2008. 06. 13</span></div>`)+
 line('mom',tape('home'))+
 line('mom',
 '找带子的时候把你那本相册也翻出来了。你看，你入园照后头还夹着这张纸呢。',
 `<section class="dm-paper"><small>明汀幼儿园　／　幼儿家长留存</small><h3>退园结算收条</h3><div>幼儿姓名　沈沐清</div><div>班级　月亮班　　2008 年 6 月 12 日</div><div>已退清当月伙食费　￥68.00</div><div>家庭面谈档案号　<b>07-19</b></div></section>`)+
 line('me','妈，明汀学费那么贵，咱家那会儿怎么上得起啊')+
 line('mom','明汀幼儿园那年就两个校友助学金名额，你占了一个。收到信那天，楼上陈阿姨还拎了一兜苹果来道喜呢。','我跟你爸是分开进去面谈的。回家一对，两边都问了半天你姐的事。')+
 line('me','那后来怎么又给我退了？')+
 line('mom','你那阵子天天说床底下有人学你讲话。','给你体检的林大夫，以前在<b>归汛号</b>上当船医。他把你爸拉到一边，说趁孩子还认得家里人，赶紧转走。','我还拿不定主意，过了两天老师又叫我去了一趟。')+
 line('me','老师跟你说什么了？')+
 line('mom','没说什么，放了一段你上课的录音。听完我就去退钱了。','那盘带子的编号就写在收条上。我一直没敢再听。')
}
function thesis(){
 return when('5 月 13 日　18:26')+
 line('me','宋老师，目录和页码重新排过了，终稿发您邮箱了。')+
 line('thesis','收到了。第13页右边那一列，合计数再算一下。表下面补一行数据来源。','上次你说表姐没回家，人找到了吗？')+
 line('me','还没。她最后那晚是去海禾打零工。我投了他们家的行政岗，想趁面试当面问问。','要是周五还在洄津，我能换一组答辩吗？')+
 line('thesis','可以。车票先别急着改。','你先顾家里，答辩的事我去说。')
}
function room(){
 let log=when('5 月 11 日　12:09')+
 line('room','拍完毕业照了！！！','还好穿了你那件衬衫，我那件白的都透了')+
 line('me','等我回学校你记得还啊')+
 line('room','知道了知道了','刚才在南门碰见花店老板娘，她问江澄订的那束向日葵今天还来不来拿')+
 line('me','……她都订好了啊','我姐还说那天要来抢我帽子戴')+
 line('room','花我拿回来啦，放你桌上了，借你水杯用用')+
 when('5 月 13 日　16:40')+
 line('me','群里那两张大合照，哪张是修过的啊')+
 line('room','我刚用叠图对比把两张摞一块儿看了半天','第二张！咱俩后面那辆电动车没了哈哈哈','对了，你的学士帽还在我柜子里，下周带给你哈')
 if(S.flags.slips){
  S.seen.slips=true
  save()
  log+='<div id="dmToday"></div>'+when('今天')+
   line('me','小雨，前两天你比毕业照用的那个网站叫什么来着','我刚看到一张我姐领钥匙的单子，上面写的上周五')+
   line('room','上周五？？你姐回来了？')+
   line('me','没啊。可上面有她的签名，跟四月领饭那张连歪都歪得一样')+
   line('room','叫<b>叠图对比</b>，我上回用的就是这个','两张原件你先存好啊，别回头又打不开了','你还记得咱院发的那封<b>实习手册</b>的通报吗')
 }
 return log
}
function pin(){
 return `<div class="dm-pin"><b>北堤东端旧水听站</b><span>302 台　西翼 4 号听音间</span>
 <svg viewBox="0 0 260 79" aria-label="定位图，旧水听站在红灯桩正西，双杨树南边" role="img">
 <path fill="#ecebe2" d="M0 0h260v79H0z"/><path d="M0 77 260 17v62H0Z" fill="#c0e1ef"/>
 <path d="M-20 4 47 79M70 0 99 65M0 66 260 5" stroke="white" stroke-width="7" fill="none"/>
 <path d="m0 75 260-60" stroke="#d6cbbd" stroke-width="4"/>
 <path d="M129 39C93 -4 165 -4 129 39" fill="#d64a31"/><circle cx="129" cy="21" r="5" fill="#fff"/>
 <circle cx="215" cy="38" r="3" fill="#e64f4f"/><text x="224" y="41" fill="#44667b" font-size="10">红灯桩</text>
 <text x="59" y="31" fill="#40675e" font-size="10">旧水听站</text></svg></div>`
}
const sentSome=()=>!!S.submitted?.length
function aunt(){
 let log=when('4 月 19 日　22:15')+line('aunt','沐沐，藏蓝的外套找着了，挂厨房门后头呢。那天她穿的应该是灰的，这个别写死。')+
 line('me','好。姨妈你早点睡吧，明天我再打给你')+line('aunt','明儿再去车站一趟。手机我都开着，还是没响。你有信儿就给我发这里。')
 if(S.flags.location){
   S.seen.auntSite=true
   log+='<div id="dmToday"></div>'+when('今天')+line('aunt','车队那位师傅回电话了。','他说他只管把人放在北堤路口，后面往哪儿走，他也不知道。')
 }
 if(S.flags.alerted){
   log+='<div id="dmPin"></div>'+line('me','姨，找到地方了，北堤旧站西翼。麻烦你把这个给办案的民警。',pin())+
    line('aunt','转给他了，我们正往那边去。','等一下，这楼我去过啊。你妈上晚班的时候我去接过你，靠楼梯那排窗户，午睡起来你老趴那儿看我来了没。')+
    line('me','那是我幼儿园？海禾让我去领这间屋的钥匙。')+
    line('aunt','嗯，<b>明汀幼儿园</b>。以前叫二厂附幼。','你姐去上班前给我听过一小段试工的录音，还问我，像不像沐沐四岁那会儿？','我当时光顾着做饭了……')+
    line('me','明汀怎么会把我的录音给他们？')+
    line('aunt',S.flags.auntLate?'你妈也跟我说起当年退园的事了。':'我问问你妈，家里还有没有你四岁那年的录像。我想再听听，跟你姐放的那段比一比。','你别自己跑过来，我到了给你回电话。')
 }
 if(S.flags.record){
   S.seen.auntWork=true
   log+='<div id="dmWork"></div>'+when('今天　11:02')+
   line('aunt','沐沐，你方便说话吗？','洄津新闻的<b>陶敏</b>刚来电话，想核实你姐那晚的事。她说单子、录音和定位图，最好都打个包发她邮箱。','她邮箱是 tao@newsdesk.example','我没替你答应。要不要给她做报道，你自己拿主意。','在学校等，别自己过去。')
   if(S.flags.replyPress)log+=line('me','陶记者那边我来联系。')
 }
 save()
 return log
}
function actions(){
 if(S.flags.complete)return ''
 if(S.flags.location&&!S.flags.alerted)return `<div class="dm-action"><span>${ic('MapPinned')} 北堤旧站西翼 · 定位图</span><button type="button" data-share-location>发送位置</button></div>`
 if(!S.flags.record||!S.flags.alerted||S.flags.replyPress)return ''
 return `<div class="dm-action" id="dmReply"><button type="button" data-reply-choice="press">陶记者那边我来联系。</button><button type="button" data-reply-choice="wait">${sentSome()?'让她别报道了，剩下的我不发了。':'先不给媒体了，等警方消息。'}</button></div>`
}
window.chatPage=p=>{
 const id=p.split('/')[1]||''
 const thread=contacts().find(([k])=>k===id)
 const messages=thread?({jiang,mom:S.flags.grad?home:lost,aunt,room,thesis})[id]():''
 return `<div class="dm-shell ${thread?'dm-open':'dm-list'}">
 <aside class="dm-side"><div class="dm-find">${ic('Search')}<input type="search" autocomplete="off" placeholder="搜索" aria-label="搜索聊天记录" data-chat-find="${id}"></div>
 <nav class="dm-contacts" aria-label="聊天">${conversationList(id)}</nav></aside>
 ${thread?`<section class="dm-thread"><header><a href="#chat" aria-label="返回会话列表">${ic('ChevronLeft')}</a>${thread[1]}</header>
 <div class="dm-scroll" tabindex="0" aria-label="聊天记录"><div class="dm-log">${messages}</div></div>${id==='aunt'?actions():''}</section>`:'<section class="dm-empty">'+ic('Users')+'</section>'}</div>`
}
document.addEventListener('input',e=>{
 if(e.target.matches('[data-chat-find]'))document.querySelector('.dm-contacts').innerHTML=conversationList(e.target.dataset.chatFind,e.target.value)
})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-share-location],[data-reply-choice],[data-cancel-reply],[data-send-reply]')
 if(!b||route!=='chat/aunt'||S.flags.complete)return
 if(b.hasAttribute('data-share-location')){
  if(!S.flags.location||S.flags.alerted)return
  if(S.flags.home)mark('auntLate')
  mark('alerted')
  render()
  const pinStart=$id('dmPin')
  if(pinStart){const log=document.querySelector('.dm-scroll');log.scrollTop+=pinStart.getBoundingClientRect().top-log.getBoundingClientRect().top}
  window.checkRescue()
  return
 }
 if(!S.flags.record||!S.flags.alerted)return
 const bar=$id('dmReply')
 if(!bar)return
 if(b.dataset.replyChoice){
  bar.innerHTML=`<span class="dm-preview">${esc(b.textContent)}</span><button type="button" data-cancel-reply>取消</button><button type="button" data-send-reply="${b.dataset.replyChoice}">发送</button>`
 }else if(b.hasAttribute('data-cancel-reply'))bar.outerHTML=actions()
 else if(b.dataset.sendReply==='wait'){S.declinedAfterMail=sentSome();mark('declined');save();go('end/wait')}
 else if(b.dataset.sendReply==='press'){mark('replyPress');render()}
})
document.addEventListener('page-ready',e=>{
 if(!e.detail.startsWith('chat/'))return
 const log=document.querySelector('.dm-scroll')
 if(!log)return
 const recent=$id('dmWork')||$id('dmToday')
 if(recent)log.scrollTop=recent.getBoundingClientRect().top-log.getBoundingClientRect().top
 else log.scrollTop=log.scrollHeight
})
})()
