/* Картка fz-21-107. Модель: λ = h/p, p = √(2meU), нерелятивістська; смуги Δy = λL/d. */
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
  const H = 6.62607015e-34, C = 299792458, QE = 1.602176634e-19, ME = 9.1093837139e-31;
  const fromU = U => H / Math.sqrt(2 * ME * QE * U);
  const place = (dy, n) => { const r = rng(11), a = []; while (a.length < n) { const y = (r() - 0.5) * 1, w = Math.cos(Math.PI * y / dy) ** 2 * Math.exp(-((y / 0.3) ** 2)); if (r() < w) a.push([y, r()]); } return a; };
  const answer = (lam, d, Ls) => `λ = ${sci(lam)} м; Δy = ${sci(lam * Ls / d)} м`;

  VYDYVO.card({
    id: 'fz-21-107',
    title: 'Хвилі де Бройля та дифракція електронів',
    level: 3,
    tags: ['хвилі де Бройля', 'дифракція електронів', 'дві щілини', 'квантова фізика'],
    desc: 'Кожна частинка з імпульсом p має довжину хвилі λ = h/p. Електрони, пущені по одному крізь дві щілини, залишають окремі крапки, але з тисяч крапок виростають інтерференційні смуги. Межі: нерелятивістська область.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>λ</mi><mo>=</mo><mfrac><mi>h</mi><mi>p</mi></mfrac></mtd></mtr><mtr><mtd><mi>p</mi><mo>=</mo><msqrt><mn>2</mn><msub><mi>m</mi><mi>e</mi></msub><mi>e</mi><mi>U</mi></msqrt><mo>,</mo><mspace width="1em"/><mi>Δ</mi><mi>y</mi><mo>=</mo><mfrac><mrow><mi>λ</mi><mi>L</mi></mrow><mi>d</mi></mfrac></mtd></mtr></mtable></math>',
    vars: [['λ', 'довжина хвилі де Бройля', 'м'], ['p', 'імпульс', 'кг·м/с'], ['U', 'прискорювальна напруга', 'В'], ['d', 'відстань між щілинами', 'м'], ['L', 'відстань до екрана', 'м'], ['Δy', 'відстань між смугами', 'м']],
    params: [
      { key: 'U', label: 'Напруга U', unit: 'В', min: 50, max: 1000, step: 50, def: 600 },
      { key: 'd', label: 'Відстань між щілинами d', unit: 'нм', min: 100, max: 500, step: 10, def: 270 },
      { key: 'N', label: 'Кількість електронів', unit: '', min: 10, max: 600, step: 10, def: 300 }
    ],
    anim: {
      view: [360, 400],
      setup(svg, lib) {
        const el = { q: [] };
        el.wall = ln(lib, svg, 'var(--text)', 5); el.w2 = ln(lib, svg, 'var(--text)', 5); el.w3 = ln(lib, svg, 'var(--text)', 5); el.scr = ln(lib, svg, 'var(--muted)', 1.5);
        el.e = dot(lib, svg, 4, '#2563eb');
        for (let i = 0; i < 600; i++) el.q.push(dot(lib, svg, 1.6, '#2563eb'));
        cap(lib, svg, 'джерело', 8, 60); cap(lib, svg, 'щілини', 90, 18); cap(lib, svg, 'екран (1 мм, L = 1 м)', 196, 18);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        el.key = ''; el.pts = [];
        return el;
      },
      frame(t, p, el) {
        const lam = fromU(p.U), dy = lam * 1 / (p.d * 1e-9) * 1000, key = p.U + '_' + p.d;
        if (el.key !== key) { el.key = key; el.pts = place(dy, 600); }
        el.wall.set([[110, 30], [110, 136]]); el.w2.set([[110, 148], [110, 172]]); el.w3.set([[110, 184], [110, 290]]);
        el.scr.set([[200, 30], [350, 30], [350, 290], [200, 290], [200, 30]]);
        const n = Math.min(p.N, Math.floor((t % 12) / 10 * p.N) + 1);
        el.q.forEach((q, i) => { q.el.style.display = i < n ? '' : 'none'; if (i < n) q.set(204 + el.pts[i][1] * 142, 160 + el.pts[i][0] * 260); });
        const c = (t * 3) % 1; el.e.set(20 + 180 * c, 160);
        el.r1.set(8, 326, `λ = ${sci(lam * 1e9)} нм; n = ${n}`);
        el.r2.set(8, 352, `Δy = λL/d = ${fmt(+dy.toFixed(3))} мм`);
      }
    },
    example: p => { const lam = fromU(p.U); return { given: `U = ${fmt(p.U)} В; d = ${fmt(p.d)} нм; L = 1 м`, steps: [`p = √(2m·e·U) = ${sci(Math.sqrt(2 * ME * QE * p.U))} кг·м/с`, `λ = h/p = ${sci(lam)} м`, `Δy = λL/d = ${sci(lam / (p.d * 1e-9))} м`], answer: answer(lam, p.d * 1e-9, 1) }; },
    apply: {
      inputs: [
        { key: 'mode', label: 'Відомо', options: ['напругу (електрон)', 'масу і швидкість'], def: 0 },
        { key: 'U', label: 'Прискорювальна напруга U', unit: 'В', min: 0.001, max: 1e+9, def: 600, when: { mode: 0 } },
        { key: 'm', label: 'Маса m', unit: 'кг', min: 1e-35, max: 1e+6, def: 9.109e-31, when: { mode: 1 } },
        { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 0.001, max: 2.9e+8, def: 1e+7, when: { mode: 1 } },
        { key: 'd', label: 'Відстань між щілинами d', unit: 'нм', min: 0.001, max: 1e+9, def: 272 },
        { key: 'Ls', label: 'Відстань до екрана L', unit: 'м', min: 0.001, max: 1e+6, def: 1 }
      ],
      calc: v => { const el = v.mode === 0, pm = el ? Math.sqrt(2 * ME * QE * v.U) : v.m * v.v, lam = H / pm, d = v.d * 1e-9;
        const fast = el ? v.U > 1e4 : v.v > 3e7;
        return { warn: fast ? 'Швидкість близька до релятивістської: формула дає наближення.' : '', steps: [el ? `Дано: U = ${fmt(v.U)} В; d = ${fmt(v.d)} нм; L = ${fmt(v.Ls)} м` : `Дано: m = ${sci(v.m)} кг; v = ${sci(v.v)} м/с; d = ${fmt(v.d)} нм; L = ${fmt(v.Ls)} м`, el ? `p = √(2m·e·U) = ${sci(pm)} кг·м/с` : `p = mv = ${sci(pm)} кг·м/с`, `λ = h/p = ${sci(lam)} м`, `Δy = λL/d = ${sci(lam * v.Ls / d)} м`], result: answer(lam, d, v.Ls) }; },
      assumptions: ['λ = h/p; eΔV = p²/2m [1].', 'Максимуми: d sin θ = nλ [2]; для малих кутів відстань між смугами Δy = λL/d.', 'h, e, m_e — за таблицею NIST [3].', 'Положення крапок генеруються випадково за розподілом cos²; ширина щілин показана умовно.'],
      limits: ['Нерелятивістська область.', 'Геометрія в анімації не в масштабі.'],
      mistakes: ['Вважають, що кожен електрон залишає всю картину.', 'Беруть p = eU замість √(2meU).'],
      refs: [{ name: 'Електрони 600 В (приклад 6.15)', value: 'λ ≈ 0,050 нм', src: 2 }, { name: 'Дослід Девіссона — Джермера, 54 В', value: 'λ ≈ 1,67 Å', src: 1 }]
    },
    quiz: [
      { q: 'Напругу збільшили. Довжина хвилі електрона…', options: ['зменшилась', 'зросла'], right: 0, why: 'p росте, λ = h/p [1].' },
      { q: 'Напругу збільшили вчетверо. λ…', options: ['удвічі менша', 'вчетверо менша'], right: 0, why: 'λ ∝ 1/√U.' },
      { q: 'Один електрон на екрані дає…', options: ['одну крапку', 'слабкі смуги'], right: 0, why: 'Смуги виростають із багатьох крапок [2].' },
      { q: 'Щілини зблизили. Смуги…', options: ['ширше розставлені', 'густіші'], right: 0, why: 'Δy = λL/d.' },
      { q: 'Чому хвилі м’яча не помітні?', options: ['λ надзвичайно мала', 'м’яч не має імпульсу'], right: 0, why: 'Порядку 10⁻³⁴ м [1].' }
    ],
    related: ['fz-20-003', 'fz-21-001'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 6.5 «De Broglie’s Matter Waves»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 6.54, 6.61', url: 'https://openstax.org/books/university-physics-volume-3/pages/6-5-de-broglies-matter-waves', accessed: '2026-12-27' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 6.6 «Wave-Particle Duality»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Приклад 6.15', url: 'https://openstax.org/books/university-physics-volume-3/pages/6-6-wave-particle-duality', accessed: '2026-12-27' }, { author: 'National Institute of Standards and Technology', title: 'Fundamental Physical Constants, Complete Listing', publisher: 'National Institute of Standards and Technology', pages: 'h, c, e, m_e, k, σ, b', url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt', accessed: '2026-12-28' }]
  });
})();
