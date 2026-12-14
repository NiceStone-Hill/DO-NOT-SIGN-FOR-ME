(()=>{
'use strict'
const F=k=>S.flags[k]
window.hhIcon=()=>`<svg aria-hidden="true" viewBox="0 0 60 48" fill="currentColor"><path d="M3 27C10 12 22 6 41 5c-11 5-16 11-18 17C32 11 44 9 55 10c-13 4-21 10-25 18C19 21 12 23 3 27Z"/><path d="M1 31c21-15 37 13 57-7-12 26-38-1-57 7Zm6 5c20-6 28 11 44-1-11 17-30 0-44 1Z"/></svg>`
const identities=[['汪海宁','董事长','曾任海禾营养研究室主任。2018 年起主持董事会工作，兼任洄津市明汀教育基金理事。'],['陶润','总经理','负责供应链管理与园所合作。自 2012 年起负责老厂西翼更新与职工公寓改造项目。'],['周沛','副总经理','负责生产技术、留样管理与质量控制。兼任市海洋调查所声像资料保护项目企业联络人。']]
const goods=[['海禾深海鱼油','60 粒 / 瓶','选用小型深海鱼油，独立罐装。请避光置于阴凉干燥处。'],['鳕鱼蔬菜泥','80 克 / 罐','鳕鱼、马铃薯、胡萝卜。幼儿园订制装请依供货单单独验收，标有蓝船图样的批次不进入零售渠道。'],['长者鲜鱼蓉粥','220 克 / 盒','小火慢熬，米粒软糯。供应社区餐厅与养老机构。']]
function seaTitle(zh,en){return `<div class="hhTitle"><h1>${zh}</h1><small>${en}</small></div>`}
function products(){return `<div class="hhGrid">${goods.map(([name,size,desc],i)=>`<article><div class="foodImg" role="img" aria-label="${name}" style="background-position:${i*50}% center"></div><h3>${name}</h3><small>${size}</small><p>${desc}</p>${i===1?'<a href="#paper/notice">园所供货公示 ›</a>':''}</article>`).join('')}</div>`}
function portrait(i){return `<div class="hhFace" role="img" aria-label="${identities[i][0]}${S.big?'，颈侧现出三条深色鳃裂，瞳孔异常放大。':'工作照'}" style="background-position:${50*i}% ${S.big?100:0}%"></div>`}
function sea(p){
 let nav=[['sea','首页'],['sea/history','企业沿革'],['sea/product','产品中心'],['sea/team','管理团队'],['sea/news','新闻中心'],['hr','人才招聘']]
 let inside=''
 if(S.big)mark('senior')
 if(p==='sea/history'){
 inside=seaTitle('企业沿革','OUR HISTORY')+`<article class="hhArticle">
 <figure class="hhPhoto"><img src="img/factory.webp" alt="${S.big?'老厂附幼门楣是波纹上的纸船':'二厂旧照局部'}"><figcaption>${S.big?'1983 年秋　洄津市水产二厂附属幼儿园。纸船门徽沿用至今。<br>照片由 <a href="#garden/history">明汀幼儿园 · 园庆专刊</a> 提供，原址北堤旧站西翼。':'1983 年　老厂旧照（局部）<br>旧站完整图文请切换至 <button class="linkbtn" data-hh="theme">长辈版</button> 查看。'}</figcaption></figure>
 <h3>一九八三年　北堤建厂初期</h3><p>原市水产二厂与市海洋调查所共同开展海鱼加工试验。同年九月，在旧站西翼设立厂办幼儿园，首批接收 36 名适龄幼儿。二厂从小罐头车间单独开出一条线，供应园内午餐。</p>
 <h3>一九九八年　改制更名</h3><p>企业正式启用“海禾”品牌，与原厂办园续签定点供餐协议。专用玻璃罐上依旧印着那只小纸船。</p>
 <h3>二〇一二年　老厂更新</h3><p>厂办园迁离北堤。原西翼建筑移交调查所，后由本公司承租。旧物交接登记沿用原有钥匙编号。<a href="#archive">市海洋调查所声档馆 ›</a></p>
 <p><a href="#sea/team">管理团队介绍 ›</a>　<a href="#paper/people">老厂四十年 · 校友访谈 ›</a></p></article>`
 }else if(p==='sea/team'){
 if(S.big)mark('faces')
 inside=seaTitle('管理团队','MANAGEMENT')+`<div class="hhGrid">${identities.map(([n,title,desc],i)=>`<article><button class="plain faceBtn" data-person="${i}" title="查看原图">${portrait(i)}</button><h3>${n} <small>${title}</small></h3><p>${desc}</p></article>`).join('')}</div><p class="hhNote">${S.big?'长辈版正在显示原始图像。':'点击照片可放大浏览。长辈版调用老站原图。'}　<a href="#paper/people">董事长口述 · 我在二厂附幼的日子 ›</a></p>`
 }else if(p==='sea/product')inside=seaTitle('产品中心','PRODUCTS')+products()
 else if(p==='sea/news')inside=seaTitle('新闻中心','NEWS')+`<div class="hhNews">${[['2026-05-12','海禾校招第二批次录用查询通道开通','hr'],['2026-05-09','关于北堤外包用工情况的说明（洄津日报转载）','paper/missing'],['2026-04-16','海禾入选明汀本学期集中供餐名录','paper/notice'],['2026-03-28','二厂附幼首届毕业四十周年 · 校友活动','garden/history'],['2025-10-12','北堤旧站馆藏声音档案向公众开放','archive']].map(([date,name,url])=>`<a href="#${url}"><time>${date}</time>${name}</a>`).join('')}</div>`
 else inside=`<div class="hhHero"><div><small>HAIHE FOODS　 /　 洄津 · 北堤</small><h1>从北堤渔港<br>到万家餐桌</h1><a href="#sea/history">走进海禾　→</a></div></div><div class="hhBar"><strong>公司动态</strong><a href="#paper/missing">关于近期北堤夜班用工情况的说明</a><a href="#sea/news">更多 +</a></div>`+seaTitle('产品中心','PRODUCTS')+products()
 return `<div class="hh ${S.big?'hhLarge':''}"><div class="hhUpper"><div>洄津海禾食品股份有限公司 <button data-hh="theme">${S.big?'返回标准版':'长辈版'}</button><a href="#hr">员工服务</a></div></div><header class="hhHead"><div><a href="#sea" class="hhBrand">${hhIcon()}<span>海禾食品<small>HAIHE FOODS</small></span></a><nav>${nav.map(([url,n])=>`<a class="${p===url?'chosen':''}" href="#${url}">${n}</a>`).join('')}</nav></div></header><main>${inside}</main><footer>洄津海禾食品股份有限公司　　洄津市北堤区临港大道 18 号<br><a href="#sea/history">关于海禾</a>　 |　<a href="#hr/key">新员工交接</a>　 |　<a href="#mail/offer">返回录用通知</a></footer></div>`
}
const person='沈沐清'
function keyView(){
 mark('key')
 return `<div class="keyDoc"><div class="hrCode">HH / HQ-2026-0518　　第 02 联</div><h2>周转房钥匙交接单</h2><div class="keySplit"><div class="keyFob" aria-label="印有纸船和水纹的旧钥匙牌"><i></i>${mingtingSeal()}<b>K-17</b></div>
 <table class="hTable"><tbody><tr><th>资产编号</th><td>K-17（西翼）</td></tr><tr><th>上次领用</th><td>江＊　临 <b>2716</b></td></tr><tr><th>登记时间</th><td>2026-05-15　22:14</td></tr><tr><th>当前状态</th><td>本人签领　<span style="color:#a7452c">尚未归还</span></td></tr><tr><th>拟接收人</th><td>沈沐清　／　行政管理岗</td></tr></tbody></table></div>
 <p>注　旧园舍钥匙不刻房间号。门牌请按钥匙正面徽记，对照 <a href="#sea/history">原单位沿革中的老照片</a> 和旧房图纸查询。</p>
 <div class="hrRemark">上次领用人未办结。如对工号或签领日期有疑问，请调阅当班接驳线的原件。</div></div>
 <div class="personalMemo">个人便笺　5 月 18 日 09:19<br>江……不会是我姐吧？她走了整整六周。三天前怎么还在签字？<br><a href="#mail">回邮箱搜一下这个工号</a>。</div>
 <p><a class="hcBtn" href="#hr/check">提出交接异议</a>　<a href="#hr">报到首页</a></p>`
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
function check(){
 if(!F('jiang'))return `<p>请先调取上次领用人的派工联和领餐签单。附件比对需要两份原件。</p><p>按 K-17 的上次领用工号 <b>2716</b> <a href="#mail">搜索旧邮件</a>。打开旧信后，再回到本页。</p>`
 if(!S.line)return `<p>请选择派工单所示的职工接驳线，以调取该线的签领原件。</p><p>已载入　<a href="#mail/jiang">临 2716　江澄　4 月 6 日</a>　领餐回单</p><div class="hcChoice">${['A1','A6','B2','B6','C3'].map(n=>`<button data-line="${n}">${n} 线</button>`).join('')}</div><p class="hError" id="lineInfo"></p>`
 if(F('signature'))return `<h3>附件对照件已保存</h3><div class="hcPair">${slip('meal')}${slip('key')}</div><p>两个位置完全重叠。五月那张表，连四月表上别人的笔画都一起贴了过去。</p><div class="personalMemo">她没有在 5 月 15 日签字。想知道她后来怎么样，还得找那晚一起干活的人。</div><p><a href="#board/work">查看她留下的招工帖 ›</a>　<a href="#compose">给家属寄证据</a></p>`
 return `<p>档案比对工具　／　B6 线　临 2716</p><p>拖动下方滑杆，让两边的 <b style="color:#155692">蓝十字</b> 与 <b style="color:#b73325">红十字</b> 重合。找出签名以外两处不该完全相同的痕迹。</p>
 <div class="hcOverlay">${slip('meal')}<div id="shiftDoc">${slip('key')}</div></div>
 <div class="hcSlider"><label for="shiftBar">水平位移</label><input type="range" min="-60" max="60" value="-45" id="shiftBar"><button data-hh="align">按格线对齐</button></div>
 <div class="hcSlider"><label for="fadeBar">五月签单</label><input type="range" id="fadeBar" min="0" max="100" value="52"><span id="fadeNum">52%</span></div>
 <fieldset class="hcTicks"><legend>标出两处重合痕迹</legend>${['左侧半圈汤渍','物品编号','上行“高”字压线的残笔','右上角日期'].map((x,i)=>`<label><input type="checkbox" name="similar" value="${i}"> ${x}</label>`).join('')}</fieldset>
 <button class="hcBtn" data-hh="check">保存带日期的对照件</button>　<a href="#hr/receipt">看领餐单原图</a><p id="checkInfo" class="hError"></p>`
}
function file(){
 let f=F('record')
 if(S.card==='19')return `<p class="hrCode">档案 07-19　／　扫描件 2 面　　<button class="linkbtn" data-hh="other">返回表册</button></p>
 <section class="hcOld"><h3>致远班　家庭复评记录</h3>2008 年 6 月 12 日　　幼儿不在场<br>关系人　沈沐清母亲　　问卷附件　最常来玩的孩子：表姐江澄<br>私下称呼　<u>　　　　　　　　</u><hr>播放材料　6 月 10 日（周二）语言活动节选<br>请确认是否为贵子女的声音。　□ 是　 □ 否</section>
 <p>请对照两条独立声轨，登记落笔后那句童声的来源。切换声道会保留播放位置，也可展开文字稿核对。</p>
 ${tape('pen')}
 ${f?'':'<fieldset class="hcTicks"><legend>复听登记　02:34 的童声来自哪一轨？</legend><label><input type="radio" name="penSource" value="class"> 课堂原带</label><label><input type="radio" name="penSource" value="wall"> 墙内拾音</label></fieldset><p class="hError" id="sourceNote" role="status"></p>'}
 <div class="hcFlip"><button class="hcBtn" data-hh="reverse">${f?'已翻到背面 · 查看复听批注 ↓':'翻看背面及复听批注 →'}</button></div>
 ${f?`<section id="back19" class="hcOld"><p class="hhInk">能看见母亲。下次请把玻璃遮好。</p>2008.06　终评中止。监护人当晚退园。<hr>
 <b>旧档复听　2026 年春</b><br>04.06　临 2716 与问卷记录中的亲属姓名相符，调至西翼复听 07-19。<br>04.06　拒绝纠正称呼，试图携出录音。暂缓离站。<br>05.12　简历命中。核对姓名、出生年月、籍贯无误。<br>05.17　称呼未改，改请本人到场。<p class="hhInk">她现在都二十二了。池子里那个还只会说四岁时的话。赶紧叫本人回来，让她住西翼，照旧听梦。</p></section>
 <div class="hrRemark"><b>致人力资源部</b><br>家庭初访已完成（2007），上次复评中止（2008）。免予重复面试。请通知本人携证件至北堤 4 号听音间办理接续手续。现场可见上一位领用人。</div>
 <p><a href="#mail/home">找出录像里真正的称呼</a>　<a href="#archive/grad">以前的孩子呢？</a>　<a href="#compose">寄出复听批注</a>　<a href="#hr/sign">确认报到</a></p>`:''}`
 return `<p>以下为行政岗接班时需复核的未结档案。请依据您的原始收条及姓名水记，调取本人的家庭面谈表。</p><table class="hTable"><thead><tr><th>档案号</th><th>入园</th><th>班别</th><th>退园</th><th>水记</th></tr></thead><tbody>${[['14','月亮','06','二'],['19','月亮','06','三'],['26','太阳','09','三']].map(([id,room,mo,n])=>`<tr><td><button data-cardid="${id}" class="linkbtn">07-${id} ›</button></td><td>2007</td><td>${room}班</td><td>2008.${mo}</td><td>${n}</td></tr>`).join('')}</tbody></table>
 <p class="hError" id="fileInfo"></p><div class="personalMemo">为什么入职还要看我小时候的东西？妈之前发的 <a href="#mail/home">退园收条</a> 还在。<br>这个“水记”是什么意思……<a href="#archive/water">查一查旧站的登记习惯</a>。</div>`
}
function hr(p){
 const names={hr:'我的报到','hr/key':'周转房钥匙交接单','hr/check':'交接异议','hr/file':'行政岗待移交材料','hr/sign':'确认报到'}
 let t=names[p]||'领餐回单',html=''
 if(p==='hr/key')html=keyView()
 else if(p==='hr/check')html=check()
 else if(p==='hr/receipt')html=`<div class="hcOriginal">${slip('meal')}</div><p>4 月 6 日　B6 线　车上领餐回单</p><p><a href="#hr/check">核对签领原件</a>　<a href="#mail/jiang">查看原邮件</a></p>`
 else if(p==='hr/file')html=file()
 else if(p==='hr/sign')html=`<h3>现场交接预约</h3><p>姓名　沈沐清　　　证件资料　已核验<br>入职岗位　行政管理岗（驻站）<br>报到时间　2026 年 5 月 19 日 08:30<br>报到地点　北堤西翼　专车接送</p><p>原岗位留存物品须两人当面交接。现场可见上一位领用人。</p><div class="hrRemark">确认后将直接进入次日报到。若有疑问，可先暂缓签约。</div><p><button class="hcBtn" data-hh="sign">本人确认，前往报到</button>　<a href="#mail/offer">暂缓，返回邮箱</a></p>`
 else html=`<p>沈沐清，欢迎加入海禾食品。</p><table class="hTable"><tbody><tr><th>应聘部门</th><td>综合管理部　／　北堤档案室</td></tr><tr><th>招聘类别</th><td>2026 届春招　（免试）</td></tr><tr><th>经办人</th><td>薛洋</td></tr><tr><th>报到日</th><td>2026-05-19</td></tr></tbody></table><h3>请核对以下待办</h3><ol class="hcTodo"><li><a href="#hr/key">核对周转房钥匙交接单</a>　　${F('key')?'已查阅':'待查阅'}</li><li><a href="#hr/file">调取行政岗待移交材料</a>　　${F('record')?'已查阅':'待查阅'}</li><li><a href="#hr/sign">确认到岗意向</a></li></ol><p>发现签单疑点可前往 <a href="#hr/check">交接异议</a> 核对。　<a href="#sea">公司官网 ›</a></p>`
 return `<div class="hc"><header><div><a href="#sea">${hhIcon()} 海禾食品</a><span>员工报到系统</span><a class="mlauto" href="#mail/offer">返回邮箱</a></div></header><main><div class="hcNav"><b>沈沐清　/　春招</b>${Object.entries(names).map(([url,label])=>`<a class="${url===p?'here':''}" href="#${url}">${label}</a>`).join('')}</div><div class="hcSheet"><h1>${t}</h1>${html}</div></main><footer>洄津海禾食品股份有限公司　人力资源部　·　新员工服务平台</footer></div>`
}
window.companyPage=p=>p.startsWith('sea')?sea(p):hr(p)
function align(){
 let a=$id('shiftBar'),b=$id('fadeBar');if(!a)return
 $id('shiftDoc').style.transform='translateX('+a.value/5.2+'%)'
 $id('shiftDoc').style.opacity=b.value/100;$id('fadeNum').textContent=b.value+'%'
}
document.addEventListener('input',e=>{if(['shiftBar','fadeBar'].includes(e.target.id))align()})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-hh],[data-person],[data-line],[data-cardid]');if(!b)return
 const d=b.dataset
 if(d.person){let [n,t,desc]=identities[d.person];popup(n+'　'+t,portrait(d.person)+`<p>${desc}</p><button class="dBtn" data-hh="theme">${S.big?'切回标准版':'切换长辈版'}对比照片</button>`);return}
 if(d.line){if(d.line!=='B6')return $id('lineInfo').textContent='未找到临 2716 的记录。请核实 4 月 6 日派工联的接驳线。';S.line='B6';save();render();return}
 if(d.cardid){if(d.cardid!=='19')return $id('fileInfo').textContent=d.cardid==='14'?'姓名水记不符。沈、沐、清，一共几个字带水？':'班别与您的原始结算单不符。请确认是哪一班。';S.card='19';save();render();return}
 switch(d.hh){
 case 'theme':$id('drawer').close();S.big=!S.big;save();render();break
 case 'other':S.card='';save();render();break
 case 'align':$id('shiftBar').value=0;align();toast('定位十字已重合。拖动透明度交替查看。');break
 case 'check':
 if(Math.abs(Number($id('shiftBar').value))>2)return $id('checkInfo').textContent='请先对齐左右两侧的十字。'
 if([...document.querySelectorAll('[name=similar]:checked')].map(x=>x.value).join()!=='0,2')return $id('checkInfo').textContent='请只选两处。对比纸面污渍和签名上方的格线。'
 mark('signature');render();window.scrollTo(0,0);break
 case 'reverse':
 if(!F('record')){
 const source=document.querySelector('[name="penSource"]:checked')?.value
 if(source!=='wall'){
  $id('sourceNote').textContent=source?'课堂原带说完“好不好”就结束了。切换到另一条独立声轨，听 02:34 那一句。':'请先选一个声源。点“循环试听”，再切换课堂原带和墙内拾音进行比较。'
  return
 }
 mark('record');render()
 }
 $id('back19').scrollIntoView({block:'start'});break
 case 'sign':popup('确认到岗',`本次调查将结束。你可以在看完结局后返回此处。<div class="dlgRow"><button class="dBtn" data-u="close">再想想</button><button class="dBtn major" data-hh="confirm">确认报到</button></div>`);break
 case 'confirm':mark('accepted');go(F('complete')?'end/home':F('alerted')?'end/wait':'end/job');break
 }
})
})()
