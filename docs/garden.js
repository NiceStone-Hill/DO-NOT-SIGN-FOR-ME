/* 洄津市明汀幼儿园 */
(() => {
  'use strict';
  window.mingtingSeal = () => `<svg class="mt-seal" viewBox="0 0 72 72" width="64" height="64" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><circle cx="36" cy="36" r="33"/><circle cx="36" cy="36" r="29.3"/>
    <path stroke-width="2" d="M13 29L23 42H49L59 29L36 41ZM25 34L36 18L47 34M36 18V41M21 48Q25 45 31 48Q36 51 41 48Q46 45 51 48M21 53Q25 50 31 53Q36 56 41 53Q46 50 51 53"/>
    <path d="M16 24l2-4 3 4-3 3zM51 24l3-4 2 4-2 3zM36 10v4M34 12h4"/></g></svg>`;
  const action = (to, label) => `<a href="#garden/${to}" class="mt-link">${label}<span aria-hidden="true">→</span></a>`;
  function header(page) {
    const nav = [['', '探园'], ['admit', '招生'], ['history', '历届']];
    const current = page==='album' ? 'history' : page;
    return `<header class="mt-header"><div class="mt-wrap">
      <div class="mt-brand">${mingtingSeal()}<span>洄津市明汀幼儿园<small>MINGTING KINDERGARTEN</small></span></div>
      <nav aria-label="园所导航">${nav.map(([to,title])=>
        `<a href="#garden${to?'/'+to:''}" ${current===to?'aria-current="page"':''}>${title}</a>`
      ).join('')}</nav>
    </div></header>`;
  }
  function home() {
    return `<article class="mt-wrap mt-columns">
      <figure><img src="img/garden.webp" alt="明汀幼儿园主楼和庭院"><figcaption>洄津市老港区　明汀幼儿园</figcaption></figure>
      <section><h1>探园</h1>
        <p>明汀的前身是市水产二厂附属幼儿园。1998 年，幼儿园更名为明汀，原来的实验班也有了新名字，叫致远班。</p>
        <p>2012 年，我们从北堤搬到老港区。新园门口的纸船沿用了老园的图样。每年开学，大班的孩子都会教新来的小朋友折一只纸船。</p>
        <p>本学期家长开放日为每月第二个周五。欢迎校友携老照片返园，校友理事会的汪海宁、陶润和周沛也将回来和大家见面。</p>
      </section>
    </article>`;
  }
  function admit() {
    return `<article class="mt-wrap mt-article">
      <h1>致远班秋季招生简章</h1>
      <p>2026 年秋季计划招收 36 名幼儿，其中 4 名可获校友基金全额资助。申请家庭请于 4 月 18 日前将申请表、家庭陈述及推荐函寄至园务办公室。</p>
      <h2>家长面谈</h2>
      <p>通过材料初审的家庭将收到面谈邀请函。面谈安排在 5 月 23 日、24 日，两位主要照护人分时段到园，每人约二十分钟。当天无需携带幼儿。</p>
      <p>面谈内容包括孩子的生活习惯、家庭陪伴和家园合作。请家长准备一件孩子常用的小物品，和老师聊聊它的来历。</p>
      <h2>录取通知</h2>
      <p>园方将于 6 月 15 日前以挂号信寄出录取结果。助学申请结果随信寄送。</p>
    </article>`;
  }

  window.openClassYear = query => {
    const term = String(query ?? '').normalize('NFKC').replace(/\s+/g, '');
    if (!/^(?:(?:1986|一九八六)(?:年|届)?|首届|第[一1]届)$/.test(term)) return false;
    S.classYear = '1986';
    save();
    return true;
  };
  const albumEntry = () => S.classYear === '1986' ? action('album','1986 届毕业纪念照') : '';
  function history() {
    return `<article class="mt-wrap mt-columns">
      <figure><img src="img/factory.webp" alt="北堤旧园门楣上有一只纸船"><figcaption>北堤旧园　水产二厂附属幼儿园</figcaption></figure>
      <section><h1>历届</h1>
        <p>1983 年秋，水产二厂附属幼儿园开办三年制实验班，招收了 36 名职工子女。</p>
        <p>历届毕业纪念照由老师和家长提供，经本人同意后公开。感谢各位校友对老照片征集活动的支持。</p>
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
    document.dispatchEvent(new CustomEvent('clue-change'));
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
    mark('cabinet');
    return `<article class="mt-wrap mt-columns mt-album">
      <figure>
        <div class="mt-print">${photo(false)}</div>
        <figcaption><button type="button" data-mt="flip" aria-pressed="false">查看照片背面</button></figcaption>
      </figure>
      <section><h1>1986 届毕业纪念照</h1>
        <p>水产二厂附幼实验班　顾老师供图</p>
        <p>毕业典礼散场后，顾老师请照相馆的师傅到楼上补拍了这张照片。桌上的小船是汪海宁、何清、高泽和林渊四位毕业生留给她的。</p>
        <p>2026 年 5 月 15 日，洄津新闻客户端发布了四位明汀校友的专访《一张迟到四十年的毕业照》。</p>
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
    let page = route.split('/')[1] || '';
    if (page === 'album' && S.classYear !== '1986') page = 'history';
    if (page === 'history') mark('gardenHistory');
    const display = Object.prototype.hasOwnProperty.call(pages,page) ? pages[page] : home;
    return `<div class="mt-site">${header(page)}<div class="mt-page">${display()}</div>
      <footer class="mt-foot">洄津市明汀幼儿园　园务办公室</footer>
    </div>`;
  };
})();
