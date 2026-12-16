/* ============================================================
   Viz-Physics — 物理 pathway 交互可视化组件库（13 件）
   motionLab       运动学：x–t 与 v–t 联动
   forceLab        斜面受力分析
   energyTrack     机械能守恒（轨道 + 能量条）
   collisionLab    一维碰撞：动量与动能
   fieldLab        双点电荷的电场
   circuitLab      串并联电路
   inductionLab    法拉第电磁感应
   shmLab          简谐运动
   waveLab         波的叠加与干涉
   thermoLab       理想气体与等温功
   relativityLab   时间膨胀与长度收缩
   photoelectricLab 光电效应
   quantumWellLab  无限深方势阱
   依赖: viz-core.js（VIZ.register / VIZ.Plot）、math.js（MiniTeX）
   ============================================================ */
(function () {
  'use strict';

  const C = VIZ.COLORS;
  const G = 9.8;

  /* ---------- 公共小工具 ---------- */
  function num(v, d) {
    if (!isFinite(v)) return '∞';
    if (v !== 0 && (Math.abs(v) >= 1e5 || Math.abs(v) < 1e-3)) return v.toExponential(2);
    let s = v.toFixed(d == null ? 3 : d);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s === '-0' ? '0' : s;
  }
  function clamp(v, a, b) { return Math.min(Math.max(v, a), b); }
  function deg(v) { return v * 180 / Math.PI; }
  function sideBySide(c1, c2) {
    const w1 = c1.parentElement, w2 = c2.parentElement;
    const flex = document.createElement('div');
    flex.style.cssText = 'display:flex;gap:12px;flex-wrap:wrap';
    w1.parentNode.insertBefore(flex, w1);
    [w1, w2].forEach(function (w) {
      flex.appendChild(w);
      w.style.flex = '1 1 320px';
      w.style.minWidth = '0';
    });
  }
  /* 以 0 为基线填充曲线下方区域 */
  function areaUnder(plot, f, x1, x2, color) {
    const c = plot.c, n = 90;
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(plot.px(x1), plot.py(0));
    for (let i = 0; i <= n; i++) {
      const x = x1 + (x2 - x1) * i / n;
      c.lineTo(plot.px(x), plot.py(f(x)));
    }
    c.lineTo(plot.px(x2), plot.py(0));
    c.closePath();
    c.fill();
  }
  /* 画布像素矩形（用于方块 / 质量块） */
  function blockPx(plot, x, y, w, h, color, label) {
    const c = plot.c;
    const cx = plot.px(x), cy = plot.py(y), W = Math.max(14, plot.px(w) - plot.px(0)), H = Math.max(14, plot.py(0) - plot.py(h));
    c.fillStyle = color;
    c.strokeStyle = '#fff';
    c.lineWidth = 1.5;
    c.beginPath();
    c.rect(cx - W / 2, cy - H / 2, W, H);
    c.fill(); c.stroke();
    if (label) {
      c.fillStyle = '#fff';
      c.font = '700 11px "Noto Sans SC",sans-serif';
      c.textAlign = 'center';
      c.fillText(label, cx, cy + 4);
    }
  }
  /* 速度箭头（按速度大小缩放） */
  function velArrow(plot, x, y, v, color) {
    if (Math.abs(v) < 0.02) return;
    const len = Math.min(2.6, 0.55 + Math.abs(v) * 0.26) * (v < 0 ? -1 : 1);
    plot.arrow(x, y, x + len, y, { color: color, width: 2.4, head: 7 });
  }

  /* ============================================================
     1. motionLab — 位置、速度与加速度
     ============================================================ */
  VIZ.register('motionLab', {
    title: '运动学实验室：x–t 与 v–t',
    tag: 'PHY 103',
    desc: '拖动 v₀、a 与时间游标：左图曲线上一点的切线斜率是速度，右图阴影面积是位移。',
    render(ctx) {
      const c1 = ctx.canvas(300), c2 = ctx.canvas(300);
      sideBySide(c1, c2);
      const p1 = new VIZ.Plot(c1, { xmin: 0, xmax: 5, ymin: -20, ymax: 20 });
      const p2 = new VIZ.Plot(c2, { xmin: 0, xmax: 5, ymin: -10, ymax: 10 });
      const state = { v0: 2, a: 1.5, t: 2 };
      const ctl = ctx.controls();
      const sv = ctx.slider(ctl, '初速度 v₀（m/s）', -5, 10, 0.5, 2, function (v) { return num(+v, 1); });
      const sa = ctx.slider(ctl, '加速度 a（m/s²）', -4, 4, 0.5, 1.5, function (v) { return num(+v, 1); });
      const st = ctx.slider(ctl, '时间游标 t（s）', 0, 5, 0.05, 2, function (v) { return num(+v, 2); });
      const ro = ctx.readout();

      const X = function (tt) { return state.v0 * tt + 0.5 * state.a * tt * tt; };
      const V = function (tt) { return state.v0 + state.a * tt; };

      function fit() {
        let xlo = 0, xhi = 0, vlo = 0, vhi = 0;
        for (let i = 0; i <= 60; i++) {
          const tt = 5 * i / 60;
          const x = X(tt), v = V(tt);
          xlo = Math.min(xlo, x); xhi = Math.max(xhi, x);
          vlo = Math.min(vlo, v); vhi = Math.max(vhi, v);
        }
        const mx = Math.max(1, (xhi - xlo) * 0.12), mv = Math.max(1, (vhi - vlo) * 0.18);
        p1.o.ymin = xlo - mx; p1.o.ymax = xhi + mx;
        p2.o.ymin = vlo - mv; p2.o.ymax = vhi + mv;
      }

      p1.onDraw(function () {
        const t = state.t;
        p1.fn(X, { color: 'rgba(35,38,47,.25)', width: 1.6, dash: [5, 4] });
        p1.fn(function (tt) { return tt <= t + 1e-9 ? X(tt) : NaN; }, { color: ctx.color, width: 2.8 });
        const x = X(t), v = V(t);
        p1.vline(t, { color: 'rgba(35,38,47,.2)', width: 1 });
        /* 切线：斜率 = v */
        p1.line(t - 0.55, x - v * 0.55, t + 0.55, x + v * 0.55, { color: C.red, width: 1.8, dash: [6, 4] });
        p1.point(t, x, { r: 4.8, color: ctx.color });
        p1.labelPx(8, 16, 'x / m', { size: 11, color: 'rgba(35,38,47,.55)' });
        p1.labelPx(p1.W - 42, p1.H - 10, 't / s', { size: 11, color: 'rgba(35,38,47,.55)' });
      });

      p2.onDraw(function () {
        const t = state.t;
        areaUnder(p2, V, 0, t, 'rgba(231,117,0,.16)');
        p2.fn(V, { color: 'rgba(35,38,47,.25)', width: 1.6, dash: [5, 4] });
        p2.fn(function (tt) { return tt <= t + 1e-9 ? V(tt) : NaN; }, { color: C.blue, width: 2.8 });
        p2.vline(t, { color: 'rgba(35,38,47,.2)', width: 1 });
        p2.point(t, V(t), { r: 4.8, color: C.blue });
        p2.labelPx(8, 16, 'v / (m/s)', { size: 11, color: 'rgba(35,38,47,.55)' });
        p2.labelPx(p2.W - 42, p2.H - 10, 't / s', { size: 11, color: 'rgba(35,38,47,.55)' });
      });

      function update() {
        state.v0 = +sv.input.value;
        state.a = +sa.input.value;
        state.t = +st.input.value;
        fit();
        p1.redraw(); p2.redraw();
        const t = state.t, x = X(t), v = V(t), a = state.a;
        const trend = Math.abs(a) < 1e-9 ? '匀速运动（a = 0）'
          : (v * a > 0 ? '速度与加速度同向，<b>加速</b>' : (Math.abs(v) < 1e-9 ? '此刻速度为零，加速度最大' : '速度与加速度反向，<b>减速</b>'));
        ctx.setReadout(ro,
          String.raw`$t = ` + num(t, 2) + String.raw`\ \text{s}$：位移 $x = ` + num(x, 2) + String.raw`\ \text{m}$，速度 $v = ` + num(v, 2) +
          String.raw`\ \text{m/s}$，加速度 $a = ` + num(a, 2) + String.raw`\ \text{m/s}^2$。` + trend +
          String.raw`。左图红色虚线的斜率就是 $v$；右图橙色阴影面积 $\int_0^t v\,dt = ` + num(x, 2) + String.raw`\ \text{m}$。`);
      }

      [sv, sa, st].forEach(function (s) { s.input.addEventListener('input', update); });
      update();
    }
  });

  /* ============================================================
     2. forceLab — 斜面受力分析
     ============================================================ */
  VIZ.register('forceLab', {
    title: '斜面受力分析实验室',
    tag: 'PHY 103',
    desc: '拖动质量、倾角与摩擦因数：实线箭头是真实受力，虚线是重力的两个分量。tanθ > μ 时滑块开始下滑。',
    render(ctx) {
      const cv = ctx.canvas(360);
      const plot = new VIZ.Plot(cv, { xmin: -1, xmax: 9.4, ymin: -1, ymax: 8.6 });
      const state = { m: 5, th: 25, mu: 0.2 };
      const ctl = ctx.controls();
      const sm = ctx.slider(ctl, '质量 m（kg）', 1, 10, 0.5, 5, function (v) { return num(+v, 1); });
      const sth = ctx.slider(ctl, '倾角 θ（°）', 5, 50, 1, 25, function (v) { return num(+v, 0) + '°'; });
      const smu = ctx.slider(ctl, '动摩擦因数 μ', 0, 0.7, 0.02, 0.2, function (v) { return num(+v, 2); });
      const ro = ctx.readout();

      function physics() {
        const th = state.th * Math.PI / 180;
        const N = state.m * G * Math.cos(th);
        const gs = state.m * G * Math.sin(th);
        const fmax = state.mu * N;
        const sliding = gs > fmax + 1e-9;
        const f = sliding ? fmax : gs;
        const a = sliding ? (gs - fmax) / state.m : 0;
        return { th: th, N: N, gs: gs, fmax: fmax, f: f, sliding: sliding, a: a };
      }

      plot.onDraw(function () {
        const s = physics(), th = s.th;
        const base = 6.2, top = base * Math.tan(th);
        /* 地面与斜面 */
        plot.line(-0.3, 0, 8.9, 0, { color: 'rgba(35,38,47,.28)', width: 1.6 });
        plot.line(0, 0, base, top, { color: 'rgba(35,38,47,.65)', width: 2.4 });
        plot.line(base, top, base, 0, { color: 'rgba(35,38,47,.18)', width: 1.4, dash: [5, 5] });
        /* 倾角弧线与标注 */
        const arc = [];
        for (let k = 0; k <= 20; k++) arc.push([1.15 * Math.cos(th * k / 20), 1.15 * Math.sin(th * k / 20)]);
        plot.path(arc, { color: ctx.color, width: 1.6 });
        plot.text(1.5 * Math.cos(th / 2), 1.5 * Math.sin(th / 2), 'θ', { size: 12, color: ctx.color, weight: '700' });

        /* 滑块位置（沿斜面法线抬起半个厚度，避免陷入斜面） */
        const sPos = 4.1;
        const bx = sPos * Math.cos(th) - Math.sin(th) * 0.18;
        const by = sPos * Math.sin(th) + Math.cos(th) * 0.18;
        const c = plot.c, cx = plot.px(bx), cy = plot.py(by);
        c.save();
        c.translate(cx, cy);
        c.rotate(-th);
        c.fillStyle = 'rgba(31,94,158,.9)';
        c.strokeStyle = '#fff';
        c.lineWidth = 1.6;
        c.beginPath();
        c.rect(-17, -17, 34, 34);
        c.fill(); c.stroke();
        c.fillStyle = '#fff';
        c.font = '700 11px "Noto Sans SC",sans-serif';
        c.textAlign = 'center';
        c.fillText('m', 0, 4);
        c.restore();

        /* 力箭头：重力向下、支持力垂直斜面、摩擦力沿斜面向上 */
        const mg = state.m * G;
        plot.arrow(bx, by, bx, by - 1.65, { color: C.red, width: 2.6, head: 8 });
        plot.labelPx(plot.px(bx) + 9, plot.py(by) + 6, 'mg', { color: C.red, size: 11 });
        const nx = -Math.sin(th), ny = Math.cos(th);
        const nLen = 1.65 * s.N / mg;
        plot.arrow(bx, by, bx + nx * nLen, by + ny * nLen, { color: C.green, width: 2.6, head: 8 });
        plot.labelPx(plot.px(bx + nx * nLen) + 8, plot.py(by + ny * nLen), 'N', { color: C.green, size: 11 });
        const ux = Math.cos(th), uy = Math.sin(th);
        const fLen = 1.65 * s.f / mg;
        if (fLen > 0.03) {
          plot.arrow(bx, by, bx + ux * fLen, by + uy * fLen, { color: C.gold, width: 2.6, head: 8 });
          plot.labelPx(plot.px(bx + ux * fLen) + 8, plot.py(by + uy * fLen) + 12, 'f', { color: C.gold, size: 11 });
        }
        /* 重力分量（虚线） */
        plot.arrow(bx, by, bx - ux * 1.65 * Math.sin(th), by - uy * 1.65 * Math.sin(th),
          { color: 'rgba(192,57,43,.5)', width: 1.4, head: 6, dash: [4, 3] });
        plot.arrow(bx, by, bx - nx * 1.65 * Math.cos(th), by - ny * 1.65 * Math.cos(th),
          { color: 'rgba(192,57,43,.5)', width: 1.4, head: 6, dash: [4, 3] });

        plot.labelPx(plot.px(base) - 22, plot.py(top) - 6, 'θ = ' + num(state.th, 0) + '°',
          { size: 11, color: 'rgba(35,38,47,.6)' });
      });

      function update() {
        state.m = +sm.input.value;
        state.th = +sth.input.value;
        state.mu = +smu.input.value;
        plot.redraw();
        const s = physics();
        ctx.setReadout(ro,
          String.raw`$N = mg\cos\theta = ` + num(s.N, 1) + String.raw`\ \text{N}$，$mg\sin\theta = ` + num(s.gs, 1) +
          String.raw`\ \text{N}$，最大静摩擦 $\mu N = ` + num(s.fmax, 1) + String.raw`\ \text{N}$。` +
          (s.sliding
            ? String.raw`因 $mg\sin\theta > \mu N$，滑块<b>沿斜面下滑</b>，加速度 $a = g(\sin\theta - \mu\cos\theta) = ` + num(s.a, 2) + String.raw`\ \text{m/s}^2$。`
            : String.raw`因 $mg\sin\theta \le \mu N$，静摩擦足以平衡下滑分量，滑块<b>保持静止</b>（$a = 0$）。临界条件为 $\tan\theta = \mu$。`));
      }

      [sm, sth, smu].forEach(function (s) { s.input.addEventListener('input', update); });
      update();
    }
  });

  /* ============================================================
     3. energyTrack — 机械能守恒
     ============================================================ */
  VIZ.register('energyTrack', {
    title: '机械能守恒：轨道与能量条',
    tag: 'PHY 103',
    desc: '小球沿无摩擦轨道运动：拖动位置 x，看势能与动能此消彼长，总机械能始终保持水平。',
    render(ctx) {
      const c1 = ctx.canvas(340), c2 = ctx.canvas(340);
      sideBySide(c1, c2);
      const p1 = new VIZ.Plot(c1, { xmin: -4.4, xmax: 4.4, ymin: -0.6, ymax: 5.4 });
      const p2 = new VIZ.Plot(c2, { xmin: 0, xmax: 4, ymin: 0, ymax: 10, grid: false, axes: false });
      const state = { x: 0, m: 2 };
      const H = 3.78;
      const track = function (x) { return 2.2 + 1.4 * Math.cos(0.75 * x); };
      const ctl = ctx.controls();
      const sx = ctx.slider(ctl, '位置 x（m）', -4, 4, 0.05, 0, function (v) { return num(+v, 2); });
      const sm = ctx.slider(ctl, '质量 m（kg）', 0.5, 5, 0.5, 2, function (v) { return num(+v, 1); });
      const ro = ctx.readout();

      p1.onDraw(function () {
        const pts = [];
        for (let i = 0; i <= 160; i++) {
          const x = -4.3 + 8.6 * i / 160;
          pts.push([x, track(x)]);
        }
        plotFill(p1, pts, 'rgba(46,125,107,.10)');
        plotPath(p1, pts, { color: ctx.color, width: 2.8 });
        /* 高度参考线 */
        p1.hline(H, { color: 'rgba(35,38,47,.18)', width: 1.2, dash: [6, 5] });
        p1.labelPx(14, p1.py(H) - 7, '总能量参考高度', { size: 10.5, color: 'rgba(35,38,47,.45)' });
        const h = track(state.x);
        p1.vline(state.x, { color: 'rgba(35,38,47,.16)', width: 1 });
        p1.point(state.x, h + 0.16, { r: 7, color: ctx.color });
        p1.text(state.x, h - 0.55, 'h = ' + num(h, 2) + ' m', { size: 11, color: 'rgba(35,38,47,.7)' });
        p1.labelPx(8, 16, '高度 / m', { size: 11, color: 'rgba(35,38,47,.55)' });
        p1.labelPx(p1.W - 46, p1.H - 10, 'x / m', { size: 11, color: 'rgba(35,38,47,.55)' });
      });

      p2.onDraw(function () {
        const h = track(state.x), v = Math.sqrt(Math.max(0, 2 * G * (H - h)));
        const m = state.m;
        const KE = 0.5 * m * v * v, PE = m * G * h, E = KE + PE;
        p2.o.ymax = Math.max(1, E * 1.22);
        const bars = [
          { x: 0.9, val: KE, color: C.orange, label: '动能' },
          { x: 2.0, val: PE, color: C.purple, label: '势能' },
          { x: 3.1, val: E, color: C.green, label: '总能量' }
        ];
        bars.forEach(function (b) {
          p2.rectArea(b.x - 0.32, b.x + 0.32, 0, Math.max(0, b.val), b.color);
          p2.labelPx(p2.px(b.x), p2.py(b.val) - 6, num(b.val, 1) + ' J',
            { align: 'center', size: 10.5, color: b.color });
          p2.labelPx(p2.px(b.x), p2.H - 8, b.label, { align: 'center', size: 11, color: 'rgba(35,38,47,.6)' });
        });
      });

      function update() {
        state.x = +sx.input.value;
        state.m = +sm.input.value;
        p1.redraw(); p2.redraw();
        const h = track(state.x), v = Math.sqrt(Math.max(0, 2 * G * (H - h)));
        const KE = 0.5 * state.m * v * v, PE = state.m * G * h;
        ctx.setReadout(ro,
          String.raw`$h = ` + num(h, 2) + String.raw`\ \text{m}$，$v = \sqrt{2g(H-h)} = ` + num(v, 2) + String.raw`\ \text{m/s}$；` +
          String.raw`$K = ` + num(KE, 1) + String.raw`\ \text{J}$，$U = ` + num(PE, 1) + String.raw`\ \text{J}$，` +
          String.raw`$K + U = ` + num(KE + PE, 1) + String.raw`\ \text{J}$。总能量条高度始终不变——这就是机械能守恒。`);
      }

      [sx, sm].forEach(function (s) { s.input.addEventListener('input', update); });
      update();
    }
  });

  /* 轨道填充 / 描边小助手（energyTrack 专用） */
  function plotFill(plot, pts, color) {
    const c = plot.c;
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(plot.px(pts[0][0]), plot.py(0));
    pts.forEach(function (p) { c.lineTo(plot.px(p[0]), plot.py(p[1])); });
    c.lineTo(plot.px(pts[pts.length - 1][0]), plot.py(0));
    c.closePath();
    c.fill();
  }
  function plotPath(plot, pts, opts) {
    const c = plot.c, o = opts || {};
    c.strokeStyle = o.color || C.blue;
    c.lineWidth = o.width || 2;
    c.setLineDash(o.dash || []);
    c.beginPath();
    pts.forEach(function (p, i) { i ? c.lineTo(plot.px(p[0]), plot.py(p[1])) : c.moveTo(plot.px(p[0]), plot.py(p[1])); });
    c.stroke();
    c.setLineDash([]);
  }

  /* ============================================================
     4. collisionLab — 一维碰撞
     ============================================================ */
  VIZ.register('collisionLab', {
    title: '一维碰撞：动量与动能',
    tag: 'PHY 103',
    desc: '调节两球质量、初速度与恢复系数 e：e = 1 弹性碰撞，e = 0 完全非弹性。上排碰前、下排碰后。',
    render(ctx) {
      const cv = ctx.canvas(330);
      const plot = new VIZ.Plot(cv, { xmin: 0, xmax: 10, ymin: -4.6, ymax: 4.6, grid: false });
      const state = { m1: 2, m2: 3, u1: 5, u2: 0, e: 1 };
      const ctl = ctx.controls();
      const sm1 = ctx.slider(ctl, 'm₁（kg）', 1, 6, 0.5, 2, function (v) { return num(+v, 1); });
      const sm2 = ctx.slider(ctl, 'm₂（kg）', 1, 6, 0.5, 3, function (v) { return num(+v, 1); });
      const su1 = ctx.slider(ctl, 'u₁（m/s）', 0.5, 8, 0.5, 5, function (v) { return num(+v, 1); });
      const su2 = ctx.slider(ctl, 'u₂（m/s）', -3, 3, 0.5, 0, function (v) { return num(+v, 1); });
      const se = ctx.slider(ctl, '恢复系数 e', 0, 1, 0.05, 1, function (v) { return num(+v, 2); });
      const ro = ctx.readout();

      function result() {
        const m1 = state.m1, m2 = state.m2, u1 = state.u1, u2 = state.u2, e = state.e;
        const v1 = ((m1 - e * m2) * u1 + (1 + e) * m2 * u2) / (m1 + m2);
        const v2 = ((m2 - e * m1) * u2 + (1 + e) * m1 * u1) / (m1 + m2);
        const pI = m1 * u1 + m2 * u2, pF = m1 * v1 + m2 * v2;
        const kI = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;
        const kF = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
        return { v1: v1, v2: v2, pI: pI, pF: pF, kI: kI, kF: kF };
      }

      plot.onDraw(function () {
        const r = result();
        /* 两行基准线 */
        plot.hline(2.2, { color: 'rgba(35,38,47,.14)', width: 1, dash: [6, 5] });
        plot.hline(-2.2, { color: 'rgba(35,38,47,.14)', width: 1, dash: [6, 5] });
        plot.labelPx(plot.px(0.15), plot.py(2.2) - 34, '碰前', { size: 12, color: 'rgba(35,38,47,.6)' });
        plot.labelPx(plot.px(0.15), plot.py(-2.2) - 34, '碰后', { size: 12, color: 'rgba(35,38,47,.6)' });
        /* 碰前 */
        blockPx(plot, 2.6, 2.2, 0.85, 1.0, C.orange, 'm₁');
        blockPx(plot, 6.6, 2.2, 0.85, 1.0, C.blue, 'm₂');
        velArrow(plot, 2.6, 3.1, state.u1, C.orange);
        velArrow(plot, 6.6, 3.1, state.u2, C.blue);
        plot.text(2.6, 1.1, 'u₁ = ' + num(state.u1, 1), { size: 10.5 });
        plot.text(6.6, 1.1, 'u₂ = ' + num(state.u2, 1), { size: 10.5 });
        /* 碰后 */
        blockPx(plot, 2.6, -2.2, 0.85, 1.0, C.orange, 'm₁');
        blockPx(plot, 6.6, -2.2, 0.85, 1.0, C.blue, 'm₂');
        velArrow(plot, 2.6, -1.3, r.v1, C.orange);
        velArrow(plot, 6.6, -1.3, r.v2, C.blue);
        plot.text(2.6, -3.3, 'v₁ = ' + num(r.v1, 2), { size: 10.5 });
        plot.text(6.6, -3.3, 'v₂ = ' + num(r.v2, 2), { size: 10.5 });
      });

      function update() {
        state.m1 = +sm1.input.value; state.m2 = +sm2.input.value;
        state.u1 = +su1.input.value; state.u2 = +su2.input.value;
        state.e = +se.input.value;
        plot.redraw();
        const r = result();
        const lost = r.kI - r.kF;
        ctx.setReadout(ro,
          String.raw`碰前 $p = ` + num(r.pI, 2) + String.raw`\ \text{kg}\cdot\text{m/s}$，碰后 $p = ` + num(r.pF, 2) +
          String.raw`$——动量守恒。动能 $K_i = ` + num(r.kI, 2) + String.raw`\ \text{J} \to K_f = ` + num(r.kF, 2) + String.raw`\ \text{J}$，损失 ` +
          num(lost, 2) + String.raw`\ \text{J}$。` +
          (state.e >= 0.999 ? '当前为<b>弹性碰撞</b>，动能守恒。' : (state.e <= 0.001 ? '当前为<b>完全非弹性碰撞</b>，碰后同速，动能损失最大。' : '当前为<b>非弹性碰撞</b>，部分动能转化为内能。')));
      }

      [sm1, sm2, su1, su2, se].forEach(function (s) { s.input.addEventListener('input', update); });
      update();
    }
  });

  /* ============================================================
     5. fieldLab — 双点电荷电场
     ============================================================ */
  VIZ.register('fieldLab', {
    title: '双点电荷的电场',
    tag: 'PHY 104',
    desc: '切换同号 / 异号电荷：箭头是各点的场强方向与相对强弱。注意同号时中点场强为零，异号时两场同向叠加。',
    render(ctx) {
      const cv = ctx.canvas(340);
      const plot = new VIZ.Plot(cv, { xmin: -3.4, xmax: 3.4, ymin: -2.5, ymax: 2.5 });
      const state = { q2: 1, ratio: 1 };
      const ctl = ctx.controls();
      const sel = ctx.select(ctl, '电荷组合', [['like', '同号（+ +）'], ['unlike', '异号（+ −）']], 'like');
      const sr = ctx.slider(ctl, '右侧电荷量倍数', 0.5, 2, 0.1, 1, function (v) { return num(+v, 1) + '×'; });
      const ro = ctx.readout();

      const X1 = -1.1, X2 = 1.1;

      function field(x, y) {
        let ex = 0, ey = 0;
        const cs = [[X1, 0, 1], [X2, 0, state.q2 * state.ratio]];
        for (const q of cs) {
          const dx = x - q[0], dy = y - q[1];
          const r2 = dx * dx + dy * dy;
          if (r2 < 1e-4) continue;
          const r = Math.sqrt(r2), f = q[2] / (r2 * r);
          ex += f * dx; ey += f * dy;
        }
        return [ex, ey];
      }

      plot.onDraw(function () {
        /* 场矢量网格 */
        for (let x = -3.1; x <= 3.1; x += 0.44) {
          for (let y = -2.2; y <= 2.2; y += 0.44) {
            const d1 = Math.hypot(x - X1, y), d2 = Math.hypot(x - X2, y);
            if (d1 < 0.3 || d2 < 0.3) continue;
            const e = field(x, y), mag = Math.hypot(e[0], e[1]);
            if (mag < 1e-6) continue;
            const len = clamp(0.16 * Math.sqrt(mag), 0.03, 0.26);
            plot.arrow(x, y, x + e[0] / mag * len, y + e[1] / mag * len,
              { color: 'rgba(35,38,47,.34)', width: 1, head: 4 });
          }
        }
        /* 电荷本体 */
        const charges = [[X1, 1], [X2, state.q2 * state.ratio]];
        charges.forEach(function (q) {
          const pos = q[0] < 0 ? C.red : C.blue;
          plot.point(q[0], 0, { r: 15, color: pos });
          plot.c.fillStyle = '#fff';
          plot.c.font = '700 15px "Noto Sans SC",sans-serif';
          plot.c.textAlign = 'center';
          plot.c.fillText(q[1] > 0 ? '+' : '−', plot.px(q[0]), plot.py(0) + 5);
          plot.text(q[0], -0.55, (q[1] > 0 ? '+' : '−') + num(Math.abs(q[1]), 1) + 'q', { size: 11, color: pos });
        });
        plot.point(0, 0, { r: 3.5, color: C.gold, label: '中点', labelColor: C.gold, dy: -10 });
      });

      function update() {
        state.q2 = sel.value === 'like' ? 1 : -1;
        state.ratio = +sr.input.value;
        plot.redraw();
        const e = field(0, 0), em = Math.hypot(e[0], e[1]);
        const dir = Math.abs(e[0]) < 1e-6 ? '（相互抵消）' : (e[0] > 0 ? '指向右侧（负电荷方向）' : '指向左侧（负电荷方向）');
        ctx.setReadout(ro,
          String.raw`两电荷位于 $x = -1.1$ 与 $x = 1.1$。中点场强 $E = k\frac{|q_1|}{r^2} + k\frac{|q_2|}{r^2}$ 的矢量和：` +
          String.raw`大小约 <b>` + num(em, 2) + String.raw`</b>（相对单位），方向` + dir +
          String.raw`。同号电荷在中点产生的场方向相反，异号则同向叠加——这正是电场矢量性的直观体现。`);
      }

      sel.addEventListener('change', update);
      sr.input.addEventListener('input', update);
      update();
    }
  });

  /* ============================================================
     6. circuitLab — 串并联电路
     ============================================================ */
  VIZ.register('circuitLab', {
    title: '串并联电路实验室',
    tag: 'PHY 104',
    desc: '切换串联 / 并联，调节电源与两个电阻：读等效电阻、总电流、各电阻电压与功率。',
    render(ctx) {
      const cv = ctx.canvas(330);
      const plot = new VIZ.Plot(cv, { xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false });
      const state = { mode: 'series', emf: 12, r1: 6, r2: 3 };
      const ctl = ctx.controls();
      const sel = ctx.select(ctl, '连接方式', [['series', '串联'], ['parallel', '并联']], 'series');
      const se = ctx.slider(ctl, '电源 ε（V）', 3, 24, 1, 12, function (v) { return num(+v, 0) + ' V'; });
      const s1 = ctx.slider(ctl, 'R₁（Ω）', 1, 20, 1, 6, function (v) { return num(+v, 0) + ' Ω'; });
      const s2 = ctx.slider(ctl, 'R₂（Ω）', 1, 20, 1, 3, function (v) { return num(+v, 0) + ' Ω'; });
      const ro = ctx.readout();

      function calc() {
        const E = state.emf, R1 = state.r1, R2 = state.r2;
        if (state.mode === 'series') {
          const Req = R1 + R2, I = E / Req;
          return { Req: Req, I: I, I1: I, I2: I, U1: I * R1, U2: I * R2, P: E * I };
        }
        const Req = R1 * R2 / (R1 + R2), I1 = E / R1, I2 = E / R2;
        return { Req: Req, I: I1 + I2, I1: I1, I2: I2, U1: E, U2: E, P: E * (I1 + I2) };
      }

      function resistor(x1, y1, x2, y2, label, color) {
        const c = plot.c;
        const X1 = plot.px(x1), Y1 = plot.py(y1), X2 = plot.px(x2), Y2 = plot.py(y2);
        const ang = Math.atan2(Y2 - Y1, X2 - X1), len = Math.hypot(X2 - X1, Y2 - Y1);
        c.save();
        c.translate(X1, Y1); c.rotate(ang);
        c.strokeStyle = color; c.lineWidth = 2.4;
        c.beginPath();
        c.moveTo(0, 0); c.lineTo(len * 0.2, 0);
        const seg = len * 0.6 / 6;
        for (let i = 0; i < 6; i++) c.lineTo(len * 0.2 + seg * (i + 0.5), (i % 2 ? -1 : 1) * 8);
        c.lineTo(len * 0.8, 0); c.lineTo(len, 0);
        c.stroke(); c.restore();
        plot.labelPx((X1 + X2) / 2, (Y1 + Y2) / 2 - 12, label, { align: 'center', size: 10.5, color: color });
      }
      function battery(x, yTop, yBot) {
        const c = plot.c, X = plot.px(x), Y1 = plot.py(yTop), Y2 = plot.py(yBot), mid = (Y1 + Y2) / 2;
        c.strokeStyle = 'rgba(35,38,47,.8)'; c.lineWidth = 2.2;
        c.beginPath();
        c.moveTo(X, Y1); c.lineTo(X, mid - 7);
        c.moveTo(X, mid + 7); c.lineTo(X, Y2);
        c.moveTo(X - 13, mid - 7); c.lineTo(X + 13, mid - 7);
        c.moveTo(X - 7, mid + 7); c.lineTo(X + 7, mid + 7);
        c.stroke();
        plot.labelPx(X + 17, mid - 8, '+', { size: 12, color: 'rgba(35,38,47,.8)' });
        plot.labelPx(X + 17, mid + 14, '−', { size: 12, color: 'rgba(35,38,47,.8)' });
        plot.labelPx(X - 10, mid - 12, 'ε=' + num(state.emf, 0) + ' V', { align: 'right', size: 10.5, color: C.orange });
      }

      plot.onDraw(function () {
        const c = plot.c;
        c.lineWidth = 2;
        c.strokeStyle = 'rgba(35,38,47,.75)';
        const r = calc();
        const wire = function (x1, y1, x2, y2) {
          plot.line(x1, y1, x2, y2, { color: 'rgba(35,38,47,.75)', width: 2 });
        };
        if (state.mode === 'series') {
          const L = 1.2, R = 8.8, T = 4.7, B = 1.5;
          wire(L, T, 3.4, T); resistor(3.4, T, 6.6, T, 'R₁ = ' + num(state.r1, 0) + ' Ω', C.orange);
          wire(6.6, T, R, T);
          wire(R, T, R, B);
          wire(R, B, 6.6, B); resistor(6.6, B, 3.4, B, 'R₂ = ' + num(state.r2, 0) + ' Ω', C.blue);
          wire(3.4, B, L, B);
          wire(L, T, L, 3.9);
          wire(L, 2.3, L, B);
          battery(L, 3.9, 2.3);
          plot.arrow(2.3, T + 0.35, 3.0, T + 0.35, { color: C.green, width: 1.8, head: 6 });
          plot.labelPx(plot.px(2.65), plot.py(T + 0.35) - 7, 'I = ' + num(r.I, 2) + ' A',
            { align: 'center', size: 10.5, color: C.green });
        } else {
          const L = 1.2, R = 8.8, T = 4.9, M = 3.1, B = 1.3;
          wire(L, T, 3.4, T); resistor(3.4, T, 6.6, T, 'R₁ = ' + num(state.r1, 0) + ' Ω', C.orange);
          wire(6.6, T, R, T);
          wire(L, M, 3.4, M); resistor(3.4, M, 6.6, M, 'R₂ = ' + num(state.r2, 0) + ' Ω', C.blue);
          wire(6.6, M, R, M);
          wire(R, T, R, B);
          wire(L, T, L, M);
          wire(L, B, L, M);
          wire(L, B, R, B);
          battery(L, B, M);
          [ [L, M], [R, M] ].forEach(function (p) { plot.point(p[0], p[1], { r: 3.5, color: 'rgba(35,38,47,.7)' }); });
          plot.labelPx(plot.px(2.65), plot.py(T + 0.3) - 7, 'I₁ = ' + num(r.I1, 2) + ' A',
            { align: 'center', size: 10.5, color: C.orange });
          plot.labelPx(plot.px(2.65), plot.py(M + 0.3) - 7, 'I₂ = ' + num(r.I2, 2) + ' A',
            { align: 'center', size: 10.5, color: C.blue });
          plot.labelPx(plot.px(7.9), plot.py(B + 0.45), 'I = ' + num(r.I, 2) + ' A',
            { align: 'center', size: 10.5, color: C.green });
        }
      });

      function update() {
        state.mode = sel.value;
        state.emf = +se.input.value; state.r1 = +s1.input.value; state.r2 = +s2.input.value;
        plot.redraw();
        const r = calc();
        ctx.setReadout(ro,
          String.raw`等效电阻 $R_{\text{eq}} = ` + num(r.Req, 2) + String.raw`\ \Omega$，总电流 $I = ` + num(r.I, 2) +
          String.raw`\ \text{A}$。$U_1 = ` + num(r.U1, 2) + String.raw`\ \text{V}$，$U_2 = ` + num(r.U2, 2) +
          String.raw`\ \text{V}$，总功率 $P = ` + num(r.P, 1) + String.raw`\ \text{W}$。` +
          (state.mode === 'series' ? '串联电流处处相同，电压按电阻比例分配。' : '并联电压处处相同，电流按电阻反比分配。'));
      }

      sel.addEventListener('change', update);
      [se, s1, s2].forEach(function (s) { s.input.addEventListener('input', update); });
      update();
    }
  });

  /* ============================================================
     7. inductionLab — 法拉第电磁感应
     ============================================================ */
  VIZ.register('inductionLab', {
    title: '法拉第电磁感应实验室',
    tag: 'PHY 104',
    desc: '拖动磁铁位置、调节运动速度与匝数：右图曲线斜率 × 速度 = 感应电动势。磁铁静止时无论磁通多大都没有电动势。',
    render(ctx) {
      const c1 = ctx.canvas(320), c2 = ctx.canvas(320);
      sideBySide(c1, c2);
      const p1 = new VIZ.Plot(c1, { xmin: -3.6, xmax: 3.6, ymin: -2.4, ymax: 2.4, axes: false, grid: false });
      const p2 = new VIZ.Plot(c2, { xmin: -3, xmax: 3, ymin: -1.35, ymax: 1.35 });
      const state = { x: 1.6, v: 1.2, N: 100 };
      const ctl = ctx.controls();
      const sx = ctx.slider(ctl, '磁铁位置 x', -3, 3, 0.05, 1.6, function (v) { return num(+v, 2); });
      const sv = ctx.slider(ctl, '运动速度 v', -3, 3, 0.1, 1.2, function (v) { return num(+v, 1); });
      const sn = ctx.slider(ctl, '线圈匝数 N', 10, 200, 5, 100, function (v) { return num(+v, 0); });
      const ro = ctx.readout();

      const flux = function (x) { return 1 / (1 + Math.pow(x / 1.1, 2)); };
      const dflux = function (x) {
        const a = 1.1;
        return -2 * x / (a * a) / Math.pow(1 + Math.pow(x / a, 2), 2);
      };

      p1.onDraw(function () {
        const c = p1.c;
        /* 线圈：若干竖直椭圆 */
        for (let k = 0; k < 4; k++) {
          c.beginPath();
          c.strokeStyle = k % 2 ? C.gold : 'rgba(184,134,11,.55)';
          c.lineWidth = 2.4;
          c.ellipse(p1.px(0) + (k - 1.5) * 7, p1.py(0), 9, 58, 0, 0, Math.PI * 2);
          c.stroke();
        }
        p1.labelPx(p1.px(0), p1.py(0) + 76, '线圈 N = ' + num(state.N, 0), { align: 'center', size: 10.5, color: C.gold });
        /* 磁铁 */
        const mx = state.x, my = 0;
        const x1 = p1.px(mx - 0.55), x2 = p1.px(mx + 0.55);
        const y1 = p1.py(my - 0.26), y2 = p1.py(my + 0.26);
        c.fillStyle = C.red; c.fillRect(x1, y1, (x2 - x1) / 2, y2 - y1);
        c.fillStyle = C.blue; c.fillRect((x1 + x2) / 2, y1, (x2 - x1) / 2, y2 - y1);
        c.strokeStyle = 'rgba(35,38,47,.4)'; c.lineWidth = 1; c.strokeRect(x1, y1, x2 - x1, y2 - y1);
        c.fillStyle = '#fff'; c.font = '700 12px "Noto Sans SC",sans-serif'; c.textAlign = 'center';
        c.fillText('N', x1 + (x2 - x1) * 0.25, (y1 + y2) / 2 + 4);
        c.fillText('S', x1 + (x2 - x1) * 0.75, (y1 + y2) / 2 + 4);
        if (Math.abs(state.v) > 0.05) {
          velArrow(p1, mx, my + 0.6, state.v, C.green);
          p1.text(mx, my + 0.98, 'v', { size: 11, color: C.green });
        }
      });

      p2.onDraw(function () {
        p2.hline(0, { color: 'rgba(35,38,47,.25)', width: 1 });
        p2.fn(flux, { color: C.gold, width: 2.6 });
        const x = state.x, ph = flux(x), sl = dflux(x);
        p2.vline(x, { color: 'rgba(35,38,47,.2)', width: 1 });
        p2.point(x, ph, { r: 4.5, color: C.gold });
        /* 切线：斜率 = dΦ/dx */
        p2.line(x - 0.7, ph - sl * 0.7, x + 0.7, ph + sl * 0.7, { color: C.red, width: 1.8, dash: [5, 4] });
        p2.labelPx(8, 16, 'Φ(x)', { size: 11, color: 'rgba(35,38,47,.55)' });
      });

      function update() {
        state.x = +sx.input.value; state.v = +sv.input.value; state.N = +sn.input.value;
        p1.redraw(); p2.redraw();
        const ph = flux(state.x), sl = dflux(state.x), emf = -state.N * sl * state.v;
        const lenz = Math.abs(state.v) < 0.05 ? '磁铁静止，磁通量不变，<b>无感应电动势</b>'
          : (Math.abs(state.x) < 1.0 && state.v * state.x < 0 ? '磁铁靠近线圈，感应电流的磁场<b>排斥</b>磁铁（来拒）'
            : (Math.abs(state.x) < 2.2 && state.v * state.x > 0 ? '磁铁远离线圈，感应电流的磁场<b>吸引</b>磁铁（去留）' : '磁铁在远处，磁通量很小，感应微弱'));
        ctx.setReadout(ro,
          String.raw`$\Phi = ` + num(ph, 3) + String.raw`$（相对单位），$\frac{d\Phi}{dx} = ` + num(sl, 3) +
          String.raw`$，$v = ` + num(state.v, 2) + String.raw`$。感应电动势 $|\mathcal{E}| = N\left|\frac{d\Phi}{dx}\right|v = ` +
          num(Math.abs(emf), 2) + String.raw`\ \text{V}$。` + lenz + '——负号正是楞次定律。');
      }

      [sx, sv, sn].forEach(function (s) { s.input.addEventListener('input', update); });
      update();
    }
  });

  /* ============================================================
     8. shmLab — 简谐运动
     ============================================================ */
  VIZ.register('shmLab', {
    title: '简谐运动实验室',
    tag: 'PHY 203',
    desc: '拖动振幅与角频率，点击播放：左图弹簧振子实时运动，右图描出 x–t 正弦曲线。周期只由 ω 决定。',
    render(ctx) {
      const c1 = ctx.canvas(300), c2 = ctx.canvas(300);
      sideBySide(c1, c2);
      const p1 = new VIZ.Plot(c1, { xmin: -1.7, xmax: 1.7, ymin: -1.4, ymax: 1.4, axes: false, grid: false });
      const p2 = new VIZ.Plot(c2, { xmin: 0, xmax: 20, ymin: -1.8, ymax: 1.8 });
      const state = { A: 0.9, w: 2.2, t: 0.8, playing: true };
      const ctl = ctx.controls();
      const sa = ctx.slider(ctl, '振幅 A（m）', 0.2, 1.5, 0.05, 0.9, function (v) { return num(+v, 2); });
      const sw = ctx.slider(ctl, '角频率 ω（rad/s）', 0.8, 6, 0.1, 2.2, function (v) { return num(+v, 1); });
      const btn = ctx.button(ctl, '⏸ 暂停', function () {
        state.playing = !state.playing;
        btn.textContent = state.playing ? '⏸ 暂停' : '▶ 播放';
      });
      const ro = ctx.readout();
      let roClock = 0;

      p1.onDraw(function () {
        const x = state.A * Math.cos(state.w * state.t);
        /* 墙 */
        const c = p1.c;
        c.strokeStyle = 'rgba(35,38,47,.65)';
        c.lineWidth = 2.4;
        c.beginPath();
        c.moveTo(p1.px(-1.55), p1.py(-1.0)); c.lineTo(p1.px(-1.55), p1.py(1.0));
        c.stroke();
        /* 弹簧 */
        const pts = [];
        const x1 = -1.5, x2 = x - 0.28, n = 22;
        for (let i = 0; i <= n; i++) {
          const u = i / n;
          pts.push([x1 + (x2 - x1) * u, (i === 0 || i === n ? 0 : (i % 2 ? 0.22 : -0.22))]);
        }
        p1.path(pts, { color: 'rgba(35,38,47,.7)', width: 2 });
        /* 平衡位置 */
        p1.vline(0, { color: 'rgba(35,38,47,.18)', width: 1, dash: [5, 5] });
        p1.labelPx(p1.px(0) - 10, p1.py(0) + 70, '平衡位置', { size: 10, color: 'rgba(35,38,47,.45)' });
        /* 质量块 */
        blockPx(p1, x, 0, 0.56, 0.7, C.orange, 'm');
        p1.labelPx(p1.px(x), p1.py(0) - 34, 'x = ' + num(x, 2) + ' m', { align: 'center', size: 10.5, color: 'rgba(35,38,47,.7)' });
        /* 振幅范围 */
        p1.vline(state.A, { color: 'rgba(231,117,0,.25)', width: 1 });
        p1.vline(-state.A, { color: 'rgba(231,117,0,.25)', width: 1 });
      });

      p2.onDraw(function () {
        const A = state.A, w = state.w;
        p2.fn(function (tt) { return A * Math.cos(w * tt); }, { color: 'rgba(35,38,47,.18)', width: 1.4, dash: [4, 4] });
        p2.fn(function (tt) { return tt <= state.t + 1e-9 ? A * Math.cos(w * tt) : NaN; }, { color: ctx.color, width: 2.6 });
        p2.vline(state.t, { color: 'rgba(35,38,47,.2)', width: 1 });
        p2.point(state.t, A * Math.cos(w * state.t), { r: 4.5, color: ctx.color });
        p2.labelPx(8, 16, 'x / m', { size: 11, color: 'rgba(35,38,47,.55)' });
        p2.labelPx(p2.W - 42, p2.H - 10, 't / s', { size: 11, color: 'rgba(35,38,47,.55)' });
      });

      function readout() {
        const x = state.A * Math.cos(state.w * state.t);
        const v = -state.A * state.w * Math.sin(state.w * state.t);
        const a = -state.w * state.w * x;
        const T = 2 * Math.PI / state.w;
        ctx.setReadout(ro,
          String.raw`$T = \frac{2\pi}{\omega} = ` + num(T, 2) + String.raw`\ \text{s}$，此刻 $x = ` + num(x, 2) +
          String.raw`\ \text{m}$，$v = ` + num(v, 2) + String.raw`\ \text{m/s}$，$a = -\omega^2x = ` + num(a, 2) +
          String.raw`\ \text{m/s}^2$。总能量 $E = \frac{1}{2}m\omega^2A^2 = ` + num(0.5 * state.w * state.w * state.A * state.A, 3) +
          String.raw`\ \text{J}$（取 $m = 1\ \text{kg}$）保持不变。`);
      }

      function syncView() {
        const span = 3 * 2 * Math.PI / state.w;
        p2.o.xmax = span;
        if (state.t > span) state.t = 0;
      }

      function update() {
        state.A = +sa.input.value; state.w = +sw.input.value;
        syncView();
        p1.redraw(); p2.redraw(); readout();
      }

      ctx.animate(function (dt) {
        if (!state.playing) return;
        state.t += dt;
        if (state.t > 3 * 2 * Math.PI / state.w) state.t = 0;
        p1.redraw(); p2.redraw();
        roClock += dt;
        if (roClock > 0.15) { roClock = 0; readout(); }
      });

      sa.input.addEventListener('input', update);
      sw.input.addEventListener('input', update);
      update();
    }
  });

  /* ============================================================
     9. waveLab — 波的叠加
     ============================================================ */
  VIZ.register('waveLab', {
    title: '波的叠加与干涉',
    tag: 'PHY 203',
    desc: '两列同频波（细线）叠加成合成波（粗线）：拖动相位差与振幅，观察相长（变高）与相消（变矮甚至抵消）。',
    render(ctx) {
      const cv = ctx.canvas(330);
      const plot = new VIZ.Plot(cv, { xmin: 0, xmax: 12.6, ymin: -3.1, ymax: 3.1 });
      const state = { a1: 1.0, a2: 0.8, phi: Math.PI / 2, t: 0, playing: true };
      const ctl = ctx.controls();
      const s1 = ctx.slider(ctl, '振幅 A₁', 0, 1.5, 0.05, 1.0, function (v) { return num(+v, 2); });
      const s2 = ctx.slider(ctl, '振幅 A₂', 0, 1.5, 0.05, 0.8, function (v) { return num(+v, 2); });
      const sp = ctx.slider(ctl, '相位差 Δφ', 0, Math.PI * 2, 0.05, Math.PI / 2, function (v) { return num(deg(+v), 0) + '°'; });
      const btn = ctx.button(ctl, '⏸ 暂停', function () {
        state.playing = !state.playing;
        btn.textContent = state.playing ? '⏸ 暂停' : '▶ 播放';
      });
      const ro = ctx.readout();
      let clock = 0;

      const k = 1.5, w = 2.0;
      const y1 = function (x) { return state.a1 * Math.cos(k * x - w * state.t); };
      const y2 = function (x) { return state.a2 * Math.cos(k * x - w * state.t + state.phi); };
      const yr = function (x) { return y1(x) + y2(x); };

      plot.onDraw(function () {
        plot.hline(0, { color: 'rgba(35,38,47,.2)', width: 1 });
        plot.fn(y1, { color: 'rgba(31,94,158,.45)', width: 1.4 });
        plot.fn(y2, { color: 'rgba(46,125,107,.45)', width: 1.4 });
        plot.fn(yr, { color: ctx.color, width: 2.8 });
        plot.labelPx(8, 16, 'y', { size: 11, color: 'rgba(35,38,47,.55)' });
        plot.labelPx(plot.W - 42, plot.H - 10, 'x', { size: 11, color: 'rgba(35,38,47,.55)' });
      });

      function readout() {
        const amp = Math.sqrt(state.a1 * state.a1 + state.a2 * state.a2 + 2 * state.a1 * state.a2 * Math.cos(state.phi));
        const kind = Math.abs(state.phi) < 0.05 ? '<b>相长干涉</b>（同相）'
          : (Math.abs(state.phi - Math.PI) < 0.05 ? '<b>相消干涉</b>（反相）'
            : (Math.cos(state.phi) > 0 ? '接近同相，合成振幅增大' : '接近反相，合成振幅减小'));
        ctx.setReadout(ro,
          String.raw`相位差 $\Delta\varphi = ` + num(deg(state.phi), 0) + String.raw`^\circ$，合成振幅 ` +
          String.raw`$A = \sqrt{A_1^2 + A_2^2 + 2A_1A_2\cos\Delta\varphi} = ` + num(amp, 3) + String.raw`$。` + kind +
          String.raw`。拖动相位差从 $0^\circ$ 到 $180^\circ$，合成波从最高逐渐降到最低。`);
      }

      ctx.animate(function (dt) {
        if (!state.playing) return;
        state.t += dt;
        plot.redraw();
        clock += dt;
        if (clock > 0.15) { clock = 0; readout(); }
      });

      function update() {
        state.a1 = +s1.input.value; state.a2 = +s2.input.value; state.phi = +sp.input.value;
        plot.redraw(); readout();
      }
      [s1, s2, sp].forEach(function (s) { s.input.addEventListener('input', update); });
      update();
    }
  });

  /* ============================================================
     10. thermoLab — 理想气体与等温功
     ============================================================ */
  VIZ.register('thermoLab', {
    title: '理想气体 P–V 实验室',
    tag: 'PHY 301',
    desc: '调节温度与体积：曲线是等温线 P = nRT/V，橙色阴影是等温膨胀对外做的功 W = nRT ln(V/V₀)。',
    render(ctx) {
      const cv = ctx.canvas(340);
      const plot = new VIZ.Plot(cv, { xmin: 0, xmax: 0.26, ymin: 0, ymax: 260 });
      const state = { T: 400, V: 0.1 };
      const n = 1, R = 8.31, V0 = 0.05;
      const ctl = ctx.controls();
      const st = ctx.slider(ctl, '温度 T（K）', 200, 600, 10, 400, function (v) { return num(+v, 0) + ' K'; });
      const sv = ctx.slider(ctl, '体积 V（m³）', 0.02, 0.24, 0.005, 0.1, function (v) { return num(+v, 3); });
      const ro = ctx.readout();

      const P = function (V, T) { return n * R * T / V / 1000; };

      plot.onDraw(function () {
        /* 参考等温线 */
        plot.fn(function (V) { return P(V, 300); }, { color: 'rgba(35,38,47,.22)', width: 1.4, dash: [5, 5] });
        plot.fn(function (V) { return P(V, 500); }, { color: 'rgba(35,38,47,.22)', width: 1.4, dash: [5, 5] });
        plot.fn(function (V) { return P(V, state.T); }, { color: ctx.color, width: 2.8 });
        /* 等温功面积 */
        if (state.V > V0 + 1e-9) areaUnder(plot, function (V) { return P(V, state.T); }, V0, state.V, 'rgba(231,117,0,.16)');
        plot.vline(V0, { color: 'rgba(35,38,47,.2)', width: 1, dash: [5, 4] });
        plot.labelPx(plot.px(V0) + 5, plot.H - 12, 'V₀', { size: 10.5, color: 'rgba(35,38,47,.45)' });
        const p = P(state.V, state.T);
        plot.vline(state.V, { color: 'rgba(35,38,47,.18)', width: 1 });
        plot.point(state.V, p, { r: 5, color: ctx.color });
        plot.labelPx(8, 14, 'P / kPa', { size: 11, color: 'rgba(35,38,47,.55)' });
        plot.labelPx(plot.W - 52, plot.H - 10, 'V / m³', { size: 11, color: 'rgba(35,38,47,.55)' });
      });

      function update() {
        state.T = +st.input.value; state.V = +sv.input.value;
        plot.redraw();
        const p = P(state.V, state.T);
        const W = n * R * state.T * Math.log(state.V / V0);
        ctx.setReadout(ro,
          String.raw`$n = 1\ \text{mol}$，$T = ` + num(state.T, 0) + String.raw`\ \text{K}$，$V = ` + num(state.V, 3) +
          String.raw`\ \text{m}^3$：$P = \frac{nRT}{V} \approx ` + num(p, 1) + String.raw`\ \text{kPa}$。` +
          String.raw`沿该等温线从 $V_0 = 0.05\ \text{m}^3$ 到当前体积，$W = nRT\ln\frac{V}{V_0} \approx ` + num(W, 0) +
          String.raw`\ \text{J}$。等温过程 $\Delta U = 0$，吸收的热量全部用来对外做功（$V < V_0$ 时 $W < 0$，外界对气体做功）。`);
      }

      [st, sv].forEach(function (s) { s.input.addEventListener('input', update); });
      update();
    }
  });

  /* ============================================================
     11. relativityLab — 时间膨胀与长度收缩
     ============================================================ */
  VIZ.register('relativityLab', {
    title: '相对论效应实验室',
    tag: 'PHY 208',
    desc: '拖动 β = v/c：左侧光钟的光子走更长的斜线（时间膨胀），右侧尺子沿运动方向收缩。γ 随 β 非线性暴涨。',
    render(ctx) {
      const cv = ctx.canvas(330);
      const plot = new VIZ.Plot(cv, { xmin: 0, xmax: 10, ymin: 0, ymax: 6, axes: false, grid: false });
      const state = { beta: 0.6 };
      const ctl = ctx.controls();
      const sb = ctx.slider(ctl, '速度 β = v/c', 0, 0.99, 0.01, 0.6, function (v) { return num(+v, 2); });
      const ro = ctx.readout();

      plot.onDraw(function () {
        const b = state.beta;
        const g = 1 / Math.sqrt(Math.max(1e-6, 1 - b * b));
        const c = plot.c;
        /* 左：光钟 */
        c.strokeStyle = 'rgba(35,38,47,.65)';
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(plot.px(0.8), plot.py(4.7)); c.lineTo(plot.px(4.6), plot.py(4.7));
        c.moveTo(plot.px(0.8), plot.py(1.7)); c.lineTo(plot.px(4.6), plot.py(1.7));
        c.stroke();
        c.fillStyle = 'rgba(35,38,47,.45)';
        c.font = '11px "Noto Sans SC",sans-serif';
        c.textAlign = 'left';
        c.fillText('反射镜', plot.px(0.8), plot.py(5.0));
        /* 光子路径：竖直（固有）与斜线（观察者） */
        plot.line(1.3, 1.7, 1.3, 4.7, { color: 'rgba(31,94,158,.35)', width: 1.6, dash: [5, 4] });
        const d = clamp(2.0 * b / Math.sqrt(1 - b * b), 0, 2.9);
        plot.arrow(1.3, 1.7, 1.3 + d, 4.7, { color: C.orange, width: 2.6, head: 8 });
        plot.line(1.3 + d, 1.7, 1.3 + d, 4.7, { color: 'rgba(35,38,47,.2)', width: 1, dash: [4, 4] });
        plot.labelPx(plot.px(1.3 + d / 2) + 4, plot.py(3.35), 'cΔt/2', { size: 10, color: C.orange });
        plot.labelPx(plot.px(1.15), plot.py(3.2), 'h', { size: 10, color: 'rgba(35,38,47,.5)' });
        plot.labelPx(plot.px(2.0), plot.py(0.75), '时间膨胀：光子多走路程',
          { align: 'center', size: 10.5, color: 'rgba(35,38,47,.55)' });
        /* 右：长度收缩 */
        plot.labelPx(plot.px(6.0), plot.py(5.2), '固有长度 L₀', { size: 10.5, color: 'rgba(35,38,47,.55)' });
        c.fillStyle = 'rgba(31,94,158,.55)';
        c.fillRect(plot.px(6.0), plot.py(4.9), plot.px(9.4) - plot.px(6.0), 10);
        plot.labelPx(plot.px(6.0), plot.py(3.85), '观测长度 L = L₀/γ', { size: 10.5, color: 'rgba(35,38,47,.55)' });
        c.fillStyle = C.orange;
        c.fillRect(plot.px(6.0), plot.py(3.55), (plot.px(9.4) - plot.px(6.0)) / g, 10);
        plot.labelPx(plot.px(6.0), plot.py(2.85), 'γ = ' + num(g, 2) + '，L/L₀ = ' + num(1 / g, 2),
          { size: 10.5, color: C.orange });
      });

      function update() {
        state.beta = +sb.input.value;
        plot.redraw();
        const b = state.beta, g = 1 / Math.sqrt(Math.max(1e-6, 1 - b * b));
        ctx.setReadout(ro,
          String.raw`$\beta = ` + num(b, 2) + String.raw`$，$\gamma = \frac{1}{\sqrt{1-\beta^2}} = ` + num(g, 3) +
          String.raw`$。时间膨胀 $\Delta t = ` + num(g, 3) + String.raw`\,\Delta t_0$，长度收缩 $L = ` + num(1 / g, 3) +
          String.raw`\,L_0$。当 $\beta \to 1$ 时 $\gamma \to \infty$——这也是有静质量物体无法达到光速的原因。`);
      }

      sb.input.addEventListener('input', update);
      update();
    }
  });

  /* ============================================================
     12. photoelectricLab — 光电效应
     ============================================================ */
  VIZ.register('photoelectricLab', {
    title: '光电效应实验室',
    tag: 'PHY 208',
    desc: '调节入射光波长、光强与金属材料：只有光子能量超过逸出功才有电子逸出，光强只改变电流大小。',
    render(ctx) {
      const cv = ctx.canvas(330);
      const plot = new VIZ.Plot(cv, { xmin: 0, xmax: 10, ymin: -0.9, ymax: 6, axes: false, grid: false });
      const state = { lam: 420, inten: 60, W: 2.28 };
      const ctl = ctx.controls();
      const sl = ctx.slider(ctl, '波长 λ（nm）', 200, 700, 5, 420, function (v) { return num(+v, 0) + ' nm'; });
      const si = ctx.slider(ctl, '光强', 0, 100, 5, 60, function (v) { return num(+v, 0) + '%'; });
      const sel = ctx.select(ctl, '阴极材料', [['2.28', '钠（2.28 eV）'], ['4.30', '锌（4.30 eV）'], ['6.35', '铂（6.35 eV）']], '2.28');
      const ro = ctx.readout();

      plot.onDraw(function () {
        const E = 1240 / state.lam;
        const W = state.W;
        const K = Math.max(0, E - W);
        const emit = E > W;
        const c = plot.c;
        const scale = 3.4 / Math.max(4.2, E, W + K);
        const bars = [
          { x: 1.4, val: E, color: C.orange, label: '光子 hf', valText: num(E, 2) + ' eV' },
          { x: 4.2, val: W, color: C.purple, label: '逸出功 W', valText: num(W, 2) + ' eV' },
          { x: 6.9, val: K, color: emit ? C.green : 'rgba(139,142,156,.5)', label: '最大动能 K', valText: num(K, 2) + ' eV' }
        ];
        c.strokeStyle = 'rgba(35,38,47,.45)';
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(plot.px(0.2), plot.py(0)); c.lineTo(plot.px(9.8), plot.py(0));
        c.stroke();
        bars.forEach(function (b) {
          const h = b.val * scale;
          plot.rectArea(b.x - 0.6, b.x + 0.6, 0, h, b.color);
          plot.labelPx(plot.px(b.x), plot.py(h) - 7, b.valText, { align: 'center', size: 10.5, color: b.color });
          plot.labelPx(plot.px(b.x), plot.py(-0.05) + 16, b.label, { align: 'center', size: 10.5, color: 'rgba(35,38,47,.6)' });
        });
        /* 电子与电流指示 */
        if (emit) {
          plot.arrow(7.9, 3.2, 9.3, 3.2, { color: C.green, width: 2.4, head: 7 });
          plot.labelPx(plot.px(8.6), plot.py(3.2) - 8, 'e⁻', { align: 'center', size: 11, color: C.green });
          c.fillStyle = 'rgba(46,125,107,.12)';
          c.fillRect(plot.px(7.7), plot.py(5.6), plot.px(9.7) - plot.px(7.7), plot.py(4.0) - plot.py(5.6));
          plot.labelPx(plot.px(8.7), plot.py(5.35), '光电流 ' + num(state.inten / 100 * 10, 1) + ' µA',
            { align: 'center', size: 10.5, color: C.green });
        } else {
          plot.labelPx(plot.px(7.9), plot.py(3.4), '光子能量不足，无电子逸出',
            { align: 'center', size: 11, color: 'rgba(192,57,43,.8)' });
        }
      });

      function update() {
        state.lam = +sl.input.value;
        state.inten = +si.input.value;
        state.W = parseFloat(sel.value);
        plot.redraw();
        const E = 1240 / state.lam, K = E - state.W;
        const emit = K > 0;
        ctx.setReadout(ro,
          String.raw`$\lambda = ` + num(state.lam, 0) + String.raw`\ \text{nm}$ 的光子能量 $E = \frac{1240}{\lambda} = ` + num(E, 2) +
          String.raw`\ \text{eV}$，逸出功 $W = ` + num(state.W, 2) + String.raw`\ \text{eV}$。` +
          (emit
            ? String.raw`$K_{\max} = E - W = ` + num(K, 2) + String.raw`\ \text{eV}$，遏止电压 $V_s = ` + num(K, 2) +
              String.raw`\ \text{V}$。光强只改变每秒光子数，从而改变电流大小，不改变单个电子的能量。`
            : String.raw`$E < W$，<b>无论光强多大都不会有电子逸出</b>。截止波长 $\lambda_0 = \frac{1240}{W} = ` +
              num(1240 / state.W, 1) + String.raw`\ \text{nm}$。这正是光的粒子性最直接的证据。`));
      }

      sl.input.addEventListener('input', update);
      si.input.addEventListener('input', update);
      sel.addEventListener('change', update);
      update();
    }
  });

  /* ============================================================
     13. quantumWellLab — 无限深方势阱
     ============================================================ */
  VIZ.register('quantumWellLab', {
    title: '无限深方势阱',
    tag: 'PHY 208',
    desc: '拖动势阱宽度 L 与量子数 n：能级 Eₙ ∝ n²/L²，波函数是驻波。盒子越小，能级间隔越大。',
    render(ctx) {
      const cv = ctx.canvas(350);
      const plot = new VIZ.Plot(cv, { xmin: -0.06, xmax: 1.06, ymin: 0, ymax: 26 });
      const state = { L: 1.0, n: 1 };
      const ctl = ctx.controls();
      const sl = ctx.slider(ctl, '势阱宽度 L（nm）', 0.5, 2, 0.05, 1.0, function (v) { return num(+v, 2) + ' nm'; });
      const sn = ctx.slider(ctl, '量子数 n', 1, 4, 1, 1, function (v) { return 'n = ' + num(+v, 0); });
      const ro = ctx.readout();

      const E = function (n, L) { return 0.3761 * n * n / (L * L); };

      plot.onDraw(function () {
        const c = plot.c;
        const top = plot.o.ymax;
        /* 势阱壁 */
        plot.line(0, 0, 0, top * 0.96, { color: 'rgba(35,38,47,.7)', width: 3 });
        plot.line(1, 0, 1, top * 0.96, { color: 'rgba(35,38,47,.7)', width: 3 });
        plot.line(0, 0, 1, 0, { color: 'rgba(35,38,47,.35)', width: 2 });
        plot.labelPx(plot.px(0.5), plot.py(top * 0.96) + 4, 'U → ∞', { align: 'center', size: 10.5, color: 'rgba(35,38,47,.45)' });
        /* 能级 */
        for (let n = 1; n <= 4; n++) {
          const e = E(n, state.L);
          plot.line(0, e, 1, e, { color: n === state.n ? C.orange : 'rgba(35,38,47,.28)', width: n === state.n ? 2.2 : 1.2 });
          plot.labelPx(plot.px(1.03), plot.py(e) + 4, 'E' + n, { size: 10.5, color: n === state.n ? C.orange : 'rgba(35,38,47,.5)' });
        }
        /* 波函数：在所选能级上下振荡 */
        const n = state.n, e = E(n, state.L), amp = clamp(plot.o.ymax * 0.07, 0.5, 2.5);
        const pts = [];
        for (let i = 0; i <= 120; i++) {
          const u = i / 120;
          pts.push([u, e + amp * Math.sin(n * Math.PI * u)]);
        }
        plotPath(plot, pts, { color: ctx.color, width: 2.6 });
        /* |ψ|² 的淡淡包络 */
        const pts2 = [];
        for (let i = 0; i <= 120; i++) {
          const u = i / 120;
          pts2.push([u, e + amp * 0.55 * Math.pow(Math.sin(n * Math.PI * u), 2)]);
        }
        plotPath(plot, pts2, { color: 'rgba(231,117,0,.35)', width: 1.4, dash: [4, 4] });
        plot.labelPx(plot.px(0.02), plot.py(top * 0.96) - 2, 'ψₙ(x)', { size: 10.5, color: ctx.color });
      });

      function update() {
        state.L = +sl.input.value; state.n = +sn.input.value;
        plot.o.ymax = Math.max(2, E(4, state.L) * 1.14);
        plot.redraw();
        const E1 = E(1, state.L), En = E(state.n, state.L);
        const dE = En - E1;
        const lam = dE > 0 ? 1240 / dE : Infinity;
        ctx.setReadout(ro,
          String.raw`$L = ` + num(state.L, 2) + String.raw`\ \text{nm}$，基态 $E_1 = \frac{h^2}{8mL^2} \approx ` + num(E1, 2) +
          String.raw`\ \text{eV}$，$E_{` + state.n + String.raw`} = n^2E_1 \approx ` + num(En, 2) + String.raw`\ \text{eV}$。` +
          (state.n > 1
            ? String.raw`$n = ` + state.n + String.raw` \to 1$ 的跃迁放出光子能量 $\Delta E = ` + num(dE, 2) +
              String.raw`\ \text{eV}$，波长约 ` + num(lam, 0) + String.raw`\ \text{nm}$。`
            : String.raw`基态能量 $E_1 > 0$：粒子无法完全静止，这是不确定性原理的直接体现。`));
      }

      sl.input.addEventListener('input', update);
      sn.input.addEventListener('input', update);
      update();
    }
  });

})();
