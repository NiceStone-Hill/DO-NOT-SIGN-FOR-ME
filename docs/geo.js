/* 洄津市海洋调查所 / 洄津地图。地形、台站及道路均为虚构。 */
(() => {
'use strict';
const $ = s => document.querySelector(s);
const has = key => Boolean(S.flags && S.flags[key]);
const escape = str => String(str).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const logo = `<svg viewBox="0 0 76 76" aria-hidden="true" class="gj-logo"><circle cx="38" cy="38" r="36" fill="#09608b"/><circle cx="38" cy="38" r="31" fill="none" stroke="#d8f9fa"/><path d="M10 40Q23 32 36 39T65 39M12 46Q23 39 36 46T64 46M18 52Q23 47 36 53T58 54" stroke="white" fill="none" stroke-width="2.8"/><path d="M13 27Q32 21 37 29Q43 18 63 19Q47 22 38 36Q31 27 13 27" fill="white"/></svg>`;
const pin = `<svg viewBox="0 0 32 38" aria-hidden="true"><path d="M16 37S1 23 1 15a15 15 0 0130 0c0 8-15 22-15 22" fill="#2465d2"/><circle cx="16" cy="15" r="9" fill="#fff"/><path d="M10 21l4-9 8-4-4 9Z" fill="#f36144"/><path d="M10 21l4-9 4 5Z" fill="#235fd0"/></svg>`;
const nav = [
 ['archive','馆藏目录'],['archive/code','台号查询'],['archive/ship','船舶声档'],['archive/grad','水听站记录'],['archive/water','航海民俗'],['archive/plan','房产图纸']
];
const files = [
 ['GX-81/016','archive/ship','“归汛”号冰缘联测 · 返航录音（摘录）','1981.04.27','极地　船医　冰下　漂冰'],
 ['BD-86/007','archive/grad','水产二厂附幼首届毕业仪式现场','1986.07.10','北堤　明汀　汪海宁　幼儿园　典礼'],
 ['SH-91/024','archive/water','船上旧规矩 · 名册中的“水记”','1991.11.03','习俗　回航　船员　名字　偏旁'],
 ['JB-12/017','archive/plan','北堤西翼 · 旧园舍移交簿与房屋图纸','2012.08.19','钥匙　K-17　K17　幼儿园　西翼　改建　竣工'],
 ['KF-26/002','archive/code','听音辨台 · 从带头音查观测站','2026.05.09','摩斯　电码　台号　长短音　摩尔斯　编号　原带　音频']
];
function portal(route,section) {
 const navLinks=nav.map(([key,label])=>`<a href="#${key}" ${key===route?'aria-current="page"':''}>${label}</a>`).join('');
 const active=nav.find(([key])=>route===key)?.[1] || '馆藏目录';
 return `<div class="gj-archive">
 <header class="gj-head">
 <div class="gj-top"><div class="gj-container"><span>洄津市海洋调查所　·　数据资料中心</span><a href="#atlas">洄津地图</a><a href="#mail">邮箱</a></div></div>
 <div class="gj-masthead"><div class="gj-container"><a href="#archive" class="gj-title">${logo}<span>洄津海洋声档馆<small>HUIJIN MARINE SOUND ARCHIVE</small></span></a>
 <form class="gj-search" data-geo-form="search" role="search"><input name="term" type="search" placeholder="题名、台号或档号" aria-label="检索馆藏" maxlength="36"><button>检索</button></form></div>
 <svg class="gj-waves" aria-hidden="true" viewBox="0 0 1440 126" preserveAspectRatio="none">${Array.from({length:19},(_,i)=>`<path d="M0 ${86+i*2}Q260 ${167-i*2} 560 ${88+i*2}T890 ${72+i*3}T1440 ${12+i*3}"/>`).join('')}</svg></div>
 <nav class="gj-nav"><div class="gj-container">${navLinks}</div></nav></header>
 <main class="gj-container gj-content"><div class="gj-crumb">当前位置　<a href="#archive">声档馆首页</a>　&gt;　${active}</div>${section}</main>
 <footer class="gj-footer"><div>洄津市海洋调查所数据资料中心　主办　　|　　站内录音按档案授权范围开放</div><div><a href="#archive">馆藏目录</a>　·　<a href="#atlas">查阅站区地图</a>　·　<a href="#paper">洄津地方报刊</a></div></footer></div>`;
}
function results(query='') {
 const v=query.trim().toLowerCase();
 const list = files.filter(row=>row.join(' ').toLowerCase().includes(v));
 return `<div class="gj-sectiontitle"><strong>${query?`检索“${escape(query)}”`:'馆藏索引'}</strong><span>开放条目　${list.length} 件</span></div>${list.length?`<div class="gj-list"><div class="gj-row gj-labels"><span>档号</span><span>题名</span><span>形成日期</span></div>${list.map(([num,url,label,date])=>`<a class="gj-row" href="#${url}"><span>${num}</span><span>${label}</span><span>${date}</span></a>`).join('')}</div>`:'<div class="gj-advice">未找到相关馆藏。可试试“水记”“北堤”或“毕业”。</div>'}${query?'<a class="gj-link" href="#archive">查看完整目录</a>':''}`;
}
function home(query='') {
 return `${!query?`<div class="gj-front">
 <a class="gj-feature" href="#archive/ship"><img src="img/ship.webp" alt="归汛号在冰缘水域航行的资料照片"><span>“归汛”号重返母港　｜　1981 年春</span></a>
 <div><div class="gj-sectiontitle"><strong>馆讯</strong><span>2026 年 5 月</span></div>
 <h2><a href="#archive/code">海洋开放日　听一听，声音从哪里来？</a></h2>
 <p>录音开头的那串短哨，是旧设备给自己盖的章。开放日新增数字电码对照表，试着从一段录音里认出它的台号。</p>
 <div class="gj-links"><a href="#archive/code">台号查询与电码表</a><a href="#atlas">旧站区地图</a></div>
 <div class="gj-note">本站提供双声道资料分轨试听。转写稿保留口误、停顿与来源未明的声响。</div></div></div>`:''}
 ${results(query)}
 <section class="gj-guides"><h3>查档说明</h3><p>编号如有三位数字，请直接在右上角检索。图纸按台址归档，旧址更名者请先在地图上核对。未注明日期的手记按捐赠人所附便笺著录。</p></section>`;
}
function catalogArticle(idx,category,main,links) {
 const [id,,title,date]=files[idx];
 return `<article class="gj-article"><div class="gj-series">${category}　 /　${id}</div><h1>${title}</h1><div class="gj-meta">形成日期　${date}　　　整理　声像资料室</div>${main}<aside class="gj-related"><b>相关资料</b>${links.map(([url,t])=>`<a href="#${url}">${t}　›</a>`).join('')}</aside></article>`;
}
function ship(){
 return catalogArticle(0,'海洋调查船录音',`
 <p>冰缘联测队回航前的最后一次校时。原带两路走时一致，甲路接驾驶台，乙路接船底水听器。请分别听船长和水下的声音，留意同一句话的先后。</p>
 ${tape('ship')}
 <figure class="gj-plate"><img src="img/ship.webp" alt="归汛号冰缘联测照片"><figcaption>图 16　“归汛”号　｜　第一次冰缘联测队移交</figcaption></figure>
 <h2>随带附件　船医手记</h2>
 <blockquote class="gj-hand">四月二十七日　晴<br>我又去听了一遍。冰底下那位，知道船长下一句想说什么。<br><br>昨夜我记起自己钻进海床，等冰退去。可那时离我出生，还差三百万年。<br><br>早饭时，轮机长把我梦里那条裂缝画在了桌布上。我没跟他提过。</blockquote>
 <p>回港后，联测样本暂存北堤站地下海水池。1983 年春，船医及另两位船员受聘担任水产二厂附属幼儿园的保健顾问。二厂负责供餐，试办班借用站房西翼。</p>
 <p class="gj-footnote">资料来源　船员家属捐赠。手记保留原文，未作事实订正。</p>`,
 [['archive/grad','北堤地下池监听带'],['archive/water','船员旧俗与水记'],['archive/code','录音台号查询']]);
}
function graduation(){
 return catalogArticle(1,'北堤站原带',`
 <p>银船胸针颁发时的同期录音。左路接礼堂扩声，右路为站内地下海水池常开水听器。请切换“典礼现场”和“池底水听器”，听听同一秒内的两种回答。</p>
 <div class="gj-band">典礼顺序　　07 汪海宁　　 02 何清　　 11 高泽　　 04 林渊</div>
 ${tape('grad')}
 <details class="gj-fold gj-reverse"><summary>查看磁带盒背面的观察记录</summary>
 <div class="gj-inlay"><strong>二厂附幼　毕业观察　07 号</strong><p>复评用带　甲，原声范本。乙，池内跟读者。</p><p>家长复评选择乙。乙已接管身体，甲仅能通过池底传声。家长未察觉，正常接走。</p><p class="gj-pencil">以后典礼前把右路拔掉。台下听见了。</p></div>
 <p>卷内另夹一张午睡登记单。海禾前身二厂供应的鱼泥下，多了一行后来被划掉的字。</p>
 <blockquote class="gj-hand">洄质只在园内使用。睡着时池里听得见梦，醒着就听不见。梦里没提过的，复评时请家长补上。孩子离开西翼以后，不再有变化。</blockquote></details>
 <p class="gj-footnote">1986 年首批留园四人。西翼原午睡室与海水池共用一块顶板。2019 年改建时，拾音线路仍留在原处。</p>`,
 [['garden/vote','当年的家长复评票'],['archive/plan','原午睡室与改建图'],['archive/ship','冰缘联测原带'],['hr/file','待移交材料']]);
}
function water(){
 return catalogArticle(2,'口述史资料',`
 <div class="gj-band">访问对象　　“归汛”号老事务长　罗燕　　　记录方式　　手抄</div>
 <p>“头趟出海，名字得有水。老辈儿说，去的时候跟着水走，回来时水就认得路。没水的呢？拿钢笔在名儿边上添一点。我收过的名册，角上全是墨疙瘩。”</p>
 <h2>附录　船员名册抄录举例</h2>
 <p>沿岸各船习惯不同。二厂船队只数带 <b>三点水（氵）</b> 或 <b>四点底（灬）</b> 的字。一个字只记一水，按姓名合计。不数笔画，也不看读音。</p>
 <div class="gj-register"><div><span>姓名</span><span>分字记号</span><span>水记</span></div>
 <div><span>罗燕</span><span>罗　<span class="gj-ink">燕</span></span><span>一</span></div>
 <div><span>江澄</span><span class="gj-ink">江　澄</span><span>二</span></div>
 <div><span>海清波</span><span class="gj-ink">海　清　波</span><span>三</span></div></div>
 <p>“后来厂里给幼儿园也印了这种表。名字裁掉，水记可没裁。把哪个班、哪年哪月走的放一块儿看，还能把那孩子找出来。”</p>
 <p class="gj-footnote">整理人注　第二、三行为整理时增补的示例，并非原船员。</p>`,[['hr/file','查阅行政岗待交接材料'],['mail/home','找出退园年月'],['archive/ship','归汛号联测录音'],['archive/grad','二厂附幼旧录音']]);
}
const morse=['-----','.----','..---','...--','....-','.....','-....','--...','---..','----.'];
const strip = s => `<span class="gj-glyphs" aria-hidden="true">${[...s].map(v=>`<i class="${v==='-'?'long':'short'}"></i>`).join('')}</span>`;
const say = s => [...s].map(v=>v==='-'?'长':'短').join(' ');
function lookupSuccess() {
 return `<div class="gj-point"><strong>302 台　北堤东端旧水听站</strong><p>站房西翼，北窗外并排两株杨树。出楼往正东是红灯桩，往南才到接驳车下客处。西侧白灯桩为另一座站。</p>
 <a class="gj-action" href="#atlas">在地图上核对旧址　›</a>${has('map')?'<a class="gj-link" href="#archive/plan">调阅房屋图纸</a>':''}</div>`;
}
function code() {
 return catalogArticle(4,'开放日讲义',`
 <p>录音开始处有三组长短音，设备用它们报出自己的台号。每位五声，长停顿换位。短音记作点，长音记作划。譬如四短一长，对照下表读作 4。</p>
 ${has('glyph')?`<h2>送检录音　B6 夜班试听带</h2>
 ${tape('night')}
 <div class="gj-strip" aria-label="台号时长印带">${[3,0,2].map((d,i)=>`<button type="button" data-gj-beep="${i}" aria-label="重听第${i+1}组，${say(morse[d])}">${strip(morse[d])}<small>${say(morse[d])}</small></button>`).join('')}</div>
 <div class="gj-bandnote"><span>开头三组音的时长印带，点任一组重听</span><button type="button" data-gj-beep="all">▶　连播三组</button></div>`:
 '<p class="gj-band">此页可核对三位数字台号。要对照夜班原带，请先在<a href="#board/work">“当晚结”招工帖</a>找出旧帖里的四个异体字，调取完整试听文件。</p>'}
 <h2>数字电码表</h2>
 <div class="gj-digits">${morse.map((s,n)=>`<button type="button" data-gj-digit="${n}" aria-label="数字${n}，${say(s)}"><b>${n}</b>${strip(s)}</button>`).join('')}</div>
 <form data-geo-form="code" class="gj-codeform"><label for="gj-number">台号</label><input id="gj-number" name="code" inputmode="numeric" maxlength="3" pattern="[0-9]{3}" value="${has('code')?'302':''}" placeholder="三位" aria-label="输入三位台号" autocomplete="off"><button class="gj-action">查台号</button><button type="button" class="gj-clear" data-gj-clear>清空</button></form>
 <div class="gj-help">可直接输入台号，也可依次点击表中数字。</div>
 <div id="gj-found" role="status">${has('code')?lookupSuccess():''}</div>`,
 [['board/work','查看原招工帖'],['atlas','洄津地图'],['archive/water','查阅水记规则']]);
}


const rooms=[
 ['值班室','楼梯','太阳班','月亮班','星星班','厨房','库房','小礼堂','保健室','活动室'],
 ['资料室','楼梯','3 号','4 号','5 号','休息室','器材室','1 号','2 号','机房']
];
const trees = `<svg viewBox="0 0 60 24" aria-hidden="true"><g stroke="currentColor" fill="none" stroke-width="1.3">${[16,43].map(x=>`<circle cx="${x}" cy="12" r="10"/><path d="M${x} 3v18m-9-9h18m-15-6 12 12m0-12-12 12"/>`).join('')}</g></svg>`;
function floor(modern) {
 const rotated=modern&&!S.gjUpright&&!has('location');
 const layout=rooms[modern?1:0].map((t,i)=>[t,i]);
 if(rotated)layout.reverse();
 return `<div class="gj-floor ${modern?'gj-new':''} ${rotated?'gj-flipped':''}">
 <div class="gj-plandate"><strong>${modern?'2019　西翼竣工图':'2012　原园舍移交图'}</strong><span>${modern?'图号09–B':'图号09–A'}</span></div>
 <div class="gj-planreg"><span class="gj-twin">${trees}</span><span class="gj-north">北 <b>${rotated?'▼':'▲'}</b></span>
 <div class="gj-blocks">${layout.map(([t,i],k)=>{
 const tag=modern?'button':'span';
 const label=t.replace(' 号','号听音间');
 const attr=modern?` type="button" aria-label="${label}" data-gj-room="${i}" data-was="${rooms[0][i]}"`:'';
 return `${k===5?'<span class="gj-aisle">内　走　廊</span>':''}<${tag}${attr} class="${i===1?'gj-stairs':''} ${i===3&&(!modern||has('location'))?'gj-target':''}">${t}</${tag}>`;
 }).join('')}</div></div><div class="gj-keynote">${modern?'点选房间，在收发簿中查询用途':'钥匙 K-17　月亮班午睡室'}</div></div>`;
}
function receipt(){
 return `<div class="gj-point"><strong>北堤东端旧水听站西翼　4 号听音间</strong>
 <div class="gj-slip"><span>夜班收发簿　2026.05.17</span><div><b>22:18</b>　B6 班　夜间餐两份　已放门外</div><div><b>22:42</b>　临 2716　餐具由值班员代收</div><div class="gj-pencil">锁舌卡，钥匙不在里面，明早等人来开。</div></div>
 <p>已保存含台号、站址和房间的定位图。可先发给家属，再继续查档。</p>
 <a class="gj-action" href="#compose">写信给家属</a><a class="gj-link" href="#archive/grad">听池底录音</a><a class="gj-link" href="#hr">核对报到材料</a></div>`;
}
function planwork(){
 const upright=S.gjUpright||has('location');
 return `<div class="gj-compare"><div class="gj-boards">${floor(false)}${floor(true)}</div>
 <div class="gj-tools">${!has('location')?`<button type="button" class="gj-action" data-gj-flip>↻　${upright?'转回原图':'旋转半圈'}</button>`:''}
 ${upright?'<button type="button" class="gj-layerbtn" aria-pressed="false" data-gj-overlay>叠看旧图</button>':''}
 <span>${upright?'北针对齐，双树和楼梯已经重合。':'竣工图的北针朝下，先把它翻正。'}</span></div>
 <div role="status" id="gj-roomout">${has('location')?receipt():''}</div></div>`;
}
function plan() {
 let main=`<p>2012 年 8 月，明汀幼儿园迁址。西翼交回调查所，后由海禾食品租用。房屋改建时保留楼梯，北侧的两株杨树原地保留。</p>`;
 if (!has('map')) {
   main+=`<div class="gj-gate"><h2>请先核对旧址</h2>
   <p>北堤保留了三座旧楼。请先按录音台号查本站的位置，再在地图上选出对应房屋。</p>
   <a class="gj-action" href="${has('code')?'#atlas':'#archive/code'}">${has('code')?'去地图核对':'查询原带台号'}</a></div>`;
 } else {
   main+=`<h2>钥匙移交附表</h2><p>领用单上的 <a href="#hr/key">K-17</a> 对应月亮班午睡室，旧门牌已拆。对齐两张图的北针，找出双树正下方的同一间房。点选竣工图上的房间查收发簿。</p>
   ${planwork()}
   <details class="gj-fold"><summary>按文字方位查房间</summary><p>旧午睡室在北排，楼梯以东第二间。旋转后，竣工图北排从左往右是资料室、楼梯、3 号、4 号、5 号。</p></details>`;
 }
 return catalogArticle(3,'地籍档案',main,[['atlas','洄津地图'],['archive/ship','归汛号原带'],['archive/grad','毕业典礼原带'],['hr','海禾报到页']]);
}

// The map uses an invented local coordinate system. All roads and blocks are drawn here.
const arrow=`<svg viewBox="0 0 30 40" aria-hidden="true"><path d="M15 4L28 36 15 29 2 36Z" fill="#fff" stroke="#405b6b" stroke-width="1.2"/><path d="M15 4L15 29 2 36Z" fill="#405b6b"/></svg>`;
const sites=[
 ['A',652,385,'西堤旧仓','白灯桩以东，邻近冷藏库','这里靠近白灯桩。旧档说要找东端的红灯桩，往右沿北堤路继续找。'],
 ['B',968,363,'东堤西翼楼','双杨树以南、红灯桩以西','两棵杨树在楼北，红灯桩在正东。地籍与 302 台西翼移交记录相符。'],
 ['C',945,564,'客运值班楼','B6 接驳下客处旁','这里是门岗和值班楼。看接驳车下客处往北，沿杨树路还有一排老房子。']
];
const institutions = {
 '明汀幼儿园':['garden','老港区新园 · 2012 年迁入','园方网站'],
 '海禾食品':['sea','北堤区临港大道 18 号','企业网站'],
 '市海洋调查所':['archive','数据资料中心 · 旧台站查档','海洋声档馆'],
 '二厂冷库':['sea/history','原市水产二厂旧址','查看厂史']
};
const labels=[
 ['北堤公园',779,291,'park'],['白灯桩',563,409,'light'],['红灯桩',1083,394,'beacon'],
 ['洄津湾',1174,236,'bay'],['西锚地',433,219,'sea'],['双杨树',968,278,'tree'],['二厂冷库',716,345,'factory'],
 ['泊园里',759,492,'place'],['南  栈  桥',1090,509,'sea'],['货运站',538,612,'factory'],['市海洋调查所',694,612,'archive'],['滨港广场',1050,648,'place'],
 ['海滨路',680,544,'road'],['杨树路',897,514,'road',-90],['桂海路',772,612,'road',90],
 ['北堤路',797,418,'road'],['长汀桥',550,488,'road'],['榆安路',387,493,'road',-90],['长汀河',546,688,'sea',-71],['洄津港客运码头',1150,751,'sea'],
 ['老港区',721,758,'district'],['明汀幼儿园',824,868,'school'],['海禾食品',359,750,'factory'],['海洋馆',856,682,'school'],['潮北里',283,598,'place'],['汀 兰 苑',283,819,'place'],
 ['渔港码头',252,384,'sea'],['白帆路',211,666,'road'],['鸣沙岛',1320,522,'park'],['南堤码头',1204,1012,'place'],['新浜路',970,999,'road'],['临港大道',280,775,'road',-15],
 ['静苑',913,788,'place'],['梁港街',670,923,'road'],['栈道公园',1106,906,'park'],['东渡湾',1356,806,'bay'],['北　堤　区',786,195,'district']
];
const coast= 'M-50 460L164 410L260 432 305 418 348 426 456 397 495 406 535 455 565 451 590 429 607 330 701 320Q755 251 846 276L950 268L1036 292 1025 332 1074 347 1074 369 1036 381 1066 422 1026 453 1037 514 1007 543 1021 607 1099 594 1116 638 1065 656 1088 718 1016 744 1037 786 1111 820 1155 866Q1135 921 1197 947L1291 949 1354 1066 1529 1152 1660 1210 -50 1210Z';
const streets = [
 ['M-50 828Q231 740 437 744T854 712Q1058 674 1180 962L1260 1290',18,true],
 ['M-50 496Q197 510 356 490H605L693 417 1084 417',14],
 ['M-50 604L401 542H1006L1056 510',15,true],
 ['M85 440V1290M242 423L255 663 305 1160M387 407V706L311 973V1210M511 445L491 758 518 1150M626 321V419L599 487 614 685 541 785 565 1124',9],
 ['M770 328L770 691 696 842 743 1200',12],['M897 275L897 609 968 708 972 978',12],['M274 665L768 665H964L1118 649',10],
 ['M571 876L655 838 857 809 1048 835L1159 883M-50 966L495 848 782 923 1185 924',10],
 ['M989 328V452L952 497H787V561M494 598H760M641 695V493H866M415 570V740M90 670H323L456 639M641 353H730M1042 973L843 1043 752 970',6],
 ['M339 408L351 490 362 585 336 741M255 577H76M386 683L491 667M706 547V664M837 354V616M913 586L1017 595M230 920L139 731 118 496M631 1058L580 1007 511 978M612 738V984M72 878L311 810M896 755L851 932',5]
];
const routeLine='M286 799L373 745 568 741 614 685 613 543 898 543 946 542';
function townBlocks(){
 let seed=14;
 const r=()=>{seed=seed*16807%2147483647;return seed/2147483647;};
 let out='';
 for(let y=316;y<1190;y+=81)for(let x=5;x<1300;x+=119){
  if(x>1050&&y<548||x<561&&y<387)continue;
  const park=r()<.13;
  out+=`<rect x="${x}" y="${y}" width="113" height="75" fill="${park?'#d2edca':r()>.58?'#edece8':'#e8e8e5'}"/>`;
  if(park)continue;
  const w= Math.floor(r()*17+13);
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
   if(r()>.15)out+=`<rect x="${x+4+j*37}" y="${y+4+i*18}" width="${j==1?w+6:w}" height="10" stroke="#d2d5d4" stroke-width=".7" fill="#dcdfde"/>`;
  }
 }
 return out;
}
let cachedMap='';
function mapBase(){
 if(cachedMap)return cachedMap;
 const paths=layer=>streets.map(([d,w,trunk])=>`<path d="${d}" fill="none" stroke="${layer===0?'#d6d6cd':trunk?'#ffe9af':'#fff'}" stroke-width="${w+(layer===0?2:0)}" stroke-linejoin="round"/>`).join('');
 cachedMap=`
 <defs><clipPath id="gj-coast"><path d="${coast}"/></clipPath>
 <g id="gj-ship" transform="rotate(-19)"><path d="M-4 9v-15L0 -12 4 -6V9Z" stroke="#8dc1cc" fill="#f4fafb"/><rect x="-2" y="-4" width="4" height="7" fill="#9fc6d4"/></g>
 <g id="gj-light"><path d="M0-19L5-14 4-6 6 0H-6L-4-6 -5-14Z" fill="currentColor" stroke="#6a757e" stroke-width=".85"/><path d="M-4-8H4M-6-14H6" stroke="#6a757e" stroke-width="1.7"/></g>
 <g id="gj-tree"><path d="M0 0v-9" stroke="#755937" stroke-width="3"/><ellipse cx="0" cy="-13" rx="7" ry="11" fill="#52a869" stroke="#fffeef" stroke-width="1.1"/></g>
 </defs>
 <rect x="-3500" y="-3500" width="8600" height="8200" fill="#b2dedd"/>
 <g fill="none" stroke="#d9eeee" stroke-width="1.35" stroke-dasharray="7 7">
 <path d="M1112 610Q1265 495 1414 10M1055 459Q1145 446 1197 395T1433 260M590 51Q571 238 527 316T476 381"/>
 </g>
 <path d="M1251 527L1252 499 1272 486 1321 477 1350 485 1389 469 1406 500 1396 548 1355 563 1272 550Z" fill="#b8dfbd" stroke="#91cdb0" stroke-width="3"/>
 <path d="${coast}" fill="#f9faf7" stroke="#d6eadf" stroke-width="5"/>
 <path d="M607 378H556M1030 504H1098V466M1072 613L1219 558M1113 707L1244 658M1034 788L1155 765" stroke="#b6c6c6" fill="none" stroke-width="13"/>
 <path d="M607 378H556M1030 504H1098V466M1072 613L1219 558M1050 732L1244 658M1034 788L1155 765" stroke="#edece5" fill="none" stroke-width="9"/>
 ${[[444,315],[499,319],[435,364],[487,368],[1117,472],[1092,445],[1168,595],[1213,581],[1307,334],[1440,513],[1189,701],[1241,736],[1402,821],[1444,882]].map(([x,y])=>`<use href="#gj-ship" x="${x}" y="${y}"/>`).join('')}
 <g clip-path="url(#gj-coast)">
 ${townBlocks()}
 <path d="M687 322Q766 239 975 260L1051 310 998 339 939 320 898 335 785 323Z" fill="#bce4bd"/>
 <path d="M714 310Q742 306 791 313T884 306L961 292 1020 302" stroke="#fffdf0" stroke-width="5" fill="none"/>
 <path d="M589 405Q521 486 553 551C607 679 463 717 537 803S369 975 431 1194" stroke="#b3dfdf" stroke-width="37" fill="none"/>
 <path d="M624 560H754V647H624ZM803 634H899V692H803ZM778 831H895V895H778Z" fill="#dce6ef"/>
 <path d="M907 327H1015V401H907ZM615 337H682V405H615ZM919 550H982V598H919Z" fill="#fcf3da" stroke="#dbd4bc"/>
 <path d="M920 348H1000V379H920ZM627 360H673V383H627ZM919 558H968V580H919Z" fill="#d0c1a4" stroke="#bcb095"/>
 ${paths(0)}${paths(1)}
 <path d="M436 701L550 663 611 640 668 639 842 713 909 731" stroke="#a7a7a7" stroke-width="3" fill="none" stroke-dasharray="2 3"/>
 <g class="gj-b6route"><path d="${routeLine}" fill="none" stroke="white" stroke-width="8" stroke-linejoin="round"/>
 <path d="${routeLine}" fill="none" stroke="#3a81db" stroke-width="4.6" stroke-linejoin="round"/>
 ${[[373,745],[614,685],[613,543],[898,543],[946,542]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" stroke="#236fc8" stroke-width="3" fill="#fff"/>`).join('')}</g>
 </g>
 <g class="gj-poi">${labels.map(([t,x,y,k,r=0])=>`<text transform="translate(${x},${y}) rotate(${r})" class="gj-m-${k}" ${institutions[t]?`data-gj-institution="${t}" role="button" tabindex="0"`:''}>${t}</text>`).join('')}</g>
 <use href="#gj-light" x="1083" y="370" color="#e35341"/><use href="#gj-light" x="563" y="382" color="white"/>
 <use href="#gj-tree" x="960" y="308"/><use href="#gj-tree" x="976" y="308"/>
 <g class="gj-b6route"><rect x="975" y="531" width="123" height="25" fill="#2367bc" rx="3"/><text x="1036" y="549" fill="white" font-size="15" text-anchor="middle">B6 接驳下客处</text></g>`;
 return cachedMap;
}


const camera={cx:827,cy:445,z:1,w:808,h:590}, drag={active:false};
let watchMap;
function mapDetail(id) {
 const site=sites.find(s=>s[0]===id);
 if(!site)return `<p>请点选地图上的 A、B 或 C 标记，查看地块信息。</p>`;
 const correct=site[0]==='B'&&has('code');
 const msg=has('code')?site[5]:'已选中这座旧楼。先查录音台号，才能和旧档案匹配。';
 return `<div class="gj-selected ${correct?'matched':''}"><strong>${site[0]}　${site[3]}</strong><p>${msg}</p>
 ${correct?'<a href="#archive/plan">调阅房屋图纸　›</a>':!has('code')?'<a href="#archive/code">去查台号　›</a>':''}</div>`;
}
function atlas(){
 const choice=has('map')?'B':'';
 const info=has('code')?'302 台在北堤东端。站房北窗外有<b>两棵杨树</b>，往正东看是<b>红灯桩</b>。':'台号待核对。<a href="#archive/code">查录音的三位台号</a> 后可调阅移交图。';
 const markup=`<div class="gj-atlas">
 <header class="gj-at-head"><a href="#atlas" class="gj-at-logo">${pin}洄津地图</a><span class="gj-at-city">北堤区</span>
 <form role="search" data-geo-form="poi"><input autocomplete="off" type="search" name="place" placeholder="找地点、道路、接驳线" aria-label="地图搜地点" maxlength="30"><button>搜索</button></form>
 <a href="#archive" class="gj-at-return">声档馆</a></header>
 <div class="gj-at-body">
 <aside class="gj-side"><h1>北堤旧站区</h1><p class="gj-sideinfo">${info}</p>
 <div class="gj-at-sites">${sites.map(([id,x,y,title,brief])=>`<button data-gj-site="${id}" aria-pressed="${choice===id}"><i>${id}</i><span>${title}<small>${brief}</small></span></button>`).join('')}</div>
 <div class="gj-at-details" role="status">${mapDetail(choice)}</div>
 <div class="gj-sidefoot">资料来源　站区更新测绘组<br>历史名称，供移交核对使用</div></aside>
 <div class="gj-mapstage">
 <svg id="gj-world" viewBox="423 150 808 590" width="100%" height="100%" tabindex="0" aria-label="洄津北堤地图，可以拖动或用方向键移动，加减键缩放。可在地点列表选择标记。">
 ${mapBase()}
 <g id="gj-query-pin" hidden style="display:none;pointer-events:none"><ellipse rx="49" ry="15" fill="none" stroke="#2466d3" stroke-width="1.65"/></g>
 ${sites.map(([id,x,y,title])=>`<g transform="translate(${x},${y})" data-gj-site="${id}" aria-pressed="${choice===id}" aria-label="选取${id}，${title}" class="gj-marker" role="button" tabindex="0"><g class="gj-mark">
 <circle r="27" fill="transparent"/><path d="M0 9Q-16 -7 -16 -16A16 16 0 0 1 16 -16Q16 -7 0 9Z" stroke-width="1.8" stroke="white"/><text y="-10" font-family="Arial" text-anchor="middle" fill="white" font-weight="bold" font-size="17">${id}</text></g></g>`).join('')}
 </svg>
 <div class="gj-mapmode"><button data-gj-layer="standard" aria-pressed="false">地图</button><button data-gj-layer="route" aria-pressed="true">B6 接驳线</button></div>
 <div class="gj-compass">北${arrow}</div>
 <div class="gj-maptools"><button data-gj-zoom="+" aria-label="放大地图">＋</button><button data-gj-zoom="-" aria-label="缩小地图">－</button><button data-gj-zoom="0" aria-label="复位地图">复位</button></div>
 <div class="gj-scale">100 米</div>
 <div class="gj-attribution">洄津城市图志　2026.04　·　虚构示意图</div>
 <div id="gj-at-note" role="status" hidden></div></div>
 </div></div>`;
 requestAnimationFrame(setupAtlas);
 return markup;
}
function centerMap(reset=false){
 const svg=$('#gj-world');
 if(!svg)return;
 if(reset)Object.assign(camera,{cx:827,cy:445,z:1});
 const {width,height}=svg.getBoundingClientRect();
 if(!width||!height)return;
 const base=Math.max((width<760?684:822)/width,428/height);
 const s=base/camera.z;
 camera.w=width*s;camera.h=height*s;
 const clamp=(c,half,max)=>Math.max(half,Math.min(max-half,c));
 camera.cx=camera.w>1600?800:clamp(camera.cx,camera.w/2,1600);
 camera.cy=camera.h>1150?575:clamp(camera.cy,camera.h/2,1150);
 svg.setAttribute('viewBox',[camera.cx-camera.w/2,camera.cy-camera.h/2,camera.w,camera.h].join(' '));
 svg.style.setProperty('--gj-s',Math.max(.71,Math.min(1.52,s)));
 svg.style.setProperty('--gj-type',Math.max(.84,Math.min(1.75,Math.pow(s,.72))));
 const scale=$('.gj-scale');
 const interval=s>.97?200:s<.39?50:100;
 scale.textContent=interval+' 米';scale.style.width=interval*.53/s+'px';
}
function setupAtlas() {
 const svg=$('#gj-world');
 if(!svg)return;
 centerMap(true);
 if(window.ResizeObserver){watchMap=new ResizeObserver(()=>centerMap());watchMap.observe(svg);}
 svg.addEventListener('wheel',e=>{
   e.preventDefault(); if(!e.deltaY)return;
   const r=svg.getBoundingClientRect();
   zoom(e.deltaY<0?1.2:.835,(e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5);
 },{passive:false});
 svg.addEventListener('pointerdown',e=>{
   if(e.target.closest('[data-gj-site],[data-gj-institution]')||e.button!==0)return;
   svg.setPointerCapture(e.pointerId);
   Object.assign(drag,{active:true,x:e.clientX,y:e.clientY,cx:camera.cx,cy:camera.cy});
 });
 svg.addEventListener('pointermove',e=>{
   if(!drag.active||!svg.hasPointerCapture(e.pointerId))return;
   const scale=camera.w/svg.getBoundingClientRect().width;
   camera.cx=drag.cx-(e.clientX-drag.x)*scale;camera.cy=drag.cy-(e.clientY-drag.y)*scale;
   centerMap();
 });
 svg.addEventListener('lostpointercapture',()=>drag.active=false);
 svg.addEventListener('keydown',e=>{
   const target=e.target.closest('[data-gj-site]');
   if(target&&(e.key===' '||e.key==='Enter')){e.preventDefault();choose(target.dataset.gjSite);return;}
   if(e.target.dataset.gjInstitution&&(e.key===' '||e.key==='Enter')){e.preventDefault();findMap(e.target.dataset.gjInstitution);return;}
   const cmd={ArrowLeft:()=>camera.cx-=50,ArrowRight:()=>camera.cx+=50,ArrowUp:()=>camera.cy-=50,ArrowDown:()=>camera.cy+=50,'+':()=>zoom(1.25),'-':()=>zoom(.8),Home:()=>centerMap(true)};
   if(Object.hasOwn(cmd,e.key)){e.preventDefault();cmd[e.key]();centerMap();}
 });
}
function zoom(f,x=0,y=0){
 const old=camera.z;
 camera.z=Math.max(.69,Math.min(3,old*f));
 camera.cx+=x*camera.w*(1-old/camera.z);
 camera.cy+=y*camera.h*(1-old/camera.z);
 centerMap();
}
function mapPin(x,y,message=''){
 const el=$('#gj-query-pin');
 el.style.display=x===null?'none':'';
 el.removeAttribute('hidden');
 if(x!==null)el.setAttribute('transform',`translate(${x},${y})`);
 const status=$('#gj-at-note');
 status.textContent=message;
 status.hidden=!message;
}
function choose(id) {
 const site=sites.find(s=>s[0]===id);
 if(!site)return;
 if(id==='B'&&has('code'))mark('map');
 document.querySelectorAll('[data-gj-site]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.gjSite===id)));
 $('.gj-at-details').innerHTML=mapDetail(id);
 mapPin(null,null);
 if(camera.z>1.35||Math.abs(camera.cx-site[1])>camera.w*.36||Math.abs(camera.cy-site[2])>camera.h*.33){
  camera.cx=site[1];camera.cy=site[2]-20;centerMap();
 }
}
function findMap(q){
 q=q.trim().toUpperCase().replace(/\s+/g,'');
 if(!q||q==='北堤'||q==='洄津'||q==='北堤区'){mapPin(null,null);centerMap(true);return;}
 if(q==='B6'||q.includes('接驳')||q.includes('下客')){
   $('.gj-mapstage').classList.remove('gj-hide-route');
   document.querySelectorAll('[data-gj-layer]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.gjLayer==='route')));
   Object.assign(camera,{cx:840,cy:543,z:1});centerMap();mapPin(946,542,'B6 接驳下客处　｜　终点以北为旧站区');return;
 }
 const site=sites.find(s=>s[0]===q||s[3].includes(q));
 if(site){choose(site[0]);return;}
 if(/旧站|302|水听站|西翼|北堤东端/.test(q)){
   centerMap(true);
   mapPin(null,null,has('code')?'请核对红灯桩和双杨树，在地图上点选站房。':'档案旧称请先查台号。'); return;
 }
 const target=labels.find(([t])=>t.replace(/\s+/g,'').includes(q)||q.includes(t.replace(/\s+/g,'')));
 if(!target){mapPin(null,null,'本区未收录该地点。试试“红灯桩”或“双杨树”。');return;}
 Object.assign(camera,{cx:target[1],cy:target[2],z:1.45});centerMap();
 mapPin(target[1],target[2]-6,target[0]+'　｜　地点已定位');
 const org=institutions[target[0]];
 if(org)$('#gj-at-note').innerHTML=`${target[0]}　·　${org[1]}　<a href="#${org[0]}">${org[2]} ›</a>`;
}
let ctx=null,osc=[];
function hush(){osc.splice(0).forEach(o=>{try{o.stop();}catch{}});}
function beep(which) {
 const AudioClass=window.AudioContext||window.webkitAudioContext;
 if(!AudioClass){toast('此浏览器不支持单独回放。可看时长印带。');return;}
 $('.gj-article audio')?.pause();
 try {
   ctx ||= new AudioClass();ctx.resume();hush();
   let t=ctx.currentTime+.035;
   const groups=which==='all'?[3,0,2]:[[3,0,2][Number(which)]];
   groups.forEach(n=>{
     for(const tick of morse[n]){
       const d=tick==='-'?.30:.10;
       const o=ctx.createOscillator(),g=ctx.createGain();
       o.frequency.value=669;
       g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.105,t+.012);
       g.gain.setValueAtTime(.105,t+d-.01);g.gain.linearRampToValueAtTime(0,t+d);
       o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+d+.01);
       o.onended=()=>{o.disconnect();g.disconnect();osc=osc.filter(item=>item!==o);};
       osc.push(o);t+=d+.1;
     }
     t+=.6;
   });
 } catch {toast('未能启动回放。可对照下方文字印带。');}
}
function lookup(raw){
 const n=raw.trim().normalize('NFKC');
 if(n!=='302'){
   $('#gj-found').innerHTML=`<p class="gj-advice">${n.length===3?'未找到这个台号。先数第一组短音，再看中间那五声是否等长。':'请输入三位数字。每组五声只代表一个数字。'}</p>`;
   $('#gj-number').select();
   return;
 }
 mark('code');
 $('#gj-found').innerHTML=lookupSuccess();
 $('#gj-found').scrollIntoView({block:'nearest'});
}
function roomChoice(idx){
 if(!has('location')&&!S.gjUpright){
   $('#gj-roomout').innerHTML='<p class="gj-advice">竣工图现在北朝下。请先点“旋转半圈”，让双树都出现在北侧。</p>';return;
 }
 if(idx===3){
  mark('location');
  $('.gj-compare').outerHTML=planwork();
  $('#gj-roomout').scrollIntoView({block:'nearest'});
 } else {
  const hint=idx===1?'楼梯没有房间编号，往右再数两间。':idx>4?'这间在南排。请找上方正对两棵树的房间。':'请从楼梯往东数两间，确认北窗外的两棵树。';
  $('#gj-roomout').innerHTML=`<p class="gj-advice">${rooms[1][idx]}没有 K-17 的移交记录。${hint}</p>${has('location')?receipt():''}`;
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('.gj-archive button,.gj-atlas button,.gj-atlas [data-gj-site],.gj-atlas [data-gj-institution]');
 if(!el)return;
 const d=el.dataset;
 if(d.gjSite)choose(d.gjSite);
 if(d.gjInstitution)findMap(d.gjInstitution);
 if(d.gjLayer){
   $('.gj-mapstage').classList.toggle('gj-hide-route',d.gjLayer==='standard');
   document.querySelectorAll('[data-gj-layer]').forEach(k=>k.setAttribute('aria-pressed',String(k===el)));
 }
 if(d.gjZoom){
   if(d.gjZoom==='0'){centerMap(true);mapPin(null,null);}
   else zoom(d.gjZoom==='+'?1.28:1/1.28);
 }
 if(d.gjBeep!==undefined)beep(d.gjBeep);
 if(d.gjDigit!==undefined){
   const input=$('#gj-number');
   if(input.value.length>=3)input.value='';
   input.value+=d.gjDigit;
   if(!has('code'))$('#gj-found').innerHTML='';
 }
 if(d.gjClear!==undefined){$('#gj-number').value='';$('#gj-number').focus();if(!has('code'))$('#gj-found').innerHTML='';}
 if(d.gjFlip!==undefined&&!has('location')){
   S.gjUpright=!S.gjUpright;save();
   $('.gj-compare').outerHTML=planwork();
   $('[data-gj-flip]').focus({preventScroll:true});
 }
 if(d.gjOverlay!==undefined){
   const on=$('.gj-new').classList.toggle('gj-overlay');
   el.setAttribute('aria-pressed',String(on));
   el.textContent=on?'收起旧图':'叠看旧图';
 }
 if(d.gjRoom!==undefined)roomChoice(Number(d.gjRoom));
});
document.addEventListener('submit',e=>{
 const target=e.target.closest('[data-geo-form]');
 if(!target)return;
 e.preventDefault();
 const data=new FormData(target);
 switch(target.dataset.geoForm){
  case 'code':lookup(data.get('code'));break;
  case 'poi':findMap(data.get('place'));break;
  case 'search':{
    const q=data.get('term').trim().normalize('NFKC');
    if(/^\d{3}$/.test(q)) {
      if(q==='302')mark('code');
      if(!$('#gj-number'))go('archive/code');
      requestAnimationFrame(()=>{if($('#gj-number')){$('#gj-number').value=q;lookup(q);}});
    }else{
      const content=$('.gj-content');
      content.querySelector('audio')?.pause();
      hush();
      content.innerHTML='<div class="gj-crumb"><a href="#archive">声档馆首页</a>　&gt;　检索</div>'+home(q);
      if(location.hash==='#archive')content.querySelectorAll('a[href="#archive"]').forEach(a=>a.onclick=()=>{target.reset();content.innerHTML=`<div class="gj-crumb">当前位置　声档馆首页　&gt;　馆藏目录</div>${home()}`;});
    }break;
  }
 }
});
document.addEventListener('play',e=>{if(e.target.matches?.('audio'))hush();},true);
document.addEventListener('page-ready',()=>{hush();if(!$('#gj-world'))watchMap?.disconnect();});
window.geoPage=function(route){
 hush();
 watchMap?.disconnect();
 if(route==='atlas')return atlas();
 const handler={'archive':home,'archive/code':code,'archive/ship':ship,'archive/grad':graduation,'archive/water':water,'archive/plan':plan}[route]||home;
 return portal(route,handler());
};
})();

