/* 洄津日报 · 地方新闻、读者来信、旧报和北堤区教育公开件 */
(() => {
  'use strict';
  const noticeTitle = '关于公布明汀幼儿园春季学期膳食供货单位的通知';
  const photo = (src, alt) => `<figure><img src="img/${src}.webp" alt="${alt}"><figcaption>${alt}</figcaption></figure>`;
  const bill = `<section class="rb-slip">
    <small>厂办留存　　副联</small><strong>洄津市水产二厂　试供单</strong>
    <div>一九八三年九月一日</div>
    <table><tbody><tr><th>领用单位</th><td>二厂附幼　实验班</td></tr>
    <tr><th>品名及数目</th><td>鱼泥　幼儿用　三十六份</td></tr>
    <tr><th>领用地点</th><td>北堤站西翼　午睡室旁</td></tr></tbody></table>
    <p>仅供园内，留样入听音室。</p>
  </section>`;
  const news = {
    coast: {
      title:'北堤滨海步道东段恢复通行', date:'2026-05-18', section:'本地', edition:'01 版', by:'本报记者　方琳',
      deck:'原水听站以东一段已完成整修。往白塔方向走，仍需从站房北侧绕行。', image:'coast',
      html:`<p>本报讯（记者 方琳）昨日下午，记者在北堤老港区看到，滨海步道东段的施工围挡已基本拆除。区园林养护中心负责人介绍，东段今天起恢复通行。</p>
        ${photo('coast','从滨海步道东段望向白塔。方琳 摄')}
        <p>这次整修的是原水听站至南栈桥一段。此前有市民反映，靠海一侧的木板有几处踩上去会翘起来。记者沿步道往东走，几段颜色较浅的新木板看得很清楚，临海一侧也加装了扶手。</p>
        <p>有市民问，能否穿过原水听站的院子直接走到白塔？养护中心工作人员表示，站房目前仍有单位在用，院门不对外开放。去白塔的行人可从北侧两棵杨树旁的小路绕行。</p>`
    },
    people: {
      title:'一张迟到四十年的毕业照', date:'2026-05-15', section:'人物', edition:'06 版', by:'本报记者　乔安',
      deck:'名册上有36个名字，毕业那天，来领胸针的却只有4个孩子。顾老师找了他们四十年，想补拍一张合影。', image:'classroom',
      html:`<p>“你们报社有没有人会修照片？人能给添进去吗？”</p>
        <p>上周，家住北堤的顾老师带着一张老照片来到报社。照片里有桌椅、玩具，桌上还搁着一只纸船。老人想添进去的，是她教的第一届学生。</p>
        ${photo('classroom','1986年7月，毕业典礼散场后的教室。顾老师供图')}
        <p>1983年秋，市水产二厂办起了附属幼儿园，也就是如今的明汀幼儿园。顾老师从厂工会调过去，带了36个孩子。三年后，班里只剩下4个人。</p>
        <p>“毕业那天说好了，一家一家拍完，再凑一块儿拍。等我领着师傅上楼，家长早把小人儿接走了。”顾老师舍不得浪费最后一张底片，就让师傅照了间空教室。</p>
        <h3>“我妈比我还怕去幼儿园”</h3>
        <p>我们先找到了照片背面排在第二位的“小清”。何清现在是北堤区教育局副局长。拿到照片，她一眼就认出了靠窗那排柜子。</p>
        <p>“我那格贴的是帆船。进园前家长得去谈一回，后来每年还得去。我妈比我还怕去幼儿园。”何清说，有一年，老师让母亲隔着帘子听两段录音，问哪段是女儿的声音。“她说两段都像。回来路上她一直问我，下午到底讲了些什么。”</p>
        <p>另外32个孩子后来去了哪儿？顾老师拿出当年的花名册，有的名字旁写着“转园”，余下大多只注了一个“退”字。谁家为什么要退，她说，当时的手续都由厂里办，她也不清楚。</p>
        <h3>一只纸船，折了四十年</h3>
        <p>“这儿得再往里窝一下，不然一放水里就散了。”在海禾食品的会议室，董事长汪海宁撕下半页台历，几下折出一只小船。他说，那天4个人凑在一起，挑了一只折得最好的留给顾老师。</p>
        <p>二厂后来改制为海禾食品。汪海宁说，每天一早往园里送鱼泥的那趟车，到今天还在跑。</p>
        <details class="rb-inset"><summary>汪海宁提供的首批试供单（节录）</summary>${bill}</details>
        <p>余下两人，一位是市公安局北堤分局副局长高泽，另一位是市海洋调查所副所长林渊。高泽在电话里约了周日回园。林渊托人先给顾老师送去了一件东西。</p>
        <p>“一开头是我在叫七号上台。汪海宁那孩子，领奖的时候还说了声‘谢谢妈妈’。”顾老师说，听到这儿，她把带子倒回去，又听了一遍。</p>
        <p>这段录音是调查所整理旧磁带时找到的。洄津海洋声档馆这次公布的录音目录里，《二厂附幼首届毕业典礼》排在“归汛”号返航录音后面。</p>
        <p>昨天傍晚，顾老师给记者打来电话，说照片不用修了。“你们礼拜天带上相机来，给我们几个拍张新的吧。”</p>`
    },
    missing: {
      title:'去北堤上夜班后，三人先后失联', date:'2026-05-08', section:'社会', edition:'03 版', by:'本报记者　陶敏　吴晓',
      deck:'家属提供的三份乘车凭证上都印有“B6”字样，具体下车地点尚未查明。',
      html:`<p>昨晚9点半，江澄的母亲又到北堤客运站门口站了一会儿。几辆接夜班工人的中巴车开过来，她挨个向司机打听，有没有人跑过B6线。</p>
        <p>“我不晓得车往哪儿开。她就说了句，早上回来，给我带油条。”女儿那天出门后，至今没有回家。</p>
        <p>江澄今年26岁。家人提供的聊天记录显示，4月6日晚9点43分，江澄告诉表妹，自己已经上车，随后发来一张派工单和一张领餐回单。9点48分，她又发了条消息，叮嘱表妹别给窗台上的假花浇水。这是家人最后一次收到她的消息。</p>
        <h3>三张单据上都有“B6”</h3>
        <p>近一个月，本报读者部还接到两户人家求助。失联的赵师傅在洄津海禾食品股份有限公司档案室上班。另一名失联者小许和江澄一样，都是在网上接的零工。三人上夜班的日期不同，家属保留的乘车凭证上，线路一栏都印着“B6”。</p>
        <div class="rb-stub"><b>北堤听录　　B6 线</b><span>21:40　　上车联　　　随车供餐</span><small>家属提供的乘车凭证（局部）</small></div>
        <p>记者在短工论坛“当晚结”上找到了江澄家人所说的帖子。发帖人开出的工钱是每晚1600元，工作内容是听录音。记者按帖子上留的号码拨过去，电话一直无人接听。</p>
        <p>市公交公司工作人员查询后告诉记者，北堤没有编号为B6的公交线路。客运站方面也表示，站外停靠的企业班车不进站售票，站里查不到行车记录。</p>
        <p>海禾食品后勤管理处一名工作人员称，夜间录音整理业务已外包，人员接送由承包方负责。记者询问具体工作地点，工作人员表示需要向经办人核实。截至昨晚发稿，记者未收到进一步答复。</p>
        <p>市公安局北堤分局副局长高泽昨日向记者证实，警方已接到三户家属报案，正在核查三人的去向。</p>`
    },
    notice: {
      title:noticeTitle, date:'2026-02-26',section:'政务公开',edition:'北堤区教育局',by:'学前教育科',
      deck:'明汀幼儿园春季膳食供货范围、配送和验收安排。',image:'garden',
      html:`<p>各有关单位、幼儿家长：</p>
        <p>现将洄津市明汀幼儿园 2026 年春季学期水产类食材集中供货情况予以公布。</p>
        <h3>一、供货范围</h3>
        <p>供货单位为洄津海禾食品股份有限公司，配送品类为去刺鱼柳、幼儿鱼泥。供货期自 2026 年 3 月 2 日至 7 月 10 日。园内专供批次单独登记，限在园内使用。</p>
        <h3>二、配送与验收</h3>
        <p>由供货单位专车送达。园方验收人在当日午餐前核对封签及数量，签字后按批次留样。家长代表可于每周三下午到园务室查阅上一周的配送登记簿。</p>
        <h3>三、公示反馈</h3>
        <p>如对本次公布内容有异议，请于 3 月 4 日前持有关材料向区教育局学前教育科反映。</p>
        <div class="bgov-sign">洄津市北堤区教育局<br>2026 年 2 月 26 日</div>
        <details class="bgov-file"><summary>附件 1　春季学期膳食配送备案表（节选）</summary>
          <table><tbody><tr><th>收货单位</th><td>洄津市明汀幼儿园</td></tr><tr><th>供货单位</th><td>洄津海禾食品股份有限公司</td></tr>
          <tr><th>专供品目</th><td>幼儿鱼泥（鳕鱼蔬菜泥，蓝船标）　致远班专供　36 份／日</td></tr><tr><th>验收人</th><td>罗燕</td></tr>
          <tr><th>留样接收</th><td>北堤站西翼听音室（沿用原登记名）</td></tr><tr><th>审核</th><td>何清　北堤区教育局副局长</td></tr></tbody></table>
        </details>`
    }
  };

  const route = slug => '#paper' + (slug ? '/' + slug : '');
  const articleLink = slug => `<a href="${route(slug)}">${news[slug].title}</a>`;
  const nav = [['','首页'], ['coast','本地'], ['missing','社会'], ['people','人物'], ['back','旧报查询'], ['notice','政务公开']];
  const order = ['coast','people','missing','notice'];
  const available = slug => slug==='people'?Boolean(S.flags.cabinet):slug==='notice'?Boolean(S.flags.senior):true;
  function header(slug) {
    const active = slug;
    return `<div class="rb-top"><div class="rb-wrap"><span>2026 年 5 月 18 日　星期一</span><div><a href="#paper/back">过往版面</a></div></div></div>
      <header class="rb-brand rb-wrap"><a href="#paper">洄津日报</a><span>数字报<small>HUIJIN DAILY</small></span>
        <form class="rb-find" role="search"><input aria-label="查询报刊全文" maxlength="60" name="query" placeholder="标题、正文、作者" type="search" value="${slug==='search'? esc(S.rbQuery || ''):''}"><button>搜索</button></form>
      </header>
      <nav aria-label="日报栏目" class="rb-nav"><div class="rb-wrap">${nav.filter(([k])=>available(k)).map(([k,title]) => `<a href="${route(k)}"${active===k?' aria-current="page"':''}>${title}</a>`).join('')}</div></nav>`;
  }
  function footer() {
    return `<footer class="rb-wrap rb-foot"><p>洄津日报社主办　　数字报编辑部制作</p></footer>`;
  }
  function aside(exclude=''){
    const related=order.filter(k=>k!==exclude&&available(k))
    return `<aside class="rb-aside"><section><h2>本地新闻</h2>
      <ol>${related.map((slug,i)=>`<li><b>${i+1}</b>${articleLink(slug)}</li>`).join('')}</ol></section></aside>`
  }
  function home() {
    return `<div class="rb-wrap">
      <section class="rb-lead"><a href="#paper/coast"><img src="img/coast.webp" alt="老港区滨海步道眺望白塔"><span><small>今日洄津　／　头版</small><strong>${news.coast.title}</strong></span></a></section>
      <div class="rb-grid">
        <div class="rb-topics"><section><h2>本报追踪</h2><h3>${articleLink('missing')}</h3>
          <p>${news.missing.deck} <a href="#paper/missing">[全文]</a></p>
        </section>
        ${available('people') ? `<section><h2>人物周刊</h2>
          <div class="rb-profile"><a href="#paper/people"><img src="img/classroom.webp" alt="毕业典礼后的教室"></a><div><h3>${articleLink('people')}</h3><p>${news.people.deck}</p></div></div>
        </section>` : ''}
        ${available('notice')?`<section><h2>信息公开</h2><p>${articleLink('notice')}</p></section>`:''}</div>
        ${aside()}
      </div></div>`;
  }
  const tools = () => `<div class="rb-tools"><span>字号</span>${['小','中','大'].map((label,k)=>`<button type="button" data-rb-size="${k}" aria-label="${label}字号" aria-pressed="${(S.rbSize??1)===k}">${label}</button>`).join('')}<button type="button" data-rb-print>打印</button></div>`;
  function article(slug) {
    const n=news[slug];
    return `<div class="rb-wrap">
      <div class="rb-where"><a href="#paper">洄津日报</a>　&gt;　<a href="#paper/back">过往版面</a>　&gt;　${n.section}　/　${n.edition}</div>
      <div class="rb-grid"><article>
        <header><h1>${n.title}</h1>
          <div class="rb-meta"><span>${n.date}　　${n.by}</span>${tools()}</div></header>
        <div class="rb-copy" data-text="${S.rbSize??1}">${n.html}</div>
        <div class="rb-after">责任编辑　冯芸　　<a href="#paper/back">返回报刊索引</a></div>
      </article>${aside(slug)}</div>
    </div>`;
  }
  function indexPage(searching) {
    const q=searching ? String(S.rbQuery || '').trim() : '';
    const normalize = t => t.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
    const keys=q.split(/\s+/g).map(normalize);
    const list=order.filter(available).filter(key=>{
      const n = news[key];
      const hay=normalize(Object.values(n).join(' ').replace(/<[^>]*>/g,''));
      return keys.every(s=>hay.includes(s));
    });
    return `<div class="rb-wrap"><div class="rb-where"><a href="#paper">洄津日报</a>　&gt;　${searching?'站内搜索':'电子报索引'}</div>
      <div class="rb-grid"><section class="rb-results"><h2>${q ? '“'+esc(q)+'”的检索结果　'+list.length+' 条':'数字化版面索引'}</h2>
        ${list.length ? list.map(slug=>{
          const n=news[slug];
          return `<div class="rb-result"><small>${n.date}　${n.edition}　｜　${n.section}</small><h3>${articleLink(slug)}</h3><p>${n.deck}</p></div>`;
        }).join('') : '<p>未找到相关文章。</p><p><a href="#paper/back">查看全部版面</a></p>'}
      </section>${aside()}</div></div>`;
  }
  function gov() {
    return `<div class="bgov-site">
      <div class="bgov-utility"><div class="bgov-wrap"><span>洄津市北堤区人民政府　｜　信息公开专栏</span><a href="#paper">返回洄津日报</a></div></div>
      <header class="bgov-banner"><div class="bgov-wrap"><strong>洄津市北堤区教育局</strong><span>政府信息公开</span></div></header>
      <div class="bgov-wrap"><div class="bgov-loc">当前位置　　<a href="#paper">洄津日报</a>　&gt;　教育局　&gt;　校园膳食　&gt;　公示公告</div>
        <dl class="bgov-fields"><div><dt>索 引 号</dt><dd>BD-JY-2026-021</dd></div><div><dt>发布机构</dt><dd>北堤区教育局</dd></div><div><dt>信息分类</dt><dd>学前教育 / 校园膳食</dd></div><div><dt>公开方式</dt><dd>主动公开</dd></div></dl>
        <article><h1>${noticeTitle}</h1><div class="rb-meta"><span>发布日期　2026-02-26　　 来源　区教育局学前教育科</span>${tools()}</div>
          <div class="rb-copy" data-text="${S.rbSize??1}">${news.notice.html}</div>
        </article></div>
      <footer><span>主办单位　洄津市北堤区教育局</span>　　<span>技术支持　北堤区信息中心</span></footer>
    </div>`;
  }
  window.paperPage = p => {
    const slug = p.split('/')[1] || '';
    if(slug==='people') mark('people');
    if(slug==='notice') return gov();
    const content = Object.prototype.hasOwnProperty.call(news,slug) ? article(slug) : ['search','back'].includes(slug) ? indexPage(slug==='search') : home();
    return `<div class="rb-site">${header(slug)}${content}${footer()}</div>`;
  };
  document.addEventListener('submit',e=>{
    if(!e.target.matches('.rb-find'))return;
    e.preventDefault();
    S.rbQuery=String(new FormData(e.target).get('query') || '').trim().slice(0,60);
    save();
    go(S.rbQuery?'paper/search':'paper/back');
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('.rb-tools button');
    if(!b)return;
    if(b.hasAttribute('data-rb-print'))return window.print();
    S.rbSize=Number(b.dataset.rbSize);
    save();
    const doc=b.closest('article');
    doc.querySelector('.rb-copy').dataset.text=S.rbSize;
    doc.querySelectorAll('[data-rb-size]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  });
})();
