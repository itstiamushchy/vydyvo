/* Картка ma-13-003. Модель: y = A sin(ωx + φ), ω > 0; зсув уздовж x дорівнює −φ/ω. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const XM = 4 * Math.PI;
  const zero = (w, f) => (Math.ceil(f / Math.PI - 1e-9) * Math.PI - f) / w;
  const BOX = { x: 34, y: 14, w: 312, h: 210 };
  const curve = (el, f, color, dash) => {
    const c = el.lib.path(el.svg, ''); paint(c, { stroke: color, strokeWidth: '2.5', fill: 'none' }); if (dash) c.el.setAttribute('stroke-dasharray', '4 4');
    c.draw = g => { let d = ''; for (let i = 0; i <= 320; i++) { const x = XM * i / 320, [px, py] = el.ax.toXY(x, g(x)); d += (i ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1); } c.el.setAttribute('d', d); };
    c.draw(f); return c;
  };

  VYDYVO.card({
    id: 'ma-13-003',
    title: 'Фазовий зсув',
    level: 3,
    tags: ['фазовий зсув', 'фаза', 'синусоїда', 'тригонометрія'],
    desc: 'Доданок φ (початкова фаза) зсуває графік y = A sin(ωx + φ) уздовж осі x на −φ/ω: при φ > 0 ліворуч, при φ < 0 праворуч. Аргумент синуса в радіанах, ω > 0. Зсув визначений з точністю до цілого числа періодів.',
    formula: '<math display="block"><mi>y</mi><mo>=</mo><mi>A</mi><mi>sin</mi><mo>(</mo><mi>ω</mi><mi>x</mi><mo>+</mo><mi>φ</mi><mo>)</mo></math><math display="block"><mi>Δ</mi><mi>x</mi><mo>=</mo><mo>−</mo><mfrac><mi>φ</mi><mi>ω</mi></mfrac></math>',
    vars: [['A', 'амплітуда (зі знаком)', 'без одиниць'], ['ω', 'кутова частота', 'рад на одиницю x'], ['φ', 'початкова фаза', 'рад'], ['x', 'аргумент', 'одиниця x'], ['Δx', 'зсув графіка вздовж x', 'одиниця x']],
    params: [
      { key: 'A', label: 'Коефіцієнт A', unit: '', min: -3, max: 3, step: 0.1, def: 2 },
      { key: 'w', label: 'Кутова частота ω', unit: '', min: 0.5, max: 3, step: 0.1, def: 1 },
      { key: 'phi', label: 'Початкова фаза φ, рад', unit: '', min: -3.1, max: 3.1, step: 0.1, def: 1 },
      { key: 'x', label: 'Точка x', unit: '', min: 0, max: 12.5, step: 0.1, def: 1 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.ax = lib.axes(svg, BOX, { xmin: 0, xmax: XM, ymin: -3.6, ymax: 3.6 });
        el.b = curve(el, Math.sin, 'var(--muted)', true);
        el.c = curve(el, Math.sin, 'var(--v-velocity)');
        el.z = paint(lib.circle(svg, 5, ''), { fill: 'var(--v-force)' });
        el.p = paint(lib.circle(svg, 5, ''), { fill: 'var(--text)' });
        el.r1 = tx(svg, lib, 8, 248); el.r2 = tx(svg, lib, 8, 268); el.r3 = tx(svg, lib, 8, 288);
        lib.text(svg, 'Штрихова крива: φ = 0; червона точка — перший нуль', 'muted-label').set(8, 314);
        return el;
      },
      frame(t, p, el) {
        const k = Math.min((t % 8) / 3, 1), f = p.phi * k;
        el.b.draw(x => p.A * Math.sin(p.w * x)); el.c.draw(x => p.A * Math.sin(p.w * x + f));
        const T = (x, y) => el.ax.toXY(x, y);
        el.z.set(...T(zero(p.w, f), 0)); el.p.set(...T(p.x, p.A * Math.sin(p.w * p.x + f)));
        el.r1.put(`зсув Δx = −φ/ω = ${fmt(-p.phi / p.w)}`);
        el.r2.put(`x = ${fmt(p.x)};  y = ${fmt(p.A * Math.sin(p.w * p.x + p.phi))}`);
        el.r3.put(p.A === 0 ? 'A = 0: y = 0 для всіх x' : `перший нуль при x ≥ 0: ${fmt(zero(p.w, p.phi))}`);
      }
    },
    example: p => ({ given: `A = ${fmt(p.A)}; ω = ${fmt(p.w)}; φ = ${fmt(p.phi)} рад; x = ${fmt(p.x)}`,
      steps: [`Δx = −φ/ω = ${fmt(-p.phi / p.w)}`, `y = A·sin(ωx + φ) = ${fmt(p.A)}·sin(${fmt(p.w * p.x + p.phi)}) = ${fmt(p.A * Math.sin(p.w * p.x + p.phi))}`, p.A === 0 ? 'A = 0: кожне x є нулем' : `Перший нуль: ωx + φ = kπ, x = ${fmt(zero(p.w, p.phi))}`],
      answer: `Δx = ${fmt(-p.phi / p.w)}; y = ${fmt(p.A * Math.sin(p.w * p.x + p.phi))}` }),
    apply: {
      inputs: [
        { key: 'A', label: 'Коефіцієнт A', unit: '', min: -1000, max: 1000, def: 2, from: 'A' },
        { key: 'w', label: 'Кутова частота ω', unit: '', min: 0.001, max: 1000, def: 1, from: 'w' },
        { key: 'phi', label: 'Початкова фаза φ', unit: 'рад', min: -100, max: 100, def: 1, from: 'phi' },
        { key: 'x', label: 'Точка x', unit: '', min: -1000, max: 1000, def: 1, from: 'x' }
      ],
      calc: v => {
        const d = -v.phi / v.w, y = v.A * Math.sin(v.w * v.x + v.phi), z = zero(v.w, v.phi);
        return { warn: v.A === 0 ? 'A = 0: функція тотожно нульова.' : '',
          steps: [`Дано: A = ${fmt(v.A)}; ω = ${fmt(v.w)}; φ = ${fmt(v.phi)} рад; x = ${fmt(v.x)}`, `Зсув: Δx = −φ/ω = ${fmt(d)} (${d < 0 ? 'ліворуч' : d > 0 ? 'праворуч' : 'без зсуву'})`, `Фаза: ωx + φ = ${fmt(v.w * v.x + v.phi)}`, `y = ${fmt(y)}`, v.A === 0 ? 'Кожне x є нулем' : `Перший нуль при x ≥ 0: x = (kπ − φ)/ω = ${fmt(z)}`],
          result: `Δx = ${fmt(d)}; y = ${fmt(y)}; ${v.A === 0 ? 'нулі: усі x' : 'перший нуль x = ' + fmt(z)}` };
      },
      assumptions: ['ω > 0.', 'Фаза задана в радіанах.', 'Вертикального зсуву немає (середня лінія y = 0).'],
      limits: ['Зсуви, що відрізняються на цілий період, дають той самий графік.', 'Для запису A sin(Bx − C) тут φ = −C.', '«Перший нуль» рахується лише для x ≥ 0.'],
      mistakes: ['Вважають зсув рівним φ, а не φ/ω.', 'Плутають напрям: при φ > 0 графік іде ліворуч.', 'Підставляють φ у градусах.', 'Забувають, що знак A не змінює зсув, а відбиває графік.'],
      refs: [{ name: 'Зсув для A sin(Bx − C)', value: 'C/B', src: 1 }, { name: 'Період', value: '2π/|B|', src: 1 }]
    },
    quiz: [
      { q: 'Куди зсунутий y = sin(x + π/6)?', options: ['Праворуч на π/6', 'Ліворуч на π/6', 'Вгору на π/6', 'Не зсунутий'], right: 1, why: 'φ > 0: зсув −π/6, тобто ліворуч.' },
      { q: 'Зсув графіка y = sin(2x − π) дорівнює:', options: ['π праворуч', 'π ліворуч', 'π/2 праворуч', '2π праворуч'], right: 2, why: 'Δx = −φ/ω = π/2.' },
      { q: 'Чи змінює φ амплітуду?', options: ['Ні', 'Так, збільшує', 'Так, зменшує', 'Лише при φ < 0'], right: 0, why: 'φ тільки зсуває графік.' },
      { q: 'Який перший нуль x ≥ 0 у y = sin(x − 1)?', options: ['0', 'π − 1', 'π', '1'], right: 3, why: 'x − 1 = 0, отже x = 1.' },
      { q: 'Яке φ не змінює графік y = sin x?', options: ['π', '2π', 'π/2', '1'], right: 1, why: '2π — період синуса.' }
    ],
    note: 'Два однакові сигнали зі зсувом на півперіоду (φ = π) мають протилежні значення, і їх сума дорівнює нулю.',
    related: ['ma-13-001', 'ma-13-002'],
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
