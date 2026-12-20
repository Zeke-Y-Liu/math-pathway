/* ============================================================
   Lean Pathway · 从命题到证明
   面向零基础的 Lean 4 形式化证明学习路径
   纯静态站点：所有证明演示均为预置脚本与状态快照
   ============================================================ */
window.LEAN_DIVISIONS = window.LEAN_DIVISIONS || [];

window.LEAN_DIVISIONS.push({
  id: 'lean-foundations',
  roman: 'I',
  title: '起步 · 类型与函数',
  shortName: '起步',
  source: 'TPIL 1–2 · Lean 4 基础',
  color: '#1D6FA5',
  desc: '从 #check 与 #eval 开始，把「命题即类型」变成可操作的直觉。',
  chapters: [

  /* ---------------- 第 1 章 ---------------- */
  {
    id: 'hello-lean',
    title: '认识 Lean：命题即类型',
    intro: 'Lean 4 既是编程语言，也是交互式定理证明器。它最核心的想法只有一句：命题是类型，证明是这种类型的项。',
    source: 'TPIL 第 1 章 · 入门',
    sections: [
      { type: 'text', title: '为什么值得学 Lean', body: String.raw`<p>数学论文里的「显然」「同理」承载着大量省略的推理。Lean 不接受省略：它要求把证明写成一份<strong>机器可以逐行检查</strong>的形式化文本。检查由内核完成，只要内核通过，结论就不依赖审稿人的耐心。</p><p>Lean 4 是当前最活跃的形式化数学社区 <strong>mathlib</strong> 的基础。它同时是一门通用编程语言：你可以写函数、定义数据结构、编译可执行程序，也可以在同一个文件里证明定理。数学与编程在这里不是两个世界，而是同一套类型系统的两种用法。</p><p>本站面向零基础读者：不假设你会函数式编程，也不要求你先装好 Lean。先把概念与证明的骨架看清楚，再动手运行代码。</p>` },
      { type: 'text', title: '第一个交互：检查与求值', body: String.raw`<p>Lean 文件里以 <code class="lean-inline">#</code> 开头的命令不会产生定理，只把信息打印出来。<code class="lean-inline">#check</code> 问「这个项是什么类型」，<code class="lean-inline">#eval</code> 则真正计算它的值：</p><pre class="lean-code"><code>#check Nat          -- Nat : Type
#check 2 + 3        -- 2 + 3 : Nat
#eval 2 + 3         -- 5
#check fun x : Nat => x + 1   -- fun x => x + 1 : Nat → Nat</code></pre><p><code class="lean-inline">--</code> 之后是单行注释。注意 <code class="lean-inline">2 + 3</code> 的类型是 <code class="lean-inline">Nat</code>，而 <code class="lean-inline">Nat</code> 自己的类型是 <code class="lean-inline">Type</code>——类型也有类型，这条线索会引向类型宇宙。</p>` },
      { type: 'definition', title: '命题即类型（Curry–Howard）', body: String.raw`<p>在 Lean 中，一个命题 <code class="lean-inline">p : Prop</code> 是一个<strong>类型</strong>；一个证明 <code class="lean-inline">h : p</code> 是类型 <code class="lean-inline">p</code> 的一个<strong>项</strong>。于是：</p><ul class="nice"><li>「证明 <code class="lean-inline">p</code>」=「构造一个类型为 <code class="lean-inline">p</code> 的项」；</li><li>「<code class="lean-inline">p</code> 蕴含 <code class="lean-inline">q</code>」= 函数类型 <code class="lean-inline">p → q</code>；</li><li>「已知 <code class="lean-inline">p</code> 证明 <code class="lean-inline">q</code>」= 把参数 <code class="lean-inline">hp : p</code> 喂给函数，得到 <code class="lean-inline">q</code> 的项。</li></ul><p>下面这段代码同时是「逻辑推理」和「函数应用」：</p><pre class="lean-code"><code>example (p q : Prop) (hp : p) (hpq : p → q) : q :=
  hpq hp</code></pre><p><code class="lean-inline">example</code> 声明一个匿名定理：冒号后是结论，<code class="lean-inline">:=</code> 后是证明项。<code class="lean-inline">hpq hp</code> 把 <code class="lean-inline">hp</code> 作用到 <code class="lean-inline">hpq</code> 上，类型正好从 <code class="lean-inline">p → q</code> 变成 <code class="lean-inline">q</code>。</p>` },
      { type: 'viz', id: 'leanProof', props: { demo: 'introExact', title: '证明回放 · 命题即类型', tag: 'LEAN 4 · 预置脚本', desc: '在策略模式下走一遍同一个证明，观察目标与上下文。演示为预置脚本，不连接编译器。' } },
      { type: 'viz', id: 'typeUniverse', props: { title: '类型宇宙 · Prop 与 Type', desc: '拖动层级，看看「类型的类型」如何向上堆叠。这是理解 Lean 类型系统的第一张地图。' } },
      { type: 'note', title: '关于本站的「证明演示」', body: String.raw`<p>本站是纯静态前端，<strong>没有内置 Lean 编译器</strong>。所有「证明回放」展示的是预先写好的证明脚本与对应的状态快照，按步播放，不会实时执行代码，也不会声称实时执行。</p><p>这些脚本都取自可运行的 Lean 4 代码。想亲手验证，可把代码复制到本地 Lean 4 项目（后文会讲 Lake 项目结构）中运行。离线演示的价值在于把「目标如何变化」看清楚，而不是替代编译器。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      'Lean 4 = 编程语言 + 交互式定理证明器，检查由内核完成',
      '命题是类型，证明是项：`p : Prop`，`h : p`',
      '蕴含 `p → q` 就是函数类型，证明就是函数应用',
      '`#check` 看类型，`#eval` 求值，`--` 是注释',
      '本站证明演示均为预置脚本回放，不实时运行 Lean'
    ],
    exercises: [
      { id: 'ln1-ex1', type: 'choice', diff: 1,
        question: String.raw`在 Lean 4 中执行 <code class="lean-inline">#eval 2 + 3</code>，输出是？`,
        options: ['<code class="lean-inline">5</code>', '<code class="lean-inline">2 + 3</code>', '<code class="lean-inline">Nat</code>', '报错，因为 2 + 3 不是命题'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">#eval</code> 要求 Lean 真正计算表达式的值，而不是只打印类型。</p><p><span class="step-tag">Step 2</span><code class="lean-inline">2 + 3</code> 的类型是 <code class="lean-inline">Nat</code>，计算结果是 <code class="lean-inline">5</code>。</p><p><span class="step-tag">对比</span><code class="lean-inline">#check 2 + 3</code> 才会输出 <code class="lean-inline">2 + 3 : Nat</code>。</p>` },
      { id: 'ln1-ex2', type: 'choice', diff: 1,
        question: String.raw`若上下文中有 <code class="lean-inline">hp : p</code>，其中 <code class="lean-inline">p : Prop</code>，那么 <code class="lean-inline">hp</code> 是什么？`,
        options: ['命题 p 的一个证明', '一个自然数', '一个类型宇宙', '一条证明策略'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">p : Prop</code> 说明 <code class="lean-inline">p</code> 是一个命题，也就是一个类型。</p><p><span class="step-tag">Step 2</span><code class="lean-inline">hp : p</code> 表示 <code class="lean-inline">hp</code> 是类型 <code class="lean-inline">p</code> 的项——按 Curry–Howard 对应，它就是命题 <code class="lean-inline">p</code> 的证明。</p>` },
      { id: 'ln1-ex3', type: 'numeric', diff: 1, answer: 42,
        question: String.raw`<code class="lean-inline">#eval 6 * 7</code> 的输出是 <em>（填数值）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">*</code> 在 <code class="lean-inline">Nat</code> 上是乘法。</p><p><span class="step-tag">Step 2</span><code class="lean-inline">6 * 7 = 42</code>，所以 <code class="lean-inline">#eval</code> 输出 42。</p>` }
    ]
  },

  /* ---------------- 第 2 章 ---------------- */
  {
    id: 'types-terms',
    title: '类型、项与函数',
    intro: 'Lean 的每一行代码都在和类型打交道。理解函数类型的结合方向与部分应用，才能真正读懂报错信息。',
    source: 'TPIL 第 2 章 · 依赖类型',
    sections: [
      { type: 'text', title: '每个项都有类型', body: String.raw`<p>在 Lean 中不存在「没有类型的表达式」。写下 <code class="lean-inline">1 + 1</code> 时，Lean 先推断它属于 <code class="lean-inline">Nat</code>，再检查 <code class="lean-inline">+</code> 是否有对应的重载。类型检查失败，代码就不会通过。</p><p>这与动态语言很不一样：错误在「编译期」暴露，而不是运行到那一行才爆。定理证明正是靠这种提前检查，保证证明的每一步都合法。</p>` },
      { type: 'definition', title: '函数类型是右结合的', body: String.raw`<p>类型记号 <code class="lean-inline">Nat → Nat → Nat</code> 默认理解为</p><p><code class="lean-inline">Nat → (Nat → Nat)</code></p><p>也就是说：给它一个 <code class="lean-inline">Nat</code>，它返回一个「还需要一个 <code class="lean-inline">Nat</code>」的函数。这种把多参数函数拆成一系列单参数函数的技术叫<strong>柯里化</strong>（currying）。</p><p>函数应用则是<strong>左结合</strong>的：<code class="lean-inline">add3 1 2 3</code> 读作 <code class="lean-inline">((add3 1) 2) 3</code>。每应用一次，类型就缩短一层。</p>` },
      { type: 'text', title: '定义与查看类型', body: String.raw`<pre class="lean-code"><code>def add3 (a b c : Nat) : Nat :=
  a + b + c

#check add3        -- Nat → Nat → Nat → Nat
#check add3 1      -- Nat → Nat → Nat
#check add3 1 2    -- Nat → Nat
#eval add3 1 2 3   -- 6</code></pre><p><code class="lean-inline">def</code> 定义函数，参数写在函数名后。注意 <code class="lean-inline">#check add3 1 2</code> 的结果仍是函数类型，而不是数值——它还在等第三个参数。</p>` },
      { type: 'viz', id: 'curryLab', props: { title: '柯里化实验室 · 一次只吃一个参数', desc: '选择参数，观察 add3 的类型如何从「等三个参数」逐步缩短为 Nat。' } },
      { type: 'text', title: '隐式参数：让类型自己推断', body: String.raw`<p>很多函数的类型参数可以从参数值推断出来。用花括号 <code class="lean-inline">{α : Type}</code> 声明隐式参数，调用时不必手写：</p><pre class="lean-code"><code>def identity {α : Type} (x : α) : α := x

#check identity      -- {α : Type} → α → α
#check identity 42   -- identity 42 : Nat
#eval identity "Lean" -- "Lean"</code></pre><p><code class="lean-inline">identity</code> 对任何类型都成立。Lean 在 <code class="lean-inline">identity 42</code> 处把 <code class="lean-inline">α</code> 推断为 <code class="lean-inline">Nat</code>。数学里「设 <em>x</em> 是任意实数」的写法，在类型论中对应这种隐式参数。</p>` },
      { type: 'example', title: '例题 · 读类型报错', body: String.raw`<p>假设写了：</p><pre class="lean-code"><code>def bad : Nat := fun x : Nat => x + 1</code></pre><p>Lean 会报类型不匹配：右边是 <code class="lean-inline">Nat → Nat</code>，左边却声明为 <code class="lean-inline">Nat</code>。一个函数不是自然数——即使它「作用于自然数会得到自然数」。</p><p>修正方式是改返回类型：<code class="lean-inline">def good : Nat → Nat := fun x => x + 1</code>。读懂报错里的「expected type / actual type」，是 Lean 学习中最实用的技能之一。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '所有项都有类型，类型检查在编译期完成',
      '`Nat → Nat → Nat` 右结合，函数应用左结合',
      '柯里化：多参数函数就是返回函数的函数',
      '隐式参数 `{α : Type}` 由 Lean 自动推断',
      '报错时先对齐「期望类型」与「实际类型」'
    ],
    exercises: [
      { id: 'ln2-ex1', type: 'choice', diff: 1,
        question: String.raw`已知 <code class="lean-inline">def add3 (a b c : Nat) : Nat</code>，则 <code class="lean-inline">add3 1 2</code> 的类型是？`,
        options: ['<code class="lean-inline">Nat</code>', '<code class="lean-inline">Nat → Nat</code>', '<code class="lean-inline">Nat → Nat → Nat</code>', '<code class="lean-inline">Prop</code>'],
        answer: 1,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">add3 : Nat → Nat → Nat → Nat</code>。</p><p><span class="step-tag">Step 2</span>每应用一个参数消耗一个箭头：应用 1 后剩 <code class="lean-inline">Nat → Nat → Nat</code>，应用 2 后剩 <code class="lean-inline">Nat → Nat</code>。</p><p><span class="step-tag">Step 3</span>还差第三个参数 c，所以结果仍是函数，不是 <code class="lean-inline">Nat</code>。</p>` },
      { id: 'ln2-ex2', type: 'choice', diff: 2,
        question: String.raw`类型 <code class="lean-inline">Nat → Nat → Nat</code> 默认的结合方式是？`,
        options: ['<code class="lean-inline">(Nat → Nat) → Nat</code>', '<code class="lean-inline">Nat → (Nat → Nat)</code>', '左右结合没有区别', '<code class="lean-inline">Nat × Nat → Nat</code>'],
        answer: 1,
        solution: String.raw`<p><span class="step-tag">Step 1</span>Lean 中箭头是右结合的，所以省略括号时写作 <code class="lean-inline">Nat → (Nat → Nat)</code>。</p><p><span class="step-tag">Step 2</span>这正对应柯里化：先接收一个 <code class="lean-inline">Nat</code>，返回一个接收 <code class="lean-inline">Nat</code> 的函数。</p><p><span class="step-tag">易错点</span><code class="lean-inline">(Nat → Nat) → Nat</code> 是「接收一个函数、返回一个自然数」的高阶函数，含义完全不同。</p>` },
      { id: 'ln2-ex3', type: 'numeric', diff: 1, answer: 6,
        question: String.raw`<code class="lean-inline">#eval add3 1 2 3</code> 的输出是 <em>（填数值）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">add3</code> 的定义是 <code class="lean-inline">a + b + c</code>。</p><p><span class="step-tag">Step 2</span>代入 <code class="lean-inline">1 + 2 + 3 = 6</code>。</p>` }
    ]
  },

  /* ---------------- 第 3 章 ---------------- */
  {
    id: 'inductive',
    title: '归纳类型与模式匹配',
    intro: '自然数、布尔值、列表都不是凭空存在的——它们由构造子生成。归纳类型是 Lean 中「制造数据」的统一方式。',
    source: 'TPIL 第 2–3 章 · 归纳类型',
    sections: [
      { type: 'text', title: '用构造子定义类型', body: String.raw`<p>Lean 的 <code class="lean-inline">inductive</code> 声明一个类型，并列出生成它的所有<strong>构造子</strong>。例如三种颜色：</p><pre class="lean-code"><code>inductive Color where
  | red
  | green
  | blue
deriving Repr</code></pre><p><code class="lean-inline">Color.red</code>、<code class="lean-inline">Color.green</code>、<code class="lean-inline">Color.blue</code> 是三个不同的项。类型只有这三个值，没有第四个——这比用字符串表示颜色安全得多。</p>` },
      { type: 'text', title: '模式匹配：按构造子分情况', body: String.raw`<p>定义在归纳类型上的函数，通常用 <code class="lean-inline">match</code> 或方程写法逐个构造子处理：</p><pre class="lean-code"><code>def Color.name : Color → String
  | .red   => "红"
  | .green => "绿"
  | .blue  => "蓝"

#eval Color.name .green   -- "绿"</code></pre><p><code class="lean-inline">.red</code> 是 <code class="lean-inline">Color.red</code> 的简写。模式匹配要求<strong>覆盖所有构造子</strong>；漏掉一个，Lean 会报「missing cases」。</p>` },
      { type: 'text', title: '自然数与列表也是这样来的', body: String.raw`<p>Lean 内核里的自然数遵循同样的形状。下面用 <code class="lean-inline">MyNat</code> 写一个简化模型，避免与内置的 <code class="lean-inline">Nat</code> 重名：</p><pre class="lean-code"><code>inductive MyNat where
  | zero : MyNat
  | succ : MyNat → MyNat</code></pre><p>数字 <code class="lean-inline">3</code> 在 <code class="lean-inline">MyNat</code> 中就是 <code class="lean-inline">MyNat.succ (MyNat.succ (MyNat.succ MyNat.zero))</code> 的漂亮写法。列表同理，有两个构造子 <code class="lean-inline">[]</code> 与 <code class="lean-inline">::</code>：</p><pre class="lean-code"><code>def length {α : Type} : List α → Nat
  | []      => 0
  | _ :: xs => 1 + length xs

#eval length [1, 2, 3]   -- 3</code></pre><p>注意 <code class="lean-inline">length</code> 在 <code class="lean-inline">_ :: xs</code> 分支递归调用自己，但参数 <code class="lean-inline">xs</code> 严格小于原列表。Lean 的终止检查器接受这种<strong>结构递归</strong>；不满足时可用 <code class="lean-inline">termination_by</code> 提供度量。</p>` },
      { type: 'note', title: '归纳类型与归纳证明是同一件事', body: String.raw`<p>构造子让你「建」出数据，模式匹配让你「拆」开数据。到了第 III 部你会看到：对自然数做归纳证明，本质上就是对 <code class="lean-inline">Nat</code> 的构造过程做递归。数据类型与证明原则共享同一套归纳结构。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '`inductive` 用构造子定义类型，取值封闭且可检查',
      '`match` / 方程写法按构造子分情况，必须覆盖全部构造子',
      '自然数由 `zero` 与 `succ` 生成，数字是简写',
      '列表由 `[]` 与 `::` 生成，结构递归由终止检查器把关',
      '构造（建数据）与归纳（证命题）是同一套结构的两面'
    ],
    exercises: [
      { id: 'ln3-ex1', type: 'choice', diff: 1,
        question: String.raw`在 <code class="lean-inline">inductive Color where | red | green | blue</code> 中，<code class="lean-inline">Color.green</code> 是？`,
        options: ['类型 Color 的一个项（构造子）', '一个命题', '一条策略', '一个类型宇宙'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">inductive</code> 声明类型 <code class="lean-inline">Color</code>，三个构造子都是 <code class="lean-inline">Color</code> 的项。</p><p><span class="step-tag">Step 2</span>因此 <code class="lean-inline">#check Color.green</code> 会显示 <code class="lean-inline">Color.green : Color</code>。</p>` },
      { id: 'ln3-ex2', type: 'choice', diff: 1,
        question: String.raw`<code class="lean-inline">length []</code> 的结果是？`,
        options: ['<code class="lean-inline">0</code>', '<code class="lean-inline">1</code>', '报错，因为空列表没有元素', '<code class="lean-inline">nil</code>'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">length</code> 的第一个方程是 <code class="lean-inline">length [] = 0</code>。</p><p><span class="step-tag">Step 2</span>空列表直接匹配 <code class="lean-inline">[]</code>，返回 0。</p>` },
      { id: 'ln3-ex3', type: 'numeric', diff: 1, answer: 3,
        question: String.raw`<code class="lean-inline">#eval length [1, 2, 3]</code> 的输出是 <em>（填数值）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>列表有三个元素，展开为 <code class="lean-inline">1 :: 2 :: 3 :: []</code>。</p><p><span class="step-tag">Step 2</span>每次匹配 <code class="lean-inline">_ :: xs</code> 记 1，最后空列表记 0：<code class="lean-inline">1 + 1 + 1 + 0 = 3</code>。</p>` }
    ]
  }
  ]
});

window.LEAN_DIVISIONS.push({
  id: 'lean-logic',
  roman: 'II',
  title: '逻辑 · 命题与证明',
  shortName: '逻辑',
  source: 'TPIL 3–4 · 命题与量词',
  color: '#0E7490',
  desc: '把「与、或、非、蕴含、量词」拆成构造与消去规则，用策略组装证明。',
  chapters: [

  /* ---------------- 第 4 章 ---------------- */
  {
    id: 'prop-logic',
    title: '命题逻辑：与、或、非',
    intro: '逻辑联结词不是抽象符号，而是有构造子与消去规则的归纳类型。看懂这一点，证明就变成了「选对构造子」。',
    source: 'TPIL 第 3 章 · 命题逻辑',
    sections: [
      { type: 'text', title: '联结词都是类型', body: String.raw`<p>在 Lean 中，<code class="lean-inline">p ∧ q</code>、<code class="lean-inline">p ∨ q</code>、<code class="lean-inline">¬p</code> 都不是特殊语法，而是有明确定义的类型的简写：</p><ul class="nice"><li><code class="lean-inline">And p q</code>：唯一构造子是 <code class="lean-inline">And.intro : p → q → p ∧ q</code>；</li><li><code class="lean-inline">Or p q</code>：两个构造子 <code class="lean-inline">Or.inl : p → p ∨ q</code> 与 <code class="lean-inline">Or.inr : q → p ∨ q</code>；</li><li><code class="lean-inline">Not p</code>：定义就是 <code class="lean-inline">p → False</code>。</li></ul><p>证明一个联结词命题，就是选择合适的构造子；使用一个联结词假设，就是做消去（模式匹配）。</p>` },
      { type: 'definition', title: '合取：两个证明都要给', body: String.raw`<p>要证 <code class="lean-inline">p ∧ q</code>，必须同时给出 <code class="lean-inline">p</code> 与 <code class="lean-inline">q</code> 的证明。项写法用尖括号：</p><pre class="lean-code"><code>example (p q : Prop) (hp : p) (hq : q) : p ∧ q :=
  ⟨hp, hq⟩</code></pre><p><code class="lean-inline">⟨hp, hq⟩</code> 是 <code class="lean-inline">And.intro hp hq</code> 的简写。策略模式下则用 <code class="lean-inline">constructor</code> 把目标拆成两个子目标。反过来，若已知 <code class="lean-inline">h : p ∧ q</code>，可用 <code class="lean-inline">h.left</code> 取 <code class="lean-inline">p</code>，<code class="lean-inline">h.right</code> 取 <code class="lean-inline">q</code>。</p>` },
      { type: 'viz', id: 'leanProof', props: { demo: 'andIntro', title: '证明回放 · 合取引入', tag: 'LEAN 4 · 预置脚本', desc: 'constructor 如何把 p ∧ q 拆成两个目标，两个 exact 又如何分别关闭它们。' } },
      { type: 'definition', title: '析取：两种可能都要处理', body: String.raw`<p>证 <code class="lean-inline">p ∨ q</code> 只需给出其中一边：<code class="lean-inline">Or.inl hp</code> 或 <code class="lean-inline">Or.inr hq</code>。但如果假设里已有 <code class="lean-inline">p ∨ q</code>，就必须对两种可能分别证明同一个结论：</p><pre class="lean-code"><code>example (p q : Prop) (h : p ∨ q) : q ∨ p := by
  rcases h with hp | hq
  · exact Or.inr hp
  · exact Or.inl hq</code></pre><p><code class="lean-inline">rcases</code> 把假设 <code class="lean-inline">h</code> 拆成两个分支。<code class="lean-inline">·</code> 聚焦当前分支，缩进必须对齐。</p>` },
      { type: 'viz', id: 'leanProof', props: { demo: 'orCases', title: '证明回放 · 析取消去', tag: 'LEAN 4 · 预置脚本', desc: '一个假设、两个分支、两个目标：观察 rcases 后上下文如何分裂。' } },
      { type: 'text', title: '否定与爆炸原理', body: String.raw`<p><code class="lean-inline">¬p</code> 定义为 <code class="lean-inline">p → False</code>。所以「证明 ¬p」就是「假设 p，推出矛盾」。若上下文中同时有 <code class="lean-inline">hp : p</code> 与 <code class="lean-inline">hnp : ¬p</code>，则 <code class="lean-inline">hnp hp : False</code>。</p><p>从 <code class="lean-inline">False</code> 可以推出任何命题（爆炸原理）：<code class="lean-inline">False.elim h</code>。策略 <code class="lean-inline">exfalso</code> 把任意目标替换为 <code class="lean-inline">False</code>，<code class="lean-inline">contradiction</code> 则自动在上下文中寻找直接矛盾。</p><pre class="lean-code"><code>example (p : Prop) (hp : p) (hnp : ¬p) : False :=
  hnp hp</code></pre>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '`∧` 的引入是 `And.intro`（写作 `⟨hp, hq⟩`），消去是 `.left` / `.right`',
      '`∨` 的引入是 `Or.inl` / `Or.inr`，消去必须分两种情况',
      '`¬p` 定义就是 `p → False`，证明否定即假设 p 推出矛盾',
      '`False.elim` 与 `exfalso` 体现爆炸原理',
      '策略 `constructor`、`rcases`、`exact` 分别对应构造与消去'
    ],
    exercises: [
      { id: 'ln4-ex1', type: 'choice', diff: 1,
        question: String.raw`要证明 <code class="lean-inline">p ∧ q</code>，必须提供什么？`,
        options: ['p 的证明与 q 的证明', '只要 p 的证明', '只要 q 的证明', 'p 或 q 任一的证明'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">And.intro : p → q → p ∧ q</code>，需要两个参数。</p><p><span class="step-tag">Step 2</span>因此证明项必须同时包含 <code class="lean-inline">p</code> 与 <code class="lean-inline">q</code> 的证明，例如 <code class="lean-inline">⟨hp, hq⟩</code>。</p>` },
      { id: 'ln4-ex2', type: 'choice', diff: 1,
        question: String.raw`若 <code class="lean-inline">hp : p</code>，则 <code class="lean-inline">Or.inl hp</code> 的类型是？`,
        options: ['<code class="lean-inline">p ∨ q</code>', '<code class="lean-inline">p ∧ q</code>', '<code class="lean-inline">q ∨ p</code>', '<code class="lean-inline">p → q</code>'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">Or.inl : p → p ∨ q</code>，把左边的证明放进析取。</p><p><span class="step-tag">Step 2</span>因此 <code class="lean-inline">Or.inl hp : p ∨ q</code>。若要证 <code class="lean-inline">q ∨ p</code> 且手上有 <code class="lean-inline">hp : p</code>，应使用 <code class="lean-inline">Or.inr hp</code>。</p>` },
      { id: 'ln4-ex3', type: 'choice', diff: 2,
        question: String.raw`<code class="lean-inline">¬p</code> 在 Lean 中的定义是？`,
        options: ['<code class="lean-inline">p → False</code>', '<code class="lean-inline">False → p</code>', '<code class="lean-inline">p ∧ False</code>', '<code class="lean-inline">p ∨ False</code>'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>Lean 把 <code class="lean-inline">Not p</code> 定义为 <code class="lean-inline">p → False</code>。</p><p><span class="step-tag">Step 2</span>于是「证明 ¬p」就是「假设 p，推出 False」；<code class="lean-inline">hnp : ¬p</code> 作用到 <code class="lean-inline">hp : p</code> 上得到 <code class="lean-inline">False</code>。</p>` }
    ]
  },

  /* ---------------- 第 5 章 ---------------- */
  {
    id: 'quantifiers',
    title: '量词与等价',
    intro: '「对所有」是一个函数，「存在」是一个打包的见证。量词证明的关键，是把 witness 与性质分开处理。',
    source: 'TPIL 第 4 章 · 量词',
    sections: [
      { type: 'text', title: '全称量词就是依赖函数', body: String.raw`<p><code class="lean-inline">∀ n : Nat, P n</code> 的类型读作：给任意 <code class="lean-inline">n : Nat</code>，返回 <code class="lean-inline">P n</code> 的证明。它不是「无限多条证明的集合」，而是一个函数。因此使用全称假设时，直接应用即可：</p><pre class="lean-code"><code>example (P : Nat → Prop) (h : ∀ n, P n) : P 7 :=
  h 7</code></pre><p>要<strong>证明</strong>全称命题，则用 <code class="lean-inline">intro n</code> 引入任意固定的 <code class="lean-inline">n</code>，再证明 <code class="lean-inline">P n</code>。</p>` },
      { type: 'definition', title: '存在量词：给出见证与证明', body: String.raw`<p><code class="lean-inline">∃ n : Nat, n + 1 = 3</code> 的证明是一个<strong>依赖对</strong>：一个具体的 <code class="lean-inline">n</code>，加上「这个 n 满足性质」的证明。项写法：</p><pre class="lean-code"><code>example : ∃ n : Nat, n + 1 = 3 :=
  ⟨2, rfl⟩</code></pre><p><code class="lean-inline">2</code> 是见证，<code class="lean-inline">rfl</code> 证明 <code class="lean-inline">2 + 1 = 3</code>（两边计算后相同）。使用存在假设时，用 <code class="lean-inline">obtain ⟨n, hn⟩ := h</code> 或 <code class="lean-inline">rcases h with ⟨n, hn⟩</code> 把见证与性质拆开。</p>` },
      { type: 'viz', id: 'leanProof', props: { demo: 'existsWitness', title: '证明回放 · 存在量词的见证', tag: 'LEAN 4 · 预置脚本', desc: '存在证明不是魔法：先选一个具体的数，再证明它满足性质。' } },
      { type: 'text', title: '等价：两个方向都要证', body: String.raw`<p><code class="lean-inline">p ↔ q</code> 是 <code class="lean-inline">(p → q) ∧ (q → p)</code> 的简写。证明时用 <code class="lean-inline">constructor</code> 得到两个方向；使用时用 <code class="lean-inline">h.mp : p → q</code> 与 <code class="lean-inline">h.mpr : q → p</code>。</p><pre class="lean-code"><code>example (p q : Prop) (h : p ↔ q) (hp : p) : q :=
  h.mp hp</code></pre><p>数学里说「以下条件等价」，通常先证一个环：<code class="lean-inline">A ↔ B</code>、<code class="lean-inline">B ↔ C</code>、<code class="lean-inline">C ↔ A</code>，再用 <code class="lean-inline">Iff.trans</code> 串联。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '`∀ n, P n` 是依赖函数：给 n，返回 P n 的证明',
      '证明全称命题用 `intro n`，使用全称假设用 `h n`',
      '存在证明 = 见证 + 该见证满足性质的证明',
      '使用存在假设用 `obtain ⟨n, hn⟩` 拆出见证',
      '`p ↔ q` 是两个方向的合取，用 `.mp` / `.mpr` 取用'
    ],
    exercises: [
      { id: 'ln5-ex1', type: 'choice', diff: 1,
        question: String.raw`已知 <code class="lean-inline">h : ∀ n : Nat, P n</code>，要得到 <code class="lean-inline">P 5</code> 的证明，应写？`,
        options: ['<code class="lean-inline">h 5</code>', '<code class="lean-inline">h.5</code>', '<code class="lean-inline">intro 5</code>', '<code class="lean-inline">exact 5</code>'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">∀ n : Nat, P n</code> 是一个函数，参数为自然数。</p><p><span class="step-tag">Step 2</span>把 5 应用上去：<code class="lean-inline">h 5 : P 5</code>。<code class="lean-inline">intro</code> 用于证明全称命题，不是使用它。</p>` },
      { id: 'ln5-ex2', type: 'choice', diff: 2,
        question: String.raw`证明 <code class="lean-inline">∃ n : Nat, n + 1 = 3</code> 时，<code class="lean-inline">⟨2, rfl⟩</code> 中的 <code class="lean-inline">2</code> 扮演什么角色？`,
        options: ['见证（witness）', '目标命题', '归纳假设', '一个策略'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>存在类型的第一个分量是具体的值，称为见证。</p><p><span class="step-tag">Step 2</span>第二个分量 <code class="lean-inline">rfl</code> 证明见证满足 <code class="lean-inline">n + 1 = 3</code>。这里 <code class="lean-inline">2 + 1</code> 计算为 <code class="lean-inline">3</code>，所以成立。</p>` },
      { id: 'ln5-ex3', type: 'numeric', diff: 1, answer: 2,
        question: String.raw`请写出 <code class="lean-inline">∃ n : Nat, n + 1 = 3</code> 的一个见证 <em>（填数值）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>需要 <code class="lean-inline">n + 1 = 3</code>。</p><p><span class="step-tag">Step 2</span>取 <code class="lean-inline">n = 2</code>，因为 <code class="lean-inline">2 + 1 = 3</code>。</p>` }
    ]
  },

  /* ---------------- 第 6 章 ---------------- */
  {
    id: 'tactics',
    title: '证明策略入门',
    intro: '策略不是另一套逻辑，而是构造证明项的助手。理解每条策略在目标上做了什么，比背命令表重要得多。',
    source: 'TPIL 第 5 章 · 策略',
    sections: [
      { type: 'text', title: '项模式与策略模式', body: String.raw`<p>同一份证明通常有两种写法。项模式直接写出证明项：</p><pre class="lean-code"><code>example (p q : Prop) (hp : p) (hpq : p → q) : q :=
  hpq hp</code></pre><p>策略模式用 <code class="lean-inline">by</code> 进入目标状态，再逐条变换目标：</p><pre class="lean-code"><code>example (p q : Prop) (hp : p) (hpq : p → q) : q := by
  apply hpq
  exact hp</code></pre><p>两者最终生成同一个证明项。策略模式更适合长证明与探索，项模式在短证明中更紧凑。</p>` },
      { type: 'definition', title: '最常用的策略', body: String.raw`<ul class="nice"><li><code class="lean-inline">intro h</code>：目标为 <code class="lean-inline">p → q</code> 时，把 <code class="lean-inline">p</code> 的假设 <code class="lean-inline">h</code> 放进上下文，目标变为 <code class="lean-inline">q</code>；</li><li><code class="lean-inline">exact e</code>：用类型完全匹配的项 <code class="lean-inline">e</code> 关闭目标；</li><li><code class="lean-inline">apply h</code>：用 <code class="lean-inline">h : p → q</code> 把目标 <code class="lean-inline">q</code> 反向化为 <code class="lean-inline">p</code>；</li><li><code class="lean-inline">constructor</code>：对合取、等价等可拆目标，生成各子目标；</li><li><code class="lean-inline">cases h</code> / <code class="lean-inline">rcases h with ...</code>：按构造子拆分假设；</li><li><code class="lean-inline">rw [h]</code>：按等式 <code class="lean-inline">h</code> 重写目标；</li><li><code class="lean-inline">simp</code>：用 simp 引理库自动化简；</li><li><code class="lean-inline">omega</code> / <code class="lean-inline">linarith</code> / <code class="lean-inline">ring</code>：线性整数、线性实数、环等式自动化。</li></ul>` },
      { type: 'viz', id: 'leanProof', props: { demo: 'applyIntro', title: '证明回放 · apply 的反向推理', tag: 'LEAN 4 · 预置脚本', desc: '从目标 q 出发，apply 把问题反向推成 p，再用 exact 收尾。' } },
      { type: 'text', title: '重写与化简', body: String.raw`<p><code class="lean-inline">rw [h]</code> 把目标中与 <code class="lean-inline">h</code> 左边匹配的部分替换成右边：</p><pre class="lean-code"><code>example (a b : Nat) (h : a = b) : a + 1 = b + 1 := by
  rw [h]</code></pre><p>重写后目标是 <code class="lean-inline">b + 1 = b + 1</code>，Lean 自动用 <code class="lean-inline">rfl</code> 收尾。若想反向重写，用 <code class="lean-inline">rw [← h]</code>。多个等式可一次写：<code class="lean-inline">rw [h₁, h₂]</code>。</p><p><code class="lean-inline">simp</code> 会反复应用已注册的化简引理。它很快，但也可能「化简过头」；需要精确控制时用 <code class="lean-inline">simp only [h₁, h₂]</code>。</p>` },
      { type: 'note', title: '策略失败时先看目标', body: String.raw`<p>策略报错通常不是「Lean 不会」，而是目标形状与策略不匹配。例如 <code class="lean-inline">intro</code> 只能用于箭头或全称目标；<code class="lean-inline">apply</code> 的结论必须与目标可合一。把光标停在策略上查看目标状态，比反复猜测有效得多。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '项模式与策略模式生成同一个证明项，`by` 只是写法',
      '`intro` 引入假设，`exact` 关闭目标，`apply` 反向推理',
      '`constructor` 拆合取/等价，`rcases` 拆析取/存在',
      '`rw` 按等式重写，`←` 表示反向；`simp only` 精确控制化简',
      '策略失败先检查目标形状，而不是盲目换命令'
    ],
    exercises: [
      { id: 'ln6-ex1', type: 'choice', diff: 1,
        question: String.raw`目标为 <code class="lean-inline">q</code>，上下文有 <code class="lean-inline">hpq : p → q</code>。最自然的第一步是？`,
        options: ['<code class="lean-inline">apply hpq</code>', '<code class="lean-inline">exact hp</code>', '<code class="lean-inline">constructor</code>', '<code class="lean-inline">rw [hpq]</code>'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">hpq</code> 的结论正是 <code class="lean-inline">q</code>，与目标匹配。</p><p><span class="step-tag">Step 2</span><code class="lean-inline">apply hpq</code> 把目标转成 <code class="lean-inline">p</code>，之后再用 <code class="lean-inline">exact hp</code> 关闭。直接 <code class="lean-inline">exact hp</code> 类型不符。</p>` },
      { id: 'ln6-ex2', type: 'choice', diff: 2,
        question: String.raw`执行 <code class="lean-inline">rw [h]</code> 后目标变为 <code class="lean-inline">b + 1 = b + 1</code>，Lean 通常会？`,
        options: ['自动用 rfl 关闭目标', '报错，因为还缺少一步', '把目标变成 False', '要求再写一次 rw'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">rw</code> 在重写后会尝试用 <code class="lean-inline">rfl</code> 关闭目标。</p><p><span class="step-tag">Step 2</span><code class="lean-inline">b + 1 = b + 1</code> 两边完全相同，因此直接关闭。若希望保留目标，可改用 <code class="lean-inline">conv</code> 或 <code class="lean-inline">nth_rw</code> 等更精细的工具。</p>` },
      { id: 'ln6-ex3', type: 'choice', diff: 2,
        question: String.raw`<code class="lean-inline">simp only [h]</code> 与 <code class="lean-inline">simp [h]</code> 的主要区别是？`,
        options: ['前者只用指定引理，后者还会用整个 simp 引理库', '前者更快但会报错', '两者完全相同', '前者只能用于自然数'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">simp only [h]</code> 明确限制只使用列出的引理，结果更可预测。</p><p><span class="step-tag">Step 2</span><code class="lean-inline">simp [h]</code> 在默认 simp 集合之外再加入 <code class="lean-inline">h</code>，化简能力更强，但也可能改动你不希望改的部分。</p>` }
    ]
  }
  ]
});

window.LEAN_DIVISIONS.push({
  id: 'lean-math',
  roman: 'III',
  title: '数学 · 归纳与结构',
  shortName: '数学',
  source: 'MIL 1–4 · 归纳与代数',
  color: '#6D4C9F',
  desc: '用归纳法处理自然数，用结构体与类型类组织数学对象，再走进 mathlib。',
  chapters: [

  /* ---------------- 第 7 章 ---------------- */
  {
    id: 'induction',
    title: '归纳与递归',
    intro: '自然数的构造是「零」与「后继」，归纳法正是沿着这个构造逐层证明。它是形式化数学最常用的引擎。',
    source: 'MIL 第 2 章 · 归纳',
    sections: [
      { type: 'text', title: '归纳原理从哪里来', body: String.raw`<p>自然数由两个构造子生成：<code class="lean-inline">Nat.zero</code> 与 <code class="lean-inline">Nat.succ</code>。归纳原理说的正是：若 <code class="lean-inline">P 0</code> 成立，且对任意 <code class="lean-inline">k</code>，<code class="lean-inline">P k</code> 成立能推出 <code class="lean-inline">P (k+1)</code> 成立，则对所有 <code class="lean-inline">n</code>，<code class="lean-inline">P n</code> 成立。</p><p>这不是额外假设，而是从归纳类型的构造规则中自动生成的消去原则。Lean 的 <code class="lean-inline">induction</code> 策略就是调用它。</p>` },
      { type: 'viz', id: 'inductionDominoes', props: { title: '归纳多米诺 · 从 P 0 到所有 n', desc: '拖动「已推倒到 n」：基础情形推倒第一块，归纳步保证下一块接着倒下。' } },
      { type: 'text', title: '第一段归纳证明', body: String.raw`<p>要证 <code class="lean-inline">0 + n = n</code>，对 <code class="lean-inline">n</code> 归纳：</p><pre class="lean-code"><code>theorem zero_add (n : Nat) : 0 + n = n := by
  induction n with
  | zero => rfl
  | succ k ih =>
    simp [Nat.add_succ, ih]</code></pre><ul class="nice"><li>基础情形：<code class="lean-inline">0 + 0</code> 按定义就是 <code class="lean-inline">0</code>，<code class="lean-inline">rfl</code> 关闭；</li><li>归纳步：上下文多出 <code class="lean-inline">ih : 0 + k = k</code>；<code class="lean-inline">simp</code> 先用 <code class="lean-inline">Nat.add_succ</code> 把 <code class="lean-inline">0 + Nat.succ k</code> 化为 <code class="lean-inline">Nat.succ (0 + k)</code>，再用 <code class="lean-inline">ih</code>。</li></ul>` },
      { type: 'viz', id: 'leanProof', props: { demo: 'inductionZeroAdd', title: '证明回放 · 自然数归纳', tag: 'LEAN 4 · 预置脚本', desc: '观察 induction 如何生成基础情形与归纳步，以及归纳假设 ih 从哪里来。' } },
      { type: 'text', title: '强归纳与终止递归', body: String.raw`<p>有时归纳步需要的不是「前一项」，而是「所有更小的项」。此时使用<strong>强归纳</strong>：假设对所有 <code class="lean-inline">k &lt; n</code> 都有 <code class="lean-inline">P k</code>，推出 <code class="lean-inline">P n</code>。mathlib 提供 <code class="lean-inline">Nat.strong_induction_on</code> 等归纳原理，也可以在 <code class="lean-inline">induction</code> 后加 <code class="lean-inline">using</code> 指定自定义原理。</p><p>定义递归函数时，Lean 的终止检查器要求递归调用发生在结构更小的参数上。若无法自动看出，可用 <code class="lean-inline">termination_by</code> 指定度量，再用 <code class="lean-inline">decreasing_by</code> 证明每次调用都减小。这是处理非结构递归（如快速排序、斐波那契）的标准工具。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '自然数归纳原理由 `zero` / `succ` 的构造规则自动生成',
      '归纳步的上下文会自动多出归纳假设 `ih : P k`',
      '基础情形常由 `rfl` 或 `simp` 关闭，归纳步常用 `rw` / `simp`',
      '强归纳假设可用于所有更小的项，`Nat.strong_induction_on` 提供它',
      '递归函数需通过终止检查，可用 `termination_by` 指定度量'
    ],
    exercises: [
      { id: 'ln7-ex1', type: 'choice', diff: 1,
        question: String.raw`对 <code class="lean-inline">n : Nat</code> 做归纳时，归纳步需要证明的是？`,
        options: ['<code class="lean-inline">P k → P (k+1)</code>', '<code class="lean-inline">P 0</code>', '<code class="lean-inline">P n → P 0</code>', '<code class="lean-inline">P (k+1) → P k</code>'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>自然数归纳分两部分：基础情形 <code class="lean-inline">P 0</code>，归纳步 <code class="lean-inline">P k → P (k+1)</code>。</p><p><span class="step-tag">Step 2</span>归纳步的任务是在假设 <code class="lean-inline">P k</code> 下推出 <code class="lean-inline">P (k+1)</code>，方向不能反。</p>` },
      { id: 'ln7-ex2', type: 'choice', diff: 2,
        question: String.raw`写 <code class="lean-inline">induction n with | zero => ... | succ k ih => ...</code> 时，<code class="lean-inline">ih</code> 是什么？`,
        options: ['归纳假设，类型为 <code class="lean-inline">P k</code>', '一个自然数', '目标命题本身', '一条策略'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">succ k ih</code> 中的 <code class="lean-inline">ih</code> 是归纳假设。</p><p><span class="step-tag">Step 2</span>它的类型正是 <code class="lean-inline">P k</code>，供你在证明 <code class="lean-inline">P (k+1)</code> 时使用。</p>` },
      { id: 'ln7-ex3', type: 'numeric', diff: 1, answer: 4,
        question: String.raw`在 <code class="lean-inline">zero_add</code> 的归纳步中，归纳假设是 <code class="lean-inline">0 + k = k</code>。当 <code class="lean-inline">k = 4</code> 时，等式右边等于 <em>（填数值）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>归纳假设 <code class="lean-inline">0 + k = k</code> 对所有后继情形中的 <code class="lean-inline">k</code> 成立。</p><p><span class="step-tag">Step 2</span>代入 <code class="lean-inline">k = 4</code>，右边就是 4（左边 <code class="lean-inline">0 + 4</code> 也计算为 4）。</p>` }
    ]
  },

  /* ---------------- 第 8 章 ---------------- */
  {
    id: 'structures',
    title: '代数结构与类型类',
    intro: '数学对象不只有数据，还有满足的定律。Lean 用 structure 打包数据，用 class 与 instance 组织「满足某组定律」的结构。',
    source: 'MIL 第 3–4 章 · 结构与类型类',
    sections: [
      { type: 'text', title: 'structure：把数据打包', body: String.raw`<p><code class="lean-inline">structure</code> 声明一个带命名字段的类型：</p><pre class="lean-code"><code>structure Point where
  x : Int
  y : Int
deriving Repr

def origin : Point := { x := 0, y := 0 }
#eval origin.x   -- 0</code></pre><p>构造值用 <code class="lean-inline">{ x := ..., y := ... }</code>，取字段用 <code class="lean-inline">origin.x</code>。<code class="lean-inline">deriving Repr</code> 让 Lean 自动生成打印方法，方便 <code class="lean-inline">#eval</code> 查看。</p>` },
      { type: 'text', title: 'class 与 instance：为类型注册结构', body: String.raw`<p>类型类描述「一个类型支持哪些操作、满足哪些定律」。以乘法幺半群为例：</p><pre class="lean-code"><code>class MyMonoid (M : Type) where
  one : M
  mul : M → M → M
  mul_assoc : ∀ a b c : M, mul (mul a b) c = mul a (mul b c)
  one_mul : ∀ a : M, mul one a = a
  mul_one : ∀ a : M, mul a one = a</code></pre><p>然后为 <code class="lean-inline">Nat</code> 注册一个实例：</p><pre class="lean-code"><code>instance : MyMonoid Nat where
  one := 1
  mul := (· * ·)
  mul_assoc := Nat.mul_assoc
  one_mul := Nat.one_mul
  mul_one := Nat.mul_one</code></pre><p>注册后，任何需要 <code class="lean-inline">[MyMonoid M]</code> 的地方都可以自动找到 <code class="lean-inline">Nat</code> 的实例。数学中的「设 G 是一个群」，在 Lean 中常写成 <code class="lean-inline">[Group G]</code> 这样的类型类参数。</p>` },
      { type: 'note', title: '类型类不是继承树', body: String.raw`<p>类型类通过 <code class="lean-inline">extends</code> 形成层次（例如 <code class="lean-inline">Group</code> 扩展 <code class="lean-inline">Monoid</code>），但它更像「接口 + 自动查找」而不是面向对象的继承。一个类型可以有多个实例，但同一时刻默认实例由优先级与作用域决定；需要时可用 <code class="lean-inline">@</code> 显式指定。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '`structure` 用命名字段打包数据，可 `deriving` 自动生成常用实例',
      '`class` 描述操作与定律，`instance` 为具体类型注册实现',
      '`[MyMonoid M]` 是类型类参数，Lean 自动搜索实例',
      '`extends` 组织类型类层次，但它是接口查找而非对象继承',
      '数学结构 = 数据 + 定律，二者都在类型中编码'
    ],
    exercises: [
      { id: 'ln8-ex1', type: 'choice', diff: 1,
        question: String.raw`<code class="lean-inline">structure Point where x : Int; y : Int</code> 定义了什么？`,
        options: ['一个含 x、y 两个字段的类型', '一条证明策略', '一个命题联结词', '一个类型宇宙'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">structure</code> 生成一个归纳类型，其唯一构造子接收所有字段。</p><p><span class="step-tag">Step 2</span>因此 <code class="lean-inline">Point</code> 的值形如 <code class="lean-inline">{ x := 1, y := 2 }</code>，字段可读取。</p>` },
      { id: 'ln8-ex2', type: 'choice', diff: 2,
        question: String.raw`<code class="lean-inline">instance : MyMonoid Nat where ...</code> 的作用是？`,
        options: ['为 Nat 注册 MyMonoid 类型类实例', '声明一个新的自然数类型', '证明 MyMonoid 是命题', '删除 MyMonoid 的所有实例'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">class</code> 声明接口，<code class="lean-inline">instance</code> 提供某个具体类型的实现。</p><p><span class="step-tag">Step 2</span>注册后，需要 <code class="lean-inline">[MyMonoid Nat]</code> 的地方会自动使用它。</p>` },
      { id: 'ln8-ex3', type: 'numeric', diff: 1, answer: 3,
        question: String.raw`对 <code class="lean-inline">{ x := 3, y := 4 } : Point</code>，表达式 <code class="lean-inline">(·.x)</code> 的结果是 <em>（填数值）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>字段访问 <code class="lean-inline">.x</code> 取出第一个字段。</p><p><span class="step-tag">Step 2</span>该值为 3，与 y = 4 无关。</p>` }
    ]
  },

  /* ---------------- 第 9 章 ---------------- */
  {
    id: 'mathlib',
    title: '走进 mathlib：集合与序',
    intro: 'mathlib 是 Lean 4 的数学标准库。学会导入、找引理、读定理名，你就能站在整个社区的肩膀上。',
    source: 'MIL 第 1 章 · mathlib 导览',
    sections: [
      { type: 'text', title: 'mathlib 是什么', body: String.raw`<p><strong>mathlib</strong> 是一个统一维护的形式化数学库，覆盖集合、代数、序、拓扑、分析、概率等大量领域。使用时在文件开头写：</p><pre class="lean-code"><code>import Mathlib</code></pre><p>这一行会导入整个库，编译时间较长。实际项目通常只导入需要的模块（如 <code class="lean-inline">import Mathlib.Data.Set.Basic</code>）以加快构建。本站不运行编译器，但代码块中的定理名都来自 mathlib 或 Lean 核心库。</p>` },
      { type: 'text', title: '集合与子集', body: String.raw`<p>mathlib 用 <code class="lean-inline">Set α</code> 表示类型 <code class="lean-inline">α</code> 上的集合，本质是 <code class="lean-inline">α → Prop</code>。子集关系 <code class="lean-inline">s ⊆ t</code> 展开为 <code class="lean-inline">∀ x, x ∈ s → x ∈ t</code>，所以证明它自然从 <code class="lean-inline">intro</code> 开始：</p><pre class="lean-code"><code>import Mathlib

example (s : Set Nat) : s ⊆ s := by
  intro x hx
  exact hx</code></pre><p>读法：任取 <code class="lean-inline">x</code>，假设 <code class="lean-inline">hx : x ∈ s</code>，要证 <code class="lean-inline">x ∈ s</code>——假设本身就是结论。</p>` },
      { type: 'text', title: '序、代数与自动化', body: String.raw`<p>实数上的序关系可以直接用假设：</p><pre class="lean-code"><code>example (a b : ℝ) (h : a ≤ b) : a ≤ b := h</code></pre><p>遇到线性算术目标，先试 <code class="lean-inline">linarith</code>；整数 Presburger 算术用 <code class="lean-inline">omega</code>；环上的等式用 <code class="lean-inline">ring</code>；数值计算用 <code class="lean-inline">norm_num</code>。它们不是万能的，但能省下大量机械步骤。</p><pre class="lean-code"><code>example (a b : ℝ) (h : a ≤ b) : a + 1 ≤ b + 1 := by
  linarith</code></pre>` },
      { type: 'text', title: '如何找引理', body: String.raw`<p>形式化数学的一大半时间花在「找到正确的引理名」上。常用工具：</p><ul class="nice"><li><code class="lean-inline">exact?</code>：尝试用当前上下文与库中引理直接关闭目标；</li><li><code class="lean-inline">apply?</code>：寻找能应用于目标的引理；</li><li><code class="lean-inline">simp?</code>：建议一组足以化简目标的 simp 引理；</li><li>Loogle / Moogle 等检索服务：按结论形状或名称搜索 mathlib。</li></ul><p>这些工具会在本地 Lean 环境中运行；本站的离线演示不执行它们。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '`import Mathlib` 导入整个库，实际项目宜按需导入模块',
      '`Set α` 本质是 `α → Prop`，`s ⊆ t` 展开为逐点蕴含',
      '`linarith` / `omega` / `ring` / `norm_num` 各管一类算术目标',
      '`exact?` / `apply?` / `simp?` 用于搜索引理',
      '形式化的关键技能之一是读懂并找到正确的定理名'
    ],
    exercises: [
      { id: 'ln9-ex1', type: 'choice', diff: 1,
        question: String.raw`<code class="lean-inline">import Mathlib</code> 的作用是？`,
        options: ['导入 mathlib 数学库', '启动 Lean 编译器', '声明一个新的类型宇宙', '把文件编译成可执行程序'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">import</code> 把指定模块的声明带入当前文件。</p><p><span class="step-tag">Step 2</span><code class="lean-inline">Mathlib</code> 是聚合模块，导入后可用其中的集合、代数、分析等定义与引理。</p>` },
      { id: 'ln9-ex2', type: 'choice', diff: 2,
        question: String.raw`证明 <code class="lean-inline">s ⊆ s</code> 时，<code class="lean-inline">intro x hx</code> 之后的目标是？`,
        options: ['<code class="lean-inline">x ∈ s</code>', '<code class="lean-inline">s ⊆ s</code>', '<code class="lean-inline">False</code>', '<code class="lean-inline">x = x</code>'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">s ⊆ s</code> 展开为 <code class="lean-inline">∀ x, x ∈ s → x ∈ s</code>。</p><p><span class="step-tag">Step 2</span><code class="lean-inline">intro x hx</code> 引入 <code class="lean-inline">x</code> 与假设 <code class="lean-inline">hx : x ∈ s</code>，目标只剩 <code class="lean-inline">x ∈ s</code>。</p>` },
      { id: 'ln9-ex3', type: 'choice', diff: 2,
        question: String.raw`目标为 <code class="lean-inline">a + 1 ≤ b + 1</code> 且已知 <code class="lean-inline">h : a ≤ b</code>（实数），最合适的自动化策略是？`,
        options: ['<code class="lean-inline">linarith</code>', '<code class="lean-inline">ring</code>', '<code class="lean-inline">rfl</code>', '<code class="lean-inline">constructor</code>'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>目标与假设都是线性不等式，属于 <code class="lean-inline">linarith</code> 的处理范围。</p><p><span class="step-tag">Step 2</span><code class="lean-inline">ring</code> 处理环等式而不处理序；<code class="lean-inline">rfl</code> 要求两边定义相等；<code class="lean-inline">constructor</code> 用于可拆目标。</p>` }
    ]
  }
  ]
});

window.LEAN_DIVISIONS.push({
  id: 'lean-project',
  roman: 'IV',
  title: '工程 · 项目与实战',
  shortName: '工程',
  source: 'FPIL · Lake · mathlib',
  color: '#A23B5E',
  desc: '把零散的证明组织成可构建、可复用、可维护的 Lean 项目。',
  chapters: [

  /* ---------------- 第 10 章 ---------------- */
  {
    id: 'lake',
    title: '项目与工具链：Lake',
    intro: '一份定理证明最终要放进项目：固定工具链、声明依赖、按模块组织。Lake 是 Lean 4 的官方构建工具。',
    source: 'FPIL · Lake 工具链',
    sections: [
      { type: 'text', title: '三个文件决定一个项目', body: String.raw`<p>一个最小 Lean 4 项目通常长这样：</p><pre class="lean-code"><code>my-proofs/
├── lakefile.toml
├── lean-toolchain
└── MyProofs/
    └── Basic.lean</code></pre><ul class="nice"><li><code class="lean-inline">lean-toolchain</code>：固定 Lean 版本，保证协作者与 CI 使用同一编译器；</li><li><code class="lean-inline">lakefile.toml</code>：项目名、构建目标、依赖；</li><li><code class="lean-inline">MyProofs/Basic.lean</code>：真正的定义与定理。</li></ul><p>用 <code class="lean-inline">lake new my-proofs</code> 可以生成骨架。工具链本身由 <code class="lean-inline">elan</code> 管理，它会根据 <code class="lean-inline">lean-toolchain</code> 自动切换版本。</p>` },
      { type: 'text', title: 'lean-toolchain 与 lakefile.toml', body: String.raw`<p><code class="lean-inline">lean-toolchain</code> 只有一行，例如：</p><pre class="lean-code"><code>leanprover/lean4:stable</code></pre><p><code class="lean-inline">lakefile.toml</code> 声明项目与依赖：</p><pre class="lean-code"><code>name = "my-proofs"
version = "0.1.0"
defaultTargets = ["MyProofs"]

[[require]]
name = "mathlib"
scope = "leanprover-community"
rev = "master"</code></pre><p>依赖也可以来自本地路径或 Git 仓库。实际项目应把 <code class="lean-inline">rev</code> 固定到某个提交，而不是长期跟随 <code class="lean-inline">master</code>，否则构建结果会随时间变化。</p>` },
      { type: 'text', title: '常用命令', body: String.raw`<pre class="lean-code"><code>lake build                 # 构建全部目标
lake env lean MyProofs/Basic.lean   # 用项目依赖环境检查单个文件
lake exe my-proofs         # 运行可执行目标（若声明）
lake update                # 更新依赖版本</code></pre><p><code class="lean-inline">lake build</code> 会先解析依赖、再编译模块。第一次拉取 mathlib 可能非常慢——这是形式化项目常见的门槛，不是你的代码有问题。</p>` },
      { type: 'text', title: '模块与 import', body: String.raw`<p>Lean 的模块名由文件路径决定。<code class="lean-inline">MyProofs/Basic.lean</code> 对应模块 <code class="lean-inline">MyProofs.Basic</code>；其他文件用 <code class="lean-inline">import MyProofs.Basic</code> 使用它。一个良好的项目会把基础定义、代数结构、主定理分成不同模块，避免所有内容挤在一个文件里。</p><p>命名空间用 <code class="lean-inline">namespace MyProofs</code> ... <code class="lean-inline">end MyProofs</code> 包裹，避免与 mathlib 的名字冲突。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '`lean-toolchain` 固定 Lean 版本，`elan` 据此切换工具链',
      '`lakefile.toml` 声明项目名、构建目标与依赖',
      '`lake build` 构建，`lake env lean <file>` 在项目环境中检查单文件',
      '模块名由文件路径决定，用 `import` 引入其他模块',
      '依赖应固定到具体版本或提交，避免构建漂移'
    ],
    exercises: [
      { id: 'ln10-ex1', type: 'choice', diff: 1,
        question: String.raw`哪个文件用于固定 Lean 编译器版本？`,
        options: ['<code class="lean-inline">lean-toolchain</code>', '<code class="lean-inline">lakefile.toml</code>', '<code class="lean-inline">Basic.lean</code>', '<code class="lean-inline">README.md</code>'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">lean-toolchain</code> 只有一行工具链标识，<code class="lean-inline">elan</code> 读取它并选择对应版本。</p><p><span class="step-tag">Step 2</span><code class="lean-inline">lakefile.toml</code> 管构建配置与依赖，不负责选择编译器版本。</p>` },
      { id: 'ln10-ex2', type: 'choice', diff: 1,
        question: String.raw`构建整个 Lean 项目的命令是？`,
        options: ['<code class="lean-inline">lake build</code>', '<code class="lean-inline">lean run</code>', '<code class="lean-inline">lake new</code>', '<code class="lean-inline">import Mathlib</code>'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">lake build</code> 解析依赖并编译项目目标。</p><p><span class="step-tag">Step 2</span><code class="lean-inline">lake new</code> 创建新项目，<code class="lean-inline">import</code> 是文件内的模块导入语句。</p>` },
      { id: 'ln10-ex3', type: 'choice', diff: 2,
        question: String.raw`在 <code class="lean-inline">lakefile.toml</code> 中声明 mathlib 依赖，通常使用哪个表？`,
        options: ['<code class="lean-inline">[[require]]</code>', '<code class="lean-inline">[[target]]</code>', '<code class="lean-inline">[toolchain]</code>', '<code class="lean-inline">[theorem]</code>'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>Lake 的 TOML 配置用 <code class="lean-inline">[[require]]</code> 数组表声明依赖。</p><p><span class="step-tag">Step 2</span>每个依赖包含 <code class="lean-inline">name</code>、<code class="lean-inline">scope</code>、<code class="lean-inline">rev</code> 等字段。构建目标则由 <code class="lean-inline">[[lean_lib]]</code> / <code class="lean-inline">[[lean_exe]]</code> 等声明。</p>` }
    ]
  },

  /* ---------------- 第 11 章 ---------------- */
  {
    id: 'proof-engineering',
    title: '证明工程：重构与自动化',
    intro: '能跑通的证明不一定是好证明。把长证明拆成可读的中间步骤，控制化简范围，才能让别人（和未来的自己）维护。',
    source: 'MIL 第 5 章 · 证明风格',
    sections: [
      { type: 'text', title: 'have：给中间结论一个名字', body: String.raw`<p><code class="lean-inline">have</code> 在证明内部引入一个局部引理。它既能让目标变短，也能把关键想法命名：</p><pre class="lean-code"><code>example (a b : Nat) (h : a = b) : a + 1 = b + 1 := by
  have h' : a + 1 = b + 1 := by rw [h]
  exact h'</code></pre><p>真实证明里，<code class="lean-inline">have</code> 常用来先证一个技术性等式，再把它当作黑箱使用。命名应描述内容，例如 <code class="lean-inline">h_succ</code>、<code class="lean-inline">h_nonneg</code>，而不是 <code class="lean-inline">h1</code>、<code class="lean-inline">h2</code>。</p>` },
      { type: 'viz', id: 'leanProof', props: { demo: 'calcChain', title: '证明回放 · calc 等式链', tag: 'LEAN 4 · 预置脚本', desc: '把 a = c 拆成 a = b 与 b = c 两段，让每一步理由都写在行尾。' } },
      { type: 'text', title: 'calc：让等式推理可读', body: String.raw`<p><code class="lean-inline">calc</code> 把一串等式（或不等式）排成链，每行末尾写理由：</p><pre class="lean-code"><code>example (a b c : Nat) (hab : a = b) (hbc : b = c) : a = c := by
  calc
    a = b := hab
    _ = c := hbc</code></pre><p>下划线 <code class="lean-inline">_</code> 表示「承接上一行」。数学论文里的多行推导，在 Lean 中几乎可以逐行对应，这正是 <code class="lean-inline">calc</code> 的价值。</p>` },
      { type: 'text', title: '控制自动化：simp only 与自定义引理', body: String.raw`<p>把常用等式注册为 simp 引理，可以让后续证明自动化简：</p><pre class="lean-code"><code>@[simp] theorem add_zero' (n : Nat) : n + 0 = n := rfl

example (n : Nat) : n + 0 = n := by simp</code></pre><p>但全局 simp 集合越大，证明越难预测。工程上更推荐 <code class="lean-inline">simp only [add_zero', ...]</code>，明确列出允许使用的引理。自动化策略（<code class="lean-inline">omega</code>、<code class="lean-inline">linarith</code>、<code class="lean-inline">ring</code>、<code class="lean-inline">aesop</code>）也应作为「收尾」，而不是掩盖尚未想清楚的结构。</p>` },
      { type: 'note', title: '证明风格清单', body: String.raw`<ul class="nice"><li>先写清楚关键中间结论，再用 <code class="lean-inline">have</code> 命名；</li><li>长等式链用 <code class="lean-inline">calc</code>，每行都写理由；</li><li>优先 <code class="lean-inline">simp only</code>，避免全局化简的意外；</li><li>自动化策略只处理机械部分，核心推理保留可读步骤；</li><li>定理名与假设名描述含义，不用无意义的编号。</li></ul>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '`have` 引入局部引理，给中间结论命名',
      '`calc` 把等式/不等式链写成逐行可读的推导',
      '`@[simp]` 注册化简引理，`simp only` 精确控制使用范围',
      '自动化策略用于收尾，不应掩盖证明结构',
      '好证明的标准：正确、可读、可维护'
    ],
    exercises: [
      { id: 'ln11-ex1', type: 'choice', diff: 1,
        question: String.raw`<code class="lean-inline">have h : p := ...</code> 在证明中的作用是？`,
        options: ['引入一个局部引理 h', '关闭当前目标', '声明一个新的类型', '启动归纳法'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">have</code> 在当前位置证明一个中间命题，并把它的证明绑定到名字。</p><p><span class="step-tag">Step 2</span>之后可以在同一证明中使用 <code class="lean-inline">h</code>，让主目标更容易处理。</p>` },
      { id: 'ln11-ex2', type: 'choice', diff: 2,
        question: String.raw`<code class="lean-inline">calc</code> 中下一行开头的 <code class="lean-inline">_</code> 表示？`,
        options: ['承接上一行表达式的结尾', '一个未证明的占位符', '任意自然数', '当前目标'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">calc</code> 的每一行形如 <code class="lean-inline">表达式 = 表达式 := 理由</code>。</p><p><span class="step-tag">Step 2</span>下一行用 <code class="lean-inline">_</code> 承接上一行最后一个表达式，避免重复书写，也让链条在视觉上连续。</p>` },
      { id: 'ln11-ex3', type: 'numeric', diff: 2, answer: 2,
        question: String.raw`在 <code class="lean-inline">calc</code> 链 <code class="lean-inline">a = b := hab</code> 与 <code class="lean-inline">_ = c := hbc</code> 中，一共出现了几个等式证明理由 <em>（填数值）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>第一行理由 <code class="lean-inline">hab : a = b</code>。</p><p><span class="step-tag">Step 2</span>第二行理由 <code class="lean-inline">hbc : b = c</code>。共 2 个理由，最后由传递性拼成 <code class="lean-inline">a = c</code>。</p>` }
    ]
  },

  /* ---------------- 第 12 章 ---------------- */
  {
    id: 'capstone',
    title: '综合实战：从定义到定理',
    intro: '把前四部的能力合在一起：定义一个加法函数，证明它的基本方程，再用归纳证明交换律。',
    source: 'MIL · 综合练习',
    sections: [
      { type: 'text', title: '先定义自己的加法', body: String.raw`<p>不从 <code class="lean-inline">Nat.add</code> 出发，而是自己写一个结构递归的加法：</p><pre class="lean-code"><code>def myAdd : Nat → Nat → Nat
  | n, 0      => n
  | n, m + 1  => myAdd n m + 1</code></pre><p>第一个方程说明「加零不变」，第二个方程把 <code>m + 1</code> 剥成 <code>m</code> 再补回 1。两个方程都是定义，因此都可以用 <code class="lean-inline">rfl</code> 证明：</p><pre class="lean-code"><code>theorem myAdd_zero (n : Nat) : myAdd n 0 = n := rfl

theorem myAdd_succ (n m : Nat) : myAdd n (m + 1) = myAdd n m + 1 := rfl</code></pre>` },
      { type: 'text', title: '证明交换律', body: String.raw`<p>直接对 <code class="lean-inline">myAdd n m = myAdd m n</code> 归纳并不顺手，因为 <code class="lean-inline">myAdd</code> 只在第二个参数上递归。更好的策略是先证明「<code class="lean-inline">myAdd</code> 就是普通加法」，再用普通加法的交换律桥接：</p><pre class="lean-code"><code>theorem myAdd_eq_add (n m : Nat) : myAdd n m = n + m := by
  induction m with
  | zero =>
    simp [myAdd_zero]
  | succ k ih =>
    simp [myAdd_succ, ih, Nat.add_assoc]

theorem myAdd_comm (n m : Nat) : myAdd n m = myAdd m n := by
  rw [myAdd_eq_add, myAdd_eq_add, Nat.add_comm]</code></pre><ul class="nice"><li>基础情形：<code class="lean-inline">myAdd n 0 = n</code>，而 <code class="lean-inline">n + 0 = n</code>，<code class="lean-inline">simp</code> 一并化简；</li><li>归纳步：用 <code class="lean-inline">myAdd_succ</code> 展开左边，用归纳假设 <code class="lean-inline">ih</code> 把 <code class="lean-inline">myAdd n k</code> 换成 <code class="lean-inline">n + k</code>，再用 <code class="lean-inline">Nat.add_assoc</code> 对齐；</li><li>交换律：两次重写把两边都换成普通加法，最后用 <code class="lean-inline">Nat.add_comm</code> 收尾。</li></ul>` },
      { type: 'proof', title: '证明结构复盘', body: String.raw`<p>这段实战包含了一条完整的证明流水线：</p><ol class="nice"><li><strong>定义</strong>：用方程编译器写出结构递归函数，得到两条定义等式；</li><li><strong>引理</strong>：把定义等式命名为 <code class="lean-inline">myAdd_zero</code> / <code class="lean-inline">myAdd_succ</code>，供后续重写；</li><li><strong>归纳</strong>：对 <code class="lean-inline">m</code> 归纳，证明桥接引理 <code class="lean-inline">myAdd_eq_add</code>；</li><li><strong>桥接</strong>：把交换律化归为已知的 <code class="lean-inline">Nat.add_comm</code>，而不是从头再归纳一次。</li></ol><p>这正是 mathlib 中大量定理的缩影：定义 → 基本引理 → 归纳/代数操作 → 复用已知定理收尾。</p>` },
      { type: 'text', title: '接下来可以做什么', body: String.raw`<p>如果你已经能读懂并复现上面的证明，可以继续：</p><ul class="nice"><li>读《Theorem Proving in Lean 4》与《Mathematics in Lean》，把每一章的例子亲手跑一遍；</li><li>在本地安装 Lean 4 + mathlib，给自己定一个小目标（例如形式化一本线性代数教材的一章）；</li><li>学习 mathlib 的命名约定与贡献流程，从修正文档或补一个小引理开始；</li><li>回到本站数学 pathway，把「ε-δ」「紧致性」等证明用 Lean 重写——你会发现严格性有了新的刻度。</li></ul>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '结构递归定义会生成可直接用 `rfl` 证明的定义等式',
      '把定义等式命名为引理，是后续重写的基础',
      '桥接引理 `myAdd n m = n + m` 通过对 m 归纳证明',
      '交换律可复用 `Nat.add_comm` 桥接，而不必重新归纳',
      '典型证明流水线：定义 → 基本引理 → 归纳 → 复用已知定理'
    ],
    exercises: [
      { id: 'ln12-ex1', type: 'choice', diff: 1,
        question: String.raw`按定义 <code class="lean-inline">myAdd n 0</code> 等于？`,
        options: ['<code class="lean-inline">n</code>', '<code class="lean-inline">0</code>', '<code class="lean-inline">myAdd 0 n</code>', '无法计算'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">myAdd</code> 的第一个方程是 <code class="lean-inline">myAdd n 0 = n</code>。</p><p><span class="step-tag">Step 2</span>这是定义等式，因此 <code class="lean-inline">rfl</code> 即可证明。</p>` },
      { id: 'ln12-ex2', type: 'choice', diff: 2,
        question: String.raw`桥接引理 <code class="lean-inline">myAdd_eq_add</code> 的证明对哪个参数做归纳？`,
        options: ['第二个参数 <code class="lean-inline">m</code>', '第一个参数 <code class="lean-inline">n</code>', '两个参数同时', '不需要归纳'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>代码写的是 <code class="lean-inline">induction m with</code>。</p><p><span class="step-tag">Step 2</span>因为 <code class="lean-inline">myAdd</code> 在第二个参数上递归，对 <code class="lean-inline">m</code> 归纳能让 <code class="lean-inline">myAdd_succ</code> 直接展开。</p>` },
      { id: 'ln12-ex3', type: 'numeric', diff: 1, answer: 5,
        question: String.raw`<code class="lean-inline">#eval myAdd 2 3</code> 的结果是 <em>（填数值）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span><code class="lean-inline">myAdd 2 3 = myAdd 2 2 + 1</code>。</p><p><span class="step-tag">Step 2</span>继续展开：<code class="lean-inline">myAdd 2 0 + 1 + 1 + 1 = 2 + 3 = 5</code>。</p>` }
    ]
  }
  ]
});

window.PATHWAYS = window.PATHWAYS || [];
window.PATHWAYS.push({
  id: 'lean',
  name: 'Lean',
  brand: '从命题到证明',
  brandSub: 'LEAN 4 · FORMAL PROOF',
  crumb: 'Lean 首页',
  sig: 'λ',
  accent: '#1D6FA5',
  accentDeep: '#144E76',
  accentWash: '#E8F1F8',
  storageKey: 'mp-progress-lean-v1',
  divisions: window.LEAN_DIVISIONS,
  home: {
    docTitle: '从命题到证明 · Lean 学习之路',
    eyebrow: 'Lean 4 · Formal Proof Pathway',
    title: '让每一步<span class="hl">推理</span>，<br>都成为<span class="hl">可检验的证明</span>。',
    sub: '一条面向零基础的 Lean 4 形式化证明之路：从类型与函数出发，学会用策略组装证明，理解归纳与代数结构，最后把证明组织成可构建的项目。不需要预先安装 Lean，也不必先会函数式编程。',
    statLabels: ['路径章节', '离线实验室', '配套练习', '已完成'],
    roadmap: {
      eyebrow: 'Roadmap',
      title: '四部 · 十二章 · 一条证明主线',
      desc: '每一部对应 Lean 学习的一个阶段：先理解类型，再掌握逻辑，随后进入数学结构，最后落到工程实践。'
    },
    map: {
      eyebrow: 'Ecosystem Map',
      title: '与 Lean 生态的对位',
      desc: 'Lean 不只是一门语言，而是一整套工具链与社区教材。下表把本站章节与这些公开资源对应起来，方便你继续深入。',
      rows: [
        ['TPIL', 'Theorem Proving in Lean 4', '命题即类型、依赖类型、策略、归纳', 'lean-foundations'],
        ['MIL', 'Mathematics in Lean', '集合、代数结构、分析基础、mathlib 工作流', 'lean-math'],
        ['FPIL', 'Functional Programming in Lean', '递归、类型类、单子、可执行程序', 'lean-project'],
        ['mathlib', 'Lean 数学库', '统一的形式化数学库，覆盖代数、拓扑、分析、概率', 'lean-math'],
        ['Lake', '官方构建工具', '工具链固定、依赖管理、模块构建', 'lean-project']
      ]
    },
    note: '<b>离线演示说明：</b>本站是纯静态教学站点，<strong>不包含 Lean 编译器</strong>。所有「证明回放」都基于预置的证明脚本与状态快照，按步播放，不实时运行代码。代码本身取自可运行的 Lean 4 写法；想亲手验证，请复制到本地 Lean 4 项目（见第 IV 部 Lake 一章）。',
    footer: '<b>参考资料：</b><br>' +
      '· Jeremy Avigad, Leonardo de Moura 等，<i>Theorem Proving in Lean 4</i>（TPIL）<br>' +
      '· <i>Mathematics in Lean</i>（MIL）与 <i>Functional Programming in Lean</i>（FPIL）<br>' +
      '· <a href="https://lean-lang.org/" target="_blank" rel="noopener">Lean 官方站点</a> · <a href="https://leanprover-community.github.io/" target="_blank" rel="noopener">Lean 社区</a> · <a href="https://leanprover-community.github.io/mathlib4_docs/" target="_blank" rel="noopener">mathlib4 文档</a><br>' +
      '本站为教学演示项目，Lean 代码示例为原创编写，定理名与语法以 Lean 4 / mathlib 为准。'
  }
});
