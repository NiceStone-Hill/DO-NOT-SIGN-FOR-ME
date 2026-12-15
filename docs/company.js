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
 ['2026-02-28','业务通知','春季园所供货恢复按周排单','春季学期开学前，团餐事业部已与各园核对送货地址和验收人员。3 月 2 日起恢复按周排单。专供鱼泥分园装箱，整箱封签，退换货随次日配送车辆带回。'],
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
 <div class="hhLegacy">
 <div class="hhLid" role="img" aria-label="二厂旧版鳕鱼泥瓶盖，中央印有纸船"><b>北堤水产二厂</b>${mingtingSeal()}<strong>鳕 鱼 泥</strong><small>园 所 专 供</small></div>
 <div><h3>园所专供装</h3>
 <p>原蓝船标玻璃罐装鳕鱼泥已于 2012 年停产。现供园所的餐袋装产品按园分别配送，不在零售门店销售。</p>
 <p class="hhCaption">供货备案　北堤区教育局　BD-JY-2026-021</p></div></div>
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
 return `<article class="hhArticle"><figure class="hhPhoto">
 <img src="img/factory.webp" width="1672" height="941" alt="水产二厂附属幼儿园，门楣上的园徽是一只浮在波纹上的纸船">
 <figcaption>1983 年秋，北堤旧站西翼的水产二厂附属幼儿园<br>洄津市明汀幼儿园供图</figcaption></figure>
 <h2>1981 年　筹建北堤试验组</h2><p>“归汛”号科考船返港后，三名随船技术人员留在北堤，与市水产公司共同筹建鱼糜加工试验组。试验室设在旧水听站西翼。</p>
 <h2>1983 年　水产二厂投产</h2><p>小罐头车间试制出第一批儿童鱼泥，罐盖印着蓝色纸船。九月，二厂附属幼儿园开园。车间每天午前把鱼泥送到西翼，最初只供园里 36 个孩子。</p>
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
 const sections={'sea/register':window.hhRegistration,'sea/history':historyPage,'sea/product':products,'sea/factory':factory,'sea/team':team,'sea/news':newsRows,'sea/service':service}
 const section=sections[p],name=p==='sea/register'?'新员工注册':seaNav.find(([key])=>key===p)?.[1]
 const inside=section?`<div class="hhBand"><div class="hhWrap"><h1>${name}</h1></div></div><div class="hhWrap hhInner">${section()}</div>`:homepage()
 return `<div class="hh">
 <div class="hhUpper"><div class="hhWrap">
  <span>洄津海禾食品股份有限公司</span>
  <a href="#team" title="海禾协作 · 员工办公平台">${ic('UserRound')}员工登录</a>
 </div></div>
 <header class="hhHead"><div class="hhWrap"><a href="#sea" class="hhBrand">${hhIcon()}<span>海禾食品<small>HAIHE FOODS</small></span></a><nav aria-label="海禾食品">${seaNav.map(([key,label])=>`<a ${p===key?'aria-current="page"':''} href="#${key}">${label}</a>`).join('')}</nav></div></header>
 <main>${inside}</main><footer><div class="hhWrap"><div><b>洄津海禾食品股份有限公司</b><br>洄津市北堤区临港大道 18 号</div>
 <div>业务咨询　sales@haihe-food.cn<br>工作时间　周一至周五 08:30 至 17:00</div></div></footer></div>`
}
function keyView(){
 mark('key')
 return `<div class="keyDoc"><div class="hrCode">洄津海禾食品股份有限公司　宿舍管理处</div><h2>员工宿舍钥匙登记表</h2>
 <div class="keyMeta"><span>北堤厂区　西翼</span><span>2026 年 5 月</span></div>
 <div class="keySplit"><table class="hTable keyRows"><thead><tr><th>钥匙号</th><th>领用人</th><th>领用日期</th><th>归还日期</th></tr></thead><tbody>
 ${[['K-15','王海燕','04 月 02 日','04 月 18 日'],['K-16','李沛','04 月 13 日','05 月 01 日'],['K-17','江澄','05 月 15 日',''],['K-18','陈泽','05 月 16 日','']].map(row=>`<tr${row[0]==='K-17'?' class="hcMatch"':''}>${row.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <div class="keyFob" aria-label="印有纸船和水纹的旧钥匙牌"><i></i>${mingtingSeal()}<b>K-17</b></div></div>
 <div class="keyMeta"><span>经办人　薛洋</span><span>领用人须本人签字，请勿代签。</span></div></div>`
}
function slip(type){
 const on=type==='key'
 return `<svg viewBox="0 0 520 188" role="img" aria-label="${on?'五月钥匙签单':'四月领餐回单'} 左侧有半圈污渍，上方一笔压线" class="hhSlip" xmlns="http://www.w3.org/2000/svg"><rect width="520" height="188" fill="${on?'#e9eef0':'#f6f1df'}"/><g fill="#444745" font-family="FangSong,serif"><text x="24" y="30" font-size="15">${on?'后勤保管处　　宿舍钥匙签领　　2026.05.15':'北堤服务站　　夜班餐发放记录　　2026.04.06'}</text><path fill="none" stroke="#6b7474" d="M24 47H496V163H24ZM24 89H496M180 47V163M405 47V163"/><text x="49" y="73" font-size="17">临　${on?'3619':'2715'}</text><text x="45" y="133" font-size="21">临　2716</text><text x="424" y="133" font-size="17">${on?'K-17':'壹份'}</text>
 <text x="259" y="74" font-size="24" font-family="KaiTi">${on?'李　沛':'高　汛'}</text></g>
 <g fill="none" stroke="#a4742a" stroke-width="2.7" opacity=".64"><path d="M203 144A27 27 0 1 1 237 107"/><path d="M203 147A30 30 0 0 1 182 116"/><circle cx="230" cy="146" r="1"/></g>
 <path fill="none" stroke="#313c56" stroke-width="2.2" d="M261 79l20 -1 -2 18 -7 -4M265 81v6h10v-6z"/>
 <text x="248" y="147" font-size="55" letter-spacing="5" font-family="STXingkai,KaiTi,cursive" fill="#223354" transform="rotate(-7 245 141)">江澄</text>
 <path d="M28 102v20M18 112h20M481 102v20M471 112h20" stroke="${on?'#b73325':'#155692'}" fill="none" stroke-width="2"/></svg>`
}
window.mealSlip=()=>slip('meal')
function check(){
 const aligned=F('signatureAligned')
 return `<div class="hcOriginal">
 <p class="compareInfo"><span>江澄　·　B6 夜班</span><small>原件扫描　2 份</small></p>
 <div class="compareLegend"><span>04.06　领餐签字</span><span>05.15　宿舍钥匙签字</span></div>
 <div class="hcOverlay">${slip('meal')}<div id="shiftDoc" style="transform:translateX(${aligned?0:-45/5.2}%)">${slip('key')}</div></div>
 <div class="hcSlider"><label for="shiftBar">左右移动</label><input type="range" min="-60" max="60" value="${aligned?0:-45}" id="shiftBar"><button data-hh="align">按格线对齐</button></div>
 <div class="hcSlider"><label for="fadeBar">叠图浓度</label><input type="range" id="fadeBar" min="0" max="100" value="52"><span id="fadeNum">52%</span></div>
 <div id="sourceSlip" ${aligned?'':'hidden'}>
 <table class="hTable slipSource">
 <caption>原始订单　<small>4 月 6 日　22:00 至次日 06:00</small></caption>
 <thead><tr><th>工号</th><th>姓名</th><th>来源 · 班次</th></tr></thead>
 <tbody>
 <tr><td>临 2715</td><td>高汛</td><td>车间调班　·　北堤夜班</td></tr>
 <tr class="hcMatch"><td>临 2716</td><td>江澄</td><td>当晚结　·　北堤夜班</td></tr>
 <tr><td>临 2717</td><td>陈泽</td><td>厂内补班　·　北堤夜班</td></tr>
 </tbody></table></div>
 </div>`
}
function file(){
 const checked=F('record')
 return `<div class="archiveTop"><span>个人档案　/　沈沐清</span><span>07-19</span></div>
 <section class="hcOld"><h3>明汀幼儿园　家长面谈记录</h3>
 2008 年 6 月 12 日　　月亮班<br>到场人：沈沐清母亲　　幼儿未到场<br>播放材料：6 月 10 日课堂录音<hr>
 最常来家里玩的孩子：表姐江澄<br>平时怎么叫她：<u>　　　　　　　　　</u></section>
 <p>家长面谈室　·　6 月 12 日</p>
 ${tape('pen')}
 ${checked?'':`<fieldset class="hcTicks"><legend>02:34　孩子的声音录在哪一轨？</legend><label><input type="radio" name="penSource" value="class"> 课堂原带</label><label><input type="radio" name="penSource" value="wall"> 墙内拾音</label></fieldset><p class="hError" id="sourceNote" role="status"></p>`}
 <div class="hcFlip"><button class="hcBtn" data-hh="reverse">${checked?'背页':'确认，查看背页'}</button></div>
 ${checked?`<section id="back19" class="hcOld"><div class="hrCode">07-19　背面</div><p class="hhInk">能看见母亲。下次请把玻璃遮好。</p>
 2008.06.12　家长当晚办理退园。<hr>
 <h3>夜班记录　2026 年</h3>
 <p>4 月 6 日　江澄听完录音，说妹妹从来不这样叫她。问她平时怎么叫，不肯说。离开时在她包里发现了原带。</p>
 <p>5 月 17 日　江澄仍在西翼 4 号间。晚饭送了两份。问了第六次，还是不肯说。</p>
 <p class="hhInk">她妹妹都二十二了，池里那个开口还是四岁的声音。叫她本人来一趟。</p></section>
 <div class="archiveMemo"><b>报到安排　·　沈沐清</b><p>家长已于 2008 年参加面试，本人无需再次面试。</p>到岗预约　5 月 19 日　北堤西翼 4 号间</div>
 <details class="archiveExtra"><summary>随卷附页　致远班旧记录</summary>
 <p>1986 年，七号。家长两次都选了乙。乙已接管身体，沿用原姓名。典礼当天，水下仍能听见甲喊妈妈。以后典礼不接池底的线。</p>
 <p>甲为本人，乙为池内跟读者。归汛号从冰下带回的水样只用于蓝船标鱼泥。孩子吃完午饭在西翼睡下，池里就听得到梦话。</p>
 <p>家里的叫法最难学。两段放给家长听，等他们纠正，再录一次。</p><small>原卷索引　月亮班　沈沐清　水记：三</small></details>`:''}`
}
function hr(p){
 const names={hr:'我的报到','hr/key':'员工宿舍钥匙登记表','hr/check':'签字记录','hr/records':'家庭面谈记录','hr/sign':'确认报到'}
 let t=names[p]||'领餐回单',html=''
 if(p==='hr/key')html=keyView()
 else if(p==='hr/check')html=check()
 else if(p==='hr/receipt')html=`<div class="hcOriginal">${slip('meal')}</div><p>4 月 6 日　B6 线　车上领餐回单</p>`
 else if(p==='hr/records')html=file()
 else if(p==='hr/sign')html=F('complete')
 ?`<h3>现场交接预约已取消</h3><p>北堤西翼暂停办理现场交接，5 月 19 日接驳车停运。后续安排另行通知。</p>`
 :`<h3>现场交接预约</h3><p>姓名　沈沐清　　　证件资料　已核验<br>入职岗位　行政管理岗（驻站）<br>报到时间　2026 年 5 月 19 日 08:30<br>报到地点　北堤西翼　专车接送</p><p>宿舍钥匙请当面交接，原住户会在场。</p><div class="hrRemark">接驳车将于次日早 7:40 自北堤客运站发车。</div><p><button class="hcBtn" data-hh="sign">本人确认，前往报到</button></p>`
 else html=keyView()
 if(p==='hr/key')return `<div class="hc"><header class="docHeader"><div>${ic('FileText')} ${t}.pdf<button class="plain mlauto" data-close-preview>关闭预览 ${ic('X')}</button></div></header><main><article class="hcSheet">${html}</article></main></div>`
 const section=p==='hr/check'||p==='hr/receipt'?'后勤服务':'员工报到'
 const categories=section==='后勤服务'?['班车时刻','食堂菜单','签字记录','宿舍报修']:['基本信息',t,'办事指南','常见问题']
 return `<div class="hc"><header><div><span>${hhIcon()} 海禾食品</span><span>${section}平台</span><small class="hcAccount">${ic('UserRound')} 沈沐清</small></div></header>
 <main class="hcService"><aside class="hcMenu"><b>${section}</b>${categories.map(item=>`<span ${item===t?'class="here"':''}>${item}</span>`).join('')}</aside>
 <div class="hcSheet"><h1>${t}</h1>${html}</div></main>
 <footer>洄津海禾食品股份有限公司　${section==='后勤服务'?'后勤管理处':'人力资源部'}</footer></div>`
}
window.companyPage=p=>p.startsWith('sea')?sea(p):hr(p)
function align(){
 let a=$id('shiftBar'),b=$id('fadeBar');if(!a)return
 $id('shiftDoc').style.transform='translateX('+a.value/5.2+'%)'
 $id('shiftDoc').style.opacity=b.value/100;$id('fadeNum').textContent=b.value+'%'
 if(Math.abs(Number(a.value))<=2){
  $id('shiftDoc').style.transform='translateX(0)'
  mark('signatureAligned');mark('signature')
  $id('sourceSlip').hidden=false
 }
}
document.addEventListener('input',e=>{if(['shiftBar','fadeBar'].includes(e.target.id))align()})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-hh],[data-person]');if(!b)return
 const d=b.dataset
 if(d.person){
   const [name,role,job,bio]=identities[d.person]
   popup(name+'　'+role,`<article class="hhProfile">${portrait(d.person)}<p>${job}</p><p>${bio}</p></article>`)
   return
 }
 switch(d.hh){
 case 'align':$id('shiftBar').value=0;align();break
 case 'reverse':
 if(!F('record')){
 const source=document.querySelector('[name="penSource"]:checked')?.value
 if(source!=='wall'){
  $id('sourceNote').textContent=source?'这段课堂录音在 02:34 之前已经结束。':'请选择录音轨道。'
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
