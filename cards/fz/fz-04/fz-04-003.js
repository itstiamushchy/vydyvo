/* Картка fz-04-003. Модель: два візки відштовхуються; сила F діє на кожен протягом 1 с (потім незмінні швидкості); a1 = F/m1, a2 = F/m2. */
(() => {
  const DT = 1, CX = 180, Y = 100;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };

  VYDYVO.card({
    id: 'fz-04-003',
    title: 'Третій закон Ньютона: сили взаємодії',
    level: 2,
    tags: ['динаміка', 'закони Ньютона', 'взаємодія', 'прискорення', 'маса'],
    desc: 'Третій закон Ньютона: якщо одне тіло діє на друге із силою, то й друге діє на перше із силою, що дорівнює їй за модулем і протилежна за напрямом. ' +
          'Ці сили прикладені до різних тіл, тому одна одну не зрівноважують. ' +
          'Картка показує два візки, що відштовхуються: сили однакові, а прискорення різні, бо за другим законом a = F/m і a₁/a₂ = m₂/m₁. ' +
          'Модель: сила стала й діє 1 с, поверхня гладка, тертя немає.',
    formula: '<math display="block"><msub><mover><mi>F</mi><mo>→</mo></mover><mn>12</mn></msub><mo>=</mo><mo>−</mo><msub><mover><mi>F</mi><mo>→</mo></mover><mn>21</mn></msub><mo>,</mo><mspace width="1em"/><msub><mi>a</mi><mn>1</mn></msub><mo>=</mo><mfrac><mi>F</mi><msub><mi>m</mi><mn>1</mn></msub></mfrac><mo>,</mo><mspace width="1em"/><msub><mi>a</mi><mn>2</mn></msub><mo>=</mo><mfrac><mi>F</mi><msub><mi>m</mi><mn>2</mn></msub></mfrac></math>',
    vars: [
      ['m₁, m₂', 'маси візків', 'кг'],
      ['F', 'модуль сили взаємодії (однаковий для обох)', 'Н'],
      ['a₁, a₂', 'модулі прискорень візків', 'м/с²']
    ],
    params: [
      { key: 'm1', label: 'Маса першого візка m₁', unit: 'кг', min: 1, max: 10, step: 1, def: 2 },
      { key: 'm2', label: 'Маса другого візка m₂', unit: 'кг', min: 1, max: 10, step: 1, def: 4 },
      { key: 'F',  label: 'Сила взаємодії F', unit: 'Н', min: 1, max: 20, step: 1, def: 8 }
    ],
    anim: {
      view: [360, 236],
      setup(svg, lib) {
        const el = { lib, svg };
        el.ground = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.ground.set(0, Y, 360, Y);
        const cart = () => st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.c1 = cart(); el.c2 = cart();
        el.l1 = lib.text(svg, 'm₁', 'label'); el.l2 = lib.text(svg, 'm₂', 'label');
        el.l1.el.style.fill = 'var(--text)'; el.l2.el.style.fill = 'var(--text)';
        el.f1 = lib.arrow(svg, 'F₁', 'force'); el.f2 = lib.arrow(svg, 'F₂', 'force');
        lib.text(svg, 'Сила діє 1 с, далі візки їдуть вільно', 'muted-label').set(8, 18);
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, a1 = p.F / p.m1, a2 = p.F / p.m2, tau = Math.min(t % 5, 4);
        const pxm = 90 / (3.5 * Math.max(a1, a2));
        const s = a => (tau <= DT ? a * tau * tau / 2 : a / 2 + a * (tau - DT)) * pxm;
        const w1 = 30 + 5 * p.m1, w2 = 30 + 5 * p.m2, s1 = s(a1), s2 = s(a2);
        const r1 = CX - s1, l2 = CX + s2;
        el.c1.set([[r1 - w1, Y - 36], [r1, Y - 36], [r1, Y], [r1 - w1, Y], [r1 - w1, Y - 36]]);
        el.c2.set([[l2, Y - 36], [l2 + w2, Y - 36], [l2 + w2, Y], [l2, Y], [l2, Y - 36]]);
        el.l1.set(r1 - w1 / 2 - 8, Y - 14, 'm₁'); el.l2.set(l2 + w2 / 2 - 8, Y - 14, 'm₂');
        const on = tau <= DT, L = on ? 5 * p.F : 0;
        el.f1.set(r1 - w1 / 2, Y - 56, -L, 0); el.f2.set(l2 + w2 / 2, Y - 56, L, 0);
        for (const q of [el.c1, el.c2, el.l1, el.l2, el.f1, el.f2]) svg.appendChild(q.el);
        const v1 = (on ? a1 * tau : a1 * DT), v2 = (on ? a2 * tau : a2 * DT);
        el.r1.set(8, 150, `F₁ = F₂ = ${num(p.F, 0)} Н (рівні за модулем, протилежні)`);
        el.r2.set(8, 168, `a₁ = F/m₁ = ${num(a1, 2)} м/с²;  a₂ = F/m₂ = ${num(a2, 2)} м/с²`);
        el.r3.set(8, 186, `t = ${num(tau, 2)} с;  v₁ = ${num(v1, 2)} м/с;  v₂ = ${num(v2, 2)} м/с`);
      }
    },
    example: p => {
      const a1 = p.F / p.m1, a2 = p.F / p.m2;
      return {
        given: `m₁ = ${fmt(p.m1)} кг; m₂ = ${fmt(p.m2)} кг; F = ${fmt(p.F)} Н`,
        steps: [
          `За третім законом: сили на обидва візки однакові за модулем, F = ${fmt(p.F)} Н, і протилежні`,
          `a₁ = F/m₁ = ${fmt(p.F)}/${fmt(p.m1)} = ${fmt(a1)} м/с²`,
          `a₂ = F/m₂ = ${fmt(p.F)}/${fmt(p.m2)} = ${fmt(a2)} м/с²`,
          `Відношення: a₁/a₂ = m₂/m₁ = ${fmt(a1 / a2)}`
        ],
        answer: `a₁ = ${fmt(a1)} м/с²; a₂ = ${fmt(a2)} м/с²`
      };
    },
    apply: {
      inputs: [
        { key: 'm1', label: 'Маса m₁', unit: 'кг', min: 0.001, max: 1000000, def: 2, from: 'm1' },
        { key: 'm2', label: 'Маса m₂', unit: 'кг', min: 0.001, max: 1000000, def: 4, from: 'm2' },
        { key: 'F', label: 'Сила взаємодії F', unit: 'Н', min: 0, max: 1000000, def: 8, from: 'F' }
      ],
      calc: v => {
        const a1 = v.F / v.m1, a2 = v.F / v.m2;
        return {
          warn: '',
          steps: [
            `Дано: m₁ = ${fmt(v.m1)} кг; m₂ = ${fmt(v.m2)} кг; F = ${fmt(v.F)} Н`,
            `Третій закон: на обидва тіла діють сили однакового модуля ${fmt(v.F)} Н у протилежні боки`,
            `a₁ = F/m₁ = ${fmt(a1)} м/с²; a₂ = F/m₂ = ${fmt(a2)} м/с²`,
            `Перевірка: m₁a₁ = ${fmt(v.m1 * a1)} Н = m₂a₂ = ${fmt(v.m2 * a2)} Н`
          ],
          result: `a₁ = ${fmt(a1)} м/с²; a₂ = ${fmt(a2)} м/с² (у протилежні боки)`
        };
      },
      assumptions: [
        'Тіла взаємодіють лише одне з одним, інші сили (тертя) відсутні.',
        'Сила взаємодії стала; маси сталі.',
        'Закон: F₁₂ = −F₂₁, сили прикладені до різних тіл [1].'
      ],
      limits: [
        'Якщо є тертя чи опір, для кожного тіла використовують результуючу силу, а не лише силу взаємодії.',
        'Модель не описує, як змінюється сила під час контакту (у реальності вона не стала).',
        'Закон не залежить від того, чи тіла рухаються, чи ні.'
      ],
      mistakes: [
        'Вважають, що сили дії й протидії «зрівноважуються»: вони діють на різні тіла [1].',
        'Думають, що важчий візок діє сильніше: сила однакова, відрізняється прискорення.',
        'Плутають напрям прискорень: вони протилежні, як і сили.',
        'Ділять силу на суму мас: тут кожному тілу — своя маса.'
      ],
      refs: [
        { name: 'Третій закон', value: 'F_AB = −F_BA', src: 1 }
      ]
    },
    quiz: [
      { q: 'Візки відштовхуються силою 8 Н. m₁ = 2 кг, m₂ = 4 кг. Яке прискорення першого?',
        options: ['2 м/с²', '4 м/с²', '8 м/с²', '16 м/с²'], right: 1,
        why: 'a₁ = F/m₁ = 8/2 = 4 м/с².' },
      { q: 'Яке прискорення другого візка в тій самій задачі?',
        options: ['1 м/с²', '2 м/с²', '4 м/с²', '32 м/с²'], right: 1,
        why: 'a₂ = 8/4 = 2 м/с².' },
      { q: 'Чому сили взаємодії не зрівноважують одна одну?',
        options: ['Бо вони різні за модулем', 'Бо вони прикладені до різних тіл', 'Бо вони напрямлені в один бік', 'Бо одна з них слабша'], right: 1,
        why: 'Сили третього закону діють на різні тіла [1].' },
      { q: 'Як відносяться модулі сил, що діють на візки?',
        options: ['Більша сила діє на важчий візок', 'Більша сила діє на легший візок', 'Сили рівні', 'Залежить від швидкості'], right: 2,
        why: 'За третім законом модулі сил рівні [1].' },
      { q: 'Чому легший візок розганяється швидше?',
        options: ['Бо сила на нього більша', 'Бо a = F/m, а маса менша', 'Бо в нього менше тертя', 'Бо він рухається вправо'], right: 1,
        why: 'За однакової сили прискорення обернено пропорційне масі.' }
    ],
    note: 'Відношення прискорень обернене до відношення мас: a₁/a₂ = m₂/m₁. Сили взаємодії завжди парні: не буває однієї сили без другої [1].',
    checked: '2026-12-19',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 5.5 «Newton’s Third Law»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 5.5',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law',
      accessed: '2026-12-19'
    }]
  });
})();
