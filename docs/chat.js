(()=>{
'use strict'
// Each profile picture is a small, local illustration.
const portraits={
 jiang:'<path fill="#84bfbd" d="M0 0h48v48H0z"/><circle cx="38" cy="9" r="5" fill="#fff2ba"/><path fill="#fffaf0" d="M6 48q-5-11 2-21L8 9l12 9h9l9-8 2 16q9 10 2 22Z"/><path fill="#ac683c" d="M8 9l12 9c0 6-5 10-12 9Zm22 9 8-8 2 16q-8 1-10-8Z"/><g stroke="#574735" fill="none" stroke-width="2" stroke-linecap="round"><path d="M16 30v2m15-2v2M19 37q3 3 5 0 3 3 5 0"/></g><path fill="#e48774" d="M21 34h6l-3 3Z"/>',
 lost:'<path fill="#ffe1c6" d="M0 0h48v48H0z"/><path fill="#537f62" d="M9 48Q26 21 38 18 21 32 14 48Zm6-9Q0 36 0 24q16 0 15 15Zm1 3q16-20 32-10-9 17-32 10Z"/><g fill="#dc685e"><circle cx="18" cy="12" r="8"/><circle cx="28" cy="10" r="8"/><circle cx="35" cy="19" r="8"/><circle cx="26" cy="24" r="8"/><circle cx="16" cy="22" r="8"/></g><circle cx="25" cy="17" r="6" fill="#ffdb69"/>',
 aunt:'<path fill="#ceebef" d="M0 0h48v48H0z"/><circle cx="29" cy="14" r="7" fill="#ffaf67"/><path fill="#74a6a0" d="m0 23 9-8 16 12 17-10 6 3v28H0Z"/><path fill="#f8d795" d="M0 38q20 1 48-15v25H0Z"/><path fill="#417863" d="M0 41q36 1 48-10v17H0Z"/><path fill="#fff6eb" d="M10 27h12v9H10z"/><path fill="#a65f42" d="M7 28l9-7 9 7Zm7 3h4v5h-4z"/>',
 me:'<path fill="#314665" d="M0 0h48v48H0z"/><circle fill="#fff6c8" cx="22" cy="20" r="10"/><path fill="#1a2d44" d="m0 23 18 9 30-8v24H0Z"/><path fill="#779bb3" d="M0 32h48v16H0z"/><path fill="none" stroke="#c9decd" d="M17 33h10m-15 4h12m-6 4h12m-16 3h9M6 7h2m25 5h2m5-7h1"/>'
}
const avatar=id=>`<svg aria-hidden="true" class="dm-avatar" viewBox="0 0 48 48">${portraits[id]}</svg>`
const older=()=>S.flags['hear-grad-1']||S.flags.home
function contacts(){
 const family=[
  ['jiang','江澄','4月7日','姐，醒了回我个电话','表姐 澄姐 北堤 临2716 海禾 B6 夜班 派工单 车上领餐回单 塑料'],
  ['lost','妈妈','5月14日','先别急着买票。','沐沐 家人 寻人启事 报案 江澄 海禾 应聘 照片 失联'],
  ['aunt','姨妈',S.flags.record?'今天':'4月19日',S.flags.alerted?'在学校等，别自己过去！':S.flags.record?'沐沐，你方便说话吗？':'你有信儿就给我发这里。','外套 车站 家属 定位图']
 ]
 if(older())family.push(['home','妈妈','今天','[录像] 外婆家门口','小时候 退园 旧照片 录像 童年 2008 明汀 月亮班 收条'])
 return family.filter(([k])=>k!=='jiang'||canVisit('chat/jiang'))
}
function conversationList(id,search=''){
 const query=search.toLowerCase().replace(/\s/g,'')
 const rows=contacts().filter(([k,...fields])=>query?fields.join('').toLowerCase().replace(/\s/g,'').includes(query):(older()?k!=='lost':k!=='home'))
 return rows.map(([k,name,day,preview])=>`<a href="#chat/${k}" ${k===id||(!query&&id==='lost'&&k==='home')?'aria-current="page"':''}>
 ${avatar(k==='home'?'lost':k)}<span><time>${day}</time><strong>${name}${k==='home'?' · 录像':''}</strong><small>${preview}</small></span></a>`).join('')||'<small>没有找到相关聊天记录</small>'
}
function line(id,...parts){
 return `<div class="dm-row ${id==='me'?'dm-mine':''}">${avatar(id)}<div>${parts.map(x=>`<div class="dm-bubble">${x}</div>`).join('')}</div></div>`
}
const when=t=>`<div class="dm-when"><time>${t}</time></div>`
function jiang(){
 mark('jiang')
 return when('4 月 6 日　21:43')+
 line('jiang','沐沐，我上车了。天亮就下班，不用等我','派工群明早就解散了，帮我存一下。明天不给钱我就拿这个去堵他哈哈哈哈',
 `<section class="dm-paper"><small>北堤劳务服务处　／　派工联</small><h3>短期用工派工单</h3>
 <div>姓名　江澄　　　工号　临 2716</div><div>接驳线　<b>B6</b>　　 4 月 6 日　21:40</div><div>用工单位　洄津海禾食品股份有限公司</div><div>工种　夜间听录　　联系人　焦然</div></section>`,
 `<div class="dm-slip"><small>海禾后勤　B6 线随车供餐签领记录</small>${mealSlip()}</div>`)+
 line('me','你真去了啊？一晚一千六那个？')+
 when('4 月 6 日　21:48')+
 line('jiang','对啊，坐那儿听小孩说话，听一句记一句，散班就结','还有！！我窗台上那盆花是塑料的，别再浇了')+
 when('4 月 7 日　10:16')+line('me','姐，醒了回我个电话')
}
function lost(){
 return when('5 月 12 日　15:38')+
 line('me','妈，海禾后勤那个电话还是打不通','他们在我们学校招人，我也投了。万一能去面试呢，到时候当面问问那趟车开哪去了')+
 line('lost','你可别瞒着家里一个人去。')+
 when('5 月 14 日　21:07')+
 line('me','寻人启事我又改了一遍。你给姨妈看看。',`<section class="dm-paper dm-notice"><h3>寻人启事</h3>江澄，女，26 岁，洄津市人。4 月 6 日晚至北堤乘车做夜班临工后失去联系，最后一次与家人联系是当晚 21:48。<p>有线索烦请联系家属，感谢大家帮忙转发！</p></section>`)+
 line('lost','你姨说电话号码写她的就行。照片用第二张，第一张刘海都盖住眼睛了。','派出所那边登记了，回执在你姨那儿。','洄津新闻那篇北堤夜班的报道，你姨昨晚还在往下翻评论，看到两点多才睡。','妈知道你想回来帮忙。先别急着买票。')
}
function home(){
 mark('home')
 return lost()+when('今天　10:26')+
 line('lost','沐沐，我跟你姨在翻老相册，翻到这个了。你俩在外婆家门口。','她小时候可疼你了，自己的鞋都没穿好，先蹲下来管你。',
 `<div class="dm-film"><img src="img/home.webp" alt="楼道里，姐姐俯身给妹妹系起红球鞋的鞋带"><span>2008. 06. 13</span></div>${tape('home')}`,
 '还有张收条，在相册里夹了十几年了。当年咱家拿了助学名额，楼上还特意拎了水果来道喜。后来退得急，跟谁都没说。',
 `<section class="dm-paper"><small>明汀幼儿园　／　幼儿家长留存</small><h3>退园结算收条</h3><div>幼儿姓名　沈沐清</div><div>入园时间　2007 年 9 月　　月亮班</div><div>退园时间　2008 年 6 月　　监护人申请</div><div>备注　致远班助学名额退回，胸针未发放。</div></section>`)+
 line('me','你那时怎么突然不让我上了？')+
 line('lost','那年你天天说床底下有人学你讲话。找园里说了好几回，来来回回就叫我听带子。','负责体检的林大夫还记得吧？以前是“归汛”号上的船医。他私下跟你爸说，趁孩子还认得家里人，赶紧转走。')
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
function aunt(){
 const jacket=when('4 月 19 日　22:15')+line('aunt','沐沐，藏蓝的外套找着了，挂厨房门后头呢。那天她穿的应该是灰的，这个别写死。')+
 line('me','好。姨妈你早点睡吧，明天我再打给你')+line('aunt','明儿再去车站一趟。手机我都开着，还是没响。你有信儿就给我发这里。')
 if(!S.flags.alerted)return jacket+(S.flags.record?when('今天')+line('aunt','沐沐，你方便说话吗？','我跟那家姓许的又去车站了，师傅说那车不在站里停。'):'')
 return jacket+when('今天')+line('aunt','沐沐，你方便说话吗？')+line('me','姨妈，我找到澄姐那天去上班的地方了。你把图给办案的人看一下。',pin())+
 line('aunt','收到了，图交给他们了。','洄津新闻的陶敏刚给我打过电话。你姐那几张单子，你还存着吧？她说照片原图和录音发邮件，微信传过去怕压了。','她邮箱是 tao@newsdesk.example','在学校等，别自己过去！')
}
window.chatPage=p=>{
 let id=p.split('/')[1]
 if(id==='lost'&&older())id='home'
 const thread=contacts().find(([k])=>k===id)||contacts()[0]
 id=thread[0]
 const messages=({jiang,lost,home,aunt})[id]()
 let action=''
 if(id==='aunt'&&S.flags.record){
  S.seen.auntNotice=true;save()
  action=S.flags.alerted?`<div class="dm-action"><button type="button" data-wait-reply>回复　“好，我等你消息。” ${ic('Send')}</button></div>`:
  `<div class="dm-action"><span>${ic('MapPinned')} 旧站定位图</span><button type="button" data-share-location>将定位图发给姨妈</button></div>`
 }
 return `<div class="dm-shell">
 <aside class="dm-side"><div class="dm-find">${ic('Search')}<input type="search" autocomplete="off" placeholder="搜索聊天记录" aria-label="搜索聊天记录" data-chat-find="${id}"></div>
 <nav class="dm-contacts" aria-label="家人">${conversationList(id)}</nav></aside>
 <section class="dm-thread"><header>${thread[1]}<span>${ic('History')} 聊天记录</span></header>
 <div class="dm-scroll" tabindex="0" aria-label="${thread[1]}的聊天记录"><div class="dm-log">${messages}</div></div>${action}</section></div>`
}
document.addEventListener('input',e=>{
 if(e.target.matches('[data-chat-find]'))document.querySelector('.dm-contacts').innerHTML=conversationList(e.target.dataset.chatFind,e.target.value)
})
document.addEventListener('click',e=>{
 if(e.target.closest('[data-wait-reply]')&&S.flags.alerted){go('end/wait');return}
 if(!e.target.closest('[data-share-location]')||!S.flags.record||S.flags.alerted)return
 mark('alerted')
 render()
 window.checkRescue()
})
document.addEventListener('page-ready',e=>{
 if(e.detail==='chat/home'){
  const log=document.querySelector('.dm-scroll'),today=log?.querySelectorAll('.dm-when')[2]
  if(today)log.scrollTop=today.offsetTop-log.firstElementChild.offsetTop
 }
 if(e.detail==='chat/aunt'&&S.flags.alerted){
  const log=document.querySelector('.dm-scroll')
  if(log)log.scrollTop=log.scrollHeight
 }
})
})()
