/* Картка fz-01-106. Модель: y = h0 + v0·t − g·t²/2, без опору повітря. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });

  const solve = (v0, h0, g) => { const vg = Math.sqrt(v0 * v0 + 2 * g * h0); return { up: v0 / g, T: (v0 + vg) / g, H: h0 + v0 * v0 / (2 * g), vg }; };
  const steps = (v0, h0, g) => { const q = solve(v0, h0, g); return [
    `Час підйому: t₁ = v₀/g = ${fmt(q.up)} с`,
    `Максимальна висота: H = h₀ + v₀²/(2g) = ${fmt(q.H)} м`,
    `Швидкість біля землі: |v| = √(v₀² + 2gh₀) = ${fmt(q.vg)} м/с`,
    `Повний час: T = (v₀ + |v|)/g = ${fmt(q.T)} с`]; };
  const answer = (v0, h0, g) => { const q = solve(v0, h0, g); return `t₁ = ${fmt(q.up)} с; T = ${fmt(q.T)} с; H = ${fmt(q.H)} м; |v| = ${fmt(q.vg)} м/с`; };

  VYDYVO.card({
    id: 'fz-01-106',
    title: 'Вільне падіння та кидок вертикально вгору',
    level: 1,
    tags: ['вільне падіння', 'кидок вгору', 'прискорення вільного падіння', 'висота', 'кінематика'],
    desc: 'Без опору повітря всі тіла рухаються зі сталим прискоренням g, спрямованим униз, незалежно від маси. У верхній точці швидкість дорівнює нулю, а прискорення залишається g. Межі: опору повітря немає, g стале.',
    formula: '<math display="block"><mi>y</mi><mo>=</mo><msub><mi>h</mi><mn>0</mn></msub><mo>+</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mo>−</mo><mfrac><mrow><mi>g</mi><msup><mi>t</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac><mo>,</mo><mspace width="1em"/><mi>v</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mo>−</mo><mi>g</mi><mi>t</mi></math>',
    vars: [['v₀', 'початкова швидкість угору', 'м/с'], ['h₀', 'початкова висота', 'м'], ['g', 'прискорення вільного падіння', 'м/с²'], ['y, v', 'висота й швидкість у момент t', 'м, м/с']],
    params: [
      { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 0, max: 30, step: 0.1, def: 24.5 },
      { key: 'h0', label: 'Початкова висота h₀', unit: 'м', min: 0, max: 100, step: 1, def: 0 },
      { key: 'g', label: 'Прискорення g', unit: 'м/с²', min: 1.6, max: 25, step: 0.1, def: 9.8 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = { lib, svg, sig: '' };
        el.gr = ln(lib, svg, 'var(--muted)', 3); el.top = ln(lib, svg, 'var(--muted)', 1, { strokeDasharray: '4 4' });
        el.b1 = dot(lib, svg, 7, 'var(--accent)'); el.b2 = dot(lib, svg, 13, '#94a3b8');
        cap(lib, svg, 'm', 34, 318); cap(lib, svg, '5m', 74, 318);
        el.va = lib.arrow(svg, 'v', 'velocity'); el.ga = lib.arrow(svg, 'g', 'force');
        cap(lib, svg, 'y(t), м', 138, 16); cap(lib, svg, 'v(t), м/с', 138, 176);
        el.py = ln(lib, svg, 'var(--accent)', 3); el.pv = ln(lib, svg, 'var(--accent)', 3);
        el.dy = dot(lib, svg, 5, 'var(--v-force)'); el.dv = dot(lib, svg, 5, 'var(--v-force)');
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const q = solve(p.v0, p.h0, p.g), { lib, svg } = el;
        const T = q.T || 1, H = Math.max(Math.ceil(q.H), 1), V = Math.max(Math.ceil(q.vg), 1);
        const sig = [p.v0, p.h0, p.g].join('|');
        const Y = s => p.h0 + p.v0 * s - p.g * s * s / 2, W = s => p.v0 - p.g * s;
        if (el.sig !== sig) {
          if (el.a1) { el.a1.el.remove(); el.a2.el.remove(); }
          el.a1 = lib.axes(svg, { x: 160, y: 24, w: 185, h: 125 }, { xmin: 0, xmax: T, ymin: 0, ymax: H });
          el.a2 = lib.axes(svg, { x: 160, y: 184, w: 185, h: 125 }, { xmin: 0, xmax: T, ymin: -V, ymax: V });
          el.sig = sig;
          for (const o of [el.py, el.pv, el.dy, el.dv]) svg.appendChild(o.el);
        }
        const tau = Math.min(t % (q.T + 1), q.T), part = [];
        for (let i = 0; i <= 60; i++) part.push(tau * i / 60);
        el.py.set(part.map(s => el.a1.toXY(s, Y(s)))); el.pv.set(part.map(s => el.a2.toXY(s, W(s))));
        const [ax, ay] = el.a1.toXY(tau, Y(tau)), [bx, by] = el.a2.toXY(tau, W(tau)); el.dy.set(ax, ay); el.dv.set(bx, by);
        const py = h => 296 - 270 * Math.max(h, 0) / H;
        el.gr.set([[10, 302], [120, 302]]); el.top.set([[10, py(q.H)], [120, py(q.H)]]);
        const y = py(Y(tau));
        el.b1.set(40, y); el.b2.set(84, y);
        el.va.set(22, y, 0, -40 * W(tau) / V); el.ga.set(112, y, 0, 26);
        el.r1.set(8, 346, `t = ${fmt(+tau.toFixed(2))} с; y = ${fmt(+Math.max(Y(tau), 0).toFixed(2))} м`);
        el.r2.set(8, 366, `v = ${fmt(+W(tau).toFixed(2))} м/с; H = ${fmt(+q.H.toFixed(2))} м`);
      }
    },
    example: p => ({ given: `v₀ = ${fmt(p.v0)} м/с; h₀ = ${fmt(p.h0)} м; g = ${fmt(p.g)} м/с²`, steps: steps(p.v0, p.h0, p.g), answer: answer(p.v0, p.h0, p.g) }),
    apply: {
      inputs: [
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 0, max: 100000, def: 24.5, from: 'v0' },
        { key: 'h0', label: 'Початкова висота h₀', unit: 'м', min: 0, max: 1000000, def: 0, from: 'h0' },
        { key: 'g', label: 'Прискорення g', unit: 'м/с²', min: 0.01, max: 1000, def: 9.8, from: 'g' }
      ],
      calc: v => ({ warn: '', steps: [`Дано: v₀ = ${fmt(v.v0)} м/с; h₀ = ${fmt(v.h0)} м; g = ${fmt(v.g)} м/с²`, ...steps(v.v0, v.h0, v.g)], result: answer(v.v0, v.h0, v.g) }),
      assumptions: ['v = v₀ − gt; y = y₀ + v₀t − gt²/2 [1].', 'g = 9,8 м/с² — середнє значення; v₀ = 24,5 м/с — приклад [1].'],
      limits: ['Опір повітря не враховано.', 'g стале: висоти малі порівняно з радіусом Землі.'],
      mistakes: ['Вважають, що у верхній точці прискорення дорівнює нулю.', 'Вважають, що важче тіло падає швидше [1].'],
      refs: [{ name: 'g (середнє)', value: '9,8 м/с²', src: 1 }, { name: 'g на Землі', value: '9,78–9,83 м/с²', src: 1 }]
    },
    quiz: [
      { q: 'Швидкість у верхній точці?', options: ['0', 'v₀', 'g'], right: 0, why: 'Напрямок руху змінюється.' },
      { q: 'Прискорення у верхній точці?', options: ['0', 'g униз', 'g угору'], right: 1, why: 'Сила тяжіння діє весь час.' },
      { q: 'v₀ = 19,6 м/с, g = 9,8 м/с². Час підйому?', options: ['1 с', '2 с', '4 с'], right: 1, why: 'v₀/g.' },
      { q: 'Дві кулі різної маси без опору повітря…', options: ['падають однаково', 'важча швидше', 'легша швидше'], right: 0, why: 'g не залежить від маси [1].' },
      { q: 'Кинуто з землі. Швидкість повернення за модулем…', options: ['більша за v₀', 'дорівнює v₀', 'менша за v₀'], right: 1, why: '√(v₀² + 0).' }
    ],
    related: ['fz-01-002', 'fz-02-001'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 3.5 «Free Fall»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 3.5, рівняння 3.15–3.17; приклад 3.15', url: 'https://openstax.org/books/university-physics-volume-1/pages/3-5-free-fall', accessed: '2026-12-27' }]
  });
})();
