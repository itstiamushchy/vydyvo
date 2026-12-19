/* Картка fz-01-002. Модель: пряма лінія, стале прискорення a: v = v0 + a·t; x = v0·t + a·t²/2 (відлік від початкового положення). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const nice = (a, b) => { let lo = Math.min(a, 0), hi = Math.max(b, 0); if (hi - lo < 1) hi = lo + 1; return [Math.floor(lo), Math.ceil(hi)]; };
  const GV = { x: 44, y: 96, w: 286, h: 100 }, GX = { x: 44, y: 238, w: 286, h: 100 };

  VYDYVO.card({
    id: 'fz-01-002',
    title: 'Рівноприскорений рух',
    level: 2,
    tags: ['кінематика', 'прискорення', 'швидкість', 'шлях', 'графіки'],
    desc: 'Рівноприскорений рух — це рух по прямій зі сталим прискоренням a: швидкість змінюється лінійно, v = v₀ + a·t, а координата — за параболою, x = v₀·t + a·t²/2. ' +
          'Якщо швидкість і прискорення мають однаковий знак, тіло розганяється, якщо протилежні — гальмує. ' +
          'Картка будує графіки v(t) і x(t) синхронно з рухом візка; x відраховується від початкового положення. ' +
          'Модель: матеріальна точка, прискорення стале, рух по прямій без розвороту в формулі шляху.',
    formula: '<math display="block"><mi>v</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mo>+</mo><mi>a</mi><mi>t</mi></math>' +
             '<math display="block"><mi>x</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mo>+</mo><mfrac><mrow><mi>a</mi><msup><mi>t</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac></math>',
    vars: [
      ['v₀, v', 'початкова й поточна швидкість', 'м/с'],
      ['a', 'прискорення (стале)', 'м/с²'],
      ['t', 'час руху', 'с'],
      ['x', 'переміщення від початкового положення', 'м']
    ],
    params: [
      { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: -10, max: 10, step: 0.5, def: 2 },
      { key: 'a',  label: 'Прискорення a', unit: 'м/с²', min: -5, max: 5, step: 0.5, def: 1.5 },
      { key: 't',  label: 'Час руху t', unit: 'с', min: 1, max: 10, step: 0.5, def: 6 }
    ],
    anim: {
      view: [360, 424],
      setup(svg, lib) {
        const el = { lib, svg, sig: '' };
        el.axis = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.axis.set(30, 56, 330, 56);
        el.ball = lib.circle(svg, 8, 'bob');
        el.vv = lib.arrow(svg, 'v', 'velocity');
        el.aa = lib.arrow(svg, 'a', 'force');
        el.l1 = lib.text(svg, '', 'muted-label'); el.l2 = lib.text(svg, '', 'muted-label');
        lib.text(svg, 'x, м', 'muted-label').set(300, 44);
        lib.text(svg, 'v, м/с', 'muted-label').set(6, GV.y - 6);
        lib.text(svg, 'x, м', 'muted-label').set(6, GX.y - 6);
        lib.text(svg, 't, с', 'muted-label').set(GV.x + GV.w - 24, GV.y + GV.h + 28);
        lib.text(svg, 't, с', 'muted-label').set(GX.x + GX.w - 24, GX.y + GX.h + 28);
        el.fv = st(lib.path(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2', strokeDasharray: '5 4' });
        el.pv = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3.5' });
        el.dv = lib.circle(svg, 5, ''); el.dv.el.style.fill = 'var(--v-force)';
        el.fx = st(lib.path(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2', strokeDasharray: '5 4' });
        el.px = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3.5' });
        el.dx = lib.circle(svg, 5, ''); el.dx.el.style.fill = 'var(--v-force)';
        const mk = y => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, T = p.t, v0 = p.v0, a = p.a;
        const tau = Math.min(t % (T + 1.5), T);
        const X = s => v0 * s + a * s * s / 2, V = s => v0 + a * s;
        const N = 40, ts = [], xs = [];
        let xmn = 0, xmx = 0;
        for (let i = 0; i <= N; i++) { const s = T * i / N; ts.push(s); const x = X(s); xs.push(x); xmn = Math.min(xmn, x); xmx = Math.max(xmx, x); }
        const [vlo, vhi] = nice(Math.min(v0, V(T)), Math.max(v0, V(T)));
        const [xlo, xhi] = nice(xmn, xmx);
        const sig = [vlo, vhi, xlo, xhi, T, v0, a].join('|');
        if (el.sig !== sig) {
          if (el.a1) { el.a1.el.remove(); el.a2.el.remove(); }
          el.a1 = lib.axes(svg, GV, { xmin: 0, xmax: T, ymin: vlo, ymax: vhi });
          el.a2 = lib.axes(svg, GX, { xmin: 0, xmax: T, ymin: xlo, ymax: xhi });
          el.sig = sig;
          el.fv.set(ts.map(s => el.a1.toXY(s, V(s)))); el.fx.set(ts.map((s, i) => el.a2.toXY(s, xs[i])));
          for (const q of [el.fv, el.fx, el.pv, el.px, el.dv, el.dx]) svg.appendChild(q.el);
        }
        const k = Math.max(1, Math.round(N * tau / T)), part = [];
        for (let i = 0; i <= k; i++) part.push(ts[i] * tau / (ts[k] || 1));
        el.pv.set(part.map(s => el.a1.toXY(s, V(s)))); el.px.set(part.map(s => el.a2.toXY(s, X(s))));
        const [vx, vy] = el.a1.toXY(tau, V(tau)); el.dv.set(vx, vy);
        const [xx, xy] = el.a2.toXY(tau, X(tau)); el.dx.set(xx, xy);
        const U = x => 30 + 300 * (x - xlo) / (xhi - xlo), x = X(tau), v = V(tau);
        el.ball.set(U(x), 56);
        el.vv.set(U(x), 36, 5 * v, 0);
        el.aa.set(U(x), 78, 14 * a, 0);
        el.l1.set(30, 74, num(xlo, 0)); el.l2.set(318 - 6 * num(xhi, 0).length, 74, num(xhi, 0));
        for (const q of [el.axis, el.ball, el.vv, el.aa]) svg.appendChild(q.el);
        el.r1.set(8, 372, `t = ${num(tau)} с;  v = ${num(v)} м/с`);
        el.r2.set(8, 390, `x = ${num(x)} м;  a = ${num(a)} м/с²`);
        el.r3.set(8, 408, v * a > 1e-9 ? 'розгін (v і a одного знака)' : (v * a < -1e-9 ? 'гальмування (v і a протилежні)' : 'v = 0 або a = 0'));
      }
    },
    example: p => {
      const v = p.v0 + p.a * p.t, x = p.v0 * p.t + p.a * p.t * p.t / 2;
      return {
        given: `v₀ = ${fmt(p.v0)} м/с; a = ${fmt(p.a)} м/с²; t = ${fmt(p.t)} с`,
        steps: [
          `Швидкість: v = v₀ + a·t = ${fmt(p.v0)} + ${fmt(p.a)}·${fmt(p.t)} = ${fmt(v)} м/с`,
          `Переміщення: x = v₀·t + a·t²/2 = ${fmt(p.v0 * p.t)} + ${fmt(p.a * p.t * p.t / 2)} = ${fmt(x)} м`
        ],
        answer: `v = ${fmt(v)} м/с; x = ${fmt(x)} м`
      };
    },
    apply: {
      inputs: [
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: -100000, max: 100000, def: 2, from: 'v0' },
        { key: 'a', label: 'Прискорення a', unit: 'м/с²', min: -100000, max: 100000, def: 1.5, from: 'a' },
        { key: 't', label: 'Час руху t', unit: 'с', min: 0, max: 1000000, def: 6, from: 't' }
      ],
      calc: v => {
        const vf = v.v0 + v.a * v.t, dx = v.v0 * v.t + v.a * v.t * v.t / 2;
        const turn = v.v0 * v.a < 0 && -v.v0 / v.a < v.t;
        let s = Math.abs(dx);
        if (turn) { const tt = -v.v0 / v.a, xt = v.v0 * tt + v.a * tt * tt / 2; s = Math.abs(xt) + Math.abs(dx - xt); }
        return {
          warn: turn ? 'Тіло зупиняється й розвертається всередині інтервалу: шлях більший за модуль переміщення (порахований по двох ділянках).' : '',
          steps: [
            `Дано: v₀ = ${fmt(v.v0)} м/с; a = ${fmt(v.a)} м/с²; t = ${fmt(v.t)} с`,
            `Швидкість: v = v₀ + a·t = ${fmt(v.v0)} + ${fmt(v.a)}·${fmt(v.t)} = ${fmt(vf)} м/с`,
            `Переміщення: Δx = v₀·t + a·t²/2 = ${fmt(v.v0 * v.t)} + ${fmt(v.a * v.t * v.t / 2)} = ${fmt(dx)} м`,
            `Шлях: s = ${fmt(s)} м`
          ],
          result: `v = ${fmt(vf)} м/с; Δx = ${fmt(dx)} м; s = ${fmt(s)} м`
        };
      },
      assumptions: [
        'Стале прискорення, рух по прямій.',
        'Тіло — матеріальна точка.',
        'Формули v = v₀ + at і x = v₀t + at²/2 — рівняння руху зі сталим прискоренням [1].'
      ],
      limits: [
        'Якщо a змінюється з часом (опір повітря, робота двигуна), ці формули не діють.',
        'Шлях збігається з модулем переміщення лише доти, поки тіло не змінило напрям руху.',
        'Усі величини в СІ: метри, секунди, м/с, м/с².'
      ],
      mistakes: [
        'Підставляють гальмування як додатне a: при гальмуванні a протилежне до v, тому знак мінус [1].',
        'Плутають переміщення x = v₀t + at²/2 зі шляхом, коли тіло розвернулося.',
        'Використовують x = v·t із кінцевою швидкістю, замість середньої швидкості (v₀ + v)/2.',
        'Підставляють км/год разом із секундами.'
      ],
      refs: [
        { name: 'Швидкість', value: 'v = v₀ + a·t', src: 1 },
        { name: 'Переміщення', value: 'x = x₀ + v₀·t + a·t²/2', src: 1 },
        { name: 'Середня швидкість', value: 'v̄ = (v₀ + v) / 2', src: 1 }
      ]
    },
    quiz: [
      { q: 'v₀ = 4 м/с, a = 2 м/с², t = 3 с. Яка швидкість наприкінці?',
        options: ['6 м/с', '10 м/с', '12 м/с', '14 м/с'], right: 1,
        why: 'v = v₀ + a·t = 4 + 2·3 = 10 м/с.' },
      { q: 'Із тих самих даних (v₀ = 4 м/с, a = 2 м/с², t = 3 с) знайдіть переміщення.',
        options: ['12 м', '21 м', '30 м', '9 м'], right: 1,
        why: 'x = v₀t + at²/2 = 4·3 + 2·9/2 = 12 + 9 = 21 м.' },
      { q: 'Як виглядає графік v(t) при сталому прискоренні?',
        options: ['Парабола', 'Горизонтальна пряма', 'Похила пряма', 'Гіпербола'], right: 2,
        why: 'v = v₀ + at лінійна за t, нахил прямої дорівнює a.' },
      { q: 'Яка форма графіка x(t) при a ≠ 0?',
        options: ['Пряма', 'Парабола', 'Коло', 'Гіпербола'], right: 1,
        why: 'x = v₀t + at²/2 містить t², тому графік — парабола.' },
      { q: 'v₀ = 6 м/с, a = −2 м/с². Коли тіло на мить зупиниться?',
        options: ['Через 2 с', 'Через 3 с', 'Через 6 с', 'Ніколи'], right: 1,
        why: 'v = 6 − 2t = 0 → t = 3 с.' }
    ],
    note: 'Ця картка показує, що за сталого a швидкість росте лінійно, а координата — за параболою. Якщо a протилежне до v, тіло гальмує, на мить зупиняється й далі рухається назад [1].',
    checked: '2026-12-18',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 3.4 «Motion with Constant Acceleration»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 3.4, рівняння 3.10–3.14',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/3-4-motion-with-constant-acceleration',
      accessed: '2026-12-18'
    }]
  });
})();
