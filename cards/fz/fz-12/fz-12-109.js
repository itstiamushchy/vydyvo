/* Картка fz-12-109. Модель: p = p0·exp(−Mgh/(RT)); ізотермічна атмосфера, g стале. */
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
  const Rg = 8.314462618, G = 9.80665;
  const press = (p0, M, T, h) => p0 * Math.exp(-M * G * h / (Rg * T));
  const height = (p0, M, T, p) => Rg * T / (M * G) * Math.log(p0 / p);
  const steps = (p0, M, T, h) => [`H = RT/(Mg) = ${sci(Rg * T / (M * G))} м`, `p = p₀·e^(−h/H) = ${sci(press(p0, M, T, h))} Па`];

  VYDYVO.card({
    id: 'fz-12-109',
    title: 'Барометрична формула',
    level: 3,
    tags: ['барометрична формула', 'атмосферний тиск', 'висота', 'розподіл Больцмана'],
    desc: 'Сила тяжіння притискає газ донизу, а тепловий рух розкидає молекули вгору. Тому концентрація молекул і тиск спадають з висотою за експонентою: тим швидше, чим важчі молекули й нижча температура. Межі: ізотермічна атмосфера, g стале.',
    formula: '<math display="block"><mi>p</mi><mo>=</mo><msub><mi>p</mi><mn>0</mn></msub><msup><mi>e</mi><mrow><mo>−</mo><mi>M</mi><mi>g</mi><mi>h</mi><mo>/</mo><mo>(</mo><mi>R</mi><mi>T</mi><mo>)</mo></mrow></msup></math>',
    vars: [['p, p₀', 'тиск на висоті h та на нульовій', 'Па'], ['M', 'молярна маса', 'кг/моль'], ['g', 'прискорення вільного падіння', 'м/с²'], ['h', 'висота', 'м'], ['T', 'температура', 'К'], ['R', 'газова стала', 'Дж/(моль·К)']],
    params: [
      { key: 'T', label: 'Температура T', unit: 'К', min: 200, max: 320, step: 5, def: 290 },
      { key: 'M', label: 'Молярна маса M', unit: 'г/моль', min: 2, max: 44, step: 2, def: 32 },
      { key: 'h', label: 'Висота h', unit: 'км', min: 0, max: 20, step: 0.5, def: 5 }
    ],
    anim: {
      view: [360, 400],
      setup(svg, lib) {
        const R = rng(5), el = { d: [], u: [] };
        el.col = ln(lib, svg, 'var(--muted)', 1.5);
        for (let i = 0; i < 220; i++) { el.d.push(dot(lib, svg, 2.5, '#2563eb')); el.u.push([R(), R(), R() * 6.28]); }
        el.ax = ln(lib, svg, 'var(--muted)', 1.5); el.g = ln(lib, svg, '#dc2626', 2.5); el.lv = ln(lib, svg, '#059669', 1.5, { strokeDasharray: '5 4' }); el.p = dot(lib, svg, 5, '#dc2626');
        cap(lib, svg, 'газ (0–20 км)', 16, 18); cap(lib, svg, 'p(h)', 180, 18); cap(lib, svg, 'p/p₀ = 1', 296, 338);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const H = Rg * p.T / (p.M / 1000 * G) / 1000, Y = h => 320 - h / 20 * 290;
        el.col.set([[14, 30], [134, 30], [134, 322], [14, 322], [14, 30]]);
        const E = 1 - Math.exp(-20 / H), a = 1 + p.T / 200;
        el.d.forEach((d, i) => { const u = el.u[i], h = -H * Math.log(1 - u[0] * E); d.set(19 + u[1] * 110 + a * Math.sin(3 * t + u[2]), Math.min(319, Y(h) + a * Math.cos(4 * t + u[2]))); });
        el.ax.set([[180, 30], [180, 320], [345, 320]]);
        const g = []; for (let k = 0; k <= 100; k++) { const h = k / 5; g.push([180 + 160 * Math.exp(-h / H), Y(h)]); } el.g.set(g);
        const r = Math.exp(-p.h / H);
        el.lv.set([[14, Y(p.h)], [345, Y(p.h)]]); el.p.set(180 + 160 * r, Y(p.h));
        el.r1.set(8, 364, `на висоті ${fmt(p.h)} км: p/p₀ = ${fmt(+r.toFixed(3))}`);
        el.r2.set(8, 388, `висота, де тиск у e разів менший: ${fmt(+H.toFixed(1))} км`);
      }
    },
    example: p => ({ given: `p₀ = 101325 Па; M = ${fmt(p.M)} г/моль; T = ${fmt(p.T)} К; h = ${fmt(p.h)} км`, steps: steps(101325, p.M / 1000, p.T, p.h * 1000), answer: `p = ${sci(press(101325, p.M / 1000, p.T, p.h * 1000))} Па` }),
    apply: {
      inputs: [
        { key: 'p0', label: 'Тиск на нульовій висоті p₀', unit: 'Па', min: 1e-3, max: 1e+9, def: 101325 },
        { key: 'M', label: 'Молярна маса M', unit: 'кг/моль', min: 1e-4, max: 1, def: 0.032 },
        { key: 'T', label: 'Температура T', unit: 'К', min: 1, max: 5000, def: 290, from: 'T' },
        { key: 'h', label: 'Висота h', unit: 'м', min: -500, max: 1e+6, def: 5000 },
        { key: 'p', label: 'Виміряний тиск p (для висоти)', unit: 'Па', min: 1e-6, max: 1e+9, def: 50000 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: p₀ = ${fmt(v.p0)} Па; M = ${fmt(v.M)} кг/моль; T = ${fmt(v.T)} К; h = ${fmt(v.h)} м; p = ${fmt(v.p)} Па`, ...steps(v.p0, v.M, v.T, v.h), `висота за тиском: h = H·ln(p₀/p) = ${sci(height(v.p0, v.M, v.T, v.p))} м`], result: `p(h) = ${sci(press(v.p0, v.M, v.T, v.h))} Па; тиск ${fmt(v.p)} Па відповідає висоті ${sci(height(v.p0, v.M, v.T, v.p))} м` }),
      assumptions: ['P = P₀e^(−mgh/kT), ідеальний газ, стала температура [1]; для моля mgh/kT = Mgh/RT.', 'Стандартна атмосфера 101 325 Па, g = 9,80665 м/с² [2].', 'M = 0,032 кг/моль — кисень [3]. R = 8,314462618 Дж/(моль·К) [4].'],
      limits: ['У справжній атмосфері температура змінюється з висотою.', 'g вважається сталим.', 'Для суміші газів формула наближена.'],
      mistakes: ['Підставляють молярну масу в г/моль.', 'Вважають, що тиск спадає з висотою лінійно.'],
      refs: [{ name: 'Стандартна атмосфера', value: '101 325 Па', src: 2 }, { name: 'g стандартне', value: '9,80665 м/с²', src: 2 }]
    },
    quiz: [
      { q: 'Тиск з висотою спадає…', options: ['лінійно', 'експоненційно'], right: 1, why: '[1].' },
      { q: 'Важчий газ спадає з висотою…', options: ['швидше', 'повільніше'], right: 0, why: 'Показник пропорційний M.' },
      { q: 'Тепліший газ спадає з висотою…', options: ['швидше', 'повільніше'], right: 1, why: 'H = RT/(Mg) більше.' },
      { q: 'На висоті H = RT/(Mg) тиск…', options: ['у 2 рази менший', 'в e разів менший'], right: 1, why: 'e^(−1).' },
      { q: 'Яка умова моделі?', options: ['стала температура', 'стала густина'], right: 0, why: 'Ізотермічна атмосфера [1].' }
    ],
    related: ['fz-12-108', 'fz-12-001'],
    checked: '2026-12-28',
    sources: [{ author: 'Paul Ellgen', title: 'The Barometric Formula, розд. 2.11', publisher: 'Chemistry LibreTexts', pages: 'Розд. 2.11', url: 'https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Thermodynamics_and_Chemical_Equilibrium_(Ellgen)/02:_Gas_Laws/2.11:_The_Barometric_Formula', accessed: '2026-12-28' }, { author: 'NIST', title: 'Fundamental Physical Constants, Complete Listing', publisher: 'National Institute of Standards and Technology', pages: 'standard atmosphere, standard acceleration of gravity', url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt', accessed: '2026-12-28' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 2.4 «Distribution of Molecular Speeds»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Молярна маса кисню', url: 'https://openstax.org/books/university-physics-volume-2/pages/2-4-distribution-of-molecular-speeds', accessed: '2026-12-27' }, { author: 'NIST', title: 'CODATA Recommended Values of the Fundamental Physical Constants: 2022', publisher: 'National Institute of Standards and Technology', pages: 'Wall chart', url: 'https://physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-28' }]
  });
})();
