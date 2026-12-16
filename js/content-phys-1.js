/* ============================================================
   物理第一部 · 力学 — 运动与守恒（对应普林斯顿 PHY 103 力学）
   ============================================================ */
window.PHYSICS_DIVISIONS = window.PHYSICS_DIVISIONS || [];

window.PHYSICS_DIVISIONS.push({
  id: 'mechanics',
  roman: 'I',
  title: '力学 · 运动与守恒',
  shortName: '力学',
  princeton: 'PHY 103 · 力学',
  color: '#2F6F8F',
  desc: '运动学、牛顿定律、能量与动量——描述一切宏观运动的四件工具，也是整条物理 pathway 的地基。',
  chapters: [

  /* ---------------- 第 1 章 ---------------- */
  {
    id: 'kinematics',
    title: '运动学：位置、速度与加速度',
    intro: '物理学的第一问是「物体在哪里、如何运动」。牛顿为回答它发明了微积分——位置、速度、加速度三者由导数与积分串成一条链。',
    princeton: 'PHY 103 · 第 1–2 章',
    sections: [
      { type: 'text', title: '为什么从运动学开始', body: String.raw`<p>一辆车在高速公路上行驶：仪表盘告诉你<strong>此刻</strong>的速度，里程表告诉你<strong>累计</strong>走过多少路。前者是位置的瞬时变化率，后者是速度对时间的累积。物理学的语言从一开始就是微积分的语言。</p><p>普林斯顿 PHY 103 的第一周只做一件事：把「运动」拆成三个可测量的量——<strong>位置</strong> $x(t)$、<strong>速度</strong> $v(t)$、<strong>加速度</strong> $a(t)$。看似简单，但后面所有的受力分析、能量守恒、振动与波动，都以这三者的关系为语法。</p>` },
      { type: 'definition', title: '位置、速度与加速度', body: String.raw`<p>沿直线运动的物体，其位置是时间的函数 $x(t)$。定义</p>$$v(t) = \frac{dx}{dt}, \qquad a(t) = \frac{dv}{dt} = \frac{d^2x}{dt^2}$$<p>反过来，速度曲线下的<strong>面积</strong>是位移，加速度曲线下的面积是速度变化：</p>$$\Delta x = \int_{t_1}^{t_2} v(t)\,dt, \qquad \Delta v = \int_{t_1}^{t_2} a(t)\,dt$$<p>在 $v$–$t$ 图上：<strong>斜率</strong>读加速度，<strong>面积</strong>读位移。这两个「读图」动作是物理直觉的核心，也是运动学实验室每一次拖动的主题。</p>` },
      { type: 'viz', id: 'motionLab' },
      { type: 'text', title: '匀变速直线运动的三个公式', body: String.raw`<p>当加速度 $a$ 为常量时，对 $a(t)$ 积分两次即可得到</p>$$v = v_0 + at, \qquad x = x_0 + v_0t + \frac{1}{2}at^2, \qquad v^2 - v_0^2 = 2a\,(x - x_0)$$<p>第三式由前两式消去 $t$ 得到，在「不知道时间」的问题里最好用。注意这些公式<strong>只对恒定加速度成立</strong>；变加速运动必须回到积分定义，这正体现了微积分相对于初等公式的普遍性。</p>` },
      { type: 'example', title: '例题 · 刹车距离', body: String.raw`<p><strong>问题：</strong>汽车以 $v_0 = 20\ \text{m/s}$ 行驶，司机刹车后获得恒定减速度 $a = -4\ \text{m/s}^2$。求刹车距离与刹车时间。</p><p><strong>解：</strong>用不含时间的第三式，末速度 $v = 0$：</p>$$0 - 20^2 = 2 \times (-4)\,(x - 0) \;\Rightarrow\; x = \frac{400}{8} = 50\ \text{m}$$<p>时间由 $v = v_0 + at$ 得 $t = \frac{0-20}{-4} = 5\ \text{s}$。距离与速度的<strong>平方</strong>成正比——速度翻倍，刹车距离变为四倍。这是交通限速最直接的物理依据。</p>` },
      { type: 'note', title: '物理直觉 · 加速度不是「速度大」', body: String.raw`<p>高速匀速飞行的飞机加速度为零；刚从静止起步的自行车加速度却可以很大。加速度描述的是「速度改变的快慢」，不是速度本身的大小。当 $a$ 与 $v$ <strong>同号</strong>时加速，<strong>异号</strong>时减速——实验室里把 $a$ 拖到负值、$v_0$ 取正值，就能看到速度先减到零再反向增大。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '速度是位置的导数、加速度是速度的导数；反过来面积给出位移与速度变化',
      '匀变速三公式：$v=v_0+at$，$x=x_0+v_0t+\\frac{1}{2}at^2$，$v^2-v_0^2=2a\\Delta x$',
      '$v$–$t$ 图的斜率是加速度、面积是位移',
      '刹车距离与速度平方成正比——这是限速的物理依据'
    ],
    exercises: [
      { id: 'kin-ex1', type: 'choice', diff: 1,
        question: String.raw`一物体从静止开始以 $2\ \text{m/s}^2$ 的恒定加速度运动，$3\ \text{s}$ 末的速度是？`,
        options: [String.raw`$6\ \text{m/s}$`, String.raw`$5\ \text{m/s}$`, String.raw`$9\ \text{m/s}$`, String.raw`$18\ \text{m/s}$`],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>匀变速速度公式：$v = v_0 + at$。</p><p><span class="step-tag">Step 2</span>代入 $v_0 = 0$，$a = 2$，$t = 3$：$v = 0 + 2 \times 3 = 6\ \text{m/s}$。</p><p><span class="step-tag">易错点</span>选项 $9$ 来自把 $\frac{1}{2}at^2$ 当成速度；$9$ 米其实是这 $3$ 秒内的<strong>位移</strong>。速度与位移的单位相同纯属巧合，意义完全不同。</p>` },
      { id: 'kin-ex2', type: 'numeric', diff: 1, answer: 3, tolerance: 0.05,
        question: String.raw`物体从 $45\ \text{m}$ 高处自由下落（$g = 10\ \text{m/s}^2$，初速度为零），落地所需时间为 <em>（填数值，单位 s）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>自由落体是初速为零、加速度 $g$ 的匀加速运动：$h = \frac{1}{2}gt^2$。</p><p><span class="step-tag">Step 2</span>$45 = \frac{1}{2} \times 10 \times t^2 = 5t^2$，故 $t^2 = 9$，$t = 3\ \text{s}$（舍去负根）。</p><p><span class="step-tag">检验</span>落地速度 $v = gt = 30\ \text{m/s}$，用 $v^2 = 2gh = 900$ 复核一致 ✓。</p>` },
      { id: 'kin-ex3', type: 'choice', diff: 2,
        question: String.raw`在速度–时间（$v$–$t$）图像中，图线与时间轴围成的面积表示？`,
        options: ['位移', '加速度', '平均速度', '加速度的变化量'],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>由定义 $\Delta x = \int v\,dt$：把时间轴分成许多小段，每小段内 $v\,\Delta t$ 就是一个小矩形面积。</p><p><span class="step-tag">Step 2</span>所有小矩形面积求和再取极限，正是图线与时间轴之间的面积，故表示<strong>位移</strong>。</p><p><span class="step-tag">对照</span>图线的<strong>斜率</strong> $\frac{\Delta v}{\Delta t}$ 才是加速度。面积读位移、斜率读加速度，是运动学读图的两条铁律。</p>` },
      { id: 'kin-ex4', type: 'numeric', diff: 2, answer: 50, tolerance: 0.5,
        question: String.raw`汽车以 $20\ \text{m/s}$ 行驶，以 $4\ \text{m/s}^2$ 的减速度匀减速直至停止，刹车距离为 <em>（填数值，单位 m）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>已知 $v_0 = 20$、$v = 0$、$a = -4$，求 $x$，选不含时间的公式 $v^2 - v_0^2 = 2ax$。</p><p><span class="step-tag">Step 2</span>$0 - 400 = 2 \times (-4) \times x$，解得 $x = 50\ \text{m}$。</p><p><span class="step-tag">另解</span>先求刹车时间 $t = \frac{20}{4} = 5\ \text{s}$，再用 $x = \frac{v_0 + v}{2}t = 10 \times 5 = 50\ \text{m}$。两条路一致 ✓。</p>` }
    ]
  },

  /* ---------------- 第 2 章 ---------------- */
  {
    id: 'newton',
    title: '牛顿定律与受力分析',
    intro: '运动学只描述「怎么动」，牛顿定律回答「为什么这样动」。核心只有一句：合力决定加速度。',
    princeton: 'PHY 103 · 第 4–5 章',
    sections: [
      { type: 'text', title: '从亚里士多德到牛顿', body: String.raw`<p>亚里士多德认为「力是维持运动的原因」——推着车走，松手车就停。伽利略用斜面实验指出：车停下来是因为<strong>摩擦</strong>，若无摩擦，它将永远匀速前进。牛顿把这一洞察写成第一定律：</p><p><strong>一切物体在不受外力（或合外力为零）时，保持静止或匀速直线运动。</strong></p><p>第一定律的真正内容是「惯性」：物体抗拒运动状态的改变。第二定律进一步量化这种改变有多难——质量就是惯性的度量。</p>` },
      { type: 'definition', title: '牛顿第二定律与第三定律', body: String.raw`<p><strong>第二定律：</strong>物体所受合力与加速度同向，大小满足</p>$$\vec{F}_{\text{net}} = m\vec{a}$$<p>它是<strong>矢量方程</strong>，实际解题时按方向分解：$\sum F_x = ma_x$，$\sum F_y = ma_y$。垂直斜面方向常常加速度为零，于是 $\sum F_\perp = 0$，这是求支持力的关键。</p><p><strong>第三定律：</strong>两物体间的作用力与反作用力<strong>大小相等、方向相反、作用在同一直线上、分别作用于两个物体</strong>。它们不能相互抵消——因为不在同一个物体上。</p>` },
      { type: 'viz', id: 'forceLab' },
      { type: 'text', title: '受力分析的四步法', body: String.raw`<p>几乎所有力学题的起点都是同一张「受力图」：</p><ol class="nice"><li><strong>选对象</strong>：只画研究对象受到的力；</li><li><strong>画重力</strong>：$mg$ 竖直向下；</li><li><strong>画接触力</strong>：支持力 $N$ 垂直于接触面、摩擦力 $f$ 沿接触面、绳张力沿绳；</li><li><strong>建坐标、分解、列方程</strong>：$\sum F = ma$。</li></ol><p>斜面上最常用的分解：沿斜面 $mg\sin\theta$、垂直斜面 $mg\cos\theta$。滑动摩擦力 $f = \mu N$，静摩擦力则在 $0 \le f \le \mu_s N$ 之间自动调节，直到「刚好要滑」才取最大值。</p>` },
      { type: 'example', title: '例题 · 斜面上的滑块', body: String.raw`<p><strong>问题：</strong>质量 $m$ 的滑块放在倾角 $\theta = 30^\circ$ 的斜面上，动摩擦因数 $\mu = 0.2$，$g = 10\ \text{m/s}^2$。求下滑加速度。</p><p><strong>解：</strong>垂直斜面方向无加速度：$N = mg\cos\theta$；沿斜面方向：</p>$$ma = mg\sin\theta - \mu mg\cos\theta \;\Rightarrow\; a = g(\sin\theta - \mu\cos\theta)$$<p>代入：$a = 10 \times (0.5 - 0.2 \times 0.866)$，即 $a \approx 10 \times 0.327 \approx 3.27\ \text{m/s}^2$。</p><p><strong>判据：</strong>当 $\tan\theta > \mu$ 时滑块下滑；否则静摩擦足以维持静止。实验室里拖动 $\theta$ 与 $\mu$，临界角就在 $\tan\theta = \mu$ 处出现。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '第一定律 = 惯性定律；第二定律 $\\vec{F}_{\\text{net}} = m\\vec{a}$ 是矢量方程，要分解',
      '第三定律的作用力与反作用力作用在不同物体上，不能互相抵消',
      '斜面分解：沿斜面 $mg\\sin\\theta$、垂直斜面 $mg\\cos\\theta$',
      '滑动摩擦 $f=\\mu N$；静摩擦在 $0 \\le f \\le \\mu_s N$ 内自动调节',
      '下滑判据：$\\tan\\theta > \\mu$'
    ],
    exercises: [
      { id: 'new-ex1', type: 'numeric', diff: 1, answer: 4, tolerance: 0.01,
        question: String.raw`质量 $5\ \text{kg}$ 的物体受到 $20\ \text{N}$ 的合外力，其加速度为 <em>（填数值，单位 m/s²）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>牛顿第二定律：$F_{\text{net}} = ma$。</p><p><span class="step-tag">Step 2</span>$a = \frac{F}{m} = \frac{20}{5} = 4\ \text{m/s}^2$。</p><p><span class="step-tag">提醒</span>这里 $20\ \text{N}$ 必须是<strong>合力</strong>；若还有摩擦力，要先求合力再除以质量。</p>` },
      { id: 'new-ex2', type: 'choice', diff: 1,
        question: String.raw`倾角为 $\theta$ 的光滑斜面上，质量为 $m$ 的物体所受重力沿斜面向下的分量为？`,
        options: [String.raw`$mg\sin\theta$`, String.raw`$mg\cos\theta$`, String.raw`$mg\tan\theta$`, String.raw`$mg$`],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>把重力 $mg$ 沿斜面与垂直斜面两个方向分解。</p><p><span class="step-tag">Step 2</span>斜面倾角为 $\theta$ 时，重力与斜面法线的夹角也是 $\theta$，故沿斜面分量为 $mg\sin\theta$，垂直分量为 $mg\cos\theta$。</p><p><span class="step-tag">极端检验</span>$\theta = 0$：沿斜面分量应为 $0$，而 $\sin 0 = 0$ ✓；$\theta = 90^\circ$：全部重力沿「斜面」方向，$\sin 90^\circ = 1$ ✓。用极限检验分量公式，比死记更可靠。</p>` },
      { id: 'new-ex3', type: 'numeric', diff: 2, answer: 30, tolerance: 0.5,
        question: String.raw`质量 $10\ \text{kg}$ 的物体放在水平面上，动摩擦因数 $\mu = 0.3$，$g = 10\ \text{m/s}^2$。它滑动时受到的摩擦力为 <em>（填数值，单位 N）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>水平面上支持力 $N = mg = 100\ \text{N}$。</p><p><span class="step-tag">Step 2</span>滑动摩擦 $f = \mu N = 0.3 \times 100 = 30\ \text{N}$，方向与相对运动方向相反。</p><p><span class="step-tag">辨析</span>若物体<strong>静止</strong>，摩擦力不一定等于 $30\ \text{N}$——静摩擦会自动调节到与外力平衡，最大不超过 $\mu_s N$。只有「已经滑动」或「恰好要滑」时才能用 $f = \mu N$。</p>` },
      { id: 'new-ex4', type: 'choice', diff: 2,
        question: String.raw`关于牛顿第三定律的作用力与反作用力，正确的说法是？`,
        options: [
          '大小相等、方向相反，分别作用在两个不同物体上',
          '大小相等、方向相反，作用在同一物体上因而互相抵消',
          '先有作用力，后有反作用力',
          '质量大的物体施力更大，反作用力更小'
        ],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>第三定律强调「相互」：A 对 B 的力与 B 对 A 的力同时产生、同时消失，没有先后。</p><p><span class="step-tag">Step 2</span>二者大小相等、方向相反、沿同一直线，但<strong>作用于不同物体</strong>，因此不能求合力、不能抵消。</p><p><span class="step-tag">经典例子</span>人推墙，墙也推人；人之所以后退，正是因为墙对人的力作用在人身上。选项 B 混淆了「平衡力」（同一物体上）与「作用力–反作用力」。</p>` }
    ]
  },

  /* ---------------- 第 3 章 ---------------- */
  {
    id: 'energy-momentum',
    title: '功、能量与动量',
    intro: '力与运动的细节可以很复杂，但能量与动量两条守恒律能绕过细节直抵答案——这是物理学家最爱用的「捷径」。',
    princeton: 'PHY 103 · 第 6–7 章',
    sections: [
      { type: 'text', title: '功：力在位移上的累积', body: String.raw`<p>恒力做功 $W = F s\cos\theta$；变力则用积分：</p>$$W = \int_{x_1}^{x_2} F(x)\,dx$$<p>功是标量，可正可负：力与位移同向做正功，反向做负功。单位是焦耳（J），$1\ \text{J} = 1\ \text{N}\cdot\text{m}$。把牛顿第二定律两边对位移积分，立刻得到<strong>动能定理</strong>：</p>$$W_{\text{net}} = \Delta K = \frac{1}{2}mv_2^2 - \frac{1}{2}mv_1^2$$<p>「合力做的功 = 动能的变化」——它把复杂的受力过程压缩成一个能量账本。</p>` },
      { type: 'definition', title: '机械能守恒', body: String.raw`<p>重力做功只与高度差有关，可写成势能减少量：$W_G = -\Delta U$，其中 $U = mgh$。若只有重力（或弹簧弹力）做功，则</p>$$K + U = \frac{1}{2}mv^2 + mgh = \text{常量}$$<p>这就是<strong>机械能守恒</strong>。有摩擦时机械能减少，减少量等于摩擦生热 $Q = f\,s_{\text{相对}}$。能量并没有消失，只是从机械能转化为内能——这正是热力学第一定律的雏形。</p>` },
      { type: 'viz', id: 'energyTrack' },
      { type: 'theorem', title: '动量与动量守恒', body: String.raw`<p>定义动量 $\vec{p} = m\vec{v}$。由牛顿第二定律的原始形式 $\vec{F} = \frac{d\vec{p}}{dt}$：若合外力为零，则总动量守恒。</p>$$\sum_i m_i\vec{v}_i = \text{常量} \quad (\text{合外力为零})$$<p>碰撞、爆炸、反冲等问题中，内力远大于外力，动量近似守恒。碰撞按动能是否损失分为：<strong>弹性碰撞</strong>（动能守恒）、<strong>非弹性碰撞</strong>（部分损失）、<strong>完全非弹性碰撞</strong>（碰后同速，损失最大）。</p>` },
      { type: 'viz', id: 'collisionLab' },
      { type: 'example', title: '例题 · 完全非弹性碰撞', body: String.raw`<p><strong>问题：</strong>质量 $m_1 = 2\ \text{kg}$、速度 $v_1 = 6\ \text{m/s}$ 的小球，撞上静止的 $m_2 = 4\ \text{kg}$ 小球并粘在一起。求碰后速度与损失的动能。</p><p><strong>解：</strong>动量守恒：</p>$$m_1v_1 = (m_1 + m_2)v \;\Rightarrow\; v = \frac{2 \times 6}{6} = 2\ \text{m/s}$$<p>动能：碰前 $K_i = \frac{1}{2}\times 2 \times 36 = 36\ \text{J}$；碰后 $K_f = \frac{1}{2}\times 6 \times 4 = 12\ \text{J}$。损失 $24\ \text{J}$ 转化为内能与声能。</p><p><strong>一般结论：</strong>完全非弹性碰撞损失比例 $\frac{m_2}{m_1+m_2}$，当 $m_2 \gg m_1$ 时几乎全部动能损失。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '功是力对位移的累积 $W=\\int F\\,dx$；动能定理 $W_{\\text{net}}=\\Delta K$',
      '只有重力/弹力做功时机械能守恒：$\\frac{1}{2}mv^2+mgh=$ 常量',
      '合外力为零时动量守恒：$\\sum m_i\\vec{v}_i$ 不变',
      '完全非弹性碰撞碰后同速，动能损失最大；弹性碰撞动能也守恒'
    ],
    exercises: [
      { id: 'em-ex1', type: 'numeric', diff: 1, answer: 9, tolerance: 0.05,
        question: String.raw`质量 $2\ \text{kg}$ 的物体以 $3\ \text{m/s}$ 运动，其动能为 <em>（填数值，单位 J）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>动能公式 $K = \frac{1}{2}mv^2$。</p><p><span class="step-tag">Step 2</span>$K = \frac{1}{2} \times 2 \times 3^2 = 9\ \text{J}$。</p><p><span class="step-tag">注意</span>动能与速度<strong>平方</strong>成正比：速度加倍，动能变为四倍。这一点在刹车距离、碰撞破坏力里反复出现。</p>` },
      { id: 'em-ex2', type: 'numeric', diff: 2, answer: 20, tolerance: 0.2,
        question: String.raw`物体从 $20\ \text{m}$ 高处自由落下（$g = 10\ \text{m/s}^2$，不计空气阻力），落地速度大小为 <em>（填数值，单位 m/s）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>只有重力做功，机械能守恒：$mgh = \frac{1}{2}mv^2$。</p><p><span class="step-tag">Step 2</span>质量约去：$v = \sqrt{2gh} = \sqrt{2 \times 10 \times 20} = \sqrt{400} = 20\ \text{m/s}$。</p><p><span class="step-tag">联系</span>与运动学 $v^2 = 2gh$ 完全一致——能量法与运动学在这里殊途同归，但能量法不需要关心过程细节，处理变力与曲面时优势明显。</p>` },
      { id: 'em-ex3', type: 'numeric', diff: 2, answer: 2, tolerance: 0.01,
        question: String.raw`质量 $2\ \text{kg}$ 的小球以 $6\ \text{m/s}$ 撞上静止的 $4\ \text{kg}$ 小球并粘在一起，碰后共同速度为 <em>（填数值，单位 m/s）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>碰撞过程内力远大于外力，动量守恒：$m_1v_1 = (m_1+m_2)v$。</p><p><span class="step-tag">Step 2</span>$v = \frac{2 \times 6}{2 + 4} = \frac{12}{6} = 2\ \text{m/s}$。</p><p><span class="step-tag">检验</span>碰前动量 $12\ \text{kg}\cdot\text{m/s}$，碰后 $6 \times 2 = 12$ ✓；动能从 $36\ \text{J}$ 降到 $12\ \text{J}$，损失的部分转化为内能。</p>` },
      { id: 'em-ex4', type: 'choice', diff: 2,
        question: String.raw`下列哪种情形下，物体的机械能守恒？`,
        options: [
          '只有重力做功（如不计阻力的自由落体）',
          '物体在粗糙水平面上减速滑行',
          '物体被恒定拉力拉着加速上升',
          '物体沿粗糙斜面匀速下滑'
        ],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>机械能守恒的条件：<strong>只有重力或弹力做功</strong>，没有摩擦等非保守力做功，也没有其他外力做功。</p><p><span class="step-tag">Step 2</span>B 中摩擦做负功，机械能转化为内能；C 中拉力做正功，机械能增加；D 中摩擦与重力共同作用，机械能减少（匀速下滑时势能减少量全部转化为热量）。</p><p><span class="step-tag">判据</span>看「除重力、弹力外还有没有力做功」。有，则机械能不守恒，但<strong>总能量</strong>永远守恒。</p>` }
    ]
  }
  ]
});
