/* Картка fz-21-109. Модель: нескінченно глибока одновимірна яма, E_n = n²h²/(8mL²). */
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
  const E = (n, L, m) => n * n * H * H / (8 * m * ME * L * L) / QE;
  const answer = (L, m, n, k) => { const a = E(n, L * 1e-9, m), b = E(k, L * 1e-9, m); return `E_n = ${sci(a)} еВ; E_n′ = ${sci(b)} еВ; ${n === k ? 'переходу немає' : `λ = ${sci(H * C / (Math.abs(a - b) * QE) * 1e9)} нм`}`; };
  const steps = (L, m, n, k) => { const a = E(n, L * 1e-9, m), b = E(k, L * 1e-9, m); const s = [`E_n = n²h²/(8mL²) = ${fmt(n)}²·h²/(8·${fmt(m)}·m_e·(${fmt(L)}·10⁻⁹)²) = ${sci(a)} еВ`, `E_n′ = ${fmt(k)}²·h²/(8mL²) = ${sci(b)} еВ`]; if (n !== k) s.push(`ΔE = |E_n − E_n′| = ${sci(Math.abs(a - b))} еВ`, `λ = hc/ΔE = ${sci(H * C / (Math.abs(a - b) * QE) * 1e9)} нм`); return s; };

  VYDYVO.card({
    id: 'fz-21-109',
    title: 'Частинка в потенціальній ямі',
    level: 4,
    tags: ['потенціальна яма', 'хвильова функція', 'рівні енергії', 'квантування', 'квантова фізика'],
    desc: 'Частинка, замкнена між двома непроникними стінками, може мати лише стоячі хвилі з цілим числом півхвиль. Тому її енергія набуває окремих значень. Переходячи на нижчий рівень, вона випромінює фотон. Межі: нескінченно глибока одновимірна яма.',
    formula: '<math display="block"><mtable><mtr><mtd><msub><mi>E</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><msup><mi>n</mi><mn>2</mn></msup><msup><mi>h</mi><mn>2</mn></msup></mrow><mrow><mn>8</mn><mi>m</mi><msup><mi>L</mi><mn>2</mn></msup></mrow></mfrac></mtd></mtr><mtr><mtd><msub><mi>ψ</mi><mi>n</mi></msub><mo>=</mo><msqrt><mfrac><mn>2</mn><mi>L</mi></mfrac></msqrt><mi>sin</mi><mfrac><mrow><mi>n</mi><mi>π</mi><mi>x</mi></mrow><mi>L</mi></mfrac></mtd></mtr></mtable></math>',
    vars: [['E_n', 'енергія рівня', 'Дж'], ['n', 'номер рівня', ''], ['m', 'маса частинки', 'кг'], ['L', 'ширина ями', 'м'], ['ψ_n', 'хвильова функція', 'м^(−1/2)']],
    params: [
      { key: 'L', label: 'Ширина ями L', unit: 'нм', min: 0.3, max: 2, step: 0.1, def: 1 },
      { key: 'n', label: 'Номер рівня n', unit: '', min: 1, max: 5, step: 1, def: 3 },
      { key: 'm', label: 'Маса (у масах електрона)', unit: 'mₑ', min: 0.5, max: 10, step: 0.5, def: 1 }
    ],
    anim: {
      view: [360, 420],
      setup(svg, lib) {
        const el = { lv: [] };
        el.wall = ln(lib, svg, 'var(--text)', 4); el.psi = ln(lib, svg, '#2563eb', 2.5); el.pr = ln(lib, svg, '#dc2626', 2, { fill: 'rgba(220,38,38,.15)' });
        for (let i = 0; i < 5; i++) el.lv.push(ln(lib, svg, 'var(--muted)', 1.5));
        el.ph = ln(lib, svg, '#d97706', 2);
        cap(lib, svg, 'ψ (синя) та |ψ|² (червона)', 8, 18); cap(lib, svg, 'рівні n = 1…5', 8, 210);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const w = 60 + p.L * 120, x0 = 180 - w / 2, psi = [], pr = [[x0, 180]];
        for (let i = 0; i <= 120; i++) { const u = i / 120, s = Math.sin(p.n * Math.PI * u); psi.push([x0 + u * w, 75 - 40 * s * Math.cos(t * 2 * Math.sqrt(p.n))]); pr.push([x0 + u * w, 180 - 40 * s * s]); }
        pr.push([x0 + w, 180], [x0, 180]);
        el.wall.set([[x0, 26], [x0, 180], [x0 + w, 180], [x0 + w, 26]]); el.psi.set(psi); el.pr.set(pr);
        const Y = n => 358 - n * n * 5.4;
        el.lv.forEach((q, i) => { const n = i + 1; q.set([[60, Y(n)], [280, Y(n)]]); q.el.style.stroke = n === p.n ? '#2563eb' : 'var(--muted)'; q.el.style.strokeWidth = n === p.n ? '3' : '1.2'; });
        const ph = [];
        if (p.n > 1) { const y = Y(p.n) + (Y(1) - Y(p.n)) * ((t % 2) / 2), x = 200 + 130 * Math.max(0, (t % 2) - 1); if (t % 2 < 1) { ph.push([200, Y(p.n)], [200, Y(1)]); } else for (let i = 0; i <= 30; i++) ph.push([x - 30 + i, Y(1) - 14 + 6 * Math.sin(i * 0.8)]); }
        el.ph.set(ph);
        el.r1.set(8, 388, `E_${p.n} = ${sci(E(p.n, p.L * 1e-9, p.m))} еВ`);
        el.r2.set(8, 412, p.n > 1 ? `фотон ${p.n}→1: λ = ${sci(H * C / ((E(p.n, p.L * 1e-9, p.m) - E(1, p.L * 1e-9, p.m)) * QE) * 1e9)} нм` : 'основний стан: нижче рівнів немає');
      }
    },
    example: p => ({ given: `L = ${fmt(p.L)} нм; m = ${fmt(p.m)} mₑ; n = ${fmt(p.n)}; n′ = 1`, steps: steps(p.L, p.m, p.n, 1), answer: answer(p.L, p.m, p.n, 1) }),
    apply: {
      inputs: [
        { key: 'L', label: 'Ширина ями L', unit: 'нм', min: 1e-6, max: 1e+6, def: 1 },
        { key: 'm', label: 'Маса (у масах електрона)', unit: 'mₑ', min: 0.001, max: 1e+6, def: 1 },
        { key: 'n', label: 'Рівень n', unit: '', min: 1, max: 1000, step: 1, def: 2 },
        { key: 'k', label: 'Рівень n′', unit: '', min: 1, max: 1000, step: 1, def: 1 }
      ],
      calc: v => ({ warn: !Number.isInteger(v.n) || !Number.isInteger(v.k) ? 'Номери рівнів — цілі числа.' : '', steps: [`Дано: L = ${fmt(v.L)} нм; m = ${fmt(v.m)} mₑ; n = ${fmt(v.n)}; n′ = ${fmt(v.k)}`, ...steps(v.L, v.m, v.n, v.k)], result: answer(v.L, v.m, v.n, v.k) }),
      assumptions: ['E_n = n²π²ħ²/(2mL²) = n²h²/(8mL²); ψ_n = √(2/L)·sin(nπx/L) [1].', 'h, c, e, m_e — за таблицею NIST [2].', 'Енергія фотона дорівнює різниці рівнів.', 'Правила відбору переходів не розглядаються.'],
      limits: ['Стінки нескінченно високі.', 'Один вимір, одна частинка, нерелятивістськи.'],
      mistakes: ['Вважають, що можлива енергія, рівна нулю (n = 0).', 'Беруть E_n ∝ n замість n².'],
      refs: [{ name: 'Протон у ямі 10⁻¹⁴ м (приклад 7.8)', value: 'E₁ ≈ 2,05 МеВ', src: 1 }]
    },
    quiz: [
      { q: 'Ширину ями подвоїли. Енергії рівнів…', options: ['зменшились у 4 рази', 'зменшились у 2 рази'], right: 0, why: 'E ∝ 1/L² [1].' },
      { q: 'E₃/E₁ =', options: ['9', '3'], right: 0, why: 'E ∝ n².' },
      { q: 'Скільки півхвиль у стані n = 4?', options: ['4', '2'], right: 0, why: '[1].' },
      { q: 'Чи може частинка в ямі мати нульову енергію?', options: ['ні', 'так'], right: 0, why: 'Найменший рівень n = 1.' },
      { q: '|ψ|² показує…', options: ['густину ймовірності знайти частинку', 'заряд стінки'], right: 0, why: '[1].' }
    ],
    related: ['fz-21-108', 'fz-21-110'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 7.4 «The Quantum Particle in a Box»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 7.41, 7.43; приклад 7.8', url: 'https://openstax.org/books/university-physics-volume-3/pages/7-4-the-quantum-particle-in-a-box', accessed: '2026-12-27' }, { author: 'National Institute of Standards and Technology', title: 'Fundamental Physical Constants, Complete Listing', publisher: 'National Institute of Standards and Technology', pages: 'h, ħ, c, e, m_e, k', url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt', accessed: '2026-12-28' }]
  });
})();
