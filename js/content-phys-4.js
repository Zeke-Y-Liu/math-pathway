/* ============================================================
   物理第四部 · 近代物理 — 相对论与量子（对应 PHY 208/305）
   ============================================================ */
window.PHYSICS_DIVISIONS = window.PHYSICS_DIVISIONS || [];

window.PHYSICS_DIVISIONS.push({
  id: 'modern',
  roman: 'IV',
  title: '近代物理 · 量子与相对论',
  shortName: '近代物理',
  princeton: 'PHY 208 · 305',
  color: '#5B4B8A',
  desc: '当速度接近光速、尺度小到原子，经典物理轰然失效。相对论重塑时空，量子力学重塑测量——这是二十世纪物理的两场革命。',
  chapters: [

  /* ---------------- 第 1 章 ---------------- */
  {
    id: 'relativity',
    title: '狭义相对论：时间与空间',
    intro: '光速对所有观察者都相同——这一条实验事实，迫使爱因斯坦放弃绝对时间，重建整个时空观。',
    princeton: 'PHY 208 · 第 1 章',
    sections: [
      { type: 'text', title: '两条公设', body: String.raw`<p>1905 年，爱因斯坦以两条公设重建力学：</p><ol class="nice"><li><strong>相对性原理</strong>：一切惯性系中物理定律形式相同；</li><li><strong>光速不变</strong>：真空中光速 $c = 3.0\times10^8\ \text{m/s}$ 与光源、观察者的运动无关。</li></ol><p>第二条与日常直觉尖锐冲突：若你以 $0.5c$ 追赶一束光，你测得的光速仍是 $c$，而不是 $0.5c$。迈克尔逊–莫雷实验早已给出这一事实，只是没人敢相信。爱因斯坦选择了相信实验，代价是放弃「同时性的绝对性」。</p>` },
      { type: 'definition', title: '洛伦兹因子、时间膨胀与长度收缩', body: String.raw`<p>定义速度比 $\beta = \dfrac{v}{c}$ 与洛伦兹因子</p>$$\gamma = \frac{1}{\sqrt{1 - \beta^2}} \ge 1$$<p>相对于事件运动的观察者测得的时间间隔更长（<strong>时间膨胀</strong>），沿运动方向的长度更短（<strong>长度收缩</strong>）：</p>$$\Delta t = \gamma\,\Delta t_0, \qquad L = \frac{L_0}{\gamma}$$<p>$\Delta t_0$ 与 $L_0$ 是随物体一起运动的「固有时间」与「固有长度」。注意收缩只发生在<strong>运动方向</strong>上，垂直方向不变——这是「尺缩」而非「整体缩小」。</p>` },
      { type: 'viz', id: 'relativityLab' },
      { type: 'text', title: '质能等价', body: String.raw`<p>相对论能量与动量满足 $E^2 = (pc)^2 + (mc^2)^2$。静止时 $p=0$，得到最著名的公式</p>$$E_0 = mc^2$$<p>质量本身就是能量的度量：$1\ \text{kg}$ 物质对应 $9\times10^{16}\ \text{J}$，相当于两千万吨 TNT。核反应中「消失」的微量质量，正是恒星与核电站的能量来源。运动时的总能量 $E = \gamma mc^2$，动能 $K = (\gamma - 1)mc^2$——低速时展开即回到 $\frac{1}{2}mv^2$。</p>` },
      { type: 'example', title: '例题 · 高速 μ 子的寿命', body: String.raw`<p><strong>问题：</strong>μ 子的固有寿命 $\Delta t_0 = 2.2\ \mu\text{s}$，以 $\beta = 0.99$ 飞行。地面观察者测得其寿命为多少？</p><p><strong>解：</strong>$\gamma = \dfrac{1}{\sqrt{1 - 0.99^2}} = \dfrac{1}{\sqrt{0.0199}} \approx 7.09$，故</p>$$\Delta t = \gamma\Delta t_0 \approx 7.09 \times 2.2 \approx 15.6\ \mu\text{s}$$<p>寿命被「拉长」了 7 倍，因此 μ 子能穿过远厚于 $2.2\ \mu\text{s} \times c$ 的大气层到达地面。这是时间膨胀最直接的实验证据，也是狭义相对论最早的日常验证之一。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '两条公设：相对性原理 + 光速不变',
      '洛伦兹因子 $\\gamma=1/\\sqrt{1-\\beta^2}$；时间膨胀 $\\Delta t=\\gamma\\Delta t_0$',
      '长度收缩 $L=L_0/\\gamma$ 只发生在运动方向',
      '质能等价 $E_0=mc^2$，$E=\\gamma mc^2$'
    ],
    exercises: [
      { id: 'rel-ex1', type: 'numeric', diff: 1, answer: 1.25, tolerance: 0.01,
        question: String.raw`当 $v = 0.6c$ 时，洛伦兹因子 $\gamma$ 等于 <em>（填数值）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>$\gamma = \dfrac{1}{\sqrt{1-\beta^2}}$，其中 $\beta = 0.6$。</p><p><span class="step-tag">Step 2</span>$1 - 0.36 = 0.64$，$\sqrt{0.64} = 0.8$，故 $\gamma = \dfrac{1}{0.8} = 1.25$。</p><p><span class="step-tag">意义</span>在 $0.6c$ 时时间只慢了 $25\%$；$\gamma$ 在低速时几乎为 $1$，这就是为什么日常感觉不到相对论效应。</p>` },
      { id: 'rel-ex2', type: 'numeric', diff: 2, answer: 1.67, tolerance: 0.02,
        question: String.raw`某粒子的固有寿命为 $1.0\ \mu\text{s}$，以 $v = 0.8c$ 运动。地面观察者测得其寿命为 <em>（填数值，单位 μs）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>先算洛伦兹因子：$\gamma = \dfrac{1}{\sqrt{1-0.8^2}} = \dfrac{1}{0.6} \approx 1.667$。</p><p><span class="step-tag">Step 2</span>时间膨胀：$\Delta t = \gamma\Delta t_0 = 1.667 \times 1.0 \approx 1.67\ \mu\text{s}$。</p><p><span class="step-tag">对称性陷阱</span>粒子自己觉得地面时钟变慢，地面觉得粒子时钟变慢——不矛盾，因为两者测量的是不同的事件对（同时性是相对的）。</p>` },
      { id: 'rel-ex3', type: 'numeric', diff: 2, answer: 80, tolerance: 0.5,
        question: String.raw`一根固有长度 $100\ \text{m}$ 的尺子以 $v = 0.6c$ 沿长度方向运动，地面观察者测得它的长度为 <em>（填数值，单位 m）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>长度收缩公式 $L = \dfrac{L_0}{\gamma}$。</p><p><span class="step-tag">Step 2</span>$\gamma = 1.25$（见上一题），故 $L = \dfrac{100}{1.25} = 80\ \text{m}$。</p><p><span class="step-tag">方向性</span>只有沿运动方向的长度收缩；垂直于运动方向的宽度不变。若尺子横向运动，测得的长度仍是 $100\ \text{m}$。</p>` },
      { id: 'rel-ex4', type: 'numeric', diff: 2, answer: 9e16, tolerance: 1e14,
        question: String.raw`$1\ \text{kg}$ 物质完全转化为能量时释放的静止能量为 <em>（填数值，单位 J；取 $c = 3.0\times10^8\ \text{m/s}$）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>质能方程 $E_0 = mc^2$。</p><p><span class="step-tag">Step 2</span>$c^2 = 9.0\times10^{16}\ \text{m}^2/\text{s}^2$，故 $E_0 = 1 \times 9.0\times10^{16} = 9.0\times10^{16}\ \text{J}$。</p><p><span class="step-tag">量级</span>这约等于 $2\times10^{7}$ 吨 TNT 当量。核裂变只转化约 $0.1\%$ 的质量，就足以点亮一座城市。</p>` }
    ]
  },

  /* ---------------- 第 2 章 ---------------- */
  {
    id: 'quantum-photon',
    title: '量子物理：光子与光电效应',
    intro: '光既是波又是粒子。光电效应以最直接的方式证明：光的能量是一份一份地被吸收的——每一份叫做光子。',
    princeton: 'PHY 208 · 第 2 章',
    sections: [
      { type: 'text', title: '黑体辐射与量子假设', body: String.raw`<p>19 世纪末，经典物理在「黑体辐射」面前崩溃：瑞利–金斯公式预言高频辐射能量趋于无穷（「紫外灾难」），与实验完全相反。1900 年普朗克被迫假设：振子交换能量只能以 $hf$ 为最小单位。他起初只当这是数学技巧，爱因斯坦却在 1905 年指出：<strong>光本身就是由能量为 $hf$ 的粒子组成的</strong>。</p>$$E = hf = \frac{hc}{\lambda}, \qquad h = 6.63\times10^{-34}\ \text{J}\cdot\text{s}$$<p>$h$ 是普朗克常数。用电子伏特表示时，$hc \approx 1240\ \text{eV}\cdot\text{nm}$ 是一个极好用的换算常数：$\lambda = 500\ \text{nm}$ 的光子能量约 $2.48\ \text{eV}$。</p>` },
      { type: 'definition', title: '光电效应方程', body: String.raw`<p>光照射金属，电子吸收一个光子后逸出。能量守恒给出</p>$$hf = W + K_{\max}, \qquad K_{\max} = eV_s$$<p>$W$ 是逸出功（脱离金属所需的最小能量），$V_s$ 是<strong>遏止电压</strong>——加反向电压使光电流恰好为零时的电压。三个关键实验事实只有光子模型能解释：</p><ul class="nice"><li>存在<strong>截止频率</strong> $f_0 = W/h$，低于它无论光多强都不发射电子；</li><li>$K_{\max}$ 只随频率增大，与光强无关；</li><li>光强只影响<strong>光电流大小</strong>（单位时间光子数），不影响单个电子的能量。</li></ul><p>波动说无法解释「弱紫光能打电子、强红光不能」——这正是爱因斯坦获诺贝尔奖的工作。</p>` },
      { type: 'viz', id: 'photoelectricLab' },
      { type: 'text', title: '德布罗意波与波粒二象性', body: String.raw`<p>既然波（光）能表现出粒子性，粒子为何不能表现出波动性？德布罗意假设</p>$$\lambda = \frac{h}{p} = \frac{h}{mv}$$<p>电子经 $100\ \text{V}$ 加速后波长约 $0.12\ \text{nm}$，与原子间距同量级——戴维孙–革末实验用电子衍射证实了这一点。电子显微镜正是利用「能量越高、波长越短、分辨越细」的原理。波粒二象性不是「有时是波有时是粒子」的权宜之计，而是量子客体在不同测量下的两种互补面貌。</p>` },
      { type: 'example', title: '例题 · 光子的能量', body: String.raw`<p><strong>问题：</strong>波长 $500\ \text{nm}$ 的绿光，单个光子能量是多少电子伏特？</p><p><strong>解：</strong>用 $hc = 1240\ \text{eV}\cdot\text{nm}$：</p>$$E = \frac{hc}{\lambda} = \frac{1240}{500} = 2.48\ \text{eV}$$<p>换算成焦耳：$2.48 \times 1.6\times10^{-19} \approx 3.97\times10^{-19}\ \text{J}$。若用钠（$W = 2.28\ \text{eV}$）做阴极，$K_{\max} = 0.20\ \text{eV}$，遏止电压约 $0.20\ \text{V}$——绿光刚刚能打出电子。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '光子能量 $E=hf=hc/\\lambda$；$hc\\approx1240\\ \\text{eV}\\cdot\\text{nm}$',
      '光电效应 $hf=W+K_{\\max}$，$K_{\\max}=eV_s$',
      '截止频率 $f_0=W/h$；光强只影响电流大小，不影响电子能量',
      '德布罗意波长 $\\lambda=h/p$，波粒二象性'
    ],
    exercises: [
      { id: 'qp-ex1', type: 'numeric', diff: 1, answer: 2.48, tolerance: 0.02,
        question: String.raw`波长 $500\ \text{nm}$ 的光子能量约为 <em>（填数值，单位 eV；取 $hc = 1240\ \text{eV}\cdot\text{nm}$）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>光子能量 $E = \dfrac{hc}{\lambda}$。</p><p><span class="step-tag">Step 2</span>$E = \dfrac{1240}{500} = 2.48\ \text{eV}$。</p><p><span class="step-tag">速算</span>记住 $1240/\lambda(\text{nm})$ 这个公式，可见光（$400$–$700\ \text{nm}$）的光子能量就落在 $1.8$–$3.1\ \text{eV}$ 之间——正是化学反应与视觉分子的能量尺度。</p>` },
      { id: 'qp-ex2', type: 'numeric', diff: 2, answer: 1, tolerance: 0.02,
        question: String.raw`某金属逸出功 $W = 2.0\ \text{eV}$，用 $3.0\ \text{eV}$ 的光子照射，逸出电子的最大动能为 <em>（填数值，单位 eV）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>光电效应方程 $hf = W + K_{\max}$。</p><p><span class="step-tag">Step 2</span>$K_{\max} = 3.0 - 2.0 = 1.0\ \text{eV}$。</p><p><span class="step-tag">辨识</span>若光子能量低于逸出功，则一个电子也打不出来；增大光强只是增加光子数，无法弥补单个光子能量不足。这就是「截止频率」存在的意义。</p>` },
      { id: 'qp-ex3', type: 'numeric', diff: 2, answer: 1.5, tolerance: 0.02,
        question: String.raw`光电实验中逸出电子的最大动能为 $1.5\ \text{eV}$，则遏止电压为 <em>（填数值，单位 V）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>遏止电压满足 $eV_s = K_{\max}$。</p><p><span class="step-tag">Step 2</span>$V_s = \dfrac{K_{\max}}{e} = 1.5\ \text{V}$（以电子伏特为单位时，数值直接相等）。</p><p><span class="step-tag">实验意义</span>调节反向电压直到光电流为零，读出电压即得 $K_{\max}$。这是密立根验证爱因斯坦方程的关键测量。</p>` },
      { id: 'qp-ex4', type: 'numeric', diff: 3, answer: 0.663, tolerance: 0.01,
        question: String.raw`动量 $p = 1.0\times10^{-24}\ \text{kg}\cdot\text{m/s}$ 的电子，其德布罗意波长约为 <em>（填数值，单位 nm；取 $h = 6.63\times10^{-34}\ \text{J}\cdot\text{s}$）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>德布罗意关系 $\lambda = \dfrac{h}{p}$。</p><p><span class="step-tag">Step 2</span>$\lambda = \dfrac{6.63\times10^{-34}}{1.0\times10^{-24}} = 6.63\times10^{-10}\ \text{m}$。</p><p><span class="step-tag">换算</span>$6.63\times10^{-10}\ \text{m} = 0.663\ \text{nm}$，与原子尺度相当，因此电子衍射能被晶体观察到。宏观物体（如 $1\ \text{kg}$、$1\ \text{m/s}$）的波长约 $10^{-34}\ \text{m}$，完全无法探测——量子效应被「平均掉」了。</p>` }
    ]
  },

  /* ---------------- 第 3 章 ---------------- */
  {
    id: 'quantum-structure',
    title: '能级与量子结构',
    intro: '把电子关进一个「盒子」，它的能量只能取分立的值。能级量子化解释了原子光谱、化学键与激光——这是量子力学的第一份成绩单。',
    princeton: 'PHY 208 · 第 3–4 章',
    sections: [
      { type: 'text', title: '玻尔模型与原子光谱', body: String.raw`<p>氢原子光谱是分立的线状谱，而不是连续彩虹——这直接说明原子内部能量是<strong>量子化</strong>的。玻尔提出：电子只能在特定轨道上运动，轨道间跃迁时吸收或辐射光子：</p>$$E_n = -\frac{13.6}{n^2}\ \text{eV}, \qquad h\nu = E_m - E_n$$<p>$n=1$ 是基态（$-13.6\ \text{eV}$），$n \to \infty$ 对应电离（$0\ \text{eV}$）。$n=2 \to 1$ 的跃迁发出 $10.2\ \text{eV}$ 的光子，波长约 $121.6\ \text{nm}$，属于紫外（莱曼系）。可见光的巴尔末系来自 $n \ge 3 \to 2$ 的跃迁。</p>` },
      { type: 'viz', id: 'quantumWellLab' },
      { type: 'definition', title: '无限深方势阱', body: String.raw`<p>把电子限制在宽 $L$ 的一维盒子中，边界处波函数必须为零。满足这一条件的驻波只有 $\lambda_n = \dfrac{2L}{n}$，结合德布罗意关系得</p>$$E_n = \frac{n^2h^2}{8mL^2}, \qquad n = 1,2,3,\ldots$$<p>能量与 $n^2$ 成正比、与 $L^2$ 成反比。盒子越小，能级间隔越大——这就是量子点（quantum dot）能通过尺寸调色的原因。注意 $n=0$ 不存在：基态能量 $E_1 > 0$，粒子永远无法「完全静止」，这是不确定性原理的直接体现。</p>` },
      { type: 'theorem', title: '海森堡不确定性原理', body: String.raw`<p>位置与动量不能同时被无限精确地确定：</p>$$\Delta x\,\Delta p \ge \frac{\hbar}{2}, \qquad \hbar = \frac{h}{2\pi}$$<p>它不是测量技术不够好的问题，而是量子客体的内在属性：如果位置完全确定（$\Delta x \to 0$），动量就必须完全不确定，波函数将包含所有动量成分。类似地 $\Delta E\,\Delta t \ge \hbar/2$ 解释了激发态为何有「寿命宽度」。</p>` },
      { type: 'example', title: '例题 · 氢原子的跃迁光子', body: String.raw`<p><strong>问题：</strong>氢原子从 $n=2$ 跃迁到 $n=1$，求光子能量与波长。</p><p><strong>解：</strong>$E_2 = -\dfrac{13.6}{4} = -3.4\ \text{eV}$，$E_1 = -13.6\ \text{eV}$，故</p>$$\Delta E = E_2 - E_1 = 10.2\ \text{eV}$$<p>波长用 $hc = 1240\ \text{eV}\cdot\text{nm}$：$\lambda = \dfrac{1240}{10.2} \approx 121.6\ \text{nm}$。这是氢原子莱曼 α 线，天文学中用来寻找星际氢云——宇宙中最丰富的元素留下的指纹。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '氢原子能级 $E_n=-13.6/n^2\\ \\text{eV}$，跃迁光子 $h\\nu=E_m-E_n$',
      '无限深方势阱 $E_n=n^2h^2/(8mL^2)$，基态能量不为零',
      '不确定性原理 $\\Delta x\\Delta p\\ge\\hbar/2$',
      '谱线波长可用 $\\lambda=hc/\\Delta E$，$hc\\approx1240\\ \\text{eV}\\cdot\\text{nm}$'
    ],
    exercises: [
      { id: 'qs-ex1', type: 'numeric', diff: 1, answer: 10.2, tolerance: 0.05,
        question: String.raw`氢原子从 $n = 2$ 跃迁到 $n = 1$ 时发出的光子能量为 <em>（填数值，单位 eV）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>氢原子能级 $E_n = -\dfrac{13.6}{n^2}\ \text{eV}$。</p><p><span class="step-tag">Step 2</span>$E_2 = -3.4\ \text{eV}$，$E_1 = -13.6\ \text{eV}$，故 $\Delta E = -3.4 - (-13.6) = 10.2\ \text{eV}$。</p><p><span class="step-tag">注意</span>能级是负值（束缚态），跃迁放能时 $\Delta E > 0$。光子能量等于两能级之<strong>差</strong>，不是绝对值之和。</p>` },
      { id: 'qs-ex2', type: 'numeric', diff: 1, answer: 18, tolerance: 0.1,
        question: String.raw`无限深方势阱中粒子的基态能量为 $2\ \text{eV}$，则 $n = 3$ 能级的能量为 <em>（填数值，单位 eV）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>方势阱能级 $E_n \propto n^2$，即 $E_n = n^2E_1$。</p><p><span class="step-tag">Step 2</span>$E_3 = 3^2 \times 2 = 18\ \text{eV}$。</p><p><span class="step-tag">对比氢原子</span>氢原子 $E_n \propto -1/n^2$（越往上越密），方势阱 $E_n \propto n^2$（越往上越疏）。两种「量子化」的间距规律相反，源于势能形状不同。</p>` },
      { id: 'qs-ex3', type: 'numeric', diff: 2, answer: 121.6, tolerance: 0.5,
        question: String.raw`能量为 $10.2\ \text{eV}$ 的光子，其波长约为 <em>（填数值，单位 nm；取 $hc = 1240\ \text{eV}\cdot\text{nm}$）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>$\lambda = \dfrac{hc}{E}$。</p><p><span class="step-tag">Step 2</span>$\lambda = \dfrac{1240}{10.2} \approx 121.6\ \text{nm}$。</p><p><span class="step-tag">光谱定位</span>$121.6\ \text{nm}$ 在紫外区，肉眼不可见。氢原子可见的巴尔末线（如 $656\ \text{nm}$ 的 Hα）来自 $n=3 \to 2$ 跃迁，能量只有 $1.89\ \text{eV}$。</p>` },
      { id: 'qs-ex4', type: 'choice', diff: 2,
        question: String.raw`关于海森堡不确定性原理，正确的理解是？`,
        options: [
          '位置测得越精确，动量的不确定度就越大，这是量子客体的内在属性',
          '只要仪器足够精密，就能同时精确测定位置与动量',
          '它说明量子力学是不完备的临时理论',
          '它只对电子成立，对质子与中子不成立'
        ],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>$\Delta x\,\Delta p \ge \hbar/2$ 是波函数的数学性质：位置分布越窄，动量分布必然越宽（两者互为傅里叶变换）。</p><p><span class="step-tag">Step 2</span>因此不是「仪器不够好」，而是「同时具有确定位置与动量的状态根本不存在」。测量精度的提高无法突破这一界限。</p><p><span class="step-tag">普适性</span>对所有量子客体（电子、质子、原子、甚至宏观物体的量子态）都成立，只是宏观物体的 $\hbar$ 效应被平均得无法察觉。</p>` }
    ]
  }
  ]
});
