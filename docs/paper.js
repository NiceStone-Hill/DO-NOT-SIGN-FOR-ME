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
      deck:'明汀校友专访｜毕业那天只拍到一间空教室。四十年后，顾老师终于等来了全班合影。',
      html:`<p>“师傅，等一下，顾老师还没坐好。”</p>
        <p>5月10日上午，海禾食品董事长汪海宁搬来一把椅子，请当年的班主任坐到中间。明汀幼儿园首届毕业生的合影，迟了整整40年。</p>
        ${photo('classroom','1986年7月，毕业典礼散场后的教室。顾老师供图')}
        <p>“那天我领着照相师傅上楼，四个孩子都叫家长接走了。”顾老师说，胶卷还剩一张，她让师傅拍下了桌上那只纸船。</p>
        <p>这回全班到齐了。站在顾老师身后的，除了汪海宁，还有北堤区教育局副局长何清、市公安局北堤分局副局长高泽和市海洋调查所副所长林渊。</p>
        <p>林渊带来一段旧录音。刚听到老师叫七号上台，汪海宁就笑了：“到我了。”</p>
        <p>这段录音以《<b>二厂附幼首届毕业典礼</b>》为题，收录在洄津海洋声档馆。</p>`
    },
    missing: {
      title:'去北堤上夜班后，三人先后失联', date:'2026-05-08 10:42', section:'社会', by:'陶敏',
      deck:'三户家属带来的乘车凭证上，线路一栏都印着“B6”。',
      html:`<p>5月7日晚9点半，江澄的母亲又到了北堤客运站门口。几辆接夜班工人的中巴车靠边停下，她挨个问司机：“师傅，您跑过B6吗？”</p>
        <p>一个月前，26岁的江澄在这里上了车。她告诉母亲，第二天早上回来，给她带油条。此后，家人再没见到她。</p>
        <p>近日，另有两户人家向洄津新闻求助。失联的两人，一人在海禾食品档案室上班，另一人和江澄一样，在网上接了份夜班零工。记者比对了三家人保留的乘车凭证，线路一栏都印着“<b>B6</b>”。</p>
        <p>车开到哪里？客运站工作人员说，这类班车在站外接人，站里查不到行车记录。</p>
        <p>江澄的派工单上，用工单位是洄津海禾食品股份有限公司。公司后勤人员表示，接送由承包方负责。记者多次联系招工帖的发布人，截至发稿未获回复。</p>
        <p>5月7日，市公安局北堤分局副局长高泽向记者证实，警方已接到三户家属报案。</p>`
    },
    notice: {
      title:'明汀幼儿园春季学期膳食供货单位公示', date:'2026-02-26',section:'政务公开',by:'北堤区教育局学前教育科',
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

  function header(searching, section) {
    return `<header class="rb-header"><div class="rb-wrap rb-brand">
      <a href="#paper" aria-label="洄津新闻首页">
        <svg aria-hidden="true" viewBox="0 0 36 36">
          <path fill="currentColor" d="M0 0H36V36H0Z"/>
          <path fill="white" d="M3 10H25L22 15H8ZM4 18H21L18 23H9ZM13 31 26 6H33L20 31Z"/>
        </svg>洄津新闻
      </a>
      <div class="rb-channels">${['本地','社会','人物','文体','视频'].map(name=>
        `<span${name===section?' aria-current="true"':''}>${name}</span>`
      ).join('')}</div>
      <form class="rb-find" role="search" aria-label="洄津新闻站内搜索">
        <input aria-label="搜索新闻" maxlength="60" name="query" placeholder="搜索新闻" type="search" value="${searching?esc(S.rbQuery||''):''}">
        <button aria-label="搜索" type="submit">${ic('Search')}</button>
      </form>
    </div></header>`;
  }
  function article(slug) {
    const n = news[slug];
    return `<article class="rb-wrap rb-article rb-${slug}">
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
    const list = ['coast','people','missing'].filter(key=>{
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
    const reading = Object.hasOwn(news,slug);
    if (reading && slug === 'people') mark('people');
    const searching = slug === 'search';
    return `<div class="rb-site">${header(searching,reading?news[slug].section:'')}${reading ? article(slug) : indexPage(searching)}</div>`;
  };
  document.addEventListener('submit',e=>{
    if (!e.target.matches('.rb-find')) return;
    e.preventDefault();
    S.rbQuery = String(new FormData(e.target).get('query') || '').trim().slice(0,60);
    save();
    go(S.rbQuery ? 'paper/search' : 'paper');
  });
})();
