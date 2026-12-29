/* Картка fz-13-106. Модель: провідник E = 0, σ = ε0·E0; діелектрична пластина E = E0/ε, σ = ε0·E0(1 − 1/ε). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };
  const sci = x => x !== 0 && (Math.abs(x) >= 1e5 || Math.abs(x) < 1e-3) ? x.toExponential(3).replace('.', ',').replace('e+', '·10^').replace('e-', '·10^−') : fmt(x);
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const E0C = 8.8541878188e-12;
  const solve = (mode, E0, eps) => mode === 0 ? { E: 0, s: E0C * E0 } : { E: E0 / eps, s: E0C * E0 * (1 - 1 / eps) };
  const steps = (mode, E0, eps) => { const q = solve(mode, E0, eps); return mode === 0
    ? ['провідник: усередині E = 0', `σ = ε₀E₀ = ${sci(q.s)} Кл/м²`]
    : [`E = E₀/ε = ${fmt(E0)}/${fmt(eps)} = ${sci(q.E)} В/м`, `σ = ε₀E₀(1 − 1/ε) = ${sci(q.s)} Кл/м²`]; };
  const answer = (mode, E0, eps) => { const q = solve(mode, E0, eps); return `E всередині = ${sci(q.E)} В/м; σ = ${sci(q.s)} Кл/м²`; };

  VYDYVO.card({
    id: 'fz-13-106',
    title: 'Провідники та діелектрики в полі',
    level: 3,
    tags: ['провідник', 'діелектрик', 'поляризація', 'клітка Фарадея', 'діелектрична проникність'],
    desc: 'У провіднику вільні заряди переходять на поверхню й повністю гасять поле всередині — так працює клітка Фарадея. У діелектрику заряди зв’язані: диполі лише повертаються й ослаблюють поле в ε разів. Межі: плоска геометрія, лінійний діелектрик.',
    formula: '<math display="block"><mtable><mtr><mtd><msub><mi>E</mi><mtext>пров</mtext></msub><mo>=</mo><mn>0</mn><mo>,</mo><mi>σ</mi><mo>=</mo><msub><mi>ε</mi><mn>0</mn></msub><msub><mi>E</mi><mn>0</mn></msub></mtd></mtr><mtr><mtd><msub><mi>E</mi><mtext>діел</mtext></msub><mo>=</mo><mfrac><msub><mi>E</mi><mn>0</mn></msub><mi>ε</mi></mfrac></mtd></mtr></mtable></math>',
    vars: [['E₀', 'зовнішнє поле', 'В/м'], ['E', 'поле всередині', 'В/м'], ['ε', 'відносна діелектрична проникність', ''], ['σ', 'поверхнева густина індукованого заряду', 'Кл/м²'], ['ε₀', 'електрична стала', 'Ф/м']],
    params: [
      { key: 'E', label: 'Зовнішнє поле E₀', unit: 'В/м', min: 100, max: 1000, step: 50, def: 500 },
      { key: 'e', label: 'Проникність ε', unit: '', min: 1, max: 80, step: 1, def: 5 },
      { key: 'm', label: 'Тіло: 1 провідник, 2 діелектрик', unit: '', min: 1, max: 2, step: 1, def: 1 }
    ],
    anim: {
      view: [360, 340],
      setup(svg, lib) {
        const el = { out: [], in: [], c: [], dp: [] };
        el.pl = ln(lib, svg, '#dc2626', 5); el.mi = ln(lib, svg, '#2563eb', 5);
        el.body = ln(lib, svg, 'var(--text)', 2, { fill: 'rgba(148,163,184,.2)' });
        for (let i = 0; i < 8; i++) el.out.push(lib.arrow(svg, '', 'velocity'));
        for (let i = 0; i < 4; i++) el.in.push(lib.arrow(svg, '', 'force'));
        for (let i = 0; i < 12; i++) { const q = info(lib, svg); q.el.style.fontSize = '18px'; el.c.push(q); }
        for (let i = 0; i < 12; i++) el.dp.push([ln(lib, svg, 'var(--muted)', 2), dot(lib, svg, 5, '#dc2626'), dot(lib, svg, 5, '#2563eb')]);
        cap(lib, svg, '+', 8, 24); cap(lib, svg, '−', 344, 24); cap(lib, svg, 'пластина', 150, 24);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const cond = p.m === 1, c = t % 8, g = Math.min(1, c / 4), L = p.E / 1000 * 56 + 8;
        el.pl.set([[12, 32], [12, 248]]); el.mi.set([[348, 32], [348, 248]]);
        el.body.set([[105, 40], [255, 40], [255, 240], [105, 240], [105, 40]]);
        el.out.forEach((a, i) => a.set(i < 4 ? 26 : 270, 65 + (i % 4) * 50, L, 0));
        const inner = cond ? L * (1 - g) : L * (1 - g * (1 - 1 / p.e));
        el.in.forEach((a, i) => { a.el.style.display = inner > 2 ? '' : 'none'; a.set(180 - inner / 2, 65 + i * 50, Math.max(2, inner), 0); });
        el.c.forEach((q, i) => { const left = i < 6, y = 62 + (i % 6) * 33; q.el.style.display = cond ? '' : 'none'; q.el.style.fill = left ? '#2563eb' : '#dc2626'; const x0 = 180 + (left ? -8 : 8), x1 = left ? 108 : 242; q.set(x0 + (x1 - x0) * g, y, left ? '−' : '+'); });
        el.dp.forEach((d, i) => { const x = 130 + (i % 3) * 50, y = 70 + Math.floor(i / 3) * 46, a0 = ((i * 137) % 360) * Math.PI / 180, turn = g * (1 - 1 / p.e); let a = a0 > Math.PI ? a0 - 2 * Math.PI : a0; a *= (1 - turn); const dx = 13 * Math.cos(a), dy = 13 * Math.sin(a); d.forEach(o => o.el.style.display = cond ? 'none' : ''); d[0].set([[x - dx, y - dy], [x + dx, y + dy]]); d[1].set(x + dx, y + dy); d[2].set(x - dx, y - dy); });
        const q = solve(p.m - 1, p.E, p.e);
        el.r1.set(8, 280, cond ? 'провідник: заряди гасять поле всередині' : `діелектрик: поле ослаблене в ε = ${fmt(p.e)} разів`);
        el.r2.set(8, 304, `E всередині = ${fmt(+q.E.toFixed(1))} В/м`);
        el.r3.set(8, 328, `σ = ${sci(q.s)} Кл/м²`);
      }
    },
    example: p => ({ given: `E₀ = ${fmt(p.E)} В/м; ${p.m === 1 ? 'провідник' : 'діелектрик, ε = ' + fmt(p.e)}`, steps: steps(p.m - 1, p.E, p.e), answer: answer(p.m - 1, p.E, p.e) }),
    apply: {
      inputs: [
        { key: 'mode', label: 'Тіло', options: ['провідник', 'діелектрична пластина'], def: 1 },
        { key: 'E', label: 'Зовнішнє поле E₀', unit: 'В/м', min: 0, max: 1e+12, def: 500, from: 'E' },
        { key: 'eps', label: 'Проникність ε', unit: '', min: 1, max: 1e+5, def: 5, when: { mode: 1 } }
      ],
      calc: v => ({ warn: '', steps: [`Дано: E₀ = ${fmt(v.E)} В/м${v.mode === 1 ? '; ε = ' + fmt(v.eps) : ''}`, ...steps(v.mode, v.E, v.eps || 1)], result: answer(v.mode, v.E, v.eps || 1) }),
      assumptions: ['У провіднику в рівновазі E = 0, біля поверхні E = σ/ε₀ (рівняння 6.13, 6.14) [1].', 'У діелектрику E = E₀/κ, поле індукованих зарядів Eᵢ = (1/κ − 1)E₀ (рівняння 8.14, 8.15) [2], тут ε = κ.', 'σ = ε₀|Eᵢ| = ε₀E₀(1 − 1/ε) — виведено з рівняння 8.15 [2].', 'ε₀ = 8,8541878188·10⁻¹² Ф/м [3].'],
      limits: ['Плоска нескінченна пластина перпендикулярно до поля.', 'Лінійний діелектрик; пробій не враховано.', 'Швидкість перерозподілу зарядів в анімації сповільнена.'],
      mistakes: ['Вважають, що діелектрик повністю екранує поле.', 'Плутають вільні та зв’язані заряди.'],
      refs: [{ name: 'Вода', value: 'κ = 80', src: 2 }, { name: 'Скло', value: 'κ = 4…6', src: 2 }]
    },
    quiz: [
      { q: 'Поле всередині провідника в рівновазі…', options: ['дорівнює E₀', 'дорівнює нулю'], right: 1, why: '[1].' },
      { q: 'ε = 4, E₀ = 200 В/м. Поле в пластині…', options: ['50 В/м', '800 В/м'], right: 0, why: 'E = E₀/ε.' },
      { q: 'Клітка Фарадея захищає завдяки…', options: ['вільним зарядам', 'диполям'], right: 0, why: 'Заряди металу гасять поле.' },
      { q: 'У діелектрику в полі диполі…', options: ['повертаються вздовж поля', 'вилітають із тіла'], right: 0, why: '[2].' },
      { q: 'ε = 1. Індукований заряд…', options: ['нульовий', 'максимальний'], right: 0, why: '1 − 1/1 = 0.' }
    ],
    related: ['fz-13-001', 'fz-13-105'],
    checked: '2026-12-28',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 6.4 «Conductors in Electrostatic Equilibrium»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 6.13, 6.14', url: 'https://openstax.org/books/university-physics-volume-2/pages/6-4-conductors-in-electrostatic-equilibrium', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 8.5 «Molecular Model of a Dielectric»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 8.14, 8.15, таблиця 8.1', url: 'https://openstax.org/books/university-physics-volume-2/pages/8-5-molecular-model-of-a-dielectric', accessed: '2026-12-27' }, { author: 'NIST', title: 'CODATA Recommended Values of the Fundamental Physical Constants: 2022', publisher: 'National Institute of Standards and Technology', pages: 'Wall chart: electric constant', url: 'https://physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-28' }]
  });
})();
