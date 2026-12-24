/* Картка fz-13-003. Модель: непровідна куля радіуса a, заряджена рівномірно по об’єму, у вакуумі; Φ = Q_охопл/ε₀; E = Q·r/(4πε₀a³) при r < a, E = Q/(4πε₀r²) при r ≥ a; ε₀ = 8,85·10⁻¹². В анімації a = 0,2 м (вибраний приклад). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const EPS = 8.85e-12, A = 0.2;
  const calc = (Q, r, a) => {
    const enc = r < a ? Q * (r / a) ** 3 : Q, flux = enc * 1e-6 / EPS;
    return { enc, flux, E: flux / (4 * Math.PI * r * r) };
  };

  VYDYVO.card({
    id: 'fz-13-003',
    title: 'Теорема Гауса для заряджених тіл',
    level: 4,
    tags: ['електростатика', 'теорема Гауса', 'потік поля', 'заряджена куля', 'напруженість'],
    desc: 'Потік напруженості електричного поля крізь замкнену поверхню дорівнює охопленому заряду, поділеному на ε₀. ' +
          'За сферичної симетрії це дає напруженість без інтегрування. Картка показує гаусову сферу навколо кулі (модель: непровідна куля, заряд розподілено рівномірно по об’єму, вакуум).',
    formula: '<math display="block"><mi>Φ</mi><mo>=</mo><mi>E</mi><mo>·</mo><mn>4</mn><mi>π</mi><msup><mi>r</mi><mn>2</mn></msup><mo>=</mo><mfrac><msub><mi>Q</mi><mtext>охопл</mtext></msub><msub><mi>ε</mi><mn>0</mn></msub></mfrac></math>' +
             '<math display="block"><msub><mi>Q</mi><mtext>охопл</mtext></msub><mo>=</mo><mi>Q</mi><msup><mrow><mo>(</mo><mi>r</mi><mo>/</mo><mi>a</mi><mo>)</mo></mrow><mn>3</mn></msup><mspace width="0.5em"/><mo>(</mo><mi>r</mi><mo>&lt;</mo><mi>a</mi><mo>)</mo><mo>,</mo><mspace width="1em"/><msub><mi>Q</mi><mtext>охопл</mtext></msub><mo>=</mo><mi>Q</mi><mspace width="0.5em"/><mo>(</mo><mi>r</mi><mo>≥</mo><mi>a</mi><mo>)</mo></math>',
    vars: [
      ['Φ', 'потік напруженості', 'В·м'],
      ['E', 'напруженість (додатна: назовні)', 'Н/Кл'],
      ['Q', 'повний заряд кулі', 'Кл'],
      ['a', 'радіус кулі', 'м'],
      ['r', 'радіус гаусової сфери', 'м'],
      ['ε₀', 'електрична стала, 8,85·10⁻¹²', 'Кл²/(Н·м²)']
    ],
    params: [
      { key: 'Q', label: 'Заряд кулі Q', unit: 'мкКл', min: -5, max: 5, step: 0.5, def: 2 },
      { key: 'r', label: 'Радіус гаусової сфери r', unit: 'м', min: 0.02, max: 0.5, step: 0.02, def: 0.3 }
    ],
    anim: {
      view: [360, 330],
      setup(svg, lib) {
        const el = { lib, svg, ar: [] };
        el.ball = lib.circle(svg, A * 250, ''); el.ball.set(100, 135);
        el.g = lib.circle(svg, 10, ''); el.g.set(100, 135);
        st(el.g, { fill: 'none', stroke: 'var(--text)', strokeWidth: '2', strokeDasharray: '6 4' });
        for (let i = 0; i < 8; i++) el.ar.push(lib.arrow(svg, '', 'velocity'));
        const ax = st(lib.path(svg, ''), { stroke: 'var(--muted)', fill: 'none' }); ax.set([[240, 40], [240, 200], [350, 200]]);
        el.plot = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2.5', fill: 'none' });
        el.dot = lib.circle(svg, 5, 'bob');
        lib.text(svg, '|E|(r)', 'muted-label').set(244, 36); lib.text(svg, 'r', 'muted-label').set(344, 216);
        el.r1 = info(lib, svg, 278); el.r2 = info(lib, svg, 296); el.r3 = info(lib, svg, 314);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.Q, p.r, A), R = p.r * 250, col = p.Q > 0 ? 'var(--v-force)' : p.Q < 0 ? 'var(--accent)' : 'var(--muted)';
        st(el.ball, { fill: col, fillOpacity: '0.3' });
        el.g.el.setAttribute('r', R);
        const Emax = calc(5, A, A).E, len = p.Q ? 8 + 26 * Math.sqrt(Math.abs(c.E) / Emax) : 0, dir = Math.sign(p.Q);
        el.ar.forEach((q, i) => {
          const u = 2 * Math.PI * i / 8 + t * 0.2, x = 100 + R * Math.cos(u), y = 135 + R * Math.sin(u);
          const from = dir >= 0 ? 0 : len;
          q.set(x + from * Math.cos(u), y + from * Math.sin(u), dir * len * Math.cos(u), dir * len * Math.sin(u));
          q.el.style.display = len ? '' : 'none';
        });
        const Ep = Math.abs(c.E), top = Math.abs(calc(p.Q || 1, A, A).E);
        const X = r => 240 + 110 * r / 0.5, Y = r => 200 - 150 * Math.abs(calc(p.Q, r, A).E) / top;
        const pts = []; for (let i = 1; i <= 100; i++) pts.push([X(0.005 * i), Y(0.005 * i)]);
        el.plot.set(pts); el.dot.set(X(p.r), 200 - 150 * Ep / top);
        el.r1.set(8, 278, `Q_охопл = ${num(c.enc, 3)} мкКл`);
        el.r2.set(8, 296, `Φ = Q_охопл/ε₀ = ${sci(c.flux)} В·м`);
        el.r3.set(8, 314, `E = Φ/(4πr²) = ${sci(c.E)} Н/Кл`);
      }
    },
    example: p => {
      const c = calc(p.Q, p.r, A);
      return {
        given: `Q = ${fmt(p.Q)} мкКл; r = ${fmt(p.r)} м; a = 0,2 м`,
        steps: [
          p.r < A ? `r < a: Q_охопл = Q·(r/a)³ = ${fmt(c.enc)} мкКл` : `r ≥ a: Q_охопл = Q = ${fmt(c.enc)} мкКл`,
          `Φ = Q_охопл/ε₀ = ${sci(c.flux)} В·м`,
          `E = Φ/(4πr²) = ${sci(c.E)} Н/Кл`
        ],
        answer: `Φ = ${sci(c.flux)} В·м; E = ${sci(c.E)} Н/Кл`
      };
    },
    apply: {
      inputs: [
        { key: 'Q', label: 'Заряд кулі Q', unit: 'мкКл', min: -1000000, max: 1000000, def: 2, from: 'Q' },
        { key: 'r', label: 'Відстань від центра r', unit: 'м', min: 0.000001, max: 1000000, def: 0.3, from: 'r' },
        { key: 'a', label: 'Радіус кулі a', unit: 'м', min: 0.000001, max: 1000000, def: 0.2 }
      ],
      calc: v => {
        const c = calc(v.Q, v.r, v.a);
        return {
          warn: '',
          steps: [
            `Дано: Q = ${fmt(v.Q)} мкКл; r = ${fmt(v.r)} м; a = ${fmt(v.a)} м`,
            v.r < v.a ? `Точка всередині кулі: Q_охопл = Q·(r/a)³ = ${sci(c.enc)} мкКл` : `Точка зовні або на поверхні: Q_охопл = Q`,
            `Φ = Q_охопл/ε₀ = ${sci(c.flux)} В·м`,
            `E = Φ/(4πr²) = ${sci(c.E)} Н/Кл`
          ],
          result: `Φ = ${sci(c.flux)} В·м; E = ${sci(c.E)} Н/Кл`
        };
      },
      assumptions: [
        'Теорема Гауса: потік крізь замкнену поверхню дорівнює Q_охопл/ε₀ [1].',
        'Куля непровідна, заряд розподілено рівномірно по об’єму; тоді всередині E = Qr/(4πε₀a³), зовні E = Q/(4πε₀r²) [1].',
        'ε₀ = 8,85·10⁻¹² Кл²/(Н·м²) [2].'
      ],
      limits: [
        'У провідній кулі заряд перебуває на поверхні й поле всередині нульове: формули картки для r < a до неї не застосовні.',
        'Без симетрії теорема Гауса лишається правильною, але не дає E простою формулою.',
        'Значення a = 0,2 м в анімації є прикладом.'
      ],
      mistakes: [
        'Беруть повний заряд кулі для точки всередині неї.',
        'Вважають, що потік зовні залежить від радіуса гаусової сфери.',
        'Плутають радіус кулі a з радіусом поверхні r.'
      ],
      refs: [{ name: 'Електрична стала', value: 'ε₀ = 8,85·10⁻¹² Кл²/(Н·м²)', src: 2 }]
    },
    quiz: [
      { q: 'Гаусову сферу зовні кулі збільшили вдвічі. Потік…', options: ['не зміниться', 'зросте вдвічі', 'зросте вчетверо'], right: 0, why: 'Охоплений заряд той самий [1].' },
      { q: 'Усередині рівномірно зарядженої кулі E з ростом r…', options: ['спадає як 1/r²', 'зростає пропорційно r', 'стале'], right: 1, why: 'E = Qr/(4πε₀a³) [1].' },
      { q: 'При r = a/2 охоплено частку заряду…', options: ['1/2', '1/4', '1/8'], right: 2, why: 'Q·(r/a)³ [1].' },
      { q: 'Зовні куля створює таке поле, як…', options: ['точковий заряд Q у центрі', 'нескінченна площина', 'диполь'], right: 0, why: 'E = Q/(4πε₀r²) [1].' },
      { q: 'Потік крізь замкнену поверхню без зарядів усередині…', options: ['нульовий', 'нескінченний', 'дорівнює E'], right: 0, why: 'Q_охопл = 0 [1].' }
    ],
    note: 'Найбільше поле на поверхні кулі: це злам на графіку.',
    related: ['fz-13-001', 'fz-13-002'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 6.3 «Applying Gauss’s Law»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 6.3, рівняння 6.9–6.10', url: 'https://openstax.org/books/university-physics-volume-2/pages/6-3-applying-gausss-law', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 5.3 «Coulomb’s Law»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 5.3, ε₀', url: 'https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law', accessed: '2026-12-23' }]
  });
})();
