/* ============================================================
   Lean-Syntax — 轻量 Lean 4 代码着色
   只处理显式标记的 pre.lean-code / code.lean-code，
   不触碰正文与 MiniTeX 公式。
   ============================================================ */
(function () {
  'use strict';

  const KEYWORDS = new Set([
    'def', 'theorem', 'lemma', 'example', 'abbrev', 'opaque', 'axiom', 'constant',
    'inductive', 'structure', 'class', 'instance', 'deriving', 'extends', 'where',
    'namespace', 'open', 'section', 'variable', 'universe', 'import', 'export',
    'by', 'fun', 'match', 'with', 'if', 'then', 'else', 'let', 'in', 'do', 'return',
    'have', 'show', 'from', 'at', 'private', 'protected', 'noncomputable', 'partial',
    'mutual', 'termination_by', 'decreasing_by', 'syntax', 'macro', 'elab', 'macro_rules',
    'attribute', 'set_option', 'local', 'scoped', 'infix', 'infixl', 'infixr', 'notation',
    'end', 'as', 'using', 'suffices', 'forall', 'exists', 'Type', 'Prop', 'Sort'
  ]);

  const TACTICS = new Set([
    'intro', 'intros', 'exact', 'apply', 'constructor', 'cases', 'rcases', 'obtain',
    'rw', 'rewrite', 'simp', 'simp_all', 'omega', 'linarith', 'nlinarith', 'ring',
    'field_simp', 'norm_num', 'native_decide', 'decide', 'calc', 'refine', 'assumption',
    'contradiction', 'exfalso', 'by_contra', 'push_neg', 'specialize', 'subst', 'clear',
    'rename_i', 'revert', 'generalize', 'induction', 'ext', 'funext', 'aesop', 'tauto',
    'trivial', 'rfl', 'sorry', 'admit', 'exact_mod_cast', 'positivity'
  ]);

  const TYPES = new Set([
    'Nat', 'Int', 'Bool', 'String', 'Char', 'Float', 'List', 'Array', 'Option', 'Sum',
    'Prod', 'And', 'Or', 'Not', 'Iff', 'True', 'False', 'Exists', 'Eq', 'Set', 'Finset',
    'Type', 'Prop', 'Sort', 'Unit', 'Empty', 'Subtype', 'Quot', 'Quotient'
  ]);

  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
  function esc(s) { return s.replace(/[&<>]/g, c => ESC[c]); }

  function tokenClass(tok) {
    if (tok[0] === '-' || tok.startsWith('/-')) return 'tok-c';
    if (tok[0] === '"') return 'tok-s';
    if (/^\d/.test(tok)) return 'tok-n';
    if (KEYWORDS.has(tok)) return 'tok-k';
    if (TACTICS.has(tok)) return 'tok-t';
    if (TYPES.has(tok)) return 'tok-ty';
    return '';
  }

  function highlightCode(el) {
    if (!el || el.dataset.leanHl === '1') return;
    const src = el.textContent;
    if (!src.trim()) return;
    const re = /(--[^\n]*|\/-[\s\S]*?-\/)|("(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_'.!?]*)|(\s+)|([\s\S])/g;
    let out = '', m;
    while ((m = re.exec(src))) {
      const tok = m[0];
      if (m[5]) { out += tok; continue; }
      const cls = tokenClass(tok);
      out += cls ? '<span class="' + cls + '">' + esc(tok) + '</span>' : esc(tok);
    }
    el.innerHTML = out;
    el.dataset.leanHl = '1';
    el.classList.add('lean-hl');
  }

  function highlight(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('pre.lean-code > code, code.lean-code').forEach(highlightCode);
  }

  window.LeanSyntax = { highlight: highlight };
})();
