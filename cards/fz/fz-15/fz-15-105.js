/* Картка fz-15-105. Модель: U_H = IB/(nqd); один тип носіїв, однорідне поле, |q| = e. */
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
  const QE = 1.602176634e-19;
  const UH = (I, B, d, n) => I * B / (n * QE * d);
  const steps = (I, B, d, n) => [`U_H = IB/(nqd) = ${sci(I)}·${sci(B)}/(${sci(n)}·1,602·10^−19·${sci(d)}) = ${sci(UH(I, B, d, n))} В`];

  VYDYVO.card({
    id: 'fz-15-105',
    title: 'Ефект Холла',
    level: 3,
    tags: ['ефект Холла', 'сила Лоренца', 'носії заряду', 'датчик Холла'],
    desc: 'Магнітне поле відхиляє рухомі носії струму до краю пластинки, там накопичується заряд і виникає поперечна напруга. За її знаком видно знак носіїв, а за величиною вимірюють поле. Межі: один тип носіїв, однорідне поле.',
    formula: '<math display="block"><msub><mi>U</mi><mi>H</mi></msub><mo>=</mo><mfrac><mrow><mi>I</mi><mi>B</mi></mrow><mrow><mi>n</mi><mi>q</mi><mi>d</mi></mrow></mfrac></math>',
    vars: [['U_H', 'напруга Холла', 'В'], ['I', 'струм', 'А'], ['B', 'магнітна індукція', 'Тл'], ['n', 'концентрація носіїв', '1/м³'], ['q', 'заряд носія', 'Кл'], ['d', 'товщина вздовж поля', 'м']],
    params: [
      { key: 'I', label: 'Струм I', unit: 'А', min: 10, max: 100, step: 10, def: 100 },
      { key: 'B', label: 'Поле B', unit: 'Тл', min: 0, max: 2, step: 0.1, def: 1.5 },
      { key: 'd', label: 'Товщина d', unit: 'мм', min: 0.5, max: 4, step: 0.5, def: 2 },
      { key: 'n', label: 'Концентрація n', unit: '×10²⁸ 1/м³', min: 1, max: 10, step: 0.1, def: 5.9 },
      { key: 's', label: 'Носії: 1 електрони, 2 позитивні', unit: '', min: 1, max: 2, step: 1, def: 1 }
    ],
    anim: {
      view: [360, 330],
      setup(svg, lib) {
        const el = { c: [], x: [], t: [], b: [] };
        el.pl = ln(lib, svg, 'var(--text)', 2, { fill: 'rgba(148,163,184,.18)' });
        for (let i = 0; i < 18; i++) { const q = info(lib, svg); el.x.push(q); }
        for (let i = 0; i < 16; i++) el.c.push(dot(lib, svg, 5, '#2563eb'));
        for (let i = 0; i < 8; i++) { const a = info(lib, svg), b = info(lib, svg); a.el.style.fontSize = b.el.style.fontSize = '18px'; el.t.push(a); el.b.push(b); }
        el.v = ln(lib, svg, 'var(--muted)', 1.5); el.i = lib.arrow(svg, 'I', 'velocity');
        cap(lib, svg, '× — поле B від нас', 8, 22);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const neg = p.s === 1, g = Math.min(1, (t % 7) / 4), k = p.B / 2;
        el.pl.set([[20, 60], [310, 60], [310, 190], [20, 190], [20, 60]]);
        el.x.forEach((q, i) => { q.el.style.opacity = String(Math.min(1, 0.15 + p.B / 2)); q.set(46 + (i % 6) * 50, 88 + Math.floor(i / 6) * 44, p.B ? '×' : ''); });
        const speed = p.I / (p.n * p.d) * 6 + 18;
        el.c.forEach((d, i) => { let x = (i * 18.1 + speed * t) % 290; if (neg) x = 290 - x; const prog = neg ? (290 - x) / 290 : x / 290; d.el.style.fill = neg ? '#2563eb' : '#dc2626'; d.set(20 + x, 80 + (i * 37) % 90 - 14 * k * Math.sin(Math.PI * prog)); });
        const m = Math.round(8 * g * Math.min(1, UH(p.I, p.B, p.d / 1000, p.n * 1e28) / 1e-5 + (p.B ? 0.2 : 0)));
        el.t.forEach((q, i) => { q.el.style.display = i < m ? '' : 'none'; q.el.style.fill = neg ? '#2563eb' : '#dc2626'; q.set(36 + i * 34, 56, neg ? '−' : '+'); });
        el.b.forEach((q, i) => { q.el.style.display = i < m ? '' : 'none'; q.el.style.fill = neg ? '#dc2626' : '#2563eb'; q.set(36 + i * 34, 208, neg ? '+' : '−'); });
        el.v.set([[310, 70], [345, 70], [345, 180], [310, 180]]);
        el.i.set(130, 228, 90, 0);
        const u = UH(p.I, p.B, p.d / 1000, p.n * 1e28);
        el.r1.set(8, 262, `U_H = ${fmt(+(u * 1e6).toFixed(2))} мкВ`);
        el.r2.set(8, 286, p.B ? `вгорі накопичується ${neg ? '«−»' : '«+»'}` : 'без поля напруги Холла немає');
        el.r3.set(8, 312, neg ? 'електрони рухаються проти струму' : 'позитивні носії рухаються за струмом');
      }
    },
    example: p => ({ given: `I = ${fmt(p.I)} А; B = ${fmt(p.B)} Тл; d = ${fmt(p.d)} мм; n = ${fmt(p.n)}·10²⁸ 1/м³`, steps: steps(p.I, p.B, p.d / 1000, p.n * 1e28), answer: `U_H = ${sci(UH(p.I, p.B, p.d / 1000, p.n * 1e28))} В` }),
    apply: {
      inputs: [
        { key: 'mode', label: 'Шукати', options: ['напругу Холла U_H', 'індукцію B'], def: 0 },
        { key: 'I', label: 'Струм I', unit: 'А', min: 1e-12, max: 1e+9, def: 100 },
        { key: 'B', label: 'Індукція B', unit: 'Тл', min: 0, max: 1e+4, def: 1.5, when: { mode: 0 } },
        { key: 'U', label: 'Напруга Холла U_H', unit: 'В', min: 0, max: 1e+6, def: 0.000004, when: { mode: 1 } },
        { key: 'd', label: 'Товщина d', unit: 'м', min: 1e-10, max: 10, def: 0.002 },
        { key: 'n', label: 'Концентрація n', unit: '1/м³', min: 1, max: 1e+31, def: 5.9e+28 }
      ],
      calc: v => { if (v.mode === 0) return { warn: '', steps: [`Дано: I = ${fmt(v.I)} А; B = ${fmt(v.B)} Тл; d = ${sci(v.d)} м; n = ${sci(v.n)} 1/м³`, ...steps(v.I, v.B, v.d, v.n)], result: `U_H = ${sci(UH(v.I, v.B, v.d, v.n))} В` }; const B = v.U * v.n * QE * v.d / v.I; return { warn: '', steps: [`Дано: U_H = ${sci(v.U)} В; I = ${fmt(v.I)} А; d = ${sci(v.d)} м; n = ${sci(v.n)} 1/м³`, `B = U_H·nqd/I = ${sci(B)} Тл`], result: `B = ${sci(B)} Тл` }; },
      assumptions: ['V = IBl/(neA) (рівняння 11.29) [1]; A = l·d, тому U_H = IB/(ned).', 'Срібна стрічка 1,0 × 0,20 см, I = 100 А, B = 1,5 Тл, n = 5,9·10²⁸ 1/м³ — приклад 11.9 [1].', 'Модуль заряду носія q = e = 1,602176634·10⁻¹⁹ Кл [2] — припущення картки.'],
      limits: ['Носії лише одного типу.', 'Поле однорідне й перпендикулярне до пластинки.', 'Відхилення й накопичення заряду в анімації перебільшено.'],
      mistakes: ['Підставляють ширину пластинки замість товщини вздовж поля.', 'Забувають перевести міліметри в метри.'],
      refs: [{ name: 'Приклад 11.9: срібло', value: 'U_H = 7,9 мкВ', src: 1 }]
    },
    quiz: [
      { q: 'Напруга Холла виникає через…', options: ['силу Лоренца', 'нагрівання'], right: 0, why: 'Носії відхиляються полем [1].' },
      { q: 'Пластинку зробили вдвічі тоншою. U_H…', options: ['×2', '×0,5'], right: 0, why: 'U_H ∝ 1/d.' },
      { q: 'Чому датчики Холла роблять із напівпровідників?', options: ['мала n — більша U_H', 'велика n — більша U_H'], right: 0, why: 'U_H ∝ 1/n.' },
      { q: 'Знак носіїв змінили. Знак U_H…', options: ['зміниться', 'не зміниться'], right: 0, why: 'До того самого краю йде заряд іншого знака.' },
      { q: 'B = 0. U_H дорівнює…', options: ['0', 'IR'], right: 0, why: 'U_H ∝ B.' }
    ],
    related: ['fz-15-001', 'fz-15-002'],
    checked: '2026-12-28',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 11.6 «The Hall Effect»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 11.24–11.30, приклад 11.9', url: 'https://openstax.org/books/university-physics-volume-2/pages/11-6-the-hall-effect', accessed: '2026-12-27' }, { author: 'NIST', title: 'CODATA Recommended Values of the Fundamental Physical Constants: 2022', publisher: 'National Institute of Standards and Technology', pages: 'Wall chart', url: 'https://physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-28' }]
  });
})();
