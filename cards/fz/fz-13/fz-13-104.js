/* Картка fz-13-104. Модель: ф = k·q/r, суперпозиція; A = q(ф1 − ф2). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const K = 8.99e9;
  const sci = x => x !== 0 && (Math.abs(x) >= 1e5 || Math.abs(x) < 1e-3) ? x.toExponential(3).replace('.', ',').replace(/-/g, '−').replace('e+', '·10^').replace('e', '·10^') : fmt(x);
  const phi = (q1, q2, d, x, y) => K * (q1 / Math.hypot(x + d / 2, y) + q2 / Math.hypot(x - d / 2, y));
  const steps = (q1, q2, d, x1, y1, x2, y2, q) => { const a = phi(q1, q2, d, x1, y1), b = phi(q1, q2, d, x2, y2); return [
    `φ_A = k(q₁/r₁ + q₂/r₂) = ${sci(a)} В`,
    `φ_B = ${sci(b)} В`,
    `Напруга: U = φ_A − φ_B = ${sci(a - b)} В`,
    `Робота поля з A в B: A = qU = ${sci(q * (a - b))} Дж`]; };
  const answer = (q1, q2, d, x1, y1, x2, y2, q) => { const a = phi(q1, q2, d, x1, y1), b = phi(q1, q2, d, x2, y2); return `φ_A = ${sci(a)} В; φ_B = ${sci(b)} В; U = ${sci(a - b)} В; A = ${sci(q * (a - b))} Дж`; };
  /* поле на рисунку: заряди в точках x = ∓0,1 м; 600 px на метр */
  const D = 0.2, S = 600, PX = x => 180 + S * x, PY = y => 160 - S * y;
  const eq = (q1, q2, levels) => {
    const nx = 60, ny = 52, x0 = -0.3, y0 = -0.26, h = 0.01, v = [];
    for (let j = 0; j <= ny; j++) { v.push([]); for (let i = 0; i <= nx; i++) v[j].push(phi(q1, q2, D, x0 + i * h + 1e-6, y0 + j * h + 1e-6)); }
    return levels.map(L => {
      let s = '';
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const c = [[i, j, v[j][i]], [i + 1, j, v[j][i + 1]], [i + 1, j + 1, v[j + 1][i + 1]], [i, j + 1, v[j + 1][i]]], pts = [];
        for (let k = 0; k < 4; k++) { const a = c[k], b = c[(k + 1) % 4]; if ((a[2] - L) * (b[2] - L) < 0) { const f = (L - a[2]) / (b[2] - a[2]); pts.push([PX(x0 + (a[0] + (b[0] - a[0]) * f) * h), PY(y0 + (a[1] + (b[1] - a[1]) * f) * h)]); } }
        for (let k = 0; k + 1 < pts.length; k += 2) s += `M${pts[k][0].toFixed(1)} ${pts[k][1].toFixed(1)}L${pts[k + 1][0].toFixed(1)} ${pts[k + 1][1].toFixed(1)}`;
      }
      return s;
    });
  };
  const fieldLines = (q1, q2) => {
    const out = [], Q = [[-D / 2, q1], [D / 2, q2]];
    Q.forEach(([cx, q], n) => {
      if (!q || (q < 0 && Q[1 - n][1] > 0)) return;
      const m = Math.max(4, Math.round(Math.abs(q) * 3)), dir = Math.sign(q);
      for (let k = 0; k < m; k++) {
        const a = 2 * Math.PI * (k + 0.5) / m; let x = cx + 0.012 * Math.cos(a), y = 0.012 * Math.sin(a); const pts = [[PX(x), PY(y)]];
        for (let i = 0; i < 300; i++) {
          let ex = 0, ey = 0; for (const [ox, oq] of Q) { const r = Math.hypot(x - ox, y); ex += oq * (x - ox) / (r * r * r); ey += oq * y / (r * r * r); }
          const e = Math.hypot(ex, ey); if (!e) break;
          x += dir * 0.004 * ex / e; y += dir * 0.004 * ey / e; pts.push([PX(x), PY(y)]);
          if (Math.abs(x) > 0.3 || Math.abs(y) > 0.26 || Q.some(([ox, oq]) => oq && Math.hypot(x - ox, y) < 0.009)) break;
        }
        out.push('M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'));
      }
    });
    return out.join('');
  };

  VYDYVO.card({
    id: 'fz-13-104',
    title: 'Потенціал та еквіпотенціальні поверхні',
    level: 3,
    tags: ['потенціал', 'еквіпотенціаль', 'напруга', 'робота поля', 'силові лінії'],
    desc: 'Потенціал показує, яку потенціальну енергію мав би одиничний заряд у точці поля. Точки з однаковим потенціалом утворюють еквіпотенціальні поверхні, перпендикулярні силовим лініям; переміщення вздовж них не потребує роботи. Межі: точкові заряди у вакуумі.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>φ</mi><mo>=</mo><mfrac><mrow><mi>k</mi><mi>q</mi></mrow><mrow><mi>r</mi></mrow></mfrac><mo>,</mo><mspace width="1em"/><mi>A</mi><mo>=</mo><mi>q</mi><mo>(</mo><msub><mi>φ</mi><mn>1</mn></msub><mo>−</mo><msub><mi>φ</mi><mn>2</mn></msub><mo>)</mo></mtd></mtr></mtable></math>',
    vars: [['φ', 'потенціал', 'В'], ['k', '8,99·10⁹', 'Н·м²/Кл²'], ['r', 'відстань від заряду', 'м'], ['U', 'напруга φ_A − φ_B', 'В'], ['A', 'робота поля над зарядом q', 'Дж']],
    params: [
      { key: 'q1', label: 'Заряд q₁ (лівий)', unit: 'нКл', min: -5, max: 5, step: 0.5, def: 3 },
      { key: 'q2', label: 'Заряд q₂ (правий)', unit: 'нКл', min: -5, max: 5, step: 0.5, def: -3 },
      { key: 'x', label: 'Пробна точка x', unit: 'см', min: -25, max: 25, step: 1, def: 5 },
      { key: 'y', label: 'Пробна точка y', unit: 'см', min: -22, max: 22, step: 1, def: 10 }
    ],
    anim: {
      view: [360, 388],
      setup(svg, lib) {
        const el = { sig: '' };
        el.fl = ln(lib, svg, 'var(--muted)', 1); el.eqp = ln(lib, svg, '#f97316', 1.4); el.eqn = ln(lib, svg, '#2563eb', 1.4); el.eq0 = ln(lib, svg, '#22c55e', 1.6);
        el.way = ln(lib, svg, 'var(--text)', 1.5, { strokeDasharray: '4 4' });
        el.a = dot(lib, svg, 12, '#dc2626'); el.b = dot(lib, svg, 12, '#2563eb');
        el.s1 = info(lib, svg); el.s2 = info(lib, svg);
        el.st = dot(lib, svg, 4, 'var(--text)'); el.pr = dot(lib, svg, 6, '#22c55e');
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const q1 = p.q1 * 1e-9, q2 = p.q2 * 1e-9, sig = p.q1 + '|' + p.q2;
        if (el.sig !== sig) {
          el.sig = sig;
          const L = [50, 100, 200, 400, 800], c = eq(q1, q2, [...L, ...L.map(x => -x), 0.001]);
          el.eqp.el.setAttribute('d', c.slice(0, 5).join('')); el.eqn.el.setAttribute('d', c.slice(5, 10).join(''));
          el.eq0.el.setAttribute('d', p.q1 * p.q2 < 0 ? c[10] : '');
          el.fl.el.setAttribute('d', fieldLines(q1, q2));
          [[el.a, p.q1, el.s1, -0.1], [el.b, p.q2, el.s2, 0.1]].forEach(([d, q, s, x]) => { d.el.style.fill = q > 0 ? '#dc2626' : q < 0 ? '#2563eb' : '#94a3b8'; d.set(PX(x), PY(0)); s.el.style.fill = '#fff'; s.el.style.fontSize = '16px'; s.set(PX(x) - 5, PY(0) + 6, q > 0 ? '+' : q < 0 ? '−' : '0'); });
        }
        const u = Math.min(1, (t % 6) / 4), ax = 0, ay = -0.15, x = ax + (p.x / 100 - ax) * u, y = ay + (p.y / 100 - ay) * u;
        el.way.set([[PX(ax), PY(ay)], [PX(p.x / 100), PY(p.y / 100)]]);
        el.st.set(PX(ax), PY(ay)); el.pr.set(PX(x), PY(y));
        const near = Math.min(Math.hypot(x + 0.1, y), Math.hypot(x - 0.1, y)) < 0.012;
        const a = phi(q1, q2, D, ax, ay), b = near ? 0 : phi(q1, q2, D, x, y);
        el.r1.set(8, 340, near ? 'точка надто близько до заряду' : `потенціал точки: ${fmt(+b.toFixed(1))} В`);
        el.r2.set(8, 360, near ? '' : `робота поля над +1 нКл: ${fmt(+((a - b)).toFixed(1))} нДж`);
        el.r3.set(8, 380, 'помаранчеві φ > 0, сині φ < 0, зелена φ = 0');
      }
    },
    example: p => { const a = [p.q1 * 1e-9, p.q2 * 1e-9, 0.2, 0, -0.15, p.x / 100, p.y / 100, 1e-9]; return { given: `q₁ = ${fmt(p.q1)} нКл; q₂ = ${fmt(p.q2)} нКл; заряди в (∓10; 0) см; A(0; −15), B(${fmt(p.x)}; ${fmt(p.y)}) см; q = 1 нКл`, steps: steps(...a), answer: answer(...a) }; },
    apply: {
      inputs: [
        { key: 'q1', label: 'Заряд q₁', unit: 'Кл', min: -1000, max: 1000, def: 3e-9 },
        { key: 'q2', label: 'Заряд q₂', unit: 'Кл', min: -1000, max: 1000, def: -3e-9 },
        { key: 'd', label: 'Відстань між зарядами', unit: 'м', min: 1e-12, max: 1e+9, def: 0.2 },
        { key: 'x1', label: 'Точка A: x', unit: 'м', min: -1e+9, max: 1e+9, def: 0 },
        { key: 'y1', label: 'Точка A: y', unit: 'м', min: -1e+9, max: 1e+9, def: -0.15 },
        { key: 'x2', label: 'Точка B: x', unit: 'м', min: -1e+9, max: 1e+9, def: 0.05 },
        { key: 'y2', label: 'Точка B: y', unit: 'м', min: -1e+9, max: 1e+9, def: 0.1 },
        { key: 'q', label: 'Пробний заряд q', unit: 'Кл', min: -1000, max: 1000, def: 1e-9 }
      ],
      calc: v => {
        const at = (x, y) => (y === 0 && (x === -v.d / 2 || x === v.d / 2));
        if (at(v.x1, v.y1) || at(v.x2, v.y2)) return { warn: 'Точка збігається із зарядом: потенціал точкового заряду тут не визначений.', steps: [], result: '' };
        const a = [v.q1, v.q2, v.d, v.x1, v.y1, v.x2, v.y2, v.q];
        return { warn: '', steps: [`Дано: заряди в точках x = ∓d/2 на осі; q₁ = ${sci(v.q1)} Кл; q₂ = ${sci(v.q2)} Кл; d = ${fmt(v.d)} м`, ...steps(...a)], result: answer(...a) };
      },
      assumptions: ['φ = kq/r, k = 8,99·10⁹; потенціали додаються [1].', 'Еквіпотенціалі перпендикулярні силовим лініям, уздовж них робота не виконується [2].', 'Заряди лежать на осі x симетрично від початку координат.'],
      limits: ['Точкові заряди у вакуумі.', 'Потенціал на нескінченності дорівнює нулю.', 'Рисунок — переріз однією площиною; кількість ліній умовна.'],
      mistakes: ['Додають потенціали як вектори.', 'Гублять знак заряду в kq/r.'],
      refs: [{ name: 'Кулонівська стала', value: '8,99·10⁹ Н·м²/Кл²', src: 1 }, { name: 'Приклад: −3,00 нКл, r = 5,00 см', value: '−539 В', src: 1 }]
    },
    quiz: [
      { q: 'Робота поля при переміщенні вздовж еквіпотенціалі…', options: ['нульова', 'додатна', 'від’ємна'], right: 0, why: 'Δφ = 0 [2].' },
      { q: 'Силові лінії відносно еквіпотенціалей…', options: ['паралельні', 'перпендикулярні'], right: 1, why: '[2].' },
      { q: 'Відстань від заряду подвоїли. Потенціал за модулем…', options: ['удвічі менший', 'у 4 рази менший'], right: 0, why: 'φ ∝ 1/r.' },
      { q: 'Посередині між зарядами +q і −q потенціал…', options: ['0', '2kq/r', '−2kq/r'], right: 0, why: 'Внески компенсуються.' },
      { q: 'q = 2 нКл, U = 100 В. Робота?', options: ['200 нДж', '50 нДж', '200 Дж'], right: 0, why: 'A = qU.' }
    ],
    related: ['fz-13-001', 'fz-13-002'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 7.3 «Calculations of Electric Potential»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 7.8, 7.9; приклад 7.10', url: 'https://openstax.org/books/university-physics-volume-2/pages/7-3-calculations-of-electric-potential', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 7.5 «Equipotential Surfaces and Conductors»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 7.5', url: 'https://openstax.org/books/university-physics-volume-2/pages/7-5-equipotential-surfaces-and-conductors', accessed: '2026-12-27' }]
  });
})();
