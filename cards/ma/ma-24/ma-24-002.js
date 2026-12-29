/* Картка ma-24-002. Модель: y′ = ky, y(0) = y₀; t — час у годинах. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };
  const sg = v => v < 0 ? `− ${fmt(-v)}` : `+ ${fmt(v)}`;
  const P = (x, y) => [180 + 20 * x, 128 - 20 * y];
  const axes = (svg, lib) => { ln(svg, lib, 'var(--muted)', 1).set(...P(-8, 0), ...P(8, 0)); ln(svg, lib, 'var(--muted)', 1).set(...P(0, -5.8), ...P(0, 5.8)); };
  const arrow = (svg, lib, c) => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: '2.5', fill: 'none' }); q.go = (a, b) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]) > 1 ? 9 : 0; q.el.setAttribute('d', `M${a[0]} ${a[1]}L${b[0]} ${b[1]}M${b[0] - L * Math.cos(g - 0.45)} ${b[1] - L * Math.sin(g - 0.45)}L${b[0]} ${b[1]}L${b[0] - L * Math.cos(g + 0.45)} ${b[1] - L * Math.sin(g + 0.45)}`); }; return q; };
  const win = (x0, x1, y0, y1, top, h) => (x, y) => [20 + (x - x0) / (x1 - x0) * 320, top + h - (y - y0) / (y1 - y0) * h];
  const trace = (P, f, x0, x1, y0, y1) => { let d = '', on = false; for (let i = 0; i <= 320; i++) { const x = x0 + (x1 - x0) * i / 320, y = f(x); if (Number.isFinite(y) && y >= y0 && y <= y1) { const q = P(x, y); d += (on ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); on = true; } else on = false; } return d; };
  const pathv = (svg, lib, c, w = 2.5) => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: w, fill: 'none' }); return q; };

  VYDYVO.card({
    id: 'ma-24-002',
    title: 'Розв’язок y′ = ky',
    level: 3,
    tags: ['експонента', 'диференціальне рівняння', 'період напіврозпаду', 'час подвоєння'],
    desc: 'Якщо швидкість зміни величини пропорційна самій величині, то y = y₀·e^(kt). При k > 0 величина зростає і подвоюється за кожні ln 2/k одиниць часу, при k < 0 спадає і зменшується вдвічі за ln 2/|k|.',
    formula: '<math display="block"><msup><mi>y</mi><mo>′</mo></msup><mo>=</mo><mi>k</mi><mi>y</mi><mo>,</mo><mi>y</mi><mo>=</mo><msub><mi>y</mi><mn>0</mn></msub><msup><mi>e</mi><mrow><mi>k</mi><mi>t</mi></mrow></msup></math><math display="block"><mi>T</mi><mo>=</mo><mfrac><mrow><mi>ln</mi><mo>&#8289;</mo><mn>2</mn></mrow><mrow><mo stretchy="false">|</mo><mi>k</mi><mo stretchy="false">|</mo></mrow></mfrac></math>',
    vars: [['y₀', 'початкове значення', 'од. величини'], ['k', 'коефіцієнт швидкості', '1/год'], ['t', 'час', 'год'], ['T', 'час подвоєння або піврозпаду', 'год']],
    params: [
      { key: 'y', label: 'y₀', unit: '', min: 1, max: 10, step: 0.5, def: 3 },
      { key: 'k', label: 'k, 1/год', unit: '', min: -1, max: 1, step: 0.1, def: 0.4 },
      { key: 't', label: 't, год', unit: '', min: 0, max: 6, step: 0.5, def: 3 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.f = pathv(svg, lib, 'var(--v-velocity)'); el.p = paint(lib.circle(svg, 5, ''), { fill: 'var(--v-force)' });
        el.ax = ln(svg, lib, 'var(--muted)', 1); el.ay = ln(svg, lib, 'var(--muted)', 1);
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const y = x => p.y * Math.exp(p.k * x), hi = Math.max(y(0), y(6)) * 1.1, P = win(0, 6, 0, hi, 12, 225), x = p.t * Math.min((t % 8) / 3, 1);
        el.f.el.setAttribute('d', trace(P, y, 0, 6, 0, hi)); el.p.set(...P(x, y(x))); el.ax.set(...P(0, 0), ...P(6, 0)); el.ay.set(...P(0, 0), ...P(0, hi));
        el.r1.put(`y₀ = ${fmt(p.y)};  k = ${fmt(p.k)} 1/год`);
        el.r2.put(`y(${fmt(p.t)}) = ${fmt(y(p.t))}`);
        el.r3.put(p.k === 0 ? 'k = 0: величина стала' : `${p.k > 0 ? 'подвоєння' : 'піврозпад'}: ${fmt(Math.LN2 / Math.abs(p.k))} год`);
      }
    },
    example: p => ({ given: `y₀ = ${fmt(p.y)}; k = ${fmt(p.k)}; t = ${fmt(p.t)} год`, steps: [`y = y₀·e^(kt) = ${fmt(p.y * Math.exp(p.k * p.t))}`, p.k === 0 ? 'k = 0: стала' : `T = ln 2/|k| = ${fmt(Math.LN2 / Math.abs(p.k))} год`], answer: `y(t) = ${fmt(p.y * Math.exp(p.k * p.t))}` }),
    apply: {
      inputs: [
        { key: 'y', label: 'y₀', unit: '', min: -1000000, max: 1000000, def: 3, from: 'y' },
        { key: 'k', label: 'k, 1/год', unit: '', min: -1000000, max: 1000000, def: 0.4, from: 'k' },
        { key: 't', label: 't, год', unit: '', min: -1000000, max: 1000000, def: 3, from: 't' }
      ],
      calc: v => {
        const y = v.y * Math.exp(v.k * v.t), T = v.k ? Math.LN2 / Math.abs(v.k) : null;
        return { warn: Number.isFinite(y) ? '' : 'Число завелике.', steps: [`Дано: y₀ = ${fmt(v.y)}; k = ${fmt(v.k)} 1/год; t = ${fmt(v.t)} год`, `kt = ${fmt(v.k * v.t)}`, `y = y₀·e^(kt) = ${fmt(y)}`, T === null ? 'k = 0: величина стала' : `${v.k > 0 ? 'Час подвоєння' : 'Піврозпад'}: ln 2/|k| = ${fmt(T)} год`], result: `y(t) = ${fmt(y)}` + (T === null ? '' : `; T = ${fmt(T)} год`) };
      },
      assumptions: ['k стале.', 'Швидкість зміни пропорційна y.', 'Час у годинах.'],
      limits: ['Необмежене зростання в природі триває лише певний час.', 'Для малої кількості частинок модель наближена.', 'Якщо y₀ = 0, подвоєння не має змісту.'],
      mistakes: ['Пишуть y₀ + kt замість експоненти.', 'Беруть T = 2/k.', 'Для спаду лишають від’ємний час.', 'Плутають одиниці k і t.'],
      refs: [{ name: 'Експоненційне зростання й подвоєння', value: 'y = y₀e^(kt); ln 2/k', src: 1 }, { name: 'Спад і піврозпад', value: 'ln 2/|k|', src: 2 }]
    },
    quiz: [
      { q: 'k > 0 означає:', options: ['спад', 'зростання', 'сталість', 'коливання'], right: 1, why: 'Похідна додатна.' },
      { q: 'Піврозпад 5 год. Через 10 год лишиться:', options: ['0', '1/2', '1/4', '1/10'], right: 2, why: 'Два періоди.' },
      { q: 'k = 0. y(t) =', options: ['y₀', '0', 't', 'e'], right: 0, why: 'e⁰ = 1.' },
      { q: 'T подвоєння при k = ln 2:', options: ['2', 'ln 2', '0,5', '1'], right: 3, why: 'ln 2/ln 2.' },
      { q: 'y′ = 3y, y(0) = 2:', options: ['2 + 3t', '2e^(3t)', '3e^(2t)', '6t'], right: 1, why: 'Формула розв’язку.' }
    ],
    note: 'Кількість бактерій за достатку поживи деякий час росте експоненційно.',
    related: ['ma-24-001', 'ma-24-003'],
    checked: '2026-12-28',
    sources: [{ author: 'Edwin “Jed” Herman, Gilbert Strang (OpenStax)', title: 'Calculus Volume 1, 6 «Key Concepts»', url: 'https://openstax.org/books/calculus-volume-1/pages/6-key-concepts', accessed: '2026-12-28' },
      { author: 'Edwin “Jed” Herman, Gilbert Strang (OpenStax)', title: 'Calculus Volume 2, 2 «Key Concepts»', url: 'https://openstax.org/books/calculus-volume-2/pages/2-key-concepts', accessed: '2026-12-28' }]
  });
})();
