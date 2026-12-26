/* Картка fz-19-001. Модель: плоске гладке дзеркало; кути від нормалі; θr = θi. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;

  VYDYVO.card({
    id: 'fz-19-001',
    title: 'Закон відбиття',
    level: 1,
    tags: ['відбиття', 'дзеркало', 'кут падіння', 'нормаль', 'оптика'],
    desc: 'Кут відбиття дорівнює куту падіння. Кути відлічують від нормалі — перпендикуляра до поверхні в точці падіння променя.',
    formula: '<math display="block"><msub><mi>θ</mi><mi>r</mi></msub><mo>=</mo><msub><mi>θ</mi><mi>i</mi></msub></math>',
    vars: [['θᵢ', 'кут падіння', '°'], ['θᵣ', 'кут відбиття', '°']],
    params: [{ key: 'a', label: 'Кут падіння θ', unit: '°', min: 0, max: 89, step: 1, def: 30 }],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { m: ln(lib, svg, 5), n: ln(lib, svg, 1, { strokeDasharray: '6 5' }), i: ln(lib, svg, 3, { stroke: '#f59e0b' }), r: ln(lib, svg, 3, { stroke: '#38bdf8' }),
          a1: ln(lib, svg, 2), a2: ln(lib, svg, 2), h: [] };
        for (let k = 0; k < 12; k++) el.h.push(ln(lib, svg, 1));
        el.d = [0, 1, 2, 3].map(() => dot(lib, svg, 5, '#f59e0b'));
        el.t1 = info(lib, svg); el.t2 = info(lib, svg); el.t3 = info(lib, svg); el.r1 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const a = rad(p.a), O = [180, 230], L = 180, s = Math.sin(a), c = Math.cos(a);
        const A = [O[0] - L * s, O[1] - L * c], B = [O[0] + L * s, O[1] - L * c];
        el.m.set([[20, 232], [340, 232]]); el.n.set([O, [180, 30]]);
        el.h.forEach((h, k) => h.set([[30 + 27 * k, 235], [20 + 27 * k, 247]]));
        el.i.set([A, O]); el.r.set([O, B]);
        const arc = sg => { const q = []; for (let k = 0; k <= 16; k++) q.push([180 + sg * 46 * Math.sin(a * k / 16), 230 - 46 * Math.cos(a * k / 16)]); return q; };
        el.a1.set(arc(-1)); el.a2.set(arc(1));
        el.d.forEach((d, k) => { const u = (t * 0.45 + k / 4) % 1; const q = u < 0.5 ? [A[0] + (O[0] - A[0]) * u * 2, A[1] + (O[1] - A[1]) * u * 2] : [O[0] + (B[0] - O[0]) * (u - 0.5) * 2, O[1] + (B[1] - O[1]) * (u - 0.5) * 2];
          d.set(q[0], q[1]); d.el.style.fill = u < 0.5 ? '#f59e0b' : '#38bdf8'; });
        el.t1.set(100, 205, `θᵢ = ${fmt(p.a)}°`); el.t2.set(215, 205, `θᵣ = ${fmt(p.a)}°`); el.t3.set(186, 38, 'нормаль');
        el.r1.set(8, 280, `кут між променями 2θ = ${fmt(2 * p.a)}°`);
      }
    },
    example: p => ({ given: `θᵢ = ${fmt(p.a)}°`, steps: [`θᵣ = θᵢ = ${fmt(p.a)}°`, `кут між променями: θᵢ + θᵣ = ${fmt(2 * p.a)}°`], answer: `θᵣ = ${fmt(p.a)}°; між променями ${fmt(2 * p.a)}°` }),
    apply: {
      inputs: [{ key: 'a', label: 'Кут падіння θᵢ', unit: '°', min: 0, max: 90, def: 30, from: 'a' }],
      calc: v => ({ warn: '', steps: [`Дано: θᵢ = ${fmt(v.a)}°`, `θᵣ = θᵢ = ${fmt(v.a)}°`, `кут між променями = 2θᵢ = ${fmt(2 * v.a)}°`], result: `θᵣ = ${fmt(v.a)}°; між променями ${fmt(2 * v.a)}°` }),
      assumptions: ['Поверхня гладка порівняно з довжиною хвилі [1].', 'Кути відлічуються від нормалі [1].', 'Початкові 30° — значення з прикладу 1.2 про заломлення [2].'],
      limits: ['Шорстка поверхня розсіює світло в різні боки [1].', 'Яскравість і швидкість точок на рисунку умовні.'],
      mistakes: ['Відлічують кут від поверхні дзеркала, а не від нормалі.', 'Кут між падаючим і відбитим променями плутають із кутом відбиття.']
    },
    quiz: [
      { q: 'θᵢ = 25°. θᵣ = ?', options: ['65°', '25°', '50°'], right: 1, why: 'θᵣ = θᵢ [1].' },
      { q: 'θᵢ = 40°. Кут між променями?', options: ['40°', '80°', '100°'], right: 1, why: '2·40° = 80°.' },
      { q: 'Від чого відлічують кут падіння?', options: ['від поверхні', 'від нормалі', 'від горизонту'], right: 1, why: 'Від перпендикуляра до поверхні [1].' },
      { q: 'Промінь падає вздовж нормалі. θᵣ = ?', options: ['90°', '0°', '45°'], right: 1, why: 'θᵣ = θᵢ = 0°.' },
      { q: 'Два взаємно перпендикулярні дзеркала повертають промінь…', options: ['паралельно назад', 'під кутом 45°', 'не повертають'], right: 0, why: 'Кутовий відбивач [1].' }
    ],
    note: 'Поставте θ = 45°: промені стануть взаємно перпендикулярними.',
    related: ['fz-19-002'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 1.2 «The Law of Reflection»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 1.2', url: 'https://openstax.org/books/university-physics-volume-3/pages/1-2-the-law-of-reflection', accessed: '2026-12-26' },
      { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 1.3 «Refraction»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 1.3; приклади 1.2, 1.3', url: 'https://openstax.org/books/university-physics-volume-3/pages/1-3-refraction', accessed: '2026-12-26' }]
  });
})();
