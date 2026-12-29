/* Картка fz-12-107. Модель: D = kT/(6πηr); <x²> = 2Dt. Сферична частинка, спокійна рідина. */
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
  const KB = 1.380649e-23;
  const solve = (T, eta, r, t) => { const D = KB * T / (6 * Math.PI * eta * r); return { D, x: Math.sqrt(2 * D * t) }; };
  const steps = (T, eta, r, t) => { const q = solve(T, eta, r, t); return [
    `D = kT/(6πηr) = ${sci(q.D)} м²/с`,
    `⟨x²⟩ = 2Dt → x = √(2Dt) = ${sci(q.x)} м`]; };
  const answer = (T, eta, r, t) => { const q = solve(T, eta, r, t); return `D = ${sci(q.D)} м²/с; x = ${sci(q.x)} м`; };

  VYDYVO.card({
    id: 'fz-12-107',
    title: 'Броунівський рух і дифузія',
    level: 1,
    tags: ['броунівський рух', 'дифузія', 'коефіцієнт дифузії', 'в’язкість'],
    desc: 'Частинка в рідині безладно смикається: молекули б’ють її з різних боків нерівномірно. Так само молекули домішок поступово перемішуються — це дифузія. Типове зміщення росте як корінь із часу. Межі: сферична частинка, спокійна рідина.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>D</mi><mo>=</mo><mfrac><mrow><mi>k</mi><mi>T</mi></mrow><mrow><mn>6</mn><mi>π</mi><mi>η</mi><mi>r</mi></mrow></mfrac></mtd></mtr><mtr><mtd><mo>⟨</mo><msup><mi>x</mi><mn>2</mn></msup><mo>⟩</mo><mo>=</mo><mn>2</mn><mi>D</mi><mi>t</mi></mtd></mtr></mtable></math>',
    vars: [['D', 'коефіцієнт дифузії', 'м²/с'], ['T', 'температура', 'К'], ['η', 'в’язкість рідини', 'Па·с'], ['r', 'радіус частинки', 'м'], ['x, t', 'середньоквадратичне зміщення вздовж осі та час', 'м, с']],
    params: [
      { key: 'T', label: 'Температура T', unit: 'К', min: 273, max: 373, step: 5, def: 293 },
      { key: 'r', label: 'Радіус частинки r', unit: 'мкм', min: 0.1, max: 2, step: 0.1, def: 0.5 },
      { key: 'e', label: 'В’язкість η', unit: 'мПа·с', min: 0.2, max: 2, step: 0.1, def: 1 },
      { key: 't', label: 'Час t', unit: 'с', min: 1, max: 60, step: 1, def: 10 }
    ],
    anim: {
      view: [360, 440],
      setup(svg, lib) {
        const R = rng(7), el = { m: [], d: [], walk: [[0, 0]], seed: [] };
        const nrm = () => Math.sqrt(-2 * Math.log(R())) * Math.cos(2 * Math.PI * R());
        for (let i = 0; i < 240; i++) { const a = el.walk[i]; el.walk.push([a[0] + nrm(), a[1] + nrm()]); }
        el.box = ln(lib, svg, 'var(--muted)', 1.5); el.tr = ln(lib, svg, '#2563eb', 1.5);
        for (let i = 0; i < 40; i++) el.m.push(dot(lib, svg, 2.5, 'var(--muted)'));
        el.big = dot(lib, svg, 8, '#f59e0b');
        cap(lib, svg, 'слід великої частинки', 14, 20);
        el.box2 = ln(lib, svg, 'var(--muted)', 1.5);
        for (let i = 0; i < 120; i++) { el.d.push(dot(lib, svg, 3, i < 60 ? '#dc2626' : '#2563eb')); el.seed.push([R(), R(), nrm(), nrm()]); }
        cap(lib, svg, 'дві домішки змішуються', 14, 252);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const q = solve(p.T, p.e / 1000, p.r * 1e-6, p.t), c = Math.min(1, (t % 10) / 8), n = Math.floor(c * 240);
        const s = 5.5 * q.x / 3e-6, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
        el.box.set([[10, 30], [350, 30], [350, 220], [10, 220], [10, 30]]);
        const pt = i => [clamp(180 + el.walk[i][0] * s * 0.6, 14, 346), clamp(125 + el.walk[i][1] * s * 0.6, 34, 216)];
        const tr = [[180, 125]]; for (let i = 0; i <= n; i++) tr.push(pt(i)); el.tr.set(tr);
        const at = pt(n); el.big.set(at[0], at[1]);
        const amp = Math.sqrt(p.T / 293) * 6;
        el.m.forEach((m, i) => { const x = 20 + (i * 83) % 320, y = 40 + (i * 47) % 170; m.set(x + amp * Math.sin(t * (5 + i % 4) + i), y + amp * Math.cos(t * (4 + i % 5) + 2 * i)); });
        el.box2.set([[10, 262], [350, 262], [350, 382], [10, 382], [10, 262]]);
        const spread = 55 * Math.sqrt(c) * Math.min(3, q.x / 3e-6);
        const fold = (v, a, b) => { const L = b - a; let u = ((v - a) % (2 * L) + 2 * L) % (2 * L); return a + (u > L ? 2 * L - u : u); };
        el.d.forEach((d, i) => { const z = el.seed[i], x0 = i < 60 ? 14 + z[0] * 162 : 184 + z[0] * 162; d.set(fold(x0 + z[2] * spread, 14, 346), fold(266 + z[1] * 112 + z[3] * spread, 266, 378)); });
        el.r1.set(8, 408, `D = ${sci(q.D)} м²/с`);
        el.r2.set(8, 430, `за ${fmt(p.t)} с: x = ${fmt(+(q.x * 1e6).toFixed(2))} мкм`);
      }
    },
    example: p => ({ given: `T = ${fmt(p.T)} К; r = ${fmt(p.r)} мкм; η = ${fmt(p.e)} мПа·с; t = ${fmt(p.t)} с`, steps: steps(p.T, p.e / 1000, p.r * 1e-6, p.t), answer: answer(p.T, p.e / 1000, p.r * 1e-6, p.t) }),
    apply: {
      inputs: [
        { key: 'T', label: 'Температура T', unit: 'К', min: 1, max: 1e+5, def: 293.15 },
        { key: 'eta', label: 'В’язкість η', unit: 'Па·с', min: 1e-7, max: 1e+6, def: 0.001002 },
        { key: 'r', label: 'Радіус r', unit: 'м', min: 1e-11, max: 1, def: 5e-7 },
        { key: 't', label: 'Час t', unit: 'с', min: 0, max: 1e+12, def: 60 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: T = ${fmt(v.T)} К; η = ${sci(v.eta)} Па·с; r = ${sci(v.r)} м; t = ${fmt(v.t)} с`, ...steps(v.T, v.eta, v.r, v.t)], result: answer(v.T, v.eta, v.r, v.t) }),
      assumptions: ['D = kT/(6πηr) — співвідношення Стокса–Ейнштейна [1].', 'x_rms = √(2Dt) — рівняння 12.58 [2].', 'Вода при 20 °C: η = 1,002 мПа·с [3].', 'k = 1,380649·10⁻²³ Дж/К [4].'],
      limits: ['Частинка сферична, рідина нерухома.', 'Рух і змішування в анімації умовні, масштаб перебільшено.', 'x — зміщення вздовж однієї осі.'],
      mistakes: ['Вважають, що зміщення пропорційне часу, а не √t.', 'Підставляють діаметр замість радіуса.'],
      refs: [{ name: 'Вода, 20 °C', value: 'η = 1,002 мПа·с', src: 3 }, { name: 'Кисень у воді, 20 °C', value: 'D ≈ 1,0·10⁻⁹ м²/с', src: 2 }]
    },
    quiz: [
      { q: 'Чому рухається броунівська частинка?', options: ['удари молекул', 'вона жива'], right: 0, why: 'Удари з боків не врівноважені.' },
      { q: 'Час збільшили в 4 рази. Типове зміщення…', options: ['×4', '×2'], right: 1, why: 'x ∝ √t [2].' },
      { q: 'Частинка більша. D…', options: ['менший', 'більший'], right: 0, why: 'D ∝ 1/r.' },
      { q: 'Рідину нагріли. Дифузія зазвичай…', options: ['швидша', 'повільніша'], right: 0, why: 'T росте, а η води спадає [3].' },
      { q: 'В’язкість подвоїли. D…', options: ['×2', '×0,5'], right: 1, why: 'D ∝ 1/η.' }
    ],
    related: ['fz-12-001', 'fz-12-002'],
    checked: '2026-12-27',
    sources: [{ author: 'Jonathan Gutow', title: 'Stokes-Einstein-Sutherland Equation, розд. 5.5', publisher: 'Chemistry LibreTexts', pages: 'Розд. 5.5', url: 'https://chem.libretexts.org/Courses/University_of_Wisconsin_Oshkosh/Chem_371:_P-Chem_2_to_Folow_Combined_Biophysical_and_P-Chem_1_(Gutow)/05:_Moving_Molecules_and_Chemical_Kinetics/5.05:_Stokes-Einstein-Sutherland_Equation', accessed: '2026-12-27' }, { author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics, розд. 12.7 «Molecular Transport Phenomena: Diffusion»', publisher: 'Houston: OpenStax', year: 2012, pages: 'Рівняння 12.58, таблиця 12.2', url: 'https://openstax.org/books/college-physics/pages/12-7-molecular-transport-phenomena-diffusion-osmosis-and-related-processes', accessed: '2026-12-27' }, { author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 12.4 «Viscosity and Laminar Flow»', publisher: 'Houston: OpenStax', year: 2022, pages: 'Таблиця 12.1', url: 'https://openstax.org/books/college-physics-2e/pages/12-4-viscosity-and-laminar-flow-poiseuilles-law', accessed: '2026-12-27' }, { author: 'NIST', title: 'CODATA Recommended Values of the Fundamental Physical Constants: 2022', publisher: 'National Institute of Standards and Technology', pages: 'Wall chart', url: 'https://physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-27' }]
  });
})();
