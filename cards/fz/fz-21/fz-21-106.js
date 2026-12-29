/* Картка fz-21-106. Модель: λ_min = hc/(eU); I = I0·e^(−μx). Форма гальмівного спектра якісна. */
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
  const AN = [{ n: 'мідь', k: 8.048, edge: 8.979 }, { n: 'молібден', k: 17.479, edge: 20.000 }, { n: 'вольфрам', k: 59.318, edge: 69.525 }];
  const lmin = U => H * C / (QE * U * 1000) * 1e9;
  const steps = (U, I0, mu, x) => [`λ_min = hc/(eU) = ${sci(lmin(U))} нм`, `I/I₀ = e^(−μx) = e^(−${fmt(mu)}·${fmt(x)}) = ${sci(Math.exp(-mu * x))}`, `I = ${sci(I0 * Math.exp(-mu * x))}`];
  const answer = (U, I0, mu, x) => `λ_min = ${sci(lmin(U))} нм; I/I₀ = ${sci(Math.exp(-mu * x))}; I = ${sci(I0 * Math.exp(-mu * x))}`;

  VYDYVO.card({
    id: 'fz-21-106',
    title: 'Рентгенівське випромінювання',
    level: 3,
    tags: ['рентгенівське випромінювання', 'гальмівне випромінювання', 'характеристичні лінії', 'ослаблення'],
    desc: 'Швидкі електрони, гальмуючи в аноді, випромінюють суцільний спектр із гострою короткохвильовою межею. Вибиваючи електрони з внутрішніх оболонок, вони дають ще й лінії, характерні для матеріалу. Проходячи крізь речовину, промені слабшають за експонентою. Межі: не є дозиметричним розрахунком.',
    formula: '<math display="block"><mtable><mtr><mtd><msub><mi>λ</mi><mtext>min</mtext></msub><mo>=</mo><mfrac><mrow><mi>h</mi><mi>c</mi></mrow><mrow><mi>e</mi><mi>U</mi></mrow></mfrac></mtd></mtr><mtr><mtd><mi>I</mi><mo>=</mo><msub><mi>I</mi><mn>0</mn></msub><msup><mi>e</mi><mrow><mo>−</mo><mi>μ</mi><mi>x</mi></mrow></msup></mtd></mtr></mtable></math>',
    vars: [['U', 'напруга трубки', 'В'], ['λ_min', 'найменша довжина хвилі', 'м'], ['I₀, I', 'інтенсивність до і після шару', ''], ['μ', 'лінійний коефіцієнт ослаблення', 'см⁻¹'], ['x', 'товщина шару', 'см']],
    params: [
      { key: 'U', label: 'Напруга U', unit: 'кВ', min: 10, max: 100, step: 5, def: 80 },
      { key: 'a', label: 'Анод: 1 Cu, 2 Mo, 3 W', unit: '', min: 1, max: 3, step: 1, def: 3 },
      { key: 'x', label: 'Товщина об’єкта x', unit: 'см', min: 0, max: 10, step: 0.5, def: 3 }
    ],
    anim: {
      view: [360, 440],
      setup(svg, lib) {
        const el = { q: [] };
        el.ax = ln(lib, svg, 'var(--muted)', 1.5); el.sp = ln(lib, svg, '#2563eb', 2); el.ln = ln(lib, svg, '#dc2626', 3); el.lim = ln(lib, svg, '#f59e0b', 1.5, { strokeDasharray: '4 3' });
        el.obj = ln(lib, svg, 'var(--muted)', 1.5, { fill: 'rgba(148,163,184,.4)' });
        for (let i = 0; i < 40; i++) el.q.push(dot(lib, svg, 3, '#7c3aed'));
        cap(lib, svg, 'спектр (енергія фотонів 0–100 кеВ)', 8, 18); cap(lib, svg, 'просвічування (μ умовний: 0,2 см⁻¹)', 8, 220);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const an = AN[p.a - 1], X = E => 20 + E * 3.2, br = E => E > 0 && E < p.U ? (p.U - E) / p.U * (1 - Math.exp(-((E / 12) ** 2))) * (0.4 + 0.6 * p.U / 100) : 0;
        el.ax.set([[20, 34], [20, 180], [340, 180]]);
        const s = []; for (let E = 0; E <= 100; E += 0.5) s.push([X(E), 180 - 150 * br(E)]); el.sp.set(s);
        const lines = p.U > an.edge;
        el.ln.set(lines ? [[X(an.k), 180 - 150 * br(an.k)], [X(an.k), 180 - 150 * Math.min(0.95, br(an.k) + 0.35)]] : []);
        el.lim.set([[X(p.U), 40], [X(p.U), 180]]);
        const w = p.x * 18, x0 = 130, k = Math.exp(-0.2 * p.x);
        el.obj.set(w ? [[x0, 232], [x0 + w, 232], [x0 + w, 340], [x0, 340], [x0, 232]] : []);
        el.q.forEach((q, i) => { const x = 20 + (t * 90 + i * 53) % 320, depth = Math.max(0, Math.min(w, x - x0)) / 18, pass = ((i * 17) % 40) / 40 < Math.exp(-0.2 * depth); q.el.style.display = pass ? '' : 'none'; q.set(x, 244 + (i % 8) * 12); });
        el.r1.set(8, 374, `λ_min = ${sci(lmin(p.U))} нм`);
        el.r2.set(8, 400, lines ? `${an.n}: лінія Kα ${fmt(an.k)} кеВ` : `${an.n}: напруги замало для K-ліній`);
        el.r3.set(8, 426, `крізь об’єкт проходить ${fmt(Math.round(k * 100))} %`);
      }
    },
    example: p => ({ given: `U = ${fmt(p.U)} кВ; I₀ = 100; μ = 0,2 см⁻¹ (умовне); x = ${fmt(p.x)} см`, steps: steps(p.U, 100, 0.2, p.x), answer: answer(p.U, 100, 0.2, p.x) }),
    apply: {
      inputs: [
        { key: 'U', label: 'Напруга трубки U', unit: 'кВ', min: 0.1, max: 1000, def: 100 },
        { key: 'I0', label: 'Початкова інтенсивність I₀', unit: '', min: 0, max: 1e+30, def: 100 },
        { key: 'mu', label: 'Коефіцієнт ослаблення μ (з довідника)', unit: 'см⁻¹', min: 0, max: 1e+9, def: 0.2 },
        { key: 'x', label: 'Товщина x', unit: 'см', min: 0, max: 1e+6, def: 3 }
      ],
      calc: v => ({ warn: 'Значення μ залежить від речовини та енергії фотонів: беріть його з довідника.', steps: [`Дано: U = ${fmt(v.U)} кВ; I₀ = ${fmt(v.I0)}; μ = ${fmt(v.mu)} см⁻¹; x = ${fmt(v.x)} см`, ...steps(v.U, v.I0, v.mu, v.x)], result: answer(v.U, v.I0, v.mu, v.x) }),
      assumptions: ['E_max = hf_max = eU, λ = hc/E [1].', 'Гальмівний і характеристичний спектр [2].', 'I/I₀ = exp[−(μ/ρ)·(ρx)] = e^(−μx) [3].', 'Kα₁: Cu 8,048, Mo 17,479, W 59,318 кеВ [4].', 'K-край: Cu 8,979 [5], Mo 20,000 [6], W 69,525 кеВ [7]; K-лінії з’являються, коли eU більша за K-край.', 'Форма суцільного спектра та висота лінії якісні; μ = 0,2 см⁻¹ в анімації умовний.'],
      limits: ['Вузький пучок одної енергії для формули ослаблення.', 'L-лінії не показано.', 'Не є дозиметричним розрахунком.'],
      mistakes: ['Вважають, що λ_min залежить від матеріалу анода.', 'Зменшують інтенсивність лінійно з товщиною.'],
      refs: [{ name: 'Напруга 100 кВ', value: 'E_max = 100 кеВ', src: 1 }, { name: 'K-край вольфраму', value: '69,525 кеВ', src: 7 }]
    },
    quiz: [
      { q: 'Напругу подвоїли. λ_min…', options: ['зменшилась удвічі', 'зросла удвічі'], right: 0, why: 'λ_min = hc/(eU) [1].' },
      { q: 'Положення характеристичних ліній визначає…', options: ['матеріал анода', 'струм трубки'], right: 0, why: '[2].' },
      { q: 'Шар x пропускає половину. Шар 2x пропускає…', options: ['чверть', 'нічого'], right: 0, why: 'Експонента [3].' },
      { q: 'Суцільний спектр виникає через…', options: ['гальмування електронів', 'нагрівання анода'], right: 0, why: '[2].' },
      { q: 'Кістка на знімку світліша, бо вона…', options: ['сильніше ослаблює промені', 'сама світиться'], right: 0, why: 'Більший μ.' }
    ],
    related: ['fz-21-001', 'fz-21-003'],
    checked: '2026-12-28',
    sources: [{ author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 30.4 «X Rays: Atomic Origins and Applications»', publisher: 'Houston: OpenStax', year: 2022, pages: 'E_max = qV', url: 'https://openstax.org/books/college-physics-2e/pages/30-4-x-rays-atomic-origins-and-applications', accessed: '2026-12-27' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 8.5 «Atomic Spectra and X-rays»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Гальмівне та характеристичне випромінювання', url: 'https://openstax.org/books/university-physics-volume-3/pages/8-5-atomic-spectra-and-x-rays', accessed: '2026-12-27' }, { author: 'J. H. Hubbell, S. M. Seltzer', title: 'X-Ray Mass Attenuation Coefficients, розд. 2', publisher: 'National Institute of Standards and Technology', pages: 'Рівняння 1', url: 'https://pml.nist.gov/PhysRefData/XrayMassCoef/chap2.html', accessed: '2026-12-28' }, { author: 'LSU CAMD', title: 'X-Ray Emission Line Energies Chart by Element', publisher: 'Louisiana State University', pages: 'Cu, Mo, W', url: 'https://ccell.lsu.edu/camd/files/X-Ray_Emission_Line_Energies_Chart_ByElement.pdf', accessed: '2026-12-28' }, { author: 'J. H. Hubbell, S. M. Seltzer', title: 'X-Ray Mass Attenuation Coefficients: Copper', publisher: 'National Institute of Standards and Technology', pages: 'K-край поглинання', url: 'https://pml.nist.gov/PhysRefData/XrayMassCoef/ElemTab/z29.html', accessed: '2026-12-28' }, { author: 'J. H. Hubbell, S. M. Seltzer', title: 'X-Ray Mass Attenuation Coefficients: Molybdenum', publisher: 'National Institute of Standards and Technology', pages: 'K-край поглинання', url: 'https://pml.nist.gov/PhysRefData/XrayMassCoef/ElemTab/z42.html', accessed: '2026-12-28' }, { author: 'J. H. Hubbell, S. M. Seltzer', title: 'X-Ray Mass Attenuation Coefficients: Tungsten', publisher: 'National Institute of Standards and Technology', pages: 'K-край поглинання', url: 'https://pml.nist.gov/PhysRefData/XrayMassCoef/ElemTab/z74.html', accessed: '2026-12-28' }]
  });
})();
