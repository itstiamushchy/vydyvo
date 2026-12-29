/* Картка fz-12-108. Модель: розподіл Максвелла; vp = √(2RT/M), <v> = √(8RT/πM), v_кв = √(3RT/M). */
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
  const Rg = 8.314462618;
  const solve = (T, M) => ({ p: Math.sqrt(2 * Rg * T / M), a: Math.sqrt(8 * Rg * T / (Math.PI * M)), r: Math.sqrt(3 * Rg * T / M) });
  const steps = (T, M) => { const q = solve(T, M); return [
    `v_й = √(2RT/M) = ${fmt(q.p)} м/с`,
    `v_с = √(8RT/(πM)) = ${fmt(q.a)} м/с`,
    `v_кв = √(3RT/M) = ${fmt(q.r)} м/с`]; };
  const answer = (T, M) => { const q = solve(T, M); return `v_й = ${fmt(q.p)} м/с; v_с = ${fmt(q.a)} м/с; v_кв = ${fmt(q.r)} м/с`; };

  VYDYVO.card({
    id: 'fz-12-108',
    title: 'Розподіл Максвелла',
    level: 3,
    tags: ['розподіл Максвелла', 'швидкості молекул', 'кінетична теорія', 'ідеальний газ'],
    desc: 'Молекули газу мають різні швидкості. Частка молекул із кожною швидкістю описується кривою Максвелла: нагрівання зсуває її вправо й розтягує, більша молярна маса — навпаки. Межі: ідеальний газ у тепловій рівновазі.',
    formula: '<math display="block"><mtable><mtr><mtd><msub><mi>v</mi><mi>й</mi></msub><mo>=</mo><msqrt><mfrac><mrow><mn>2</mn><mi>R</mi><mi>T</mi></mrow><mi>M</mi></mfrac></msqrt></mtd></mtr><mtr><mtd><msub><mi>v</mi><mi>с</mi></msub><mo>=</mo><msqrt><mfrac><mrow><mn>8</mn><mi>R</mi><mi>T</mi></mrow><mrow><mi>π</mi><mi>M</mi></mrow></mfrac></msqrt></mtd></mtr><mtr><mtd><msub><mi>v</mi><mi>кв</mi></msub><mo>=</mo><msqrt><mfrac><mrow><mn>3</mn><mi>R</mi><mi>T</mi></mrow><mi>M</mi></mfrac></msqrt></mtd></mtr></mtable></math>',
    vars: [['v_й, v_с, v_кв', 'найімовірніша, середня, середньоквадратична', 'м/с'], ['R', 'газова стала, 8,314', 'Дж/(моль·К)'], ['T', 'температура', 'К'], ['M', 'молярна маса', 'кг/моль']],
    params: [
      { key: 'T', label: 'Температура T', unit: 'К', min: 100, max: 1000, step: 50, def: 300 },
      { key: 'M', label: 'Молярна маса M', unit: 'г/моль', min: 2, max: 64, step: 2, def: 28 },
      { key: 'N', label: 'Число частинок', unit: '', min: 20, max: 150, step: 10, def: 80 }
    ],
    anim: {
      view: [360, 460],
      setup(svg, lib) {
        const R = rng(11), el = { p: [], z: [], h: [] };
        const nrm = () => Math.sqrt(-2 * Math.log(R())) * Math.cos(2 * Math.PI * R());
        for (let i = 0; i < 3000; i++) el.z.push([nrm(), nrm(), nrm(), R(), R()]);
        el.box = ln(lib, svg, 'var(--muted)', 1.5);
        for (let i = 0; i < 150; i++) el.p.push(dot(lib, svg, 3, '#2563eb'));
        for (let i = 0; i < 24; i++) el.h.push(ln(lib, svg, 'rgba(37,99,235,.45)', 11));
        el.ax = ln(lib, svg, 'var(--muted)', 1.5); el.c = ln(lib, svg, '#dc2626', 2.5);
        el.m1 = ln(lib, svg, '#059669', 2); el.m2 = ln(lib, svg, '#f59e0b', 2); el.m3 = ln(lib, svg, '#a855f7', 2);
        el.max = info(lib, svg); cap(lib, svg, '0', 26, 362);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const M = p.M / 1000, sg = Math.sqrt(Rg * p.T / M), q = solve(p.T, M), vmax = Math.ceil(4 * sg / 250) * 250;
        el.box.set([[10, 10], [350, 10], [350, 180], [10, 180], [10, 10]]);
        const fold = (v, a, b) => { const L = b - a; let u = ((v - a) % (2 * L) + 2 * L) % (2 * L); return a + (u > L ? 2 * L - u : u); };
        el.p.forEach((d, i) => { const on = i < p.N; d.el.style.display = on ? '' : 'none'; if (on) { const z = el.z[i], k = sg * t * 0.12; d.set(fold(14 + z[3] * 332 + z[0] * k, 14, 346), fold(14 + z[4] * 162 + z[1] * k, 14, 176)); } });
        const cnt = Math.min(3000, p.N * (1 + Math.floor((t % 12) * 3))), bins = new Array(24).fill(0), dv = vmax / 24;
        for (let i = 0; i < cnt; i++) { const z = el.z[i], v = sg * Math.hypot(z[0], z[1], z[2]), b = Math.floor(v / dv); if (b < 24) bins[b]++; }
        const f = v => 4 / Math.sqrt(Math.PI) * Math.pow(M / (2 * Rg * p.T), 1.5) * v * v * Math.exp(-M * v * v / (2 * Rg * p.T));
        const fm = f(q.p) * 1.25, X = v => 30 + v / vmax * 312, Y = y => 345 - Math.min(1, y / fm) * 140;
        el.h.forEach((h, i) => { const x = X((i + 0.5) * dv), y = Y(bins[i] / cnt / dv); h.set([[x, 345], [x, Math.min(344.5, y)]]); });
        el.ax.set([[30, 200], [30, 345], [345, 345]]);
        const c = []; for (let k = 0; k <= 100; k++) { const v = k / 100 * vmax; c.push([X(v), Y(f(v))]); } el.c.set(c);
        el.m1.set([[X(q.p), 205], [X(q.p), 345]]); el.m2.set([[X(q.a), 215], [X(q.a), 345]]); el.m3.set([[X(q.r), 225], [X(q.r), 345]]);
        el.max.set(280, 362, `${vmax} м/с`);
        el.r1.set(8, 392, `v_й = ${Math.round(q.p)} м/с (зелена)`);
        el.r2.set(8, 414, `v_с = ${Math.round(q.a)} м/с (жовта)`);
        el.r3.set(8, 436, `v_кв = ${Math.round(q.r)} м/с (фіолетова)`);
      }
    },
    example: p => ({ given: `T = ${fmt(p.T)} К; M = ${fmt(p.M)} г/моль`, steps: steps(p.T, p.M / 1000), answer: answer(p.T, p.M / 1000) }),
    apply: {
      inputs: [
        { key: 'T', label: 'Температура T', unit: 'К', min: 0.001, max: 1e+8, def: 300 },
        { key: 'M', label: 'Молярна маса M', unit: 'кг/моль', min: 1e-4, max: 100, def: 0.032 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: T = ${fmt(v.T)} К; M = ${fmt(v.M)} кг/моль`, ...steps(v.T, v.M)], result: answer(v.T, v.M) }),
      assumptions: ['Функція розподілу та швидкості — рівняння 2.15–2.18 [1].', 'Кисень при 300 К (M = 0,032 кг/моль) — як на рис. 2.15 [1].', 'R = 8,314462618 Дж/(моль·К) [2].', 'Частинки в посудині схематичні, швидкості згенеровано за розподілом Максвелла.'],
      limits: ['Ідеальний газ у рівновазі.', 'Зіткнення між частинками в анімації не показано.'],
      mistakes: ['Підставляють молярну масу в г/моль замість кг/моль.', 'Вважають, що всі молекули мають середню швидкість.'],
      refs: [{ name: 'O₂, 300 К', value: 'v_й трохи менша за 400 м/с', src: 1 }, { name: 'O₂, 300 К', value: 'v_кв ≈ 500 м/с', src: 1 }]
    },
    quiz: [
      { q: 'Яка швидкість найбільша?', options: ['v_й', 'v_с', 'v_кв'], right: 2, why: '√3 > √(8/π) > √2.' },
      { q: 'T збільшили в 4 рази. Швидкості…', options: ['×4', '×2'], right: 1, why: 'v ∝ √T.' },
      { q: 'За однакової T швидші молекули…', options: ['водню', 'кисню'], right: 0, why: 'v ∝ 1/√M.' },
      { q: 'Площа під кривою розподілу…', options: ['дорівнює 1', 'росте з T'], right: 0, why: 'Це повна частка молекул.' },
      { q: 'Нагрівання кривої…', options: ['зсуває вправо й сплющує', 'робить вищою та вужчою'], right: 0, why: 'Рівняння 2.15 [1].' }
    ],
    related: ['fz-12-001', 'fz-12-107'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 2.4 «Distribution of Molecular Speeds»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 2.15–2.18, рис. 2.15', url: 'https://openstax.org/books/university-physics-volume-2/pages/2-4-distribution-of-molecular-speeds', accessed: '2026-12-27' }, { author: 'NIST', title: 'CODATA Recommended Values of the Fundamental Physical Constants: 2022', publisher: 'National Institute of Standards and Technology', pages: 'Wall chart', url: 'https://physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-27' }]
  });
})();
