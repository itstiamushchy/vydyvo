/* Картка fz-04-004. Модель: брусок m1 на горизонтальному столі з тертям μ, нитка через блок до вантажу m2; нитка невагома й нерозтяжна, блок невагомий і без тертя; g = 9,8 м/с². */
(() => {
  const G = 9.8, DM = 0.9, PXM = 60;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const phys = (m1, m2, mu) => {
    const mov = m2 > mu * m1;
    const a = mov ? (m2 - mu * m1) * G / (m1 + m2) : 0;
    return { mov, a, T: mov ? m1 * (a + mu * G) : m2 * G, f: mov ? mu * m1 * G : m2 * G };
  };

  VYDYVO.card({
    id: 'fz-04-004',
    title: 'Брусок і вантаж через блок',
    level: 3,
    tags: ['динаміка', 'закони Ньютона', 'натяг нитки', 'блок', 'тертя'],
    desc: 'Брусок m₁ лежить на столі, до нього прив’язана нитка, що йде через блок до вантажу m₂, який висить. Нитка нерозтяжна, тому обидва тіла мають одне прискорення за модулем, а натяг T однаковий по всій нитці. ' +
          'Для бруска: T − μm₁g = m₁a; для вантажу: m₂g − T = m₂a; звідси a = (m₂ − μm₁)g/(m₁ + m₂), T = m₁m₂(1 + μ)g/(m₁ + m₂); якщо m₂ ≤ μm₁, система залишається в спокої. ' +
          'Модель: нитка й блок невагомі, у блоці немає тертя, μ — один коефіцієнт тертя (спокою і ковзання вважаємо однаковими), g = 9,8 м/с².',
    formula: '<math display="block"><mi>a</mi><mo>=</mo><mfrac><mrow><mo>(</mo><msub><mi>m</mi><mn>2</mn></msub><mo>−</mo><mi>μ</mi><msub><mi>m</mi><mn>1</mn></msub><mo>)</mo><mi>g</mi></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></math>' +
             '<math display="block"><mi>T</mi><mo>=</mo><mfrac><mrow><msub><mi>m</mi><mn>1</mn></msub><msub><mi>m</mi><mn>2</mn></msub><mo>(</mo><mn>1</mn><mo>+</mo><mi>μ</mi><mo>)</mo><mi>g</mi></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></math>',
    vars: [
      ['m₁', 'маса бруска на столі', 'кг'],
      ['m₂', 'маса вантажу, що висить', 'кг'],
      ['μ', 'коефіцієнт тертя бруска об стіл', '—'],
      ['g', 'прискорення вільного падіння, 9,8', 'м/с²'],
      ['a', 'прискорення системи', 'м/с²'],
      ['T', 'натяг нитки', 'Н']
    ],
    params: [
      { key: 'm1', label: 'Маса бруска m₁', unit: 'кг', min: 1, max: 10, step: 1, def: 3 },
      { key: 'm2', label: 'Маса вантажу m₂', unit: 'кг', min: 1, max: 10, step: 1, def: 2 },
      { key: 'mu', label: 'Коефіцієнт тертя μ', unit: '', min: 0, max: 0.6, step: 0.05, def: 0.2 }
    ],
    anim: {
      view: [360, 356],
      setup(svg, lib) {
        const el = { lib, svg };
        el.table = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '3' }); el.table.set(20, 110, 240, 110);
        el.pul = st(lib.circle(svg, 14, ''), { fill: 'none', stroke: 'var(--muted)', strokeWidth: '2.5' }); el.pul.set(240, 106);
        el.s1 = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '1.5' });
        el.s2 = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '1.5' });
        el.b1 = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.b2 = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.l1 = lib.text(svg, 'm₁', 'label'); el.l2 = lib.text(svg, 'm₂', 'label');
        el.l1.el.style.fill = 'var(--text)'; el.l2.el.style.fill = 'var(--text)';
        el.aT = lib.arrow(svg, 'T', 'force'); el.af = lib.arrow(svg, 'f', 'force');
        el.aT2 = lib.arrow(svg, 'T', 'force'); el.aw = lib.arrow(svg, 'm₂g', 'force');
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, r = phys(p.m1, p.m2, p.mu);
        let d = 0;
        if (r.mov) { const tm = Math.sqrt(2 * DM / r.a), tc = tm + 0.8, tau = t % tc; d = Math.min(r.a * tau * tau / 2, DM); }
        const x0 = 60 + PXM * d, y2 = 140 + PXM * d;
        el.b1.set([[x0, 74], [x0 + 48, 74], [x0 + 48, 110], [x0, 110], [x0, 74]]);
        el.b2.set([[236, y2], [272, y2], [272, y2 + 36], [236, y2 + 36], [236, y2]]);
        el.s1.set(x0 + 48, 92, 240, 92); el.s2.set(254, 106, 254, y2);
        el.l1.set(x0 + 14, 98, 'm₁'); el.l2.set(246, y2 + 24, 'm₂');
        const k = 0.8;
        el.aT.set(x0 + 48, 92, k * r.T, 0); el.af.set(x0, 102, -k * r.f, 0);
        el.aT2.set(254, y2, 0, -k * r.T); el.aw.set(254, y2 + 36, 0, k * p.m2 * G);
        for (const q of [el.b1, el.b2, el.l1, el.l2, el.aT, el.af, el.aT2, el.aw]) svg.appendChild(q.el);
        el.r1.set(8, 316, r.mov ? `a = (m₂ − μm₁)g/(m₁ + m₂) = ${num(r.a, 2)} м/с²` : `m₂ ≤ μm₁: система в спокої, a = 0`);
        el.r2.set(8, 334, `натяг нитки T = ${num(r.T, 2)} Н  (m₂g = ${num(p.m2 * G, 2)} Н)`);
        el.r3.set(8, 352, `тертя f = ${num(r.f, 2)} Н  (${r.mov ? 'ковзання, μm₁g' : 'спокій, f = T'})`);
      }
    },
    example: p => {
      const r = phys(p.m1, p.m2, p.mu);
      return {
        given: `m₁ = ${fmt(p.m1)} кг; m₂ = ${fmt(p.m2)} кг; μ = ${fmt(p.mu)}; g = 9,8 м/с²`,
        steps: r.mov ? [
          `Рух є, бо m₂ = ${fmt(p.m2)} > μm₁ = ${fmt(p.mu * p.m1)}`,
          `a = (m₂ − μm₁)g/(m₁ + m₂) = (${fmt(p.m2)} − ${fmt(p.mu * p.m1)})·9,8/${fmt(p.m1 + p.m2)} = ${fmt(r.a)} м/с²`,
          `T = m₁(a + μg) = ${fmt(p.m1)}·(${fmt(r.a)} + ${fmt(p.mu * G)}) = ${fmt(r.T)} Н`
        ] : [
          `m₂ = ${fmt(p.m2)} ≤ μm₁ = ${fmt(p.mu * p.m1)}: тертя утримує брусок`,
          `a = 0; T = m₂g = ${fmt(r.T)} Н`
        ],
        answer: `a = ${fmt(r.a)} м/с²; T = ${fmt(r.T)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'm1', label: 'Маса бруска m₁', unit: 'кг', min: 0.001, max: 1000000, def: 3, from: 'm1' },
        { key: 'm2', label: 'Маса вантажу m₂', unit: 'кг', min: 0.001, max: 1000000, def: 2, from: 'm2' },
        { key: 'mu', label: 'Коефіцієнт тертя μ', unit: '', min: 0, max: 5, def: 0.2, from: 'mu' }
      ],
      calc: v => {
        const r = phys(v.m1, v.m2, v.mu);
        return {
          warn: r.mov ? '' : 'Тертя утримує брусок: m₂ ≤ μm₁, система не рухається; T = m₂g.',
          steps: r.mov ? [
            `Дано: m₁ = ${fmt(v.m1)} кг; m₂ = ${fmt(v.m2)} кг; μ = ${fmt(v.mu)}; g = 9,8 м/с²`,
            `Для бруска: T − μm₁g = m₁a; для вантажу: m₂g − T = m₂a`,
            `Додаємо рівняння: m₂g − μm₁g = (m₁ + m₂)a`,
            `a = (m₂ − μm₁)g/(m₁ + m₂) = ${fmt(r.a)} м/с²`,
            `T = m₁(a + μg) = ${fmt(r.T)} Н`
          ] : [
            `Дано: m₁ = ${fmt(v.m1)} кг; m₂ = ${fmt(v.m2)} кг; μ = ${fmt(v.mu)}`,
            `m₂ = ${fmt(v.m2)} ≤ μm₁ = ${fmt(v.mu * v.m1)}: рух не починається`,
            `a = 0; T = m₂g = ${fmt(r.T)} Н; сила тертя спокою f = T`
          ],
          result: `a = ${fmt(r.a)} м/с²; T = ${fmt(r.T)} Н`
        };
      },
      assumptions: [
        'Нитка невагома й нерозтяжна: прискорення тіл однакові за модулем, натяг однаковий по всій нитці [1].',
        'Блок невагомий, тертя в ньому немає [1].',
        'Коефіцієнт тертя спокою вважаємо рівним коефіцієнту ковзання (спрощення моделі).',
        'g = 9,8 м/с²; нитка натягнута (T > 0).'
      ],
      limits: [
        'Для μ = 0 формули збігаються з розв’язком без тертя: a = m₂g/(m₁ + m₂), T = m₁m₂g/(m₁ + m₂) [1].',
        'Масивний блок з тертям дає інший результат (натяги з двох боків різні).',
        'Нитка, що провисає або розтягується, потребує іншої моделі.'
      ],
      mistakes: [
        'Вважають T = m₂g: натяг менший за m₂g, поки вантаж прискорюється [1].',
        'Забувають урахувати тертя або беруть його для вантажу.',
        'Беруть різні прискорення для бруска й вантажу.',
        'Не перевіряють умову початку руху m₂ > μm₁.'
      ],
      refs: [
        { name: 'Без тертя (μ = 0)', value: 'a = m₂g/(m₁ + m₂)', src: 1 },
        { name: 'Натяг без тертя', value: 'T = m₁m₂g/(m₁ + m₂)', src: 1 },
        { name: 'Сила кінетичного тертя', value: 'f_k = μ_k·N', src: 2 }
      ]
    },
    quiz: [
      { q: 'm₁ = 3 кг, m₂ = 2 кг, μ = 0, g = 9,8. Яке прискорення?',
        options: ['3,92 м/с²', '1,96 м/с²', '9,8 м/с²', '5,88 м/с²'], right: 0,
        why: 'a = m₂g/(m₁ + m₂) = 2·9,8/5 = 3,92 м/с² [1].' },
      { q: 'Для тих самих даних знайдіть натяг нитки.',
        options: ['19,6 Н', '11,76 Н', '5,88 Н', '3,92 Н'], right: 1,
        why: 'T = m₁m₂g/(m₁ + m₂) = 3·2·9,8/5 = 11,76 Н [1].' },
      { q: 'Чому натяг у цій системі менший за m₂g = 19,6 Н?',
        options: ['Нитка легка', 'Вантаж прискорюється вниз, тому сила натягу менша за його вагу', 'Блок тремтить', 'Брусок важчий'], right: 1,
        why: 'Для вантажу m₂g − T = m₂a: оскільки a > 0, T < m₂g [1].' },
      { q: 'm₁ = 4 кг, m₂ = 2 кг, μ = 0,6. Чи рушить система?',
        options: ['Так', 'Ні, μm₁ = 2,4 > m₂ = 2', 'Так, бо m₂ > 0', 'Залежить від g'], right: 1,
        why: 'Умова руху m₂ > μm₁; тут 2 < 2,4, тож тертя утримує брусок.' },
      { q: 'm₁ = 3 кг, m₂ = 2 кг, μ = 0,5. Яке прискорення?',
        options: ['0,98 м/с²', '3,92 м/с²', '1,96 м/с²', '0'], right: 0,
        why: 'a = (2 − 0,5·3)·9,8/5 = 0,5·9,8/5 = 0,98 м/с².' }
    ],
    note: 'Рівняння Ньютона записують окремо для кожного тіла, а нитка пов’язує їх однаковим прискоренням і натягом. Тертя зменшує a і збільшує T порівняно з μ = 0 лише через доданок (1 + μ) у формулі натягу.',
    checked: '2026-12-19',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 6.1 «Solving Problems with Newton’s Laws», приклад 6.4 «Two Attached Blocks»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 6.1, приклад 6.4',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/6-1-solving-problems-with-newtons-laws',
      accessed: '2026-12-19'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 6.2 «Friction»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 6.2, рівняння 6.1–6.2',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/6-2-friction',
      accessed: '2026-12-19'
    }]
  });
})();
