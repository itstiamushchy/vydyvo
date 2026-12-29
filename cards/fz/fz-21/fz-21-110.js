/* Картка fz-21-110. Модель: широкий бар’єр, T ≈ exp(−2a√(2m(U0−E))/ħ), E < U0. */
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
  const H = 6.62607015e-34, HB = 1.054571817e-34, C = 299792458, QE = 1.602176634e-19, ME = 9.1093837139e-31, KB = 1.380649e-23;
  const beta = (E, U, m) => Math.sqrt(2 * m * ME * (U - E) * QE) / HB;
  const T = (E, U, a, m) => Math.exp(-2 * a * 1e-9 * beta(E, U, m));
  const steps = (E, U, a, m) => E >= U ? ['E ≥ U₀: наближення тунелювання не застосовне'] : [`κ = √(2m(U₀ − E))/ħ = ${sci(beta(E, U, m))} м⁻¹`, `2aκ = ${fmt(2 * a * 1e-9 * beta(E, U, m))}`, `T ≈ e^(−2aκ) = ${sci(T(E, U, a, m))}`];
  const answer = (E, U, a, m) => E >= U ? 'модель лише для E < U₀' : `T ≈ ${sci(T(E, U, a, m))}`;

  VYDYVO.card({
    id: 'fz-21-110',
    title: 'Тунелювання крізь бар’єр',
    level: 4,
    tags: ['тунелювання', 'потенціальний бар’єр', 'тунельний мікроскоп', 'квантова фізика'],
    desc: 'Квантова частинка може пройти крізь бар’єр, навіть коли її енергія менша за його висоту: хвиля всередині бар’єра не зникає одразу, а спадає за експонентою. На цьому працює сканувальний тунельний мікроскоп. Межі: E < U₀, наближення для широкого бар’єра.',
    formula: '<math display="block"><mi>T</mi><mo>≈</mo><mi>exp</mi><mo>(</mo><mo>−</mo><mfrac><mrow><mn>2</mn><mi>a</mi><msqrt><mn>2</mn><mi>m</mi><mo>(</mo><msub><mi>U</mi><mn>0</mn></msub><mo>−</mo><mi>E</mi><mo>)</mo></msqrt></mrow><mi>ℏ</mi></mfrac><mo>)</mo></math>',
    vars: [['T', 'ймовірність проходження', ''], ['a', 'ширина бар’єра', 'м'], ['U₀', 'висота бар’єра', 'Дж'], ['E', 'енергія частинки', 'Дж'], ['m', 'маса частинки', 'кг']],
    params: [
      { key: 'E', label: 'Енергія частинки E', unit: 'еВ', min: 1, max: 9, step: 0.5, def: 4 },
      { key: 'U', label: 'Висота бар’єра U₀', unit: 'еВ', min: 2, max: 10, step: 0.5, def: 6 },
      { key: 'a', label: 'Ширина бар’єра a', unit: 'нм', min: 0.1, max: 1, step: 0.05, def: 0.3 }
    ],
    anim: {
      view: [360, 420],
      setup(svg, lib) {
        const el = {};
        el.bar = ln(lib, svg, 'var(--muted)', 1.5, { fill: 'rgba(148,163,184,.3)' }); el.ax = ln(lib, svg, 'var(--muted)', 1); el.w = ln(lib, svg, '#2563eb', 2.2);
        el.surf = ln(lib, svg, 'var(--text)', 2); el.tip = ln(lib, svg, 'var(--muted)', 2, { fill: 'rgba(148,163,184,.5)' }); el.e = dot(lib, svg, 3, '#f59e0b'); el.cur = ln(lib, svg, '#059669', 2);
        cap(lib, svg, 'хвиля біля бар’єра', 8, 18); cap(lib, svg, 'тунельний мікроскоп (схема)', 8, 230); cap(lib, svg, 'струм', 300, 250);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const x0 = 150, w = p.a * 120, x1 = x0 + w, low = p.E < p.U, k = low ? beta(p.E, p.U, 1) * 1e-9 : 0, amp = low ? Math.exp(-k * p.a) : 1, q = 0.06 * Math.sqrt(p.E);
        el.bar.set([[x0, 170], [x0, 170 - p.U * 13], [x1, 170 - p.U * 13], [x1, 170], [x0, 170]]); el.ax.set([[0, 110], [360, 110]]);
        const pts = []; for (let x = 0; x <= 360; x += 1.5) { let y; if (x < x0) y = Math.cos(q * (x - x0) - 4 * t) + (1 - amp) * 0.4 * Math.cos(-q * (x - x0) - 4 * t); else if (x < x1) { const d = (x - x0) / 120; y = (1 + (1 - amp) * 0.4) * Math.cos(4 * t) * Math.exp(-k * d); } else y = amp * (1 + (1 - amp) * 0.4) * Math.cos(q * (x - x1) - 4 * t); pts.push([x, 110 - 30 * y]); }
        el.w.set(pts);
        const gap = 10 + p.a * 60, cx = 60 + 150 * (0.5 - 0.5 * Math.cos(t * 0.8)), surfY = x => 340 - 14 * Math.max(0, Math.cos((x - 20) * Math.PI / 30));
        const s = []; for (let x = 20; x <= 250; x += 3) s.push([x, surfY(x)]); el.surf.set(s);
        const ty = 326 - gap; el.tip.set([[cx - 16, ty - 48], [cx + 16, ty - 48], [cx, ty], [cx - 16, ty - 48]]);
        const real = surfY(cx) - ty, I = x => Math.exp(-(surfY(x) - ty) / 14);
        el.e.set(cx, ty + ((t * 3) % 1) * real); el.e.el.style.opacity = String(Math.min(1, 0.1 + I(cx) * 2));
        const c = []; for (let i = 0; i <= 40; i++) { const x = Math.max(20, cx - 2 * (40 - i)); c.push([270 + i * 2, 340 - 80 * Math.min(1, I(x) * 1.6)]); } el.cur.set(c);
        el.r1.set(8, 376, low ? `T ≈ ${sci(T(p.E, p.U, p.a, 1))}` : 'E ≥ U₀: це вже не тунелювання');
        el.r2.set(8, 402, 'електрон; амплітуди якісні');
      }
    },
    example: p => ({ given: `електрон; E = ${fmt(p.E)} еВ; U₀ = ${fmt(p.U)} еВ; a = ${fmt(p.a)} нм`, steps: steps(p.E, p.U, p.a, 1), answer: answer(p.E, p.U, p.a, 1) }),
    apply: {
      inputs: [
        { key: 'E', label: 'Енергія частинки E', unit: 'еВ', min: 0, max: 1e+9, def: 4 },
        { key: 'U', label: 'Висота бар’єра U₀', unit: 'еВ', min: 0, max: 1e+9, def: 6 },
        { key: 'a', label: 'Ширина бар’єра a', unit: 'нм', min: 0, max: 1e+6, def: 0.5 },
        { key: 'm', label: 'Маса (у масах електрона)', unit: 'mₑ', min: 0.001, max: 1e+6, def: 1 }
      ],
      calc: v => ({ warn: v.E < v.U && 2 * v.a * 1e-9 * beta(v.E, v.U, v.m) < 3 ? 'Бар’єр неширокий: наближення неточне.' : '', steps: [`Дано: E = ${fmt(v.E)} еВ; U₀ = ${fmt(v.U)} еВ; a = ${fmt(v.a)} нм; m = ${fmt(v.m)} mₑ`, ...steps(v.E, v.U, v.a, v.m)], result: answer(v.E, v.U, v.a, v.m) }),
      assumptions: ['β = √(2m(U₀ − E))/ħ, експоненційна залежність e^(−2βa) [1].', 'Повніше наближення в [1] має множник 16(E/U₀)(1 − E/U₀); тут оцінка лише за експонентою.', 'STM: струм тунелювання залежить від відстані вістря — поверхня [1].', 'ħ, m_e, e — за таблицею NIST [2].', 'Хвиля та мікроскоп у анімації якісні.'],
      limits: ['E < U₀.', 'Прямокутний бар’єр, оцінка порядку величини.'],
      mistakes: ['Вважають, що частинка «перелітає» бар’єр, отримавши енергію.', 'Вважають, що T спадає лінійно з шириною.'],
      refs: [{ name: 'Висота вістря STM', value: '0,4–0,7 нм', src: 1 }]
    },
    quiz: [
      { q: 'Бар’єр став ширшим. T…', options: ['зменшується експоненційно', 'зменшується лінійно'], right: 0, why: '[1].' },
      { q: 'Енергія частинки після тунелювання…', options: ['та сама', 'менша на U₀'], right: 0, why: 'Тунелювання не витрачає енергію.' },
      { q: 'Важча частинка тунелює…', options: ['гірше', 'краще'], right: 0, why: 'κ ∝ √m.' },
      { q: 'STM чутливий до рельєфу, бо струм…', options: ['дуже сильно залежить від відстані', 'не залежить від відстані'], right: 0, why: '[1].' },
      { q: 'Класична частинка з E < U₀…', options: ['не проходить', 'проходить половиною'], right: 0, why: 'Відбивається.' }
    ],
    related: ['fz-21-109', 'fz-21-108'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 7.6 «The Quantum Tunneling of Particles through Potential Barriers»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 7.73, 7.81; STM', url: 'https://openstax.org/books/university-physics-volume-3/pages/7-6-the-quantum-tunneling-of-particles-through-potential-barriers', accessed: '2026-12-27' }, { author: 'National Institute of Standards and Technology', title: 'Fundamental Physical Constants, Complete Listing', publisher: 'National Institute of Standards and Technology', pages: 'h, ħ, c, e, m_e, k', url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt', accessed: '2026-12-28' }]
  });
})();
