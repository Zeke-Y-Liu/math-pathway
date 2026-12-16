/* ============================================================
   App — 双 pathway（数学 / 物理）路由 / 侧栏 / 首页 / 章节渲染
         练习引擎 / 进度 / 错题本
   ============================================================ */
(function () {
  'use strict';

  const $ = (s, p) => (p || document).querySelector(s);
  const $$ = (s, p) => Array.from((p || document).querySelectorAll(s));

  /* ---------- 进度存储（每个 pathway 一个命名空间） ---------- */
  function createStore(key) {
    return {
      key: key,
      data: null,
      load() {
        if (this.data) return this.data;
        try { this.data = JSON.parse(localStorage.getItem(this.key)) || {}; }
        catch (e) { this.data = {}; }
        this.data.answers = this.data.answers || {};
        this.data.visited = this.data.visited || {};
        return this.data;
      },
      persist() { try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e) {} },
      // merge 保存：答错置 wrongOnce 标记并永久保留（答对也不清除），供错题本回溯
      saveAnswer(exId, payload) {
        const d = this.load();
        d.answers[exId] = Object.assign(d.answers[exId] || {}, payload);
        if (payload.correct === false) d.answers[exId].wrongOnce = true;
        this.persist();
      },
      getAnswer(exId) { return this.load().answers[exId] || null; },
      correctCount() { return Object.values(this.load().answers).filter(a => a && a.correct).length; },
      markVisited(chKey) { this.load().visited[chKey] = true; this.persist(); },
      setLast(route) { this.load().last = route; this.persist(); },
      getLast() { return this.load().last; }
    };
  }

  /* ---------- Pathway 装配 ---------- */
  function makePathway(cfg) {
    const flat = [], chMap = {}, exMap = {};
    cfg.divisions.forEach((d, di) => d.chapters.forEach((c, ci) => {
      flat.push({ div: d, divIdx: di, ch: c, chIdx: ci, no: (di + 1) + '.' + (ci + 1), pw: null });
    }));
    const pw = Object.assign({}, cfg, {
      flat: flat,
      chMap: chMap,
      exMap: exMap,
      store: createStore(cfg.storageKey)
    });
    flat.forEach(f => {
      f.pw = pw;
      chMap[f.div.id + '/' + f.ch.id] = f;
      (f.ch.exercises || []).forEach(ex => { exMap[ex.id] = { ex: ex, f: f }; });
    });
    return pw;
  }

  const MATH = makePathway({
    id: 'math',
    divisions: window.COURSE_DIVISIONS || [],
    storageKey: 'mp-progress-v1',
    siteTitle: '从函数到分析 · 数学进阶之路',
    brand: '从函数到分析',
    brandSig: '∫',
    brandSub: 'HIGHSCHOOL → CALCULUS → ANALYSIS',
    heroEyebrow: 'Princeton-Inspired Math Pathway'
  });

  const PHYS = makePathway({
    id: 'physics',
    divisions: window.PHYSICS_DIVISIONS || [],
    storageKey: 'mp-progress-phy-v1',
    siteTitle: '从运动到量子 · 物理进阶之路',
    brand: '从运动到量子',
    brandSig: 'Φ',
    brandSub: 'MECHANICS → EM → WAVES → QUANTUM',
    heroEyebrow: 'Princeton-Inspired Physics Pathway'
  });

  const PATHWAYS = { math: MATH, physics: PHYS };
  let ACTIVE = MATH;

  /* ---------- 路由助手 ---------- */
  function chapterKey(f) { return f.div.id + '/' + f.ch.id; }
  function homeHref(pw) { return pw.id === 'math' ? '#/' : '#/phy'; }
  function chHref(pw, f) { return (pw.id === 'math' ? '#/ch/' : '#/phy/ch/') + chapterKey(f); }
  function wbHref(pw) { return pw.id === 'math' ? '#/wrongbook' : '#/phy/wrongbook'; }

  function exStats(pw, ch) {
    let total = (ch.exercises || []).length, correct = 0, answered = 0;
    for (const ex of (ch.exercises || [])) {
      const a = pw.store.getAnswer(ex.id);
      if (a) { answered++; if (a.correct) correct++; }
    }
    return { total, answered, correct };
  }

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------- 侧边栏 ---------- */
  function buildSidebar(pw) {
    pw = pw || ACTIVE;
    const sb = $('#sidebar');
    sb.innerHTML = '';
    const brand = document.createElement('div');
    brand.className = 'side-brand';
    brand.innerHTML = '<a class="brand-mark" href="' + homeHref(pw) + '"><span class="sig">' + pw.brandSig +
      '</span><span>' + pw.brand + '</span></a>' +
      '<div class="brand-sub">' + pw.brandSub + '</div>';
    sb.appendChild(brand);

    // pathway 切换
    const tabs = document.createElement('div');
    tabs.className = 'pathway-tabs';
    tabs.innerHTML = '<a class="pathway-tab' + (pw.id === 'math' ? ' on' : '') + '" href="#/">∑ 数学</a>' +
      '<a class="pathway-tab' + (pw.id === 'physics' ? ' on' : '') + '" href="#/phy">Φ 物理</a>';
    sb.appendChild(tabs);

    const nav = document.createElement('nav');
    nav.className = 'side-nav';
    pw.divisions.forEach((d, di) => {
      const wrap = document.createElement('div');
      wrap.className = 'division';
      wrap.style.setProperty('--div-c', d.color);
      let visited = 0;
      d.chapters.forEach(c => { if (pw.store.load().visited[d.id + '/' + c.id]) visited++; });
      const head = document.createElement('div');
      head.className = 'div-head';
      head.innerHTML = '<span class="div-num">' + d.roman + '</span><span class="div-title">' + d.shortName +
        '</span><span class="div-prog">' + visited + '/' + d.chapters.length + '</span>';
      head.addEventListener('click', () => {
        const first = pw.flat.find(f => f.div.id === d.id);
        if (first) location.hash = chHref(pw, first);
      });
      wrap.appendChild(head);
      const ul = document.createElement('div');
      ul.className = 'chapters';
      d.chapters.forEach((c, ci) => {
        const st = exStats(pw, c);
        const a = document.createElement('a');
        a.className = 'ch-link';
        a.href = chHref(pw, pw.chMap[d.id + '/' + c.id]);
        const dot = st.total > 0 && st.correct === st.total ? ' done' : (st.answered > 0 ? ' partial' : '');
        a.innerHTML = '<span class="ch-no">' + (di + 1) + '.' + (ci + 1) + '</span>' +
          '<span>' + c.title + '</span><span class="ch-dot' + dot + '"></span>';
        a.dataset.route = d.id + '/' + c.id;
        ul.appendChild(a);
      });
      wrap.appendChild(ul);
      nav.appendChild(wrap);
    });
    sb.appendChild(nav);

    // 工具区：错题本入口（含待攻克数徽标）
    const wbN = wbEntries(pw).filter(e => e.pending).length;
    const tools = document.createElement('div');
    tools.className = 'side-tools';
    tools.innerHTML = '<a href="' + wbHref(pw) + '" class="wb-tool-link' + (location.hash === wbHref(pw) ? ' active' : '') + '">' +
      '<span class="wb-tool-ico">✎</span><span>错题本 · 复习</span>' +
      '<span class="wb-tool-badge' + (wbN ? '' : ' zero') + '">' + wbN + '</span></a>';
    sb.appendChild(tools);

    const foot = document.createElement('div');
    foot.className = 'side-foot';
    if (pw.id === 'physics') {
      foot.innerHTML = '课程体系参考 <a href="https://phy.princeton.edu/academics/undergraduate-program" target="_blank" rel="noopener">普林斯顿物理系</a> 本科课程序列<br>另一条路线：<a href="#/">数学 pathway · 从函数到分析 →</a>';
    } else {
      foot.innerHTML = '课程体系参考 <a href="https://www.math.princeton.edu/undergraduate/placement/lower-division" target="_blank" rel="noopener">普林斯顿数学系</a> 本科课程序列<br>分析部分基于 <a href="https://blogs.princeton.edu/mathclub/guide/courses/analysis/" target="_blank" rel="noopener">Stein &amp; Shakarchi</a>《普林斯顿分析讲义》<br>另一条路线：<a href="#/phy">物理 pathway · 从运动到量子 →</a>';
    }
    sb.appendChild(foot);
  }

  function updateSidebarActive(pw) {
    pw = pw || ACTIVE;
    const prefix = pw.id === 'math' ? '#/ch/' : '#/phy/ch/';
    const route = location.hash.indexOf(prefix) === 0 ? location.hash.slice(prefix.length) : '';
    $$('.side-nav .ch-link').forEach(a => {
      a.classList.toggle('active', a.dataset.route === route);
    });
  }

  /* ---------- 首页 ---------- */
  function renderHome(pw) {
    pw = pw || MATH;
    if (pw.id === 'physics') { renderPhysicsHome(pw); return; }
    const main = $('#main');
    document.documentElement.style.setProperty('--div-c', 'var(--accent)');
    document.title = MATH.siteTitle;

    let totalCh = MATH.flat.length, totalEx = 0, totalViz = 0;
    MATH.flat.forEach(f => {
      totalEx += (f.ch.exercises || []).length;
      (f.ch.sections || []).forEach(s => { if (s.type === 'viz') totalViz++; });
    });
    const done = MATH.store.correctCount();
    const last = lastChapter(MATH);
    const resume = last ? chHref(MATH, last) : chHref(MATH, MATH.flat[0]);

    const cont = document.createElement('div');
    cont.className = 'content-col';
    cont.innerHTML =
      '<div class="hero">' +
      '<div class="hero-eyebrow">Princeton-Inspired Math Pathway</div>' +
      '<h1>从<span class="hl">函数</span>出发，<br>抵达<span class="hl">分析</span>的彼岸。</h1>' +
      '<p class="hero-sub">一条从高中数学通往微积分、再通往严格数学分析的完整进阶之路。课程结构参考普林斯顿大学数学系本科培养体系（MAT 100 → 103 → 104 → 201 → 215 → Stein 分析四部曲），全程以交互式图像为舟，以练习与讲解为桨。</p>' +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="' + resume + '">' + (last ? '继续学习' : '开始学习') + ' →</a>' +
      '<a class="btn btn-ghost" href="#roadmap">查看学习路线</a>' +
      '<a class="btn btn-ghost" href="#/wrongbook">✎ 错题本' + (wbEntries(MATH).filter(e => e.pending).length ? ' <span class="wb-hero-n">' + wbEntries(MATH).filter(e => e.pending).length + '</span>' : '') + '</a>' +
      '<a class="btn btn-ghost" href="#/phy">Φ 物理 pathway</a>' +
      '</div>' +
      '<div class="hero-stats">' +
      '<div class="stat"><div class="stat-n">' + totalCh + '</div><div class="stat-l">进阶章节</div></div>' +
      '<div class="stat"><div class="stat-n">' + totalViz + '</div><div class="stat-l">交互实验室</div></div>' +
      '<div class="stat"><div class="stat-n">' + totalEx + '</div><div class="stat-l">配套练习</div></div>' +
      '<div class="stat"><div class="stat-n"><em>' + done + '</em>/' + totalEx + '</div><div class="stat-l">已完成</div></div>' +
      '</div></div>' +

      '<div class="roadmap-sec" id="roadmap"><div class="sec-eyebrow">Roadmap</div>' +
      '<h2 class="sec-title">四部 · 廿章 · 一条主线</h2>' +
      '<p class="sec-desc">每一部对应普林斯顿课程序列的一个阶段。图形化实验室贯穿始终：先建立直觉，再落到计算，最后升华为严格证明。</p>' +
      '<div class="roadmap"></div></div>' +

      '<div class="roadmap-sec"><div class="sec-eyebrow">Curriculum Map</div>' +
      '<h2 class="sec-title">与普林斯顿课程的对位</h2>' +
      '<p class="sec-desc">普林斯顿数学系的本科路径：标准计算序列 103–104–201–202 强调具体计算；证明序列 215 起用 Rudin《数学分析原理》；高年级核心即著名的「Stein 四部曲」。</p>' +
      '<div class="pu-map"></div></div>' +

      '<div class="home-note"><b>如何使用本站：</b>每章先读「概念」建立直觉 → 进入「实验室」动手拖动滑块 → 做「练习」并展开「讲解」逐行核对 → 记住章末要点。进度自动保存在本地浏览器中。</div>' +

      '<div class="home-footer"><b>参考资料：</b><br>' +
      '· Princeton Mathematics — <a href="https://www.princeton.edu/academics/area-of-study/mathematics" target="_blank" rel="noopener">Undergraduate Curriculum (MAT 103/104/201…)</a><br>' +
      '· Princeton Math Department — <a href="https://www.math.princeton.edu/undergraduate/placement/lower-division" target="_blank" rel="noopener">Overview of Lower Division Courses</a> / <a href="https://www.math.princeton.edu/undergraduate/placement/sequences" target="_blank" rel="noopener">Standard Math Sequences</a><br>' +
      '· Princeton Math Club — <a href="https://blogs.princeton.edu/mathclub/guide/courses/analysis/" target="_blank" rel="noopener">Analysis Guide: the Stein Sequence</a><br>' +
      '· Elias M. Stein &amp; Rami Shakarchi, <i>Princeton Lectures in Analysis I–IV</i>, Princeton University Press<br>' +
      '· Walter Rudin, <i>Principles of Mathematical Analysis</i>（普林斯顿 MAT 215 教材）<br>' +
      '本站为教学演示项目，内容为基于上述体系的原创编写。</div>';

    main.innerHTML = '';
    main.appendChild(cont);
    buildRoadmap(cont, MATH);
    buildPuMap(cont, [
      ['MAT 100', '预备微积分', '函数与图像、指数对数三角、数列与不等式', 'foundation'],      ['MAT 103', '微积分 I', '极限与连续、导数及其应用、微积分基本定理', 'calculus'],
      ['MAT 104', '微积分 II', '积分技巧、级数与泰勒展开、旋转体与弧长', 'calculus'],
      ['MAT 201', '多变量微积分', '偏导数、梯度、二重积分', 'calculus'],
      ['MAT 215', '荣誉分析（Rudin 前 8 章）', '实数系、拓扑、序列、连续、一致收敛、黎曼积分', 'analysis'],
      ['MAT 325/335', 'Stein I/II：傅里叶 · 复分析', '傅里叶级数、全纯函数、柯西定理、留数', 'stein'],
      ['MAT 425/520', 'Stein III/IV：实分析 · 泛函', '测度论、勒贝格积分、Hilbert 空间、算子', 'stein']
    ], MATH);
    MiniTeX.typeset(cont);
  }

  function renderPhysicsHome(pw) {
    const main = $('#main');
    document.documentElement.style.setProperty('--div-c', 'var(--accent)');
    document.title = pw.siteTitle;

    let totalCh = pw.flat.length, totalEx = 0, totalViz = 0;
    pw.flat.forEach(f => {
      totalEx += (f.ch.exercises || []).length;
      (f.ch.sections || []).forEach(s => { if (s.type === 'viz') totalViz++; });
    });
    const done = pw.store.correctCount();
    const last = lastChapter(pw);
    const resume = last ? chHref(pw, last) : chHref(pw, pw.flat[0]);

    const cont = document.createElement('div');
    cont.className = 'content-col';
    cont.innerHTML =
      '<div class="hero">' +
      '<div class="hero-eyebrow">' + pw.heroEyebrow + '</div>' +
      '<h1>从<span class="hl">运动</span>出发，<br>抵达<span class="hl">量子</span>的世界。</h1>' +
      '<p class="hero-sub">一条从力学、电磁学到振动与热、再到相对论与量子力学的完整进阶之路。课程结构参考普林斯顿大学物理系本科培养体系（PHY 103 → 104 → 203/205 → 208 → 305），每个概念都配一个可以亲手拖动的 Canvas 实验室。</p>' +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="' + resume + '">' + (last ? '继续学习' : '开始学习') + ' →</a>' +
      '<a class="btn btn-ghost" href="#phy-roadmap">查看学习路线</a>' +
      '<a class="btn btn-ghost" href="#/phy/wrongbook">✎ 错题本' + (wbEntries(PHYS).filter(e => e.pending).length ? ' <span class="wb-hero-n">' + wbEntries(PHYS).filter(e => e.pending).length + '</span>' : '') + '</a>' +
      '<a class="btn btn-ghost" href="#/">∑ 数学 pathway</a>' +
      '</div>' +
      '<div class="hero-stats">' +
      '<div class="stat"><div class="stat-n">' + totalCh + '</div><div class="stat-l">进阶章节</div></div>' +
      '<div class="stat"><div class="stat-n">' + totalViz + '</div><div class="stat-l">物理实验室</div></div>' +
      '<div class="stat"><div class="stat-n">' + totalEx + '</div><div class="stat-l">配套练习</div></div>' +
      '<div class="stat"><div class="stat-n"><em>' + done + '</em>/' + totalEx + '</div><div class="stat-l">已完成</div></div>' +
      '</div></div>' +

      '<div class="roadmap-sec" id="phy-roadmap"><div class="sec-eyebrow">Roadmap</div>' +
      '<h2 class="sec-title">四部 · 十二章 · 一条物理主线</h2>' +
      '<p class="sec-desc">力学建立运动与守恒的语言；电磁学引入场；振动与热学把个体推广到多体；近代物理则在极限处重建时空与测量。</p>' +
      '<div class="roadmap"></div></div>' +

      '<div class="roadmap-sec"><div class="sec-eyebrow">Curriculum Map</div>' +
      '<h2 class="sec-title">与普林斯顿物理课程的对位</h2>' +
      '<p class="sec-desc">普林斯顿物理系的本科路径：103/104 建立力学与电磁学基础，203/205 用数学方法处理经典力学与波动，208 起进入量子世界，301/305 深入热物理与量子理论。</p>' +
      '<div class="pu-map"></div></div>' +

      '<div class="home-note"><b>如何使用本站：</b>每章先读「概念」建立物理图像 → 进入「实验室」拖动参数看数值与图形如何同步变化 → 做「练习」并展开「讲解」核对每一步 → 记住章末要点。数学 pathway 与物理 pathway 的进度分别记录、互不干扰。</div>' +

      '<div class="home-footer"><b>参考资料：</b><br>' +
      '· Princeton Physics — <a href="https://phy.princeton.edu/academics/undergraduate-program" target="_blank" rel="noopener">Undergraduate Program</a> / <a href="https://phy.princeton.edu/academics/undergraduate-program/courses" target="_blank" rel="noopener">Course Listings (PHY 103/104/203/205/208…)</a><br>' +
      '· David Halliday, Robert Resnick &amp; Jearl Walker, <i>Fundamentals of Physics</i><br>' +
      '· Richard Feynman, <i>The Feynman Lectures on Physics</i><br>' +
      '· David J. Griffiths, <i>Introduction to Electrodynamics</i> / <i>Introduction to Quantum Mechanics</i><br>' +
      '本站为教学演示项目，内容为基于上述体系的原创编写。</div>';

    main.innerHTML = '';
    main.appendChild(cont);
    buildRoadmap(cont, PHYS);
    buildPuMap(cont, [
      ['PHY 103', '力学', '运动学、牛顿定律、能量与动量守恒', 'mechanics'],
      ['PHY 104', '电磁学', '静电与场、电路、磁场与电磁感应', 'em'],
      ['PHY 203/205', '经典力学与波动', '简谐振动、波与叠加、驻波', 'waves'],
      ['PHY 301', '热物理', '理想气体、热力学定律、熵', 'waves'],
      ['PHY 208', '量子力学导论', '相对论、光子与光电效应、能级', 'modern'],
      ['PHY 305', '量子理论', '波函数、势阱、不确定性原理', 'modern']
    ], PHYS);
    MiniTeX.typeset(cont);
  }

  function lastChapter(pw) {
    const last = pw.store.getLast();
    if (!last) return null;
    const key = String(last).replace(/^(math|physics)\//, '');
    return pw.chMap[key] || null;
  }

  function buildRoadmap(cont, pw) {
    const rm = $('.roadmap', cont);
    pw.divisions.forEach(d => {
      const exN = d.chapters.reduce((s, c) => s + (c.exercises || []).length, 0);
      const first = pw.flat.find(f => f.div.id === d.id);
      const card = document.createElement('a');
      card.className = 'stage-card';
      card.style.setProperty('--div-c', d.color);
      card.href = chHref(pw, first);
      card.innerHTML = '<div class="stage-roman">第 ' + d.roman + ' 部</div>' +
        '<div class="stage-name">' + d.title.replace(' · ', '<br>') + '</div>' +
        '<div class="stage-pu">' + d.princeton + '</div>' +
        '<div class="stage-desc">' + d.desc + '</div>' +
        '<div class="stage-chips">' + d.chapters.map(c => '<span class="chip">' + c.title + '</span>').join('') + '</div>' +
        '<div class="stage-meta"><span>' + d.chapters.length + ' 章</span><span>' + exN + ' 练习</span></div>';
      rm.appendChild(card);
    });
  }

  function buildPuMap(cont, rows, pw) {
    pw = pw || ACTIVE || MATH;
    const puMap = $('.pu-map', cont);
    rows.forEach(r => {
      const div = pw.divisions.find(d => d.id === r[3]);
      const row = document.createElement('div');
      row.className = 'pu-map-row';
      if (div) row.style.setProperty('--div-c', div.color);
      row.innerHTML = '<div class="pu-code">' + r[0] + '</div><div class="pu-name">' + r[1] + '</div><div class="pu-topics">' + r[2] + '</div>';
      puMap.appendChild(row);
    });
  }

  /* ---------- 练习引擎 ---------- */
  function renderExercise(ex, f, onChange) {
    const store = f.pw.store;
    const card = document.createElement('div');
    card.className = 'ex-card';
    card.dataset.exid = ex.id;
    const stars = '★'.repeat(ex.diff || 1) + '<span style="color:var(--line-strong)">' + '★'.repeat(3 - (ex.diff || 1)) + '</span>';
    let html = '<div class="ex-q-head"><span class="ex-no">练习 ' + ex.id.toUpperCase() + '</span><span class="ex-diff">' + stars + '</span></div>' +
      '<div class="ex-q">' + ex.question + '</div>';

    if (ex.type === 'choice') {
      html += '<div class="ex-options">';
      ex.options.forEach((o, i) => {
        html += '<button class="ex-opt" data-i="' + i + '"><span class="opt-letter">' + 'ABCD'[i] + '</span><span>' + o + '</span></button>';
      });
      html += '</div>';
    } else {
      html += '<div class="ex-numeric-row"><input type="text" inputmode="decimal" placeholder="输入数值…" aria-label="答案"><span class="muted" style="font-size:13px">' + (ex.unit || '') + '</span></div>';
    }
    html += '<div class="ex-actions">' +
      '<button class="ex-btn ex-btn-check">检查答案</button>' +
      '<button class="ex-btn ex-btn-solu">显示讲解</button></div>' +
      '<div class="ex-feedback"></div>' +
      '<div class="ex-solution"><div class="solu-title">习题讲解</div><div class="solu-body">' + ex.solution + '</div></div>';
    card.innerHTML = html;

    // 状态恢复
    const saved = store.getAnswer(ex.id);
    const fb = $('.ex-feedback', card);
    const soluBtn = $('.ex-btn-solu', card);
    const solu = $('.ex-solution', card);
    soluBtn.addEventListener('click', () => {
      solu.classList.toggle('show');
      soluBtn.textContent = solu.classList.contains('show') ? '收起讲解' : '显示讲解';
    });

    function applyFeedback(ok, msg) {
      card.classList.remove('correct', 'wrong', 'revealed');
      card.classList.add(ok ? 'correct' : 'wrong');
      if (!ok) card.classList.add('revealed');
      fb.className = 'ex-feedback show ' + (ok ? 'ok' : 'bad');
      fb.innerHTML = msg;
    }

    if (ex.type === 'choice') {
      const opts = $$('.ex-opt', card);
      let picked = saved ? saved.picked : -1;
      opts.forEach(btn => {
        btn.addEventListener('click', () => {
          if (card.classList.contains('correct')) return;
          picked = +btn.dataset.i;
          opts.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      });
      if (saved && saved.picked >= 0) {
        opts[saved.picked].classList.add('selected');
        applyFeedback(saved.correct, saved.correct ? '回答正确！' : '再想想——可展开讲解对照思路。');
      }
      $('.ex-btn-check', card).addEventListener('click', () => {
        if (picked < 0) { toast('请先选择一个选项'); return; }
        const ok = picked === ex.answer;
        store.saveAnswer(ex.id, { picked, correct: ok });
        if (onChange) onChange(ok);
        applyFeedback(ok, ok ? '回答正确！' : '不正确——正确答案是 <b>' + 'ABCD'[ex.answer] + '</b>。展开讲解看看差在哪一步。');
        if (ok) { buildSidebar(f.pw); updateSidebarActive(f.pw); toast('✓ 已答对 ' + store.correctCount() + ' 题'); }
      });
    } else {
      const input = $('input', card);
      if (saved && saved.value != null) {
        input.value = saved.value;
        applyFeedback(saved.correct, saved.correct ? '回答正确！' : '再想想——可展开讲解对照思路。');
      }
      input.addEventListener('keydown', e => { if (e.key === 'Enter') $('.ex-btn-check', card).click(); });
      $('.ex-btn-check', card).addEventListener('click', () => {
        const raw = input.value.trim();
        if (/[\/÷]/.test(raw)) { toast('请输入小数形式（例如 0.5），不支持分数'); return; }
        const v = parseFloat(raw.replace(/，/g, ',').replace(/[^\d.eE+-]/g, ''));
        if (isNaN(v)) { toast('请输入数值'); return; }
        const tol = ex.tolerance != null ? ex.tolerance : 0.001;
        const ok = Math.abs(v - ex.answer) <= tol;
        store.saveAnswer(ex.id, { value: v, correct: ok });
        if (onChange) onChange(ok);
        applyFeedback(ok, ok ? '回答正确！' : '数值不对——正确值约为 <b>' + ex.answer + '</b>。展开讲解看看差在哪一步。');
        if (ok) { buildSidebar(f.pw); updateSidebarActive(f.pw); toast('✓ 已答对 ' + store.correctCount() + ' 题'); }
      });
    }
    return card;
  }

  /* ---------- 错题本 ---------- */
  let wbFilter = { math: 'all', physics: 'all' }; // all | pending | conquered

  function wbEntries(pw) {
    const ans = pw.store.load().answers, list = [];
    Object.keys(ans).forEach(id => {
      const a = ans[id], hit = pw.exMap[id];
      if (!hit || !a) return;
      const wrongOnce = a.wrongOnce === true;
      const pending = a.correct !== true; // 当前仍未答对（含旧数据无标记的直接错答）
      if (!wrongOnce && !pending) return;
      list.push({ ex: hit.ex, f: hit.f, pending: pending });
    });
    list.sort((x, y) => (x.f.divIdx - y.f.divIdx) || (x.f.chIdx - y.f.chIdx) || x.ex.id.localeCompare(y.ex.id));
    return list;
  }

  function renderWrongbook(pw) {
    pw = pw || MATH;
    const main = $('#main');
    document.documentElement.style.setProperty('--div-c', 'var(--accent)');
    document.title = '错题本 · ' + pw.brand;
    const filter = wbFilter[pw.id];
    const list = wbEntries(pw);
    const pendingN = list.filter(e => e.pending).length;
    const conqueredN = list.length - pendingN;
    const isPhy = pw.id === 'physics';

    const cont = document.createElement('div');
    cont.className = 'content-col wb-page';
    cont.innerHTML =
      '<div class="chapter-hero"><div class="crumbs"><a href="' + homeHref(pw) + '">首页</a><span class="sep">/</span><span>错题本</span></div>' +
      '<div class="pu-badge">◈ Review · 复习</div>' +
      '<h1><span class="ch-index">✎</span>错题本</h1>' +
      '<p class="ch-intro">' + (isPhy
        ? '物理 pathway 中所有曾经答错的练习都收录在此。重做时留意单位与数量级——物理题的一半错误来自单位换算。'
        : '所有曾经答错的练习都收录在此。在这里重做，直到每道题都能独立做对——「待攻克」变成「已攻克」，就是复习的全部意义。') +
      '</p>' +
      '<div class="ch-watermark">✎</div></div>' +

      '<div class="wb-stats">' +
      '<div class="wb-stat bad"><div class="wb-stat-n" id="wb-pending-n">' + pendingN + '</div><div class="wb-stat-l">待攻克</div></div>' +
      '<div class="wb-stat ok"><div class="wb-stat-n" id="wb-conquered-n">' + conqueredN + '</div><div class="wb-stat-l">已攻克</div></div>' +
      '<div class="wb-tabs">' +
      '<button class="wb-tab' + (filter === 'all' ? ' on' : '') + '" data-f="all">全部 ' + list.length + '</button>' +
      '<button class="wb-tab' + (filter === 'pending' ? ' on' : '') + '" data-f="pending">待攻克 ' + pendingN + '</button>' +
      '<button class="wb-tab' + (filter === 'conquered' ? ' on' : '') + '" data-f="conquered">已攻克 ' + conqueredN + '</button>' +
      '</div></div>';

    const body = document.createElement('div');
    body.className = 'wb-list';
    if (!list.length) {
      body.innerHTML = '<div class="wb-empty"><div class="wb-empty-icon">✓</div>' +
        '<div class="wb-empty-title">还没有错题记录</div>' +
        '<div class="wb-empty-sub">做错的练习会自动收进错题本。现在就去「<a href="' + homeHref(pw) + '">' + (isPhy ? '物理学习路线' : '学习路线') + '</a>」里开始练习吧。</div></div>';
    } else {
      const shown = list.filter(e => filter === 'all' || (filter === 'pending') === e.pending);
      if (!shown.length) {
        body.innerHTML = '<div class="wb-empty"><div class="wb-empty-icon">✓</div><div class="wb-empty-title">该分类下暂无题目</div></div>';
      }
      let lastDiv = null, wrap = null;
      shown.forEach(e => {
        if (e.f.div.id !== lastDiv) {
          lastDiv = e.f.div.id;
          const gh = document.createElement('div');
          gh.className = 'wb-group-head';
          gh.style.setProperty('--div-c', e.f.div.color);
          gh.innerHTML = '<span class="wb-group-roman">' + e.f.div.roman + '</span>' + e.f.div.title;
          body.appendChild(gh);
          wrap = document.createElement('div');
          wrap.className = 'wb-group';
          body.appendChild(wrap);
        }
        const item = document.createElement('div');
        item.className = 'wb-item';
        item.dataset.exid = e.ex.id;
        item.innerHTML = '<div class="wb-meta">' +
          '<a class="wb-src" href="' + chHref(pw, e.f) + '">' + e.f.no + ' ' + e.f.ch.title + ' ↗</a>' +
          '<span class="wb-badge' + (e.pending ? ' pending' : ' ok') + '">' + (e.pending ? '✗ 待攻克' : '✓ 已攻克') + '</span>' +
          '</div>';
        const onAns = function (ok) {
          if (!ok) return;
          const b = item.querySelector('.wb-badge');
          if (b) { b.className = 'wb-badge ok'; b.textContent = '✓ 已攻克'; }
          const left = wbEntries(pw).filter(x => x.pending).length;
          const tot = wbEntries(pw).length;
          const pn = document.getElementById('wb-pending-n'), cn = document.getElementById('wb-conquered-n');
          if (pn) pn.textContent = left;
          if (cn) cn.textContent = tot - left;
        };
        item.appendChild(renderExercise(e.ex, e.f, onAns));
        wrap.appendChild(item);
      });
    }
    cont.appendChild(body);

    main.innerHTML = '';
    main.appendChild(cont);
    MiniTeX.typeset(cont);

    $$('.wb-tab', cont).forEach(btn => btn.addEventListener('click', () => {
      wbFilter[pw.id] = btn.dataset.f;
      renderWrongbook(pw);
    }));
    window.scrollTo({ top: 0 });
  }

  /* ---------- 章节页 ---------- */
  const BLOCK_LABEL = { text: '导读', definition: '定义', theorem: '定理', example: '例题', note: '注记', proof: '证明' };

  function renderChapter(f) {
    const pw = f.pw;
    const main = $('#main');
    document.documentElement.style.setProperty('--div-c', f.div.color);
    document.title = f.ch.title + ' · ' + pw.brand;
    pw.store.markVisited(chapterKey(f));
    pw.store.setLast(pw.id + '/' + chapterKey(f));

    const cont = document.createElement('div');
    cont.className = 'content-col';

    const hero = document.createElement('div');
    hero.className = 'chapter-hero';
    hero.innerHTML =
      '<div class="crumbs"><a href="' + homeHref(pw) + '">首页</a><span class="sep">/</span><span>' + f.div.title + '</span><span class="sep">/</span><span>' + f.ch.title + '</span></div>' +
      '<div class="pu-badge">◈ ' + (f.ch.princeton || f.div.princeton) + '</div>' +
      '<h1><span class="ch-index">' + f.no + '</span>' + f.ch.title + '</h1>' +
      '<p class="ch-intro">' + f.ch.intro + '</p>' +
      '<div class="ch-watermark">' + f.div.roman + '</div>';
    cont.appendChild(hero);

    let exMount = null;
    (f.ch.sections || []).forEach(sec => {
      if (sec.type === 'viz') {
        const holder = document.createElement('div');
        holder.dataset.viz = sec.id;
        cont.appendChild(holder);
      } else if (sec.type === 'exercises') {
        const head = document.createElement('div');
        head.className = 'ex-sec-head';
        const st = exStats(pw, f.ch);
        head.innerHTML = '<h2>练习 · 学以致用</h2><span class="ex-progress-text">' + st.correct + ' / ' + st.total + ' 已答对</span>';
        cont.appendChild(head);
        const wrap = document.createElement('div');
        wrap.dataset.exercises = '1';
        cont.appendChild(wrap);
        exMount = wrap;
      } else {
        const block = document.createElement('div');
        block.className = 'block ' + sec.type;
        block.innerHTML = (sec.pu ? '<span class="tag-pu">' + sec.pu + '</span>' : '') +
          '<span class="block-label">' + (BLOCK_LABEL[sec.type] || '内容') + '</span>' +
          '<h3>' + sec.title + '</h3>' +
          '<div class="block-body">' + sec.body + '</div>';
        cont.appendChild(block);
      }
    });

    // 章末要点
    if (f.ch.keyPoints && f.ch.keyPoints.length) {
      const kp = document.createElement('div');
      kp.className = 'keypoints';
      kp.innerHTML = '<h3>◈ 本章要点</h3><ul>' + f.ch.keyPoints.map(k => '<li>' + k + '</li>').join('') + '</ul>';
      cont.appendChild(kp);
    }

    // 上一章 / 下一章
    const idx = pw.flat.indexOf(f);
    const nav = document.createElement('div');
    nav.className = 'ch-nav';
    if (idx > 0) {
      const p = pw.flat[idx - 1];
      nav.innerHTML += '<a href="' + chHref(pw, p) + '"><span class="nav-dir">← 上一章</span><span class="nav-title">' + p.no + ' ' + p.ch.title + '</span></a>';
    }
    if (idx < pw.flat.length - 1) {
      const n = pw.flat[idx + 1];
      nav.innerHTML += '<a class="next" href="' + chHref(pw, n) + '"><span class="nav-dir">下一章 →</span><span class="nav-title">' + n.no + ' ' + n.ch.title + '</span></a>';
    }
    cont.appendChild(nav);

    main.innerHTML = '';
    main.appendChild(cont);
    MiniTeX.typeset(cont);

    // 挂载可视化（在 typeset 之后，避免重复扫描）
    $$('[data-viz]', cont).forEach(h => VIZ.mount(h, h.dataset.viz));

    // 挂载练习
    if (exMount) {
      (f.ch.exercises || []).forEach(ex => exMount.appendChild(renderExercise(ex, f)));
      MiniTeX.typeset(exMount);
    }

    window.scrollTo({ top: 0 });
  }

  /* ---------- 路由 ---------- */
  function route() {
    const hash = location.hash || '#/';
    // 页内锚点（如 #roadmap、#phy-roadmap）：只滚动，不重新渲染
    if (hash.length > 1 && hash.charAt(1) !== '/' && document.querySelector('#main .content-col')) {
      const anchor = document.getElementById(hash.slice(1));
      if (anchor) { anchor.scrollIntoView({ behavior: 'smooth' }); return; }
    }
    VIZ.teardown();
    let pw = MATH, f = null, page = 'home', m;

    if ((m = hash.match(/^#\/phy\/ch\/([\w-]+)\/([\w-]+)$/)) && PHYS.chMap[m[1] + '/' + m[2]]) {
      pw = PHYS; f = PHYS.chMap[m[1] + '/' + m[2]]; page = 'chapter';
    } else if (hash === '#/phy/wrongbook') {
      pw = PHYS; page = 'wrongbook';
    } else if (hash === '#/phy' || hash === '#/phy/') {
      pw = PHYS; page = 'home';
    } else if ((m = hash.match(/^#\/ch\/([\w-]+)\/([\w-]+)$/)) && MATH.chMap[m[1] + '/' + m[2]]) {
      pw = MATH; f = MATH.chMap[m[1] + '/' + m[2]]; page = 'chapter';
    } else if (hash === '#/wrongbook') {
      pw = MATH; page = 'wrongbook';
    }

    ACTIVE = pw;
    if (page === 'chapter') renderChapter(f);
    else if (page === 'wrongbook') renderWrongbook(pw);
    else renderHome(pw);

    buildSidebar(pw);
    updateSidebarActive(pw);
    setSidebar(false);
  }

  window.addEventListener('hashchange', route);

  /* ---------- 侧栏抽屉开关（移动端） ---------- */
  const sideEl = $('#sidebar');
  const sideToggle = $('#sidebar-toggle');
  const sideBackdrop = $('#sidebar-backdrop');
  function setSidebar(open) {
    sideEl.classList.toggle('open', open);
    sideBackdrop.classList.toggle('show', open);
    document.body.classList.toggle('drawer-open', open);
    sideToggle.textContent = open ? '✕' : '☰';
    sideToggle.setAttribute('aria-label', open ? '关闭目录' : '打开目录');
  }
  sideToggle.addEventListener('click', () => setSidebar(!sideEl.classList.contains('open')));
  sideBackdrop.addEventListener('click', () => setSidebar(false));

  // 初始化
  buildSidebar(MATH);
  route();
})();
