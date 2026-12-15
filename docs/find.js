(()=>{
 'use strict'
 // A local index of the pages and documents available on this device.
 const index=[
 ['mail/offer','海禾食品人力资源部 · 行政管理岗录用通知书','2026-05-18　工作地点　洄津市北堤区','录用信 免面试 offer 校招 应聘 入职 邮件 邮箱 海禾食品股份有限公司 录取通知 工号 预入职工号 HH26184'],
 ['mail/doc-key','员工宿舍钥匙登记表','海禾食品　宿舍管理处　2026 年 5 月','钥匙 交接记录 领用 房间 宿舍 K17 钥匙登记表 附件'],
 ['chat/jiang','江澄','4 月 6 日　[图片] 夜班派工单','江澄 江 江澄聊天记录 沐沐 姐姐 表姐 澄姐 失联 夜班 海禾 临时工号2716 江2716 临2716 2716 表姐江澄 4月6日 派工单 B6 聊天 领餐回单 电子领餐 派工联 短期用工派工单 车上领餐 单子 车票 塑料花'],
 ['chat/mom','妈妈','先别急着买票。','母亲 妈 妈妈 聊天记录 妈妈的聊天记录 家里 家人 报案 寻人启事'],
 ['chat/room','何小雨','你的学士帽还在我柜子里，下周带给你哈','室友 同学 学士帽 衬衫 何小雨 小雨 毕业照 向日葵'],
 ['chat/thesis','宋老师','你先顾家里，答辩的事我去说。','宋老师 导师 指导老师 毕业论文 毕业答辩 论文 终稿'],
 ['hr/check','B6 班车 · 签字记录','海禾后勤　员工服务平台　4 月至 5 月','海禾后勤 B6班车 B6签字 B6班车领餐签字记录 领餐签字 领餐签字记录 B6领餐签字 B6夜班 签字记录 江澄签字 海禾食品 后勤 临2716 领餐 电子领餐回单 领餐回单 签领 签领单 后勤管理处 B6 B6线 B6接驳车 海禾后勤B6线随车供餐签领记录 签领记录 签字 异议 核对 签名 对照 B6接驳线 交接单'],
 ['compare','叠图对比','图像工具　两张图片叠加、对齐与比对','叠图对比 叠图 图片对比 照片对比 叠图对比工具 叠图比较 叠图工具 叠图比对 图像对比 图片叠加 叠加对比 比对工具 图像比对 签名比对 签名对比 签字比对 签字对比 比对签字 比对签名'],
 ['board/work','[急招] 北堤夜班，散班结 1600','当晚结　洄津站　潮水退了　04-06 发帖，05-17 更新','当晚结 当晚结平台 当晚结短工网 当晚结短工平台 当晚结北堤夜班 当天结 日结 招工 招聘 兼职 短工平台 海禾夜班 海禾临工 潮水退了 潮水退了北堤夜班 B60517 论坛 B6线 北堤听录 夜间听录 临工 听录音 1600 一千六'],
 ['archive/code','台号查询及数字电码表','洄津市海洋调查所　北堤站录音资料','KF26002 旧水听站台号表 录音机台号 台号表 洄津海洋声档馆台号表 洄津海洋声档馆 台站查询 台号查询 摩斯密码 摩尔斯电码 莫尔斯 摩斯电码 对照表 录音编号 水听站 声档馆'],
 ['atlas','北堤站区地图','洄津地图　北堤东端旧水听站','洄津地图北堤站区 北堤站区地图 北堤地图 北堤旧站地图 水听站地图 北堤水听站地图 北堤旧水听站地图 北堤东端旧水听站地图 302台 302号台 302台站 302 302旧址 302台旧址 水听站旧址 地图 北堤东端旧水听站 北堤旧站 红灯桩 杨树'],
 ['archive/plan','北堤旧站西翼 · 房屋移交图','洄津海洋声档馆　JB-12/017','北堤站西翼房屋移交图与改建图 北堤旧站西翼 旧水听站西翼 旧站平面图 旧站图纸 旧站西翼图纸 西翼平面图 西翼4号间 四号间 四号听音间 4号听音间 旧站房屋移交图 旧址图纸 西翼竣工图 月亮班午睡室 竣工图 JB12017 移交图 房屋图纸 图档 东堤西翼楼 东堤西翼楼图纸 平面图 图纸 站房 午睡室 西翼 K17 旧址'],
 ['team','海禾协作','洄津海禾食品股份有限公司　员工登录','海禾协作 海禾协作登录 海禾协作平台 海禾内部系统 内部系统 海禾协作账号 海禾内部 海禾会议 海禾协作工号 海禾员工登录 海禾食品员工登录 海禾食品员工管理系统 海禾员工管理系统 员工管理系统 内部会议 视频会议 协作平台 海禾员工系统 企业协作 会议签到 北堤夜班交接会 北堤交接组 HH26184 工号登录 海禾办公'],
 ['sea','海禾食品','洄津海禾食品股份有限公司　公司官网　www.haihe-food.cn','海禾 海禾食品 海禾官网 海禾食品官网 海禾食品公司官网 洄津海禾食品股份有限公司'],
 ['sea/register','海禾食品 · 新员工注册','洄津海禾食品股份有限公司　校园招聘','海禾食品新员工注册 海禾注册 海禾员工注册 海禾协作注册 账号注册 工号注册 注册'],
 ['sea/factory','生产与品控','海禾食品　生产基地','海禾生产 海禾工厂 海禾厂区 生产基地 品控 产线 检测 物流 留样 质量控制'],
 ['sea/service','业务合作','海禾食品　业务合作','海禾业务 经销 代工 食品加工 定制 商超 团餐 仓配 企业合作'],
 ['sea/news','新闻中心','海禾食品　公司动态','海禾新闻 海禾公告 海禾用工 夜班用工 用工说明 海禾动态'],
 ['sea/history','海禾食品 · 企业沿革','洄津海禾食品股份有限公司　北堤老厂资料','海禾 沿革 海禾沿革 海禾历史 海禾食品历史 海禾食品厂史 企业沿革 公司沿革 水产二厂厂史 北堤试验组 鱼糜加工试验组 海禾食品沿革 海禾食品企业沿革老厂资料 海禾食品股份有限公司 海禾企业沿革 海禾食品官网 海禾食品 水产二厂 二厂 老厂 海禾前身 海禾幼儿园 海禾厂史 厂史 北堤老厂 海禾二厂 老照片 公司历史 关于海禾 纸船'],
 ['sea/product','海禾食品 · 产品中心','海禾食品　海洋食品','海禾产品 海禾产品中心 蓝船 鱼油 鱼泥 鳕鱼蔬菜泥 海禾食品产品中心 鲜鱼蓉粥 南瓜鲈鱼泥 去刺鱼柳 鲅鱼丸 虾仁 冻鱼片 海鲜粥 金枪鱼罐头'],
 ['garden/admit','致远班秋季招生简章','明汀　招生办','家长面谈 家长面试 明汀幼儿园招生 致远班招生 明汀招生 幼儿园招生 校友助学金 助学名额 明汀幼儿园助学金 明汀助学金'],
 ['sea/team','海禾食品 · 管理团队','洄津海禾食品股份有限公司　公司简介','董事长 高管 海禾管理团队 汪海宁 周沛 陶润'],
 ['garden','洄津市明汀幼儿园','明汀幼儿园官网　原水产二厂附属幼儿园','幼儿园 明汀 明汀幼儿园 明汀幼儿园官网 二厂附幼 水产二厂附属幼儿园 二厂幼儿园 海禾幼儿园 二厂办的幼儿园 旧园 幼儿园官网'],
 ['garden/history','洄津市明汀幼儿园 · 历届','园所沿革　水产二厂附属幼儿园','明汀幼儿园 明汀幼儿园官网 明汀幼儿园历届 明汀幼儿园首届 历届 水产二厂附属幼儿园 二厂附幼 二厂办的幼儿园 二厂幼儿园 北堤幼儿园 以前的幼儿园 园庆 老照片 毕业生 致远班 实验班 厂办幼儿园 厂办园 市水产二厂附属幼儿园 水产二厂幼儿园 二厂附属幼儿园'],
 ['garden/album','1986 届毕业纪念照','明汀幼儿园　园藏照片','明汀幼儿园毕业照 1986年毕业照 1986届毕业照 明汀1986届 明汀首届 1986 首届 第一届 1986届 一九八六 毕业照 毕业照片 顾老师 明汀幼儿园顾老师'],
 ['paper/people','明汀校友 · 一张迟到四十年的毕业照','洄津新闻　2026 年 5 月 15 日　人物','明汀校友 明汀幼儿园校友专访 明汀校友的专访 明汀校友采访报道 明汀幼儿园校友采访 洄津新闻明汀校友专访 毕业照 四十年 顾老师 汪海宁 何清 高泽 林渊 5月15日 20260515'],
 ['paper/missing','去北堤上夜班后，三人先后失联','洄津新闻　2026 年 5 月 8 日　社会','洄津新闻 夜班 北堤夜班 北堤夜班的报道 洄津新闻北堤夜班 洄津新闻客户端 媒体 失踪 江澄失联 寻人 记者 临工 北堤失联 江澄失踪'],
 ['paper/notice','明汀幼儿园春季学期膳食供货单位公示','北堤区教育局　2026 年 2 月 26 日','BD-JY-2026-021 关于公布明汀幼儿园春季学期膳食供货单位的通知 明汀幼儿园供货单位 北堤区教育局明汀幼儿园春季学期膳食供货单位公示 膳食供货公示 明汀幼儿园供货公示 明汀幼儿园膳食供货公示 明汀幼儿园膳食供货单位公示 明汀幼儿园供应商名单 鱼泥 供应商 海禾供货 明汀幼儿园供应商 明汀幼儿园供货名单 明汀幼儿园供货 膳食供货 供货公示 供货 食堂 供餐 采购'],
 ['archive/grad','二厂附幼首届毕业典礼 · 现场录音','洄津海洋声档馆　1986 年 7 月 10 日','明汀幼儿园毕业典礼 明汀毕业典礼 1986毕业典礼 1986年毕业典礼 二厂附幼首届毕业典礼 毕业典礼录音 首届毕业典礼 录音 毕业典礼 典礼原带 1986年 附幼 毕业仪式 录音盒 双声道 池底 BD86007 声档馆'],
 ['archive/ship','“归汛”号 · 返航录音','洄津海洋声档馆　1981 年冰缘联测','GX81016 GX04 GX-04 四号样 冰下深海水样 样品交接单 归汛号冰缘联测 归汛号科考船 科考船归汛号 科考船 海洋调查船 归汛号返航录音 科考船返航录音 船医日记 归汛号船医 归汛号冰川 洄津市海洋调查所 北堤站西翼试验室 冰下水样 林大夫 林医生 返航带 船医 船员 回航 海洋调查所 录音 水听器 冰川'],
 ['archive/water','口述史 · 船上的水记','市海洋调查所　船员口述资料','SH91024 事务长罗燕船员名册里的水记 归汛号船员名册 船员名册 水记 归汛号水记 归汛号罗燕 二厂船队名册 罗燕 事务长罗燕 事务长 航海民俗 水字 名字 姓名登记 水印'],
 ['chat/aunt','姨妈','聊天记录','阿姨 姨妈 姨妈聊天记录 江澄家属 家属 定位 外套 家人'],
 ['mail/paper','洄津新闻 · 回复：北堤夜班人员失联的情况','陶敏　5 月 9 日','陶敏 陶记者 洄津新闻陶敏 洄津新闻的陶敏 陶敏记者 采访组 邮箱 联系方式 媒体 采访组 新闻客户端 tao@newsdesk.example'],
 ['team/batches','配料复核单','海禾协作　北堤夜班交接会 · 品控部','GX04 GX-04 料号GX04 四号样 W260512 深海提取物 深海添加物 深海添加剂 配料批号 追加配料 原料登记 配料复核 品控部配料复核单 北堤夜班交接会配料复核单 海禾配料复核单 5月配料复核单 批次复核单'],
 ['hr/records','沈沐清 · 家庭面谈档案 07-19','明汀幼儿园　2008 年 6 月 12 日','0719 家庭复评 复听批注 旧档 复评表 复评记录 家庭面谈表 档案号 录音 面谈室 家庭面谈档案号0719 童年档案 明汀幼儿园家庭面谈档案0719 面谈档案 沈沐清档案'],
 ['hr/sign','海禾员工报到系统 · 到岗预约','洄津海禾食品股份有限公司　人力资源部','海禾员工报到系统 海禾报到 入职系统 到岗预约 报到预约 现场交接']
 ]
 const clean=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
 function find(q){
   const raw=clean(q.replace(/^https?:\/\//i,''))
   const contact=raw.match(/^(?:微信|联系人)?(妈妈|母亲|何小雨|室友|宋老师|导师|姨妈|江澄|表姐|姐姐)(?:的)?(?:微信|聊天|消息|聊天记录|微信聊天记录|记录|信息|对话)$/)
   const term=contact?contact[1]:raw
   if(term.length===0)return []
   const year=/(1986|一九八六|首届|第[1一]届)/.test(term)&&!term.includes('典礼')&&!term.includes('校友')
   const photo=year&&(/^(?:(?:洄津市?)?(?:明汀|水产二厂|二厂)?(?:附幼|幼儿园|附属幼儿园)?(?:历届|毕业)?)(?:1986|一九八六|首届|第[一1]届)(?:届|年|毕业|照|片|纪念|合影|相册)*$/.test(term)||/^(?:明汀幼儿园|二厂附幼|水产二厂附属幼儿园)?(?:首届|第[一1]届)实验班$/.test(term))
   const mail=mailIndex().filter(([url])=>!index.some(item=>item[0]===url))
   const hits=index.concat(mail).map(([url,title,detail,terms])=>{
     if(!canVisit(url))return
     if(url==='sea/product')terms+=' '+window.hhCatalogueTerms
     if(url==='sea/register'&&!term.includes('注册'))return
     if(url==='team/batches'&&!/gx04|四号样|w260512|深海提取物|深海添加|配料|原料登记|复核单/.test(term))return
     if(url==='team'&&!/协作|登录|内部|会议|交接会|交接组|办公|hh26184|员工系统|员工管理/.test(term))return
     if(url==='team'&&/北堤夜班交接会|夜班交接会/.test(term))url='team/meetings'
     if(url==='hr/records'&&!/0719|家庭复评|复评表|复听批注|复评记录|家庭面谈表|面谈档案|童年档案|沈沐清档案|未结卷|旧档/.test(term))return
     if(url==='chat/room'&&S.flags.slips){
       detail='你还记得咱院发的那封实习手册的通报吗'
       terms+=' 何小雨发的工具 毕业照对比 小雨的消息'
     }
     if(url==='chat/mom'&&S.flags.grad){
       detail='沐沐，找着你俩那盘老录像了。'
       terms+=' 妈妈语音 家庭录像 妈妈录像 旧照片 妈妈照片 老照片 退园收条 童年 姜葱 外婆家门口'
     }
     if(url==='garden/album'&&!photo&&!term.includes('毕业照')&&!term.includes('毕业纪念照')&&!term.includes('顾老师'))return
     if(photo&&url==='garden/album')return {url,title,detail,score:200}
     const hay=[title,detail,...terms.split(' ')].map(clean).join(' ')
     const tokens=q.split(/[\s·，。、《》“”]+/).map(clean).filter(Boolean)
     const words=terms.split(' ').map(clean)
     let score=hay.includes(term)?80:tokens.every(t=>hay.includes(t))?70:0
     if(!score&&term.length>=3){
       // Allow ordinary phrases and omitted punctuation, but never match just one character.
       const covered=words.filter(w=>w.length>=2&&term.includes(w)).sort((a,b)=>b.length-a.length)
       let rest=term
       for(const w of covered)rest=rest.replace(w,'')
       rest=rest.replace(/搜索|官网|查询|公司|洄津市?|招聘|的/g,'')
       if(covered.length&&rest.length<2)score=56
     }
     if(!score)return
     if(clean(title)===term)score+=35
     if(url==='mail/practice'&&/实习手册|签名造假|伪造签名|实习通报/.test(term))score+=30
     if(url==='chat/jiang'&&/^临?2716$/.test(term))score+=25
     if(url==='hr/records'&&/0719/.test(term))score+=20
     if(url==='hr/check'&&term.includes('2716')&&term.includes('b6'))score+=25
     if(url==='chat/mom'&&term.startsWith('妈妈'))score+=25
     if(url==='hr/check'&&/^b6(线|班车)?$/.test(term))score+=35
     if(url==='mail/doc-key'&&term==='k17')score+=20
     if(url==='team/batches'&&/^(gx04|四号样)$/.test(term))score+=10
     if(url==='team'&&term==='hh26184')score+=18
     if(url==='sea'&&['海禾','海禾食品','海禾官网','海禾食品官网','洄津海禾食品股份有限公司'].includes(term))score+=28
     if(url==='garden'&&['幼儿园','明汀','明汀幼儿园','二厂附幼','水产二厂附属幼儿园','明汀幼儿园官网','二厂幼儿园'].includes(term))score+=45
     if(url==='garden/history'&&term.includes('历届'))score+=45
     if(url==='paper/missing'&&['洄津新闻','北堤夜班'].includes(term))score+=18
     if(url==='archive/water'&&term.includes('水记'))score+=32
     if(url==='archive/ship'&&['科考船','归汛','归汛号','船医','冰川','海洋调查船'].includes(term))score+=35
     if(url==='sea/history'&&['水产二厂','企业沿革','海禾历史','海禾企业沿革','海禾厂史'].includes(term))score+=35
     if(words.includes(term))score+=12
     if(clean(title).includes(term))score+=5
     if(url==='hr/records'&&!meetingUnlocked()){
       return {url:'team/records',title:'北堤交接组 · 家庭面谈档案 07-19',detail:'会议附件　北堤夜班交接会',score}
     }
     return {url,title,detail,score}
   }).filter(Boolean).sort((a,b)=>b.score-a.score)
   // Prefer a precise title or identifier to documents that only mention it.
   return hits.filter(x=>x.score>=hits[0].score-22).slice(0,3)
 }
 function lookup(){
   const input=$id('lookup').elements.query,box=$id('matches'),q=input.value.trim()
   if(!q){box.hidden=true;input.focus();return}
   const results=find(q)
   box.innerHTML=results.map(({url,title,detail})=>`<a href="#${url}"><small>${sites[tabOf(url)][0]}</small><b>${title}</b>${detail}</a>`).join('')||`<p>没有找到与“${esc(q)}”相关的结果。</p>`
   box.hidden=false
 }
 document.addEventListener('submit',e=>{
   if(e.target.id!=='lookup')return
   e.preventDefault();lookup()
 })
 document.addEventListener('input',e=>{if(e.target.form?.id==='lookup')$id('matches').hidden=true})
 document.addEventListener('click',e=>{if(!e.target.closest('#lookup')||e.target.closest('#matches a'))$id('matches').hidden=true})
 document.addEventListener('keydown',e=>{
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$id('drawer').open){
     e.preventDefault();$id('lookup').elements.query.select()
   }
   if(e.key==='Escape')$id('matches').hidden=true
   if(e.key==='ArrowDown'&&e.target.form?.id==='lookup'&&!$id('matches').hidden){e.preventDefault();$id('matches').querySelector('a')?.focus()}
 })
})()
