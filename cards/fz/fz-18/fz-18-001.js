/* Картка fz-18-001. Модель: плоска гармонічна хвиля у вакуумі; E і B у фазі, B0 = E0/c. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const circ = (cx, cy, r) => { const pts = []; for (let a = 0; a <= 48; a++) pts.push([cx + r * Math.cos(a * Math.PI / 24), cy + r * Math.sin(a * Math.PI / 24)]); return pts; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const C = 299792458;
  const calc = (f, E) => ({ l: C / f, T: 1 / f, B: E / C });

  VYDYVO.card({
    id: 'fz-18-001',
    title: 'Поширення електромагнітної хвилі',
    level: 3,
    tags: ['електромагнітна хвиля', 'довжина хвилі', 'частота', 'амплітуда', 'вакуум'],
    desc: 'У плоскій електромагнітній хвилі поля E та B перпендикулярні одне одному й напрямку поширення та коливаються у фазі. ' +
          'Хвиля у вакуумі рухається зі швидкістю c.',
    formula: '<math display="block"><mi>c</mi><mo>=</mo><mi>λ</mi><mi>f</mi><mo>,</mo><mspace width="1em"/><msub><mi>B</mi><mn>0</mn></msub><mo>=</mo><mfrac><msub><mi>E</mi><mn>0</mn></msub><mi>c</mi></mfrac></math>',
    vars: [['c', 'швидкість світла у вакуумі', 'м/с'], ['λ', 'довжина хвилі', 'м'], ['f', 'частота', 'Гц'], ['E₀', 'амплітуда напруженості', 'В/м'], ['B₀', 'амплітуда індукції', 'Тл']],
    params: [
      { key: 'f', label: 'Частота f', unit: 'ГГц', min: 0.012, max: 20, step: 0.004, def: 1 },
      { key: 'E', label: 'Амплітуда E₀', unit: 'В/м', min: 10, max: 1000, step: 10, def: 1000 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = {};
        el.ax = ln(lib, svg, 1.5);
        el.e = ln(lib, svg, 2.5); el.b = ln(lib, svg, 2.5, { strokeDasharray: '5 3' });
        el.es = []; el.bs = [];
        for (let i = 0; i < 12; i++) { el.es.push(ln(lib, svg, 1, { opacity: '0.6' })); el.bs.push(ln(lib, svg, 1, { opacity: '0.6' })); }
        el.a = info(lib, svg); el.bb = info(lib, svg); el.d = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.f * 1e9, p.E), n = 1 + 2 * Math.log10(p.f / 0.012) / Math.log10(20 / 0.012), h = 25 + 55 * p.E / 1000;
        const ph = x => Math.sin(2 * Math.PI * (n * (x - 25) / 300 - t * 0.6));
        const E = x => [x, 135 - h * ph(x)], B = x => [x - 0.45 * h * ph(x), 135 + 0.45 * h * ph(x)];
        el.ax.set([[15, 135], [345, 135], [337, 131], [345, 135], [337, 139]]);
        const pe = [], pb = []; for (let x = 25; x <= 325; x += 4) { pe.push(E(x)); pb.push(B(x)); }
        el.e.set(pe); el.b.set(pb);
        for (let i = 0; i < 12; i++) { const x = 37 + i * 25; el.es[i].set([[x, 135], E(x)]); el.bs[i].set([[x, 135], B(x)]); }
        el.a.set(8, 30, 'E — суцільна');
        el.bb.set(8, 240, 'B — штрихова');
        el.d.set(245, 240, 'поширення →');
        el.r1.set(8, 265, `λ = ${sci(c.l)} м; T = ${sci(c.T)} с`);
        el.r2.set(8, 285, `B₀ = ${sci(c.B)} Тл`);
      }
    },
    example: p => { const f = p.f * 1e9, c = calc(f, p.E);
      return { given: `f = ${sci(f)} Гц; E₀ = ${fmt(p.E)} В/м`, steps: [`λ = c/f = ${sci(c.l)} м`, `T = 1/f = ${sci(c.T)} с`, `B₀ = E₀/c = ${sci(c.B)} Тл`], answer: `λ = ${sci(c.l)} м; T = ${sci(c.T)} с; B₀ = ${sci(c.B)} Тл` }; },
    apply: {
      inputs: [
        { key: 'f', label: 'Частота f', unit: 'Гц', min: 0.000001, max: 1e+30, def: 1000000000 },
        { key: 'E', label: 'Амплітуда E₀', unit: 'В/м', min: 0, max: 1e+15, def: 1000, from: 'E' }
      ],
      calc: v => { const c = calc(v.f, v.E);
        return { warn: '', steps: [`Дано: f = ${sci(v.f)} Гц; E₀ = ${sci(v.E)} В/м`, `λ = c/f = ${sci(c.l)} м`, `T = 1/f = ${sci(c.T)} с`, `B₀ = E₀/c = ${sci(c.B)} Тл`], result: `λ = ${sci(c.l)} м; T = ${sci(c.T)} с; B₀ = ${sci(c.B)} Тл` }; },
      assumptions: [
        'c = fλ; E₀/B₀ = c [1].',
        'Значення f: 12 МГц (задача 43), 1 ГГц (задача 44), 20 ГГц (задача 46) [2].',
        'Значення E₀: 10 В/м (задача 46) [2] … 1000 В/м (приклад 16.2) [1].',
        'c = 299 792 458 м/с — CODATA 2022 [3].'
      ],
      limits: ['Плоска гармонічна хвиля у вакуумі.', 'Кількість хвиль на рисунку, висота кривих і темп анімації умовні; E та B не в одному масштабі.'],
      mistakes: ['Вважають, що E та B зсунуті за фазою; у біжній плоскій хвилі вони у фазі.', 'Не переводять МГц і ГГц у герци.'],
      refs: [{ name: 'Індукція за E₀ = 1000 В/м', value: '3,33·10⁻⁶ Тл', src: 1 }]
    },
    quiz: [
      { q: 'Вектори E та B у хвилі…', options: ['паралельні', 'взаємно перпендикулярні', 'під кутом 45°'], right: 1, why: 'Поперечна хвиля [1].' },
      { q: 'Частоту подвоїли. λ…', options: ['подвоїлась', 'зменшилась удвічі', 'не змінилась'], right: 1, why: 'λ = c/f [1].' },
      { q: 'f = 300 МГц. λ ≈ ?', options: ['1 м', '10 м', '100 м'], right: 0, why: '3·10⁸/3·10⁸ = 1.' },
      { q: 'B₀ дорівнює…', options: ['E₀·c', 'E₀/c', 'c/E₀'], right: 1, why: 'E₀/B₀ = c [1].' },
      { q: 'Амплітуду E₀ збільшили. Швидкість хвилі у вакуумі…', options: ['зросла', 'не змінилась', 'зменшилась'], right: 1, why: 'c стала [1].' }
    ],
    note: 'Змініть частоту: на рисунку зміниться кількість хвиль.',
    related: ['fz-17-004', 'fz-18-002'],
    checked: '2026-12-25',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 16.2 «Plane Electromagnetic Waves»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 16.2; приклад 16.2', url: 'https://openstax.org/books/university-physics-volume-2/pages/16-2-plane-electromagnetic-waves', accessed: '2026-12-25' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 16 «Problems»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Задачі 43, 44, 46', url: 'https://openstax.org/books/university-physics-volume-2/pages/16-problems', accessed: '2026-12-25' }, { author: 'NIST', title: 'CODATA 2022 recommended values of the fundamental physical constants', publisher: 'National Institute of Standards and Technology', year: 2024, pages: 'Таблиця констант: c', url: 'https://www.physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-25' }]
  });
})();
