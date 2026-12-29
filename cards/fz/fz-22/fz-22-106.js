/* Картка fz-22-106. Модель: N = N0·k^n; положення стрижнів умовно змінює k. */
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
  const J = 1.602176634e-13;
  const solve = (k, N0, n, E) => { const N = N0 * Math.pow(k, n), F = Math.abs(k - 1) < 1e-12 ? N0 * n : N0 * (Math.pow(k, n) - 1) / (k - 1); return { N, F, W: F * E * J }; };
  const steps = (k, N0, n, E) => { const q = solve(k, N0, n, E); return [
    `N = N₀kⁿ = ${fmt(N0)}·${fmt(k)}^${fmt(n)} = ${sci(q.N)}`,
    `поділів за ${fmt(n)} поколінь: N₀(1 + k + … + kⁿ⁻¹) = ${sci(q.F)}`,
    `W = поділи · E = ${sci(q.F)}·${fmt(E)} МеВ = ${sci(q.W)} Дж`]; };
  const answer = (k, N0, n, E) => { const q = solve(k, N0, n, E); return `N = ${sci(q.N)} нейтронів; W = ${sci(q.W)} Дж`; };
  const state = k => k < 0.999 ? 'підкритичний: реакція згасає' : k > 1.001 ? 'надкритичний: реакція росте' : 'критичний: стала потужність';

  VYDYVO.card({
    id: 'fz-22-106',
    title: 'Ланцюгова реакція та ядерний реактор',
    level: 2,
    tags: ['поділ ядра', 'ланцюгова реакція', 'реактор', 'коефіцієнт розмноження', 'критичність'],
    desc: 'Нейтрон ділить ядро урану, і при цьому вилітають нові нейтрони. Коефіцієнт розмноження k — відношення числа нейтронів наступного покоління до попереднього. Стрижні поглинають нейтрони й керують k. Межі: без запізнілих нейтронів і кінетики реактора.',
    formula: '<math display="block"><mi>N</mi><mo>=</mo><msub><mi>N</mi><mn>0</mn></msub><msup><mi>k</mi><mi>n</mi></msup></math>',
    vars: [['N₀, N', 'нейтронів спочатку та в n-му поколінні', ''], ['k', 'коефіцієнт розмноження', ''], ['n', 'число поколінь', ''], ['E', 'енергія на поділ', 'МеВ']],
    params: [
      { key: 'k', label: 'Коефіцієнт k (стрижні наполовину)', unit: '', min: 0.8, max: 1.4, step: 0.05, def: 1 },
      { key: 's', label: 'Стрижні введені', unit: '%', min: 0, max: 100, step: 5, def: 50 },
      { key: 'n', label: 'Число поколінь', unit: '', min: 1, max: 10, step: 1, def: 8 }
    ],
    anim: {
      view: [360, 450],
      setup(svg, lib) {
        const el = { d: [], rods: [], fuel: [] };
        for (let i = 0; i < 200; i++) el.d.push(dot(lib, svg, 3, '#dc2626'));
        cap(lib, svg, 'нейтрони в поколіннях (N₀ = 5)', 8, 18);
        el.ves = ln(lib, svg, 'var(--text)', 2, { fill: 'rgba(14,165,233,.15)' });
        for (let i = 0; i < 5; i++) el.fuel.push(ln(lib, svg, '#f59e0b', 14));
        for (let i = 0; i < 4; i++) el.rods.push(ln(lib, svg, '#475569', 8));
        cap(lib, svg, 'стрижні', 262, 250); cap(lib, svg, 'паливо', 262, 320); cap(lib, svg, 'вода', 262, 345);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const k = p.k * (1 - 0.5 * (p.s - 50) / 100), c = t % 8, g = Math.min(p.n, Math.floor(c / 6 * (p.n + 1)));
        let used = 0;
        for (let j = 0; j <= g; j++) { const N = 5 * Math.pow(k, j), show = Math.min(18, Math.round(N)); for (let i = 0; i < show && used < 200; i++) { const q = el.d[used++]; q.el.style.display = ''; q.set(20 + j * 32, 40 + i * 9); } }
        for (let i = used; i < 200; i++) el.d[i].el.style.display = 'none';
        el.ves.set([[40, 230], [240, 230], [240, 370], [220, 390], [60, 390], [40, 370], [40, 230]]);
        el.fuel.forEach((q, i) => { q.set([[60 + i * 40, 270], [60 + i * 40, 372]]); q.el.style.opacity = String(Math.min(1, 0.35 + 0.65 * Math.pow(k, g) / 2)); });
        el.rods.forEach((q, i) => { const y = 270 + p.s; q.set([[80 + i * 40, y - 100], [80 + i * 40, y]]); });
        const N = 5 * Math.pow(k, g);
        el.r1.set(8, 208, `покоління ${g}: N = ${sci(+N.toPrecision(3))}`);
        el.r2.set(8, 416, `k = ${fmt(+k.toFixed(3))}`);
        el.r3.set(8, 438, state(k));
      }
    },
    example: p => { const k = +(p.k * (1 - 0.5 * (p.s - 50) / 100)).toFixed(3); return { given: `k = ${fmt(k)}; N₀ = 5; n = ${fmt(p.n)}; E = 200 МеВ`, steps: steps(k, 5, p.n, 200), answer: answer(k, 5, p.n, 200) }; },
    apply: {
      inputs: [
        { key: 'k', label: 'Коефіцієнт k', unit: '', min: 0, max: 10, def: 2 },
        { key: 'N0', label: 'Нейтронів спочатку N₀', unit: '', min: 1, max: 1e+25, def: 1 },
        { key: 'n', label: 'Поколінь n', unit: '', min: 1, max: 200, step: 1, def: 10, from: 'n' },
        { key: 'E', label: 'Енергія на поділ E', unit: 'МеВ', min: 0, max: 1000, def: 200 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: k = ${fmt(v.k)}; N₀ = ${sci(v.N0)}; n = ${fmt(v.n)}; E = ${fmt(v.E)} МеВ`, ...steps(v.k, v.N0, v.n, v.E)], result: answer(v.k, v.N0, v.n, v.E) }),
      assumptions: ['k — відношення числа нейтронів наступного покоління до попереднього, тому N = N₀kⁿ [1].', 'E ≈ 200 МеВ на поділ U-235 [2]; 1 МеВ = 1,602176634·10⁻¹³ Дж [3].', 'Кожен нейтрон поколінь 0 … n−1 спричиняє один поділ (припущення картки).', 'Стрижні: k_еф = k·(1 − 0,5·(s − 50%)) — умовна залежність лише для анімації.'],
      limits: ['Запізнілі нейтрони та кінетику реактора не враховано.', 'Вигоряння палива й температурні ефекти не враховано.', 'Схема реактора спрощена.'],
      mistakes: ['Вважають, що при k = 1 реакція зупиняється.', 'Плутають число нейтронів в останньому поколінні з загальним числом поділів.'],
      refs: [{ name: 'Енергія поділу U-235', value: '≈ 200 МеВ', src: 2 }, { name: '1 кг U-235', value: '≈ 8,21·10¹³ Дж', src: 2 }]
    },
    quiz: [
      { q: 'k = 1 означає…', options: ['стала потужність', 'реакція зупинилась'], right: 0, why: 'Число нейтронів не змінюється.' },
      { q: 'Стрижні ввели глибше. k…', options: ['зменшується', 'зростає'], right: 0, why: 'Вони поглинають нейтрони [2].' },
      { q: 'N₀ = 1, k = 2, n = 10. N =', options: ['20', '1024', '100'], right: 1, why: '2¹⁰.' },
      { q: 'Один поділ U-235 дає близько…', options: ['200 МеВ', '200 еВ'], right: 0, why: '[2].' },
      { q: 'При k < 1 реакція…', options: ['згасає', 'росте'], right: 0, why: 'kⁿ прямує до нуля.' }
    ],
    related: ['fz-22-002', 'fz-22-003'],
    checked: '2026-12-27',
    sources: [{ author: 'John H. Bickel', title: 'Fundamentals of Nuclear Engineering, Module 7: Nuclear Chain Reaction Cycle', publisher: 'U.S. Nuclear Regulatory Commission', pages: 'Означення k', url: 'https://www.nrc.gov/docs/ML1214/ML12142A089.pdf', accessed: '2026-12-27' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 10.5 «Fission»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Приклад 10.10, керівні стрижні', url: 'https://openstax.org/books/university-physics-volume-3/pages/10-5-fission', accessed: '2026-12-27' }, { author: 'NIST', title: 'CODATA Recommended Values of the Fundamental Physical Constants: 2022', publisher: 'National Institute of Standards and Technology', pages: 'Wall chart', url: 'https://physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-27' }]
  });
})();
