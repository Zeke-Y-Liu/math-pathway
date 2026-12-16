/* ============================================================
   物理第三部 · 振动与热 — 波、声与热力学（对应 PHY 203/205/301）
   ============================================================ */
window.PHYSICS_DIVISIONS = window.PHYSICS_DIVISIONS || [];

window.PHYSICS_DIVISIONS.push({
  id: 'waves',
  roman: 'III',
  title: '振动 · 波动与热学',
  shortName: '振动与热',
  princeton: 'PHY 203 · 205 · 301',
  color: '#3E7A4E',
  desc: '振动的传播成为波，分子的无序运动成为热。两套看似无关的现象，共用「能量如何分布」这一条主线。',
  chapters: [

  /* ---------------- 第 1 章 ---------------- */
  {
    id: 'oscillation',
    title: '简谐运动：振动的数学',
    intro: '钟摆、弹簧、音叉、电路中的电流——一切稳定的振动都近似为简谐运动，而它的数学核心只是一个负号：回复力与位移反向。',
    princeton: 'PHY 203 · 第 5 章',
    sections: [
      { type: 'text', title: '回复力与简谐运动', body: String.raw`<p>把弹簧拉长 $x$ 后松手，弹簧力 $F = -kx$ 总把物体拉回平衡位置。代入牛顿第二定律：</p>$$m\frac{d^2x}{dt^2} = -kx \;\Rightarrow\; \frac{d^2x}{dt^2} + \omega^2 x = 0, \qquad \omega = \sqrt{\frac{k}{m}}$$<p>这个微分方程的解是正弦/余弦：</p>$$x(t) = A\cos(\omega t + \varphi)$$<p>振幅 $A$ 与初相 $\varphi$ 由初始条件决定，角频率 $\omega$ 只由系统本身（$k$ 与 $m$）决定——这就是<strong>固有频率</strong>。周期 $T = \dfrac{2\pi}{\omega} = 2\pi\sqrt{\dfrac{m}{k}}$。</p>` },
      { type: 'viz', id: 'shmLab' },
      { type: 'text', title: '速度、加速度与能量', body: String.raw`<p>对 $x(t)$ 求导：</p>$$v = -A\omega\sin(\omega t+\varphi), \qquad a = -A\omega^2\cos(\omega t+\varphi) = -\omega^2 x$$<p>平衡位置（$x=0$）处速度最大、加速度为零；最高点（$x=\pm A$）处速度为零、加速度最大。能量在动能与弹性势能之间往返：</p>$$E = \frac{1}{2}mv^2 + \frac{1}{2}kx^2 = \frac{1}{2}kA^2 = \text{常量}$$<p>总能量只由振幅与劲度系数决定，与相位无关。</p>` },
      { type: 'theorem', title: '单摆：小角近似下的简谐', body: String.raw`<p>摆长 $L$、摆角 $\theta$ 的单摆，切向回复力 $F = -mg\sin\theta$。当 $\theta$ 很小时 $\sin\theta \approx \theta$，于是</p>$$mL\frac{d^2\theta}{dt^2} = -mg\theta \;\Rightarrow\; T = 2\pi\sqrt{\frac{L}{g}}$$<p>周期与摆球质量、振幅（小角下）都无关——伽利略在比萨教堂盯着吊灯摆动时发现的等时性，正是这条公式。它也提供了测量重力加速度的经典方法。</p>` },
      { type: 'example', title: '例题 · 弹簧振子', body: String.raw`<p><strong>问题：</strong>质量 $m = 0.5\ \text{kg}$ 的物块连在劲度系数 $k = 8\ \text{N/m}$ 的弹簧上，求角频率、周期与最大速度（振幅 $A = 0.1\ \text{m}$）。</p><p><strong>解：</strong>$\omega = \sqrt{\dfrac{k}{m}} = \sqrt{\dfrac{8}{0.5}} = 4\ \text{rad/s}$；$T = \dfrac{2\pi}{\omega} = \dfrac{\pi}{2} \approx 1.57\ \text{s}$。</p><p>最大速度出现在平衡位置：$v_{\max} = A\omega = 0.1 \times 4 = 0.4\ \text{m/s}$。最大加速度在端点：$a_{\max} = A\omega^2 = 1.6\ \text{m/s}^2$。</p><p><strong>能量校验：</strong>$E = \frac{1}{2}kA^2 = 0.5 \times 8 \times 0.01 = 0.04\ \text{J}$，与 $\frac{1}{2}mv_{\max}^2 = 0.5 \times 0.5 \times 0.16 = 0.04\ \text{J}$ 一致 ✓。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '简谐运动 $\\frac{d^2x}{dt^2}+\\omega^2x=0$，解为 $x=A\\cos(\\omega t+\\varphi)$',
      '固有角频率 $\\omega=\\sqrt{k/m}$，周期 $T=2\\pi\\sqrt{m/k}$',
      '平衡位置速度最大、加速度为零；端点速度为零、加速度最大',
      '总能量 $E=\\frac{1}{2}kA^2$ 守恒；单摆 $T=2\\pi\\sqrt{L/g}$（小角）'
    ],
    exercises: [
      { id: 'os-ex1', type: 'numeric', diff: 1, answer: 3.14, tolerance: 0.03,
        question: String.raw`弹簧振子质量 $m = 1\ \text{kg}$、劲度系数 $k = 4\ \text{N/m}$，其振动周期为 <em>（填数值，单位 s，保留两位小数）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>周期公式 $T = 2\pi\sqrt{\dfrac{m}{k}}$。</p><p><span class="step-tag">Step 2</span>$T = 2\pi\sqrt{\dfrac{1}{4}} = 2\pi \times 0.5 = \pi \approx 3.14\ \text{s}$。</p><p><span class="step-tag">直觉</span>质量越大越「懒」，周期越长（$T \propto \sqrt{m}$）；弹簧越硬回拉越快，周期越短（$T \propto 1/\sqrt{k}$）。</p>` },
      { id: 'os-ex2', type: 'numeric', diff: 2, answer: 2, tolerance: 0.02,
        question: String.raw`摆长 $L = 1\ \text{m}$ 的单摆做小角振动，取 $g = \pi^2 \approx 9.87\ \text{m/s}^2$，周期为 <em>（填数值，单位 s）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>单摆周期 $T = 2\pi\sqrt{\dfrac{L}{g}}$。</p><p><span class="step-tag">Step 2</span>代入 $L = 1$、$g = \pi^2$：$T = 2\pi\sqrt{\dfrac{1}{\pi^2}} = 2\pi \times \dfrac{1}{\pi} = 2\ \text{s}$。</p><p><span class="step-tag">有趣的事实</span>周期恰为 $2\ \text{s}$ 的单摆称为「秒摆」，摆长约 $0.994\ \text{m}$。早期摆钟正是靠它计时。</p>` },
      { id: 'os-ex3', type: 'numeric', diff: 2, answer: 1, tolerance: 0.01,
        question: String.raw`简谐运动振幅 $A = 0.1\ \text{m}$、角频率 $\omega = 10\ \text{rad/s}$，经过平衡位置时的速度大小为 <em>（填数值，单位 m/s）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>速度 $v = -A\omega\sin(\omega t+\varphi)$，其最大值为 $v_{\max} = A\omega$。</p><p><span class="step-tag">Step 2</span>平衡位置处 $x = 0$，势能全部转化为动能，速度达到最大值：$v = 0.1 \times 10 = 1\ \text{m/s}$。</p><p><span class="step-tag">能量视角</span>$E = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2A^2$，在 $x=0$ 处 $E = \frac{1}{2}mv_{\max}^2$，同样得到 $v_{\max} = A\omega$。</p>` },
      { id: 'os-ex4', type: 'choice', diff: 2,
        question: String.raw`简谐运动的物体经过平衡位置时，下列哪组量同时达到极值？`,
        options: [
          '速度最大，加速度为零',
          '速度为零，加速度最大',
          '速度最大，加速度也最大',
          '速度为零，加速度也为零'
        ],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>平衡位置 $x = 0$：由 $a = -\omega^2x$ 得加速度为零。</p><p><span class="step-tag">Step 2</span>势能 $\frac{1}{2}kx^2$ 最小，动能最大，故速度最大。</p><p><span class="step-tag">对照端点</span>$x = \pm A$ 处恰好相反：速度为零、加速度大小最大。记住「平衡位置看速度，端点看加速度」，判断这类题不会错。</p>` }
    ]
  },

  /* ---------------- 第 2 章 ---------------- */
  {
    id: 'wave',
    title: '波：传播、叠加与驻波',
    intro: '振动在介质中逐点传递，就形成了波。波传播的是能量与信息，而不是介质本身——这是理解声、光与地震波的第一把钥匙。',
    princeton: 'PHY 203 · 第 6 章',
    sections: [
      { type: 'text', title: '波的基本量', body: String.raw`<p>一列沿 $x$ 方向传播的简谐波可写成</p>$$y(x,t) = A\cos(kx - \omega t + \varphi), \qquad k = \frac{2\pi}{\lambda}, \quad \omega = 2\pi f$$<p>波速由介质决定，频率由波源决定，二者的关系为</p>$$v = f\lambda$$<p>声波在空气中约 $340\ \text{m/s}$，光在真空中 $c = 3.0\times10^8\ \text{m/s}$。波从一种介质进入另一种介质时频率不变、波速与波长改变——这是折射的根源。</p>` },
      { type: 'viz', id: 'waveLab' },
      { type: 'text', title: '叠加原理与干涉', body: String.raw`<p>线性介质中，多列波在同一点引起的位移<strong>代数相加</strong>，这就是叠加原理。两列同频率、同方向的波叠加：</p>$$A_{\text{合}} = \sqrt{A_1^2 + A_2^2 + 2A_1A_2\cos\Delta\varphi}$$<p>相位差 $\Delta\varphi = 0$ 时相长（振幅相加），$\Delta\varphi = \pi$ 时相消（振幅相减）。若两波源频率略有差别，合成振幅时强时弱，形成<strong>拍</strong>，拍频为</p>$$f_{\text{拍}} = |f_1 - f_2|$$<p>调音师正是靠听拍音把音叉调到一致。</p>` },
      { type: 'theorem', title: '弦上的驻波', body: String.raw`<p>两端固定的弦上，只有特定波长能形成稳定驻波：</p>$$\lambda_n = \frac{2L}{n}, \qquad f_n = \frac{nv}{2L} \quad (n = 1,2,3,\ldots)$$<p>$n=1$ 为基频，$n=2,3,\ldots$ 为泛音。驻波由两列反向传播的波叠加而成，波节处始终静止、波腹处振幅最大。吉他、小提琴的音高由弦长 $L$、张力与线密度共同决定——按弦改变的就是 $L$。</p>` },
      { type: 'example', title: '例题 · 弦的基频', body: String.raw`<p><strong>问题：</strong>长 $0.5\ \text{m}$ 的弦，波速 $100\ \text{m/s}$，两端固定。求基频与第三谐波频率。</p><p><strong>解：</strong>$f_1 = \dfrac{v}{2L} = \dfrac{100}{1.0} = 100\ \text{Hz}$；$f_3 = 3f_1 = 300\ \text{Hz}$。</p><p>对应的波长分别为 $\lambda_1 = 2L = 1.0\ \text{m}$、$\lambda_3 = \dfrac{2L}{3} \approx 0.333\ \text{m}$。谐波频率都是基频的整数倍，这正是乐音「和谐」的数学基础。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '波速关系 $v=f\\lambda$；波速由介质决定，频率由波源决定',
      '叠加原理：同点位移代数相加；合振幅 $\\sqrt{A_1^2+A_2^2+2A_1A_2\\cos\\Delta\\varphi}$',
      '拍频 $f_{\\text{拍}}=|f_1-f_2|$',
      '两端固定弦的驻波 $f_n=nv/(2L)$，$n=1$ 为基频'
    ],
    exercises: [
      { id: 'wv-ex1', type: 'numeric', diff: 1, answer: 100, tolerance: 0.5,
        question: String.raw`一列波的频率为 $50\ \text{Hz}$、波长为 $2\ \text{m}$，波速为 <em>（填数值，单位 m/s）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>波速关系 $v = f\lambda$。</p><p><span class="step-tag">Step 2</span>$v = 50 \times 2 = 100\ \text{m/s}$。</p><p><span class="step-tag">物理意义</span>频率表示每秒振动 50 次，每次把波形向前推一个波长 $2\ \text{m}$，故每秒前进 $100\ \text{m}$。</p>` },
      { id: 'wv-ex2', type: 'numeric', diff: 2, answer: 100, tolerance: 0.5,
        question: String.raw`长 $0.5\ \text{m}$、两端固定的弦，波速为 $100\ \text{m/s}$，其基频为 <em>（填数值，单位 Hz）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>基频对应 $n = 1$，此时弦长恰为半个波长：$\lambda_1 = 2L = 1.0\ \text{m}$。</p><p><span class="step-tag">Step 2</span>$f_1 = \dfrac{v}{\lambda_1} = \dfrac{100}{1.0} = 100\ \text{Hz}$。</p><p><span class="step-tag">推广</span>第 $n$ 谐波 $f_n = nf_1$。缩短弦长（按弦）会使基频升高——这就是吉他不同品位的音高来源。</p>` },
      { id: 'wv-ex3', type: 'choice', diff: 2,
        question: String.raw`两列同频率、同振幅的相干波在某点相长干涉（振幅最大）的条件是？`,
        options: [
          '两波到该点的路程差为波长的整数倍',
          '两波到该点的路程差为半波长的奇数倍',
          '两波频率必须不同',
          '两波振幅必须不同'
        ],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>同相波源的相位差完全由路程差决定：$\Delta\varphi = \dfrac{2\pi}{\lambda}\Delta r$。</p><p><span class="step-tag">Step 2</span>相长要求 $\Delta\varphi = 2k\pi$，即 $\Delta r = k\lambda$（$k$ 为整数）。</p><p><span class="step-tag">对照</span>相消要求 $\Delta r = \left(k + \frac{1}{2}\right)\lambda$。干涉是「波」最独特的性质：粒子不会因为走不同路程而互相抵消，波会。</p>` },
      { id: 'wv-ex4', type: 'numeric', diff: 2, answer: 3, tolerance: 0.01,
        question: String.raw`频率为 $440\ \text{Hz}$ 与 $443\ \text{Hz}$ 的两列声波同时到达耳中，听到的拍频为 <em>（填数值，单位 Hz）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>拍频公式 $f_{\text{拍}} = |f_1 - f_2|$。</p><p><span class="step-tag">Step 2</span>$f_{\text{拍}} = |440 - 443| = 3\ \text{Hz}$，即每秒听到 3 次强弱起伏。</p><p><span class="step-tag">应用</span>调音时把标准音叉与待调琴弦同时发声，拍频越接近零，音高越准。人耳对几赫兹的拍音非常敏感。</p>` }
    ]
  },

  /* ---------------- 第 3 章 ---------------- */
  {
    id: 'thermo',
    title: '热学：气体、能量与熵',
    intro: '一杯水的分子数比银河系的恒星还多。热力学不追踪每个分子，只用温度、压强、体积与熵四个宏观量，就掌握了能量的流向。',
    princeton: 'PHY 301 · 热物理',
    sections: [
      { type: 'text', title: '温度与理想气体', body: String.raw`<p>温度是分子平均平动动能的度量：$\langle K\rangle = \dfrac{3}{2}k_BT$。大量分子对器壁的碰撞产生压强，宏观上满足<strong>理想气体状态方程</strong>：</p>$$PV = nRT, \qquad R = 8.31\ \text{J/(mol}\cdot\text{K)}$$<p>它把四个宏观量绑在一起：知道三个就能求第四个。温度必须用开尔文（K），$T = t + 273.15$——这是热学计算最常见的失分点。</p>` },
      { type: 'definition', title: '热力学第一定律', body: String.raw`<p>内能变化等于吸收的热量减去气体对外做的功：</p>$$\Delta U = Q - W$$<p>约定 $Q>0$ 表示吸热、$W>0$ 表示气体<strong>对外</strong>做功。几个典型过程：</p><ul class="nice"><li><strong>等容</strong>：$W=0$，$\Delta U = Q$（如密闭容器加热）；</li><li><strong>等温</strong>：$\Delta U = 0$，$Q = W = nRT\ln\frac{V_2}{V_1}$；</li><li><strong>绝热</strong>：$Q=0$，$\Delta U = -W$（快速压缩升温）。</li></ul><p>第一定律是能量守恒在热学中的表述：热量、功、内能是同一枚硬币的三面。</p>` },
      { type: 'viz', id: 'thermoLab' },
      { type: 'text', title: '熵与第二定律', body: String.raw`<p>第一定律不禁止「热量自发从低温流向高温」，但第二定律禁止。熵是系统无序程度的度量，对可逆过程</p>$$dS = \frac{dQ_{\text{可逆}}}{T}, \qquad \Delta S_{\text{总}} \ge 0$$<p>孤立系统的总熵永不减少。这解释了时间之箭：打碎的杯子不会自发复原，不是因为能量不守恒，而是因为复原所需的微观状态数目少得不可思议。$k_B\ln\Omega$（玻尔兹曼熵）把微观状态数 $\Omega$ 与宏观熵联系起来，刻在玻尔兹曼的墓碑上。</p>` },
      { type: 'example', title: '例题 · 等温膨胀做功', body: String.raw`<p><strong>问题：</strong>$1\ \text{mol}$ 理想气体在 $300\ \text{K}$ 下等温膨胀，体积变为原来的 $2$ 倍，求气体对外做的功。</p><p><strong>解：</strong>等温过程中 $P = \dfrac{nRT}{V}$，积分得</p>$$W = \int_{V_1}^{V_2} P\,dV = nRT\ln\frac{V_2}{V_1} = 1 \times 8.31 \times 300 \times \ln 2 \approx 1729\ \text{J}$$<p>由于 $\Delta U = 0$，气体吸收的热量 $Q = W \approx 1729\ \text{J}$，全部转化为对外做功。膨胀时气体「消耗」热量来推活塞，但温度不变。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '理想气体 $PV=nRT$，$R=8.31$；温度必须用开尔文',
      '第一定律 $\\Delta U=Q-W$；等容 $W=0$、等温 $\\Delta U=0$、绝热 $Q=0$',
      '等温功 $W=nRT\\ln(V_2/V_1)$',
      '第二定律：孤立系统总熵不减，$\\Delta S\\ge0$'
    ],
    exercises: [
      { id: 'th-ex1', type: 'numeric', diff: 1, answer: 99.7, tolerance: 0.5,
        question: String.raw`$2\ \text{mol}$ 理想气体在 $300\ \text{K}$ 时占有 $0.05\ \text{m}^3$，其压强约为 <em>（填数值，单位 kPa；取 $R = 8.31$）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>理想气体方程 $PV = nRT$，解得 $P = \dfrac{nRT}{V}$。</p><p><span class="step-tag">Step 2</span>$P = \dfrac{2 \times 8.31 \times 300}{0.05} = \dfrac{4986}{0.05} = 99720\ \text{Pa}$。</p><p><span class="step-tag">换算</span>$99720\ \text{Pa} \approx 99.7\ \text{kPa}$，略低于一个标准大气压 $101.3\ \text{kPa}$——$2$ 摩尔气体在这个体积里确实「差一点」才到常压。</p>` },
      { id: 'th-ex2', type: 'numeric', diff: 3, answer: 1729, tolerance: 5,
        question: String.raw`$1\ \text{mol}$ 理想气体在 $300\ \text{K}$ 下等温膨胀到原体积的 $2$ 倍，对外做功约为 <em>（填数值，单位 J；取 $R = 8.31$，$\ln 2 = 0.693$）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>等温过程 $W = \int P\,dV = nRT\ln\dfrac{V_2}{V_1}$。</p><p><span class="step-tag">Step 2</span>$W = 1 \times 8.31 \times 300 \times 0.693 \approx 1729\ \text{J}$。</p><p><span class="step-tag">能量账本</span>等温意味着 $\Delta U = 0$，由第一定律 $Q = W$：吸收的热量全部变成对外做功，内能没有变化。这与「等容加热」截然不同。</p>` },
      { id: 'th-ex3', type: 'numeric', diff: 2, answer: 150, tolerance: 0.5,
        question: String.raw`某气体吸收 $200\ \text{J}$ 热量，同时对外做功 $50\ \text{J}$，其内能增加 <em>（填数值，单位 J）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>热力学第一定律：$\Delta U = Q - W$。</p><p><span class="step-tag">Step 2</span>$\Delta U = 200 - 50 = 150\ \text{J}$。</p><p><span class="step-tag">符号约定</span>$Q>0$ 吸热、$W>0$ 气体对外做功。若把 $W$ 定义为「外界对气体做功」，公式会变成 $\Delta U = Q + W$——两套约定都常见，务必先看清定义。</p>` },
      { id: 'th-ex4', type: 'choice', diff: 2,
        question: String.raw`关于热力学第二定律，下列说法正确的是？`,
        options: [
          '热量不能自发地从低温物体传向高温物体，而不引起其他变化',
          '热量不可能从低温物体传向高温物体',
          '任何过程中系统的熵都保持不变',
          '第二定律只适用于理想气体'
        ],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>克劳修斯表述必须带上「自发」与「不引起其他变化」这两个限定。冰箱可以把热量从冷藏室搬到室温，但要消耗电能——这不是自发过程。</p><p><span class="step-tag">Step 2</span>不可逆过程熵增加，可逆过程熵不变，故「总熵不减」而非「总熵不变」。</p><p><span class="step-tag">普适性</span>第二定律适用于一切宏观系统，与具体物质模型无关——这正是热力学作为「唯象理论」的力量。</p>` }
    ]
  }
  ]
});
