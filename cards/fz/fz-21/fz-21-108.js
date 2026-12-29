/* Картка fz-21-108. Модель: Δx·Δp ≥ ħ/2, рівність для гаусового пакета. */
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
  const dp = dx => HB / (2 * dx);
  const steps = (dx, m) => [`Δp ≥ ħ/(2Δx) = 1,055·10⁻³⁴/(2·${sci(dx)}) = ${sci(dp(dx))} кг·м/с`, `Δv = Δp/m = ${sci(dp(dx))}/${sci(m)} = ${sci(dp(dx) / m)} м/с`];
  const answer = (dx, m) => `Δp ≥ ${sci(dp(dx))} кг·м/с; Δv ≥ ${sci(dp(dx) / m)} м/с`;

  VYDYVO.card({
    id: 'fz-21-108',
    title: 'Принцип невизначеності',
    level: 4,
    tags: ['принцип невизначеності', 'Гайзенберг', 'хвильовий пакет', 'імпульс', 'квантова фізика'],
    desc: 'Щоб локалізувати частинку у вузькій області, потрібно скласти багато хвиль з різними імпульсами. Тому що точніше відоме положення, то менш визначений імпульс. Це властивість самої частинки-хвилі, а не недолік приладів. Межі: рівність Δx·Δp = ħ/2 досягається лише для гаусового пакета.',
    formula: '<math display="block"><mi>Δ</mi><mi>x</mi><mo>·</mo><mi>Δ</mi><mi>p</mi><mo>≥</mo><mfrac><mi>ℏ</mi><mn>2</mn></mfrac></math>',
    vars: [['Δx', 'невизначеність положення', 'м'], ['Δp', 'невизначеність імпульсу', 'кг·м/с'], ['ħ', 'зведена стала Планка', 'Дж·с'], ['Δv', 'невизначеність швидкості', 'м/с']],
    params: [{ key: 'dx', label: 'Ширина пакета Δx', unit: 'нм', min: 0.1, max: 2, step: 0.1, def: 0.6 }],
    anim: {
      view: [360, 420],
      setup(svg, lib) {
        const el = {};
        el.a1 = ln(lib, svg, 'var(--muted)', 1); el.w = ln(lib, svg, '#2563eb', 1.8); el.en = ln(lib, svg, 'var(--muted)', 1, { strokeDasharray: '4 3' });
        el.a2 = ln(lib, svg, 'var(--muted)', 1); el.p = ln(lib, svg, '#dc2626', 2.5);
        el.a3 = ln(lib, svg, 'var(--muted)', 1); el.d = ln(lib, svg, '#059669', 2);
        cap(lib, svg, 'хвильовий пакет у просторі', 8, 18); cap(lib, svg, 'набір імпульсів', 8, 140); cap(lib, svg, 'щілина шириною ~Δx: картина на екрані', 8, 250);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const s = p.dx * 45, c = 40 + (t * 25) % 280;
        const env = x => Math.exp(-((x - c) ** 2) / (4 * s * s));
        const w = [], e = []; for (let x = 0; x <= 360; x += 1.5) { w.push([x, 75 - 42 * env(x) * Math.cos((x - c) * 0.35 - t * 3)]); e.push([x, 75 - 42 * env(x)]); }
        el.a1.set([[0, 75], [360, 75]]); el.w.set(w); el.en.set(e);
        const sp = 16 / p.dx, g = []; for (let x = 0; x <= 360; x += 2) g.push([x, 225 - 70 * Math.min(1, 0.25 + p.dx * 0.5) * Math.exp(-((x - 180) ** 2) / (2 * sp * sp))]);
        el.a2.set([[0, 225], [360, 225]]); el.p.set(g);
        const q = 0.05 * p.dx + 0.004, d = []; for (let x = 0; x <= 360; x += 1) { const u = (x - 180) * q; d.push([x, 335 - 70 * (Math.abs(u) < 1e-6 ? 1 : (Math.sin(u) / u) ** 2)]); }
        el.a3.set([[0, 335], [360, 335]]); el.d.set(d);
        el.r1.set(8, 372, `Δp ≥ ${sci(dp(p.dx * 1e-9))} кг·м/с`);
        el.r2.set(8, 398, `для електрона Δv ≥ ${sci(dp(p.dx * 1e-9) / ME)} м/с`);
      }
    },
    example: p => ({ given: `електрон; Δx = ${fmt(p.dx)} нм`, steps: steps(p.dx * 1e-9, ME), answer: answer(p.dx * 1e-9, ME) }),
    apply: {
      inputs: [
        { key: 'dx', label: 'Невизначеність положення Δx', unit: 'м', min: 1e-20, max: 1e+6, def: 1e-10 },
        { key: 'm', label: 'Маса частинки m', unit: 'кг', min: 1e-35, max: 1e+6, def: 9.109e-31 }
      ],
      calc: v => ({ warn: dp(v.dx) / v.m > 3e7 ? 'Δv близька до швидкості світла: потрібна релятивістська теорія.' : '', steps: [`Дано: Δx = ${sci(v.dx)} м; m = ${sci(v.m)} кг`, ...steps(v.dx, v.m)], result: answer(v.dx, v.m) }),
      assumptions: ['Δx·Δp ≥ ħ/2 [1].', 'Мінімум добутку дає гаусів розподіл [1].', 'ħ, m_e — за таблицею NIST [2].', 'Δv = Δp/m (нерелятивістськи).', 'Пакет у анімації гаусів; щілина показана якісно (картина ширшає зі звуженням щілини).'],
      limits: ['Обчислюється лише мінімально можлива невизначеність.', 'Масштаби графіків умовні.'],
      mistakes: ['Вважають, що це лише похибка приладу.', 'Беруть h замість ħ/2.'],
      refs: [{ name: 'Електрон: Δv = 1,0·10⁻³ м/с (приклад 7.5)', value: 'Δx ≈ 5,8 см', src: 1 }]
    },
    quiz: [
      { q: 'Δx зменшили вдвічі. Мінімальна Δp…', options: ['зросла вдвічі', 'зменшилась вдвічі'], right: 0, why: 'Δp ∝ 1/Δx [1].' },
      { q: 'Для кулі в боулінгу невизначеність непомітна, бо…', options: ['ħ дуже мала порівняно з її масштабами', 'закон на неї не діє'], right: 0, why: '[1].' },
      { q: 'Вужча щілина дає дифракційну картину…', options: ['ширшу', 'вужчу'], right: 0, why: 'Зростає невизначеність поперечного імпульсу.' },
      { q: 'Рівність Δx·Δp = ħ/2 досягається для…', options: ['гаусового пакета', 'будь-якого стану'], right: 0, why: '[1].' },
      { q: 'Хвиля з точно визначеним імпульсом у просторі…', options: ['не локалізована', 'зосереджена в точці'], right: 0, why: 'Δp → 0 вимагає Δx → ∞.' }
    ],
    related: ['fz-21-107', 'fz-21-109'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 7.2 «The Heisenberg Uncertainty Principle»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 7.15; приклад 7.5', url: 'https://openstax.org/books/university-physics-volume-3/pages/7-2-the-heisenberg-uncertainty-principle', accessed: '2026-12-27' }, { author: 'National Institute of Standards and Technology', title: 'Fundamental Physical Constants, Complete Listing', publisher: 'National Institute of Standards and Technology', pages: 'h, ħ, c, e, m_e, k', url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt', accessed: '2026-12-28' }]
  });
})();
