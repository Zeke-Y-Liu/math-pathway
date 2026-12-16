# 从函数到分析 / 从运动到量子 · 双 pathway 教学站点

两条并列的进阶之路：一条从高中数学通往微积分与严格数学分析，一条从力学通往电磁学、振动与热、相对论与量子力学。课程结构分别参考普林斯顿大学数学系与物理系的本科培养体系，全程以交互式 Canvas 图像为舟，以练习与讲解为桨。

纯原生 JavaScript 单页应用，**零依赖、零构建**——克隆后用任意静态服务器打开 `index.html` 即可运行。

## 快速开始

```bash
# 任选一种方式启动本地服务
python3 -m http.server 8765
# 或 npx serve .

# 浏览器打开 http://localhost:8765/
# 数学 pathway：http://localhost:8765/#/
# 物理 pathway：http://localhost:8765/#/phy
```

> 直接双击 `index.html`（file:// 协议）亦可运行；使用本地服务器体验更佳。侧栏顶部可随时切换两条 pathway。

## 课程结构

### 数学 pathway（参考普林斯顿数学系 MAT 序列）

| 学部 | 对应课程 | 章节 | 练习 |
|------|----------|------|------|
| I 筑基 · 高中数学核心 | MAT 100 预备微积分 | 3 | 12 |
| II 微积分 · 极限与变化 | MAT 103 / 104 / 201 | 7 | 28 |
| III 数学分析 · 严格性革命 | MAT 215 荣誉分析（Rudin） | 6 | 24 |
| IV 分析四部曲 | Stein & Shakarchi I–IV | 4 | 16 |

### 物理 pathway（参考普林斯顿物理系 PHY 序列）

| 学部 | 对应课程 | 章节 | 练习 |
|------|----------|------|------|
| I 力学 · 运动与守恒 | PHY 103 | 3 | 12 |
| II 电磁学 · 场与电路 | PHY 104 | 3 | 12 |
| III 振动 · 波动与热学 | PHY 203 / 205 / 301 | 3 | 12 |
| IV 近代物理 · 量子与相对论 | PHY 208 / 305 | 3 | 12 |

参考教材：Walter Rudin《数学分析原理》、Stein & Shakarchi《普林斯顿分析讲义》；Halliday/Resnick/Walker《Fundamentals of Physics》、Feynman《物理学讲义》、Griffiths《电动力学导论》《量子力学导论》。

## 功能特性

- **35 个交互式 Canvas 教学组件**：数学 22 个（ε-δ 极限实验室、黎曼和、傅里叶吉布斯现象、康托集测度……），物理 13 个（运动学 x–t/v–t、斜面受力、能量守恒、一维碰撞、双电荷电场、串并联电路、法拉第感应、简谐运动、波的叠加、P-V 等温线、相对论光钟、光电效应、无限深方势阱）
- **自研 MiniTeX 公式渲染器**：约 200 个 LaTeX 命令子集，无需引入 KaTeX/MathJax
- **128 道配套练习**：数学 80 + 物理 48，每题附 Step 1/2/3 分步讲解、几何直觉与易错点提示
- **双 pathway 导航**：侧栏切换、各自独立的首页 / 路线图 / 课程对位表 / 错题本
- **移动端适配**：窄屏下侧栏抽屉化（带遮罩/滚动锁定）、画布高度自适应、控件单列堆叠、粗指针滑块放大，`touch-action` 消除触控延迟
- **错题本**：答错自动收录，就地重做直至攻克，三档筛选 + 学部分组
- **进度持久化**：两条 pathway 分别记录（`mp-progress-v1` / `mp-progress-phy-v1`），首页总览各学部进度

## 目录结构

```
math-pathway/
├── index.html            # 入口页（壳）
├── css/
│   └── style.css         # 全站样式（米色纸感设计语言）
└── js/
    ├── math.js           # MiniTeX 公式渲染器
    ├── viz-core.js       # 可视化框架（Canvas 绘图原语 / 组件生命周期）
    ├── viz-basic.js      # 数学基础组件 13 个
    ├── viz-advanced.js   # 数学高阶组件 9 个
    ├── viz-physics.js    # 物理组件 13 个
    ├── content-1.js      # 数学第一部 · 筑基（3 章）
    ├── content-2.js      # 数学第二部 · 微积分（7 章）
    ├── content-3.js      # 数学第三部 · 数学分析（6 章）
    ├── content-4.js      # 数学第四部 · 分析四部曲（4 章）
    ├── content-phys-1.js # 物理第一部 · 力学（3 章）
    ├── content-phys-2.js # 物理第二部 · 电磁学（3 章）
    ├── content-phys-3.js # 物理第三部 · 振动与热（3 章）
    ├── content-phys-4.js # 物理第四部 · 近代物理（3 章）
    └── app.js            # 双 pathway 路由 / 侧栏 / 章节渲染 / 练习引擎 / 进度 / 错题本
```

## 技术说明

- 无框架、无构建工具、无外部 CDN 依赖，所有渲染与交互均为原生实现
- 路由采用 hash 模式：数学 `#/ch/:div/:chapter`、`#/wrongbook`；物理 `#/phy`、`#/phy/ch/:div/:chapter`、`#/phy/wrongbook`
- 课程数据契约：数学写入 `window.COURSE_DIVISIONS`，物理写入 `window.PHYSICS_DIVISIONS`，两者章节 / 练习 / 可视化字段结构一致
- 用户数据仅存于浏览器 localStorage（键前缀 `mp-progress`），无任何后端

## 版权说明

本站为教学演示项目，课程内容为基于普林斯顿大学数学系与物理系公开课程体系的原创编写；引用的定理编号出自 Rudin、Stein & Shakarchi 与 Griffiths 等教材。
