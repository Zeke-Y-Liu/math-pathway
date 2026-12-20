/* ============================================================
   物理第二部 · 电磁学 — 场与电路（对应普林斯顿 PHY 104 电磁学）
   ============================================================ */
window.PHYSICS_DIVISIONS = window.PHYSICS_DIVISIONS || [];

window.PHYSICS_DIVISIONS.push({
  id: 'em',
  roman: 'II',
  title: '电磁学 · 场与电路',
  shortName: '电磁学',
  princeton: 'PHY 104 · 电磁学',
  color: '#B8860B',
  desc: '从库仑定律到麦克斯韦方程组：电荷产生场，场驱动电流，变化的磁场又生出电场——现代文明的底层语法。',
  chapters: [

  /* ---------------- 第 1 章 ---------------- */
  {
    id: 'electrostatics',
    title: '静电学：电荷、场与电势',
    intro: '两个电荷不必接触就能相互作用。为了不用「超距作用」解释它，物理学家发明了「场」——一个充满空间、可被测量的实体。',
    princeton: 'PHY 104 · 第 1–3 章',
    sections: [
      { type: 'text', title: '电荷与库仑定律', body: String.raw`<p>摩擦过的琥珀能吸引纸屑，这是人类最早认识的电磁现象。电荷有两种，同种相斥、异种相吸，且<strong>电荷守恒</strong>：孤立系统总电荷量不变。库仑用扭秤测出了相互作用力：</p>$$F = k\frac{|q_1q_2|}{r^2}, \qquad k = \frac{1}{4\pi\varepsilon_0} \approx 9.0\times10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$$<p>平方反比的形式与万有引力完全同构——这并非巧合，两者都源于三维空间中「通量守恒」的几何事实。正因如此，高斯定律才会如此简洁。</p>` },
      { type: 'definition', title: '电场强度与电场线', body: String.raw`<p>把试探电荷 $q_0$ 放入空间某点，测得受力 $\vec{F}$，则定义该点的电场强度</p>$$\vec{E} = \frac{\vec{F}}{q_0}$$<p>点电荷的场：$E = k\dfrac{|Q|}{r^2}$，方向从正电荷指向外、从负电荷指向内。多个电荷的场按<strong>矢量叠加</strong>。电场线是场的可视化：从正电荷出发、终止于负电荷，切线方向即场方向，疏密表示强弱，且<strong>永不相交</strong>（否则该点场方向不唯一）。</p>` },
      { type: 'viz', id: 'fieldLab' },
      { type: 'theorem', title: '高斯定律', body: String.raw`<p>通过任意闭合曲面的电通量，只由面内包围的净电荷决定：</p>$$\oint_S \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}$$<p>它的威力在于「选对曲面」：球对称选球面、轴对称选圆柱面、面对称选柱面，场强可提到积分号外。例如均匀带电球壳内部 $Q_{\text{enc}} = 0$，故内部场强处处为零——这是库仑平方反比的直接推论，也是静电屏蔽的原理。</p>` },
      { type: 'text', title: '电势与电势能', body: String.raw`<p>电场力做功与路径无关，故可定义电势能 $U = qV$。点电荷的电势取无穷远为零点：</p>$$V = k\frac{Q}{r}, \qquad E_r = -\frac{dV}{dr}$$<p>电势是标量，叠加时直接代数相加，比矢量场方便得多。电子伏特（eV）是原子尺度的能量单位：$1\ \text{eV} = 1.6\times10^{-19}\ \text{J}$，它将在量子物理中反复出现。</p>` },
      { type: 'example', title: '例题 · 中点场强的叠加', body: String.raw`<p><strong>问题：</strong>$q_1 = +4\ \mu\text{C}$ 与 $q_2 = -4\ \mu\text{C}$ 相距 $0.2\ \text{m}$，求连线中点的场强。</p><p><strong>解：</strong>中点到两电荷距离均为 $r = 0.1\ \text{m}$，各自产生的场强大小</p>$$E_1 = E_2 = k\frac{4\times10^{-6}}{0.1^2} = 9.0\times10^9 \times 4\times10^{-4} = 3.6\times10^6\ \text{N/C}$$<p>$q_1$ 在中点产生指向 $q_2$ 的场，$q_2$ 在中点也产生指向 $q_2$ 的场，两者<strong>同向叠加</strong>：$E = 7.2\times10^6\ \text{N/C}$，方向由正电荷指向负电荷。</p><p><strong>对照</strong>若两电荷同号，中点场强大小相等方向相反，合场为零——这正是「场是矢量」的体现。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '库仑定律 $F=k|q_1q_2|/r^2$，$k\\approx9.0\\times10^9$',
      '场强 $\\vec{E}=\\vec{F}/q_0$；点电荷 $E=k|Q|/r^2$，多电荷矢量叠加',
      '高斯定律 $\\oint\\vec{E}\\cdot d\\vec{A}=Q_{\\text{enc}}/\\varepsilon_0$；球壳内部场强为零',
      '电势 $V=kQ/r$ 是标量，叠加时代数相加；$E=-dV/dr$'
    ],
    exercises: [
      { id: 'el-ex1', type: 'numeric', diff: 1, answer: 3.6, tolerance: 0.05,
        question: String.raw`真空中两个电荷量均为 $2\ \mu\text{C}$ 的点电荷相距 $0.1\ \text{m}$，相互作用力为 <em>（填数值，单位 N；取 $k = 9.0\times10^9$）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>库仑定律：$F = k\dfrac{q_1q_2}{r^2}$。</p><p><span class="step-tag">Step 2</span>代入 $q_1q_2 = (2\times10^{-6})^2 = 4\times10^{-12}$，$r^2 = 0.01$：</p><p>$$F = 9.0\times10^9 \times \frac{4\times10^{-12}}{0.01} = 3.6\ \text{N}$$</p><p><span class="step-tag">量级直觉</span>$3.6\ \text{N}$ 约等于托起一个鸡蛋的力——对两个微库仑的电荷而言已经相当可观，说明电磁力比引力强得多。</p>` },
      { id: 'el-ex2', type: 'numeric', diff: 2, answer: 900000, tolerance: 5000,
        question: String.raw`点电荷 $Q = 4\ \mu\text{C}$ 在距其 $0.2\ \text{m}$ 处产生的场强大小为 <em>（填数值，单位 N/C；取 $k = 9.0\times10^9$）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>点电荷场强 $E = k\dfrac{Q}{r^2}$。</p><p><span class="step-tag">Step 2</span>$E = 9.0\times10^9 \times \dfrac{4\times10^{-6}}{0.04} = 9.0\times10^9 \times 1\times10^{-4} = 9.0\times10^5\ \text{N/C}$。</p><p><span class="step-tag">方向</span>若 $Q$ 为正，场强沿径向向外；为负则指向电荷。场强大小与电荷量成正比、与距离平方成反比。</p>` },
      { id: 'el-ex3', type: 'choice', diff: 2,
        question: String.raw`关于电场线，下列说法正确的是？`,
        options: [
          '电场线从正电荷出发，终止于负电荷或延伸至无穷远',
          '电场线可以相交，交点处场强最大',
          '电场线是带电粒子的运动轨迹',
          '电场线越密的地方电势越高'
        ],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>电场线起于正电荷、止于负电荷（或伸向无穷远），这是场的「方向」定义决定的。</p><p><span class="step-tag">Step 2</span>若两条电场线相交，交点处场强将有两个方向，与「每点场强唯一」矛盾，故不能相交。</p><p><span class="step-tag">辨析</span>电场线不是轨迹：粒子的轨迹由初速度与受力共同决定，只有初速为零且场线为直线时两者才重合。疏密表示<strong>场强</strong>大小，与电势高低没有直接对应。</p>` },
      { id: 'el-ex4', type: 'numeric', diff: 2, answer: 180000, tolerance: 2000,
        question: String.raw`取无穷远处电势为零，点电荷 $Q = 4\ \mu\text{C}$ 在距其 $0.2\ \text{m}$ 处的电势为 <em>（填数值，单位 V；取 $k = 9.0\times10^9$）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>点电荷电势 $V = k\dfrac{Q}{r}$。</p><p><span class="step-tag">Step 2</span>$V = 9.0\times10^9 \times \dfrac{4\times10^{-6}}{0.2} = 1.8\times10^5\ \text{V}$。</p><p><span class="step-tag">与场强对照</span>$E = kQ/r^2$ 随距离平方衰减，$V = kQ/r$ 只随距离一次方衰减——所以「远处电势归零」比「远处场强归零」慢得多。两者由 $E = -dV/dr$ 相连。</p>` }
    ]
  },

  /* ---------------- 第 2 章 ---------------- */
  {
    id: 'circuits',
    title: '电路：电流、电阻与电容',
    intro: '让电荷持续定向流动，就有了电流。欧姆定律给出电压与电流的线性关系，串并联法则让复杂电路化为简单账本。',
    princeton: 'PHY 104 · 第 6–7 章',
    sections: [
      { type: 'text', title: '电流与欧姆定律', body: String.raw`<p>电流是单位时间通过截面的电荷量：$I = \dfrac{dQ}{dt}$，单位安培（A）。在导体中，电场驱动自由电子漂移，漂移速度其实很慢（约 $10^{-4}\ \text{m/s}$），但电场以接近光速建立，所以灯「一按就亮」。</p><p>对多数金属，在温度不变时电压与电流成正比：</p>$$V = IR$$<p>比例系数 $R$ 是电阻，单位欧姆（$\Omega$）。电阻由材料与几何决定：$R = \rho\dfrac{L}{A}$——越长越阻、越粗越通。欧姆定律不是「自然定律」而是<strong>经验规律</strong>，二极管、灯丝都不服从它。</p>` },
      { type: 'definition', title: '串联与并联', body: String.raw`<p><strong>串联</strong>：电流处处相同，电压分配。</p>$$R_{\text{串}} = R_1 + R_2 + \cdots, \qquad I = \frac{U}{R_1 + R_2}$$<p><strong>并联</strong>：电压处处相同，电流分配。</p>$$\frac{1}{R_{\text{并}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots, \qquad I_1R_1 = I_2R_2$$<p>并联总电阻<strong>小于任一支路</strong>——多开一条路，交通总是更顺畅。家里的电器都是并联的：各自独立工作，电压都是 $220\ \text{V}$。</p>` },
      { type: 'viz', id: 'circuitLab' },
      { type: 'text', title: '电功率与焦耳热', body: String.raw`<p>电流做功的功率为</p>$$P = VI = I^2R = \frac{V^2}{R}$$<p>在纯电阻中，电能全部转化为内能，$Q = Pt = I^2Rt$，这就是焦耳定律。远距离输电采用<strong>高压</strong>，正是因为 $P_{\text{损}} = I^2R$：电压升高十倍，同样功率下电流降为十分之一，线路损耗降为百分之一。</p>` },
      { type: 'definition', title: 'RC 电路与时间常数', body: String.raw`<p>电容 $C = Q/V$ 储存电荷。通过电阻给电容充电时，电荷按指数规律增长：</p>$$q(t) = Q_0\left(1 - e^{-t/RC}\right), \qquad \tau = RC$$<p>时间常数 $\tau$ 是「充到 $63\%$」所需时间；经过 $5\tau$ 可视为充满。放电则反过来：$q(t) = Q_0e^{-t/RC}$。这个指数衰减是所有「一阶弛豫过程」的通用模板，从神经细胞膜电位到放射性衰变都遵循同一形式。</p>` },
      { type: 'example', title: '例题 · 并联电路', body: String.raw`<p><strong>问题：</strong>$12\ \text{V}$ 电源（内阻不计）接 $R_1 = 6\ \Omega$ 与 $R_2 = 3\ \Omega$ 并联，求总电流与各支路电流。</p><p><strong>解：</strong>等效电阻</p>$$\frac{1}{R} = \frac{1}{6} + \frac{1}{3} = \frac{1}{2} \;\Rightarrow\; R = 2\ \Omega$$<p>总电流 $I = \dfrac{12}{2} = 6\ \text{A}$；并联电压相同，故 $I_1 = \dfrac{12}{6} = 2\ \text{A}$，$I_2 = \dfrac{12}{3} = 4\ \text{A}$。校验：$2 + 4 = 6\ \text{A}$ ✓。电阻小的支路分到更大的电流——「电流走捷径」。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '欧姆定律 $V=IR$；电阻 $R=\\rho L/A$',
      '串联电阻相加、电流相同；并联电阻倒数相加、电压相同',
      '功率 $P=VI=I^2R=V^2/R$；高压输电减小 $I^2R$ 损耗',
      'RC 时间常数 $\\tau=RC$；充电 $q=Q_0(1-e^{-t/\\tau})$'
    ],
    exercises: [
      { id: 'ci-ex1', type: 'numeric', diff: 1, answer: 9, tolerance: 0.01,
        question: String.raw`$6\ \Omega$ 与 $3\ \Omega$ 的两个电阻串联，总电阻为 <em>（填数值，单位 Ω）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>串联电路只有一条通路，电流依次通过两个电阻。</p><p><span class="step-tag">Step 2</span>$R = R_1 + R_2 = 6 + 3 = 9\ \Omega$。</p><p><span class="step-tag">微观图像</span>电阻正比于长度，串联相当于把导体接长，故电阻相加。</p>` },
      { id: 'ci-ex2', type: 'numeric', diff: 2, answer: 2, tolerance: 0.01,
        question: String.raw`$6\ \Omega$ 与 $3\ \Omega$ 的两个电阻并联，等效电阻为 <em>（填数值，单位 Ω）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>并联公式：$\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2} = \dfrac{1}{6} + \dfrac{1}{3} = \dfrac{1}{2}$。</p><p><span class="step-tag">Step 2</span>故 $R = 2\ \Omega$。</p><p><span class="step-tag">快速公式</span>两个电阻并联可写成「积除以和」：$R = \dfrac{R_1R_2}{R_1+R_2} = \dfrac{18}{9} = 2\ \Omega$。结果必然小于较小的电阻 $3\ \Omega$，可用来快速检验。</p>` },
      { id: 'ci-ex3', type: 'numeric', diff: 2, answer: 36, tolerance: 0.1,
        question: String.raw`$12\ \text{V}$ 电压加在 $4\ \Omega$ 的电阻上，其消耗的电功率为 <em>（填数值，单位 W）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>选含已知量的功率公式 $P = \dfrac{V^2}{R}$。</p><p><span class="step-tag">Step 2</span>$P = \dfrac{144}{4} = 36\ \text{W}$。</p><p><span class="step-tag">另路</span>先求 $I = 3\ \text{A}$，再算 $P = VI = 12 \times 3 = 36\ \text{W}$ ✓。三个功率公式等价，选最省事的那一个。</p>` },
      { id: 'ci-ex4', type: 'numeric', diff: 2, answer: 0.2, tolerance: 0.005,
        question: String.raw`$R = 2\ \text{k}\Omega$、$C = 100\ \mu\text{F}$ 组成的 RC 电路，时间常数为 <em>（填数值，单位 s）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>时间常数 $\tau = RC$，注意换算成国际单位。</p><p><span class="step-tag">Step 2</span>$R = 2\times10^3\ \Omega$，$C = 100\times10^{-6}\ \text{F}$，故</p><p>$$\tau = 2\times10^3 \times 100\times10^{-6} = 0.2\ \text{s}$$</p><p><span class="step-tag">意义</span>约 $0.2\ \text{s}$ 充到 $63\%$，约 $1\ \text{s}$（$5\tau$）基本充满。$\tau$ 越大，充放电越慢。</p>` }
    ]
  },

  /* ---------------- 第 3 章 ---------------- */
  {
    id: 'magnetism',
    title: '磁场与电磁感应',
    intro: '电与磁本是一体两面：电流产生磁场，变化的磁场又生出电场。法拉第的线圈实验点亮了电气时代。',
    princeton: 'PHY 104 · 第 8–10 章',
    sections: [
      { type: 'text', title: '磁场与洛伦兹力', body: String.raw`<p>运动电荷在磁场中受到洛伦兹力：</p>$$\vec{F} = q\vec{v}\times\vec{B}, \qquad F = qvB\sin\theta$$<p>力的方向垂直于速度与磁场构成的平面（右手定则），因此磁场力<strong>不做功</strong>，只改变速度方向，不改变速率。若速度垂直于均匀磁场，粒子做匀速圆周运动：</p>$$qvB = \frac{mv^2}{r} \;\Rightarrow\; r = \frac{mv}{qB}, \qquad T = \frac{2\pi m}{qB}$$<p>回旋加速器、质谱仪、极光，都是这条公式的应用。</p>` },
      { type: 'text', title: '电流的磁效应', body: String.raw`<p>奥斯特发现通电导线能使小磁针偏转——电流周围存在磁场。长直导线的磁场 $B = \dfrac{\mu_0 I}{2\pi r}$，方向由右手螺旋定则给出。放在磁场中的通电导线受力</p>$$F = BIL\sin\theta$$<p>这就是电动机的原理：线圈在磁场中受力产生力矩，持续转动。磁场对电流的作用与电流产生磁场，构成电磁学的第一组「互逆」关系。</p>` },
      { type: 'viz', id: 'inductionLab' },
      { type: 'theorem', title: '法拉第电磁感应定律', body: String.raw`<p>穿过回路的磁通量 $\Phi = \int\vec{B}\cdot d\vec{A}$ 发生变化时，回路中产生感应电动势：</p>$$\mathcal{E} = -N\frac{d\Phi}{dt}$$<p>负号是<strong>楞次定律</strong>：感应电流的磁场总要阻碍原磁通量的变化。「来拒去留」——磁铁靠近时线圈排斥它，远离时吸引它。这不是巧合，而是能量守恒的要求：若感应电流反而助长变化，就能造出永动机。</p>` },
      { type: 'example', title: '例题 · 线圈中的感应电动势', body: String.raw`<p><strong>问题：</strong>匝数 $N = 100$ 的线圈，穿过每匝的磁通量在 $0.1\ \text{s}$ 内由 $0$ 均匀增加到 $0.02\ \text{Wb}$，求感应电动势。</p><p><strong>解：</strong>磁通量均匀变化，平均变化率</p>$$\frac{\Delta\Phi}{\Delta t} = \frac{0.02}{0.1} = 0.2\ \text{Wb/s}$$<p>故 $|\mathcal{E}| = N\dfrac{\Delta\Phi}{\Delta t} = 100 \times 0.2 = 20\ \text{V}$。感应电动势的大小只取决于<strong>磁通量变化的快慢</strong>，与磁通量本身大小无关：磁通量再大，不变就没有感应电动势。</p>` },
      { type: 'exercises' }
    ],
    keyPoints: [
      '洛伦兹力 $F=qvB\\sin\\theta$ 垂直于速度，不做功；圆周半径 $r=mv/(qB)$',
      '通电导线受力 $F=BIL\\sin\\theta$',
      '法拉第定律 $\\mathcal{E}=-N\\,d\\Phi/dt$，负号即楞次定律',
      '感应电动势取决于磁通量变化率，而非磁通量本身'
    ],
    exercises: [
      { id: 'mg-ex1', type: 'numeric', diff: 1, answer: 0.4, tolerance: 0.005,
        question: String.raw`长 $0.4\ \text{m}$ 的导线通有 $2\ \text{A}$ 电流，垂直放入 $0.5\ \text{T}$ 的匀强磁场中，所受安培力为 <em>（填数值，单位 N）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>导线与磁场垂直时 $F = BIL$。</p><p><span class="step-tag">Step 2</span>$F = 0.5 \times 2 \times 0.4 = 0.4\ \text{N}$。</p><p><span class="step-tag">方向</span>由左手定则（或 $\vec{F}=I\vec{L}\times\vec{B}$）判定，垂直于导线与磁场构成的平面。若导线与磁场平行，则 $\sin 0 = 0$，不受力。</p>` },
      { id: 'mg-ex2', type: 'numeric', diff: 2, answer: 20, tolerance: 0.1,
        question: String.raw`匝数 $N = 100$ 的线圈，每匝磁通量在 $0.1\ \text{s}$ 内均匀增加 $0.02\ \text{Wb}$，感应电动势大小为 <em>（填数值，单位 V）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>法拉第定律：$|\mathcal{E}| = N\dfrac{\Delta\Phi}{\Delta t}$。</p><p><span class="step-tag">Step 2</span>$\dfrac{\Delta\Phi}{\Delta t} = \dfrac{0.02}{0.1} = 0.2\ \text{Wb/s}$，故 $|\mathcal{E}| = 100 \times 0.2 = 20\ \text{V}$。</p><p><span class="step-tag">易错点</span>不要漏乘匝数 $N$：每一匝都贡献同样的电动势，串联叠加。若磁通量不变，无论多大都没有感应电动势。</p>` },
      { id: 'mg-ex3', type: 'choice', diff: 2,
        question: String.raw`楞次定律指出，感应电流的磁场总是？`,
        options: [
          '阻碍引起感应电流的磁通量变化',
          '与原磁场方向相同',
          '使原磁通量变化加快',
          '只存在于线圈外部'
        ],
        answer: 0,
        solution: String.raw`<p><span class="step-tag">Step 1</span>楞次定律的核心是「阻碍变化」：磁通量增加时，感应磁场反向以抵消；磁通量减少时，感应磁场同向以补充。</p><p><span class="step-tag">Step 2</span>口诀「来拒去留」：磁铁靠近，线圈排斥；磁铁远离，线圈吸引。</p><p><span class="step-tag">能量视角</span>若感应电流助长变化，磁铁会被自动加速，能量凭空增加——违反能量守恒。负号正是能量守恒在电磁学中的签名。</p>` },
      { id: 'mg-ex4', type: 'numeric', diff: 3, answer: 0.1, tolerance: 0.005,
        question: String.raw`质量 $1.6\times10^{-27}\ \text{kg}$、电荷量 $1.6\times10^{-19}\ \text{C}$ 的粒子以 $1.0\times10^{6}\ \text{m/s}$ 垂直进入 $0.1\ \text{T}$ 的匀强磁场，其圆周运动半径为 <em>（填数值，单位 m）</em>`,
        solution: String.raw`<p><span class="step-tag">Step 1</span>洛伦兹力提供向心力：$qvB = \dfrac{mv^2}{r}$。</p><p><span class="step-tag">Step 2</span>$r = \dfrac{mv}{qB} = \dfrac{1.6\times10^{-27} \times 1.0\times10^{6}}{1.6\times10^{-19} \times 0.1}$。</p><p><span class="step-tag">Step 3</span>分子 $1.6\times10^{-21}$，分母 $1.6\times10^{-20}$，故 $r = 0.1\ \text{m}$。</p><p><span class="step-tag">规律</span>动量越大、磁场越弱，轨道越平直；周期 $T = 2\pi m/(qB)$ 与速度无关——这是回旋加速器能工作的关键。</p>` }
    ]
  }
  ]
});
