/* Картка fz-24-101. Модель: x̄ = Σx/n; uA = s/√n; uB = Δ/√3; Δx = √(uA² + uB²). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });

  const stat = (xs, d) => { const n = xs.length, m = xs.reduce((a, b) => a + b, 0) / n, s = Math.sqrt(xs.reduce((a, x) => a + (x - m) * (x - m), 0) / (n - 1)), uA = s / Math.sqrt(n), uB = d / Math.sqrt(3); return { n, m, s, uA, uB, u: Math.hypot(uA, uB) }; };
  const com = s => s.replace('.', ',').replace(/-/g, '−');
  const rec = (m, u) => { if (!(u > 0)) return `x = ${fmt(m)}`; const d = Math.max(0, 1 - Math.floor(Math.log10(u))); return `x = ${com(m.toFixed(Math.min(d, 12)))} ± ${com(u.toFixed(Math.min(d, 12)))}`; };
  const steps = (xs, d) => { const q = stat(xs, d); return [
    `Середнє: x̄ = Σx/n = ${fmt(q.m)} (n = ${q.n})`,
    `Стандартне відхилення: s = √(Σ(x − x̄)²/(n − 1)) = ${fmt(q.s)}`,
    `Випадкова складова: u_A = s/√n = ${fmt(q.uA)}`,
    `Приладова складова: u_B = Δ/√3 = ${fmt(q.uB)}`,
    `Абсолютна похибка: Δx = √(u_A² + u_B²) = ${fmt(q.u)}`,
    q.m !== 0 ? `Відносна похибка: ε = Δx/|x̄|·100% = ${fmt(q.u / Math.abs(q.m) * 100)} %` : 'Відносна похибка не визначена (x̄ = 0)']; };
  const Z = [0.31, -1.12, 0.74, -0.25, 1.55, -0.68, 0.05, -1.71, 0.98, -0.43, 0.52, -0.09, 1.21, -0.91, 0.18, -1.34, 0.66, -0.57, 1.84, -0.15, 0.43, -0.79, 0.11, -2.02, 0.87, -0.35, 1.38, -1.01, 0.59, -0.02];
  const series = p => Z.slice(0, p.n).map(z => 10 + p.sh + p.s * z);

  VYDYVO.card({
    id: 'fz-24-101',
    title: 'Вимірювання та похибки',
    level: 1,
    tags: ['вимірювання', 'похибка', 'середнє значення', 'точність', 'систематичний зсув'],
    desc: 'Будь-яке вимірювання має похибку, тому результат записують як x = x̄ ± Δx. Повторні виміри зменшують випадкову складову, але не прибирають систематичний зсув. Межі: незалежні виміри; обробка за настановою NIST.',
    formula: '<math display="block"><mover><mi>x</mi><mo>¯</mo></mover><mo>=</mo><mfrac><mrow><mo>Σ</mo><mi>x</mi></mrow><mi>n</mi></mfrac><mo>,</mo><mspace width="1em"/><mi>Δ</mi><mi>x</mi><mo>=</mo><msqrt><mrow><mfrac><msup><mi>s</mi><mn>2</mn></msup><mi>n</mi></mfrac><mo>+</mo><mfrac><msup><mi>Δ</mi><mn>2</mn></msup><mn>3</mn></mfrac></mrow></msqrt></math>',
    vars: [['x̄', 'середнє значення', 'од. x'], ['s', 'стандартне відхилення вибірки', 'од. x'], ['n', 'число вимірів', 'шт.'], ['Δ', 'гранична похибка приладу', 'од. x'], ['Δx', 'сумарна абсолютна похибка', 'од. x']],
    params: [
      { key: 'n', label: 'Число вимірів n', unit: '', min: 3, max: 30, step: 1, def: 10 },
      { key: 's', label: 'Розкид', unit: 'ум. од.', min: 0, max: 1, step: 0.05, def: 0.4 },
      { key: 'sh', label: 'Систематичний зсув', unit: 'ум. од.', min: -1.5, max: 1.5, step: 0.1, def: 0.6 }
    ],
    anim: {
      view: [360, 400],
      setup(svg, lib) {
        const el = { pts: [], hit: [] };
        ln(lib, svg, 'var(--text)', 2).set([[20, 100], [340, 100]]);
        for (let v = 7; v <= 13; v++) { const x = 180 + 52 * (v - 10); ln(lib, svg, 'var(--text)', 1).set([[x, 96], [x, 104]]); cap(lib, svg, String(v), x - 5, 120); }
        ln(lib, svg, '#22c55e', 2, { strokeDasharray: '4 4' }).set([[180, 24], [180, 104]]);
        cap(lib, svg, 'істинне (10)', 186, 30);
        el.band = ln(lib, svg, 'none', 0, { fill: 'rgba(249,115,22,.25)' });
        el.mean = ln(lib, svg, '#f97316', 3);
        for (let i = 0; i < 30; i++) el.pts.push(dot(lib, svg, 4, 'var(--accent)'));
        for (const r of [90, 60, 30, 6]) { const c = lib.circle(svg, r); st(c, { fill: 'none', stroke: 'var(--muted)' }); c.set(180, 240); }
        for (let i = 0; i < 30; i++) el.hit.push(dot(lib, svg, 3.5, 'var(--accent)'));
        el.c = dot(lib, svg, 6, '#f97316');
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const all = series(p), m = 1 + Math.floor((t * 4) % (p.n + 6)), k = Math.min(Math.max(m, 2), p.n), xs = all.slice(0, k), q = stat(xs, 0.1);
        const X = v => 180 + 52 * (v - 10), hs = [];
        el.pts.forEach((d, i) => { d.el.style.display = i < k ? '' : 'none'; if (i < k) d.set(X(all[i]), 88 - (i % 6) * 9); });
        el.band.set([[X(q.m - q.u), 36], [X(q.m + q.u), 36], [X(q.m + q.u), 100], [X(q.m - q.u), 100], [X(q.m - q.u), 36]]);
        el.mean.set([[X(q.m), 36], [X(q.m), 108]]);
        el.hit.forEach((d, i) => { d.el.style.display = i < k ? '' : 'none'; if (i < k) { const x = 180 + 40 * (p.sh + p.s * Z[i]), y = 240 + 40 * p.s * Z[(i + 11) % 30]; d.set(x, y); hs.push([x, y]); } });
        el.c.set(hs.reduce((a, b) => a + b[0], 0) / k, hs.reduce((a, b) => a + b[1], 0) / k);
        el.r1.set(8, 350, `n = ${k}; x̄ = ${fmt(+q.m.toFixed(3))}`);
        el.r2.set(8, 370, `${rec(q.m, q.u)}  (Δ = 0,1)`);
        el.r3.set(8, 390, `зсув середнього від 10: ${fmt(+(q.m - 10).toFixed(3))}`);
      }
    },
    example: p => { const xs = series(p), q = stat(xs, 0.1); return { given: `${p.n} вимірів із рисунка; похибка приладу Δ = 0,1`, steps: steps(xs, 0.1), answer: rec(q.m, q.u) }; },
    apply: {
      inputs: [
        { key: 'mode', label: 'Що обчислити', options: ['ряд вимірів', 'добуток a·b', 'частка a/b'], def: 0 },
        { key: 'n', label: 'Скільки значень (2–10)', unit: '', min: 2, max: 10, step: 1, def: 5, when: { mode: 0 } },
        { key: 'x1', label: 'x1', unit: '', min: -1e+12, max: 1e+12, def: 10.2, when: { mode: 0 } },
        { key: 'x2', label: 'x2', unit: '', min: -1e+12, max: 1e+12, def: 10.4, when: { mode: 0 } },
        { key: 'x3', label: 'x3', unit: '', min: -1e+12, max: 1e+12, def: 10.1, when: { mode: 0 } },
        { key: 'x4', label: 'x4', unit: '', min: -1e+12, max: 1e+12, def: 10.3, when: { mode: 0 } },
        { key: 'x5', label: 'x5', unit: '', min: -1e+12, max: 1e+12, def: 10.5, when: { mode: 0 } },
        { key: 'x6', label: 'x6', unit: '', min: -1e+12, max: 1e+12, def: 10.2, when: { mode: 0 } },
        { key: 'x7', label: 'x7', unit: '', min: -1e+12, max: 1e+12, def: 10.3, when: { mode: 0 } },
        { key: 'x8', label: 'x8', unit: '', min: -1e+12, max: 1e+12, def: 10.4, when: { mode: 0 } },
        { key: 'x9', label: 'x9', unit: '', min: -1e+12, max: 1e+12, def: 10.2, when: { mode: 0 } },
        { key: 'x10', label: 'x10', unit: '', min: -1e+12, max: 1e+12, def: 10.3, when: { mode: 0 } },
        { key: 'd', label: 'Похибка приладу Δ', unit: '', min: 0, max: 1e+12, def: 0.1, when: { mode: 0 } },
        { key: 'a1', label: 'a', unit: '', min: -1e+12, max: 1e+12, def: 4, when: { mode: 1 } },
        { key: 'da1', label: 'Δa', unit: '', min: 0, max: 1e+12, def: 0.08, when: { mode: 1 } },
        { key: 'b1', label: 'b', unit: '', min: -1e+12, max: 1e+12, def: 3, when: { mode: 1 } },
        { key: 'db1', label: 'Δb', unit: '', min: 0, max: 1e+12, def: 0.03, when: { mode: 1 } },
        { key: 'a2', label: 'a', unit: '', min: -1e+12, max: 1e+12, def: 4, when: { mode: 2 } },
        { key: 'da2', label: 'Δa', unit: '', min: 0, max: 1e+12, def: 0.08, when: { mode: 2 } },
        { key: 'b2', label: 'b', unit: '', min: -1e+12, max: 1e+12, def: 3, when: { mode: 2 } },
        { key: 'db2', label: 'Δb', unit: '', min: 0, max: 1e+12, def: 0.03, when: { mode: 2 } }
      ],
      calc: v => {
        if (v.mode === 0) {
          if (!(v.n >= 2 && v.n <= 10 && Number.isInteger(v.n))) return { warn: 'Кількість значень — ціле число від 2 до 10.', steps: [], result: '' };
          const xs = []; for (let i = 1; i <= v.n; i++) xs.push(v['x' + i]);
          const q = stat(xs, v.d);
          return { warn: '', steps: [`Дано: ${xs.map(fmt).join('; ')}; Δ = ${fmt(v.d)}. Беруться перші n полів.`, ...steps(xs, v.d)], result: rec(q.m, q.u) };
        }
        const a = v['a' + v.mode], b = v['b' + v.mode], da = v['da' + v.mode], db = v['db' + v.mode];
        if (a === 0 || b === 0) return { warn: 'a і b мають бути відмінні від нуля.', steps: [], result: '' };
        const y = v.mode === 1 ? a * b : a / b, e = Math.hypot(da / a, db / b);
        return { warn: '', steps: [`Дано: a = ${fmt(a)} ± ${fmt(da)}; b = ${fmt(b)} ± ${fmt(db)}`, `y = ${v.mode === 1 ? 'a·b' : 'a/b'} = ${fmt(y)}`, `ε = √((Δa/a)² + (Δb/b)²) = ${fmt(e)} (${fmt(e * 100)} %)`, `Δy = |y|·ε = ${fmt(Math.abs(y) * e)}`], result: rec(y, Math.abs(y) * e).replace('x', 'y') };
      },
      assumptions: ['Середнє та стандартна невизначеність середнього s/√n [1].', 'Похибка приладу Δ вважається півшириною рівномірного розподілу: u = Δ/√3 [2].', 'Складові та відносні невизначеності добутку чи частки додаються квадратично [3].', 'Δx у записі — стандартна невизначеність; округлено до двох значущих цифр (правило картки).', 'Числа на рисунку й у полях — навчальні, не результати дослідів.'],
      limits: ['Виміри незалежні.', 'Систематичний зсув повторними вимірами не виявляється й у Δx не входить.', 'Шкільні методики можуть додавати похибки лінійно.'],
      mistakes: ['Записують результат із зайвими цифрами.', 'Вважають, що більша кількість вимірів прибирає зсув приладу.', 'Додають абсолютні похибки множників замість відносних.'],
      refs: [{ name: 'Невизначеність середнього', value: 's/√n', src: 1 }, { name: 'Рівномірний розподіл', value: 'a/√3', src: 2 }, { name: 'Добуток степенів', value: 'відносні складові квадратично', src: 3 }]
    },
    quiz: [
      { q: 'Виміри: 2; 4; 6. Середнє?', options: ['4', '6', '12'], right: 0, why: '12/3.' },
      { q: 'Що не зменшується від повторних вимірів?', options: ['випадковий розкид середнього', 'систематичний зсув'], right: 1, why: 'Зсув однаковий у кожному вимірі.' },
      { q: 'n збільшили в 4 рази (s те саме). u_A…', options: ['зменшиться вдвічі', 'зменшиться вчетверо', 'не зміниться'], right: 0, why: 's/√n [1].' },
      { q: 'x = 20,0 ± 0,5. Відносна похибка?', options: ['0,5 %', '2,5 %', '4 %'], right: 1, why: '0,5/20.' },
      { q: 'Влучання купчасті, але осторонь центра. Це…', options: ['точно, але не влучно (зсув)', 'великий випадковий розкид'], right: 0, why: 'Малий розкид і систематичний зсув [4].' }
    ],
    related: ['fz-01-001', 'fz-01-002'],
    checked: '2026-12-27',
    sources: [{ author: 'NIST', title: 'TN 1297, Appendix A: Law of Propagation of Uncertainty, рівняння A-4, A-5', url: 'https://www.nist.gov/physical-measurement-laboratory/nist-tn-1297-appen-law-propagation-uncertainty', accessed: '2026-12-27' }, { author: 'NIST', title: 'Reference on Constants, Units and Uncertainty: Type B evaluation', url: 'https://pml.nist.gov/cuu/Uncertainty/typeb.html', accessed: '2026-12-27' }, { author: 'NIST', title: 'Reference on Constants, Units and Uncertainty: Combining uncertainty components', url: 'https://pml.nist.gov/cuu/Uncertainty/combination.html', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 1.6 «Significant Figures»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 1.6, точність і прецизійність', url: 'https://openstax.org/books/university-physics-volume-1/pages/1-6-significant-figures', accessed: '2026-12-27' }]
  });
})();
