/* Картка ma-14-002. Модель: bₙ = b₁qⁿ⁻¹. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const term = (p, i) => p.b * Math.pow(p.q, i - 1), BARS = true;
  const sum = (b, q, n) => q === 1 ? b * n : b * (1 - Math.pow(q, n)) / (1 - q);

  VYDYVO.card({
    id: 'ma-14-002',
    title: 'Геометрична прогресія',
    level: 2,
    tags: ['геометрична прогресія', 'послідовність', 'знаменник', 'сума'],
    desc: 'Геометрична прогресія — послідовність, у якій кожен наступний член дорівнює попередньому, помноженому на сталий знаменник q (b₁ ≠ 0, q ≠ 0). При |q| > 1 модулі членів зростають, при |q| < 1 спадають, при q < 0 знаки чергуються. Суму нескінченної прогресії має лише випадок |q| < 1.',
    formula: '<math display="block"><msub><mi>b</mi><mi>n</mi></msub><mo>=</mo><msub><mi>b</mi><mn>1</mn></msub><msup><mi>q</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup></math><math display="block"><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>b</mi><mn>1</mn></msub><mo>(</mo><mn>1</mn><mo>−</mo><msup><mi>q</mi><mi>n</mi></msup><mo>)</mo></mrow><mrow><mn>1</mn><mo>−</mo><mi>q</mi></mrow></mfrac><mo>,</mo><mi>q</mi><mo>≠</mo><mn>1</mn></math><math display="block"><mi>S</mi><mo>=</mo><mfrac><msub><mi>b</mi><mn>1</mn></msub><mrow><mn>1</mn><mo>−</mo><mi>q</mi></mrow></mfrac><mo>,</mo><mo stretchy="false">|</mo><mi>q</mi><mo stretchy="false">|</mo><mo>&lt;</mo><mn>1</mn></math>',
    vars: [['b₁', 'перший член', 'без одиниць'], ['q', 'знаменник прогресії', 'без одиниць'], ['n', 'номер члена', 'ціле ≥ 1'], ['bₙ', 'n-й член', 'без одиниць'], ['Sₙ', 'сума перших n членів', 'без одиниць'], ['S', 'сума нескінченної прогресії', 'без одиниць']],
    params: [
      { key: 'b', label: 'Перший член b₁', unit: '', min: -10, max: 10, step: 1, def: 4 },
      { key: 'q', label: 'Знаменник q', unit: '', min: -2, max: 2, step: 0.1, def: 0.7 },
      { key: 'n', label: 'Кількість членів n', unit: '', min: 1, max: 12, step: 1, def: 8 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.base = ln(svg, lib, 'var(--muted)', 1);
        el.bars = []; for (let i = 0; i < 12; i++) el.bars.push(ln(svg, lib, 'var(--v-velocity)', 14));
        el.pts = []; for (let i = 0; i < 12; i++) el.pts.push(paint(lib.circle(svg, 4, ''), { fill: 'var(--text)' }));
        el.r1 = tx(svg, lib, 8, 252); el.r2 = tx(svg, lib, 8, 272); el.r3 = tx(svg, lib, 8, 292);
        lib.text(svg, 'Стовпці — члени bₙ; висоти в спільному масштабі', 'muted-label').set(8, 314);
        return el;
      },
      frame(t, p, el) {
        const n = Math.round(p.n), v = []; for (let i = 1; i <= n; i++) v.push(term(p, i));
        const hi = Math.max(0, ...v), lo = Math.min(0, ...v), sc = 210 / ((hi - lo) || 1), y0 = 22 + hi * sc;
        el.base.set(8, y0, 352, y0);
        const shown = Math.min(n, Math.floor((t % 10) / 0.45) + 1);
        for (let i = 0; i < 12; i++) {
          const on = i < shown, x = 22 + i * 29, y = on ? y0 - v[i] * sc : y0;
          el.bars[i].el.style.display = on && BARS ? '' : 'none'; el.pts[i].el.style.display = on ? '' : 'none';
          el.bars[i].set(x, y0, x, y); el.pts[i].set(x, y);
        }
        el.r1.put(`b₁ = ${fmt(p.b)};  q = ${fmt(p.q)};  n = ${n}`);
        el.r2.put(`bₙ = ${fmt(term(p, n))};  Sₙ = ${fmt(sum(p.b, p.q, n))}`);
        el.r3.put(p.q === 0 || p.b === 0 ? 'b₁ = 0 або q = 0: це не геометрична прогресія' : Math.abs(p.q) < 1 ? `S = b₁/(1 − q) = ${fmt(p.b / (1 - p.q))}` : '|q| ≥ 1: нескінченної суми немає');
      }
    },
    example: p => { const n = Math.round(p.n); return { given: `b₁ = ${fmt(p.b)}; q = ${fmt(p.q)}; n = ${n}`,
      steps: [`bₙ = b₁qⁿ⁻¹ = ${fmt(p.b)}·(${fmt(p.q)})^${n - 1} = ${fmt(p.b * Math.pow(p.q, n - 1))}`, p.q === 1 ? `q = 1: Sₙ = n·b₁ = ${fmt(n * p.b)}` : `Sₙ = b₁(1 − qⁿ)/(1 − q) = ${fmt(sum(p.b, p.q, n))}`, Math.abs(p.q) < 1 ? `S = b₁/(1 − q) = ${fmt(p.b / (1 - p.q))}` : '|q| ≥ 1: нескінченної суми немає'],
      answer: `bₙ = ${fmt(p.b * Math.pow(p.q, n - 1))}; Sₙ = ${fmt(sum(p.b, p.q, n))}` }; },
    apply: {
      inputs: [
        { key: 'b', label: 'Перший член b₁', unit: '', min: -1000000, max: 1000000, def: 4, from: 'b' },
        { key: 'q', label: 'Знаменник q', unit: '', min: -100, max: 100, def: 0.7, from: 'q' },
        { key: 'n', label: 'Номер n (ціле)', unit: '', min: 1, max: 1000, def: 8, from: 'n' }
      ],
      calc: v => {
        if (!Number.isInteger(v.n) || v.b === 0 || v.q === 0) return { steps: ['Потрібно: n ціле, b₁ ≠ 0, q ≠ 0.'], result: 'Перевірте дані', warn: 'Такі дані не задають геометричну прогресію.' };
        const bn = v.b * Math.pow(v.q, v.n - 1), S = sum(v.b, v.q, v.n), inf = Math.abs(v.q) < 1;
        return { warn: Number.isFinite(S) ? '' : 'Число завелике для обчислення.',
          steps: [`Дано: b₁ = ${fmt(v.b)}; q = ${fmt(v.q)}; n = ${v.n}`, `qⁿ⁻¹ = ${fmt(Math.pow(v.q, v.n - 1))}`, `bₙ = b₁qⁿ⁻¹ = ${fmt(bn)}`, v.q === 1 ? `q = 1: Sₙ = n·b₁ = ${fmt(S)}` : `Sₙ = b₁(1 − qⁿ)/(1 − q) = ${fmt(S)}`, inf ? `|q| < 1: S = b₁/(1 − q) = ${fmt(v.b / (1 - v.q))}` : '|q| ≥ 1: нескінченна сума не існує'],
          result: `bₙ = ${fmt(bn)}; Sₙ = ${fmt(S)}${inf ? '; S = ' + fmt(v.b / (1 - v.q)) : ''}` };
      },
      assumptions: ['b₁ ≠ 0 і q ≠ 0.', 'Знаменник q сталий.', 'n — натуральне число.'],
      limits: ['При q = 1 формула з дробом не застосовна: Sₙ = n·b₁.', 'Нескінченна сума існує лише при |q| < 1.', 'При великих |q| і n числа виходять за межі точності.'],
      mistakes: ['Пишуть bₙ = b₁qⁿ замість qⁿ⁻¹.', 'Застосовують b₁/(1 − q) при |q| ≥ 1.', 'Втрачають дужки для від’ємного q.', 'Плутають знаменник q з різницею d.'],
      refs: [{ name: 'n-й член', value: 'b₁qⁿ⁻¹', src: 1 }, { name: 'Сума n членів', value: 'b₁(1 − qⁿ)/(1 − q)', src: 1 }, { name: 'Нескінченна сума', value: 'b₁/(1 − q), |q| < 1', src: 1 }]
    },
    quiz: [
      { q: 'b₁ = 2, q = 3. Чому дорівнює b₄?', options: ['24', '54', '18', '162'], right: 1, why: '2·3³ = 54.' },
      { q: 'Який знаменник прогресії 16, 8, 4?', options: ['2', '−8', '0,5', '4'], right: 2, why: '8/16 = 0,5.' },
      { q: 'Сума 1 + 1/2 + 1/4 + … дорівнює:', options: ['2', '1,75', '1', 'Нескінченності'], right: 0, why: '1/(1 − 0,5) = 2.' },
      { q: 'Коли знаки членів чергуються?', options: ['q > 1', '0 < q < 1', 'q = 1', 'q < 0'], right: 3, why: 'Множення на від’ємне число змінює знак.' },
      { q: 'b₁ = 1, q = 2. Чи є сума нескінченної прогресії?', options: ['Так, −1', 'Ні', 'Так, 2', 'Так, 1'], right: 1, why: '|q| ≥ 1, суми немає.' }
    ],
    note: 'Якщо м’яч після кожного удару піднімається на ту саму частку попередньої висоти, висоти утворюють геометричну прогресію.',
    related: ['ma-14-001'],
    checked: '2026-12-28',
    sources: [{
      author: 'Lynn Marecek, Andrea Honeycutt Mathis',
      title: 'Intermediate Algebra 2e, розд. 12 «Key Concepts»',
      publisher: 'Houston: OpenStax',
      year: 2020,
      pages: 'Key Concepts 12.2–12.3',
      url: 'https://openstax.org/books/intermediate-algebra-2e/pages/12-key-concepts',
      accessed: '2026-12-28'
    }]
  });
})();
