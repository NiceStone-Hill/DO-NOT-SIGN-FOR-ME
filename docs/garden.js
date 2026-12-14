/* 明汀幼儿园 · 官网与首届毕业四十周年网上专刊 */
(() => {
  'use strict';
  const answers = ['07', '02', '11', '04'];
  const names = ['小伞', '帆', '苹果', '贝', '小鱼', '叶子', '鲸', '小鸟', '花', '月牙', '星', '小屋'];
  const tickets = ['01', '02', '04', '05', '07', '08', '10', '11'];
  const mates = [
    ['汪海宁', '海禾食品董事长', 'paper/people', '校友访谈'],
    ['何清', '北堤区教育局副局长', 'paper/notice', '供餐公示'],
    ['高泽', '市公安局北堤分局副局长', 'paper/missing', '报刊近况'],
    ['林渊', '市海洋调查所副所长', 'archive/grad', '典礼录音']
  ];
  // Original woodcut motifs. One source used for both the rubbings and the doors.
  const glyphs = [
    'M5 23C5 3 43 3 43 23Q38 18 33 23Q24 17 15 23Q10 18 5 23ZM24 5V9M24 20V37C24 45 15 44 15 37M15 22Q14 11 24 9Q34 12 33 22',
    'M4 31H44L36 39H12ZM23 29V4L7 27H23M27 10V27H40ZM7 44Q11 41 15 43Q19 45 23 43Q27 41 31 43Q35 45 40 42',
    'M24 15C8 5 1 23 12 38C18 46 21 40 25 40C30 40 32 44 36 38C48 17 36 9 24 15ZM24 15Q19 8 20 4M24 12Q25 4 36 5Q33 13 24 12M12 25Q11 20 16 19',
    'M15 39L6 24C2 17 6 12 11 13C11 8 17 6 20 9C22 3 27 3 29 9C32 6 38 8 38 13C44 12 46 17 42 24L33 39ZM15 39V42H33V39M11 13L19 35M20 9L22 35M29 9L26 35M38 13L30 35',
    'M13 24Q28 4 44 24Q28 44 13 24L4 33V15ZM30 15Q24 24 30 33M22 20L19 24L22 28M35 22h.1',
    'M6 42L34 14M11 37C6 23 17 8 40 7Q35 42 11 37M18 29L18 20M23 25H32',
    'M5 27C4 11 24 9 30 23Q34 28 39 23L44 21Q43 31 36 31Q20 47 7 34Q5 32 5 27ZM5 28Q10 32 17 28M13 22h.5M19 12Q18 6 13 7M20 12Q21 5 26 5M27 30Q24 34 27 35Q32 34 33 29',
    'M4 25L14 28Q18 26 20 19C24 8 36 10 37 21L43 24L37 26C34 39 11 41 4 25ZM14 27Q20 32 27 24M29 19H29.5M23 37V42M27 37L30 42',
    'M17 14C16 2 32 2 31 14C43 6 50 23 37 25C48 36 32 45 28 35C29 47 14 46 17 35C5 43 1 26 12 25C-1 19 7 7 17 14ZM29 25a5 5 0 1 1 -10 0a5 5 0 1 1 10 0',
    'M30 5C1 8 5 47 32 41Q39 39 43 31C24 37 12 15 30 5ZM36 10V20M31 15H41',
    'M24 4L30 17L44 19L34 30L36 43L24 36L11 43L14 29L4 19L18 17Z',
    'M5 23L24 6L43 23ZM10 23V40H38V23M20 40V29H28V40M31 11V7H36V16'
  ];
  const motif = n => `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${glyphs[n-1]}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.65"/></svg>`;
  window.mingtingSeal = () => `<svg class="mt-seal" viewBox="0 0 72 72" width="64" height="64" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><circle cx="36" cy="36" r="33"/><circle cx="36" cy="36" r="29.3"/>
    <path stroke-width="2" d="M13 29L23 42H49L59 29L36 41ZM25 34L36 18L47 34M36 18V41M21 48Q25 45 31 48Q36 51 41 48Q46 45 51 48M21 53Q25 50 31 53Q36 56 41 53Q46 50 51 53"/>
    <path d="M16 24l2-4 3 4-3 3zM51 24l3-4 2 4-2 3zM36 10v4M34 12h4"/></g></svg>`;
  const key = i => String(i).padStart(2, '0');
  const nav = [['', '园所首页'], ['admit', '入园申请'], ['music', '课程与活动'], ['history', '园庆专刊']];
  const annual = [['history','沿革与年报'],['album','首届毕业相册'],['vote','家庭复评票']];
  const href = page => '#garden' + (page ? '/' + page : '');
  const link = (page, title) => `<a href="${href(page)}">${title}</a>`;
  const brand = () => `<a href="#garden" class="mt-brand" aria-label="明汀幼儿园首页">${mingtingSeal()}<span>洄津市明汀幼儿园<small>MINGTING KINDERGARTEN</small></span></a>`;
  const action = (to, label) => `<a href="${href(to)}" class="mt-link">${label}<span aria-hidden="true">→</span></a>`;
  const subNav = (links, page) => links.map(([target, title]) =>
    `<a href="${href(target)}" ${page === target?'aria-current="page"':''}>${title}</a>`).join('');
  function header(page) {
    const section = annual.some(([name]) => name === page);
    return `<header class="mt-header">
      <div class="mt-top"><div class="mt-wrap"><span>明汀 · 自一九八三年</span><div>${link('visit','访园须知')}${link('vote','校友之家')}</div></div></div>
      <div class="mt-wrap mt-header-main">${brand()}<nav aria-label="明汀导航">${subNav(nav, section ? 'history' : page)}</nav></div>
      ${section ? `<div class="mt-sub"><div class="mt-wrap"><strong>首届毕业四十周年</strong><nav aria-label="专刊目录">${subNav(annual,page)}</nav></div></div>` : ''}
    </header>`;
  }
  function footer() {
    return `<footer class="mt-foot"><div class="mt-wrap">
      <span>© 2026 洄津市明汀幼儿园　<span>园务办公室</span></span>
      <nav aria-label="园方相关链接">${link('visit','联系我们')}<a href="#paper/notice">膳食公示</a><a href="#sea">合作机构 · 海禾</a></nav>
    </div></footer>`;
  }
  const head = (en,title) => `<div class="mt-hed"><div>${en}</div><h1>${title}</h1></div>`;
  function home() {
    return `<section class="mt-mast">
        <img src="img/garden.webp" alt="老港区明汀新园的灰砖主楼与庭院">
        <div class="mt-wrap"><div class="mt-mast-copy">
          <div>1986　—　2026</div>
          <h1>首届毕业四十周年</h1>
          <p>致远班校友返园季</p>
          ${action('history','阅读园庆专刊')}
        </div></div>
      </section>
      <div class="mt-wrap mt-quad">
        <section>
          <h2>园务公告 <small>NOTICES</small></h2>
          <ul class="mt-news">
            <li>${link('admit','2026 年秋季致远班家庭面谈须知')}<time>05 / 15</time></li>
            <li>${link('album','旧物征集（四）首届毕业纪念册上线')}<time>05 / 09</time></li>
            <li>${link('music','初夏室内乐季 · 周六午间场节目单')}<time>04 / 27</time></li>
            <li><a href="#paper/notice">本学期幼儿膳食供货单位公示</a><time>02 / 26</time></li>
          </ul>
        </section>
        <section class="mt-address">
          <h2>入园申请 <small>ADMISSIONS</small></h2>
          <p>致远班每年秋季开放三十六个席位。首轮材料复核已结束，入围家庭请查收纸质面谈函。</p>
          <p>面谈当天，请勿携幼儿到场。</p>
          ${action('admit','家庭面谈与助学计划')}
        </section>
      </div>`;
  }
  function admit() {
    return `<article class="mt-wrap mt-article">
      ${head('ADMISSIONS　 /　 2026','致远班秋季招生简章')}
      <p class="mt-lede">今年秋季，致远班将迎来三十六位新生。每位幼儿的名额保留至本学年结束。次年续读由年末的家庭复评决定。</p>
      <div class="mt-dates"><strong>本期安排</strong><span>4 月 18 日　材料截止</span><span>5 月 23、24 日　家庭面谈</span><span>6 月 15 日　寄送结果</span></div>
      <h2>一、申请材料</h2>
      <p>请备齐幼儿近照一张、家庭陈述一份及校友或联合培养单位的推荐函。家庭陈述请由照护人亲笔书写。我们更希望在纸上读到一段寻常的晚饭时光，而非一串早教课程的名称。</p>
      <h2>二、家庭面谈</h2>
      <p>两位主要照护人分别面谈，每人二十分钟。前一位离场后，请从侧门径直下楼。面谈期间请勿互通讯息。请勿携幼儿到场。</p>
      <details class="mt-note"><summary>附件一　家庭陈述附页（填表示例）</summary>
        <div class="mt-question"><h3>明汀幼儿园　家庭访问记录</h3><p>表二　日常语言与习惯</p>
        <ol><li>过去一年，家里谁陪孩子的时间最长？</li><li>孩子最亲近的玩伴叫什么？孩子单独和对方在一起时怎么称呼对方？</li><li>入睡前最后一句话通常是什么？请照原话写，保留儿化音及口误。</li><li>孩子夜间惊醒会先喊谁？请试着模仿一次。</li></ol>
        <small>表格于面谈后当场收回，未答完的栏目请留空，由复评教师续填。</small></div>
      </details>
      <h2>三、费用与助学</h2>
      <p>经校友理事会审议，本年度保留四个全额助学名额，涵盖保教费、膳食费与延时托管。需值夜班的家庭可优先登记延时托管。</p>
      <h2>四、年度复评</h2>
      <p>每年六月请陪伴孩子时间最长的家庭成员返园，参加课堂录音辨听。原照护人缺席，请与班主任另约时间。不得委托他人代听、代签。</p>
      <p>复评后，我们也将协助部分家庭转入更合适的课程。往届样表收录于${link('vote','园庆专刊《家庭复评票》')}。</p>
      <div class="mt-sign">洄津市明汀幼儿园招生办公室<br>二〇二六年五月十五日</div>
      ${action('visit','来园须知')}
    </article>`;
  }
  function visit() {
    return `<article class="mt-wrap mt-article">
      ${head('CAMPUS VISIT','访园须知')}
      <p class="mt-lede">来访家庭请认准老港区灰砖主楼，凭印有金色纸船的面谈函登记。</p>
      <h2>入园与接待</h2>
      <p>请出示面谈函，在一楼琴房对面的家长等候室等候。室内备有校友名册，索引按毕业年份编排。第二轮面谈在隔音教室进行，家长请勿自行开启内侧门。</p>
      <h2>联系我们</h2>
      <p>招生办公室设在主楼南入口，周二、周四下午两点至四点接受到访咨询。校友请凭银船胸针或当年发放的毕业纪念册办理访客登记。</p>
      <p>旧址自 2012 年起停用。北堤园舍交还市海洋调查所，旧物查档请查询<a href="#archive">海洋调查所声档馆</a>。</p>
      ${action('history','新旧园舍与校史')}
    </article>`;
  }
  function music() {
    return `<article class="mt-wrap mt-article">
      ${head('PROGRAMME　 /　 SUMMER','初夏室内乐季')}
      <div class="mt-concert"><div><small>明 汀 讲 堂　·　第 36 场</small><h2>午后的回声</h2><p>5 月 30 日　星期六　14:00<br>明汀小礼堂 · 校友弦乐四重奏</p></div>
      <ol><li>纸船小序曲　<span>弦乐四重奏</span></li><li>风过堤岸　<span>双簧管与钢琴</span></li><li>你听见了吗　<span>大班童声合唱</span></li></ol></div>
      <p>曲间可以鼓掌。孩子们写的节目单由门口的值日生分发。谢幕时请留在座位上，小演员将从侧门绕回自己家人的位置。</p>
      <h2>本学期其他活动</h2>
      <p>六月，致远班到市博物馆参加闭馆后的标本课。幼儿将带回一张按贝类纹路拓印的藏书票。七月的帆船课和双语戏剧排演照常进行，复评后转园的家庭请在六月底前交回琴房钥匙。</p>
      ${action('album','校友捐赠 · 毕业纪念册')}
    </article>`;
  }
  function history() {
    return `<article class="mt-wrap mt-article mt-history">
      ${head('1986 — 2026　/　 ANNIVERSARY','纸船从北堤出发')}
      <div class="mt-old">
        <a class="mt-print" href="#garden/album"><img src="img/classroom.webp" alt="北堤旧址的教室"><span>北堤旧园　教室内景　·　查看相册</span></a>
        <section><h2>从二厂附幼到明汀</h2>
        <p>1983 年秋，<a href="#sea">市水产二厂</a>和市海洋调查所借用北堤旧水听站西翼办起附属幼儿园。首届三十六个孩子，家家都收到了一只纸船。</p>
        <p>1998 年，二厂改制为海禾食品，附幼更名为明汀，原实验班定名致远班。2012 年迁入老港区新园，门楣上沿用旧纸船和两道水纹。</p>
        ${action('album','翻阅首届毕业纪念册')}</section>
      </div>
      <h2>早期园务年报节录</h2>
      <p>三年一轮。每年六月复评之后，部分孩子转入邻园。只有在这里读完第三个夏天的孩子才会领到银船胸针，并由一位前辈担任长期导师。</p>
      <div class="mt-table"><table><thead><tr><th>届别</th><th>入园</th><th>中途退园</th><th>毕业</th><th>校友理事代表</th></tr></thead><tbody>
        <tr><td>1986</td><td>36</td><td>32</td><td>4</td><td>汪海宁　海禾董事长</td></tr>
        <tr><td>1987</td><td>34</td><td>31</td><td>3</td><td>陶润　海禾总经理</td></tr>
        <tr><td>1988</td><td>35</td><td>30</td><td>5</td><td>周沛　海禾副总经理</td></tr>
      </tbody></table></div>
      <p class="mt-caption">资料来源　原二厂附幼园务室《历届在读异动登记簿》第一卷。数字按实际人数抄录。</p>
      <blockquote>“我妈说那年考砸的是她。别家都在夸自己的孩子，我妈听了两遍，说头一句才是我的声儿。第二天就让我去隔壁上学了。那会儿哭得哟，以为以后都见不着他们了。”<cite>首届入园生家属来信 · 原 10 号柜的小兰</cite></blockquote>
      <p>本期专刊同时刊出第一届<a href="#garden/vote">亲子默契实验的八张原票</a>，并经授权转载<a href="#paper/people">四位毕业生的近况</a>。</p>
    </article>`;
  }
  function picks(name, valid) {
    return Array.isArray(S[name]) ? [...new Set(S[name].filter(n => valid.includes(n)))].slice(0,4) : [];
  }
  const doorKeys = names.map((_,i) => key(i + 1));
  function albumPuzzle() {
    const selected = picks('mtDoors', doorKeys);
    const back = Boolean(S.mtBack);
    const solved = Boolean(S.flags.cabinet);
    return `<div class="mt-folio">
      <div class="mt-photo-area">
        <div class="mt-photo ${back?'mt-photo-back':''}">
          ${back ? `<div class="mt-rubbing">
            <span>一九八六年夏　留念</span>
            <div class="mt-stamps">${answers.map(n => `<i>${motif(+n)}</i>`).join('')}</div>
            <p>孩子们，照座次从左往右，<br>把自己柜门上的小图拓下来。</p>
            <span>顾老师</span>
          </div>` : `<button type="button" data-mt="zoom" class="mt-enlarge" aria-label="放大教室照片"><img src="img/classroom.webp" alt="首届实验班的教室，毕业那天"><span>放大原件　＋</span></button>`}
        </div>
        <div class="mt-flip-row"><span>${back?'背面　印章拓片':'正面　毕业留影'}</span><button type="button" class="mt-small" data-mt="flip">${back?'看照片正面':'翻到背面看印章'} ↻</button></div>
      </div>
      <section class="mt-door-area">
        <h2>一九八三年　入园照柜门复原图</h2>
        <p>对照毕业照背面的印章，从左往右依次点选四个柜门。</p>
        <div class="mt-lockers" aria-label="柜门图案对照">
          ${names.map((title,i) => {
            const n = key(i + 1), order = selected.indexOf(n);
            return `<button type="button" data-mt="door" data-key="${n}" title="${n} 号 · ${title}" aria-label="${n} 号柜 ${title}" aria-pressed="${order>=0}" ${solved?'disabled':''}>
              <em>${n}</em>${motif(i+1)}${order>=0?`<i>${order+1}</i>`:''}
            </button>`;
          }).join('')}
        </div>
        <div class="mt-codes"><span>柜号</span>${[0,1,2,3].map(i => `<strong>${selected[i] || '—'}</strong>`).join('')}
          ${solved?'':`<button type="button" data-mt="clear">重选</button>`}
        </div>
        <div class="mt-response" role="status">${solved ?
          `<b>首届四位毕业生</b><span>汪海宁　何清　高泽　林渊</span>${action('vote','按柜号查找家庭复评票')}` :
          selected.length === 4 ?
            `<span class="mt-error">第 ${selected.findIndex((n,i) => n!==answers[i])+1} 枚印章没有对上。点已选柜门可从该处重选。</span>`:
            selected.length ? '再次点已选柜门，可从该位置撤回。' : '选择第四个柜门后自动核对。'
        }</div>
      </section>
    </div>`;
  }
  function album() {
    return `<article class="mt-wrap mt-album">
      ${head('ALUMNI ARCHIVE　 /　 01','首届毕业纪念册')}
      <p>顾老师没把毕业生的名字写在相纸上。她让四个孩子在照片背后各留了一枚印章。翻过来，看看你还能不能认出他们。</p>
      <div data-mt-panel="album">${albumPuzzle()}</div>
      <details class="mt-note"><summary>看不清照片？查看文字说明与校对提示</summary>
        <p>毕业照背面的四枚印章依次是鲸、帆、星、贝。柜门左上角的数字是旧编号。请按印章次序选择，不要按柜号大小排序。</p>
        <p>${names.map((name,i) => key(i+1)+' '+name).join('　')}</p>
        <details><summary>查看校对底稿</summary><p>左起柜号 07、02、11、04。再到 ${link('vote','家庭复评票')} 中选出这四张票。</p></details>
      </details>
      <div class="mt-pager">${link('history','← 沿革与年报')}${link('vote','家庭复评票 →')}</div>
      <dialog class="mt-zoom" aria-label="照片原件"><button type="button" data-mt="close">关闭　×</button><img src="img/classroom.webp" alt="北堤旧址教室照片原件"></dialog>
    </article>`;
  }
  function votePuzzle() {
    const selected = picks('mtTickets', tickets);
    const solved = Boolean(S.flags.vote);
    const count = selected.filter(n => answers.includes(n)).length;
    return `<div class="mt-votes">${tickets.map(n => {
      const side = answers.includes(n) ? '乙':'甲';
      const picked = selected.includes(n);
      return `<button type="button" class="mt-ticket" data-mt="ticket" data-key="${n}" aria-label="${n} 号家庭，圈选${side}" aria-pressed="${picked}" ${solved?'disabled':''}>
        <em>${picked ? '✓' : ''}</em>
        <span class="mt-ticket-n">柜号　<strong>${n}</strong></span><b>二厂附幼　复评存根</b>
        <span class="mt-ink"><span class="${side==='甲'?'mt-circled':''}">甲</span><span class="${side==='乙'?'mt-circled':''}">乙</span></span>
        <small>请圈出本人子女的录音</small>
      </button>`;
    }).join('')}</div>
    ${solved ? `<section class="mt-key" aria-live="polite">
        <div class="mt-message"><strong>4 张票根已核对</strong>　四户家长全都圈了「乙」。</div>
        <div class="mt-key-sheet">
          <p>洄津市水产二厂附属幼儿园　·　实验班</p>
          <h2>放音顺序及家长辨听统计表</h2>
          <table><thead><tr><th>放音次序</th><th>材料来源</th><th>家长圈选</th><th>留班</th></tr></thead>
          <tbody><tr><td>甲（第一遍）</td><td>课堂原声</td><td>32 户</td><td>0 人</td></tr><tr><td>乙（第二遍）</td><td>跟读练习</td><td>4 户</td><td>4 人</td></tr></tbody></table>
          <details><summary>翻看表背的铅笔批注</summary>
            <p class="mt-hand">甲是范本。乙才是受试者。<br>家长指认乙的四户，已送去午睡室。嘱顾老师全程留声，别关下面那一路。</p>
            <p>附录　<a href="#archive/grad">市海洋调查所 · 1986 年毕业典礼双声道录音</a></p>
          </details>
        </div>
        <h2>校友回访</h2>
        <p>本刊经四位校友同意，按纪念照背面的顺序恢复署名。</p>
        <ul class="mt-alumni">${mates.map(([name,title,url,byline],i)=>`<li><span>${answers[i]}</span><b>${name}</b><span>${title}</span><a href="#${url}">${byline} →</a></li>`).join('')}</ul>
        <p>延伸阅读　<a href="#paper/people">四十年后，第一届的四个孩子</a>　·　<a href="#archive/grad">典礼录音</a></p>
      </section>` : `<div class="mt-submit">
        <span aria-live="polite">已选 ${selected.length} / 4 ${S.mtMismatch ? `<span class="mt-error">仅有 ${count} 张符合。请对照相册柜号，点已选票根可取消。</span>` : ''}</span>
        <button type="button" class="mt-small" data-mt="reset">清除</button>
        <button type="button" class="mt-primary" data-mt="verify" ${selected.length!==4?'disabled':''}>核对并翻开放音顺序表</button>
      </div>`}`;
  }
  function vote() {
    return `<article class="mt-wrap mt-vote">
      ${head('ALUMNI ARCHIVE　 /　 02','亲子默契实验 · 家庭复评票')}
      <p>当年，父母隔着玻璃听两段童声，圈出自己的孩子。这里展出八张原始票根，下方的圆圈是家长当年留下的笔迹。</p>
      <p>请按<a href="#garden/album">首届毕业纪念册</a>里的柜号，找出四名毕业生的票根，再翻开放音顺序表。<b>${S.flags.cabinet?'　相册已校对　07　02　11　04':'　不分先后。'}</b></p>
      <div data-mt-panel="vote">${votePuzzle()}</div>
      <details class="mt-note"><summary>复评票的编号代表什么？</summary>
        <p>右上方的红字是柜号。请回到${link('album','毕业相册')}，点照片下方的“翻到背面看印章”，再对照入园照局部。</p>
        <details><summary>查看四户柜号</summary><p>选 02、04、07、11，点击“核对并翻开放音顺序表”。翻看表背还有批注。</p></details>
      </details>
      <div class="mt-pager">${link('album','← 首届毕业纪念册')}<a href="#paper/people">四名毕业生近况 →</a></div>
    </article>`;
  }
  const pages = {home, admit, visit, music, history, album, vote};
  window.gardenPage = route => {
    const page = route.split('/')[1] || '';
    const display = Object.prototype.hasOwnProperty.call(pages,page) ? pages[page] : home;
    return `<div class="mt-site">${header(page)}<div class="mt-page">${display()}</div>${footer()}</div>`;
  };

  // Repaint just the document viewer. Keep reading position, focus and open help.
  document.addEventListener('click', e => {
    const button = e.target.closest('.mt-site [data-mt]');
    if (!button || button.disabled) return;
    const {mt, key:n} = button.dataset;
    const panel = button.closest('[data-mt-panel]');
    const oldY = button.getBoundingClientRect().top;
    if (mt === 'zoom') return document.querySelector('.mt-zoom').showModal();
    if (mt === 'close') return button.closest('dialog').close();
    if (!panel) return;
    const isAlbum = panel.dataset.mtPanel === 'album';
    const doors = picks('mtDoors', doorKeys), choices = picks('mtTickets', tickets);
    const wasSolved = isAlbum ? S.flags.cabinet : S.flags.vote;
    switch(mt) {
      case 'flip':
        S.mtBack = !S.mtBack;
        break;
      case 'door': {
        if (!doorKeys.includes(n) || S.flags.cabinet) return;
        if (doors.includes(n)) doors.splice(doors.indexOf(n));
        else if (doors.length === 4) doors.splice(doors.findIndex((v,i)=>v!==answers[i]),4,n);
        else doors.push(n);
        S.mtDoors = doors;
        if (doors.join() === answers.join()) mark('cabinet');
        break;
      }
      case 'clear':
        S.mtDoors = [];
        break;
      case 'ticket':
        if (!tickets.includes(n) || S.flags.vote) return;
        if (choices.includes(n)) choices.splice(choices.indexOf(n),1);
        else if (choices.length < 4) choices.push(n);
        else return toast('已选四张，点已选的票根可以取消。');
        S.mtTickets = choices;
        S.mtMismatch = false;
        break;
      case 'verify':
        S.mtMismatch = !answers.every(num => choices.includes(num));
        if (!S.mtMismatch) mark('vote');
        break;
      case 'reset':
        S.mtTickets = [];
        S.mtMismatch = false;
        break;
      default: return;
    }
    save();
    panel.innerHTML = isAlbum ? albumPuzzle() : votePuzzle();
    const solvedNow = !wasSolved && (isAlbum ? S.flags.cabinet : S.flags.vote);
    if (solvedNow) {
      const success = panel.querySelector(isAlbum ? '.mt-response' : '.mt-key');
      success.setAttribute('tabindex','-1');
      success.focus({preventScroll:true});
      success.scrollIntoView({block:isAlbum ? 'nearest' : 'start'});
    } else {
      const focus = panel.querySelector(`[data-mt="${mt}"]${n ? '[data-key="'+n+'"]' : ''}`);
      if (focus) {
        focus.focus({preventScroll:true});
        // On mobile the photograph may change size after being turned over.
        if (mt === 'flip' && Math.abs(focus.getBoundingClientRect().top-oldY)>8) focus.scrollIntoView({block:'center'});
      }
    }
  });
})();
