(()=>{
 'use strict'
 // A local index of the pages and documents available on this device.
 const index=[
 ['mail/offer','海禾食品人力资源部 · 行政管理岗录用通知书','2026-05-18　工作地点　洄津市北堤区','录用信 免面试 offer 校招 应聘 入职 邮件 邮箱 海禾食品股份有限公司 录取通知'],
 ['mail/doc-key','02　周转房钥匙交接单','住宿登记　北堤西翼　K-17','钥匙 交接记录 房间 宿舍 K17 附件02'],
 ['chat/jiang','江澄 · 4 月 6 日','[图片] 短期用工派工单　临 2716','江澄 江 沐沐 姐姐 表姐 澄姐 失联 夜班 焦然 北堤劳务服务处 夜间听录 临时工号2716 江2716 临2716 4月6日 派工单 B6 聊天 领餐回单'],
 ['chat/lost','妈妈 · 5 月 14 日','[图片] 寻人启事','母亲 妈妈 寻人启事 家人 失联 找人'],
 ['hr/check','北堤接驳车 · 签领记录','海禾后勤　B6 线随车供餐签领记录','海禾后勤 领餐 电子领餐回单 领餐回单 签领 签领单 后勤管理处 B6 签字 异议 核对 签名 对照 B6接驳线 2716 交接单'],
 ['board/work','[急招] 北堤夜班，散班结 1600','当晚结　洄津站　潮水退了　04-06 发帖，05-17 更新','当晚结 当天结 日结 招工 招聘 兼职 短工平台 论坛 B6线 北堤听录 夜间听录 临工 听录音 1600 一千六 海禾'],
 ['archive/code','台号查询及数字电码表','洄津市海洋调查所　北堤站录音资料','台号表 洄津海洋声档馆台号表 洄津海洋声档馆 台站查询 台号查询 摩斯密码 摩尔斯电码 莫尔斯 摩斯电码 对照表 B6_0517 录音编号 水听站 声档馆'],
 ['atlas','北堤站区地图','洄津地图　北堤东端旧水听站','洄津地图北堤站区 北堤站区地图 水听站地图 302台 302 地图 北堤东端旧水听站 北堤旧站 红灯桩 杨树'],
 ['archive/plan','北堤旧站西翼 · 房屋移交图','洄津海洋声档馆　JB-12/017','北堤站西翼房屋移交图 JB12017 移交图 房屋图纸 图档 东堤西翼楼 东堤西翼楼图纸 平面图 图纸 站房 午睡室 西翼 K17 旧址'],
 ['sea/history','海禾食品 · 企业沿革','洄津海禾食品股份有限公司　北堤老厂资料','海禾食品企业沿革老厂资料 海禾食品股份有限公司 海禾企业沿革 海禾食品官网 水产二厂 老照片 老厂 公司历史 关于海禾 纸船'],
 ['sea/team','海禾食品 · 管理团队','海禾食品　投资者关系','董事长 高管 海禾管理团队 汪海宁 周沛 陶润'],
 ['garden/history','洄津市明汀幼儿园 · 历届','园所沿革　水产二厂附属幼儿园','明汀幼儿园官网 明汀幼儿园历届 园庆 老照片 毕业生 致远班 实验班 厂办幼儿园 厂办园 市水产二厂附属幼儿园 水产二厂幼儿园 二厂附属幼儿园 二厂附幼'],
 ['garden/album','1986 届毕业纪念照','明汀幼儿园　园藏照片','明汀幼儿园 第一届 首届 1986届 一九八六 毕业照片'],
 ['paper/people','明汀校友 · 一张迟到四十年的毕业照','洄津新闻　2026 年 5 月 15 日　人物','明汀幼儿园校友专访 明汀校友的专访 明汀校友采访报道 明汀幼儿园校友采访 洄津新闻明汀校友专访 毕业照 四十年 1986届 汪海宁 何清 高泽 林渊 洄津新闻 5月15日 20260515'],
 ['paper/missing','去北堤上夜班后，三人先后失联','洄津新闻　2026 年 5 月 8 日　社会','夜班 北堤夜班 北堤夜班的报道 洄津新闻北堤夜班 洄津新闻客户端 媒体 失踪 江澄失联 寻人 记者 临工 海禾 B6'],
 ['paper/notice','明汀幼儿园春季学期膳食供货单位公示','北堤区教育局　2026 年 2 月 26 日','BD-JY-2026-021 鱼泥 供应商 供货公示 供货 食品 海禾 幼儿园 食堂 供餐'],
 ['archive/grad','二厂附幼首届毕业典礼 · 现场录音','洄津海洋声档馆　1986 年 7 月 10 日','明汀幼儿园毕业典礼 明汀毕业典礼 毕业典礼录音 毕业典礼 典礼原带 1986年 明汀幼儿园 附幼 毕业仪式 录音盒 双声道 池底 BD86007 声档馆'],
 ['chat/home','妈妈 · 5 月 18 日','[视频] 外婆家门口　[图片] 退园收条','妈妈 家庭录像 老录像 视频 小时候 老照片 姜葱 家里 退园收条 母亲 妈妈录像 沈沐清 童年 胶片'],
 ['archive/ship','“归汛”号 · 返航录音','洄津海洋声档馆　1981 年冰缘联测','归汛号科考船 归汛号返航录音 林大夫 林医生 返航带 船医 船员 回航 海洋调查所 录音 水听器 冰川'],
 ['archive/water','口述史 · 船上的水记','市海洋调查所　船员口述资料','事务长罗燕船员名册里的水记 船员名册 水记 罗燕 事务长罗燕 事务长 航海民俗 水记 水字 名字 姓名登记 水印'],
 ['mail/doc-file','01　行政岗待移交材料','海禾食品　内部附件','移交档案 材料 交接材料 附件一 附件01 水记 行政管理岗 家庭记录 0719 旧档'],
 ['chat/aunt','姨妈','聊天记录','阿姨 姨妈 江澄妈妈 家属 定位 外套 家人'],
 ['mail/paper','洄津新闻 · 回复：北堤夜班人员失联的情况','陶敏　5 月 9 日','陶敏 陶记者 联系方式 媒体 采访组 新闻客户端 tao@newsdesk.example'],
 ['hr/sign','海禾员工报到系统 · 到岗预约','洄津海禾食品股份有限公司　人力资源部','海禾员工报到系统 海禾报到 入职系统 到岗预约 报到预约 现场交接']
 ]
 const clean=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
 function find(q){
   const term=clean(q)
   if(term.length===0)return []
   if(S.flags.gardenHistory){
     const year=term.match(/(?:^|明汀|幼儿园|毕业|历届)(1986|一九八六|首届|第[1一]届)(?:届|年|毕业|照片|班|$)/)
     if(year)openClassYear(year[1])
     else if(/(?:19|20)\d{2}届/.test(term))return []
   }
   const target=trailSteps[nextIndex()]?.[0]
   const mail=mailIndex().filter(([url])=>!index.some(item=>item[0]===url))
   return index.concat(mail).map(([url,title,detail,terms])=>{
     if(!canVisit(url)||url==='mail/doc-key'&&!S.flags.key||url==='paper/notice'&&!S.flags.history)return
     const hay=clean(title+detail+terms)
     const tokens=q.split(/[\s·，。、《》“”]+/).map(clean).filter(Boolean)
     const words=terms.split(' ').map(clean)
     let score=hay.includes(term)?80:tokens.every(t=>hay.includes(t))?70:0
     if(!score&&term.length>=3){
       // Allow ordinary phrases and omitted punctuation, but never match just one character.
       const covered=words.filter(w=>w.length>=2&&term.includes(w)).sort((a,b)=>b.length-a.length)
       let rest=term.replace(/搜索|官网|查询|公司|洄津市?|招聘|的/g,'')
       for(const w of covered)rest=rest.replace(w,'')
       if(covered.length&&rest.length<2)score=56
     }
     if(!score)return
     if(target===url)score+=40
     if(words.includes(term))score+=12
     if(clean(title).includes(term))score+=5
     return {url,title,detail,score}
   }).filter(Boolean).sort((a,b)=>b.score-a.score).slice(0,3)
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
