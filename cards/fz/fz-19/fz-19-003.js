/* Картка fz-19-003. Модель: тонка збиральна лінза; три характерні промені. */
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

  VYDYVO.card({
    id: 'fz-19-003',
    title: 'Збиральна лінза: побудова зображення',
    level: 2,
    tags: ['лінза', 'фокус', 'зображення', 'побудова променів', 'оптика'],
    desc: 'Зображення точки будують трьома характерними променями: паралельним осі, через центр лінзи та через фокус. Залежно від відстані до предмета зображення дійсне чи уявне, збільшене чи зменшене.',
    formula: '<math display="block"><mfrac><mn>1</mn><mi>d</mi></mfrac><mo>+</mo><mfrac><mn>1</mn><mi>f</mi></mfrac><mo>=</mo><mfrac><mn>1</mn><mi>F</mi></mfrac></math>',
    vars: [['d', 'відстань від предмета до лінзи', 'см'], ['F', 'фокусна відстань', 'см'], ['f', 'відстань до зображення (f < 0 — уявне)', 'см']],
    params: [
      { key: 'd', label: 'Відстань d', unit: 'см', min: 1, max: 60, step: 0.5, def: 20 },
      { key: 'F', label: 'Фокусна відстань F', unit: 'см', min: 5, max: 20, step: 0.5, def: 10 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) { return make(lib, svg); },
      frame(t, p, el) {
        const r = draw(t, el, p.d, p.F, 3);
        el.r1.set(8, 268, r.inf ? 'd = F: промені паралельні' : `f = ${fmt(r.f)} см`);
        el.r2.set(8, 289, r.inf ? 'зображення на нескінченності' : kind(p.d, p.F));
      }
    },
    example: p => { const r = lens(p.d, p.F);
      return { given: `d = ${fmt(p.d)} см; F = ${fmt(p.F)} см`, steps: r.inf ? ['d = F: промені після лінзи паралельні'] : [`1/f = 1/F − 1/d; f = ${fmt(r.f)} см`, `m = −f/d = ${fmt(r.m)}`], answer: kind(p.d, p.F) }; },
    apply: {
      inputs: [
        { key: 'd', label: 'Відстань d', unit: 'см', min: 0.01, max: 1e+9, def: 20, from: 'd' },
        { key: 'F', label: 'Фокусна відстань F', unit: 'см', min: 0.01, max: 1e+9, def: 10, from: 'F' }
      ],
      calc: v => { const r = lens(v.d, v.F);
        return { warn: '', steps: [`Дано: d = ${fmt(v.d)} см; F = ${fmt(v.F)} см`, ...(r.inf ? ['d = F'] : [`f = F·d/(d − F) = ${fmt(r.f)} см`, `m = −f/d = ${fmt(r.m)}`])], result: kind(v.d, v.F) }; },
      assumptions: ['Лінза тонка: її товщина значно менша за радіуси кривини [1].', 'Знаки: f > 0 — дійсне зображення, f < 0 — уявне [1].', 'F = 10 см; d = 20 см; висота предмета 3 см — приклад 2.4 [1].'],
      limits: ['Аберації не враховано.', 'Масштаби по горизонталі й вертикалі різні; межі повзунків умовні.'],
      mistakes: ['Вважають зображення дійсним при d < F.', 'Плутають фокусну відстань F із відстанню до зображення f.']
    },
    quiz: [
      { q: 'F = 10 см, d = 5 см. Зображення…', options: ['дійсне', 'уявне', 'відсутнє'], right: 1, why: 'Приклад 2.4: f = −10 см [1].' },
      { q: 'F = 10 см, d = 20 см. Розмір зображення…', options: ['більший', 'рівний предмету', 'менший'], right: 1, why: 'm = −1 [1].' },
      { q: 'Промінь через центр тонкої лінзи…', options: ['не відхиляється', 'йде через фокус', 'стає паралельним осі'], right: 0, why: 'Правило побудови [1].' },
      { q: 'Промінь, паралельний осі, після збиральної лінзи йде…', options: ['паралельно', 'через фокус', 'через центр'], right: 1, why: 'Правило побудови [1].' },
      { q: 'F = 10 см, d = 50 см. Зображення…', options: ['дійсне зменшене', 'дійсне збільшене', 'уявне'], right: 0, why: 'f = 12,5 см; m = −0,25 [1].' }
    ],
    note: 'Зменшуйте d від 60 см: після переходу через F зображення стане уявним.',
    related: ['fz-19-004', 'fz-19-002'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 2.4 «Thin Lenses»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 2.4; приклад 2.4', url: 'https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses', accessed: '2026-12-26' }]
  });
})();
