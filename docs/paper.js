/* 洄津新闻 · 本地报道和北堤区教育局公开件 */
(() => {
  'use strict';
  const photo = (src, alt) => `<figure><img src="img/${src}.webp" alt="${alt}"><figcaption>${alt}</figcaption></figure>`;
  const news = {
    coast: {
      title:'北堤滨海步道东段恢复通行', date:'2026-05-18 07:35', section:'本地', by:'方琳', image:'coast',
      deck:'从原水听站到南栈桥，可以沿着海边一路走过去了。',
      html:`<p>5月18日早上6点半，北堤滨海步道东段的围挡已经撤了。记者从原水听站出发，沿海边一路走到南栈桥，用了不到20分钟。</p>
        ${photo('coast','从步道东段远眺白塔。洄津新闻记者 方琳 摄')}
        <p>此前，有市民反映这里的木板有几处踩上去会翘。记者在现场看到，步道上换了几段颜色较浅的新木板，临海一侧也加装了扶手。</p>
        <p>步道恢复通行后，去白塔还要绕路吗？区园林养护中心工作人员回应，原水听站仍有单位在用，院门暂不开放。去白塔可走站房北侧两棵杨树旁的小路。</p>`
    },
    people: {
      title:'一张迟到四十年的毕业照', date:'2026-05-15 15:26', section:'人物', by:'乔安', image:'classroom',
      deck:'明汀校友专访｜顾老师想请人给老照片添上四个孩子。临到要修图，她改了主意。',
      html:`<p>“能不能把这四个人，给我放到一张照片里？”</p>
        <p>顾老师在手机上发来五张图。前四张是小朋友戴着胸针、站在礼堂门口的单人照。最后一张，教室里空荡荡的，桌上留了一只纸船。</p>
        ${photo('classroom','1986年7月，毕业典礼散场后的教室。顾老师供图')}
        <p>“合影约好上楼拍的。我领着照相师傅回来，一看，家长都把孩子接走了。”还剩最后一张底片，顾老师让师傅照了间空教室。</p>
        <p>今年是明汀幼儿园首届学生毕业四十周年。园里向校友征集老照片，顾老师翻出这五张相片，想补上当年没拍成的合影。</p>
        <h2>“我妈比我还怕去幼儿园”</h2>
        <p>1983年秋，洄津市水产二厂办起附属幼儿园，也就是现在的明汀幼儿园。顾老师从厂工会调去带实验班。入园花名册上有36个名字，三年后领毕业胸针的，只有4个。</p>
        <p>记者问起另外32个孩子。顾老师翻开名册，有几个名字旁写着“转园”，其余大多只注了一个“退”字。“手续是厂里办的。每到六月，班里就少一批人。”</p>
        <p>照片背面的“小清”，是现任北堤区教育局副局长何清。她认出了教室靠窗的柜子，“我那一格贴的是帆船”。</p>
        <p>“我妈比我还怕去幼儿园。”何清记得，入园前家长要去面谈，之后每年还得去一趟。有一次老师放了两段录音，让母亲选出女儿的声音。“她说两段都像。回去一路问我，下午在班里到底说了什么。”</p>
        <h2>顾老师把录音倒回去听了两遍</h2>
        <p>“这儿得再往里窝一下，不然一放水里就散了。”在海禾食品的会议室，董事长汪海宁撕下半页台历，几下折出一只小船。他还记得毕业那天，4个人从一堆纸船里挑了只最好的留给顾老师。</p>
        <p>水产二厂后来改制为海禾食品。汪海宁找出一张1983年9月1日的试供单，上面写着“二厂附幼，幼儿鱼泥，三十六份”，领用地点是北堤站西翼午睡室旁。他说，直到今天，厂里每天早上还有一趟车往园里送鱼泥。</p>
        <p>另外两位毕业生是市公安局北堤分局副局长高泽和市海洋调查所副所长林渊。高泽在电话里约了周日回园。林渊提前给顾老师发来一段录音。</p>
        <p>“开头那句是我喊七号上台。七号就是汪海宁，领奖的时候还说了声‘谢谢妈妈’。”顾老师把这几秒倒回去，听了两遍。</p>
        <p>林渊介绍，调查所在整理旧磁带时找到了这段录音。1986年7月10日录制的《二厂附幼首届毕业典礼》，现已收录在洄津海洋声档馆。</p>
        <p>昨晚，顾老师发来一条语音，说照片不用修了。“礼拜天你们带上相机来，给我们几个拍张新的吧。”</p>`
    },
    missing: {
      title:'去北堤上夜班后，三人先后失联', date:'2026-05-08 10:42', section:'社会', by:'陶敏',
      deck:'三户家属带来的乘车凭证上，线路一栏都印着“B6”。',
      html:`<p>5月7日晚9点半，江澄的母亲又到了北堤客运站门口。几辆接夜班工人的中巴车靠边停下，她挨个问司机：“师傅，您跑过B6吗？”</p>
        <p>一个月前，26岁的江澄在这里上了车。她告诉母亲，第二天早上回来，给她带油条。此后，家人再没见到她。</p>
        <p>近日，洄津新闻接到三户家属求助。三名失联人员出门的日期不同，最后一次与家人联系时，都说要去北堤上夜班。5月7日，市公安局北堤分局副局长高泽向记者证实，警方已接到三户家属报案，正在核查三人的去向。</p>
        <h2>最后一条消息，叮嘱表妹别给假花浇水</h2>
        <p>家属提供的聊天记录显示，4月6日晚9点43分，江澄告诉表妹，自己已经上车，随后发来一张派工单和一张领餐回单。9点48分，她又发了句：“还有！！我窗台上那盆花是塑料的，别再浇了”</p>
        <p>第二天上午10点16分，表妹给江澄发消息，没收到回复。再打电话，手机已经关机。</p>
        <p>失联的另外两人中，赵师傅在洄津海禾食品股份有限公司档案室工作。小许和江澄一样，是在网上接的零工。记者比对了三户家属保留的乘车凭证，线路一栏都印着“B6”。</p>
        <h2>这趟车开到哪里？</h2>
        <p>市公交公司工作人员查询后告诉记者，北堤没有编号为B6的公交线路。客运站方面表示，站外停靠的企业班车不进站售票，站里查不到行车记录。</p>
        <p>根据江澄家属提供的截图，记者在一家短工论坛找到了这条招工帖。发帖人称，工作是听录音，从晚上10点干到次日早上6点，一晚1600元。记者多次联系发帖人，截至发稿未获回复。</p>
        <p>江澄的派工单上，用工单位一栏写着洄津海禾食品股份有限公司。该公司后勤管理处一名工作人员表示，夜间录音整理业务已外包，人员接送由承包方负责。记者询问具体工作地点，对方表示需要向经办人核实。</p>
        <p>截至5月8日上午10点，记者尚未收到海禾食品的进一步答复。</p>`
    },
    notice: {
      title:'关于公布明汀幼儿园春季学期膳食供货单位的通知', date:'2026-02-26',section:'政务公开',by:'北堤区教育局学前教育科',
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

  const available = slug => slug !== 'people' || Boolean(S.flags.cabinet);
  function header(searching) {
    return `<header class="rb-header"><div class="rb-wrap rb-brand">
      <a href="#paper" aria-label="洄津新闻首页">
        <svg aria-hidden="true" viewBox="0 0 36 36">
          <path fill="currentColor" d="M0 0H36V36H0Z"/>
          <path fill="white" d="M3 10H25L22 15H8ZM4 18H21L18 23H9ZM13 31 26 6H33L20 31Z"/>
        </svg>洄津新闻
      </a>
      <form class="rb-find" role="search" aria-label="洄津新闻站内搜索">
        <input aria-label="搜索新闻" maxlength="60" name="query" placeholder="搜索新闻" type="search" value="${searching?esc(S.rbQuery||''):''}">
        <button aria-label="搜索" type="submit">${ic('Search')}</button>
      </form>
    </div></header>`;
  }
  function article(slug) {
    const n = news[slug];
    return `<article class="rb-wrap rb-article">
      <h1>${n.title}</h1>
      <div class="rb-meta"><span>洄津新闻记者　${n.by}</span><time>${n.date}</time></div>
      <div class="rb-copy">${n.html}</div>
      <footer>责任编辑　冯芸</footer>
    </article>`;
  }
  function indexPage(searching) {
    const q = searching ? String(S.rbQuery || '').trim() : '';
    const normalize = t => t.normalize('NFKC').toLowerCase().replace(/[\s，。、《》“”]/g,'');
    const keys = q.split(/\s+/g).map(normalize);
    const list = ['coast','people','missing'].filter(available).filter(key=>{
      const n = news[key];
      const hay = normalize(['洄津新闻','记者',n.title,n.date,n.section,n.by,n.deck,n.html.replace(/<[^>]*>/g,'')].join(' '));
      return keys.every(s=>hay.includes(s));
    });
    return `<main class="rb-wrap rb-list">
      <h1>${q ? '搜索结果　'+list.length+' 条' : '本地新闻'}</h1>
      ${list.length ? list.map(slug=>{
        const n=news[slug];
        return `<a class="rb-item" href="#paper/${slug}">
          <div><h2>${n.title}</h2><p>${n.deck}</p>
            <div class="rb-meta"><span>${n.section}</span><time>${n.date}</time></div>
          </div>
          ${n.image?`<img src="img/${n.image}.webp" alt="">`:''}
        </a>`;
      }).join('') : '<p>未找到相关新闻。</p>'}
    </main>`;
  }
  function gov() {
    return `<div class="bgov-site">
      <div class="bgov-utility"><div class="bgov-wrap"><span>洄津市北堤区人民政府　｜　信息公开专栏</span></div></div>
      <header class="bgov-banner"><div class="bgov-wrap"><strong>洄津市北堤区教育局</strong><span>政府信息公开</span></div></header>
      <div class="bgov-wrap"><div class="bgov-loc">当前位置　　教育局　&gt;　校园膳食　&gt;　公示公告</div>
        <dl class="bgov-fields"><div><dt>索 引 号</dt><dd>BD-JY-2026-021</dd></div><div><dt>发布机构</dt><dd>北堤区教育局</dd></div><div><dt>信息分类</dt><dd>学前教育 / 校园膳食</dd></div><div><dt>公开方式</dt><dd>主动公开</dd></div></dl>
        <article><h1>${news.notice.title}</h1><div class="rb-meta"><span>发布日期　2026-02-26　　 来源　区教育局学前教育科</span></div>
          <div class="rb-copy">${news.notice.html}</div>
        </article></div>
      <footer><span>主办单位　洄津市北堤区教育局</span>　　<span>技术支持　北堤区信息中心</span></footer>
    </div>`;
  }
  window.paperPage = p => {
    const slug = p.split('/')[1] || '';
    if (slug === 'notice') return gov();
    const reading = Object.hasOwn(news,slug) && available(slug);
    if (reading && slug === 'people') mark('people');
    const searching = slug === 'search';
    return `<div class="rb-site">${header(searching)}${reading ? article(slug) : indexPage(searching)}</div>`;
  };
  document.addEventListener('submit',e=>{
    if (!e.target.matches('.rb-find')) return;
    e.preventDefault();
    S.rbQuery = String(new FormData(e.target).get('query') || '').trim().slice(0,60);
    save();
    go(S.rbQuery ? 'paper/search' : 'paper');
  });
})();
