/* Картка fz-15-106. Модель: f = qB/(2πm), r = mv/(qB), E = q²B²R²/(2m); спектрометр: іони прискорені напругою U. Нерелятивістські швидкості. */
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
  const QE = 1.602176634e-19, MU = 1.66053906892e-27;
  const solve = (m, m2, q, B, U, R) => { const f = q * B / (2 * Math.PI * m), K = q * q * B * B * R * R / (2 * m), r1 = Math.sqrt(2 * m * U / q) / B, r2 = Math.sqrt(2 * m2 * U / q) / B; return { f, K, r1, r2, D: 2 * Math.abs(r2 - r1), vc: q * B * R / m / 299792458 }; };
  const steps = (m, m2, q, B, U, R) => { const s = solve(m, m2, q, B, U, R); return [
    `f = qB/(2πm) = ${sci(s.f)} Гц`,
    `E_вих = q²B²R²/(2m) = ${sci(s.K)} Дж = ${sci(s.K / QE / 1e6)} МеВ`,
    `r = mv/(qB), v = √(2qU/m): r₁ = ${sci(s.r1)} м; r₂ = ${sci(s.r2)} м`,
    `відстань між слідами Δ = 2|r₂ − r₁| = ${sci(s.D)} м`]; };
  const answer = (m, m2, q, B, U, R) => { const s = solve(m, m2, q, B, U, R); return `f = ${sci(s.f)} Гц; r₁ = ${sci(s.r1)} м; E = ${sci(s.K / QE / 1e6)} МеВ; Δ = ${sci(s.D)} м`; };

  VYDYVO.card({
    id: 'fz-15-106',
    title: 'Циклотрон і мас-спектрометр',
    level: 3,
    tags: ['циклотрон', 'мас-спектрометр', 'сила Лоренца', 'ізотопи', 'прискорювач'],
    desc: 'У магнітному полі заряджена частинка рухається по колу. У циклотроні напруга в щілині між дуантами розганяє її двічі за оберт, і радіус росте. У мас-спектрометрі важчий ізотоп описує більше півколо й падає в іншу точку. Межі: нерелятивістські швидкості.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>f</mi><mo>=</mo><mfrac><mrow><mi>q</mi><mi>B</mi></mrow><mrow><mn>2</mn><mi>π</mi><mi>m</mi></mrow></mfrac></mtd></mtr><mtr><mtd><mi>r</mi><mo>=</mo><mfrac><mrow><mi>m</mi><mi>v</mi></mrow><mrow><mi>q</mi><mi>B</mi></mrow></mfrac></mtd></mtr></mtable></math>',
    vars: [['f', 'циклотронна частота', 'Гц'], ['r, R', 'радіус траєкторії, радіус дуантів', 'м'], ['m, q', 'маса і заряд частинки', 'кг, Кл'], ['B', 'магнітна індукція', 'Тл'], ['U', 'прискорювальна напруга', 'В']],
    params: [
      { key: 'B', label: 'Поле B', unit: 'Тл', min: 0.5, max: 2, step: 0.1, def: 1 },
      { key: 'U', label: 'Напруга U', unit: 'кВ', min: 5, max: 50, step: 5, def: 20 },
      { key: 'A', label: 'Маса іона', unit: 'а. о. м.', min: 2, max: 22, step: 1, def: 20 },
      { key: 'z', label: 'Заряд іона', unit: 'e', min: 1, max: 2, step: 1, def: 1 }
    ],
    anim: {
      view: [360, 440],
      setup(svg, lib) {
        const el = {};
        el.d1 = ln(lib, svg, 'var(--muted)', 2, { fill: 'rgba(148,163,184,.15)' }); el.d2 = ln(lib, svg, 'var(--muted)', 2, { fill: 'rgba(148,163,184,.15)' });
        el.sp = ln(lib, svg, '#2563eb', 2); el.p = dot(lib, svg, 5, '#dc2626');
        cap(lib, svg, 'циклотрон: дуанти', 8, 18);
        el.det = ln(lib, svg, 'var(--text)', 3); el.a = ln(lib, svg, '#2563eb', 2.5); el.b = ln(lib, svg, '#dc2626', 2.5); el.pa = dot(lib, svg, 4, '#2563eb'); el.pb = dot(lib, svg, 4, '#dc2626');
        cap(lib, svg, 'спектрометр: маса A (синій) і A + 2 (червоний)', 8, 228);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const m = p.A * MU, q = p.z * QE, U = p.U * 1000, cx = 180, cy = 115, Rm = 88;
        const dee = s => { const a = []; for (let k = 0; k <= 30; k++) { const f = k / 30 * Math.PI - Math.PI / 2; a.push([cx + s * (7 + 90 * Math.cos(f)), cy + 90 * Math.sin(f)]); } a.push(a[0]); return a; };
        el.d1.set(dee(1)); el.d2.set(dee(-1));
        const r1px = Math.sqrt(2 * m * U / q) / p.B * 250, N = Math.max(1, Math.min(60, Math.floor((Rm / r1px) ** 2)));
        const g = Math.min(1, (t % 8) / 7), upto = g * N, pts = [];
        let last = [cx, cy], x = cx;
        for (let n = 0; n < upto; n++) { const r = Math.min(Rm, r1px * Math.sqrt(n + 1)), s = n % 2 ? -1 : 1, ox = x - s * 0, c0 = [cx, cy]; const frac = Math.min(1, upto - n); for (let k = 0; k <= 16 * frac; k++) { const f = k / 16 * Math.PI, pt = [c0[0] + s * r * Math.sin(f), c0[1] - s * r * Math.cos(f)]; pts.push(pt); last = pt; } }
        el.sp.set(pts.length ? pts : [[cx, cy], [cx, cy]]); el.p.set(last[0], last[1]);
        const k = 1400, ra = Math.min(160, Math.sqrt(2 * m * U / q) / p.B * k), rb = Math.min(160, Math.sqrt(2 * (p.A + 2) * MU * U / q) / p.B * k), y0 = 250, x0 = 20;
        const h = Math.min(1, (t % 4) / 3), arc = (r) => { const a = []; for (let i = 0; i <= 40; i++) { const f = i / 40 * h * Math.PI; a.push([x0 + r * (1 - Math.cos(f)), y0 + r * 0.68 * Math.sin(f)]); } return a; };
        el.det.set([[10, y0], [350, y0]]); const A = arc(ra), Bb = arc(rb); el.a.set(A); el.b.set(Bb); el.pa.set(A[40][0], A[40][1]); el.pb.set(Bb[40][0], Bb[40][1]);
        const s = solve(m, (p.A + 2) * MU, q, p.B, U, 0.5);
        el.r1.set(8, 376, `f = ${fmt(+(s.f / 1e6).toFixed(2))} МГц`);
        el.r2.set(8, 400, `r₁ = ${fmt(+(s.r1 * 100).toFixed(2))} см; r₂ = ${fmt(+(s.r2 * 100).toFixed(2))} см`);
        el.r3.set(8, 426, `між слідами Δ = ${fmt(+(s.D * 1000).toFixed(2))} мм`);
      }
    },
    example: p => { const m = p.A * MU, m2 = (p.A + 2) * MU, q = p.z * QE, U = p.U * 1000; return { given: `m = ${fmt(p.A)} а. о. м.; m₂ = ${fmt(p.A + 2)} а. о. м.; q = ${fmt(p.z)}e; B = ${fmt(p.B)} Тл; U = ${fmt(p.U)} кВ; R = 0,5 м`, steps: steps(m, m2, q, p.B, U, 0.5), answer: answer(m, m2, q, p.B, U, 0.5) }; },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса частинки m', unit: 'кг', min: 1e-31, max: 1e-20, def: 3.3198e-26 },
        { key: 'm2', label: 'Маса другого ізотопу m₂', unit: 'кг', min: 1e-31, max: 1e-20, def: 3.6518e-26 },
        { key: 'q', label: 'Заряд q', unit: 'Кл', min: 1e-20, max: 1e-15, def: 1.602e-19 },
        { key: 'B', label: 'Поле B', unit: 'Тл', min: 1e-6, max: 100, def: 0.5 },
        { key: 'U', label: 'Напруга U', unit: 'В', min: 0, max: 1e+9, def: 1000 },
        { key: 'R', label: 'Радіус дуантів R', unit: 'м', min: 1e-3, max: 1e+4, def: 0.5 }
      ],
      calc: v => { const s = solve(v.m, v.m2, v.q, v.B, v.U, v.R); return { warn: s.vc > 0.1 ? 'Швидкість на виході понад 0,1c: потрібна релятивістська поправка.' : '', steps: [`Дано: m = ${sci(v.m)} кг; m₂ = ${sci(v.m2)} кг; q = ${sci(v.q)} Кл; B = ${fmt(v.B)} Тл; U = ${fmt(v.U)} В; R = ${fmt(v.R)} м`, ...steps(v.m, v.m2, v.q, v.B, v.U, v.R)], result: answer(v.m, v.m2, v.q, v.B, v.U, v.R) }; },
      assumptions: ['r = mv/(qB), T = 2πm/(qB), E_макс = q²B²R²/(2m) — рівняння 11.32–11.35 [1].', 'За замовчуванням ²⁰Ne (19,992440 а. о. м.) і ²²Ne (21,991385 а. о. м.) [2]; 1 а. о. м. = 1,66053906892·10⁻²⁷ кг [3].', 'Припущення картки: іони в спектрометрі прискорюються з місця напругою U (qU = mv²/2), після півкола сліди розділені на Δ = 2|r₂ − r₁|.'],
      limits: ['Швидкості значно менші за швидкість світла.', 'Прискорення в щілині миттєве; фокусування пучка не враховано.', 'Масу іона взято рівною масі атома.', 'Масштаб анімації умовний.'],
      mistakes: ['Вважають, що період залежить від радіуса.', 'Підставляють масу в а. о. м. замість кілограмів.'],
      refs: [{ name: 'α-частинки, B = 1,8 Тл, R = 0,5 м', value: 'E ≈ 39 МеВ', src: 1 }, { name: '²⁰Ne', value: '19,992440 а. о. м.', src: 2 }]
    },
    quiz: [
      { q: 'Частинка прискорилась. Період обертання в циклотроні…', options: ['той самий', 'менший'], right: 0, why: 'T = 2πm/(qB) [1].' },
      { q: 'Магнітне поле змінює…', options: ['напрям швидкості', 'кінетичну енергію'], right: 0, why: 'Сила перпендикулярна до швидкості.' },
      { q: 'Важчий ізотоп у спектрометрі описує…', options: ['більше півколо', 'менше півколо'], right: 0, why: 'r росте з масою.' },
      { q: 'B подвоїли. Радіус…', options: ['×2', '×0,5'], right: 1, why: 'r = mv/(qB).' },
      { q: 'Де частинка отримує енергію в циклотроні?', options: ['у щілині між дуантами', 'усередині дуантів'], right: 0, why: 'Там є електричне поле.' }
    ],
    related: ['fz-15-002', 'fz-15-105'],
    checked: '2026-12-28',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 11.7 «Applications of Magnetic Forces and Fields»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 11.31–11.35, приклад 11.10', url: 'https://openstax.org/books/university-physics-volume-2/pages/11-7-applications-of-magnetic-forces-and-fields', accessed: '2026-12-27' }, { author: 'NIST', title: 'Atomic Weights and Isotopic Compositions for Neon', publisher: 'National Institute of Standards and Technology', pages: 'Ne-20, Ne-22', url: 'https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl?ele=Ne', accessed: '2026-12-28' }, { author: 'NIST', title: 'CODATA Recommended Values of the Fundamental Physical Constants: 2022', publisher: 'National Institute of Standards and Technology', pages: 'Wall chart', url: 'https://physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-28' }]
  });
})();
