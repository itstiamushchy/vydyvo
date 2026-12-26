/* Картка fz-19-004. Модель: тонка лінза; 1/d + 1/f = 1/F; m = −f/d; D = 1/F. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;

  const lens = (d, F) => { const inf = Math.abs(d - F) < 1e-9; const f = inf ? Infinity : F * d / (d - F); return { inf, f, m: inf ? Infinity : -f / d }; };
  const kind = (d, F) => { const r = lens(d, F); if (r.inf) return 'предмет у фокусі: промені паралельні, зображення на нескінченності';
    const a = Math.abs(r.m); return `${r.f > 0 ? 'дійсне' : 'уявне'}, ${r.m > 0 ? 'пряме' : 'перевернуте'}, ${Math.abs(a - 1) < 1e-9 ? 'рівне предмету' : a > 1 ? 'збільшене' : 'зменшене'}`; };
  const make = (lib, svg) => { const el = { ax: ln(lib, svg, 1), l: ln(lib, svg, 2, { stroke: '#38bdf8', fill: 'rgba(56,189,248,.18)' }),
      o: ln(lib, svg, 4, { stroke: '#22c55e' }), im: ln(lib, svg, 4, { stroke: '#ef4444' }) };
    el.ray = ['#f59e0b', '#a855f7', '#38bdf8'].map(c => ({ c, a: ln(lib, svg, 2, { stroke: c }), v: ln(lib, svg, 1.5, { stroke: c, strokeDasharray: '4 4' }), d: [0, 1, 2].map(() => dot(lib, svg, 3.5, c)) }));
    el.F1 = dot(lib, svg, 4, 'var(--text)'); el.F2 = dot(lib, svg, 4, 'var(--text)');
    el.t1 = info(lib, svg); el.t2 = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
    return el; };
  const arrowAt = (x, y0, y1) => { const s = y1 < y0 ? 1 : -1; return [[x, y0], [x, y1], [x - 5, y1 + 8 * s], [x, y1], [x + 5, y1 + 8 * s]]; };
  const draw = (t, el, d, F, h) => {
    const r = lens(d, F), mh = r.inf ? 0 : r.m * h;
    const span = Math.max(d, 2 * F, r.inf ? 0 : Math.min(Math.abs(r.f), 2.5 * Math.max(d, F)));
    const sx = 165 / span, sy = Math.min(12, 95 / Math.max(h, Math.min(Math.abs(mh), 4 * h)));
    const P = (x, y) => [180 + x * sx, 135 - y * sy], edge = 180 / sx;
    el.ax.set([[0, 135], [360, 135]]);
    el.l.el.setAttribute('d', 'M180 25Q200 135 180 245Q160 135 180 25Z');
    el.F1.set(...P(-F, 0)); el.F2.set(...P(F, 0));
    el.o.set(arrowAt(P(-d, 0)[0], 135, P(-d, h)[1]));
    el.im.set(r.inf ? [] : arrowAt(P(r.f, 0)[0], 135, P(r.f, mh)[1]));
    el.im.el.style.strokeDasharray = r.f < 0 ? '6 4' : '';
    const rays = [{ y: h, k: -h / F }, { y: 0, k: -h / d }, r.inf ? null : { y: mh, k: 0 }];
    el.ray.forEach((q, i) => {
      const w = rays[i];
      if (!w) { q.a.set([]); q.v.set([]); q.d.forEach(c => { c.el.style.opacity = '0'; }); return; }
      const pts = [P(-d, h), P(0, w.y), P(edge, w.y + w.k * edge)];
      q.a.set(pts);
      q.v.set(!r.inf && r.f < 0 ? [P(0, w.y), P(r.f, mh)] : []);
      const len = [0, 1].map(j => Math.hypot(pts[j + 1][0] - pts[j][0], pts[j + 1][1] - pts[j][1])), all = len[0] + len[1];
      q.d.forEach((c, n) => { let s = (t * 90 + n * all / 3) % all; const j = s < len[0] ? 0 : 1; if (j) s -= len[0];
        const u = len[j] ? s / len[j] : 0; c.el.style.opacity = '1';
        c.set(pts[j][0] + (pts[j + 1][0] - pts[j][0]) * u, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * u); });
    });
    el.t1.set(P(-F, 0)[0] - 4, 152, 'F'); el.t2.set(P(F, 0)[0] - 4, 152, 'F');
    return r;
  };

  const calc = (d, F, h) => { const r = lens(d, F); return { ...r, H: r.inf ? Infinity : r.m * h, D: 100 / F }; };
  const steps = (d, F, h) => { const r = calc(d, F, h);
    return r.inf ? ['d = F: зображення на нескінченності', `D = 1/F = ${fmt(r.D)} дптр`]
      : [`f = F·d/(d − F) = ${fmt(r.f)} см`, `m = −f/d = ${fmt(r.m)}`, `H = m·h = ${fmt(r.H)} см`, `D = 1/F = 1/${fmt(F / 100)} м = ${fmt(r.D)} дптр`]; };
  const answer = (d, F, h) => { const r = calc(d, F, h); return r.inf ? `зображення на нескінченності; D = ${fmt(r.D)} дптр` : `f = ${fmt(r.f)} см; m = ${fmt(r.m)}; D = ${fmt(r.D)} дптр`; };

  VYDYVO.card({
    id: 'fz-19-004',
    title: 'Формула тонкої лінзи',
    level: 3,
    tags: ['тонка лінза', 'збільшення', 'оптична сила', 'діоптрія', 'оптика'],
    desc: 'Формула тонкої лінзи пов’язує відстані до предмета й зображення з фокусною відстанню. На картці предмет рухається вздовж осі біля заданої відстані, а зображення переміщується й змінює розмір.',
    formula: '<math display="block"><mfrac><mn>1</mn><mi>d</mi></mfrac><mo>+</mo><mfrac><mn>1</mn><mi>f</mi></mfrac><mo>=</mo><mfrac><mn>1</mn><mi>F</mi></mfrac><mo>,</mo><mspace width="1em"/><mi>m</mi><mo>=</mo><mo>−</mo><mfrac><mi>f</mi><mi>d</mi></mfrac><mo>,</mo><mspace width="1em"/><mi>D</mi><mo>=</mo><mfrac><mn>1</mn><mi>F</mi></mfrac></math>',
    vars: [['d', 'відстань до предмета', 'см'], ['f', 'відстань до зображення', 'см'], ['F', 'фокусна відстань', 'см'], ['m', 'збільшення (m < 0 — перевернуте)', '—'], ['D', 'оптична сила (F у метрах)', 'дптр']],
    params: [
      { key: 'd', label: 'Відстань d', unit: 'см', min: 1, max: 60, step: 0.5, def: 50 },
      { key: 'F', label: 'Фокусна відстань F', unit: 'см', min: 5, max: 20, step: 0.5, def: 10 },
      { key: 'h', label: 'Висота предмета h', unit: 'см', min: 1, max: 6, step: 0.5, def: 3 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) { return make(lib, svg); },
      frame(t, p, el) {
        const d = p.d * (1 + 0.25 * Math.sin(t * 0.6)), r = draw(t, el, d, p.F, p.h);
        el.r1.set(8, 268, r.inf ? `d = ${fmt(+d.toFixed(1))} см = F` : `d = ${fmt(+d.toFixed(1))} см; f = ${fmt(+r.f.toFixed(1))} см`);
        el.r2.set(8, 289, r.inf ? `D = ${fmt(100 / p.F)} дптр` : `m = ${fmt(+r.m.toFixed(2))}; D = ${fmt(100 / p.F)} дптр`);
      }
    },
    example: p => ({ given: `d = ${fmt(p.d)} см; F = ${fmt(p.F)} см; h = ${fmt(p.h)} см`, steps: steps(p.d, p.F, p.h), answer: answer(p.d, p.F, p.h) }),
    apply: {
      inputs: [
        { key: 'd', label: 'Відстань d', unit: 'см', min: 0.01, max: 1e+9, def: 50, from: 'd' },
        { key: 'F', label: 'Фокусна відстань F', unit: 'см', min: 0.01, max: 1e+9, def: 10, from: 'F' },
        { key: 'h', label: 'Висота предмета h', unit: 'см', min: 0.001, max: 1e+9, def: 3, from: 'h' }
      ],
      calc: v => ({ warn: '', steps: [`Дано: d = ${fmt(v.d)} см; F = ${fmt(v.F)} см; h = ${fmt(v.h)} см`, ...steps(v.d, v.F, v.h)], result: answer(v.d, v.F, v.h) }),
      assumptions: ['Лінза тонка: її товщина значно менша за радіуси кривини [1].', 'Оптична сила — обернена до фокусної відстані в метрах [2].', 'F = 10 см; d = 50 см; h = 3 см — приклад 2.4 [1].'],
      limits: ['Лише збиральна лінза (F > 0).', 'Аберації не враховано; масштаби на рисунку різні, темп руху умовний.'],
      mistakes: ['Обчислюють D, підставляючи F у сантиметрах.', 'Гублять знак f для уявного зображення.']
    },
    quiz: [
      { q: 'F = 10 см. Оптична сила?', options: ['0,1 дптр', '10 дптр', '1 дптр'], right: 1, why: 'D = 1/0,1 м [2].' },
      { q: 'd = 50 см, F = 10 см. f = ?', options: ['12,5 см', '8,3 см', '40 см'], right: 0, why: 'Приклад 2.4 [1].' },
      { q: 'm < 0 означає, що зображення…', options: ['пряме', 'перевернуте', 'зменшене'], right: 1, why: 'Знак збільшення [1].' },
      { q: 'd = 20 см, F = 10 см. m = ?', options: ['−1', '+2', '−0,25'], right: 0, why: 'Приклад 2.4 [1].' },
      { q: 'f < 0 означає зображення…', options: ['дійсне', 'уявне', 'на нескінченності'], right: 1, why: 'Правило знаків [1].' }
    ],
    note: 'Поставте d = 12 см при F = 10 см і стежте, як росте зображення.',
    related: ['fz-19-003', 'fz-19-002'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 2.4 «Thin Lenses»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 2.4; приклад 2.4', url: 'https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses', accessed: '2026-12-26' },
      { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 2.5 «The Eye»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 2.5, оптична сила', url: 'https://openstax.org/books/university-physics-volume-3/pages/2-5-the-eye', accessed: '2026-12-26' }]
  });
})();
