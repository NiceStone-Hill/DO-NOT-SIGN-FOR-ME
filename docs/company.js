(()=>{
'use strict'
const F=k=>S.flags[k]
window.hhIcon=()=>`<svg aria-hidden="true" viewBox="0 0 60 48" fill="currentColor"><path d="M3 27C10 12 22 6 41 5c-11 5-16 11-18 17C32 11 44 9 55 10c-13 4-21 10-25 18C19 21 12 23 3 27Z"/><path d="M1 31c21-15 37 13 57-7-12 26-38-1-57 7Zm6 5c20-6 28 11 44-1-11 17-30 0-44 1Z"/></svg>`
const seaNav=[
 ['sea','首页'],['sea/history','企业沿革'],['sea/product','产品中心'],['sea/factory','生产与品控'],
 ['sea/news','新闻中心'],['sea/team','管理团队'],['sea/service','业务合作']
]
const identities=[
 ['汪海宁','董事长','主持董事会工作，兼任洄津市明汀教育基金理事。','2003 年进入海禾食品，先后在原料采购部、营养研究室任职，曾任营养研究室主任、公司副总经理。2018 年起任董事长。'],
 ['陶润','总经理','负责公司日常经营，分管供应链管理与团餐事业部。','历任北堤冷库调度主管、供应部经理。2012 年起参与老厂西翼和职工公寓改造，后任公司副总经理。2021 年起任总经理。'],
 ['周沛','副总经理','分管生产、品控和技术工作，负责留样管理。','历任罐藏车间工艺员、品控部经理、生产技术部部长。2019 年起任副总经理，兼任市海洋调查所声像资料保护项目企业联络人。']
]
const catalogue=[
 // 货号、品名、系列、单件规格、装箱规格、供货渠道
 ['HY-060','海禾深海鱼油','海洋营养','60 粒 / 瓶','24 瓶 / 箱','商超、电商'],
 ['YN-080','鳕鱼蔬菜泥','鱼泥','80 克 / 罐','12 罐 / 箱','园所、商超'],
 ['YZ-220','长者鲜鱼蓉粥','粥品','220 克 / 盒','12 盒 / 箱','助餐点、养老机构'],
 ['HY-090','海禾深海鱼油家庭装','海洋营养','90 粒 / 瓶','18 瓶 / 箱','商超、电商'],
 ['YN-085','南瓜鲈鱼泥','鱼泥','85 克 / 罐','12 罐 / 箱','商超、电商'],
 ['YN-180','原味鳕鱼泥','鱼泥','180 克 / 袋','20 袋 / 箱','团餐'],
 ['YZ-280','香菇海鲜粥','粥品','280 克 / 碗','12 碗 / 箱','便利店、商超'],
 ['YZ-500','小米鱼蓉粥','粥品','500 克 / 袋','12 袋 / 箱','团餐、助餐点'],
 ['GT-142','水浸金枪鱼罐头','水产罐头','142 克 / 罐','24 罐 / 箱','商超、电商'],
 ['GT-227','茄汁鲭鱼罐头','水产罐头','227 克 / 罐','24 罐 / 箱','商超、便利店'],
 ['GT-850','油浸金枪鱼碎','水产罐头','850 克 / 罐','6 罐 / 箱','烘焙、餐饮'],
 ['SD-300','单冻虾仁','速冻水产','300 克 / 袋','20 袋 / 箱','商超、电商'],
 ['SD-450','鲅鱼丸','速冻水产','450 克 / 袋','20 袋 / 箱','商超、餐饮'],
 ['SD-500','去刺鱼柳','速冻水产','500 克 / 袋','20 袋 / 箱','园所、团餐'],
 ['SD-1000','免浆冻鱼片','速冻水产','1 千克 / 袋','10 袋 / 箱','连锁餐饮']
]
window.hhCatalogueTerms=catalogue.map(row=>row.slice(0,3).join(' ')).join(' ')
const productInfo=[
 ['以小型海鱼为原料，采用深色瓶身和铝箔封口。','鱼油、明胶、甘油、水、混合生育酚','1 克 × 60 粒，棕色瓶装','24 个月，避光存放'],
 ['将去刺鳕鱼肉与马铃薯、胡萝卜一起打成细泥，小罐分装。','水、鳕鱼肉、马铃薯、胡萝卜','80 克，玻璃罐旋盖装','12 个月，常温存放'],
 ['粳米熬粥，加入切碎的鱼肉。每盒单独封装，另有助餐点用的大包装粥品。','水、粳米、鲈鱼肉、姜汁、食用盐','220 克，易揭盖盒装','9 个月，常温存放']
]
const announcements=[
 ['2026-05-15','物流通知','北堤厂区调整冷藏车进场时间','5 月 20 日起，北堤厂区二号门的进货时段调整为上午 6 时到 10 时。到货车辆请从临港大道进场，空周转箱仍交西侧回收点。成品提货时间不变。'],
 ['2026-05-09','公司公告','关于北堤厂区夜班用工有关情况的说明','5 月 8 日，洄津新闻向我公司询问北堤夜班临时用工及车辆接送情况。经核实，相关业务由外包单位承接。公司已将掌握的用工和车辆登记情况向有关部门反映，并于今日向采访组作出书面回复。'],
 ['2026-04-21','产品信息','鲜鱼蓉粥外箱换版，原有货号不变','应社区助餐点的建议，220 克装鲜鱼蓉粥的箱侧增印了品名和装箱数。首批新箱已于 4 月 18 日出库。新旧包装将同时供应一段时间，内盒、规格和订货编号均未调整。'],
 ['2026-03-26','厂区动态','北堤冷库完成二号月台改造','3 月 25 日上午，第一车去刺鱼柳从新月台装车。改造后，车辆可直接对接库门，货物从库内转到车厢不再经过露天货场。施工期间借用的一号月台恢复原有安排。'],
 ['2026-02-28','业务通知','春季园所供货恢复按周排单','春季学期开学前，团餐事业部已与各园核对送货地址和验收人员。3 月 2 日起恢复按周排单。小罐鱼泥分园装箱，整箱封签，退换货随次日配送车辆带回。'],
 ['2026-01-16','厂区动态','海禾职工食堂留住老师傅的鲅鱼丸','食堂这周多了道鲅鱼丸汤。做了三十多年鱼丸的梁师傅今年退休，临走前专门抽了个下午，把挑鱼、刮肉和搅馅的手艺教给两个徒弟。老职工说，还是刚出锅的那一碗最像二厂的味道。']
]
function title(zh,en){
 return `<div class="hhTitle"><h2>${zh}</h2><span>${en}</span></div>`
}
function newsRows(count=announcements.length){
 return `<div class="hhNews">${announcements.slice(0,count).map(([date,type,name,body])=>
  `<details><summary><time>${date}</time><span>${type}</span><strong>${name}</strong></summary><p>${body}</p></details>`
 ).join('')}</div>`
}
function foodImage(i){
 const label=i===0?`<div class="hhOilLabel">${hhIcon()}<span>海禾食品</span><b>深海鱼油</b><small>FISH OIL</small><em>60 粒装</em></div>`:''
 return `<div class="foodImg" role="img" aria-label="${catalogue[i][1]}" style="background-position:${i*50}% center">${label}</div>`
}
function selection(){
 return `<div class="hhGrid">${productInfo.map(([desc,ingredients,pack,storage],i)=>{
   const [sku,name,group,size,carton,channel]=catalogue[i]
   return `<article>${foodImage(i)}<h3>${name}</h3><small>${group}　／　${size}</small><p>${desc}</p>
     <details class="hhSpecs"><summary>产品规格</summary><dl>${[['货号',sku],['配料',ingredients],['包装',pack],['装箱',carton],['保质期',storage],['渠道',channel]].map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></details>
    </article>`
  }).join('')}</div>`
}
function products(){
 const series=Array.from(new Set(catalogue.map(row=>row[2])))
 return `${selection()}
 <section class="hhProducts"><h2>供货目录</h2>
 <form class="hhFilter" id="hhFilter" role="search">
  <select name="series" aria-label="产品系列"><option value="">全部系列</option>${series.map(k=>`<option>${k}</option>`).join('')}</select>
  <input name="keyword" type="search" aria-label="品名或货号" placeholder="品名或货号" maxlength="36" autocomplete="off"><button>查询</button>
 </form>
 <table class="hhCatalog"><thead><tr><th>货号</th><th>产品名称</th><th>单件规格</th><th>装箱规格</th><th>供货渠道</th></tr></thead>
 <tbody>${catalogue.map(([sku,name,,size,carton,channel])=>`<tr><td>${sku}</td><td>${name}</td><td>${size}</td><td>${carton}</td><td>${channel}</td></tr>`).join('')}</tbody></table>
 <p class="hhEmpty" role="status" hidden>未找到符合条件的产品。</p>
 <p class="hhCaption">以上为常备规格，产品配料和保质期以实物标签为准。团餐定制品按合同约定供货。</p>
 <h3>园所专供装</h3>
 <p>鳕鱼蔬菜泥另有幼儿园订制装，瓶盖印有蓝色纸船，按园所分别登记批次。蓝船标包装不进入零售渠道。</p>
 <p class="hhCaption">供货备案　北堤区教育局　BD-JY-2026-021</p>
 </section>`
}
function filterProducts(form){
 const query=form.elements.keyword.value.toLowerCase().replace(/[\s-]/g,'')
 const group=form.elements.series.value
 let matches=0
 const rows=document.querySelectorAll('.hhCatalog tbody tr')
 rows.forEach((row,i)=>{
  const [sku,name,category]=catalogue[i]
  const show=(!group||group===category)&&(sku+name).toLowerCase().replace(/-/g,'').includes(query)
  row.hidden=!show
  if(show)matches++
 })
 document.querySelector('.hhEmpty').hidden=matches!==0
}
document.addEventListener('submit',e=>{
 if(e.target.id!=='hhFilter')return
 e.preventDefault()
 filterProducts(e.target)
})
document.addEventListener('input',e=>{
 if(e.target.form?.id==='hhFilter'&&e.target.type==='search'&&!e.target.value)filterProducts(e.target.form)
})
document.addEventListener('change',e=>{
 if(e.target.form?.id==='hhFilter'&&e.target.name==='series')filterProducts(e.target.form)
})
function portrait(i){
 return `<div class="hhFace${i===2?' hhTurn':''}" role="img" aria-label="${identities[i][0]}工作照" style="background-position:${50*i}% 0"></div>`
}
function team(){
 return `<div class="hhGrid hhTeam">${identities.map(([name,role,job],i)=>
  `<article><button class="plain faceBtn" data-person="${i}" aria-label="${name}个人简历">${portrait(i)}</button><h3>${name} <small>${role}</small></h3><p>${job}</p><button class="plain hhBioBtn" data-person="${i}">个人简历</button></article>`
 ).join('')}</div>`
}
function historyPage(){
 mark('history')
 if(S.big)mark('senior')
 return `<article class="hhArticle"><figure class="hhPhoto"><img src="img/factory.webp" alt="${S.big?'老厂附幼门楣是波纹上的纸船':'二厂旧照局部'}"><figcaption>${S.big?'1983 年秋　洄津市水产二厂附属幼儿园。纸船门徽沿用至今。<br>照片由洄津市明汀幼儿园提供，原址北堤旧站西翼。':'1983 年　老厂旧照（局部）<br>海禾食品档案室藏'}</figcaption></figure>
 <h2>1983 年　北堤建厂初期</h2><p>原市水产二厂与市海洋调查所共同开展海鱼加工试验。同年九月，水产二厂附属幼儿园在旧站西翼开园，首批接收 36 名适龄幼儿。二厂从小罐头车间单独开出一条线，供应园内午餐。</p>
 <h2>1991 年　第一座冷库投用</h2><p>二厂在临港大道建起第一座冷库。过去靠碎冰和木箱短途运送的鱼货，从这一年起开始分级冷冻，发往内陆市场。</p>
 <h2>1998 年　改制更名</h2><p>企业正式启用“海禾”品牌，与原厂办园续签定点供餐协议。专用玻璃罐上依旧印着那只小纸船。</p>
 <h2>2012 年　老厂更新</h2><p>厂办园迁离北堤。原西翼建筑移交调查所，后由本公司承租。旧物交接登记沿用原有钥匙编号。</p>
 <h2>2017 年　团餐事业部成立</h2><p>为配合社区食堂分餐，罐藏车间增设小盒粥品生产线。首批鲜鱼蓉粥由北堤三家社区助餐点试供。</p>
 <h2>2023 年　厂史资料整理</h2><p>建厂四十周年之际，公司档案室完成首批老照片、试供单及产品商标的整理。部分原件由退休职工及家属捐赠。</p></article>`
}
function factory(){
 return `<article class="hhText"><h2>北堤生产基地</h2><p>海禾北堤厂区位于临港大道，距北堤渔港约两公里。厂区设水产分割、速冻和罐藏三个车间，配有原料库、成品冷库、常温仓和检验室。原料进厂与成品装车分设月台。</p>
 <svg class="hhWorks" viewBox="0 0 920 162" fill="none" stroke="currentColor" stroke-width="1.6" aria-label="北堤厂区生产车间及装卸月台示意" role="img">
 <defs><pattern id="hhWindow" width="18" height="17" patternUnits="userSpaceOnUse"><rect x="2" y="2" width="13" height="12" fill="#cee3ea" stroke-width="1"/></pattern><pattern id="hhDoor" width="54" height="5" patternUnits="userSpaceOnUse"><path d="M0 1H54" stroke-width="1"/></pattern></defs>
 <path d="M0 146H920M30 150H275M650 150H905M18 104V57H113V104M23 57V52H106V57M45 52V39H75V52M54 39V11M51 16H57"/>
 <path d="M0 136H920" stroke-dasharray="2 5"/>
 <path d="M28 67H104V99H28Z" fill="url(#hhWindow)"/>
 <path d="M16 137V92H166V137M9 92H170V87H9ZM118 87V72L131 61H151L164 72V87" fill="#f3fafb"/>
 <path d="M33 137V108H75V137M87 137V108H130V137" fill="url(#hhDoor)"/>
 <path d="M166 137V48L306 18L446 48V137Z" fill="#e7f3f8"/><path d="M160 50L306 18L452 50M160 44L306 12L452 44M173 64H438M173 89H438"/>
 <text x="307" y="52" letter-spacing="8" text-anchor="middle" fill="currentColor" stroke="none" font-size="19">海禾食品</text>
 <path d="M180 69H430V83H180Z" fill="url(#hhWindow)"/><path d="M188 137V102H241V137M281 137V102H334V137M374 137V102H427V137" fill="url(#hhDoor)"/>
 <path d="M446 137V70L527 43V70L608 43V70L689 43V70L770 43V70L851 43V137Z" fill="#f3fafb"/>
 <path d="M451 70H846M451 94H846M527 47V69M608 47V69M689 47V69M770 47V69"/><rect x="460" y="72" width="378" height="12" fill="url(#hhWindow)"/>
 <path d="M462 137V101H516V137M537 137V101H591V137M612 137V101H666V137M687 137V101H741V137M762 137V101H816V137" fill="url(#hhDoor)"/>
 <path d="M705 139V92H802V139ZM802 139V105H827L847 125V139Z" fill="white"/><path d="M814 112H825L836 124H814Z" fill="#cee3ea"/><path d="M710 96V134H798V96ZM710 130H798"/><circle cx="723" cy="138" r="8" fill="white"/><circle cx="735" cy="138" r="8" fill="white"/><circle cx="831" cy="138" r="8" fill="white"/>
 <path d="M868 137V84H905V137M864 84V79H910V84ZM876 93H898V105H876ZM877 137V112H890V137"/>
 </svg>
 <h2>车间与产线</h2><dl class="hhList">
 <dt>水产分割</dt><dd>按订单分选规格。鱼柳、鱼片在分割车间去皮、修整、称重，整块鱼柳和切片分别装盘。团餐订单按每份克重分级。</dd>
 <dt>速冻车间</dt><dd>单冻线、成型线分别承接虾仁和鱼丸等产品。速冻后按规定规格计量包装，通过金属检测和重量复检，入成品冷库。</dd>
 <dt>罐藏车间</dt><dd>玻璃罐、金属罐和软包装分线生产。小罐鱼泥采用自动灌装旋盖，粥品按杯、盒和餐饮袋三种包装排产。每班记录封口检查结果。</dd>
 <dt>鱼油产品</dt><dd>由海禾营养研究室制定原料和包装规格，委托合作工厂加工。品控部按批核对成品检验报告及交货样品，生产单位见瓶身标签。</dd></dl>
 <h2>批次检验与留样</h2>
 <p>进货时按批登记供应方、到货日期和原料批号，核对随货单据和外包装。产品出厂前，检验室按品种核查感官、净含量、密封性等项目。留样柜以品种和生产日期分层编号，园所供货另按收货单位登记。</p>
 <h2>仓储与配送</h2>
 <p>常温品和速冻品分别配车。速冻订单从封闭月台装车，交货时随车出具温度记录。市区团餐由厂区直配，按线路分拣，回单由调度室逐日归档。</p></article>`
}
function service(){
 return `<article class="hhText"><h2>销售与定制业务</h2>
 <dl class="hhList"><dt>区域经销</dt><dd>面向商超、便利店及食品批发市场，提供零售装和整箱装。洽谈时请注明拟经营区域、现有网点和仓储条件。速冻品与常温品可分开申请。</dd>
 <dt>团餐直供</dt><dd>承接洄津市区园所、单位食堂和社区助餐点订单。按周核定品种、规格和送达时间，园所专供产品随货附批次检验单。</dd>
 <dt>餐饮加工</dt><dd>提供切段、切片和定量分装。可按菜单调整鱼柳的长度、厚度和单袋净重。餐饮大包装与门店小包装分别报价。</dd>
 <dt>自有品牌代工</dt><dd>承接鱼泥、罐头和速冻水产品加工。双方确认配方、样品及包材版式后安排首批试产。玻璃罐和金属罐按整批起订。</dd></dl>
 <h2>业务联络</h2>
 <p>销售部　sales@haihe-food.cn<br>团餐事业部　catering@haihe-food.cn<br>服务时间　周一至周五 08:30 至 17:00</p>
 <p>来厂提货请提前一个工作日与跟单员确认车牌号、提货单号和到厂时间。临港大道一号门办理访客登记，货运车辆由二号门进出。</p>
 <h2>售后服务</h2>
 <p>产品质量、包装及配送问题请联系客户服务部，来信请附产品名称、生产日期、批号及包装照片，便于核实发货记录。</p>
 <p>客户服务部　service@haihe-food.cn</p></article>`
}
function homepage(){
 return `<div class="hhHero"><div class="hhWrap"><small>HAIHE FOODS　 /　 洄津 · 北堤</small><h1>从北堤渔港<br>到万家餐桌</h1></div></div>
 <div class="hhWrap hhHome">
 ${title('海禾产品','PRODUCTS')}${selection()}
 <div class="hhHomeInfo"><article>${title('关于海禾','ABOUT US')}
 <p>洄津海禾食品股份有限公司的前身是市水产二厂。1983 年，厂里在北堤试制出第一批小罐鱼泥。今天，海禾的产品涵盖水产罐头、速冻水产、海洋营养食品和方便粥品，除商超零售外，也为学校、社区食堂及连锁餐饮企业提供加工和配送服务。</p></article>
 <section>${title('公司动态','NEWS')}${newsRows(3)}</section></div></div>`
}
function sea(p){
 const sections={'sea/history':historyPage,'sea/product':products,'sea/factory':factory,'sea/team':team,'sea/news':newsRows,'sea/service':service}
 const section=sections[p],name=seaNav.find(([key])=>key===p)?.[1]
 const inside=section?`<div class="hhBand"><div class="hhWrap"><h1>${name}</h1></div></div><div class="hhWrap hhInner">${section()}</div>`:homepage()
 return `<div class="hh ${S.big?'hhLarge':''}">
 <div class="hhUpper"><div class="hhWrap">
  <span>洄津海禾食品<span class="hhSuffix">股份有限公司</span></span>
  <div class="hhTools">
   <a href="#team" title="海禾协作 · 员工办公平台">${ic('UserRound')}员工登录</a>
   <button data-hh="theme">${S.big?'返回标准版':'长辈版'}</button>
  </div>
 </div></div>
 <header class="hhHead"><div class="hhWrap"><a href="#sea" class="hhBrand">${hhIcon()}<span>海禾食品<small>HAIHE FOODS</small></span></a><nav aria-label="海禾食品">${seaNav.map(([key,label])=>`<a ${p===key?'aria-current="page"':''} href="#${key}">${label}</a>`).join('')}</nav></div></header>
 <main>${inside}</main><footer><div class="hhWrap"><div><b>洄津海禾食品股份有限公司</b><br>洄津市北堤区临港大道 18 号</div>
 <div>业务咨询　sales@haihe-food.cn<br>工作时间　周一至周五 08:30 至 17:00</div></div></footer></div>`
}
function keyView(){
 mark('key')
 return `<div class="keyDoc"><div class="hrCode">HH / HQ-2026-0518　　第 02 联</div><h2>周转房钥匙交接单</h2><div class="keySplit"><div class="keyFob" aria-label="印有纸船和水纹的旧钥匙牌"><i></i>${mingtingSeal()}<b>K-17</b></div>
 <table class="hTable"><tbody><tr><th>资产编号</th><td>K-17（西翼）</td></tr><tr><th>上次领用</th><td>江＊　临 <b>2716</b></td></tr><tr><th>登记时间</th><td>2026-05-15　22:14</td></tr><tr><th>当前状态</th><td>本人签领　<span style="color:#a7452c">尚未归还</span></td></tr><tr><th>拟接收人</th><td>沈沐清　／　行政管理岗</td></tr></tbody></table></div>
 <p>备注　西翼门锁尚未更换，沿用原钥匙。</p>
 <div class="hrRemark">本表登记时间以签领单为准。如有异议，请向后勤管理处提供领用人的工号及当日乘车线路。</div></div>`
}
function slip(type){
 const on=type==='key'
 return `<svg viewBox="0 0 520 188" role="img" aria-label="${on?'五月钥匙签单':'四月领餐回单'} 左侧有半圈污渍，上方一笔压线" class="hhSlip" xmlns="http://www.w3.org/2000/svg"><rect width="520" height="188" fill="${on?'#e9eef0':'#f6f1df'}"/><g fill="#444745" font-family="FangSong,serif"><text x="24" y="30" font-size="15">${on?'后勤保管处　　周转房钥匙签领　　2026.05.15':'北堤服务站　　夜班餐发放记录　　2026.04.06'}</text><path fill="none" stroke="#6b7474" d="M24 47H496V163H24ZM24 89H496M180 47V163M405 47V163"/><text x="49" y="73" font-size="17">临　${on?'3619':'2715'}</text><text x="45" y="133" font-size="21">临　2716</text><text x="424" y="133" font-size="17">${on?'K-17':'壹份'}</text>
 <text x="259" y="74" font-size="24" font-family="KaiTi">${on?'夏　洋':'高　汛'}</text></g>
 <g fill="none" stroke="#a4742a" stroke-width="2.7" opacity=".64"><path d="M203 144A27 27 0 1 1 237 107"/><path d="M203 147A30 30 0 0 1 182 116"/><circle cx="230" cy="146" r="1"/></g>
 <path fill="none" stroke="#313c56" stroke-width="2.2" d="M261 79l20 -1 -2 18 -7 -4M265 81v6h10v-6z"/>
 <text x="248" y="147" font-size="55" letter-spacing="5" font-family="STXingkai,KaiTi,cursive" fill="#223354" transform="rotate(-7 245 141)">江澄</text>
 <path d="M28 102v20M18 112h20M481 102v20M471 112h20" stroke="${on?'#b73325':'#155692'}" fill="none" stroke-width="2"/></svg>`
}
window.mealSlip=()=>slip('meal')
function check(){
 if(!S.line)return `<div class="hcOriginal">${slip('meal')}</div><p>4 月 6 日　临 2716　江澄　随车供餐</p>
 <h3>后勤管理处　签领记录查询</h3><p>接驳线路</p><div class="hcChoice">${['A1','A6','B2','B6','C3'].map(n=>`<button data-line="${n}">${n} 线</button>`).join('')}</div><p class="hError" id="lineInfo"></p>`
 // Earlier saves only recorded a signature after the sheets had been aligned.
 if(F('signature')&&F('signatureAligned')===undefined)mark('signatureAligned')
 if(!F('signature')){S.flags.signatureAligned=false;mark('signature')}
 const shift=F('signatureAligned')?0:-45
 return `<dl class="hcRegistration" aria-label="用工登记">
 <dt>用工登记</dt><dd>江澄　临 2716</dd><dt>接驳线路</dt><dd>B6 线</dd>
 <dt>招工渠道</dt><dd>当晚结 · 北堤夜班</dd><dt>发布人</dt><dd>潮水退了</dd></dl>
 <p>4 月 6 日　随车供餐记录　／　5 月 15 日　周转房钥匙签领单</p>
 <div class="hcOverlay">${slip('meal')}<div id="shiftDoc" style="transform:translateX(${shift/5.2}%)">${slip('key')}</div></div>
 <div class="hcSlider"><label for="shiftBar">水平位移</label><input type="range" min="-60" max="60" value="${shift}" id="shiftBar"><button data-hh="align">按格线对齐</button></div>
 <div class="hcSlider"><label for="fadeBar">五月签单</label><input type="range" id="fadeBar" min="0" max="100" value="52"><span id="fadeNum">52%</span></div>`
}
function file(){
 let f=F('record')
 if(S.card==='19')return `<p class="hrCode">档案 07-19　／　双面扫描　　<button class="linkbtn" data-hh="other">返回表册</button></p>
 <section class="hcOld"><h3>致远班　家庭复评记录</h3>2008 年 6 月 12 日　　幼儿不在场<br>关系人　沈沐清母亲　　问卷附件　最常来玩的孩子：表姐江澄<br>私下称呼　<u>　　　　　　　　</u><hr>播放材料　6 月 10 日（周二）语言活动节选<br>请确认是否为贵子女的声音。　□ 是　 □ 否</section>
 <p>录音附件　家长面谈室 2 号机　2008 年 6 月 12 日</p>
 ${tape('pen')}
 ${f?'':'<fieldset class="hcTicks"><legend>复听登记　02:34　童声来源</legend><label><input type="radio" name="penSource" value="class"> 课堂原带</label><label><input type="radio" name="penSource" value="wall"> 墙内拾音</label></fieldset><p class="hError" id="sourceNote" role="status"></p>'}
 <div class="hcFlip"><button class="hcBtn" data-hh="reverse">${f?'背页':'确认登记，查看背页'}</button></div>
 ${f?`<section id="back19" class="hcOld"><p class="hhInk">能看见母亲。下次请把玻璃遮好。</p>2008.06　终评中止。监护人当晚退园。<hr>
 <b>旧档复听　2026 年春</b><br>04.06　临 2716 江澄，系沈沐清表姐。由一楼调至西翼，复听 07-19 号录音。<br>04.06　确认童声有误，拒绝说明沈沐清平时如何称呼自己。试图携带原带离开，暂缓放行。<br>05.12　校招收到沈沐清简历。姓名、出生年月、籍贯均与旧表相符。<br>05.17　临 2716、2719 仍在 4 号间。晚餐两份由值班员送入，门禁暂不恢复。<br>05.17　复听第六次，江澄仍不肯说。通知沈沐清本人到场。<p class="hhInk">她已经二十二了，池里那个开口还是四岁的声音。房间就留原来那间，床别挪，底下好听清。</p></section>
 <div class="hrRemark"><b>致人力资源部</b><br>家庭初访已完成（2007），上次复评中止（2008）。免予重复面试。请通知本人在海禾员工报到系统办理到岗预约。地点为北堤西翼 4 号听音间，现场可见上一位领用人。</div>
 <details class="hrRemark"><summary>随卷附件　致远班历年复听摘要（内部）</summary>
 <p>1986 年 7 月，07 号。母亲两次均认定乙带是儿子的声音。乙已接管身体，沿用原姓名，发银船胸针。典礼当天，甲声仍能从地下池中听见。次年起典礼不接池底线路。</p>
 <p>甲为幼儿原声，乙为池内跟读者。1981 年“归汛”号带回的水样中分离出的洄质，仅添加在蓝船标鱼泥里。幼儿进食后在西翼午睡，池内可听见梦话。家里怎么叫人、睡前有什么习惯，梦里听不到的，面谈时再向父母核实。</p>
 <p>2008 年 6 月，07-19。家长听到第二段时即认出差别。拒绝提供孩子在家对表姐的称呼。</p></details>
`:''}`
 return `<p>北堤档案室　2007 年入园未结卷<br>经办人限查本人名下材料。</p><table class="hTable"><thead><tr><th>档案号</th><th>入园</th><th>班别</th><th>退园</th><th>水记</th></tr></thead><tbody>${[['14','月亮','06','二'],['19','月亮','06','三'],['26','太阳','09','三']].map(([id,room,mo,n])=>`<tr><td><button data-cardid="${id}" class="linkbtn">07-${id} ›</button></td><td>2007</td><td>${room}班</td><td>2008.${mo}</td><td>${n}</td></tr>`).join('')}</tbody></table>
 <p class="hError" id="fileInfo"></p>`
}
function hr(p){
 const names={hr:'我的报到','hr/key':'周转房钥匙交接单','hr/check':'随车供餐签领记录','hr/file':'行政岗待移交材料','hr/records':'家庭复评记录','hr/sign':'确认报到'}
 let t=names[p]||'领餐回单',html=''
 if(p==='hr/key')html=keyView()
 else if(p==='hr/guide'){
   t='行政岗待移交材料'
   html=`<p>北堤档案室　交接清单</p><table class="hTable"><tbody><tr><th>接收人</th><td>沈沐清</td></tr><tr><th>卷宗</th><td>原厂办园　家庭面谈表</td></tr><tr><th>索引</th><td>入园年份、班别、退园月份、水记</td></tr><tr><th>保管单位</th><td>北堤站西翼</td></tr></tbody></table><p>签收前请核对本人原始登记。电子卷宗随交接手续分批开放。</p>`
 }
 else if(p==='hr/check')html=check()
 else if(p==='hr/receipt')html=`<div class="hcOriginal">${slip('meal')}</div><p>4 月 6 日　B6 线　车上领餐回单</p>`
 else if(p==='hr/file'||p==='hr/records')html=file()
 else if(p==='hr/sign')html=F('complete')
 ?`<h3>现场交接预约已取消</h3><p>北堤西翼暂停办理现场交接，5 月 19 日接驳车停运。后续安排另行通知。</p>`
 :`<h3>现场交接预约</h3><p>姓名　沈沐清　　　证件资料　已核验<br>入职岗位　行政管理岗（驻站）<br>报到时间　2026 年 5 月 19 日 08:30<br>报到地点　北堤西翼　专车接送</p><p>原岗位留存物品须两人当面交接。现场可见上一位领用人。</p><div class="hrRemark">接驳车将于次日早 7:40 自北堤客运站发车。</div><p><button class="hcBtn" data-hh="sign">本人确认，前往报到</button></p>`
 else html=keyView()
 if(p==='hr/key'||p==='hr/guide'||p==='hr/file')return `<div class="hc"><header class="docHeader"><div>${ic('FileText')} ${t}.pdf<button class="plain mlauto" data-close-preview>关闭预览 ${ic('X')}</button></div></header><main><article class="hcSheet">${html}</article></main></div>`
 return `<div class="hc"><header><div><span>${hhIcon()} 海禾食品</span><span>${p==='hr/check'?'后勤服务平台':'员工报到系统'}</span></div></header><main><div class="hcSheet"><h1>${t}</h1>${html}</div></main><footer>洄津海禾食品股份有限公司　人力资源部</footer></div>`
}
window.companyPage=p=>p.startsWith('sea')?sea(p):hr(p)
function align(){
 let a=$id('shiftBar'),b=$id('fadeBar');if(!a)return
 $id('shiftDoc').style.transform='translateX('+a.value/5.2+'%)'
 $id('shiftDoc').style.opacity=b.value/100;$id('fadeNum').textContent=b.value+'%'
 if(Math.abs(Number(a.value))<=2)mark('signatureAligned')
}
document.addEventListener('input',e=>{if(['shiftBar','fadeBar'].includes(e.target.id))align()})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-hh],[data-person],[data-line],[data-cardid]');if(!b)return
 const d=b.dataset
 if(d.person){
   const [name,role,job,bio]=identities[d.person]
   popup(name+'　'+role,`<article class="hhProfile ${S.big?'hhLarge':''}">${portrait(d.person)}<p>${job}</p><p>${bio}</p></article>`)
   return
 }
 if(d.line){if(d.line!=='B6')return $id('lineInfo').textContent='该线路暂无临 2716 的签领记录。';S.line='B6';save();render();return}
 if(d.cardid){if(d.cardid!=='19')return $id('fileInfo').textContent=d.cardid==='14'?'水记不符。':'班别与原始记录不符。';S.card='19';save();render();return}
 switch(d.hh){
 case 'theme':$id('drawer').close();S.big=!S.big;save();render();break
 case 'other':S.card='';save();render();break
 case 'align':$id('shiftBar').value=0;align();break
 case 'reverse':
 if(!F('record')){
 const source=document.querySelector('[name="penSource"]:checked')?.value
 if(source!=='wall'){
  $id('sourceNote').textContent=source?'该时段课堂录音无有效人声。':'声源栏不能为空。'
  return
 }
 mark('record');render()
 }
 $id('back19').scrollIntoView({block:'start'});break
 case 'sign':popup('确认到岗',`预约后将为您安排次日的接驳车。是否确认到岗？<div class="dlgRow"><button class="dBtn" data-u="close">再想想</button><button class="dBtn major" data-hh="confirm">确认报到</button></div>`);break
 case 'confirm':
 if(F('complete')){$id('drawer').close();render();break}
 mark('accepted');go('end/job');break
 }
})
})()
