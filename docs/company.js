(()=>{
'use strict'
const F=k=>S.flags[k]
window.hhIcon=()=>`<svg aria-hidden="true" viewBox="0 0 60 48" fill="currentColor"><path d="M3 27C10 12 22 6 41 5c-11 5-16 11-18 17C32 11 44 9 55 10c-13 4-21 10-25 18C19 21 12 23 3 27Z"/><path d="M1 31c21-15 37 13 57-7-12 26-38-1-57 7Zm6 5c20-6 28 11 44-1-11 17-30 0-44 1Z"/></svg>`
const identities=[['汪海宁','董事长','曾任海禾营养研究室主任。2018 年起主持董事会工作，兼任洄津市明汀教育基金理事。'],['陶润','总经理','负责供应链管理与园所合作。自 2012 年起负责老厂西翼更新与职工公寓改造项目。'],['周沛','副总经理','负责生产技术、留样管理与质量控制。兼任市海洋调查所声像资料保护项目企业联络人。']]
const goods=[['海禾深海鱼油','60 粒 / 瓶','选用小型深海鱼油，独立罐装。请避光置于阴凉干燥处。'],['鳕鱼蔬菜泥','80 克 / 罐','鳕鱼、马铃薯、胡萝卜。幼儿园订制装请依供货单单独验收，标有蓝船图样的批次不进入零售渠道。'],['长者鲜鱼蓉粥','220 克 / 盒','小火慢熬，米粒软糯。供应社区餐厅与养老机构。']]
function seaTitle(zh,en){return `<div class="hhTitle"><h1>${zh}</h1><small>${en}</small></div>`}
function products(){return `<div class="hhGrid">${goods.map(([name,size,desc],i)=>`<article><div class="foodImg" role="img" aria-label="${name}" style="background-position:${i*50}% center"></div><h3>${name}</h3><small>${size}</small><p>${desc}</p>${i===1?'<small>供货备案　北堤区教育局　BD-JY-2026-021</small>':''}</article>`).join('')}</div>`}
function portrait(i){return `<div class="hhFace" role="img" aria-label="${identities[i][0]}${S.big?'，颈侧现出三条深色鳃裂，瞳孔异常放大。':'工作照'}" style="background-position:${50*i}% ${S.big?100:0}%"></div>`}
function sea(p){
 let nav=[['sea','首页'],['sea/history','企业沿革'],['sea/product','产品中心'],['sea/team','管理团队']]
 let inside=''
 if(S.big&&p==='sea/history')mark('senior')
 if(p==='sea/history'){
 mark('history')
 inside=seaTitle('企业沿革','OUR HISTORY')+`<article class="hhArticle">
 <figure class="hhPhoto"><img src="img/factory.webp" alt="${S.big?'老厂附幼门楣是波纹上的纸船':'二厂旧照局部'}"><figcaption>${S.big?'1983 年秋　洄津市水产二厂附属幼儿园。纸船门徽沿用至今。<br>照片由 洄津市明汀幼儿园 提供，原址北堤旧站西翼。':'1983 年　老厂旧照（局部）<br>海禾食品档案室藏'}</figcaption></figure>
 <h3>一九八三年　北堤建厂初期</h3><p>原市水产二厂与市海洋调查所共同开展海鱼加工试验。同年九月，水产二厂附属幼儿园在旧站西翼开园，首批接收 36 名适龄幼儿。二厂从小罐头车间单独开出一条线，供应园内午餐。</p>
 <h3>一九九八年　改制更名</h3><p>企业正式启用“海禾”品牌，与原厂办园续签定点供餐协议。专用玻璃罐上依旧印着那只小纸船。</p>
 <h3>二〇一二年　老厂更新</h3><p>厂办园迁离北堤。原西翼建筑移交调查所，后由本公司承租。旧物交接登记沿用原有钥匙编号。</p>
 </article>`
 }else if(p==='sea/team'){
 if(S.big)mark('faces')
 inside=seaTitle('管理团队','MANAGEMENT')+`<div class="hhGrid">${identities.map(([n,title,desc],i)=>`<article><button class="plain faceBtn" data-person="${i}" title="查看原图">${portrait(i)}</button><h3>${n} <small>${title}</small></h3><p>${desc}</p></article>`).join('')}</div>`
 }else if(p==='sea/product')inside=seaTitle('产品中心','PRODUCTS')+products()
 else inside=`<div class="hhHero"><div><small>HAIHE FOODS　 /　 洄津 · 北堤</small><h1>从北堤渔港<br>到万家餐桌</h1></div></div><div class="hhBar"><strong>公司动态</strong><span>5 月 9 日　北堤厂区夜班用工情况说明已交洄津新闻采访组。</span></div>`+seaTitle('产品中心','PRODUCTS')+products()
 return `<div class="hh ${S.big?'hhLarge':''}"><div class="hhUpper"><div>洄津海禾食品股份有限公司 <button data-hh="theme">${S.big?'返回标准版':'长辈版'}</button></div></div><header class="hhHead"><div><a href="#sea" class="hhBrand">${hhIcon()}<span>海禾食品<small>HAIHE FOODS</small></span></a><nav>${nav.map(([url,n])=>`<a class="${p===url?'chosen':''}" href="#${url}">${n}</a>`).join('')}</nav></div></header><main>${inside}</main><footer>洄津海禾食品股份有限公司　　洄津市北堤区临港大道 18 号</footer></div>`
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
 if(d.person){let [n,t,desc]=identities[d.person];popup(n+'　'+t,portrait(d.person)+`<p>${desc}</p><button class="dBtn" data-hh="theme">${S.big?'切回标准版':'切换长辈版'}</button>`);return}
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
