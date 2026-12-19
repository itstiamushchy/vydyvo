/* Картка fz-01-001. Модель: матеріальна точка рухається вздовж осі x зі сталою швидкістю v: x = x0 + v·t; шлях s = |v|·t; переміщення Δx = v·t. */
(() => {
  const num = (x, d = 1) => x.toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const GB = { x: 44, y: 112, w: 286, h: 150 };

  VYDYVO.card({
    id: 'fz-01-001',
    title: 'Рівномірний прямолінійний рух',
    level: 1,
    tags: ['кінематика', 'швидкість', 'координата', 'шлях', 'переміщення'],
    desc: 'Рівномірний прямолінійний рух — це рух вздовж осі зі сталою швидкістю v: координата змінюється за законом x = x₀ + v·t, а графік x(t) — пряма, нахил якої дорівнює v. ' +
          'Переміщення Δx = x − x₀ має знак (напрям уздовж осі), а шлях s — це загальна довжина пройденого, він не від’ємний. ' +
          'Картка показує точку на осі й графік x(t), що будується синхронно; для руху в один бік шлях дорівнює модулю переміщення. ' +
          'Модель: тіло — матеріальна точка, швидкість стала, опір середовища не враховано.',
    formula: '<math display="block"><mi>x</mi><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi><mi>t</mi></math>' +
             '<math display="block"><mi>Δ</mi><mi>x</mi><mo>=</mo><mi>v</mi><mi>t</mi><mo>,</mo><mspace width="1em"/><mi>s</mi><mo>=</mo><mo>|</mo><mi>v</mi><mo>|</mo><mi>t</mi></math>',
    vars: [
      ['x₀, x', 'початкова й поточна координата', 'м'],
      ['v', 'швидкість (стала; знак — напрям уздовж осі)', 'м/с'],
      ['t', 'час руху', 'с'],
      ['Δx', 'переміщення', 'м'],
      ['s', 'шлях', 'м']
    ],
    params: [
      { key: 'x0', label: 'Початкова координата x₀', unit: 'м', min: -10, max: 10, step: 0.5, def: 2 },
      { key: 'v',  label: 'Швидкість v', unit: 'м/с', min: -10, max: 10, step: 0.5, def: 3 },
      { key: 't',  label: 'Час руху t', unit: 'с', min: 1, max: 10, step: 0.5, def: 6 }
    ],
    anim: {
      view: [360, 326],
      setup(svg, lib) {
        const el = { lib, svg };
        el.axis = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.axis.set(30, 62, 330, 62);
        el.trail = st(lib.line(svg, ''), { stroke: 'var(--accent)', strokeWidth: '5' });
        el.ball = lib.circle(svg, 8, 'bob');
        el.v = lib.arrow(svg, 'v', 'velocity');
        el.tl = lib.text(svg, 'x', 'muted-label'); el.th = lib.text(svg, 'x', 'muted-label'); el.t0 = lib.text(svg, 'x₀', 'label');
        el.t0.el.style.fill = 'var(--text)'; el.t0.el.style.fontSize = '12px';
        lib.text(svg, 'x, м', 'muted-label').set(300, 50);
        el.gx = null;
        el.full = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.full.el.setAttribute('stroke-dasharray', '5 4');
        el.part = st(lib.line(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3.5' });
        el.dot = lib.circle(svg, 5, ''); el.dot.el.style.fill = 'var(--v-force)';
        lib.text(svg, 't, с', 'muted-label').set(GB.x + GB.w - 24, GB.y + GB.h + 28);
        lib.text(svg, 'x, м', 'muted-label').set(6, GB.y - 6);
        const mk = y => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
        el.r1 = mk(292); el.r2 = mk(310);
        el.sig = '';
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, T = p.t, x0 = p.x0, v = p.v;
        const tau = Math.min(t % (T + 1.5), T), xT = x0 + v * T;
        let lo = Math.min(x0, xT), hi = Math.max(x0, xT);
        lo = Math.floor(lo - 1); hi = Math.ceil(hi + 1);
        const sig = [lo, hi, T].join('|');
        if (el.sig !== sig) {
          if (el.ax) el.ax.el.remove();
          el.ax = lib.axes(svg, GB, { xmin: 0, xmax: T, ymin: lo, ymax: hi });
          for (const q of [el.full, el.part, el.dot]) svg.appendChild(q.el);
          el.sig = sig;
        }
        const U = x => 30 + 300 * (x - lo) / (hi - lo);
        const x = x0 + v * tau;
        el.trail.set(U(x0), 62, U(x), 62);
        el.ball.set(U(x), 62);
        el.v.set(U(x), 42, 5 * v, 0);
        el.tl.set(30, 82, num(lo, 0)); el.th.set(318 - 6 * num(hi, 0).length, 82, num(hi, 0));
        el.t0.set(U(x0) - 6, 44);
        const [ax, ay] = el.ax.toXY(0, x0), [bx, by] = el.ax.toXY(T, xT), [cx, cy] = el.ax.toXY(tau, x);
        el.full.set(ax, ay, bx, by); el.part.set(ax, ay, cx, cy); el.dot.set(cx, cy);
        for (const q of [el.trail, el.ball, el.v]) svg.appendChild(q.el);
        el.r1.set(8, 292, `t = ${num(tau)} с;  x = ${num(x)} м`);
        el.r2.set(8, 310, `шлях s = ${num(Math.abs(v) * tau)} м;  переміщення Δx = ${num(v * tau)} м`);
      }
    },
    example: p => {
      const dx = p.v * p.t, x = p.x0 + dx, s = Math.abs(p.v) * p.t;
      return {
        given: `x₀ = ${fmt(p.x0)} м; v = ${fmt(p.v)} м/с; t = ${fmt(p.t)} с`,
        steps: [
          `Переміщення: Δx = v·t = ${fmt(p.v)}·${fmt(p.t)} = ${fmt(dx)} м`,
          `Координата: x = x₀ + Δx = ${fmt(p.x0)} + ${fmt(dx)} = ${fmt(x)} м`,
          `Шлях: s = |v|·t = ${fmt(Math.abs(p.v))}·${fmt(p.t)} = ${fmt(s)} м`
        ],
        answer: `x = ${fmt(x)} м; Δx = ${fmt(dx)} м; s = ${fmt(s)} м`
      };
    },
    apply: {
      inputs: [
        { key: 'x0', label: 'Початкова координата x₀', unit: 'м', min: -100000, max: 100000, def: 2, from: 'x0' },
        { key: 'v', label: 'Швидкість v (знак — напрям)', unit: 'м/с', min: -100000, max: 100000, def: 3, from: 'v' },
        { key: 't', label: 'Час руху t', unit: 'с', min: 0, max: 1000000, def: 6, from: 't' }
      ],
      calc: v => {
        const dx = v.v * v.t, x = v.x0 + dx, s = Math.abs(v.v) * v.t;
        return {
          warn: v.v < 0 ? 'v < 0: тіло рухається проти осі x; переміщення від’ємне, шлях додатний.' : '',
          steps: [
            `Дано: x₀ = ${fmt(v.x0)} м; v = ${fmt(v.v)} м/с; t = ${fmt(v.t)} с`,
            `Переміщення: Δx = v·t = ${fmt(v.v)} м/с · ${fmt(v.t)} с = ${fmt(dx)} м`,
            `Координата: x = x₀ + v·t = ${fmt(v.x0)} м + ${fmt(dx)} м = ${fmt(x)} м`,
            `Шлях: s = |v|·t = ${fmt(Math.abs(v.v))} м/с · ${fmt(v.t)} с = ${fmt(s)} м`
          ],
          result: `x = ${fmt(x)} м; Δx = ${fmt(dx)} м; s = ${fmt(s)} м`
        };
      },
      assumptions: [
        'Рух вздовж однієї осі зі сталою швидкістю (напрям не змінюється).',
        'Тіло — матеріальна точка.',
        'Формули випливають з означення середньої швидкості v = Δx / Δt при v = const [1].'
      ],
      limits: [
        'Якщо швидкість змінюється або тіло розвертається, формула s = |v|·t не діє.',
        'Реальні тіла рухаються зі сталою швидкістю лише приблизно (опір повітря, тертя).',
        'Усі величини в СІ: метри, секунди, м/с.'
      ],
      mistakes: [
        'Плутають шлях і переміщення: для від’ємної швидкості переміщення від’ємне, а шлях додатний [1].',
        'Беруть x = v·t, забувши початкову координату x₀.',
        'Підставляють швидкість у км/год, а час у секундах.',
        'Читають нахил графіка x(t) як «кут у градусах»: нахил — це швидкість у м/с, а не кут.'
      ],
      refs: [
        { name: 'Переміщення', value: 'Δx = x_кін − x_поч (має знак)', src: 1 },
        { name: 'Шлях', value: 'повна довжина пройденого, не від’ємна', src: 1 },
        { name: 'Середня швидкість', value: 'v = Δx / Δt', src: 1 }
      ]
    },
    quiz: [
      { q: 'x₀ = 2 м, v = 3 м/с, t = 4 с. Яка координата тіла?',
        options: ['12 м', '14 м', '6 м', '10 м'], right: 1,
        why: 'x = x₀ + v·t = 2 + 3·4 = 14 м.' },
      { q: 'Тіло рухається зі швидкістю −2 м/с протягом 5 с. Чому дорівнюють переміщення й шлях?',
        options: ['Δx = 10 м, s = 10 м', 'Δx = −10 м, s = −10 м', 'Δx = −10 м, s = 10 м', 'Δx = 10 м, s = −10 м'], right: 2,
        why: 'Переміщення має знак: Δx = −2·5 = −10 м. Шлях — довжина пройденого, він додатний: s = 10 м [1].' },
      { q: 'Що показує нахил графіка x(t) при рівномірному русі?',
        options: ['Прискорення', 'Швидкість', 'Шлях', 'Масу тіла'], right: 1,
        why: 'Нахил прямої x(t) дорівнює швидкості v (відношення Δx / Δt) [1].' },
      { q: 'Графік x(t) — пряма, що йде вниз. Що це означає?',
        options: ['Швидкість від’ємна: тіло рухається проти осі x', 'Тіло стоїть', 'Прискорення від’ємне', 'Тіло повертається назад до x₀ з прискоренням'], right: 0,
        why: 'Спадна пряма має від’ємний нахил, тобто v < 0.' },
      { q: 'Чи змінюється нахил графіка x(t) з часом при рівномірному русі?',
        options: ['Так, зростає', 'Так, зменшується', 'Ні, пряма має сталий нахил', 'Залежить від x₀'], right: 2,
        why: 'Швидкість стала, тому пряма x(t) має один і той самий нахил; x₀ лише зсуває її вздовж осі x.' }
    ],
    note: 'Якщо тіло їде в один бік, шлях дорівнює модулю переміщення. Якщо воно розвертається, шлях більший за модуль переміщення, бо шлях рахує всю довжину траєкторії [1].',
    checked: '2026-12-18',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 3.1 «Position, Displacement, and Average Velocity»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 3.1',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/3-1-position-displacement-and-average-velocity',
      accessed: '2026-12-18'
    }]
  });
})();
