/* 洄津日报 · 地方新闻、读者来信、旧报和北堤区教育公开件 */
(() => {
  'use strict';
  const contact = '<a href="#compose" data-to="press">给陶记者写信</a>';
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
      title:'老港区滨海步道东段今起重新开放', date:'2026-05-18', section:'本地', edition:'01 版', by:'本报记者　方琳',
      deck:'新铺的木栈道与南栈桥相接。往返两地的周末小巴将增加两班。', image:'coast',
      html:`<p>本报讯　从滨港广场沿海边往东走，原先绕行的铁皮围挡昨天傍晚拆了。修整两个多月的滨海步道东段今天起开放。清早，头一批来散步的市民又在转弯处看到了白塔。</p>
        ${photo('coast','从步道东端回望白塔。本报记者　方琳　摄')}
        <p>“我每天走到这儿刚好四千步，跟卖报的老邵换个班。”住在泊园里的褚师傅说，冬天收起来的石桌也摆回来了，棋盘上的线还留着大半。</p>
        <p>公交部门介绍，滨港广场到南栈桥的周末小巴将增开晚间六点半、七点半两个车次。原站名和候车位置不变。</p>
        <p>沿线设施位置见<a href="#atlas">洄津城市地图</a>。</p>`
    },
    people: {
      title:'四十年后，他们还记得各自的柜号', date:'2026-05-15', section:'人物', edition:'06 版', by:'本报记者　乔安',
      deck:'明汀幼儿园首届毕业四十周年纪念册付印前，记者找到了第一届的四个孩子。', image:'factory',
      html:`<p>顾老师把一张黑白照片寄到报社，叮嘱我们按座次排版。记者拆开信封一看，屋里只有一排小柜子，照片上一个人也没有。老人笑了，“你把它翻过来呀。”</p>
        <p>四十年前，洄津市水产二厂附属幼儿园第一届实验班，入园三十六人，毕业四人。现在它叫<a href="#garden/history">明汀幼儿园</a>。每年六月，办完家庭复评，再由园方核定续读名单。</p>
        ${photo('factory','八十年代的二厂附幼。楼前铁架子是厂里两名钳工焊的。顾老师供图')}
        <h3>07 号　汪海宁　海禾食品董事长</h3>
        <p>“我家的柜子上是鲸。我妈说我第一天上学，非要把那头鲸也带回家。”采访结束后，他让办公室送来一联泛黄的试供单。汪海宁说，<a href="#sea/history">二厂改制为海禾</a>以后，给园里送午饭的车没停过。</p>
        <details class="rb-inset"><summary>资料原件　1983 年首批鱼泥试供单（文字整理）</summary>${bill}<p>附　<a href="#paper/notice">本学期膳食供货单位公示</a></p></details>
        <h3>02 号　何清　北堤区教育局副局长</h3>
        <p>“我那格画了条帆船。家长进屋那天，我们几个小的在外头趴窗台。老师把帘子一拉，我妈待了快一个钟头才出来。她还以为自己答错了，路上很不高兴。”</p>
        <h3>11 号　高泽　市公安局北堤分局副局长</h3>
        <p>高泽通过办公室确认了自己的星星柜签。近日，他还就<a href="#paper/missing">北堤夜班人员失联一事</a>回答了本报提问。</p>
        <h3>04 号　林渊　市海洋调查所副所长</h3>
        <p>林渊的柜签上有只贝壳。他指给记者看那年典礼的录音盒，“一根线进礼堂，另一根线走地下。老设备就这么接，数字化的时候两路都留着了。”</p>
        <p>本月开放日期间，调查所将这盒<a href="#archive/grad">毕业典礼原带</a>和<a href="#archive/ship">“归汛”号的返航录音</a>一并放进了线上声档馆。</p>
        <p class="rb-editor">编后　原照和首届家庭复评票已由园方整理上网，见<a href="#garden/album">毕业纪念册</a>、<a href="#garden/vote">亲子默契实验</a>。欢迎当年的小朋友来信补充。</p>`
    },
    letters: {
      title:'西翼那扇小窗，饭点从来不开', date:'2026-05-12', section:'读者来信', edition:'05 版', by:'北堤读者　老齐',
      deck:'我在二厂跑过三年送饭的车。前几日看了报上的寻人消息，想起一件旧事。', image:'classroom',
      html:`<p>吴编辑：</p>
        <p>你们上回登了<a href="#paper/missing">找夜班车的信</a>。我眼花，那半截小票拿放大镜才看清。这车我认不出，老房子我熟。八三年秋，我就在食堂给那帮小的送饭。</p>
        <p>有个地方，你们再去时不妨问问。西翼一楼有两扇打饭的小窗，一扇归厨房管，一扇打饭的时候从来不开。饭车收走，孩子睡了，里头才递过来个小碗。上面一张小纸条，写着柜号。</p>
        <p>我老伴当时管洗碗。她说，纸条背面有时还写着梦。梦见妈妈买了双红鞋，梦见家里那只猫没回来。那会儿我还说，人家这个幼儿园舍得花工夫，连娃儿做什么梦都记。</p>
        <p>她说老齐你听岔了。她在小窗下听见那些话的时候，孩子们都没醒。小窗那头是个水池子。</p>
        <p>我没进去过。那边的旧房子要是还在，你们看看西头数过来那排窗户，靠着两棵杨树的就是。</p>
        <p class="rb-sig">老齐　五月十日</p>
        <p class="rb-editor">编者注　此信有删节。信中提到的西翼，见<a href="#archive/plan">原园舍移交资料</a>。另有读者问及送饭单据，可查阅<a href="#paper/people">汪海宁先生提供的试供单</a>。</p>`
    },
    missing: {
      title:'三家人想找同一趟夜班车', date:'2026-05-08', section:'社会', edition:'03 版', by:'本报读者部　吴编辑　联合采访　陶记者',
      deck:'一名海禾职工和两名日结工先后失联。三户人家拿来的小票上，都有一行“北堤听录，B6 线”。',
      html:`<p>“你别给她打，打了也没人接。你帮我打听打听，那辆车到底在哪儿停。”昨天上午，在本报读者接待室，江女士把女儿留下的最后一封邮件读了两遍。</p>
        <p>4 月 6 日晚，26 岁的江澄跟家里说，接了一单听录音的活儿。“群里说八个钟头，天亮结一千六。她走得急，晚饭都没吃。”21 时 48 分，她给在外地读大学的表妹转发了派工单。这以后，家里再没联系上她。</p>
        <h3>一个是正式工，两个是临工</h3>
        <p>这一个月里，另有两户人家找到报社。失联的赵师傅是洄津海禾食品股份有限公司档案室职工，小许同江澄一样，在网上接日结。三人出门的日子不同，家属留下的车票上，却都有同一行铅印小字。</p>
        <div class="rb-stub"><b>北堤听录　　B6 线</b><span>21:40　　上车联　　　随车供餐</span><small>家属提供的接驳凭单节录　·　4 月 6 日</small></div>
        <p>记者向公交公司查询，这条线属于用工单位自行安排的接送车。两名临工接活的地方，是一个叫<a href="#board/work">“当晚结”的短工论坛</a>。记者找到其中一条招工帖，工资、上下班时间和家属所述基本一致，页面已编辑过多次。</p>
        <h3>下车的地方仍未确认</h3>
        <p>北堤分局副局长高泽接受采访时表示，三人并非同一单位的职工，已分别登记，相关情况还在核实。海禾方面回复，公司夜间听录工作由服务单位安排，目前仍按月收到签领记录。</p>
        <p>“我没问她领没领过东西。”江女士说，“我就想知道，谁见着她本人了？”</p>
        <details class="rb-inset"><summary>5 月 9 日增补　海禾《关于北堤外包用工情况的说明》</summary><p>我公司北堤旧址声像资料整理业务由外包服务单位承办。日结人员的接送、考勤、薪酬按服务单位管理办法执行。公司仅保留老厂钥匙及周转房领用记录，历史签单可由交接双方凭线路编号至<a href="#hr/check">交接异议受理页</a>调取。</p><p class="rb-sig">洄津海禾食品股份有限公司</p></details>
        <aside class="rb-editor"><b>征集线索</b>　如果您坐过 B6 线，或保留了能确认下车地点的照片、签领单、未剪辑的现场录音，请与参加联合采访的省报驻站陶记者联系，注明“北堤听录”。请勿独自前往。</aside>
        <p class="rb-action">${contact}<a href="#mail/jiang">在本机邮箱中查找 B6 派工单</a></p>`
    },
    archive: {
      title:'冰缘归来，甲板上带着一层霜', date:'1981-04-29', section:'旧报', edition:'02 版', by:'本报通讯员　任海',
      deck:'本市海洋调查所“归汛”号前日靠岸，联测样本已运往北堤。', image:'ship',
      html:`<p>本报讯　四月二十七日上午，我市海洋调查所“归汛”号完成冰缘联合调查任务返回母港。接船的家属从货场一路跟到码头，走在最前面的一位老人，手上提着还冒热气的铝饭盒。</p>
        ${photo('ship','“归汛”号在冰缘水域进行采样。调查队供稿')}
        <p>随船带回的水样已于当日送往北堤，用专车分两趟运完。调查队同志告诉记者，北堤站西翼原有海水池，今年三月起由专人看管，原定夏季举行的游泳表演另择地点。</p>
        <p>有队员说，船舱里甲板上都是家乡话，临到靠岸时，水听器里竟也有了家乡话。队员们说笑了几句，又赶着去卸船了。</p>
        <p class="rb-editor">数字化附记　2026 年 4 月 27 日重刊。市海洋调查所同步公开了<a href="#archive/ship">当年返航带及船医手记</a>。后续报道见<a href="#paper/trial">二厂附幼九月开学</a>。</p>`
    },
    trial: {
      title:'水产二厂附幼九月开学', date:'1983-09-02', section:'旧报', edition:'03 版', by:'本报讯',
      deck:'原北堤站西翼添了小床铺，三十六名幼儿昨日入班。',image:'factory',
      html:`<p>昨日上午，市水产二厂附属幼儿园在北堤站西翼开学。幼儿园先开一个实验班，接收三十六名职工子女，另设延时托管，便利倒班职工。</p>
        <p>市海洋调查所将西翼两排房子借给了二厂。原船医和两位随船同志担任保健顾问。食堂每天中午另往园里送一车饭，备有鱼泥等适合幼儿食用的菜品。</p>
        <p>家长送孩子时，按照图案给孩子认柜门。第一天还找不着柜子的，顾老师就请家长把图描下来带回家。</p>
        <p class="rb-editor">数字化附记　附幼于 1998 年更名为<a href="#garden/history">明汀幼儿园</a>。附本报今年五月征集的食堂试供单。</p>${bill}`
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
  const nav = [['','首页'], ['coast','本地'], ['missing','社会'], ['people','人物'], ['letters','读者来信'], ['back','旧报查询'], ['notice','政务公开']];
  const order = ['coast','people','letters','missing','notice','trial','archive'];
  function header(slug) {
    const active = ['archive','trial'].includes(slug)?'back':slug;
    return `<div class="rb-top"><div class="rb-wrap"><span>2026 年 5 月 18 日　星期一</span><div><a href="#paper/back">过往版面</a><a href="#atlas">洄津地图</a>${contact}</div></div></div>
      <header class="rb-brand rb-wrap"><a href="#paper">洄津日报</a><span>数字报<small>HUIJIN DAILY</small></span>
        <form class="rb-find" role="search"><input aria-label="查询报刊全文" maxlength="60" name="query" placeholder="标题、正文、作者" type="search" value="${slug==='search'? esc(S.rbQuery || ''):''}"><button>搜索</button></form>
      </header>
      <nav aria-label="日报栏目" class="rb-nav"><div class="rb-wrap">${nav.map(([k,title]) => `<a href="${route(k)}"${active===k?' aria-current="page"':''}>${title}</a>`).join('')}</div></nav>`;
  }
  function footer() {
    return `<footer class="rb-wrap rb-foot"><p><a href="#paper">洄津日报数字报</a>　｜　<a href="#paper/back">电子报索引</a>　｜　${contact}</p><p>洄津日报社主办　　数字报编辑部制作</p></footer>`;
  }
  function aside(exclude = '') {
    const related = ['missing','people','letters','notice','coast'].filter(k=>k!==exclude).slice(0,4);
    return `<aside class="rb-aside">
      <section><h2>本地热读</h2>
        <ol>${related.map((slug,i)=>`<li><b>${i+1}</b>${articleLink(slug)}</li>`).join('')}</ol></section>
      <section><h2><a href="#paper/back">往期 ›</a>海港旧影</h2>
        ${exclude==='archive' ? `<a href="#paper/trial"><img src="img/factory.webp" alt="二厂附幼">1983 年 · 二厂的第一堂课</a>` : `<a href="#paper/archive"><img src="img/ship.webp" alt="冰缘联测船">1981 年 · “归汛”号返航</a>`}
      </section>
      <section><h2>读者服务</h2><div class="rb-service"><a href="#atlas">洄津地图</a><a href="#archive">市声档馆</a><a href="#garden/history">旧校名录</a>${contact}</div></section>
    </aside>`;
  }
  function home() {
    return `<div class="rb-wrap">
      <section class="rb-lead"><a href="#paper/coast"><img src="img/coast.webp" alt="老港区滨海步道眺望白塔"><span><small>今日洄津　／　头版</small><strong>${news.coast.title}</strong></span></a></section>
      <div class="rb-grid">
        <div class="rb-topics"><section><h2>本报追踪</h2><h3>${articleLink('missing')}</h3>
          <p>${news.missing.deck} <a href="#paper/missing">[全文]</a></p><p>读者来信　${articleLink('letters')}</p>
        </section>
        <section><h2>人物周刊</h2>
          <div class="rb-profile"><a href="#paper/people"><img src="img/factory.webp" alt="水产二厂附属幼儿园旧址"></a><div><h3>${articleLink('people')}</h3><p>${news.people.deck}</p></div></div>
        </section>
        <section><h2>信息公开</h2><p>${articleLink('notice')}</p></section></div>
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
    const list=order.filter(key=>{
      const n = news[key];
      const hay=normalize(Object.values(n).join(' ').replace(/<[^>]*>/g,''));
      return keys.every(s=>hay.includes(s));
    });
    return `<div class="rb-wrap"><div class="rb-where"><a href="#paper">洄津日报</a>　&gt;　${searching?'站内搜索':'电子报索引'}</div>
      <div class="rb-grid"><section class="rb-results"><h2>${q ? '“'+esc(q)+'”的检索结果　'+list.length+' 条':'数字化版面索引'}</h2>
        ${list.length ? list.map(slug=>{
          const n=news[slug];
          return `<div class="rb-result"><small>${n.date}　${n.edition}　｜　${n.section}</small><h3>${articleLink(slug)}</h3><p>${n.deck}</p></div>`;
        }).join('') : '<p>没有找到相关文章，试试姓名或事件关键词。</p><p>相关词　<a href="#paper/missing">北堤</a>　<a href="#paper/people">明汀</a>　<a href="#paper/back">查看全部版面</a></p>'}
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
          <div class="bgov-links">相关单位　　<a href="#garden">明汀幼儿园</a>　　<a href="#sea/history">海禾食品</a>　　<a href="#paper/people">历史资料</a></div>
        </article></div>
      <footer><span>主办单位　洄津市北堤区教育局</span>　　<span>技术支持　北堤区信息中心</span></footer>
    </div>`;
  }
  window.paperPage = p => {
    const slug = p.split('/')[1] || '';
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
