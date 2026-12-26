/* Картка fz-19-002. Модель: плоска межа двох прозорих середовищ; закон Снелла. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;

  const calc = (n1, n2, a) => { const s = n1 * Math.sin(rad(a)) / n2, tir = s > 1 + 1e-12;
    return { s, tir, b: tir ? null : deg(Math.asin(Math.min(s, 1))), c: n1 > n2 ? deg(Math.asin(n2 / n1)) : null }; };
  const steps = (n1, n2, a) => { const r = calc(n1, n2, a);
    return [`sin θ₂ = n₁·sin θ₁ / n₂ = ${fmt(r.s)}`, r.tir ? 'sin θ₂ > 1: повне внутрішнє відбиття' : `θ₂ = ${fmt(r.b)}°`,
      r.c === null ? 'n₁ ≤ n₂: граничного кута немає' : `θc = arcsin(n₂/n₁) = ${fmt(r.c)}°`]; };
  const answer = (n1, n2, a) => { const r = calc(n1, n2, a); return (r.tir ? `повне внутрішнє відбиття, θ = ${fmt(a)}°` : `θ₂ = ${fmt(r.b)}°`) + (r.c === null ? '' : `; θc = ${fmt(r.c)}°`); };

  VYDYVO.card({
    id: 'fz-19-002',
    title: 'Заломлення та повне внутрішнє відбиття',
    level: 3,
    tags: ['заломлення', 'закон Снелла', 'показник заломлення', 'граничний кут', 'оптика'],
    desc: 'На межі двох середовищ промінь змінює напрямок за законом Снелла. Якщо світло йде в середовище з меншим показником заломлення і кут падіння більший за граничний, воно повністю відбивається.',
    formula: '<math display="block"><msub><mi>n</mi><mn>1</mn></msub><mi>sin</mi><msub><mi>θ</mi><mn>1</mn></msub><mo>=</mo><msub><mi>n</mi><mn>2</mn></msub><mi>sin</mi><msub><mi>θ</mi><mn>2</mn></msub><mo>,</mo><mspace width="1em"/><mi>sin</mi><msub><mi>θ</mi><mi>c</mi></msub><mo>=</mo><mfrac><msub><mi>n</mi><mn>2</mn></msub><msub><mi>n</mi><mn>1</mn></msub></mfrac></math>',
    vars: [['n₁, n₂', 'показники заломлення першого та другого середовищ', '—'], ['θ₁', 'кут падіння', '°'], ['θ₂', 'кут заломлення', '°'], ['θc', 'граничний кут (лише при n₁ > n₂)', '°']],
    params: [
      { key: 'a', label: 'Кут падіння θ₁', unit: '°', min: 0, max: 89, step: 1, def: 30 },
      { key: 'n1', label: 'n₁ (верхнє)', unit: '', min: 1, max: 2.42, step: 0.001, def: 1.333 },
      { key: 'n2', label: 'n₂ (нижнє)', unit: '', min: 1, max: 2.42, step: 0.001, def: 1 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { top: ln(lib, svg, 130, { stroke: '#38bdf8' }), bot: ln(lib, svg, 130, { stroke: '#38bdf8' }), m: ln(lib, svg, 2), n: ln(lib, svg, 1, { strokeDasharray: '6 5' }),
          i: ln(lib, svg, 3, { stroke: '#f59e0b' }), r: ln(lib, svg, 3, { stroke: '#f59e0b' }), q: ln(lib, svg, 3, { stroke: '#ef4444' }) };
        el.d = []; for (let k = 0; k < 12; k++) el.d.push(dot(lib, svg, 4, '#f59e0b'));
        el.t1 = info(lib, svg); el.t2 = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const r = calc(p.n1, p.n2, p.a), a = rad(p.a), O = [180, 135], L = 112;
        el.top.set([[0, 70], [360, 70]]); el.bot.set([[0, 200], [360, 200]]);
        el.top.el.style.opacity = String(0.04 + 0.18 * (p.n1 - 1)); el.bot.el.style.opacity = String(0.04 + 0.18 * (p.n2 - 1));
        el.m.set([[0, 135], [360, 135]]); el.n.set([[180, 20], [180, 250]]);
        const A = [180 - L * Math.sin(a), 135 - L * Math.cos(a)], R = [180 + L * Math.sin(a), 135 - L * Math.cos(a)];
        const Q = r.tir ? O : [180 + L * Math.sin(rad(r.b)), 135 + L * Math.cos(rad(r.b))];
        el.i.set([A, O]); el.r.set([O, R]); el.r.el.style.opacity = r.tir ? '1' : '0.25';
        el.q.set(r.tir ? [] : [O, Q]);
        el.d.forEach((d, k) => {
          const set = Math.floor(k / 4), u = (k % 4) / 4;
          const n = set === 2 ? p.n2 : p.n1, f = (u + t * 0.6 / n) % 1;
          const from = set === 0 ? A : O, to = set === 0 ? O : set === 1 ? R : Q;
          d.set(from[0] + (to[0] - from[0]) * f, from[1] + (to[1] - from[1]) * f);
          d.el.style.fill = set === 2 ? '#ef4444' : '#f59e0b';
          d.el.style.opacity = set === 2 && r.tir ? '0' : set === 1 && !r.tir ? '0.25' : '1';
        });
        el.t1.set(8, 24, `n₁ = ${fmt(p.n1)}`); el.t2.set(8, 244, `n₂ = ${fmt(p.n2)}`);
        el.r1.set(8, 270, r.tir ? 'повне внутрішнє відбиття' : `θ₂ = ${fmt(r.b)}°`);
        el.r2.set(8, 290, r.c === null ? 'граничного кута немає (n₁ ≤ n₂)' : `граничний кут θc = ${fmt(r.c)}°`);
      }
    },
    example: p => ({ given: `n₁ = ${fmt(p.n1)}; n₂ = ${fmt(p.n2)}; θ₁ = ${fmt(p.a)}°`, steps: steps(p.n1, p.n2, p.a), answer: answer(p.n1, p.n2, p.a) }),
    apply: {
      inputs: [
        { key: 'n1', label: 'Показник n₁', unit: '', min: 1, max: 10, def: 1.333, from: 'n1' },
        { key: 'n2', label: 'Показник n₂', unit: '', min: 1, max: 10, def: 1, from: 'n2' },
        { key: 'a', label: 'Кут падіння θ₁', unit: '°', min: 0, max: 90, def: 30, from: 'a' }
      ],
      calc: v => ({ warn: '', steps: [`Дано: n₁ = ${fmt(v.n1)}; n₂ = ${fmt(v.n2)}; θ₁ = ${fmt(v.a)}°`, ...steps(v.n1, v.n2, v.a)], result: answer(v.n1, v.n2, v.a) }),
      assumptions: ['n₁ sin θ₁ = n₂ sin θ₂, кути від нормалі [1].', 'Значення n наведені для світла з λ = 589 нм [2].', 'Повітря прийнято n = 1,00 (у таблиці 1,000293 при 0 °C, 1 атм) [2].', 'Початковий кут 30° — приклад 1.2 [1].'],
      limits: ['Залежність n від довжини хвилі не враховано.', 'Частку відбитої енергії не розраховано: яскравість променів умовна.', 'Межі повзунків умовні.'],
      mistakes: ['Відлічують кути від межі, а не від нормалі.', 'Шукають граничний кут при переході в оптично густіше середовище.'],
      refs: [{ name: 'n води (20 °C)', value: '1,333', src: 2 }, { name: 'n крону / флінту', value: '1,52 / 1,66', src: 2 }, { name: 'n алмазу', value: '2,419', src: 2 }, { name: 'θc вода–повітря', value: '48,6°', src: 3 }, { name: 'θc алмаз–повітря', value: '24,4°', src: 3 }]
    },
    quiz: [
      { q: 'Повне внутрішнє відбиття можливе, коли…', options: ['n₁ < n₂', 'n₁ > n₂', 'n₁ = n₂'], right: 1, why: 'Формула θc задана для n₁ > n₂ [3].' },
      { q: 'Світло з повітря у воду. Кут заломлення…', options: ['менший за кут падіння', 'більший за кут падіння', 'такий самий'], right: 0, why: 'n₂ > n₁, тому sin θ₂ < sin θ₁ [1].' },
      { q: 'θ₁ = 0°. θ₂ = ?', options: ['90°', '0°', 'θc'], right: 1, why: 'sin 0° = 0.' },
      { q: 'Граничний кут вода–повітря?', options: ['24,4°', '48,6°', '66,3°'], right: 1, why: 'Значення з розд. 1.4 [3].' },
      { q: 'θ₁ = 30°, з повітря в алмаз. θ₂ ≈ ?', options: ['22°', '11,9°', '30°'], right: 1, why: 'Приклад 1.3 [1].' }
    ],
    note: 'Плавно збільшуйте кут понад 48,6°: заломлений промінь зникне.',
    related: ['fz-19-001', 'fz-19-003'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 1.3 «Refraction»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 1.3; приклади 1.2, 1.3', url: 'https://openstax.org/books/university-physics-volume-3/pages/1-3-refraction', accessed: '2026-12-26' },
      { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 1.1 «The Propagation of Light»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Таблиця 1.1', url: 'https://openstax.org/books/university-physics-volume-3/pages/1-1-the-propagation-of-light', accessed: '2026-12-26' },
      { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 1.4 «Total Internal Reflection»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 1.4', url: 'https://openstax.org/books/university-physics-volume-3/pages/1-4-total-internal-reflection', accessed: '2026-12-26' }]
  });
})();
