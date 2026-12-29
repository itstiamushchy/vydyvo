/* Картка ma-13-001. Модель: y = A sin x, x у радіанах. */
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
    id: 'ma-13-001',
    title: 'Амплітуда синусоїди',
    level: 2,
    tags: ['синусоїда', 'амплітуда', 'тригонометрія', 'графік'],
    desc: 'Множник A розтягує графік y = sin x уздовж осі y. Амплітуда дорівнює |A|: це найбільше відхилення від середньої лінії y = 0. Від’ємне A ще й відбиває графік відносно осі x. Аргумент x задано в радіанах, період 2π від A не залежить.',
    formula: '<math display="block"><mi>y</mi><mo>=</mo><mi>A</mi><mi>sin</mi><mo>&#8289;</mo><mi>x</mi></math><math display="block"><mo stretchy="false">|</mo><mi>A</mi><mo stretchy="false">|</mo><mo>=</mo><mfrac><mrow><msub><mi>y</mi><mi>max</mi></msub><mo>−</mo><msub><mi>y</mi><mi>min</mi></msub></mrow><mn>2</mn></mfrac></math>',
    vars: [['A', 'коефіцієнт перед синусом', 'без одиниць'], ['x', 'аргумент', 'рад'], ['y', 'значення функції', 'без одиниць'], ['|A|', 'амплітуда', 'без одиниць'], ['R', 'розмах: y_max − y_min = 2|A|', 'без одиниць']],
    params: [
      { key: 'A', label: 'Коефіцієнт A', unit: '', min: -4, max: 4, step: 0.1, def: 2 },
      { key: 'x', label: 'Точка x, рад', unit: '', min: 0, max: 6.3, step: 0.1, def: 1 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.ax = lib.axes(svg, BOX, { xmin: 0, xmax: XM, ymin: -4.5, ymax: 4.5 });
        curve(el, Math.sin, 'var(--muted)', true);
        el.c = curve(el, Math.sin, 'var(--v-velocity)');
        el.up = ln(svg, lib, 'var(--v-force)', 1.5); el.dn = ln(svg, lib, 'var(--v-force)', 1.5);
        el.v = ln(svg, lib, 'var(--v-force)', 2.5);
        el.p = paint(lib.circle(svg, 5, ''), { fill: 'var(--text)' });
        el.r1 = tx(svg, lib, 8, 252); el.r2 = tx(svg, lib, 8, 272); el.r3 = tx(svg, lib, 8, 292);
        lib.text(svg, 'Штрихова крива: y = sin x', 'muted-label').set(8, 314);
        return el;
      },
      frame(t, p, el) {
        const k = Math.min((t % 8) / 3, 1), a = 1 + (p.A - 1) * k;
        el.c.draw(x => a * Math.sin(x));
        const T = (x, y) => el.ax.toXY(x, y);
        el.up.set(...T(0, Math.abs(a)), ...T(XM, Math.abs(a))); el.dn.set(...T(0, -Math.abs(a)), ...T(XM, -Math.abs(a)));
        el.v.set(...T(p.x, 0), ...T(p.x, a * Math.sin(p.x))); el.p.set(...T(p.x, a * Math.sin(p.x)));
        el.r1.put(`A = ${fmt(p.A)};  амплітуда |A| = ${fmt(Math.abs(p.A))}`);
        el.r2.put(`x = ${fmt(p.x)} рад;  y = ${fmt(p.A * Math.sin(p.x))}`);
        el.r3.put(`розмах 2|A| = ${fmt(2 * Math.abs(p.A))}`);
      }
    },
    example: p => ({ given: `A = ${fmt(p.A)}; x = ${fmt(p.x)} рад`,
      steps: [`y = A·sin x = ${fmt(p.A)}·sin ${fmt(p.x)} = ${fmt(p.A * Math.sin(p.x))}`, `y_max = |A| = ${fmt(Math.abs(p.A))}; y_min = −|A| = ${fmt(-Math.abs(p.A))}`],
      answer: `y = ${fmt(p.A * Math.sin(p.x))}; розмах ${fmt(2 * Math.abs(p.A))}` }),
    apply: {
      inputs: [
        { key: 'A', label: 'Коефіцієнт A', unit: '', min: -1000, max: 1000, def: 2, from: 'A' },
        { key: 'x', label: 'Аргумент x', unit: 'рад', min: -1000, max: 1000, def: 1, from: 'x' }
      ],
      calc: v => {
        const y = v.A * Math.sin(v.x), M = Math.abs(v.A);
        return { warn: v.A === 0 ? 'A = 0: функція стала y = 0, коливань немає.' : '',
          steps: [`Дано: A = ${fmt(v.A)}; x = ${fmt(v.x)} рад`, `sin x = ${fmt(Math.sin(v.x))}`, `y = A·sin x = ${fmt(y)}`, `Найбільше значення: |A| = ${fmt(M)}`, `Найменше значення: −|A| = ${fmt(-M)}`, `Розмах: |A| − (−|A|) = ${fmt(2 * M)}`],
          result: `y = ${fmt(y)}; max ${fmt(M)}; min ${fmt(-M)}; розмах ${fmt(2 * M)}` };
      },
      assumptions: ['Аргумент x задано в радіанах.', 'Середня лінія графіка y = 0.', 'A стале й не залежить від x.'],
      limits: ['Формула не описує згасання: амплітуда стала.', 'Якщо є зсув y = A sin x + D, найбільше значення дорівнює D + |A|.', 'Для дуже великих x точність обчислення синуса падає.'],
      mistakes: ['Беруть амплітуду A замість |A| і отримують від’ємну амплітуду.', 'Плутають амплітуду з розмахом 2|A|.', 'Обчислюють sin x у градусах.', 'Думають, що A змінює період.'],
      refs: [{ name: 'Амплітуда', value: '|A|', src: 1 }, { name: 'Період sin x', value: '2π', src: 1 }]
    },
    quiz: [
      { q: 'Чому дорівнює амплітуда y = −3 sin x?', options: ['−3', '3', '6', '1'], right: 1, why: 'Амплітуда дорівнює |A| = 3.' },
      { q: 'Яке найбільше значення y = 2,5 sin x?', options: ['1', '5', '2,5', '2π'], right: 2, why: 'sin x не більший за 1, тому max = 2,5.' },
      { q: 'Чому дорівнює розмах y = 4 sin x?', options: ['8', '4', '16', '2'], right: 0, why: 'Розмах 2|A| = 8.' },
      { q: 'Що змінюється, коли A збільшити з 1 до 3?', options: ['Період', 'Висота хвиль', 'Положення нулів', 'Середня лінія'], right: 1, why: 'Графік розтягується вздовж осі y; нулі й період ті самі.' },
      { q: 'Що робить знак мінус у y = −sin x?', options: ['Зсуває вгору', 'Змінює період', 'Зменшує амплітуду', 'Відбиває графік відносно осі x'], right: 3, why: 'Усі значення змінюють знак.' }
    ],
    note: 'Гучність чистого тону пов’язана з амплітудою коливань: більший розмах хвилі при тому самому періоді.',
    related: ['ma-13-002', 'ma-13-003'],
    checked: '2026-12-28',
    sources: [{
      author: 'Jay Abramson',
      title: 'Algebra and Trigonometry, розд. 8.1 «Graphs of the Sine and Cosine Functions»',
      publisher: 'Houston: OpenStax',
      year: 2015,
      pages: 'Розд. 8.1',
      url: 'https://openstax.org/books/algebra-and-trigonometry/pages/8-1-graphs-of-the-sine-and-cosine-functions',
      accessed: '2026-12-28'
    }]
  });
})();
