/* 洄津市明汀幼儿园 */
(() => {
  'use strict';
  window.mingtingSeal = () => `<svg class="mt-seal" viewBox="0 0 72 72" width="64" height="64" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><circle cx="36" cy="36" r="33"/><circle cx="36" cy="36" r="29.3"/>
    <path stroke-width="2" d="M13 29L23 42H49L59 29L36 41ZM25 34L36 18L47 34M36 18V41M21 48Q25 45 31 48Q36 51 41 48Q46 45 51 48M21 53Q25 50 31 53Q36 56 41 53Q46 50 51 53"/>
    <path d="M16 24l2-4 3 4-3 3zM51 24l3-4 2 4-2 3zM36 10v4M34 12h4"/></g></svg>`;
  const action = (to, label) => `<a href="#garden/${to}" class="mt-link">${label}<span aria-hidden="true">→</span></a>`;
  function header(page) {
    const nav = [['', '首页'], [null, '园所概况'], [null, '师资队伍'], ['admit', '招生'], ['history', '历届']];
    const current = page==='album' ? 'history' : page;
    return `<header class="mt-header"><div class="mt-wrap">
      <div class="mt-brand">${mingtingSeal()}<span>洄津市明汀幼儿园<small>MINGTING KINDERGARTEN</small></span></div>
      <nav aria-label="园所导航">${nav.map(([to,title])=>to===null
        ? `<span>${title}</span>`
        : `<a href="#garden${to?'/'+to:''}" ${current===to?'aria-current="page"':''}>${title}</a>`
      ).join('')}</nav>
    </div></header>`;
  }
  function home() {
    return `<article class="mt-wrap mt-columns">
      <figure><img src="img/garden.webp" alt="明汀幼儿园主楼和庭院"><figcaption>明汀幼儿园（原水产二厂附属幼儿园）</figcaption></figure>
      <section><div class="mt-kind">2026 年秋季招生</div><h1>致远班家长面谈安排</h1>
        <p>面谈邀请函已寄出。请爸爸、妈妈按各自预约的时间到园，分别与老师面谈。当天孩子无需到场。</p>
        <p>请带一件孩子常用的小物品，聊聊孩子平时怎么称呼它。</p>
        <p>孩子入园后，每年家长面谈时，老师都会放一段孩子在园的录音。这个习惯从二厂附幼第一届实验班就有了。</p>
        <p class="mt-bulletin">校友会　<b>首届</b>毕业四十周年，老校友带回了一盘当年的录音带。纪念照和专访见“<b>历届</b>”栏目。</p>
      </section>
    </article>`;
  }
  function admit() {
    return `<article class="mt-wrap mt-article">
      <h1>致远班秋季招生简章</h1>
      <p>2026 年秋季限招一个班。申请家庭请于 4 月 18 日前将申请表、家庭陈述及推荐信寄至园务办公室。申请<b>校友助学金</b>的家庭请随信附上申请材料。</p>
      <h2>家长面谈</h2>
      <p>通过初审的家庭将获邀参加 5 月 23 日、24 日的面谈。父母分别到园，每人约二十分钟。请携带一件孩子常用的小物品，幼儿无需到场。</p>
      <p>入园后，园方每年邀请家长到园听取幼儿活动录音，了解孩子的语言发展情况。</p>
      <h2>录取通知</h2>
      <p>园方将于 6 月 15 日前以挂号信寄出录取结果。助学申请结果随信寄送。</p>
      <h2>在园膳食</h2>
      <p>食谱按周公布，伙食费按实际在园天数结算。水产类食材的配送和验收安排，见北堤区教育局《<b>明汀幼儿园春季学期膳食供货单位公示</b>》。</p>
    </article>`;
  }

  window.openClassYear = query => {
    const term = String(query ?? '').normalize('NFKC').replace(/\s+/g, '');
    if (!/^(?:洄津市?)?(?:明汀(?:幼儿园)?|(?:水产)?二厂(?:附幼|附属幼儿园))?(?:实验班)?(?:(?:1986|一九八六)(?:年|届)?|首届|第[一1]届)(?:实验班)?(?:毕业(?:生|纪念)?照?|照片|合影)?$/.test(term)) return false;
    S.classYear = '1986';
    save();
    return true;
  };
  const albumEntry = () => S.classYear === '1986' ? action('album','1986 届毕业纪念照') : '';
  function history() {
    return `<article class="mt-wrap mt-columns">
      <figure><img src="img/factory.webp" alt="北堤旧园门楣上有一只纸船"><figcaption>水产二厂附属幼儿园　北堤旧址<br>选自海禾食品《<b>企业沿革</b>》</figcaption></figure>
      <section><h1>历届</h1>
        <p>1983 年秋，水产二厂附属幼儿园迎来首批学生。那时的实验班学制为三年。</p>
        <p>顾老师捐赠的<b>首届</b>毕业纪念照已入藏，附本届校友专访。</p>
        <form id="classSearch" role="search" aria-label="查找毕业纪念照">
          <input id="classYear" name="year" type="search" aria-label="输入毕业年份或届别" placeholder="输入毕业年份或届别" maxlength="24" autocomplete="off" value="${S.classYear==='1986'?'1986':''}">
          <button class="mt-primary" type="submit">查询</button>
        </form>
        <div id="classResult" role="status">${albumEntry()}</div>
      </section>
    </article>`;
  }
  document.addEventListener('submit', e => {
    if (e.target.id !== 'classSearch') return;
    e.preventDefault();
    const input = e.target.elements.year;
    const result = document.getElementById('classResult');
    if (!window.openClassYear(input.value)) {
      result.textContent = '暂无相关照片。';
      input.select();
      return;
    }
    result.innerHTML = albumEntry();
    result.scrollIntoView({block:'nearest'});
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'classYear') document.getElementById('classResult').replaceChildren();
  });

  function photo(back) {
    return back ? `<div class="mt-back">
      <div>海宁、小清、小泽、阿渊：</div>
      <p>小船我留着了。<br>等你们回来，再教我折一回。</p>
      <div>顾老师<br>一九八六年七月</div>
    </div>` : `<img src="img/classroom.webp" alt="实验班教室里空着的小木椅，桌上留着一只纸船">`;
  }
  function album() {
    S.classYear = '1986';
    mark('cabinet');
    return `<article class="mt-wrap mt-columns mt-album">
      <figure>
        <div class="mt-print">${photo(false)}</div>
        <figcaption><button type="button" data-mt="flip" aria-pressed="false">查看照片背面</button></figcaption>
      </figure>
      <section><h1>1986 届毕业纪念照</h1>
        <p>水产二厂附幼实验班　顾老师供图</p>
        <dl class="mt-roll"><dt>入园人数</dt><dd>36 人</dd><dt>毕业人数</dt><dd>4 人</dd></dl>
        <p>洄津新闻 · <b>明汀校友</b>专访<br>《<b>一张迟到四十年的毕业照</b>》</p>
      </section>
    </article>`;
  }
  document.addEventListener('click', e => {
    const button = e.target.closest('.mt-album [data-mt="flip"]');
    if (!button) return;
    const back = button.getAttribute('aria-pressed') !== 'true';
    button.closest('figure').querySelector('.mt-print').innerHTML = photo(back);
    button.setAttribute('aria-pressed', String(back));
    button.textContent = back ? '查看照片正面' : '查看照片背面';
  });

  const pages = {home, admit, history, album};
  window.gardenPage = route => {
    const page = route.split('/')[1] || '';
    if (page === 'history') mark('gardenHistory');
    const display = Object.prototype.hasOwnProperty.call(pages,page) ? pages[page] : home;
    return `<div class="mt-site">${header(page)}<div class="mt-page">${display()}</div>
      <footer class="mt-foot">洄津市明汀幼儿园　园务办公室</footer>
    </div>`;
  };
})();
