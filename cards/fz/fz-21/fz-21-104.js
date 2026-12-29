/* Картка fz-21-104. Модель: абсолютно чорне тіло: формула Планка, λ_max = b/T, M = σT⁴. Колір обчислено наближено. */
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
  const KB = 1.380649e-23, SIG = 5.670374419e-8, WB = 2.897771955e-3;
  const planck = (l, T) => 2 * Math.PI * H * C * C / l ** 5 / (Math.exp(H * C / (l * KB * T)) - 1);
  const rj = (l, T) => 2 * Math.PI * C * KB * T / l ** 4;
  const color = T => { const g = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2); const s = [0, 0, 0], n = [0, 0, 0]; for (let w = 400; w <= 700; w += 10) { const I = planck(w * 1e-9, T), c = [g(w, 600, 45) + 0.3 * g(w, 440, 20), g(w, 550, 40), g(w, 450, 30)]; for (let i = 0; i < 3; i++) { s[i] += c[i] * I; n[i] += c[i]; } } const v = s.map((x, i) => x / n[i]), m = Math.max(...v); return `rgb(${v.map(x => Math.round(255 * Math.sqrt(x / m))).join(',')})`; };
  const steps = T => { const l = WB / T, E = H * C / l; return [`λ_max = b/T = 2,898·10⁻³/${fmt(T)} = ${sci(l * 1e6)} мкм`, `M = σT⁴ = 5,670·10⁻⁸·${fmt(T)}⁴ = ${sci(SIG * T ** 4)} Вт/м²`, `E = hc/λ_max = ${sci(E)} Дж = ${fmt(E / QE)} еВ`]; };
  const answer = T => `λ_max = ${sci(WB / T * 1e6)} мкм; M = ${sci(SIG * T ** 4)} Вт/м²; E = ${fmt(H * C * T / WB / QE)} еВ`;

  VYDYVO.card({
    id: 'fz-21-104',
    title: 'Випромінювання нагрітих тіл: формула Планка',
    level: 4,
    tags: ['теплове випромінювання', 'формула Планка', 'закон Віна', 'закон Стефана — Больцмана', 'квант'],
    desc: 'Нагріте тіло випромінює світло всіх довжин хвиль, але найбільше — біля λ_max, яка зменшується з температурою. Класична формула на коротких хвилях росте без межі й розходиться з дослідом; Планк пояснив це квантами енергії. Межі: абсолютно чорне тіло.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>I</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>π</mi><mi>h</mi><msup><mi>c</mi><mn>2</mn></msup></mrow><msup><mi>λ</mi><mn>5</mn></msup></mfrac><mfrac><mn>1</mn><mrow><msup><mi>e</mi><mrow><mi>h</mi><mi>c</mi><mo>/</mo><mi>λ</mi><mi>k</mi><mi>T</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow></mfrac></mtd></mtr><mtr><mtd><msub><mi>λ</mi><mtext>max</mtext></msub><mo>=</mo><mfrac><mi>b</mi><mi>T</mi></mfrac><mo>,</mo><mspace width="1em"/><mi>M</mi><mo>=</mo><mi>σ</mi><msup><mi>T</mi><mn>4</mn></msup></mtd></mtr></mtable></math>',
    vars: [['I', 'спектральна випромінювальність', 'Вт/м³'], ['T', 'температура', 'К'], ['λ', 'довжина хвилі', 'м'], ['M', 'потужність з 1 м²', 'Вт/м²'], ['b', 'стала Віна', 'м·К'], ['σ', 'стала Стефана — Больцмана', 'Вт/(м²·К⁴)']],
    params: [
      { key: 'T', label: 'Температура T', unit: 'К', min: 1000, max: 10000, step: 100, def: 5000 },
      { key: 'l', label: 'Довжина хвилі λ', unit: 'мкм', min: 0.2, max: 3, step: 0.05, def: 0.55 }
    ],
    anim: {
      view: [360, 420],
      setup(svg, lib) {
        const el = {};
        el.vis = ln(lib, svg, 'rgba(245,158,11,.15)', 1); el.ax = ln(lib, svg, 'var(--muted)', 1.5);
        el.ref = ln(lib, svg, 'var(--muted)', 1.5, { strokeDasharray: '4 4' }); el.cl = ln(lib, svg, '#059669', 2, { strokeDasharray: '7 4' }); el.pl = ln(lib, svg, '#dc2626', 2.5);
        el.cur = ln(lib, svg, '#2563eb', 1.5); el.p = dot(lib, svg, 5, '#2563eb'); el.body = dot(lib, svg, 24, '#f59e0b');
        cap(lib, svg, 'червона — Планк; зелена — класична', 8, 18); cap(lib, svg, 'сіра — тіло з 0,8T', 8, 36); cap(lib, svg, 'колір тіла', 286, 90); cap(lib, svg, '0', 16, 278); cap(lib, svg, '3 мкм', 318, 278);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg); el.r4 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const T = p.T, X = um => 20 + um / 3 * 320, peak = Math.max(planck(WB / T, T), planck(Math.min(WB / T, 3e-6), T)), Y = v => 260 - 200 * Math.min(1.08, v / peak);
        const curve = f => { const a = []; for (let i = 1; i <= 160; i++) { const um = i * 3 / 160; a.push([X(um), Y(f(um * 1e-6))]); } return a; };
        const vis = []; for (let um = 0.4; um <= 0.7; um += 0.02) vis.push([X(um), 260], [X(um), 56], [X(um), 260]); el.vis.set(vis);
        el.ax.set([[20, 50], [20, 260], [340, 260]]);
        el.pl.set(curve(l => planck(l, T))); el.ref.set(curve(l => planck(l, 0.8 * T))); el.cl.set(curve(l => rj(l, T)).filter(q => q[1] > 50));
        el.cur.set([[X(p.l), 56], [X(p.l), 260]]); el.p.set(X(p.l), Y(planck(p.l * 1e-6, T)));
        el.body.set(310, 120); el.body.el.style.fill = color(T);
        el.r1.set(8, 310, `λ_max = ${sci(WB / T * 1e6)} мкм`);
        el.r2.set(8, 336, `M = ${sci(SIG * T ** 4)} Вт/м²`);
        el.r3.set(8, 362, `I(${fmt(p.l)} мкм) = ${sci(planck(p.l * 1e-6, T))} Вт/м³`);
        el.r4.set(8, 388, `квант hc/λ = ${fmt(H * C / (p.l * 1e-6) / QE)} еВ`);
      }
    },
    example: p => ({ given: `T = ${fmt(p.T)} К`, steps: steps(p.T), answer: answer(p.T) }),
    apply: {
      inputs: [{ key: 'T', label: 'Температура T', unit: 'К', min: 1, max: 1e+9, def: 5800 }],
      calc: v => ({ warn: '', steps: [`Дано: T = ${fmt(v.T)} К`, ...steps(v.T)], result: answer(v.T) }),
      assumptions: ['I(λ,T) = 2πhc²/λ⁵ · 1/(e^(hc/λkT) − 1); λ_max·T = b; M = σT⁴ [1].', 'h, c, k, e, σ, b — за таблицею NIST [2].', 'Класична крива — формула Релея — Джинса 2πckT/λ⁴.', 'Колір тіла обчислено наближено за видимою частиною спектра.'],
      limits: ['Абсолютно чорне тіло: реальні тіла випромінюють менше.', 'Яскравість кола не показує потужність випромінювання.'],
      mistakes: ['Підставляють температуру в °C.', 'Вважають, що потужність пропорційна T, а не T⁴.'],
      refs: [{ name: 'Стала Віна', value: '2,898·10⁻³ м·К', src: 1 }, { name: 'Стала Стефана — Больцмана', value: '5,670·10⁻⁸ Вт/(м²·К⁴)', src: 1 }]
    },
    quiz: [
      { q: 'Температуру подвоїли. Потужність з 1 м² зросла…', options: ['у 16 разів', 'у 2 рази'], right: 0, why: 'M ∝ T⁴ [1].' },
      { q: 'Гарячіше тіло має λ_max…', options: ['меншу', 'більшу'], right: 0, why: 'λ_max = b/T.' },
      { q: 'Блакитна зоря порівняно з червоною…', options: ['гарячіша', 'холодніша'], right: 0, why: '[1].' },
      { q: 'Класична формула не збігається з дослідом на…', options: ['коротких хвилях', 'довгих хвилях'], right: 0, why: 'Вона росте без межі при λ → 0.' },
      { q: 'За Планком енергія випромінюється…', options: ['порціями hf', 'будь-якими кількостями'], right: 0, why: '[1].' }
    ],
    related: ['fz-21-001', 'fz-21-002'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 6.1 «Blackbody Radiation»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 6.1, 6.4, 6.11', url: 'https://openstax.org/books/university-physics-volume-3/pages/6-1-blackbody-radiation', accessed: '2026-12-27' }, { author: 'National Institute of Standards and Technology', title: 'Fundamental Physical Constants, Complete Listing', publisher: 'National Institute of Standards and Technology', pages: 'h, c, e, m_e, k, σ, b', url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt', accessed: '2026-12-28' }]
  });
})();
