/* Картка ma-20-004. Модель: площина перетинає круговий конус; твірна нахилена до горизонталі під кутом 60°. */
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
    id: 'ma-20-004',
    title: 'Конічні перерізи та ексцентриситет',
    level: 3,
    tags: ['конічні перерізи', 'ексцентриситет', 'гіпербола', 'парабола'],
    desc: 'Залежно від нахилу площини переріз конуса — коло, еліпс, парабола або гіпербола. Якщо β — кут площини з горизонталлю, а α — кут твірної з горизонталлю, то ексцентриситет e = sin β / sin α. Коло: e = 0, еліпс: 0 < e < 1, парабола: e = 1, гіпербола: e > 1. Площина не проходить через вершину.',
    formula: '<math display="block"><mi>e</mi><mo>=</mo><mfrac><mrow><mi>sin</mi><mo>&#8289;</mo><mi>β</mi></mrow><mrow><mi>sin</mi><mo>&#8289;</mo><mi>α</mi></mrow></mfrac></math><math display="block"><msup><mi>c</mi><mn>2</mn></msup><mo>=</mo><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup><mo>,</mo><mi>y</mi><mo>=</mo><mo>±</mo><mfrac><mi>b</mi><mi>a</mi></mfrac><mi>x</mi></math>',
    vars: [['β', 'нахил площини до горизонталі', '°'], ['α', 'нахил твірної (на сцені 60°)', '°'], ['e', 'ексцентриситет', 'без одиниць'], ['a, b', 'параметри гіперболи', 'од.'], ['c', 'відстань фокуса від центра', 'од.']],
    params: [
      { key: 'g', label: 'Нахил площини β, °', unit: '', min: 0, max: 85, step: 5, def: 30 },
      { key: 'e', label: 'Ексцентриситет e (нижній графік)', unit: '', min: 0, max: 2, step: 0.1, def: 0.5 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.c1 = ln(svg, lib, 'var(--text)'); el.c2 = ln(svg, lib, 'var(--text)'); el.c3 = ln(svg, lib, 'var(--muted)'); el.pl = ln(svg, lib, 'var(--v-force)', 3); el.top = ln(svg, lib, 'var(--muted)');
        el.k = pathv(svg, lib, 'var(--v-velocity)'); el.f = paint(lib.circle(svg, 4, ''), { fill: 'var(--v-force)' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const g = p.g * Math.min((t % 8) / 3, 1), al = 60 * R, H = 55, w = H / Math.tan(al);
        el.c1.set(180 - w, 8 + 2 * H, 180 + w, 8); el.c2.set(180 - w, 8, 180 + w, 8 + 2 * H); el.c3.set(180 - w, 8 + 2 * H, 180 + w, 8 + 2 * H);
        const y0 = 8 + H + 28, dx = 45 * Math.cos(g * R), dy = 45 * Math.sin(g * R); el.pl.set(180 - dx, y0 + dy, 180 + dx, y0 - dy);
        el.top.set(180 - w, 8, 180 + w, 8);
        const e = p.e, P = (x, y) => [150 + 30 * x, 188 - 30 * y];
        let d = '', on = false;
        for (let i = 0; i <= 360; i++) { const th = i * R, den = 1 + e * Math.cos(th), r = 1.2 / den, x = r * Math.cos(th), y = r * Math.sin(th);
          if (den > 0.05 && x > -4.5 && x < 6 && Math.abs(y) < 1.9) { const q = P(x, y); d += (on ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); on = true; } else on = false; }
        el.k.el.setAttribute('d', d); el.f.set(...P(0, 0));
        const name = v => v === 0 ? 'коло' : v < 1 - 1e-9 ? 'еліпс' : v <= 1 + 1e-9 ? 'парабола' : 'гіпербола';
        const eb = Math.sin(p.g * R) / Math.sin(al);
        el.r1.put(`β = ${fmt(p.g)}°: e = ${fmt(p.g === 60 ? 1 : eb)} — ${name(p.g === 60 ? 1 : eb)}`);
        el.r2.put(`нижня крива: e = ${fmt(e)} — ${name(e)}`);
        el.r3.put('α = 60°; червона точка — фокус');
      }
    },
    example: p => { const e = p.g === 60 ? 1 : Math.sin(p.g * R) / Math.sin(60 * R); return { given: `β = ${fmt(p.g)}°; α = 60°`, steps: [`e = sin β / sin α = ${fmt(e)}`, e === 0 ? 'e = 0: коло' : e < 1 ? 'e < 1: еліпс' : e === 1 ? 'e = 1: парабола' : 'e > 1: гіпербола'], answer: `e = ${fmt(e)}` }; },
    apply: {
      inputs: [
        { key: 'mode', label: 'Задача', options: ['тип кривої за e', 'гіпербола за a і b'], def: 0 },
        { key: 'e', label: 'Ексцентриситет e', unit: '', min: 0, max: 1000, def: 0.5, from: 'e', when: { mode: 0 } },
        { key: 'a', label: 'a', unit: '', min: 0.001, max: 1000000, def: 3, when: { mode: 1 } },
        { key: 'b', label: 'b', unit: '', min: 0.001, max: 1000000, def: 4, when: { mode: 1 } }
      ],
      calc: v => {
        if (v.mode === 0) { const n = v.e === 0 ? 'коло' : v.e < 1 ? 'еліпс' : v.e === 1 ? 'парабола' : 'гіпербола'; return { steps: [`Дано: e = ${fmt(v.e)}`, 'Порівнюємо e з 0 та 1', `Крива: ${n}`], result: n }; }
        const c = Math.hypot(v.a, v.b), k = v.b / v.a;
        return { steps: [`Дано: a = ${fmt(v.a)}; b = ${fmt(v.b)}`, `c = √(a² + b²) = ${fmt(c)}`, `e = c/a = ${fmt(c / v.a)}`, `Асимптоти: y = ±(b/a)x = ±${fmt(k)}x`], result: `c = ${fmt(c)}; e = ${fmt(c / v.a)}; y = ±${fmt(k)}x` };
      },
      assumptions: ['Конус круговий прямий, двопорожнинний.', 'Площина не проходить через вершину.', 'Гіпербола x²/a² − y²/b² = 1.'],
      limits: ['Переріз через вершину вироджений і тут не розглядається.', 'Верхній рисунок — вид збоку, схематичний.', 'На нижньому графіку крива обрізана межами сцени.'],
      mistakes: ['Плутають c² = a² + b² з формулою еліпса.', 'Беруть асимптоти y = ±(a/b)x.', 'Вважають, що e параболи дорівнює 0.', 'Міряють β від осі конуса, а не від горизонталі.'],
      refs: [{ name: 'Типи за ексцентриситетом; c² = a² + b²', value: '0, <1, 1, >1', src: 1 }, { name: 'Зв’язок із нахилом', value: 'e = sin β / sin α', src: 2 }]
    },
    quiz: [
      { q: 'e = 1. Крива:', options: ['еліпс', 'парабола', 'гіпербола', 'коло'], right: 1, why: 'За означенням.' },
      { q: 'a = 3, b = 4. e = ?', options: ['4/3', '3/5', '5/3', '7/3'], right: 2, why: 'c = 5.' },
      { q: 'Горизонтальна площина дає:', options: ['коло', 'параболу', 'гіперболу', 'пряму'], right: 0, why: 'β = 0.' },
      { q: 'Площина паралельна твірній:', options: ['коло', 'еліпс', 'гіпербола', 'парабола'], right: 3, why: 'β = α.' },
      { q: 'Асимптоти x²/4 − y²/9 = 1:', options: ['y = ±2x/3', 'y = ±3x/2', 'y = ±9x/4', 'y = ±x'], right: 1, why: 'b/a = 3/2.' }
    ],
    note: 'Пляма від ліхтарика на стіні змінюється від кола до гіперболи, коли його нахиляють.',
    related: ['ma-20-002', 'ma-20-003'],
    checked: '2026-12-28',
    sources: [{ author: 'Edwin “Jed” Herman, Gilbert Strang (OpenStax)', title: 'Calculus Volume 3, 1 «Key Concepts»', url: 'https://openstax.org/books/calculus-volume-3/pages/1-key-concepts', accessed: '2026-12-28' },
      { author: 'Plus Maths', title: 'Conic sections', url: 'https://plus.maths.org/content/conic-sections', accessed: '2026-12-28' }]
  });
})();
