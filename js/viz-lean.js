/* ============================================================
   Viz-Lean — Lean 4 教学可视化组件（全部离线、预置数据）
   leanProof        证明状态回放（预置脚本，非实时执行）
   typeUniverse     类型宇宙示意
   curryLab         柯里化与部分应用
   inductionDominoes 归纳法多米诺
   依赖: viz-core.js（VIZ.register / VIZ.Plot）、lean-syntax.js
   ============================================================ */
(function () {
  'use strict';

  const C = VIZ.COLORS;
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
  const esc = s => String(s).replace(/[&<>]/g, c => ESC[c]);
  function hl(root) { if (window.LeanSyntax) window.LeanSyntax.highlight(root); }

  /* ============================================================
     证明脚本数据
     每个 step 都对应 Lean 4 中一次真实的策略执行结果；
     这里只是把结果预先写下来，逐帧回放，不调用编译器。
     ============================================================ */
  const DEMOS = {
    introExact: {
      key: 'introExact',
      name: '例 1 · exact 精确匹配',
      code: [
        'example (p q : Prop) (hp : p) (hpq : p → q) : q := by',
        '  exact hpq hp'
      ],
      steps: [
        {
          line: -1,
          goals: [{ ctx: ['p q : Prop', 'hp : p', 'hpq : p → q'], goal: 'q' }],
          note: '<span class="lp-act">初始目标</span>要证的是 <code class="lean-inline">q</code>。上下文里已有 <code class="lean-inline">hp : p</code> 与 <code class="lean-inline">hpq : p → q</code>。'
        },
        {
          line: 1,
          goals: [],
          note: '<span class="lp-act">exact hpq hp</span><code class="lean-inline">hpq hp</code> 的类型正是 <code class="lean-inline">q</code>，与目标完全一致，目标被关闭。这是项模式（term mode）最直接的一步。'
        }
      ]
    },

    applyIntro: {
      key: 'applyIntro',
      name: '例 2 · apply 反向推理',
      code: [
        'example (p q : Prop) (hp : p) (hpq : p → q) : q := by',
        '  apply hpq',
        '  exact hp'
      ],
      steps: [
        {
          line: -1,
          goals: [{ ctx: ['p q : Prop', 'hp : p', 'hpq : p → q'], goal: 'q' }],
          note: '<span class="lp-act">初始目标</span>目标仍是 <code class="lean-inline">q</code>。'
        },
        {
          line: 1,
          goals: [{ ctx: ['p q : Prop', 'hp : p', 'hpq : p → q'], goal: 'p' }],
          note: '<span class="lp-act">apply hpq</span>把「证明 q」转化为「证明 p」：只要补上 <code class="lean-inline">p</code>，<code class="lean-inline">hpq</code> 就能把它变成 <code class="lean-inline">q</code>。'
        },
        {
          line: 2,
          goals: [],
          note: '<span class="lp-act">exact hp</span>用上下文中的 <code class="lean-inline">hp</code> 关闭新目标 <code class="lean-inline">p</code>。'
        }
      ]
    },

    andIntro: {
      key: 'andIntro',
      name: '例 3 · constructor 拆分合取',
      code: [
        'example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by',
        '  constructor',
        '  · exact hp',
        '  · exact hq'
      ],
      steps: [
        {
          line: -1,
          goals: [{ ctx: ['p q : Prop', 'hp : p', 'hq : q'], goal: 'p ∧ q' }],
          note: '<span class="lp-act">初始目标</span>要证合取 <code class="lean-inline">p ∧ q</code>，需要分别给出 <code class="lean-inline">p</code> 与 <code class="lean-inline">q</code> 的证明。'
        },
        {
          line: 1,
          goals: [
            { ctx: ['p q : Prop', 'hp : p', 'hq : q'], goal: 'p' },
            { ctx: ['p q : Prop', 'hp : p', 'hq : q'], goal: 'q' }
          ],
          note: '<span class="lp-act">constructor</span>把目标拆成两个子目标。<code class="lean-inline">·</code> 是焦点符号，用来分别处理每个分支。'
        },
        {
          line: 2,
          goals: [{ ctx: ['p q : Prop', 'hp : p', 'hq : q'], goal: 'q' }],
          note: '<span class="lp-act">exact hp</span>第一个分支（<code class="lean-inline">p</code>）关闭，还剩一个目标。'
        },
        {
          line: 3,
          goals: [],
          note: '<span class="lp-act">exact hq</span>第二个分支也关闭。两个子证明合起来就是 <code class="lean-inline">⟨hp, hq⟩ : p ∧ q</code>。'
        }
      ]
    },

    orCases: {
      key: 'orCases',
      name: '例 4 · rcases 分情况',
      code: [
        'example (p q : Prop) (h : p ∨ q) : q ∨ p := by',
        '  rcases h with hp | hq',
        '  · exact Or.inr hp',
        '  · exact Or.inl hq'
      ],
      steps: [
        {
          line: -1,
          goals: [{ ctx: ['p q : Prop', 'h : p ∨ q'], goal: 'q ∨ p' }],
          note: '<span class="lp-act">初始目标</span>已知 <code class="lean-inline">p ∨ q</code>，要证 <code class="lean-inline">q ∨ p</code>。析取给你的是「两种可能」，所以必须分情况。'
        },
        {
          line: 1,
          goals: [
            { name: 'case inl', ctx: ['p q : Prop', 'hp : p'], goal: 'q ∨ p' },
            { name: 'case inr', ctx: ['p q : Prop', 'hq : q'], goal: 'q ∨ p' }
          ],
          note: '<span class="lp-act">rcases h with hp | hq</span>把 <code class="lean-inline">h</code> 拆成两个分支：左分支拿到 <code class="lean-inline">hp : p</code>，右分支拿到 <code class="lean-inline">hq : q</code>。'
        },
        {
          line: 2,
          goals: [{ name: 'case inr', ctx: ['p q : Prop', 'hq : q'], goal: 'q ∨ p' }],
          note: '<span class="lp-act">exact Or.inr hp</span>在左分支中，<code class="lean-inline">p</code> 应放进析取的<strong>右</strong>侧，所以用 <code class="lean-inline">Or.inr</code>。'
        },
        {
          line: 3,
          goals: [],
          note: '<span class="lp-act">exact Or.inl hq</span>右分支同理：<code class="lean-inline">q</code> 放在左侧，用 <code class="lean-inline">Or.inl</code>。分支全部关闭。'
        }
      ]
    },

    existsWitness: {
      key: 'existsWitness',
      name: '例 5 · 存在量词给见证',
      code: [
        'example : ∃ n : Nat, n + 1 = 3 := by',
        '  exact ⟨2, rfl⟩'
      ],
      steps: [
        {
          line: -1,
          goals: [{ ctx: [], goal: '∃ n : Nat, n + 1 = 3' }],
          note: '<span class="lp-act">初始目标</span>证存在命题，关键是找到见证（witness），再证明它满足后面的性质。'
        },
        {
          line: 1,
          goals: [],
          note: '<span class="lp-act">exact ⟨2, rfl⟩</span>取 <code class="lean-inline">n = 2</code>；<code class="lean-inline">2 + 1 = 3</code> 由计算直接成立，<code class="lean-inline">rfl</code> 关闭等式证明。'
        }
      ]
    },

    calcChain: {
      key: 'calcChain',
      name: '例 6 · calc 等式链',
      code: [
        'example (a b c : Nat) (hab : a = b) (hbc : b = c) : a = c := by',
        '  calc',
        '    a = b := hab',
        '    _ = c := hbc'
      ],
      steps: [
        {
          line: -1,
          goals: [{ ctx: ['a b c : Nat', 'hab : a = b', 'hbc : b = c'], goal: 'a = c' }],
          note: '<span class="lp-act">初始目标</span>要证 <code class="lean-inline">a = c</code>；已知两条等式，可以像代数演算一样串起来。'
        },
        {
          line: 2,
          goals: [{ ctx: ['a b c : Nat', 'hab : a = b', 'hbc : b = c'], goal: 'b = c' }],
          note: '<span class="lp-act">calc 第一行</span>先用 <code class="lean-inline">hab : a = b</code> 把起点从 <code class="lean-inline">a</code> 换到 <code class="lean-inline">b</code>，剩余目标变成 <code class="lean-inline">b = c</code>。'
        },
        {
          line: 3,
          goals: [],
          note: '<span class="lp-act">calc 第二行</span><code class="lean-inline">_ = c := hbc</code> 接上最后一段。Lean 会自动用等式的传递性把两段拼成 <code class="lean-inline">a = c</code>。'
        }
      ]
    },

    inductionZeroAdd: {
      key: 'inductionZeroAdd',
      name: '例 7 · induction 归纳证明',
      code: [
        'theorem zero_add (n : Nat) : 0 + n = n := by',
        '  induction n with',
        '  | zero => rfl',
        '  | succ k ih =>',
        '    simp [Nat.add_succ, ih]'
      ],
      steps: [
        {
          line: -1,
          goals: [{ ctx: ['n : Nat'], goal: '0 + n = n' }],
          note: '<span class="lp-act">初始目标</span>对 <code class="lean-inline">n</code> 做归纳。自然数的归纳原理：证明 <code class="lean-inline">P 0</code>，并证明 <code class="lean-inline">P k → P (k+1)</code>，就得到所有 <code class="lean-inline">n</code>。'
        },
        {
          line: 1,
          goals: [
            { name: 'case zero', ctx: ['n : Nat'], goal: '0 + 0 = 0' },
            { name: 'case succ', ctx: ['n k : Nat', 'ih : 0 + k = k'], goal: '0 + Nat.succ k = Nat.succ k' }
          ],
          note: '<span class="lp-act">induction n with</span>目标裂成基础情形与归纳步；归纳步里自动多出一个归纳假设 <code class="lean-inline">ih : 0 + k = k</code>。'
        },
        {
          line: 2,
          goals: [
            { name: 'case succ', ctx: ['n k : Nat', 'ih : 0 + k = k'], goal: '0 + Nat.succ k = Nat.succ k' }
          ],
          note: '<span class="lp-act">rfl</span>基础情形 <code class="lean-inline">0 + 0 = 0</code> 由定义直接成立，分支关闭。'
        },
        {
          line: 4,
          goals: [],
          note: '<span class="lp-act">simp [Nat.add_succ, ih]</span>先把 <code class="lean-inline">0 + Nat.succ k</code> 化为 <code class="lean-inline">Nat.succ (0 + k)</code>，再用归纳假设 <code class="lean-inline">ih</code> 化简为 <code class="lean-inline">Nat.succ k = Nat.succ k</code>，目标关闭。'
        }
      ]
    }
  };

  /* ============================================================
     1. leanProof — 证明状态回放
     ============================================================ */
  VIZ.register('leanProof', {
    title: '证明状态回放',
    tag: 'LEAN 4 · 预置脚本',
    icon: 'λ',
    desc: '逐步回放一段预先写好的 Lean 4 证明，观察目标与上下文如何变化。演示不连接编译器，也不实时运行代码。',
    render(ctx, props) {
      const opt = props || {};
      const order = Object.keys(DEMOS);
      const initial = DEMOS[opt.demo] ? opt.demo : order[0];

      const wrap = document.createElement('div');
      wrap.className = 'lean-proof';
      wrap.innerHTML =
        '<div class="lp-toolbar">' +
        '<span class="lp-badge">离线回放 · 非实时执行</span>' +
        '<label class="lp-select-wrap"><span>预置脚本</span><select class="lp-select" aria-label="选择证明脚本"></select></label>' +
        '<span class="lp-src">Lean 4 · tactic mode</span>' +
        '</div>' +
        '<div class="lp-grid">' +
        '<div class="lp-code" aria-label="Lean 证明代码"></div>' +
        '<div class="lp-goals" aria-live="polite"></div>' +
        '</div>' +
        '<div class="lp-note" aria-live="polite"></div>' +
        '<div class="lp-footer">' +
        '<button class="lp-btn" data-act="reset" type="button">重置</button>' +
        '<button class="lp-btn" data-act="prev" type="button">← 上一步</button>' +
        '<button class="lp-btn lp-btn-primary" data-act="next" type="button">下一步 →</button>' +
        '<span class="lp-count"></span>' +
        '</div>';
      ctx.body.appendChild(wrap);

      const sel = wrap.querySelector('.lp-select');
      const codeEl = wrap.querySelector('.lp-code');
      const goalEl = wrap.querySelector('.lp-goals');
      const noteEl = wrap.querySelector('.lp-note');
      const countEl = wrap.querySelector('.lp-count');
      const prevBtn = wrap.querySelector('[data-act="prev"]');
      const nextBtn = wrap.querySelector('[data-act="next"]');

      order.forEach(k => {
        const o = document.createElement('option');
        o.value = k;
        o.textContent = DEMOS[k].name;
        sel.appendChild(o);
      });
      sel.value = initial;

      let demoKey = initial;
      let step = 0;

      function buildCode() {
        const demo = DEMOS[demoKey];
        codeEl.innerHTML = demo.code.map((line, i) =>
          '<div class="lp-line" data-line="' + i + '"><span class="ln">' + (i + 1) + '</span><code class="lean-code">' + esc(line) + '</code></div>'
        ).join('');
        codeEl.scrollLeft = 0;
        hl(codeEl);
      }

      function goalHtml(goals) {
        if (!goals.length) {
          return '<div class="lp-success"><span class="lp-check">✓</span><div><b>没有剩余目标</b><div class="lp-success-sub">真实 Lean 会报告 “no goals”，这段证明在此结束。</div></div></div>';
        }
        return goals.map(g => {
          const ctxHtml = (g.ctx && g.ctx.length)
            ? '<div class="lp-ctx">' + g.ctx.map(x => '<div class="lp-ctx-item">' + esc(x) + '</div>').join('') + '</div>'
            : '<div class="lp-ctx lp-ctx-empty">（上下文为空）</div>';
          return '<div class="lp-goal">' +
            (g.name ? '<div class="lp-goal-name">' + esc(g.name) + '</div>' : '') +
            ctxHtml +
            '<div class="lp-turn"><span class="turn-mark">⊢</span><span>' + esc(g.goal) + '</span></div>' +
            '</div>';
        }).join('');
      }

      function paint() {
        const demo = DEMOS[demoKey];
        const cur = demo.steps[step];
        Array.from(codeEl.children).forEach((line, i) => {
          line.classList.toggle('done', i <= cur.line);
          line.classList.toggle('active', i === cur.line);
        });
        goalEl.innerHTML = goalHtml(cur.goals);
        noteEl.innerHTML = cur.note;
        countEl.textContent = (step + 1) + ' / ' + demo.steps.length;
        prevBtn.disabled = step === 0;
        nextBtn.disabled = step === demo.steps.length - 1;
        nextBtn.textContent = step === demo.steps.length - 1 ? '已完成 ✓' : '下一步 →';
      }

      function load(key) {
        demoKey = DEMOS[key] ? key : order[0];
        step = 0;
        buildCode();
        paint();
      }

      sel.addEventListener('change', () => load(sel.value));
      prevBtn.addEventListener('click', () => { if (step > 0) { step--; paint(); } });
      nextBtn.addEventListener('click', () => {
        if (step < DEMOS[demoKey].steps.length - 1) { step++; paint(); }
      });
      wrap.querySelector('[data-act="reset"]').addEventListener('click', () => { step = 0; paint(); });

      buildCode();
      paint();
    }
  });

  /* ============================================================
     2. typeUniverse — 类型宇宙
     ============================================================ */
  VIZ.register('typeUniverse', {
    title: '类型宇宙',
    tag: 'LEAN 4 · 预置示意',
    icon: '◈',
    desc: '每个项都有类型，类型本身也有类型。拖动层级，观察 Prop 与 Type 的堆叠关系。',
    render(ctx) {
      const cv = ctx.canvas(350);
      const plot = new VIZ.Plot(cv, {
        xmin: 0, xmax: 10, ymin: 0, ymax: 5.6,
        grid: false, axes: false, padL: 8, padR: 8, padT: 8, padB: 8
      });
      const ctl = ctx.controls();
      const s = ctx.slider(ctl, '宇宙层级 u', 0, 3, 1, 0, v => 'Type ' + v);
      const ro = ctx.readout();

      const LEVELS = [
        { label: 'Prop', y: 0.55, color: C.blue },
        { label: 'Type', y: 1.75, color: C.orange },
        { label: 'Type 1', y: 2.95, color: C.gray },
        { label: 'Type 2', y: 4.15, color: C.gray }
      ];

      function box(x, y, w, h, label, color, fill, strong) {
        plot.path([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], {
          close: true, color: color, width: strong ? 2.4 : 1.3, fill: fill
        });
        plot.text(x + w / 2, y + h / 2 + 0.07, label, {
          size: strong ? 15 : 13, color: color, weight: '700'
        });
      }

      function draw() {
        const u = +s.input.value;
        // 左侧：宇宙堆叠
        LEVELS.forEach((lv, i) => {
          const active = (lv.label === 'Type' && u === 0) || lv.label === 'Type ' + u;
          const fill = active ? 'rgba(231,117,0,.16)' : (lv.label === 'Prop' ? 'rgba(31,94,158,.10)' : 'rgba(35,38,47,.04)');
          box(0.55, lv.y, 3.3, 0.72, lv.label, active ? C.orange : lv.color, fill, active);
          if (i < LEVELS.length - 1) {
            const nx = LEVELS[i + 1].y;
            plot.arrow(2.2, lv.y + 0.74, 2.2, nx - 0.04, { color: active ? C.orange : 'rgba(35,38,47,.35)', width: 1.4, head: 7 });
            plot.labelPx(plot.px(2.2) + 9, plot.py((lv.y + 0.72 + nx) / 2) + 4, ':', { size: 12, color: 'rgba(35,38,47,.45)' });
          }
        });

        // 右侧：项与类型
        const items = [
          { y: 0.55, target: 0.91, text: 'True : Prop', color: C.blue },
          { y: 1.75, target: 2.11, text: 'Nat : Type', color: C.ink },
          { y: 2.95, target: 2.11, text: 'List Nat : Type', color: C.ink },
          { y: 4.15, target: 3.31, text: 'Type : Type 1', color: C.ink }
        ];
        items.forEach(it => {
          plot.path([[5.15, it.y], [9.45, it.y], [9.45, it.y + 0.72], [5.15, it.y + 0.72]], {
            close: true, color: 'rgba(35,38,47,.28)', width: 1.2, fill: 'rgba(255,253,248,.9)'
          });
          plot.text(7.3, it.y + 0.43, it.text, { size: 12, color: it.color, weight: '600' });
          plot.arrow(5.05, it.y + 0.36, 3.95, it.target + 0.36, { color: 'rgba(35,38,47,.22)', width: 1.1, head: 6 });
        });

        plot.text(5.0, 5.15, 'Type ' + u + ' : Type ' + (u + 1), {
          size: 13, color: C.orange, weight: '700', align: 'left'
        });

        ctx.setReadout(ro,
          '当前层级 <b>u = ' + u + '</b>：<code class="lean-inline">Type ' + u + ' : Type ' + (u + 1) +
          '</code>。而 <code class="lean-inline">Prop : Type</code> 是证明无关的命题宇宙，不在 <code class="lean-inline">Type u</code> 的累积层级里。');
      }

      s.input.addEventListener('input', () => plot.redraw());
      plot.onDraw(draw);
    }
  });

  /* ============================================================
     3. curryLab — 柯里化与部分应用
     ============================================================ */
  VIZ.register('curryLab', {
    title: '柯里化实验室',
    tag: 'LEAN 4 · 类型推演',
    icon: '→',
    desc: 'Lean 的函数一次只接收一个参数。选择三个参数，观察类型如何一层层缩短，直到变成一个值。',
    render(ctx) {
      const ctl = ctx.controls();
      const opts = [['0', '0'], ['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']];
      const sa = ctx.select(ctl, '第 1 个参数', opts, '2');
      const sb = ctx.select(ctl, '第 2 个参数', opts, '3');
      const sc = ctx.select(ctl, '第 3 个参数', opts, '4');

      const board = document.createElement('div');
      board.className = 'curry-board';
      ctx.body.appendChild(board);

      const def = document.createElement('pre');
      def.className = 'lean-code curry-def';
      def.innerHTML = '<code class="lean-code">def add3 (a b c : Nat) : Nat :=\n  a + b + c</code>';
      ctx.body.insertBefore(def, board);

      function step(label, code, ty, tone) {
        return '<div class="curry-step' + (tone ? ' ' + tone : '') + '">' +
          '<div class="cs-label">' + label + '</div>' +
          '<div class="cs-code">' + code + '</div>' +
          '<div class="cs-type">' + ty + '</div>' +
          '</div>';
      }

      function update() {
        const a = sa.value, b = sb.value, c = sc.value;
        const sum = (+a) + (+b) + (+c);
        board.innerHTML =
          '<div class="curry-chain">' +
          step('函数本身', 'add3', 'Nat → Nat → Nat → Nat') +
          '<span class="curry-arrow">→</span>' +
          step('吃下 a = ' + a, 'add3 ' + a, 'Nat → Nat → Nat', 'hot') +
          '<span class="curry-arrow">→</span>' +
          step('再吃下 b = ' + b, 'add3 ' + a + ' ' + b, 'Nat → Nat', 'hot') +
          '<span class="curry-arrow">→</span>' +
          step('最后 c = ' + c, 'add3 ' + a + ' ' + b + ' ' + c, 'Nat', 'done') +
          '</div>' +
          '<div class="curry-result"><span class="curry-result-label">求值</span>' +
          '<code class="lean-inline">#eval add3 ' + a + ' ' + b + ' ' + c + '</code>' +
          '<span class="curry-eq">=</span><b>' + sum + '</b></div>';
        hl(ctx.body);
      }

      [sa, sb, sc].forEach(el => el.addEventListener('change', update));
      update();
    }
  });

  /* ============================================================
     4. inductionDominoes — 归纳法多米诺
     ============================================================ */
  VIZ.register('inductionDominoes', {
    title: '归纳法多米诺',
    tag: 'LEAN 4 · 预置示意',
    icon: '▮',
    desc: '基础情形推倒第一块，归纳步保证每一块倒下都会推倒下一块——于是整列自然数都成立。',
    render(ctx) {
      const cv = ctx.canvas(300);
      const plot = new VIZ.Plot(cv, {
        xmin: 0, xmax: 12.4, ymin: 0, ymax: 4.1,
        grid: false, axes: false, padL: 10, padR: 10, padT: 8, padB: 8
      });
      const ctl = ctx.controls();
      const s = ctx.slider(ctl, '已推倒到 n', 0, 9, 1, 3, v => 'P ' + v);
      const ro = ctx.readout();

      function draw() {
        const n = +s.input.value;
        for (let i = 0; i <= 9; i++) {
          const x = 0.55 + i * 1.18;
          const pushed = i <= n;
          const topShift = pushed ? 0.5 : 0;
          const color = pushed ? C.green : 'rgba(35,38,47,.35)';
          const fill = pushed ? 'rgba(46,125,107,.16)' : 'rgba(35,38,47,.035)';
          plot.path([
            [x, 0.65], [x + 0.62, 0.65],
            [x + 0.62 + topShift, 2.35], [x + topShift, 2.35]
          ], { close: true, color: color, width: pushed ? 2 : 1.3, fill: fill });
          plot.text(x + 0.31 + topShift / 2, 1.28, 'P ' + i, {
            size: 10.5, color: pushed ? C.green : 'rgba(35,38,47,.55)', weight: '700'
          });
        }
        // 归纳步弧线
        plot.path([[0.9, 2.65], [5.2, 3.15], [9.8, 2.65]], {
          color: C.orange, width: 1.5, dash: [5, 4]
        });
        plot.labelPx(plot.px(5.3), plot.py(3.2) - 2, '归纳步：P k → P (k+1)', { size: 10.5, color: C.orange, align: 'center' });
        // 结论
        plot.labelPx(plot.px(0.6), plot.py(3.72), '基础情形：P 0', { size: 11, color: C.green });
        plot.text(11.2, 0.95, '∀ n, P n', { size: 14, color: C.ink, weight: '700', align: 'right' });
        plot.labelPx(plot.px(0.55), plot.py(0.35), '数字 n = 0, 1, 2, …', { size: 10, color: 'rgba(35,38,47,.45)' });

        ctx.setReadout(ro,
          '当 <b>n = ' + n + '</b> 时，<code class="lean-inline">P 0 … P ' + n + '</code> 都已成立。' +
          (n < 9 ? '下一块 <code class="lean-inline">P ' + (n + 1) + '</code> 由归纳步接手。' : '整列倒下，<code class="lean-inline">∀ n, P n</code> 成立。'));
      }

      s.input.addEventListener('input', () => plot.redraw());
      plot.onDraw(draw);
    }
  });
})();
