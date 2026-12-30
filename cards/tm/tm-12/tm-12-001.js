/* Картка tm-12-001. Гладка горизонтальна поверхня, F = F0·sin pt, x(0) = 0. На сцені v0 = 0, у калькуляторі v0 вільна. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const solve = (m, F0, p, v0, t) => {
    const A = F0 / m, F = F0 * Math.sin(p * t);
    return { F, a: F / m, v: v0 + A / p * (1 - Math.cos(p * t)), x: v0 * t + A / p * (t - Math.sin(p * t) / p) };
  };
  VYDYVO.card({
    id: 'tm-12-001',
    title: 'Сила, що залежить від часу',
    level: 2,
    tags: ['динаміка точки', 'диференціальне рівняння руху', 'змінна сила', 'інтегрування'],
    desc: 'Основна задача динаміки: за відомою силою знайти, як рухається точка. ' +
          'Коли сила залежить тільки від часу, рівняння m·dv/dt = F(t) інтегрують двічі: спершу дістають швидкість, потім переміщення. ' +
          'Модель: тіло на гладкій поверхні під силою F₀·sin pt.',
    formula: '<math display="block"><mi>m</mi><mfrac><mrow><mi>d</mi><mi>v</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>=</mo><msub><mi>F</mi><mn>0</mn></msub><mi>sin</mi><mi>p</mi><mi>t</mi><mo>,</mo><mspace width="1em"/><mi>v</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mo>+</mo><mfrac><msub><mi>F</mi><mn>0</mn></msub><mrow><mi>m</mi><mi>p</mi></mrow></mfrac><mo>(</mo><mn>1</mn><mo>−</mo><mi>cos</mi><mi>p</mi><mi>t</mi><mo>)</mo></math>',
    vars: [['F₀', 'амплітуда сили', 'Н'], ['p', 'частота зміни сили', 'рад/с'], ['m', 'маса', 'кг'], ['v, v₀', 'швидкість і початкова швидкість', 'м/с'], ['x', 'переміщення', 'м'], ['t', 'час', 'с']],
    params: [
      { key: 'F0', label: 'Амплітуда F₀', unit: 'Н', min: 1, max: 50, step: 1, def: 20 },
      { key: 'p', label: 'Частота p', unit: 'рад/с', min: 0.5, max: 5, step: 0.5, def: 1.5 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 1, max: 20, step: 1, def: 5 },
      { key: 't', label: 'Момент часу t', unit: 'с', min: 0.5, max: 10, step: 0.5, def: 6 }
    ],
    anim: {
      view: [360, 420],
      setup(svg, lib) {
        const el = {};
        el.gr = stroke(lib.line(svg, ''), 'var(--text)', '2');
        el.body = lib.path(svg, ''); el.body.el.style.fill = 'var(--line)'; el.body.el.style.stroke = 'var(--text)'; el.body.el.style.strokeWidth = '2';
        el.F = lib.arrow(svg, '', 'force'); el.tF = tag(lib, svg);
        el.g = ['a', 'v', 'x'].map((s, i) => {
          const y = 160 + 75 * i;
          const g = { axis: stroke(lib.line(svg, ''), 'var(--muted)', '1'), line: stroke(lib.path(svg, ''), i === 0 ? 'var(--v-force)' : i === 1 ? 'var(--v-velocity)' : 'var(--accent)', '2.5'), dot: lib.circle(svg, 4, 'bob') };
          lib.text(svg, s, 'muted-label').set(10, y);
          return g;
        });
        el.r1 = label(lib, svg, 390); el.r2 = label(lib, svg, 408);
        lib.text(svg, 'Масштаб кожного графіка — свій', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const T = p.t, u = clock(t, T), k = solve(p.m, p.F0, p.p, 0, u), end = solve(p.m, p.F0, p.p, 0, T).x;
        const x = 40 + 220 * k.x / Math.max(end, 1e-9), w = 36 + p.m, yg = 95;
        el.gr.set(10, yg, 350, yg);
        el.body.set([[x, yg], [x + w, yg], [x + w, yg - 34], [x, yg - 34], [x, yg]]);
        const L = 45 * k.F / p.F0, start = L >= 0 ? x + w : x;
        el.F.set(start, yg - 17, L, 0); el.tF.set(start + L - 4, yg - 26, Math.abs(L) > 6 ? 'F' : '');
        ['a', 'v', 'x'].forEach((key, i) => {
          const y0 = 160 + 75 * i + (i ? 15 : 0), f = s => solve(p.m, p.F0, p.p, 0, s)[key];
          const max = Math.max(...Array.from({ length: 101 }, (_, j) => Math.abs(f(T * j / 100))), 1e-9), h = i ? 45 : 28;
          const P = s => [30 + 310 * s / T, y0 - h * f(s) / max];
          el.g[i].axis.set(30, y0, 340, y0);
          el.g[i].line.set(Array.from({ length: 101 }, (_, j) => P(T * j / 100)));
          el.g[i].dot.set(...P(u));
        });
        el.r1.set(8, 390, `t = ${num(u, 2)} с;  F = ${num(k.F)} Н`);
        el.r2.set(8, 408, `v = ${num(k.v)} м/с;  x = ${num(k.x)} м`);
      }
    },
    example: p => {
      const k = solve(p.m, p.F0, p.p, 0, p.t);
      return {
        given: `m = ${fmt(p.m)} кг; F = ${fmt(p.F0)}·sin(${num(p.p, 1)}t) Н; v₀ = 0; t = ${num(p.t, 1)} с`,
        steps: [`v = F₀/(mp)·(1 − cos pt) = ${num(k.v)} м/с`, `x = F₀/(mp)·(t − sin pt / p) = ${num(k.x)} м`],
        answer: `v ≈ ${num(k.v)} м/с; x ≈ ${num(k.x)} м`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 1000000000, def: 5, from: 'm' },
        { key: 'F0', label: 'Амплітуда F₀', unit: 'Н', min: -1000000000, max: 1000000000, def: 20, from: 'F0' },
        { key: 'p', label: 'Частота p', unit: 'рад/с', min: 0.001, max: 100000, def: 1.5, from: 'p' },
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: -1000000, max: 1000000, def: 0 },
        { key: 't', label: 'Час t', unit: 'с', min: 0, max: 1000000, def: 6, from: 't' }
      ],
      calc: v => {
        const k = solve(v.m, v.F0, v.p, v.v0, v.t);
        return {
          steps: [`Дано: m = ${fmt(v.m)} кг; F = ${fmt(v.F0)}·sin(${fmt(v.p)}t) Н; v₀ = ${fmt(v.v0)} м/с; t = ${fmt(v.t)} с`, `v = ${num(k.v)} м/с`, `x = ${num(k.x)} м`],
          result: `v = ${num(k.v)} м/с; x = ${num(k.x)} м`
        };
      },
      assumptions: ['Тіло — матеріальна точка, поверхня гладка.', 'F = F₀·sin pt діє вздовж прямої руху, x(0) = 0.'],
      limits: ['Тертя й опір не враховані.', 'Для іншого закону F(t) інтегрують заново.'],
      mistakes: ['Гублять сталу інтегрування й дістають v = −F₀cos pt/(mp).', 'Рахують кут у градусах.', 'Застосовують формули рівноприскореного руху.']
    },
    quiz: [
      { q: 'Що визначають сталі інтегрування?', options: ['Початкові умови', 'Масу', 'Силу', 'Частоту'], right: 0, why: 'Положення і швидкість при t = 0 [1].' },
      { q: 'F залежить від часу. Швидкість знаходять:', options: ['діленням F на m', 'інтегруванням F/m за часом', 'диференціюванням F', 'множенням F на t'], right: 1, why: 'm·dv/dt = F(t) [1].' },
      { q: 'F = 10 Н стала, m = 2 кг, v₀ = 0, t = 3 с. v = ?', options: ['5 м/с', '30 м/с', '15 м/с', '60 м/с'], right: 2, why: '10/2·3 = 15.' },
      { q: 'При pt = π сила F₀·sin pt дорівнює:', options: ['F₀', '−F₀', 'F₀/2', '0'], right: 3, why: 'sin π = 0.' },
      { q: 'За v₀ = 0 і цієї сили швидкість:', options: ['ніколи не стає від’ємною', 'стала', 'завжди нульова', 'росте без коливань'], right: 0, why: '1 − cos pt ≥ 0 при F₀ > 0.' }
    ],
    note: 'Так аналізують рух під дією періодичної збуджувальної сили вібраційних машин.',
    related: ['tm-12-002'],
    checked: '2026-12-29',
    sources: [{
      author: 'Пожуєв В. І., Пожуєв А. В., Шевченко В. Г., Омельченко О. С.',
      title: 'Методичні вказівки до розв’язання основної задачі динаміки точки аналітичними методами',
      publisher: 'Запоріжжя: НУ «Запорізька політехніка»',
      year: 2026,
      pages: 'П. 2.2, с. 28–36 (сила залежить від часу)',
      url: 'https://eir.zp.edu.ua/bitstreams/abe1865b-7c1a-42c7-9ddf-5daa8a2f160c/download',
      accessed: '2026-12-29'
    }]
  });
})();
