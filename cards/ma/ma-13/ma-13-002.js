/* Картка ma-13-002. Модель: y = sin(ωx), ω > 0. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const XM = 4 * Math.PI;
  const BOX = { x: 34, y: 14, w: 312, h: 210 };
  const curve = (el, f, color, dash) => {
    const c = el.lib.path(el.svg, ''); paint(c, { stroke: color, strokeWidth: '2.5', fill: 'none' }); if (dash) c.el.setAttribute('stroke-dasharray', '4 4');
    c.draw = g => { let d = ''; for (let i = 0; i <= 320; i++) { const x = XM * i / 320, [px, py] = el.ax.toXY(x, g(x)); d += (i ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1); } c.el.setAttribute('d', d); };
    c.draw(f); return c;
  };

  VYDYVO.card({
    id: 'ma-13-002',
    title: 'Період і частота',
    level: 2,
    tags: ['період', 'частота', 'синусоїда', 'тригонометрія'],
    desc: 'Множник ω у y = sin(ωx) стискає (ω > 1) або розтягує (ω < 1) графік уздовж осі x. Період T = 2π/ω — найменший крок, після якого графік повторюється, частота f = 1/T — кількість повторень на одиницю аргументу. Тут ω > 0. Якщо x — час у секундах, f вимірюється в герцах.',
    formula: '<math display="block"><mi>y</mi><mo>=</mo><mi>sin</mi><mo>(</mo><mi>ω</mi><mi>x</mi><mo>)</mo></math><math display="block"><mi>T</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>π</mi></mrow><mi>ω</mi></mfrac><mo>,</mo><mi>f</mi><mo>=</mo><mfrac><mn>1</mn><mi>T</mi></mfrac></math>',
    vars: [['ω', 'кутова частота', 'рад на одиницю x'], ['x', 'аргумент (напр., час)', 'одиниця x'], ['T', 'період', 'одиниця x'], ['f', 'частота', '1 / одиницю x'], ['y', 'значення функції', 'без одиниць']],
    params: [
      { key: 'w', label: 'Кутова частота ω', unit: '', min: 0.5, max: 4, step: 0.1, def: 2 },
      { key: 'x', label: 'Точка x', unit: '', min: 0, max: 12.5, step: 0.1, def: 1 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.ax = lib.axes(svg, BOX, { xmin: 0, xmax: XM, ymin: -1.6, ymax: 1.6 });
        curve(el, Math.sin, 'var(--muted)', true);
        el.c = curve(el, Math.sin, 'var(--v-velocity)');
        el.T = ln(svg, lib, 'var(--v-force)', 2.5); el.a = ln(svg, lib, 'var(--v-force)', 2); el.b = ln(svg, lib, 'var(--v-force)', 2);
        el.p = paint(lib.circle(svg, 5, ''), { fill: 'var(--text)' });
        el.lt = lib.text(svg, 'T', 'label'); paint(el.lt, { fill: 'var(--text)' });
        el.r1 = tx(svg, lib, 8, 252); el.r2 = tx(svg, lib, 8, 272); el.r3 = tx(svg, lib, 8, 292);
        lib.text(svg, 'Штрихова крива: y = sin x', 'muted-label').set(8, 314);
        return el;
      },
      frame(t, p, el) {
        const k = Math.min((t % 8) / 3, 1), w = 1 + (p.w - 1) * k, P = 2 * Math.PI / w;
        el.c.draw(x => Math.sin(w * x));
        const T = (x, y) => el.ax.toXY(x, y), [x0, y0] = T(0, 1.3), [x1] = T(P, 1.3);
        el.T.set(x0, y0, x1, y0); el.a.set(x0, y0 - 5, x0, y0 + 5); el.b.set(x1, y0 - 5, x1, y0 + 5);
        el.lt.set((x0 + x1) / 2, y0 - 6);
        el.p.set(...T(p.x, Math.sin(w * p.x)));
        const Tf = 2 * Math.PI / p.w;
        el.r1.put(`ω = ${fmt(p.w)};  T = 2π/ω = ${fmt(Tf)}`);
        el.r2.put(`f = 1/T = ${fmt(1 / Tf)}`);
        el.r3.put(`x = ${fmt(p.x)};  y = ${fmt(Math.sin(p.w * p.x))}`);
      }
    },
    example: p => { const T = 2 * Math.PI / p.w; return { given: `ω = ${fmt(p.w)}; x = ${fmt(p.x)}`,
      steps: [`T = 2π/ω = 2π/${fmt(p.w)} = ${fmt(T)}`, `f = 1/T = ${fmt(1 / T)}`, `y = sin(ωx) = sin(${fmt(p.w * p.x)}) = ${fmt(Math.sin(p.w * p.x))}`],
      answer: `T ≈ ${fmt(T)}; f ≈ ${fmt(1 / T)}` }; },
    apply: {
      inputs: [
        { key: 'mode', label: 'Відомо', options: ['ω', 'T'], def: 0 },
        { key: 'w', label: 'Кутова частота ω', unit: '', min: 0.001, max: 100000, def: 2, from: 'w', when: { mode: 0 } },
        { key: 'T', label: 'Період T', unit: '', min: 0.001, max: 100000, def: 4, when: { mode: 1 } },
        { key: 'x', label: 'Точка x', unit: '', min: -1000, max: 1000, def: 1, from: 'x' }
      ],
      calc: v => {
        const T = v.mode === 0 ? 2 * Math.PI / v.w : v.T, w = v.mode === 0 ? v.w : 2 * Math.PI / v.T, y = Math.sin(w * v.x);
        return { steps: [v.mode === 0 ? `Дано: ω = ${fmt(w)}; x = ${fmt(v.x)}` : `Дано: T = ${fmt(T)}; x = ${fmt(v.x)}`,
          v.mode === 0 ? `T = 2π/ω = ${fmt(T)}` : `ω = 2π/T = ${fmt(w)}`, `f = 1/T = ${fmt(1 / T)}`, `y = sin(ωx) = sin(${fmt(w * v.x)}) = ${fmt(y)}`],
          result: `T = ${fmt(T)}; ω = ${fmt(w)}; f = ${fmt(1 / T)}; y = ${fmt(y)}` };
      },
      assumptions: ['ω > 0 і стала.', 'Добуток ωx — кут у радіанах.', 'Амплітуда дорівнює 1.'],
      limits: ['Модель описує лише строго періодичний процес.', 'Для ω < 0 період дорівнює 2π/|ω|, такий випадок тут не вводиться.', 'Одиниця f залежить від одиниці x: герц лише для секунд.'],
      mistakes: ['Плутають ω і f: ω = 2πf.', 'Пишуть T = 2πω замість 2π/ω.', 'Вважають, що більше ω дає більший період.', 'Рахують sin(ωx) у градусах.'],
      refs: [{ name: 'Період синусоїди', value: '2π/|B|', src: 1 }, { name: 'Частота й кутова частота', value: 'f = 1/T; ω = 2π/T', src: 2 }]
    },
    quiz: [
      { q: 'Який період y = sin(2x)?', options: ['2π', '4π', 'π', '2'], right: 2, why: 'T = 2π/2 = π.' },
      { q: 'Чому дорівнює частота, якщо T = 0,5 с?', options: ['0,5 Гц', '2 Гц', 'π Гц', '4π Гц'], right: 1, why: 'f = 1/T = 2 Гц.' },
      { q: 'Що станеться з графіком, якщо ω зменшити від 1 до 0,5?', options: ['Розтягнеться вздовж осі x', 'Стиснеться вздовж осі x', 'Стане вищим', 'Зсунеться вгору'], right: 0, why: 'Період зростає вдвічі.' },
      { q: 'T = 4. Чому дорівнює ω?', options: ['4', '8π', '1/4', 'π/2'], right: 3, why: 'ω = 2π/4 = π/2.' },
      { q: 'Яка функція має найменший період?', options: ['sin x', 'sin 3x', 'sin(x/2)', 'sin 2x'], right: 1, why: 'Найбільше ω дає найменший T.' }
    ],
    note: 'Нота «ля» першої октави — 440 коливань за секунду, тобто період близько 2,3 мс.',
    related: ['ma-13-001', 'ma-13-003'],
    checked: '2026-12-28',
    sources: [{
      author: 'Jay Abramson',
      title: 'Algebra and Trigonometry, розд. 8.1 «Graphs of the Sine and Cosine Functions»',
      publisher: 'Houston: OpenStax',
      year: 2015,
      pages: 'Розд. 8.1',
      url: 'https://openstax.org/books/algebra-and-trigonometry/pages/8-1-graphs-of-the-sine-and-cosine-functions',
      accessed: '2026-12-28'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 15.1 «Simple Harmonic Motion»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 15.1',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion',
      accessed: '2026-12-28'
    }]
  });
})();
