/* Картка fz-19-107. Модель: 1/d + 1/d′ = 1/f, f = ±R/2; параксіальне наближення, дзеркало на схемі плоске. */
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
  const solve = (d, R, type) => { const f = (type === 0 ? 1 : -1) * R / 2; if (Math.abs(d - f) < 1e-9) return { f, inf: true }; const di = 1 / (1 / f - 1 / d); return { f, di, m: -di / d, inf: false }; };
  const kind = q => q.inf ? 'зображення на нескінченності' : `${q.di > 0 ? 'дійсне, перевернуте' : 'уявне, пряме'}, ${Math.abs(Math.abs(q.m) - 1) < 1e-6 ? 'натуральної величини' : Math.abs(q.m) > 1 ? 'збільшене' : 'зменшене'}`;
  const steps = (d, R, type) => { const q = solve(d, R, type); const s = [`f = ${type === 0 ? '' : '−'}R/2 = ${fmt(q.f)} см`]; if (q.inf) s.push('d = f: відбиті промені паралельні'); else s.push(`1/d′ = 1/f − 1/d = 1/(${fmt(q.f)}) − 1/${fmt(d)}; d′ = ${fmt(q.di)} см`, `m = −d′/d = ${fmt(q.m)}`); return s; };
  const answer = (d, R, type) => { const q = solve(d, R, type); return q.inf ? kind(q) : `d′ = ${fmt(q.di)} см; m = ${fmt(q.m)}; ${kind(q)}`; };

  VYDYVO.card({
    id: 'fz-19-107',
    title: 'Сферичні дзеркала',
    level: 2,
    tags: ['дзеркало', 'увігнуте дзеркало', 'опукле дзеркало', 'фокус', 'зображення'],
    desc: 'Увігнуте дзеркало збирає паралельні промені у фокусі, опукле розсіює їх так, ніби вони виходять з уявного фокуса. Положення зображення знаходять трьома променями або за формулою дзеркала. Межі: параксіальні промені.',
    formula: '<math display="block"><mtable><mtr><mtd><mfrac><mn>1</mn><mi>d</mi></mfrac><mo>+</mo><mfrac><mn>1</mn><msup><mi>d</mi><mo>′</mo></msup></mfrac><mo>=</mo><mfrac><mn>1</mn><mi>f</mi></mfrac></mtd></mtr><mtr><mtd><mi>f</mi><mo>=</mo><mfrac><mi>R</mi><mn>2</mn></mfrac><mo>,</mo><mspace width="1em"/><mi>m</mi><mo>=</mo><mo>−</mo><mfrac><msup><mi>d</mi><mo>′</mo></msup><mi>d</mi></mfrac></mtd></mtr></mtable></math>',
    vars: [['d', 'відстань до предмета', 'см'], ['d′', 'відстань до зображення (від’ємна — уявне)', 'см'], ['f', 'фокусна відстань (від’ємна для опуклого)', 'см'], ['R', 'радіус кривини', 'см'], ['m', 'збільшення', '']],
    params: [
      { key: 'type', label: 'Дзеркало: 1 увігнуте, 2 опукле', unit: '', min: 1, max: 2, step: 1, def: 1 },
      { key: 'd', label: 'Відстань d', unit: 'см', min: 5, max: 60, step: 1, def: 45 },
      { key: 'R', label: 'Радіус R', unit: 'см', min: 10, max: 60, step: 2, def: 40 },
      { key: 'h', label: 'Висота предмета', unit: 'см', min: 2, max: 10, step: 1, def: 6 }
    ],
    anim: {
      view: [360, 360],
      setup(svg, lib) {
        const el = { r: [], v: [] };
        el.ax = ln(lib, svg, 'var(--muted)', 1); el.mir = ln(lib, svg, 'var(--text)', 3); el.flat = ln(lib, svg, 'var(--muted)', 1, { strokeDasharray: '2 3' });
        ['#dc2626', '#059669', '#d97706'].forEach(c => { el.r.push(ln(lib, svg, c, 1.5)); el.v.push(ln(lib, svg, c, 1, { strokeDasharray: '4 4' })); });
        el.f = dot(lib, svg, 4, '#2563eb'); el.c = dot(lib, svg, 4, 'var(--muted)'); el.tf = cap(lib, svg, 'F', 0, 0); el.tc = cap(lib, svg, 'C', 0, 0);
        el.o = ln(lib, svg, '#2563eb', 3); el.i = ln(lib, svg, '#7c3aed', 3);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const type = p.type - 1, q = solve(p.d, p.R, type), k = 3.6, mx = 260, ay = 160, sg = type === 0 ? 1 : -1;
        el.ax.set([[0, ay], [360, ay]]);
        const arc = []; for (let y = -110; y <= 110; y += 10) arc.push([mx - sg * 22 * (y / 110) ** 2, ay + y]); el.mir.set(arc); el.flat.set([[mx, 40], [mx, 280]]);
        const fx = mx - k * q.f, cxp = mx - k * 2 * q.f;
        el.f.set(fx, ay); el.tf.set(fx - 4, ay - 10, 'F'); el.c.set(cxp, ay); el.tc.set(cxp - 4, ay - 10, 'C');
        const ox = mx - k * p.d, h = k * p.h, tip = [ox, ay - h];
        el.o.set([[ox, ay], tip, [ox - 5, ay - h + 8], tip, [ox + 5, ay - h + 8]]);
        const hi = q.inf ? 0 : k * q.m * p.h, ix = q.inf ? 0 : mx - k * q.di, itip = [ix, ay - hi], sn = hi > 0 ? 1 : -1;
        el.i.set(q.inf ? [] : [[ix, ay], itip, [ix - 5, itip[1] + 8 * sn], itip, [ix + 5, itip[1] + 8 * sn]]);
        el.i.el.style.strokeDasharray = !q.inf && q.di < 0 ? '5 4' : 'none';
        const hits = [ay - h, q.inf ? null : ay - hi, ay];
        hits.forEach((y, n) => {
          if (y === null || Math.abs(y - ay) > 130) { el.r[n].set([]); el.v[n].set([]); return; }
          const P = [mx, y]; let dx, dy;
          if (q.inf) { dx = -p.d * k; dy = h; } else if (q.di > 0) { dx = itip[0] - mx; dy = itip[1] - y; } else { dx = mx - itip[0]; dy = y - itip[1]; }
          const u = 1 / Math.hypot(dx, dy);
          el.r[n].set([tip, P, [mx + dx * u * 420, y + dy * u * 420]]);
          el.v[n].set(!q.inf && q.di < 0 ? [P, itip] : []);
        });
        el.r1.set(8, 316, q.inf ? 'd = f: промені паралельні' : `d′ = ${fmt(+q.di.toFixed(1))} см; m = ${fmt(+q.m.toFixed(2))}`);
        el.r2.set(8, 342, kind(q));
      }
    },
    example: p => ({ given: `${p.type === 1 ? 'увігнуте' : 'опукле'} дзеркало; d = ${fmt(p.d)} см; R = ${fmt(p.R)} см`, steps: steps(p.d, p.R, p.type - 1), answer: answer(p.d, p.R, p.type - 1) }),
    apply: {
      inputs: [
        { key: 'mode', label: 'Дзеркало', options: ['увігнуте', 'опукле'], def: 0 },
        { key: 'd', label: 'Відстань до предмета d', unit: 'см', min: 0.001, max: 1e+9, def: 30 },
        { key: 'R', label: 'Радіус кривини R', unit: 'см', min: 0.001, max: 1e+9, def: 40 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: d = ${fmt(v.d)} см; R = ${fmt(v.R)} см`, ...steps(v.d, v.R, v.mode)], result: answer(v.d, v.R, v.mode) }),
      assumptions: ['f = R/2; 1/d + 1/d′ = 1/f; m = −d′/d; f > 0 для увігнутого, f < 0 для опуклого; d′ > 0 — зображення дійсне [1].', 'На схемі промені відбиваються від плоскої лінії (параксіальне наближення).'],
      limits: ['Лише промені, близькі до осі.', 'Сферичну аберацію не враховано.', 'Дуже далекі зображення виходять за межі малюнка.'],
      mistakes: ['Беруть f = R замість R/2.', 'Забувають знак мінус фокусної відстані опуклого дзеркала.', 'Плутають дійсне та уявне зображення за знаком d′.'],
      refs: [{ name: 'Кератометр (приклад 2.2): d = 12 см, m = 0,032', value: 'f ≈ −0,40 см', src: 1 }]
    },
    quiz: [
      { q: 'R = 40 см. Фокусна відстань увігнутого дзеркала…', options: ['20 см', '40 см'], right: 0, why: 'f = R/2 [1].' },
      { q: 'Опукле дзеркало дає зображення…', options: ['уявне, зменшене', 'дійсне, збільшене'], right: 0, why: 'f < 0.' },
      { q: 'Предмет між F та увігнутим дзеркалом. Зображення…', options: ['уявне, пряме', 'дійсне, перевернуте'], right: 0, why: 'd′ < 0 [1].' },
      { q: 'Предмет у центрі кривини. Збільшення m =', options: ['−1', '2'], right: 0, why: 'd′ = d = 2f.' },
      { q: 'Від’ємне d′ означає, що зображення…', options: ['за дзеркалом, уявне', 'перед дзеркалом, дійсне'], right: 0, why: '[1].' }
    ],
    related: ['fz-19-001', 'fz-19-004'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 2.2 «Spherical Mirrors»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 2.3, 2.5, 2.9; приклад 2.2', url: 'https://openstax.org/books/university-physics-volume-3/pages/2-2-spherical-mirrors', accessed: '2026-12-27' }]
  });
})();
