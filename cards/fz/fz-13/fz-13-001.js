/* Картка fz-13-001. Модель: два точкові нерухомі заряди у вакуумі; F = k·|q₁q₂|/r², k = 8,99·10⁹ Н·м²/Кл²; заряди вводяться в мкКл. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const K = 8.99e9;
  const calc = (q1, q2, r) => {
    const F = K * Math.abs(q1 * q2) * 1e-12 / (r * r), s = Math.sign(q1 * q2);
    return { F, kind: s > 0 ? 'відштовхування' : s < 0 ? 'притягання' : 'взаємодії немає' };
  };

  VYDYVO.card({
    id: 'fz-13-001',
    title: 'Закон Кулона',
    level: 2,
    tags: ['електростатика', 'закон Кулона', 'заряд', 'сила', 'взаємодія зарядів'],
    desc: 'Сила взаємодії двох точкових зарядів пропорційна добутку їх модулів і обернено пропорційна квадрату відстані. ' +
          'Однойменні заряди відштовхуються, різнойменні притягуються. Картка показує вектори сил (модель: точкові нерухомі заряди у вакуумі).',
    formula: '<math display="block"><mi>F</mi><mo>=</mo><mi>k</mi><mfrac><mrow><mo>|</mo><msub><mi>q</mi><mn>1</mn></msub><msub><mi>q</mi><mn>2</mn></msub><mo>|</mo></mrow><msup><mi>r</mi><mn>2</mn></msup></mfrac><mo>,</mo><mspace width="1em"/><mi>k</mi><mo>=</mo><mfrac><mn>1</mn><mrow><mn>4</mn><mi>π</mi><msub><mi>ε</mi><mn>0</mn></msub></mrow></mfrac></math>',
    vars: [
      ['F', 'модуль сили взаємодії', 'Н'],
      ['q₁, q₂', 'заряди', 'Кл'],
      ['r', 'відстань між зарядами', 'м'],
      ['k', 'стала Кулона, 8,99·10⁹', 'Н·м²/Кл²']
    ],
    params: [
      { key: 'q1', label: 'Заряд q₁', unit: 'мкКл', min: -5, max: 5, step: 0.5, def: 2 },
      { key: 'q2', label: 'Заряд q₂', unit: 'мкКл', min: -5, max: 5, step: 0.5, def: -3 },
      { key: 'r', label: 'Відстань r', unit: 'м', min: 0.1, max: 1, step: 0.05, def: 0.3 }
    ],
    anim: {
      view: [360, 250],
      setup(svg, lib) {
        const el = { lib, svg };
        el.d = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeDasharray: '4 4' });
        el.a = lib.circle(svg, 14, 'bob'); el.b = lib.circle(svg, 14, 'bob');
        el.sa = lib.text(svg, '', 'label'); el.sb = lib.text(svg, '', 'label');
        el.fa = lib.arrow(svg, 'F', 'velocity'); el.fb = lib.arrow(svg, 'F', 'velocity');
        el.r1 = info(lib, svg, 196); el.r2 = info(lib, svg, 214); el.r3 = info(lib, svg, 232);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.q1, p.q2, p.r), half = 30 + 80 * p.r, xa = 180 - half, xb = 180 + half, Y = 100;
        el.d.set(xa, Y, xb, Y); el.a.set(xa, Y); el.b.set(xb, Y);
        const paint = (o, q) => { o.el.style.fill = q > 0 ? 'var(--v-force)' : q < 0 ? 'var(--accent)' : 'var(--muted)'; };
        paint(el.a, p.q1); paint(el.b, p.q2);
        const sg = q => q > 0 ? '+' : q < 0 ? '−' : '0';
        el.sa.set(xa - 4, Y - 24, sg(p.q1)); el.sb.set(xb - 4, Y - 24, sg(p.q2));
        const len = c.F > 0 ? Math.min(70, 8 + 14 * Math.log10(1 + c.F * 100)) * (1 + 0.04 * Math.sin(4 * t)) : 0;
        const dir = p.q1 * p.q2 > 0 ? 1 : -1;
        el.fa.set(xa, Y + 30, -dir * len, 0); el.fb.set(xb, Y + 30, dir * len, 0);
        el.fa.el.style.display = el.fb.el.style.display = len ? '' : 'none';
        el.r1.set(8, 196, `F = k|q₁q₂|/r² = ${sci(c.F)} Н`);
        el.r2.set(8, 214, c.kind);
        el.r3.set(8, 232, 'довжина стрілок умовна (логарифмічна)');
      }
    },
    example: p => {
      const c = calc(p.q1, p.q2, p.r);
      return {
        given: `q₁ = ${fmt(p.q1)} мкКл; q₂ = ${fmt(p.q2)} мкКл; r = ${fmt(p.r)} м`,
        steps: [
          `q₁ = ${fmt(p.q1)}·10⁻⁶ Кл; q₂ = ${fmt(p.q2)}·10⁻⁶ Кл`,
          `F = k·|q₁q₂|/r² = 8,99·10⁹·${fmt(Math.abs(p.q1 * p.q2))}·10⁻¹²/${fmt(p.r)}²`,
          `F = ${sci(c.F)} Н, ${c.kind}`
        ],
        answer: `F = ${sci(c.F)} Н; ${c.kind}`
      };
    },
    apply: {
      inputs: [
        { key: 'q1', label: 'Заряд q₁', unit: 'мкКл', min: -1000000, max: 1000000, def: 2, from: 'q1' },
        { key: 'q2', label: 'Заряд q₂', unit: 'мкКл', min: -1000000, max: 1000000, def: -3, from: 'q2' },
        { key: 'r', label: 'Відстань r', unit: 'м', min: 0.000001, max: 1000000, def: 0.3, from: 'r' }
      ],
      calc: v => {
        const c = calc(v.q1, v.q2, v.r);
        return {
          warn: '',
          steps: [
            `Дано: q₁ = ${fmt(v.q1)} мкКл; q₂ = ${fmt(v.q2)} мкКл; r = ${fmt(v.r)} м`,
            `F = k·|q₁q₂|/r² = ${sci(c.F)} Н`,
            `Характер за знаками зарядів: ${c.kind}`
          ],
          result: `F = ${sci(c.F)} Н; ${c.kind}`
        };
      },
      assumptions: [
        'F = |q₁q₂|/(4πε₀r²), k = 8,99·10⁹ Н·м²/Кл² [1].',
        'Однойменні заряди відштовхуються, різнойменні притягуються; сили напрямлені вздовж прямої, що з’єднує заряди, рівні й протилежні [1].'
      ],
      limits: [
        'Заряди точкові (розміри тіл значно менші за r).',
        'Заряди нерухомі.',
        'У діелектрику сила інша; картка розраховує для вакууму.'
      ],
      mistakes: [
        'Не переводять мкКл у Кл.',
        'Забувають піднести відстань до квадрата.',
        'Підставляють знаки зарядів у модуль сили замість визначення напряму окремо.'
      ],
      refs: [{ name: 'Стала Кулона', value: '8,99·10⁹ Н·м²/Кл²', src: 1 }]
    },
    quiz: [
      { q: 'Відстань збільшили вдвічі. Сила…', options: ['зменшиться вдвічі', 'зменшиться вчетверо', 'не зміниться'], right: 1, why: 'F обернено пропорційна r² [1].' },
      { q: 'Обидва заряди подвоїли. Сила…', options: ['зросте вдвічі', 'зросте вчетверо', 'зросте у 8 разів'], right: 1, why: 'F пропорційна |q₁q₂| [1].' },
      { q: 'Заряди +2 і −3 мкКл…', options: ['притягуються', 'відштовхуються'], right: 0, why: 'Знаки різні [1].' },
      { q: 'Яка сила більша: на менший заряд чи на більший?', options: ['На менший', 'На більший', 'Однакові'], right: 2, why: 'Третій закон Ньютона [1].' },
      { q: '1 мкКл дорівнює…', options: ['10⁻³ Кл', '10⁻⁶ Кл', '10⁻⁹ Кл'], right: 1, why: 'Префікс мікро означає 10⁻⁶.' }
    ],
    note: 'Стрілки на обох зарядах завжди однакової довжини.',
    related: ['fz-13-002'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 5.3 «Coulomb’s Law»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 5.3, формула перед прикладом 5.1', url: 'https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law', accessed: '2026-12-23' }]
  });
})();
