# 从函数到分析 · 数学与 Lean 进阶之路

一条从高中数学通往微积分、再通往严格数学分析的完整进阶之路，以及一条面向零基础的 Lean 4 形式化证明学习路径。数学路径参考普林斯顿大学数学系本科培养体系（MAT 100 → 103 → 104 → 201 → 215 → Stein 分析四部曲）；Lean 路径以《Theorem Proving in Lean 4》《Mathematics in Lean》与 mathlib 为参照。

纯原生 JavaScript 单页应用，**零依赖、零构建**——克隆后用任意静态服务器打开 `index.html` 即可运行。

## 快速开始

```bash
# 任选一种方式启动本地服务
python3 -m http.server 8765
# 或 npx serve .

# 浏览器打开 http://localhost:8765/
```

> 直接双击 `index.html`（file:// 协议）亦可运行；使用本地服务器体验更佳。

## 课程结构

**数学 pathway**

| 学部 | 对应课程 | 章节 | 练习 |
|------|----------|------|------|
| I 筑基 · 高中数学核心 | MAT 100 预备微积分 | 3 | 12 |
| II 微积分 · 极限与变化 | MAT 103 / 104 / 201 | 7 | 28 |
| III 数学分析 · 严格性革命 | MAT 215 荣誉分析（Rudin） | 6 | 24 |
| IV 分析四部曲 | Stein & Shakarchi I–IV | 4 | 16 |

**Lean pathway**

| 学部 | 主题 | 章节 | 练习 |
|------|------|------|------|
| I 起步 · 类型与函数 | Lean 4 基础、命题即类型、归纳类型 | 3 | 9 |
| II 逻辑 · 命题与证明 | 与或非、量词、证明策略 | 3 | 9 |
| III 数学 · 归纳与结构 | 归纳、结构体与类型类、mathlib | 3 | 9 |
| IV 工程 · 项目与实战 | Lake、证明工程、综合实战 | 3 | 9 |

参考教材：Walter Rudin《数学分析原理》、Stein & Shakarchi《普林斯顿分析讲义》、*Theorem Proving in Lean 4*、*Mathematics in Lean*。

## 功能特性

- **数学 22 个 + Lean 10 个交互式教学卡片**（Lean 由证明回放、类型宇宙、柯里化、归纳多米诺 4 类组件参数化生成）：ε-δ 极限实验室、黎曼和可视化、紧致性开覆盖、傅里叶吉布斯现象、Lean 证明状态回放、类型宇宙、柯里化实验室、归纳多米诺……全部 Canvas / 原生 DOM 手绘，滑块与按钮实时联动
- **Lean 离线证明回放**：逐条展示预置证明脚本的目标与上下文变化；纯静态站点不包含 Lean 编译器，演示明确标注「离线回放 · 非实时执行」，不伪装成实时编译
- **自研 MiniTeX 公式渲染器**：约 200 个 LaTeX 命令子集，无需引入 KaTeX/MathJax
- **自研 Lean 代码着色**：只处理标记过的代码块，不干扰正文公式
- **116 道配套练习**（数学 80 + Lean 36）：每题附分步讲解、直觉与易错点提示
- **移动端适配**：窄屏下侧栏抽屉化（带遮罩/滚动锁定）、画布高度自适应、证明回放单列堆叠、控件单列堆叠、粗指针滑块放大
- **多 pathway 切换**：侧栏顶部在数学 / Lean（以及未来注册的物理路径）之间切换，深链接直达各路径章节
- **独立进度与错题本**：每条 pathway 使用自己的 localStorage 键与错题本，互不干扰

## 路由与进度

| 路径 | 路由 | 进度键 |
|------|------|--------|
| 数学首页 / 章节 / 错题本 | `#/`、`#/ch/:div/:chapter`、`#/wrongbook` | `mp-progress-v1` |
| Lean 首页 / 章节 / 错题本 | `#/lean`、`#/lean/ch/:div/:chapter`、`#/lean/wrongbook` | `mp-progress-lean-v1` |
| 兼容写法 | `#/math`、`#/math/ch/...` | 同上 |

## 目录结构

```
math-pathway/
├── index.html          # 入口页（壳）
├── css/
│   └── style.css       # 全站样式（米色纸感设计语言 + pathway 主题）
└── js/
    ├── math.js         # MiniTeX 公式渲染器
    ├── lean-syntax.js  # Lean 4 代码着色
    ├── viz-core.js     # 可视化框架（Canvas 绘图原语 / 组件生命周期）
    ├── viz-basic.js    # 数学基础组件 13 个
    ├── viz-advanced.js # 数学高阶组件 9 个
    ├── viz-lean.js     # Lean 组件（证明回放 / 类型宇宙 / 柯里化 / 归纳）
    ├── content-1.js    # 数学第一部 · 筑基（3 章）
    ├── content-2.js    # 数学第二部 · 微积分（7 章）
    ├── content-3.js    # 数学第三部 · 数学分析（6 章）
    ├── content-4.js    # 数学第四部 · 分析四部曲（4 章）
    ├── content-lean.js # Lean pathway（4 部 12 章 + pathway 注册）
    └── app.js          # 多 pathway 路由 / 侧栏 / 章节渲染 / 练习引擎 / 进度 / 错题本
```

### 接入新的 pathway

内容文件只需向 `window.PATHWAYS` 注册一个描述对象，`app.js` 会自动纳入侧栏切换、路由与独立进度：

```js
window.PATHWAYS = window.PATHWAYS || [];
window.PATHWAYS.push({
  id: 'physics', name: '物理', brand: '从运动到场', sig: 'Φ',
  accent: '#2E7D6B', storageKey: 'mp-progress-physics-v1',
  divisions: window.PHYSICS_DIVISIONS, // 与数学 pathway 相同的 divisions 数据契约
  home: { /* 首页标题、路线图文案、生态对位表、页脚 */ }
});
```

divisions / chapters / sections / exercises 的数据契约与数学路径完全一致；可视化组件通过 `VIZ.register(id, def)` 注册，章节中用 `{ type: 'viz', id: 'leanProof', props: { demo: '...' } }` 传入参数。

## 技术说明

- 无框架、无构建工具、无外部 CDN 依赖，所有渲染与交互均为原生实现
- 路由采用 hash 模式（`#/ch/:div/:chapter`、`#/lean/ch/:div/:chapter`、`#/wrongbook`、`#/lean/wrongbook`）
- 用户数据仅存于浏览器 localStorage（键前缀 `mp-progress`），无任何后端
- Lean 演示为预置脚本与状态快照，不包含、也不声称包含 Lean 编译器

## 版权说明

本站为教学演示项目，数学课程内容为基于普林斯顿大学数学系公开课程体系的原创编写；Lean 课程为基于 Lean 4 / mathlib 公开文档的原创编写。引用的定理编号出自 Rudin、Stein & Shakarchi 及 Lean 社区教材。
