/* Картка fz-11-001. Модель: нерухома рідина сталої густини (нестислива); надлишковий гідростатичний тиск p = ρgh (без атмосферного); сила на горизонтальну площадку F = pS. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };

  const calc = (h, rho, g, S) => ({ p: rho * g * h, F: rho * g * h * S });

  VYDYVO.card({
    id: 'fz-11-001',
    title: 'Тиск і гідростатичний тиск',
    level: 1,
    tags: ['тиск', 'гідростатика', 'рідина', 'глибина', 'густина'],
    desc: 'Тиск є силою, що припадає на одиницю площі поверхні. У нерухомій рідині тиск зростає з глибиною, бо нижні шари утримують вагу верхніх. ' +
          'Картка показує датчик на глибині h (модель: нерухома нестислива рідина; обчислюється надлишковий тиск ρgh без атмосферного).',
    formula: '<math display="block"><mi>p</mi><mo>=</mo><mfrac><mi>F</mi><mi>S</mi></mfrac></math>' +
             '<math display="block"><msub><mi>p</mi><mtext>гідр</mtext></msub><mo>=</mo><mi>ρ</mi><mi>g</mi><mi>h</mi></math>',
    vars: [
      ['p', 'тиск', 'Па'],
      ['F', 'сила, перпендикулярна поверхні', 'Н'],
      ['S', 'площа', 'м²'],
      ['ρ', 'густина рідини', 'кг/м³'],
      ['g', 'прискорення вільного падіння', 'м/с²'],
      ['h', 'глибина від вільної поверхні', 'м']
    ],
    params: [
      { key: 'h', label: 'Глибина h', unit: 'м', min: 0, max: 10, step: 0.1, def: 3 },
      { key: 'rho', label: 'Густина рідини ρ', unit: 'кг/м³', min: 600, max: 13600, step: 20, def: 1000 },
      { key: 'g', label: 'Прискорення g', unit: 'м/с²', min: 1.6, max: 25, step: 0.01, def: 9.81 }
    ],
    anim: {
      view: [360, 310],
      setup(svg, lib) {
        const el = { lib, svg };
        el.w = lib.el(svg, 'rect'); lib.attr(el.w, { x: 40, y: 40, width: 200, height: 200 });
        el.w.style.fill = 'var(--accent)'; el.w.style.fillOpacity = '0.22';
        el.top = st(lib.line(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3' }); el.top.set(40, 40, 240, 40);
        for (let h = 0; h <= 10; h += 2) lib.text(svg, h + ' м', 'muted-label').set(8, 44 + h * 19);
        el.wire = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '1.5' });
        el.d = lib.circle(svg, 9, 'bob');
        el.arr = [];
        for (let i = 0; i < 4; i++) el.arr.push(lib.arrow(svg, '', 'velocity'));
        el.bg = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '14' }); el.bg.set(290, 40, 290, 240);
        el.bar = st(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '14' });
        lib.text(svg, 'тиск', 'muted-label').set(276, 30);
        el.r1 = info(lib, svg, 270); el.r2 = info(lib, svg, 288); el.r3 = info(lib, svg, 306);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.h, p.rho, p.g, 1), y = 40 + p.h * 19 + Math.sin(2 * t), x = 140;
        el.wire.set(x, 14, x, y); el.d.set(x, y);
        const len = c.p > 0 ? 6 + 34 * Math.sqrt(c.p / (13600 * 25 * 10)) : 0;
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach((u, i) => {
          el.arr[i].set(x - u[0] * (10 + len), y - u[1] * (10 + len), u[0] * len, u[1] * len);
          el.arr[i].el.style.display = len ? '' : 'none';
        });
        const pm = p.rho * p.g * 10;
        el.bar.set(290, 240, 290, 240 - 200 * (pm ? c.p / pm : 0));
        el.r1.set(8, 270, `p = ρgh = ${num(c.p, 0)} Па = ${num(c.p / 1000)} кПа`);
        el.r2.set(8, 288, `стовпчик: відносно тиску на глибині 10 м`);
        el.r3.set(8, 306, `на площадку 1 см²: F = pS = ${num(c.p * 1e-4)} Н`);
      }
    },
    example: p => {
      const c = calc(p.h, p.rho, p.g, 0.01);
      return {
        given: `h = ${fmt(p.h)} м; ρ = ${fmt(p.rho)} кг/м³; g = ${fmt(p.g)} м/с²; S = 0,01 м²`,
        steps: [
          `p = ρgh = ${fmt(p.rho)}·${fmt(p.g)}·${fmt(p.h)} = ${fmt(c.p)} Па`,
          `F = p·S = ${fmt(c.p)}·0,01 = ${fmt(c.F)} Н`
        ],
        answer: `p = ${fmt(c.p)} Па; F = ${fmt(c.F)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'h', label: 'Глибина h', unit: 'м', min: 0, max: 100000, def: 3, from: 'h' },
        { key: 'rho', label: 'Густина рідини ρ', unit: 'кг/м³', min: 1, max: 100000, def: 1000, from: 'rho' },
        { key: 'S', label: 'Площа S', unit: 'м²', min: 0, max: 1000000, def: 0.01 },
        { key: 'g', label: 'Прискорення g', unit: 'м/с²', min: 0, max: 1000, def: 9.81, from: 'g' }
      ],
      calc: v => {
        const c = calc(v.h, v.rho, v.g, v.S);
        return {
          warn: '',
          steps: [
            `Дано: h = ${fmt(v.h)} м; ρ = ${fmt(v.rho)} кг/м³; S = ${fmt(v.S)} м²; g = ${fmt(v.g)} м/с²`,
            `Гідростатичний тиск: p = ρgh = ${fmt(c.p)} Па`,
            `Сила на площу: F = pS = ${fmt(c.F)} Н`
          ],
          result: `p = ${fmt(c.p)} Па; F = ${fmt(c.F)} Н`
        };
      },
      assumptions: [
        'На глибині h у рідині сталої густини p = p₀ + ρgh, де p₀ тиск на поверхні [1].',
        'Картка показує лише доданок ρgh (надлишковий тиск).',
        'Рідина нерухома, тиск у точці однаковий у всіх напрямках [1].'
      ],
      limits: [
        'Густина вважається сталою; для газів на великих перепадах висот формула непридатна [1].',
        'Щоб отримати абсолютний тиск, додайте тиск на поверхні p₀.',
        'Для великої похилої чи вертикальної стінки тиск змінюється з глибиною, тому F = pS дає лише силу на горизонтальну площадку.'
      ],
      mistakes: [
        'Вважають, що тиск залежить від форми посудини чи кількості рідини: він залежить від глибини.',
        'Підставляють площу в см² без переведення в м².',
        'Забувають атмосферний тиск, коли потрібен абсолютний.'
      ],
      refs: [
        { name: 'Вода (20 °C)', value: 'ρ = 998,2 кг/м³', src: 1 },
        { name: 'Морська вода (0 °C)', value: 'ρ = 1030 кг/м³', src: 1 },
        { name: 'Ртуть', value: 'ρ = 13600 кг/м³', src: 1 },
        { name: 'Етиловий спирт', value: 'ρ = 806 кг/м³', src: 1 }
      ]
    },
    quiz: [
      { q: 'Глибину збільшили вдвічі. Гідростатичний тиск…', options: ['не зміниться', 'зросте вдвічі', 'зросте вчетверо'], right: 1, why: 'p = ρgh пропорційний h [1].' },
      { q: 'ρ = 1000 кг/м³, g = 9,81 м/с², h = 2 м. p = ?', options: ['1962 Па', '19620 Па', '196200 Па'], right: 1, why: '1000·9,81·2 = 19620 Па.' },
      { q: 'Дві посудини різної форми, рідина та глибина однакові. Тиск на дні…', options: ['однаковий', 'більший у ширшій', 'більший у вужчій'], right: 0, why: 'Тиск визначається ρ, g та h [1].' },
      { q: 'Одиниця тиску паскаль дорівнює…', options: ['Н·м', 'Н/м²', 'Н/м'], right: 1, why: 'p = F/S.' },
      { q: 'Та сама сила на меншій площі створює…', options: ['менший тиск', 'більший тиск', 'такий самий'], right: 1, why: 'p = F/S.' }
    ],
    note: 'Стрілки навколо датчика однакові: у точці рідини тиск діє в усіх напрямках.',
    related: ['fz-11-002', 'fz-11-003'],
    checked: '2026-12-22',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 14.1 «Fluids, Density, and Pressure»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 14.1, рівняння 14.4, таблиці 14.1–14.2', url: 'https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure', accessed: '2026-12-22' }]
  });
})();
