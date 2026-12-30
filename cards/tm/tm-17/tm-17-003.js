/* Картка tm-17-003. Однакові маси, крайні пружини k, середня k_зв, без тертя; відхилена лише перша маса, v0 = 0. Швидку анімацію сповільнено. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const fill = (el, f, s, op) => { el.el.style.fill = f; if (s) { el.el.style.stroke = s; el.el.style.strokeWidth = '2'; } if (op !== undefined) el.el.style.opacity = op; return el; };
  const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  const zig = (x1, x2, y) => { const n = 10, a = x1 + 4, b = x2 - 4; return [[x1, y], [a, y], ...Array.from({ length: n }, (_, i) => [a + (b - a) * (i + 0.5) / n, y + (i % 2 ? 8 : -8)]), [b, y], [x2, y]]; };
  const solve = (m, k, kc) => { const w1 = Math.sqrt(k / m), w2 = Math.sqrt((k + 2 * kc) / m); return { w1, w2, dw: w2 - w1 }; };
  VYDYVO.card({
    id: 'tm-17-003',
    title: 'Зв’язані коливання двох мас',
    level: 4,
    tags: ['зв’язані коливання', 'нормальні моди', 'биття', 'два ступені вільності'],
    desc: 'Дві однакові маси, з’єднані пружиною, мають дві нормальні моди: синфазну, коли середня пружина не деформується, та протифазну з вищою частотою. ' +
          'Якщо відхилити лише одну масу, обидві моди накладаються, й енергія переходить від однієї маси до іншої — виникають биття. ' +
          'Модель: дві маси на трьох пружинах.',
    formula: '<math display="block"><msub><mi>ω</mi><mn>1</mn></msub><mo>=</mo><msqrt><mfrac><mi>k</mi><mi>m</mi></mfrac></msqrt><mo>,</mo><mspace width="0.6em"/><msub><mi>ω</mi><mn>2</mn></msub><mo>=</mo><msqrt><mfrac><mrow><mi>k</mi><mo>+</mo><mn>2</mn><msub><mi>k</mi><mi>зв</mi></msub></mrow><mi>m</mi></mfrac></msqrt><mo>,</mo><mspace width="0.6em"/><mi>Δ</mi><mi>ω</mi><mo>=</mo><msub><mi>ω</mi><mn>2</mn></msub><mo>−</mo><msub><mi>ω</mi><mn>1</mn></msub></math>',
    vars: [['ω₁, ω₂', 'частоти нормальних мод', 'рад/с'], ['Δω', 'частота биттів', 'рад/с'], ['m', 'маса кожного вантажу', 'кг'], ['k', 'жорсткість крайніх пружин', 'Н/м'], ['k_зв', 'жорсткість зв’язку', 'Н/м']],
    params: [
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.2, max: 3, step: 0.2, def: 1 },
      { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 5, max: 100, step: 5, def: 40 },
      { key: 'kc', label: 'Жорсткість зв’язку k_зв', unit: 'Н/м', min: 0, max: 30, step: 1, def: 5 },
      { key: 'x0', label: 'Відхилення першої маси', unit: 'м', min: 0.05, max: 0.2, step: 0.01, def: 0.12 }
    ],
    anim: {
      view: [360, 400],
      setup(svg, lib) {
        const el = {};
        el.wall = stroke(lib.path(svg, ''), 'var(--text)', '3');
        el.sp = [0, 1, 2].map((i) => stroke(lib.path(svg, ''), i === 1 ? 'var(--accent)' : 'var(--text)', '2'));
        el.b1 = fill(lib.path(svg, ''), 'var(--v-velocity)', 'var(--text)'); el.b2 = fill(lib.path(svg, ''), 'var(--v-force)', 'var(--text)');
        el.ax = [0, 1].map(() => stroke(lib.line(svg, ''), 'var(--muted)', '1'));
        el.g1 = stroke(lib.path(svg, ''), 'var(--v-velocity)', '2'); el.g2 = stroke(lib.path(svg, ''), 'var(--v-force)', '2');
        el.d1 = lib.circle(svg, 4, 'bob'); el.d2 = lib.circle(svg, 4, 'bob');
        lib.text(svg, 'x₁', 'muted-label').set(12, 160); lib.text(svg, 'x₂', 'muted-label').set(12, 260);
        el.r1 = label(lib, svg, 356); el.r2 = label(lib, svg, 374); el.r3 = label(lib, svg, 392);
        lib.text(svg, 'Перша маса — зелена, друга — червона', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.m, p.k, p.kc), P1 = 2 * Math.PI / k.w1, slow = Math.max(1, 1.5 / P1);
        const W = Math.min(Math.max(k.dw > 0 ? 2 * Math.PI / k.dw : 0, 4 * P1), 30 * P1);
        const u = (t / slow) % W;
        const x = s => [p.x0 / 2 * (Math.cos(k.w1 * s) + Math.cos(k.w2 * s)), p.x0 / 2 * (Math.cos(k.w1 * s) - Math.cos(k.w2 * s))];
        const [a, b] = x(u), X1 = 125 + a * 200, X2 = 235 + b * 200, y = 70;
        el.wall.set([[20, 40], [20, 95], [340, 95], [340, 40]]);
        el.sp[0].set(zig(20, X1 - 18, y)); el.sp[1].set(zig(X1 + 18, X2 - 18, y)); el.sp[2].set(zig(X2 + 18, 340, y));
        el.sp[1].el.style.opacity = p.kc > 0 ? 1 : 0.15;
        el.b1.set(rect(X1 - 18, 52, 36, 43)); el.b2.set(rect(X2 - 18, 52, 36, 43));
        el.ax[0].set(30, 180, 345, 180); el.ax[1].set(30, 280, 345, 280);
        const n = 600, P = (s, v, y0) => [30 + 310 * s / W, y0 - 42 * v / p.x0];
        el.g1.set(Array.from({ length: n + 1 }, (_, i) => P(W * i / n, x(W * i / n)[0], 180)));
        el.g2.set(Array.from({ length: n + 1 }, (_, i) => P(W * i / n, x(W * i / n)[1], 280)));
        el.d1.set(...P(u, a, 180)); el.d2.set(...P(u, b, 280));
        el.r1.set(8, 356, `ω₁ = ${num(k.w1)};  ω₂ = ${num(k.w2)} рад/с`);
        el.r2.set(8, 374, `Δω = ${num(k.dw)} рад/с` + (k.dw > 0 ? `; обмін за ${num(Math.PI / k.dw)} с` : '; обміну немає'));
        el.r3.set(8, 392, `t = ${num(u)} с` + (slow > 1 ? ' (сповільнено)' : ''));
      }
    },
    example: p => {
      const k = solve(p.m, p.k, p.kc);
      return {
        given: `m = ${num(p.m, 1)} кг; k = ${fmt(p.k)} Н/м; k_зв = ${fmt(p.kc)} Н/м`,
        steps: [`ω₁ = √(k/m) = ${num(k.w1)} рад/с`, `ω₂ = √((k + 2k_зв)/m) = ${num(k.w2)} рад/с`, `Δω = ω₂ − ω₁ = ${num(k.dw)} рад/с`],
        answer: `ω₁ ≈ ${num(k.w1)}; ω₂ ≈ ${num(k.w2)}; Δω ≈ ${num(k.dw)} рад/с`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.000001, max: 1000000000, def: 1, from: 'm' },
        { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 0.000001, max: 1000000000, def: 40, from: 'k' },
        { key: 'kc', label: 'Жорсткість зв’язку k_зв', unit: 'Н/м', min: 0, max: 1000000000, def: 5, from: 'kc' }
      ],
      calc: v => {
        const k = solve(v.m, v.k, v.kc);
        return {
          steps: [`Дано: m = ${fmt(v.m)} кг; k = ${fmt(v.k)} Н/м; k_зв = ${fmt(v.kc)} Н/м`, `ω₁ = ${num(k.w1)} рад/с`, `ω₂ = ${num(k.w2)} рад/с`, `Δω = ${num(k.dw)} рад/с`],
          result: `ω₁ = ${num(k.w1)} рад/с; ω₂ = ${num(k.w2)} рад/с; Δω = ${num(k.dw)} рад/с`
        };
      },
      assumptions: ['Маси однакові, крайні пружини однакові.', 'Тертя немає, пружини лінійні й невагомі.', 'В анімації v₀ = 0, відхилена лише перша маса.'],
      limits: ['Для різних мас чи крайніх пружин потрібне характеристичне рівняння в загальному вигляді.', 'Виразні биття бувають лише за слабкого зв’язку.'],
      mistakes: ['Забувають множник 2 перед k_зв.', 'Плутають частоту биттів із частотою моди.', 'Вважають, що кожна маса має власну окрему частоту.']
    },
    quiz: [
      { q: 'У синфазній моді середня пружина:', options: ['не деформується', 'розтягується найбільше', 'рветься', 'стискається вдвічі'], right: 0, why: 'Обидві маси зміщуються однаково [1].' },
      { q: 'Яка мода має вищу частоту?', options: ['Синфазна', 'Протифазна', 'Однакові', 'Жодна'], right: 1, why: 'Працюють усі пружини [1].' },
      { q: 'k_зв = 0. Друга маса (відхилено лише першу):', options: ['коливається так само', 'коливається в протифазі', 'лишається нерухомою', 'рухається рівномірно'], right: 2, why: 'Зв’язку немає.' },
      { q: 'Скільки нормальних мод у системи з двома ступенями вільності?', options: ['1', '3', '4', '2'], right: 3, why: 'За кількістю ступенів вільності [1].' },
      { q: 'Зв’язок послабили. Обмін енергією стає:', options: ['швидшим', 'повільнішим', 'таким самим', 'миттєвим'], right: 1, why: 'Δω зменшується.' }
    ],
    note: 'Ту саму модель використовують для гасників коливань і пояснення взаємодії атомів у ґратці.',
    related: ['tm-17-001', 'tm-17-002'],
    checked: '2026-12-30',
    sources: [{
      author: 'Ковальов О. С., Єзерська О. В., Майзеліс З. А., Чебанова Т. С.',
      title: 'Малі коливання. I. Лінійні коливання',
      publisher: 'Харків: ХНУ імені В. Н. Каразіна',
      year: 2016,
      pages: 'П. 2.1.1, с. 25–29 (два лінійні зв’язані осцилятори)',
      url: 'https://kaf-theor-phys.karazin.ua/Robochi%20programy/Kovalyov.%20Mali%20kolyvannya.%20I.%20Liniyni%20kolyvannya.pdf',
      accessed: '2026-12-30'
    }]
  });
})();
