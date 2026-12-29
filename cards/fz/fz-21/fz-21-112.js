/* Картка fz-21-112. Модель: якісна зонна; λ = hc/E_g, n ∝ exp(−E_g/(2kT)). */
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
  const lam = Eg => H * C / (Eg * QE) * 1e9;
  const ratio = (Eg, T1, T2) => Math.exp(-Eg * QE / (2 * KB) * (1 / T2 - 1 / T1));
  const steps = (Eg, T1, T2) => [`λ = hc/E_g = ${fmt(lam(Eg))} нм`, `exp(−E_g/(2kT₂)) / exp(−E_g/(2kT₁)) = ${sci(ratio(Eg, T1, T2))}`];
  const answer = (Eg, T1, T2) => `λ гранична = ${fmt(lam(Eg))} нм; множник при T₂ у ${sci(ratio(Eg, T1, T2))} раза від T₁`;
  const type = Eg => Eg === 0 ? 'метал: забороненої зони немає' : Eg <= 2.5 ? 'напівпровідник' : 'діелектрик (поділ умовний)';

  VYDYVO.card({
    id: 'fz-21-112',
    title: 'Енергетичні зони: метал, напівпровідник, діелектрик',
    level: 4,
    tags: ['зонна теорія', 'заборонена зона', 'напівпровідник', 'метал', 'діелектрик'],
    desc: 'Коли атоми зближуються в кристал, їхні рівні розщеплюються і зливаються в зони. У металі верхня зайнята зона заповнена частково, а в напівпровіднику та діелектрику між повною і порожньою зонами є заборонена зона. Тепло або фотон можуть перекинути через неї електрон. Межі: якісна зонна модель.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>λ</mi><mo>=</mo><mfrac><mrow><mi>h</mi><mi>c</mi></mrow><msub><mi>E</mi><mi>g</mi></msub></mfrac></mtd></mtr><mtr><mtd><mi>n</mi><mo>∝</mo><mi>exp</mi><mo>(</mo><mo>−</mo><mfrac><msub><mi>E</mi><mi>g</mi></msub><mrow><mn>2</mn><mi>k</mi><mi>T</mi></mrow></mfrac><mo>)</mo></mtd></mtr></mtable></math>',
    vars: [['E_g', 'ширина забороненої зони', 'еВ'], ['λ', 'найбільша довжина хвилі поглинання', 'м'], ['n', 'концентрація носіїв', 'м⁻³'], ['T', 'температура', 'К']],
    params: [
      { key: 'Eg', label: 'Ширина зони E_g', unit: 'еВ', min: 0, max: 6, step: 0.1, def: 1.1 },
      { key: 'T', label: 'Температура T', unit: 'К', min: 100, max: 1000, step: 50, def: 300 },
      { key: 'hf', label: 'Енергія фотона', unit: 'еВ', min: 0, max: 6, step: 0.1, def: 2 }
    ],
    anim: {
      view: [360, 420],
      setup(svg, lib) {
        const el = { lv: [], el: [], up: [] };
        for (let i = 0; i < 16; i++) el.lv.push(ln(lib, svg, i < 8 ? '#2563eb' : '#94a3b8', 1.2));
        el.vb = ln(lib, svg, '#2563eb', 1.5, { fill: 'rgba(37,99,235,.2)' }); el.cb = ln(lib, svg, '#94a3b8', 1.5, { fill: 'rgba(148,163,184,.2)' });
        for (let i = 0; i < 12; i++) el.el.push(dot(lib, svg, 4, '#2563eb'));
        for (let i = 0; i < 10; i++) el.up.push(dot(lib, svg, 4, '#f59e0b'));
        el.ph = ln(lib, svg, '#dc2626', 2); el.pe = dot(lib, svg, 5, '#dc2626');
        cap(lib, svg, 'атоми → зони', 8, 18); cap(lib, svg, 'провідна', 250, 18); cap(lib, svg, 'валентна', 250, 322);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const gap = p.Eg * 26, vTop = 245, cBot = vTop - gap;
        el.lv.forEach((q, i) => { const up = i >= 8, j = i % 8, y0 = up ? cBot - 34 : vTop + 34, y1 = (up ? cBot - 34 : vTop + 34) + (j - 3.5) * 8; q.set([[10, y0], [40, y0], [100, y1], [140, y1]]); });
        el.vb.set([[170, vTop], [340, vTop], [340, vTop + 62], [170, vTop + 62], [170, vTop]]);
        el.cb.set([[170, cBot - 62], [340, cBot - 62], [340, cBot], [170, cBot], [170, cBot - 62]]);
        const f = p.Eg === 0 ? 1 : Math.exp(-p.Eg * QE / (2 * KB * p.T)), n = p.Eg === 0 ? 10 : Math.max(0, Math.min(10, Math.round(10 + 1.2 * Math.log10(f))));
        el.el.forEach((q, i) => { q.set(184 + i * 13.5, vTop + 16 + (i % 2) * 18); q.el.style.opacity = i < n ? '0.15' : '1'; });
        el.up.forEach((q, i) => { q.el.style.display = i < n ? '' : 'none'; q.set(184 + (i * 41 + t * 30) % 148, cBot - 16 - (i % 3) * 12); });
        const ok = p.hf >= p.Eg && p.hf > 0, c = (t % 2) / 2;
        const w = []; if (p.hf > 0) for (let x = 0; x <= 40; x += 1) { const bx = 120 + (ok ? Math.min(c * 2, 1) * 150 : c * 240) + x; w.push([bx, vTop - 4 + 6 * Math.sin(x * (0.25 + p.hf * 0.12))]); } el.ph.set(ok && c > 0.5 ? [] : w);
        el.pe.el.style.display = ok && c > 0.5 ? '' : 'none'; el.pe.set(310, vTop + 10 + (cBot - 20 - vTop - 10) * Math.min(1, (c - 0.5) * 2));
        el.r1.set(8, 352, type(p.Eg));
        el.r2.set(8, 378, p.Eg === 0 ? 'електрони вільно переходять' : `λ гранична = ${fmt(Math.round(lam(p.Eg)))} нм`);
        el.r3.set(8, 404, p.hf === 0 ? 'фотона немає' : ok ? 'фотон поглинається' : 'фотону замало енергії: проходить');
      }
    },
    example: p => { const Eg = p.Eg > 0 ? p.Eg : 1.14; return { given: `E_g = ${fmt(Eg)} еВ; T₁ = 300 К; T₂ = ${fmt(p.T)} К`, steps: steps(Eg, 300, p.T), answer: answer(Eg, 300, p.T) }; },
    apply: {
      inputs: [
        { key: 'Eg', label: 'Заборонена зона E_g', unit: 'еВ', min: 0.001, max: 100, def: 1.14 },
        { key: 'T1', label: 'Температура T₁', unit: 'К', min: 1, max: 1e+5, def: 300 },
        { key: 'T2', label: 'Температура T₂', unit: 'К', min: 1, max: 1e+5, def: 400 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: E_g = ${fmt(v.Eg)} еВ; T₁ = ${fmt(v.T1)} К; T₂ = ${fmt(v.T2)} К`, ...steps(v.Eg, v.T1, v.T2)], result: answer(v.Eg, v.T1, v.T2) }),
      assumptions: ['Утворення зон; метал, напівпровідник, діелектрик; значення E_g [1].', 'E = hf, тому поглинання за λ ≤ hc/E_g [2].', 'n_i ∝ T^(3/2)·exp(−E_g/(2kT)) [3]; відношення рахується лише для експоненційного множника.', 'h, c, e, k — за таблицею NIST [4].', 'Злиття рівнів, кількість електронів і межа 2,5 еВ між напівпровідником та діелектриком на схемі умовні.'],
      limits: ['Власний (без домішок) напівпровідник.', 'Залежність E_g від температури не враховано.'],
      mistakes: ['Вважають, що в діелектрику немає електронів.', 'Забувають двійку в показнику E_g/(2kT).'],
      refs: [{ name: 'Si / Ge / GaAs, 300 К', value: '1,14 / 0,67 / 1,43 еВ', src: 1 }, { name: 'Алмаз', value: '5,48 еВ', src: 1 }]
    },
    quiz: [
      { q: 'У металі верхня зона з електронами…', options: ['заповнена частково', 'заповнена повністю'], right: 0, why: '[1].' },
      { q: 'Нагрівання напівпровідника…', options: ['збільшує кількість носіїв', 'зменшує її'], right: 0, why: '[3].' },
      { q: 'Фотон з енергією, меншою за E_g…', options: ['не перекидає електрон через зону', 'перекидає два електрони'], right: 0, why: 'Замало енергії.' },
      { q: 'Ширша заборонена зона означає граничну λ…', options: ['коротшу', 'довшу'], right: 0, why: 'λ = hc/E_g.' },
      { q: 'Алмаз прозорий для видимого світла, бо…', options: ['E_g більша за енергію видимих фотонів', 'у нього немає електронів'], right: 0, why: '[1].' }
    ],
    related: ['fz-21-109', 'fz-21-105'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 9.5 «Band Theory of Solids»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Таблиця 9.4', url: 'https://openstax.org/books/university-physics-volume-3/pages/9-5-band-theory-of-solids', accessed: '2026-12-27' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 6.5 «De Broglie’s Matter Waves»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 6.53', url: 'https://openstax.org/books/university-physics-volume-3/pages/6-5-de-broglies-matter-waves', accessed: '2026-12-27' }, { author: 'TU Graz, курс PHY.K02UF', title: 'Molecular and Solid State Physics: Boltzmann approximation', publisher: 'Graz University of Technology', pages: 'Власна концентрація', url: 'https://lampz.tugraz.at/~hadley/ss1/book/bands/semiconductors/boltzmann.php', accessed: '2026-12-28' }, { author: 'National Institute of Standards and Technology', title: 'Fundamental Physical Constants, Complete Listing', publisher: 'National Institute of Standards and Technology', pages: 'h, ħ, c, e, m_e, k', url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt', accessed: '2026-12-28' }]
  });
})();
