/* Картка fz-01-004. Модель: x(t) = x0 + v0·t + a·t²/2 (в анімації x0 = 1 м, v0 = 2 м/с); середня швидкість на [t; t+Δt]; миттєва v = lim(Δt→0) Δx/Δt = dx/dt. */
(() => {
  const X0 = 1, V0 = 2, TMAX = 10;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const GB = { x: 44, y: 26, w: 286, h: 200 };

  VYDYVO.card({
    id: 'fz-01-004',
    title: 'Миттєва швидкість як межа середньої',
    level: 3,
    tags: ['кінематика', 'миттєва швидкість', 'межа', 'похідна', 'січна', 'дотична'],
    desc: 'Середня швидкість на проміжку Δt — це нахил січної графіка x(t) між моментами t і t + Δt. ' +
          'Миттєва швидкість — межа цього відношення при Δt → 0: v = dx/dt, тобто нахил дотичної до графіка в момент t. ' +
          'Картка стискає Δt до малих значень: січна наближається до дотичної, а v̄ — до v. ' +
          'Модель: x(t) = x₀ + v₀t + at²/2 зі сталим прискоренням (у анімації x₀ = 1 м, v₀ = 2 м/с); для такого руху v̄ = v + a·Δt/2.',
    formula: '<math display="block"><mover><mi>v</mi><mo>¯</mo></mover><mo>=</mo><mfrac><mrow><mi>x</mi><mo>(</mo><mi>t</mi><mo>+</mo><mi>Δ</mi><mi>t</mi><mo>)</mo><mo>−</mo><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac></math>' +
             '<math display="block"><mi>v</mi><mo>=</mo><munder><mi>lim</mi><mrow><mi>Δ</mi><mi>t</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>Δ</mi><mi>x</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>d</mi><mi>x</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></math>',
    vars: [
      ['t', 'момент часу', 'с'],
      ['Δt', 'проміжок часу', 'с'],
      ['v̄', 'середня швидкість на [t; t + Δt]', 'м/с'],
      ['v', 'миттєва швидкість у момент t', 'м/с'],
      ['a', 'прискорення (стале)', 'м/с²']
    ],
    params: [
      { key: 't',  label: 'Момент часу t', unit: 'с', min: 0.5, max: 5, step: 0.5, def: 3 },
      { key: 'dt', label: 'Початковий проміжок Δt', unit: 'с', min: 0.5, max: 3, step: 0.5, def: 3 },
      { key: 'a',  label: 'Прискорення a', unit: 'м/с²', min: 0.5, max: 3, step: 0.5, def: 1 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { lib, svg, sig: '' };
        lib.text(svg, 'x, м', 'muted-label').set(6, GB.y - 8);
        lib.text(svg, 't, с', 'muted-label').set(GB.x + GB.w - 24, GB.y + GB.h + 28);
        el.curve = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3' });
        el.tan = st(lib.path(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '2', strokeDasharray: '6 4' });
        el.sec = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2.5' });
        el.p1 = lib.circle(svg, 5, ''); el.p1.el.style.fill = 'var(--v-force)';
        el.p2 = lib.circle(svg, 5, ''); el.p2.el.style.fill = 'var(--text)';
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk(); el.r4 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, a = p.a, t0 = p.t;
        const X = s => X0 + V0 * s + a * s * s / 2;
        const smin = Math.max(0, Math.floor(t0 - 2)), smax = Math.ceil(t0 + p.dt + 1);
        const ylo = Math.floor(X(smin)), yhi = Math.ceil(X(smax));
        const sig = [a, smin, smax, ylo, yhi].join('|');
        if (el.sig !== sig) {
          if (el.ax) el.ax.el.remove();
          el.ax = lib.axes(svg, GB, { xmin: smin, xmax: smax, ymin: ylo, ymax: yhi });
          el.sig = sig;
          const pts = []; for (let i = 0; i <= 60; i++) { const s = smin + (smax - smin) * i / 60; pts.push(el.ax.toXY(s, X(s))); }
          el.curve.set(pts);
          for (const q of [el.curve, el.tan, el.sec, el.p1, el.p2]) svg.appendChild(q.el);
        }
        const u = Math.min((t % 6) / 4, 1), dt = p.dt * Math.pow(0.02, u);
        const P = (s, x) => el.ax.toXY(s, x);
        const v = V0 + a * t0, vb = (X(t0 + dt) - X(t0)) / dt;
        const sa = smin, sb = smax;
        const ya = X(t0) + v * (sa - t0), yb = X(t0) + v * (sb - t0);
        let s1 = sa, s2 = sb;
        if (v > 0) { s1 = Math.max(sa, t0 + (ylo - X(t0)) / v); s2 = Math.min(sb, t0 + (yhi - X(t0)) / v); }
        el.tan.set([P(s1, X(t0) + v * (s1 - t0)), P(s2, X(t0) + v * (s2 - t0))]);
        el.sec.set([P(t0, X(t0)), P(t0 + dt, X(t0 + dt))]);
        el.p1.set(...P(t0, X(t0))); el.p2.set(...P(t0 + dt, X(t0 + dt)));
        el.r1.set(8, 254, `t = ${num(t0, 1)} с;  Δt = ${num(dt, 3)} с`);
        el.r2.set(8, 272, `середня швидкість v̄ = Δx/Δt = ${num(vb, 3)} м/с`);
        el.r3.set(8, 290, `миттєва швидкість v = ${num(v, 3)} м/с (нахил дотичної)`);
        el.r4.set(8, 308, `різниця v̄ − v = ${num(vb - v, 3)} м/с`);
      }
    },
    example: p => {
      const a = p.a, t = p.t, dt = p.dt;
      const X = s => X0 + V0 * s + a * s * s / 2;
      const dx = X(t + dt) - X(t), vb = dx / dt, v = V0 + a * t;
      return {
        given: `x(t) = ${X0} + ${V0}·t + ${fmt(a)}·t²/2 (м); t = ${fmt(t)} с; Δt = ${fmt(dt)} с`,
        steps: [
          `x(${fmt(t)}) = ${fmt(X(t))} м; x(${fmt(t + dt)}) = ${fmt(X(t + dt))} м`,
          `Δx = ${fmt(dx)} м; v̄ = Δx/Δt = ${fmt(vb)} м/с`,
          `Миттєва: v = v₀ + a·t = ${V0} + ${fmt(a)}·${fmt(t)} = ${fmt(v)} м/с`
        ],
        answer: `v̄ = ${fmt(vb)} м/с; v = ${fmt(v)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'x0', label: 'Початкова координата x₀', unit: 'м', min: -100000, max: 100000, def: 1 },
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: -100000, max: 100000, def: 2 },
        { key: 'a', label: 'Прискорення a', unit: 'м/с²', min: -100000, max: 100000, def: 1, from: 'a' },
        { key: 't', label: 'Момент часу t', unit: 'с', min: 0, max: 1000000, def: 3, from: 't' },
        { key: 'dt', label: 'Проміжок Δt', unit: 'с', min: 0.0001, max: 1000000, def: 1 }
      ],
      calc: v => {
        const X = s => v.x0 + v.v0 * s + v.a * s * s / 2;
        const dx = X(v.t + v.dt) - X(v.t), vb = dx / v.dt, vi = v.v0 + v.a * v.t;
        return {
          warn: '',
          steps: [
            `x(t) = x₀ + v₀·t + a·t²/2; x(${fmt(v.t)}) = ${fmt(X(v.t))} м`,
            `x(${fmt(v.t + v.dt)}) = ${fmt(X(v.t + v.dt))} м`,
            `Середня швидкість: v̄ = Δx/Δt = ${fmt(dx)}/${fmt(v.dt)} = ${fmt(vb)} м/с`,
            `Миттєва швидкість: v = v₀ + a·t = ${fmt(v.v0)} + ${fmt(v.a)}·${fmt(v.t)} = ${fmt(vi)} м/с`,
            `Перевірка: v̄ − v = a·Δt/2 = ${fmt(v.a * v.dt / 2)} м/с`
          ],
          result: `v̄ = ${fmt(vb)} м/с; v = ${fmt(vi)} м/с`
        };
      },
      assumptions: [
        'Стале прискорення: x(t) — парабола, тому v = v₀ + a·t.',
        'Миттєва швидкість визначається як межа Δx/Δt при Δt → 0 [1].',
        'Для такого руху v̄ на [t; t + Δt] дорівнює миттєвій швидкості в середині проміжку.'
      ],
      limits: [
        'Формула v = v₀ + at і зв’язок v̄ − v = aΔt/2 діють лише за a = const.',
        'Для реальних вимірювань Δt обмежений точністю приладів: «межа» досягається лише в моделі.',
        'Одиниці: м, с, м/с, м/с².'
      ],
      mistakes: [
        'Вважають, що v̄ на великому Δt дорівнює миттєвій швидкості в момент t [1].',
        'Плутають нахил січної (середня швидкість) і нахил дотичної (миттєва).',
        'Беруть Δt = 0 у формулі Δx/Δt: це ділення 0/0, потрібна межа.',
        'Не враховують знак швидкості при русі проти осі.'
      ],
      refs: [
        { name: 'Середня швидкість', value: 'v̄ = Δx / Δt', src: 1 },
        { name: 'Миттєва швидкість', value: 'v = lim Δx/Δt = dx/dt', src: 1 },
        { name: 'Нахил дотичної до x(t)', value: 'миттєва швидкість', src: 1 }
      ]
    },
    quiz: [
      { q: 'Що геометрично означає середня швидкість на проміжку [t; t + Δt]?',
        options: ['Нахил січної графіка x(t)', 'Нахил дотичної', 'Площу під x(t)', 'Висоту графіка'], right: 0,
        why: 'v̄ = Δx/Δt — нахил прямої через дві точки графіка x(t), тобто січної [1].' },
      { q: 'Що відбувається з січною при Δt → 0?',
        options: ['Стає горизонтальною', 'Наближається до дотичної', 'Стає вертикальною', 'Не змінюється'], right: 1,
        why: 'Межа січної — дотична; її нахил і є миттєва швидкість [1].' },
      { q: 'Яким символом позначають миттєву швидкість як похідну?',
        options: ['Δx/Δt', 'dx/dt', 'x·t', 'dt/dx'], right: 1,
        why: 'v = dx/dt = lim Δx/Δt при Δt → 0.' },
      { q: 'x = 1 + 2t + t²/2 (a = 1). Яка миттєва швидкість у момент t = 3 с?',
        options: ['2 м/с', '4 м/с', '5 м/с', '8 м/с'], right: 2,
        why: 'v = v₀ + a·t = 2 + 1·3 = 5 м/с.' },
      { q: 'Для того ж руху знайдіть v̄ на проміжку від 3 до 4 с.',
        options: ['5,5 м/с', '5 м/с', '6 м/с', '4,5 м/с'], right: 0,
        why: 'x(3) = 11,5 м; x(4) = 17 м; v̄ = 5,5 м/с = v + aΔt/2 = 5 + 0,5.' }
    ],
    note: 'За сталого прискорення v̄ на проміжку Δt відрізняється від миттєвої швидкості на момент початку на a·Δt/2; ця різниця зникає при Δt → 0.',
    checked: '2026-12-18',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 3.2 «Instantaneous Velocity and Speed»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 3.2',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed',
      accessed: '2026-12-18'
    }]
  });
})();
