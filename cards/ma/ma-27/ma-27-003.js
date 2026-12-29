/* Картка ma-27-003. Модель: з n різних елементів обирають k без повторів. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };
  const sg = v => v < 0 ? `− ${fmt(-v)}` : `+ ${fmt(v)}`;
  const win = (x0, x1, y0, y1, top, h) => (x, y) => [20 + (x - x0) / (x1 - x0) * 320, top + h - (y - y0) / (y1 - y0) * h];
  const trace = (P, f, x0, x1, y0, y1) => { let d = '', on = false; for (let i = 0; i <= 320; i++) { const x = x0 + (x1 - x0) * i / 320, y = f(x); if (Number.isFinite(y) && y >= y0 && y <= y1) { const q = P(x, y); d += (on ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); on = true; } else on = false; } return d; };
  const pathv = (svg, lib, c, w = 2.5) => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: w, fill: 'none' }); return q; };
  const arrow = (svg, lib, c) => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: '2.5', fill: 'none' }); q.go = (a, b) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]) > 1 ? 9 : 0; q.el.setAttribute('d', `M${a[0]} ${a[1]}L${b[0]} ${b[1]}M${b[0] - L * Math.cos(g - 0.45)} ${b[1] - L * Math.sin(g - 0.45)}L${b[0]} ${b[1]}L${b[0] - L * Math.cos(g + 0.45)} ${b[1] - L * Math.sin(g + 0.45)}`); }; return q; };
  const P = (x, y, u = 25) => [180 + u * x, 126 - u * y];
  const axes = (svg, lib, u = 25) => { ln(svg, lib, 'var(--muted)', 1).set(...P(-160 / u, 0, u), ...P(160 / u, 0, u)); ln(svg, lib, 'var(--muted)', 1).set(...P(0, -112 / u, u), ...P(0, 112 / u, u)); };
  const num2 = v => fmt(Math.abs(v) < 1e-10 ? 0 : v);
  const zs = (a, b) => `${num2(a)} ${b < -1e-10 ? '−' : '+'} ${num2(Math.abs(b))}i`;
  const big = x => { const s = String(x); return s.length <= 15 ? s : `≈ ${s[0]},${s.slice(1, 6)}·10^${s.length - 1}`; };
  const fall = (n, k) => { let r = 1n; for (let i = 0; i < k; i++) r *= BigInt(n - i); return r; };
  const fact = n => fall(n, n);

  VYDYVO.card({
    id: 'ma-27-003',
    title: 'Розміщення та сполучення',
    level: 2,
    tags: ['розміщення', 'сполучення', 'комбінаторика', 'вибір'],
    desc: 'Розміщення — вибір k елементів з n, коли порядок важливий; сполучення — коли порядок не важливий. Кожне сполучення можна впорядкувати k! способами, тому Cₙᵏ = Aₙᵏ / k!.',
    formula: '<math display="block"><msubsup><mi>A</mi><mi>n</mi><mi>k</mi></msubsup><mo>=</mo><mfrac><mrow><mi>n</mi><mo>!</mo></mrow><mrow><mo>(</mo><mi>n</mi><mo>−</mo><mi>k</mi><mo>)</mo><mo>!</mo></mrow></mfrac></math><math display="block"><msubsup><mi>C</mi><mi>n</mi><mi>k</mi></msubsup><mo>=</mo><mfrac><mrow><mi>n</mi><mo>!</mo></mrow><mrow><mi>k</mi><mo>!</mo><mo>(</mo><mi>n</mi><mo>−</mo><mi>k</mi><mo>)</mo><mo>!</mo></mrow></mfrac></math>',
    vars: [['n', 'кількість елементів', 'ціле ≥ 0'], ['k', 'скільки обирають', '0 ≤ k ≤ n'], ['A, C', 'кількість виборів', '—']],
    params: [
      { key: 'n', label: 'n', unit: '', min: 1, max: 8, step: 1, def: 5 },
      { key: 'k', label: 'k', unit: '', min: 0, max: 8, step: 1, def: 3 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.d = Array.from({ length: 8 }, () => ({ c: paint(lib.circle(svg, 17, ''), { stroke: 'var(--text)' }), l: lib.text(svg, '', 'label') }));
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const n = Math.round(p.n), k = Math.min(Math.round(p.k), n), sets = []; const go = (s, from) => { if (s.length === k) { sets.push(s); return; } for (let i = from; i < n; i++) go([...s, i], i + 1); }; go([], 0);
        const j = Math.floor(t / 0.7) % sets.length;
        el.d.forEach((q, i) => { const on = i < n, x = 180 + (i - (n - 1) / 2) * 42; q.c.el.style.display = q.l.el.style.display = on ? '' : 'none'; if (on) { q.c.set(x, 120); paint(q.c, { fill: sets[j].includes(i) ? 'var(--v-force)' : 'var(--muted)', fillOpacity: '0.4' }); paint(q.l, { fill: 'var(--text)' }); q.l.set(x - 4, 125, String(i + 1)); } });
        el.r1.put(`Cₙᵏ: вибір ${j + 1} з ${sets.length}`);
        el.r2.put(`без порядку C = ${sets.length}`);
        el.r3.put(`з порядком A = C·k! = ${fall(n, k)}`);
      }
    },
    example: p => { const n = Math.round(p.n), k = Math.min(Math.round(p.k), n), A = fall(n, k); return { given: `n = ${n}; k = ${k}`, steps: [`A = n!/(n − k)! = ${A}`, `k! = ${fact(k)}`, `C = A/k! = ${A / fact(k)}`], answer: `A = ${A}; C = ${A / fact(k)}` }; },
    apply: {
      inputs: [
        { key: 'n', label: 'n', unit: '', min: 0, max: 1000, def: 5, from: 'n' },
        { key: 'k', label: 'k', unit: '', min: 0, max: 1000, def: 3, from: 'k' }
      ],
      calc: v => {
        const { n, k } = v;
        if (!Number.isInteger(n) || !Number.isInteger(k) || k > n) return { steps: ['Потрібно цілі 0 ≤ k ≤ n.'], result: 'Перевірте дані' };
        const A = fall(n, k), C = A / fact(k);
        return { steps: [`Дано: n = ${n}; k = ${k}`, `A = n·(n−1)·… (${k} множників) = ${big(A)}`, `k! = ${big(fact(k))}`, `C = A/k! = ${big(C)}`], result: `A = ${big(A)}; C = ${big(C)}` };
      },
      assumptions: ['Усі n елементів різні.', 'Без повторного вибору.', '0 ≤ k ≤ n.'],
      limits: ['Вибір з повтореннями рахується інакше.', 'Великі числа показано наближено.', 'На сцені n ≤ 8.'],
      mistakes: ['Плутають A і C.', 'Забувають ділити на k!.', 'Беруть k > n.', 'Рахують порядок там, де він не важливий.'],
      refs: [{ name: 'Факторіал і сполучення', value: 'n!/(r!(n − r)!)', src: 1 }, { name: 'Порядок важливий чи ні', value: 'перестановка проти сполучення', src: 2 }]
    },
    quiz: [
      { q: 'C з 5 по 2:', options: ['20', '10', '7', '25'], right: 1, why: '5·4/2.' },
      { q: 'A з 5 по 2:', options: ['10', '7', '20', '32'], right: 2, why: '5·4.' },
      { q: 'C з n по 0:', options: ['1', '0', 'n', 'n!'], right: 0, why: 'Порожній вибір.' },
      { q: 'Староста й заступник — це:', options: ['сполучення', 'сума', 'перестановка всіх', 'розміщення'], right: 3, why: 'Ролі різні.' },
      { q: 'C з 6 по 4 дорівнює C з 6 по:', options: ['4 лише', '2', '3', '1'], right: 1, why: 'Симетрія.' }
    ],
    note: 'Склад команди з кількох гравців без ролей — це сполучення.',
    related: ['ma-27-002', 'ma-28-001'],
    checked: '2026-12-28',
    sources: [{ author: 'OpenStax', title: 'Algebra and Trigonometry 2e, 13 «Key Equations»', url: 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/13-key-equations', accessed: '2026-12-28' },
      { author: 'OpenStax', title: 'Algebra and Trigonometry 2e, 13 «Key Terms»', url: 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/13-key-terms', accessed: '2026-12-28' }]
  });
})();
