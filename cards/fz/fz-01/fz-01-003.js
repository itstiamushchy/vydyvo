/* Картка fz-01-003. Модель: пряма лінія, стале прискорення a; v(t) = v0 + a·t; переміщення = площа під графіком v(t) (зі знаком). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const nice = (a, b) => { let lo = Math.min(a, 0), hi = Math.max(b, 0); if (hi - lo < 1) hi = lo + 1; return [Math.floor(lo), Math.ceil(hi)]; };
  const GB = { x: 44, y: 26, w: 286, h: 200 };

  VYDYVO.card({
    id: 'fz-01-003',
    title: 'Графік швидкості: шлях як площа',
    level: 2,
    tags: ['кінематика', 'графік швидкості', 'площа', 'шлях', 'переміщення'],
    desc: 'На графіку v(t) переміщення тіла дорівнює площі фігури між графіком і віссю часу, а нахил графіка дорівнює прискоренню. ' +
          'При сталому прискоренні фігура — трапеція, її площа S = (v₀ + v)/2 · t, тобто переміщення дорівнює середній швидкості, помноженій на час. ' +
          'Картка штрихує площу до поточного моменту й показує рівновеликий прямокутник висотою v̄. ' +
          'Площа під віссю часу (v < 0) дає від’ємне переміщення; шлях — це сума модулів площ.',
    formula: '<math display="block"><mi>Δ</mi><mi>x</mi><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi></mrow><mn>2</mn></mfrac><mi>t</mi><mo>,</mo><mspace width="1em"/><mi>a</mi><mo>=</mo><mfrac><mrow><mi>v</mi><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub></mrow><mi>t</mi></mfrac></math>',
    vars: [
      ['v₀, v', 'початкова й кінцева швидкість', 'м/с'],
      ['a', 'прискорення (нахил графіка v(t))', 'м/с²'],
      ['t', 'час руху', 'с'],
      ['Δx', 'переміщення (площа під v(t) зі знаком)', 'м'],
      ['v̄', 'середня швидкість', 'м/с']
    ],
    params: [
      { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 0, max: 10, step: 0.5, def: 2 },
      { key: 'a',  label: 'Прискорення a', unit: 'м/с²', min: -3, max: 3, step: 0.5, def: 1.5 },
      { key: 't',  label: 'Час руху t', unit: 'с', min: 1, max: 10, step: 0.5, def: 6 }
    ],
    anim: {
      view: [360, 316],
      setup(svg, lib) {
        const el = { lib, svg, sig: '' };
        lib.text(svg, 'v, м/с', 'muted-label').set(6, GB.y - 8);
        lib.text(svg, 't, с', 'muted-label').set(GB.x + GB.w - 24, GB.y + GB.h + 28);
        el.area = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'none' });
        el.rect = st(lib.path(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '2', strokeDasharray: '6 4' });
        el.full = st(lib.path(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2', strokeDasharray: '5 4' });
        el.part = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3.5' });
        el.dot = lib.circle(svg, 5, ''); el.dot.el.style.fill = 'var(--v-force)';
        el.lv = lib.text(svg, 'v̄', 'label'); el.lv.el.style.fill = 'var(--v-force)';
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, T = p.t, v0 = p.v0, a = p.a;
        const tau = Math.min(t % (T + 1.5), T), V = s => v0 + a * s;
        const [lo, hi] = nice(Math.min(v0, V(T)), Math.max(v0, V(T)));
        const sig = [lo, hi, T, v0, a].join('|');
        if (el.sig !== sig) {
          if (el.ax) el.ax.el.remove();
          el.ax = lib.axes(svg, GB, { xmin: 0, xmax: T, ymin: lo, ymax: hi });
          el.sig = sig;
          el.full.set([el.ax.toXY(0, v0), el.ax.toXY(T, V(T))]);
          for (const q of [el.area, el.rect, el.full, el.part, el.dot, el.lv]) svg.appendChild(q.el);
        }
        const P = (s, v) => el.ax.toXY(s, v), vm = (v0 + V(tau)) / 2, dx = vm * tau;
        el.area.set([P(0, 0), P(0, v0), P(tau, V(tau)), P(tau, 0)]);
        el.part.set([P(0, v0), P(tau, V(tau))]);
        el.rect.set([P(0, 0), P(0, vm), P(tau, vm), P(tau, 0)]);
        el.dot.set(...P(tau, V(tau)));
        const [lx, ly] = P(tau / 2, vm); el.lv.set(lx - 6, ly - 6, 'v̄');
        // шлях: сума модулів площ
        let s = Math.abs(dx);
        if (v0 * V(tau) < 0) { const tz = -v0 / a, x1 = v0 * tz / 2, x2 = V(tau) * (tau - tz) / 2; s = Math.abs(x1) + Math.abs(x2); }
        el.r1.set(8, 262, `t = ${num(tau)} с;  v = ${num(V(tau))} м/с;  v̄ = ${num(vm)} м/с`);
        el.r2.set(8, 280, `площа = переміщення Δx = ${num(dx)} м`);
        el.r3.set(8, 298, `шлях s = ${num(s)} м;  v̄·t = ${num(vm * tau)} м`);
      }
    },
    example: p => {
      const v = p.v0 + p.a * p.t, vm = (p.v0 + v) / 2, dx = vm * p.t;
      return {
        given: `v₀ = ${fmt(p.v0)} м/с; a = ${fmt(p.a)} м/с²; t = ${fmt(p.t)} с`,
        steps: [
          `Кінцева швидкість: v = v₀ + a·t = ${fmt(p.v0)} + ${fmt(p.a)}·${fmt(p.t)} = ${fmt(v)} м/с`,
          `Середня швидкість: v̄ = (v₀ + v)/2 = ${fmt(vm)} м/с`,
          `Площа трапеції: Δx = v̄·t = ${fmt(vm)}·${fmt(p.t)} = ${fmt(dx)} м`
        ],
        answer: `v = ${fmt(v)} м/с; Δx = ${fmt(dx)} м`
      };
    },
    apply: {
      inputs: [
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: -100000, max: 100000, def: 2, from: 'v0' },
        { key: 'v1', label: 'Кінцева швидкість v', unit: 'м/с', min: -100000, max: 100000, def: 11 },
        { key: 't', label: 'Час руху t', unit: 'с', min: 0.001, max: 1000000, def: 6, from: 't' }
      ],
      calc: v => {
        const a = (v.v1 - v.v0) / v.t, vm = (v.v0 + v.v1) / 2, dx = vm * v.t;
        let s = Math.abs(dx), warn = '';
        if (v.v0 * v.v1 < 0) {
          const tz = -v.v0 / a, x1 = v.v0 * tz / 2, x2 = v.v1 * (v.t - tz) / 2;
          s = Math.abs(x1) + Math.abs(x2);
          warn = 'Швидкість змінює знак: тіло розвертається, шлях більший за модуль переміщення (рахується по двох трикутниках).';
        }
        return {
          warn,
          steps: [
            `Дано: v₀ = ${fmt(v.v0)} м/с; v = ${fmt(v.v1)} м/с; t = ${fmt(v.t)} с`,
            `Прискорення: a = (v − v₀)/t = (${fmt(v.v1)} − ${fmt(v.v0)})/${fmt(v.t)} = ${fmt(a)} м/с²`,
            `Середня швидкість: v̄ = (v₀ + v)/2 = ${fmt(vm)} м/с`,
            `Переміщення (площа трапеції): Δx = v̄·t = ${fmt(dx)} м`,
            `Шлях: s = ${fmt(s)} м`
          ],
          result: `a = ${fmt(a)} м/с²; Δx = ${fmt(dx)} м; s = ${fmt(s)} м; v̄ = ${fmt(vm)} м/с`
        };
      },
      assumptions: [
        'Стале прискорення: графік v(t) — відрізок прямої.',
        'Рух по прямій; тіло — матеріальна точка.',
        'Площа під графіком швидкості дорівнює переміщенню [1].'
      ],
      limits: [
        'Формула v̄ = (v₀ + v)/2 справджується лише при a = const; для довільного v(t) треба рахувати площу під кривою.',
        'Для шляху при зміні знака швидкості площі беруться за модулем.',
        'Одиниці: м/с, с, м.'
      ],
      mistakes: [
        'Рахують площу під v(t) як «шлях» навіть тоді, коли v змінює знак: це переміщення, а не шлях [1].',
        'Беруть v̄ = (v₀ + v)/2 для нерівномірного прискорення.',
        'Плутають нахил графіка v(t) (прискорення) з його висотою (швидкістю).',
        'Забувають, що площа під віссю часу — від’ємна.'
      ],
      refs: [
        { name: 'Нахил графіка v(t)', value: 'a = Δv / Δt', src: 1 },
        { name: 'Площа під графіком v(t)', value: 'переміщення (зі знаком)', src: 1 }
      ]
    },
    quiz: [
      { q: 'Що дорівнює площа під графіком v(t)?',
        options: ['Прискоренню', 'Переміщенню', 'Середній швидкості', 'Часу руху'], right: 1,
        why: 'Площа між графіком швидкості й віссю часу дорівнює переміщенню [1].' },
      { q: 'Що дорівнює нахил графіка v(t)?',
        options: ['Прискоренню', 'Шляху', 'Координаті', 'Переміщенню'], right: 0,
        why: 'Нахил v(t) — це Δv/Δt, тобто прискорення [1].' },
      { q: 'v₀ = 2 м/с, v = 8 м/с, t = 4 с (a = const). Яке переміщення?',
        options: ['12 м', '20 м', '32 м', '24 м'], right: 1,
        why: 'Площа трапеції: (2 + 8)/2 · 4 = 20 м.' },
      { q: 'Яке прискорення в тому ж випадку?',
        options: ['1,5 м/с²', '2 м/с²', '6 м/с²', '0,5 м/с²'], right: 0,
        why: 'a = (8 − 2)/4 = 1,5 м/с².' },
      { q: 'Графік v(t) повністю лежить під віссю часу. Яким є переміщення?',
        options: ['Додатним', 'Нульовим', 'Від’ємним', 'Не можна визначити'], right: 2,
        why: 'Площа під віссю часу враховується зі знаком «−»: тіло рухається проти осі.' }
    ],
    note: 'Рівновеликий прямокутник висотою v̄ і шириною t має ту саму площу, що й трапеція під v(t): так видно зміст середньої швидкості.',
    checked: '2026-12-18',
    sources: [{
      author: 'Paul Peter Urone, Roger Hinrichs',
      title: 'Physics, розд. 2.4 «Velocity vs. Time Graphs»',
      publisher: 'Houston: OpenStax',
      year: 2020,
      pages: 'Розд. 2.4',
      url: 'https://openstax.org/books/physics/pages/2-4-velocity-vs-time-graphs',
      accessed: '2026-12-18'
    }]
  });
})();
