/* Картка fz-11-002. Модель: ідеальний гідравлічний прес: без тертя, поршні на одному рівні, їх вагою нехтуємо, рідина нестислива; F₁/S₁ = F₂/S₂, S₁d₁ = S₂d₂. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };

  const calc = (S1, S2, F1) => ({ p: F1 / S1, F2: F1 * S2 / S1, k: S2 / S1 });

  VYDYVO.card({
    id: 'fz-11-002',
    title: 'Закон Паскаля: гідравлічний прес',
    level: 2,
    tags: ['тиск', 'закон Паскаля', 'гідравлічний прес', 'поршень', 'гідравліка'],
    desc: 'Зміна тиску в замкненій рідині передається без зменшення в усі її точки та на стінки посудини. ' +
          'Тому мала сила на малому поршні створює велику силу на великому, але великий поршень проходить менший шлях і виграшу в роботі немає. ' +
          'Картка показує ідеальний прес (модель: без тертя, поршні на одному рівні, вагою поршнів нехтуємо, рідина нестислива).',
    formula: '<math display="block"><mi>p</mi><mo>=</mo><mfrac><msub><mi>F</mi><mn>1</mn></msub><msub><mi>S</mi><mn>1</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>F</mi><mn>2</mn></msub><msub><mi>S</mi><mn>2</mn></msub></mfrac></math>' +
             '<math display="block"><msub><mi>S</mi><mn>1</mn></msub><msub><mi>d</mi><mn>1</mn></msub><mo>=</mo><msub><mi>S</mi><mn>2</mn></msub><msub><mi>d</mi><mn>2</mn></msub></math>',
    vars: [
      ['S₁, S₂', 'площі малого й великого поршнів', 'м²'],
      ['F₁, F₂', 'сили на поршнях', 'Н'],
      ['p', 'тиск у рідині від прикладеної сили', 'Па'],
      ['d₁, d₂', 'переміщення поршнів', 'м']
    ],
    params: [
      { key: 'S1', label: 'Площа малого поршня S₁', unit: 'м²', min: 0.001, max: 0.01, step: 0.001, def: 0.002 },
      { key: 'S2', label: 'Площа великого поршня S₂', unit: 'м²', min: 0.01, max: 0.1, step: 0.005, def: 0.02 },
      { key: 'F1', label: 'Сила F₁', unit: 'Н', min: 10, max: 500, step: 10, def: 100 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { lib, svg };
        const rect = (fill, op) => { const r = lib.el(svg, 'rect'); r.style.fill = fill; r.style.fillOpacity = op; return r; };
        el.pipe = rect('var(--accent)', '0.3'); el.c1 = rect('var(--accent)', '0.3'); el.c2 = rect('var(--accent)', '0.3');
        el.p1 = rect('var(--text)', '0.85'); el.p2 = rect('var(--text)', '0.85');
        el.a1 = lib.arrow(svg, 'F₁', 'velocity'); el.a2 = lib.arrow(svg, 'F₂', 'velocity');
        lib.text(svg, 'малий поршень', 'muted-label').set(30, 236);
        lib.text(svg, 'великий поршень', 'muted-label').set(220, 236);
        el.r1 = info(lib, svg, 262); el.r2 = info(lib, svg, 280); el.r3 = info(lib, svg, 298); el.r4 = info(lib, svg, 316);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.S1, p.S2, p.F1), at = (r, x, y, w, h) => el.lib.attr(r, { x, y, width: w, height: h });
        const w1 = 20 + 60 * Math.sqrt(p.S1 / 0.1), w2 = 20 + 110 * Math.sqrt(p.S2 / 0.1);
        const d1 = 70 * (1 - Math.cos(1.5 * t)) / 2, d2 = d1 * p.S1 / p.S2;
        const y1 = 70 + d1, y2 = 140 - d2;
        at(el.pipe, 70 + w1 / 2, 190, 200 - w1 / 2 - w2 / 2, 24);
        at(el.c1, 70 - w1 / 2, y1, w1, 214 - y1); at(el.c2, 270 - w2 / 2, y2, w2, 214 - y2);
        at(el.p1, 70 - w1 / 2, y1 - 10, w1, 10); at(el.p2, 270 - w2 / 2, y2 - 10, w2, 10);
        el.a1.set(70, y1 - 70, 0, 36);
        el.a2.set(270, y2 - 12, 0, -(36 + 20 * Math.min(c.k / 20, 1)));
        el.r1.set(8, 262, `p = F₁/S₁ = ${num(c.p / 1000)} кПа`);
        el.r2.set(8, 280, `F₂ = p·S₂ = ${num(c.F2, 0)} Н`);
        el.r3.set(8, 298, `виграш у силі S₂/S₁ = ${num(c.k, 1)}`);
        el.r4.set(8, 316, `d₂ = d₁·S₁/S₂ (менше у ${num(c.k, 1)} раза)`);
      }
    },
    example: p => {
      const c = calc(p.S1, p.S2, p.F1);
      return {
        given: `S₁ = ${fmt(p.S1)} м²; S₂ = ${fmt(p.S2)} м²; F₁ = ${fmt(p.F1)} Н`,
        steps: [
          `p = F₁/S₁ = ${fmt(p.F1)}/${fmt(p.S1)} = ${fmt(c.p)} Па`,
          `F₂ = p·S₂ = ${fmt(c.p)}·${fmt(p.S2)} = ${fmt(c.F2)} Н`,
          `Виграш у силі: S₂/S₁ = ${fmt(c.k)}`
        ],
        answer: `p = ${fmt(c.p)} Па; F₂ = ${fmt(c.F2)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'S1', label: 'Площа малого поршня S₁', unit: 'м²', min: 0.000001, max: 1000, def: 0.002, from: 'S1' },
        { key: 'S2', label: 'Площа великого поршня S₂', unit: 'м²', min: 0.000001, max: 1000, def: 0.02, from: 'S2' },
        { key: 'F1', label: 'Сила на малому поршні F₁', unit: 'Н', min: 0, max: 1000000000, def: 100, from: 'F1' }
      ],
      calc: v => {
        const c = calc(v.S1, v.S2, v.F1);
        return {
          warn: c.k < 1 ? 'S₂ < S₁: виграшу в силі немає, є виграш у переміщенні.' : '',
          steps: [
            `Дано: S₁ = ${fmt(v.S1)} м²; S₂ = ${fmt(v.S2)} м²; F₁ = ${fmt(v.F1)} Н`,
            `Тиск: p = F₁/S₁ = ${fmt(c.p)} Па`,
            `Сила на великому поршні: F₂ = F₁·S₂/S₁ = ${fmt(c.F2)} Н`,
            `Виграш у силі: S₂/S₁ = ${fmt(c.k)}`
          ],
          result: `p = ${fmt(c.p)} Па; F₂ = ${fmt(c.F2)} Н; виграш ${fmt(c.k)}`
        };
      },
      assumptions: [
        'Зміна тиску в замкненій рідині передається без зменшення [1].',
        'F₁/S₁ = F₂/S₂ за умови, що поршні на одній висоті й тертя незначне [1].',
        'Рідина нестислива, тому витіснений об’єм S₁d₁ дорівнює S₂d₂ [1].'
      ],
      limits: [
        'У реальному пресі тертя й ущільнення зменшують силу F₂.',
        'Різницю висот поршнів і їхню вагу не враховано.',
        'Прес не дає виграшу в роботі [1].'
      ],
      mistakes: [
        'Порівнюють діаметри замість площ: площа пропорційна квадрату діаметра.',
        'Вважають, що прес збільшує роботу.',
        'Плутають, на якому поршні більший шлях.'
      ],
      refs: [{ name: 'Рівність тисків', value: 'F₁/S₁ = F₂/S₂', src: 1 }]
    },
    quiz: [
      { q: 'S₂ у 10 разів більша за S₁. Сила F₂ порівняно з F₁…', options: ['така сама', 'у 10 разів більша', 'у 100 разів більша'], right: 1, why: 'F₂ = F₁·S₂/S₁ [1].' },
      { q: 'Діаметр великого поршня вдвічі більший. Виграш у силі…', options: ['2', '4', '8'], right: 1, why: 'Площа пропорційна квадрату діаметра.' },
      { q: 'Малий поршень пройшов 10 см, S₂/S₁ = 5. Великий пройде…', options: ['50 см', '10 см', '2 см'], right: 2, why: 'd₂ = d₁·S₁/S₂.' },
      { q: 'Чи дає ідеальний прес виграш у роботі?', options: ['Так', 'Ні'], right: 1, why: 'Робота на виході не більша за роботу на вході [1].' },
      { q: 'F₁ = 100 Н, S₁ = 0,002 м². Тиск дорівнює…', options: ['0,2 Па', '5000 Па', '50000 Па'], right: 2, why: '100/0,002 = 50000 Па.' }
    ],
    note: 'Великий поршень піднімається повільніше й на меншу висоту, ніж опускається малий.',
    related: ['fz-11-001', 'fz-11-003'],
    checked: '2026-12-22',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 14.3 «Pascal’s Principle and Hydraulics»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 14.3, рівняння 14.12, гідравлічний домкрат', url: 'https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics', accessed: '2026-12-22' }]
  });
})();
