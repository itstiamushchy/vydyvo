/* Картка fz-13-002. Модель: два точкові нерухомі заряди у вакуумі, E = E₁ + E₂, E_i = k·q_i/r_i², F = q₀E; k = 8,99·10⁹ Н·м²/Кл²; в анімації заряди на відстані 0,4 м. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const K = 8.99e9, D = 0.4, CX = 180, CY = 130, PX = 320;
  const field = (qs, x, y) => {
    let ex = 0, ey = 0;
    for (const c of qs) { const dx = x - c.x, dy = y - c.y, r = Math.hypot(dx, dy); if (r < 1e-6) continue; const e = K * c.q * 1e-6 / (r * r * r); ex += e * dx; ey += e * dy; }
    return [ex, ey];
  };
  const pair = (q1, q2, d) => [{ q: q1, x: -d / 2, y: 0 }, { q: q2, x: d / 2, y: 0 }];
  const lines = (qs) => {
    const out = [], first = qs.some(c => c.q > 0) ? 1 : -1;
    for (const c of [...qs].sort((a, b) => first * (b.q - a.q))) {
      const src = Math.sign(c.q);
      if (!src) continue;
      const n = Math.max(4, Math.round(Math.abs(c.q) * 3));
      for (let i = 0; i < n; i++) {
        const a = 2 * Math.PI * (i + 0.5) / n;
        let x = c.x + 0.03 * Math.cos(a), y = c.y + 0.03 * Math.sin(a);
        const pts = [[CX + PX * x, CY - PX * y]];
        let hit = false;
        for (let s = 0; s < 400; s++) {
          const [ex, ey] = field(qs, x, y), m = Math.hypot(ex, ey);
          if (!m) break;
          x += src * 0.006 * ex / m; y += src * 0.006 * ey / m;
          pts.push([CX + PX * x, CY - PX * y]);
          if (qs.some(o => o !== c && o.q && Math.hypot(x - o.x, y - o.y) < 0.025)) { hit = true; break; }
          if (Math.abs(x) > 0.58 || Math.abs(y) > 0.41) break;
        }
        if (src !== first && hit) continue;
        out.push(src > 0 ? pts : pts.reverse());
      }
    }
    return out;
  };

  VYDYVO.card({
    id: 'fz-13-002',
    title: 'Електричне поле й суперпозиція',
    level: 3,
    tags: ['електричне поле', 'напруженість', 'суперпозиція', 'силові лінії', 'пробний заряд'],
    desc: 'Напруженість поля кількох зарядів дорівнює векторній сумі напруженостей полів кожного з них. На пробний заряд q₀ поле діє силою q₀E. ' +
          'Картка показує силові лінії двох зарядів і вектор E у пробній точці (модель: точкові нерухомі заряди у вакуумі, в анімації відстань між ними 0,4 м).',
    formula: '<math display="block"><mover><mi>E</mi><mo>→</mo></mover><mo>=</mo><msub><mover><mi>E</mi><mo>→</mo></mover><mn>1</mn></msub><mo>+</mo><msub><mover><mi>E</mi><mo>→</mo></mover><mn>2</mn></msub><mo>,</mo><mspace width="1em"/><msub><mi>E</mi><mi>i</mi></msub><mo>=</mo><mi>k</mi><mfrac><mrow><mo>|</mo><msub><mi>q</mi><mi>i</mi></msub><mo>|</mo></mrow><msubsup><mi>r</mi><mi>i</mi><mn>2</mn></msubsup></mfrac></math>' +
             '<math display="block"><mover><mi>F</mi><mo>→</mo></mover><mo>=</mo><msub><mi>q</mi><mn>0</mn></msub><mover><mi>E</mi><mo>→</mo></mover></math>',
    vars: [
      ['E', 'напруженість поля', 'Н/Кл'],
      ['q₁, q₂', 'заряди джерела', 'Кл'],
      ['r₁, r₂', 'відстані від зарядів до точки', 'м'],
      ['d', 'відстань між зарядами', 'м'],
      ['q₀', 'пробний заряд', 'Кл'],
      ['F', 'сила на пробний заряд', 'Н']
    ],
    params: [
      { key: 'q1', label: 'Заряд q₁ (лівий)', unit: 'мкКл', min: -5, max: 5, step: 0.5, def: 2 },
      { key: 'q2', label: 'Заряд q₂ (правий)', unit: 'мкКл', min: -5, max: 5, step: 0.5, def: -2 },
      { key: 'x', label: 'Положення точки x', unit: 'м', min: -0.5, max: 0.5, step: 0.02, def: 0 },
      { key: 'y', label: 'Положення точки y', unit: 'м', min: -0.35, max: 0.35, step: 0.02, def: 0.2 }
    ],
    anim: {
      view: [360, 330],
      setup(svg, lib) {
        const el = { lib, svg, key: '', ln: [] };
        el.g = lib.el(svg, 'g');
        el.a = lib.circle(svg, 11, 'bob'); el.b = lib.circle(svg, 11, 'bob');
        el.pt = lib.circle(svg, 5, 'bob'); el.pt.el.style.fill = 'var(--text)';
        el.e = lib.arrow(svg, 'E', 'velocity');
        el.r1 = info(lib, svg, 288); el.r2 = info(lib, svg, 306); el.r3 = info(lib, svg, 324);
        return el;
      },
      frame(t, p, el) {
        const qs = pair(p.q1, p.q2, D), key = p.q1 + '|' + p.q2;
        if (key !== el.key) {
          el.key = key; el.g.textContent = '';
          el.ln = (p.q1 || p.q2) ? lines(qs).map(pts => {
            const o = el.lib.path(el.g, ''); st(o, { stroke: 'var(--accent)', strokeWidth: '1.3', fill: 'none', strokeDasharray: '10 4' }); o.set(pts); return o;
          }) : [];
        }
        el.ln.forEach(o => { o.el.style.strokeDashoffset = String(-(t * 18) % 14); });
        const paint = (o, q, x) => { o.set(CX + PX * x, CY); o.el.style.fill = q > 0 ? 'var(--v-force)' : q < 0 ? 'var(--accent)' : 'var(--muted)'; };
        paint(el.a, p.q1, -D / 2); paint(el.b, p.q2, D / 2);
        const at = qs.some(c => Math.hypot(p.x - c.x, p.y) < 0.005);
        const [ex, ey] = at ? [0, 0] : field(qs, p.x, p.y), E = Math.hypot(ex, ey), X = CX + PX * p.x, Y = CY - PX * p.y;
        el.pt.set(X, Y);
        const len = E ? Math.min(60, 12 * Math.log10(1 + E / 1000)) : 0;
        el.e.set(X, Y, E ? len * ex / E : 0, E ? -len * ey / E : 0);
        el.e.el.style.display = len ? '' : 'none';
        el.r1.set(8, 288, at ? 'точка збігається із зарядом: E не визначена' : `E = ${sci(E)} Н/Кл`);
        el.r2.set(8, 306, at ? '' : `Eₓ = ${sci(ex)}; E_y = ${sci(ey)} Н/Кл`);
        el.r3.set(8, 324, 'довжина стрілки E умовна (логарифмічна)');
      }
    },
    example: p => {
      const r1 = Math.hypot(p.x + D / 2, p.y), r2 = Math.hypot(p.x - D / 2, p.y);
      const given = `q₁ = ${fmt(p.q1)} мкКл; q₂ = ${fmt(p.q2)} мкКл; точка (${fmt(p.x)}; ${fmt(p.y)}) м; d = 0,4 м`;
      if (r1 < 0.005 || r2 < 0.005) return { given, steps: ['Точка збігається із зарядом: формула точкового заряду не застосовна.'], answer: 'E не визначена' };
      const [ex, ey] = field(pair(p.q1, p.q2, D), p.x, p.y), E = Math.hypot(ex, ey);
      return {
        given,
        steps: [
          `r₁ = ${fmt(r1)} м; r₂ = ${fmt(r2)} м`,
          `E₁ = k|q₁|/r₁² = ${sci(K * Math.abs(p.q1) * 1e-6 / r1 / r1)} Н/Кл`,
          `E₂ = k|q₂|/r₂² = ${sci(K * Math.abs(p.q2) * 1e-6 / r2 / r2)} Н/Кл`,
          `Векторна сума: Eₓ = ${sci(ex)}; E_y = ${sci(ey)} Н/Кл`
        ],
        answer: `E = ${sci(E)} Н/Кл`
      };
    },
    apply: {
      inputs: [
        { key: 'q1', label: 'Заряд q₁', unit: 'мкКл', min: -1000000, max: 1000000, def: 2, from: 'q1' },
        { key: 'q2', label: 'Заряд q₂', unit: 'мкКл', min: -1000000, max: 1000000, def: -2, from: 'q2' },
        { key: 'd', label: 'Відстань між зарядами d', unit: 'м', min: 0.000001, max: 1000000, def: 0.4 },
        { key: 'r1', label: 'Відстань від q₁ до точки r₁', unit: 'м', min: 0.000001, max: 1000000, def: 0.283 },
        { key: 'r2', label: 'Відстань від q₂ до точки r₂', unit: 'м', min: 0.000001, max: 1000000, def: 0.283 },
        { key: 'q0', label: 'Пробний заряд q₀', unit: 'мкКл', min: -1000000, max: 1000000, def: 0.001 }
      ],
      calc: v => {
        const head = `Дано: q₁ = ${fmt(v.q1)} мкКл; q₂ = ${fmt(v.q2)} мкКл; d = ${fmt(v.d)} м; r₁ = ${fmt(v.r1)} м; r₂ = ${fmt(v.r2)} м; q₀ = ${fmt(v.q0)} мкКл`;
        const tol = 1 + 1e-9;
        if (v.d > (v.r1 + v.r2) * tol || Math.abs(v.r1 - v.r2) > v.d * tol) return {
          warn: 'З відстаней d, r₁, r₂ не можна побудувати трикутник: перевірте дані.', steps: [head], result: 'точки з такими відстанями не існує'
        };
        const a = (v.r1 * v.r1 - v.r2 * v.r2 + v.d * v.d) / (2 * v.d), h = Math.sqrt(Math.max(0, v.r1 * v.r1 - a * a));
        const [ex, ey] = field(pair(v.q1, v.q2, v.d), a - v.d / 2, h), E = Math.hypot(ex, ey), F = Math.abs(v.q0) * 1e-6 * E;
        return {
          warn: '',
          steps: [
            head,
            `Вісь x від q₁ до q₂: x = (r₁² − r₂² + d²)/(2d) = ${fmt(a)} м; y = ${fmt(h)} м`,
            `Eₓ = ${sci(ex)} Н/Кл; E_y = ${sci(ey)} Н/Кл`,
            `E = √(Eₓ² + E_y²) = ${sci(E)} Н/Кл`,
            `F = |q₀|·E = ${sci(F)} Н`
          ],
          result: `E = ${sci(E)} Н/Кл; F = ${sci(F)} Н`
        };
      },
      assumptions: [
        'Поле точкового заряду E = kq/r², напрямлене від додатного заряду й до від’ємного [1].',
        'Поля кількох зарядів додаються векторно [1].',
        'Сила на пробний заряд F = q₀E [1].',
        'k = 8,99·10⁹ Н·м²/Кл² [2].'
      ],
      limits: [
        'Заряди точкові й нерухомі, середовище вакуум.',
        'Пробний заряд вважається настільки малим, що не зміщує заряди джерела.',
        'У розрахунку «Застосувати» точка береться по один бік від прямої q₁q₂; по інший бік знак E_y протилежний.',
        'Силові лінії побудовані чисельно для площини рисунка й лише ілюструють напрям поля.'
      ],
      mistakes: [
        'Додають модулі E₁ і E₂ без урахування напрямів.',
        'Підставляють знак заряду і двічі враховують напрям.',
        'Вважають, що поле залежить від пробного заряду.'
      ],
      refs: [
        { name: 'Суперпозиція', value: 'E = ΣEᵢ', src: 1 },
        { name: 'Стала Кулона', value: '8,99·10⁹ Н·м²/Кл²', src: 2 }
      ]
    },
    quiz: [
      { q: 'Два однакові додатні заряди. E посередині між ними…', options: ['нульова', 'подвоєна', 'нескінченна'], right: 0, why: 'Вектори рівні й протилежні [1].' },
      { q: 'Куди напрямлене поле додатного точкового заряду?', options: ['До заряду', 'Від заряду', 'По колу'], right: 1, why: 'Від додатного заряду [1].' },
      { q: 'Пробний заряд збільшили вдвічі. E в точці…', options: ['зросте вдвічі', 'не зміниться', 'зменшиться'], right: 1, why: 'Поле не залежить від пробного заряду [1].' },
      { q: 'Одиниця напруженості…', options: ['Н/Кл', 'Кл/Н', 'Н·Кл'], right: 0, why: 'E = F/q₀ [1].' },
      { q: 'Від’ємний пробний заряд у полі E зазнає сили…', options: ['за напрямом E', 'проти напряму E', 'перпендикулярно E'], right: 1, why: 'F = q₀E, q₀ < 0 [1].' }
    ],
    note: 'Там, де силові лінії густіші, поле сильніше.',
    related: ['fz-13-001'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 5.4 «Electric Field»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 5.4, рівняння 5.3–5.4', url: 'https://openstax.org/books/university-physics-volume-2/pages/5-4-electric-field', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 5.3 «Coulomb’s Law»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 5.3, стала Кулона', url: 'https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law', accessed: '2026-12-23' }]
  });
})();
