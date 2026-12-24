/* Картка fz-14-004. Модель: джерело з ЕРС ℰ та внутрішнім опором r, взятими для конкретного стану джерела в момент розрахунку; I = ℰ/(R + r), U = ℰ − Ir, I_кз = ℰ/r. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const wire = (lib, svg, pts) => { const w = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2', fill: 'none' }); w.set(pts); return w; };
  const res = (lib, svg, x, y, name) => {
    const r = lib.el(svg, 'rect'); lib.attr(r, { x: x - 26, y: y - 10, width: 52, height: 20 }); r.style.fill = 'var(--muted)';
    lib.text(svg, name, 'muted-label').set(x - 8, y - 15);
  };
  const source = (lib, svg, x, y) => {
    const g = lib.el(svg, 'rect'); lib.attr(g, { x: x - 20, y: y - 14, width: 40, height: 28 }); g.style.fill = 'var(--accent)'; g.style.fillOpacity = '0.35';
    lib.text(svg, '+', 'label').set(x - 34, y - 8); lib.text(svg, '−', 'label').set(x + 24, y - 8);
  };
  const dots = (lib, svg, pts, n) => {
    const len = [], q = [];
    let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); len.push(l); L += l; }
    for (let i = 0; i < n; i++) q.push(lib.circle(svg, 3.2, 'bob'));
    return shift => q.forEach((c, i) => {
      let s = ((shift + i * L / n) % L + L) % L, k = 0;
      while (k < len.length - 1 && s > len[k]) { s -= len[k]; k++; }
      const u = len[k] ? s / len[k] : 0;
      c.set(pts[k][0] + (pts[k + 1][0] - pts[k][0]) * u, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * u);
    });
  };
  const speed = I => I > 0 ? 12 + 30 * Math.log10(1 + I * 5) : 0;
  const calc = (E, r, R) => { const I = E / (R + r); return { I, U: E - I * r, Isc: E / r }; };

  VYDYVO.card({
    id: 'fz-14-004',
    title: 'Закон Ома для повного кола',
    level: 3,
    tags: ['електрика', 'ЕРС', 'внутрішній опір', 'напруга на клемах', 'коротке замикання'],
    desc: 'Реальне джерело має внутрішній опір, тому зі зростанням струму напруга на його клемах зменшується. ' +
          'Картка показує джерело з навантаженням і залежність напруги на клемах від струму (модель: ℰ та r взято для конкретного стану джерела; струм короткого замикання оцінковий).',
    formula: '<math display="block"><mi>I</mi><mo>=</mo><mfrac><mi>ℰ</mi><mrow><mi>R</mi><mo>+</mo><mi>r</mi></mrow></mfrac><mo>,</mo><mspace width="1em"/><mi>U</mi><mo>=</mo><mi>ℰ</mi><mo>−</mo><mi>I</mi><mi>r</mi><mo>,</mo><mspace width="1em"/><msub><mi>I</mi><mtext>кз</mtext></msub><mo>=</mo><mfrac><mi>ℰ</mi><mi>r</mi></mfrac></math>',
    vars: [['ℰ', 'електрорушійна сила', 'В'], ['r', 'внутрішній опір', 'Ом'], ['R', 'опір навантаження', 'Ом'], ['I', 'сила струму', 'А'], ['U', 'напруга на клемах', 'В'], ['I_кз', 'струм короткого замикання', 'А']],
    params: [
      { key: 'E', label: 'ЕРС ℰ', unit: 'В', min: 1, max: 24, step: 0.5, def: 12 },
      { key: 'r', label: 'Внутрішній опір r', unit: 'Ом', min: 0.1, max: 5, step: 0.1, def: 1 },
      { key: 'R', label: 'Опір навантаження R', unit: 'Ом', min: 0, max: 50, step: 0.5, def: 5 }
    ],
    anim: {
      view: [360, 330],
      setup(svg, lib) {
        const el = { lib, svg };
        const loop = [[40, 40], [320, 40], [320, 110], [40, 110], [40, 40]];
        wire(lib, svg, loop); source(lib, svg, 140, 40); res(lib, svg, 230, 40, 'r'); res(lib, svg, 180, 110, 'R');
        el.d = dots(lib, svg, loop, 20);
        const ax = st(lib.path(svg, ''), { stroke: 'var(--muted)', fill: 'none' }); ax.set([[60, 145], [60, 240], [300, 240]]);
        el.ln = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2.5', fill: 'none' });
        el.pt = lib.circle(svg, 5, 'bob');
        lib.text(svg, 'U(I)', 'muted-label').set(66, 146); lib.text(svg, 'ℰ', 'muted-label').set(44, 164); lib.text(svg, 'I_кз', 'muted-label').set(286, 256);
        el.r1 = info(lib, svg, 284); el.r2 = info(lib, svg, 302); el.r3 = info(lib, svg, 320);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.E, p.r, p.R);
        el.d(speed(c.I) * t);
        el.ln.set([[60, 160], [300, 240]]);
        el.pt.set(60 + 240 * c.I / c.Isc, 240 - 80 * c.U / p.E);
        el.r1.set(8, 284, `I = ℰ/(R + r) = ${sci(c.I)} А`);
        el.r2.set(8, 302, `U = ℰ − Ir = ${num(c.U)} В`);
        el.r3.set(8, 320, `I_кз = ℰ/r ≈ ${sci(c.Isc)} А (оцінка)`);
      }
    },
    example: p => {
      const c = calc(p.E, p.r, p.R);
      return { given: `ℰ = ${fmt(p.E)} В; r = ${fmt(p.r)} Ом; R = ${fmt(p.R)} Ом`, steps: [`I = ℰ/(R + r) = ${sci(c.I)} А`, `U = ℰ − Ir = ${sci(c.U)} В`, `I_кз = ℰ/r = ${sci(c.Isc)} А`], answer: `I = ${sci(c.I)} А; U = ${sci(c.U)} В; I_кз ≈ ${sci(c.Isc)} А` };
    },
    apply: {
      inputs: [
        { key: 'E', label: 'ЕРС ℰ', unit: 'В', min: 0, max: 1000000000, def: 12, from: 'E' },
        { key: 'r', label: 'Внутрішній опір r', unit: 'Ом', min: 0.000001, max: 1000000000, def: 1, from: 'r' },
        { key: 'R', label: 'Опір навантаження R', unit: 'Ом', min: 0, max: 1000000000, def: 5, from: 'R' }
      ],
      calc: v => {
        const c = calc(v.E, v.r, v.R);
        return { warn: v.R <= v.r / 10 ? 'Режим, близький до короткого замикання: небезпечне нагрівання джерела та проводів.' : '',
          steps: [`Дано: ℰ = ${fmt(v.E)} В; r = ${fmt(v.r)} Ом; R = ${fmt(v.R)} Ом`, `I = ℰ/(R + r) = ${sci(c.I)} А`, `U = ℰ − Ir = ${sci(c.U)} В`, `I_кз = ℰ/r = ${sci(c.Isc)} А (оцінка)`],
          result: `I = ${sci(c.I)} А; U = ${sci(c.U)} В; I_кз ≈ ${sci(c.Isc)} А` };
      },
      assumptions: [
        'Реальне джерело подається як ЕРС із послідовним внутрішнім опором: I = ℰ/(R + r), U = ℰ − Ir [1].',
        'ℰ та r взято для конкретного стану джерела в момент розрахунку. У реального джерела r змінюється з розрядом, температурою та струмом, тому результат, особливо струм короткого замикання, оцінковий [1].',
        'Опором проводів знехтувано [2].',
        'Точки на схемі показують електрони: вони рухаються проти умовного напряму струму; швидкість умовна й значно прискорена [3].'
      ],
      limits: ['Внутрішній опір може залежати від струму, температури, ступеня розряду та історії джерела [1].', 'Коротке замикання не можна перевіряти дослідом: можливі перегрів і пошкодження джерела.', 'Для відповідальних розрахунків потрібні паспортні дані джерела.'],
      mistakes: ['Вважають напругу на клемах рівною ЕРС під навантаженням.', 'Забувають r у знаменнику.', 'Вважають I_кз точним паспортним значенням.'],
      refs: [{ name: 'Напруга на клемах', value: 'U = ℰ − Ir', src: 1 }]
    },
    quiz: [
      { q: 'Коли напруга на клемах дорівнює ЕРС?', options: ['Без навантаження (I = 0)', 'При короткому замиканні', 'Завжди'], right: 0, why: 'U = ℰ − Ir [1].' },
      { q: 'R зменшили. Напруга на клемах…', options: ['зросте', 'зменшиться', 'не зміниться'], right: 1, why: 'Струм зростає, падіння Ir більше [1].' },
      { q: 'ℰ = 12 В, r = 1 Ом, R = 5 Ом. I = ?', options: ['2 А', '2,4 А', '12 А'], right: 0, why: '12/6 = 2 А.' },
      { q: 'ℰ = 9 В, r = 3 Ом. I_кз = ?', options: ['27 А', '3 А', '0,33 А'], right: 1, why: 'ℰ/r.' },
      { q: 'Чи сталий r реальної батареї назавжди?', options: ['Так', 'Ні'], right: 1, why: 'Він змінюється з розрядом, температурою та струмом [1].' }
    ],
    note: 'Точка на графіку ковзає прямою від U = ℰ (без струму) до U = 0 (коротке замикання).',
    related: ['fz-14-001', 'fz-14-002'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 10.1 «Electromotive Force»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 10.1', url: 'https://openstax.org/books/university-physics-volume-2/pages/10-1-electromotive-force', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 10.2 «Resistors in Series and Parallel»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 10.2', url: 'https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 9.2 «Model of Conduction in Metals»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 9.2, дрейфова швидкість', url: 'https://openstax.org/books/university-physics-volume-2/pages/9-2-model-of-conduction-in-metals', accessed: '2026-12-23' }]
  });
})();
