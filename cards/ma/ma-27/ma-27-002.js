/* Картка ma-27-002. Модель: n елементів у ряд; на сцені r з них однакові. */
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
    id: 'ma-27-002',
    title: 'Перестановки',
    level: 2,
    tags: ['перестановки', 'факторіал', 'повторення', 'комбінаторика'],
    desc: 'Перестановка — це порядок розташування всіх елементів. Для різних елементів кількість перестановок дорівнює факторіалу їх числа. Якщо є дві групи однакових елементів, факторіал ділять на факторіали розмірів груп.',
    formula: '<math display="block"><msub><mi>P</mi><mi>n</mi></msub><mo>=</mo><mi>n</mi><mo>!</mo></math><math display="block"><mi>P</mi><mo>=</mo><mfrac><mrow><mi>n</mi><mo>!</mo></mrow><mrow><msub><mi>k</mi><mn>1</mn></msub><mo>!</mo><msub><mi>k</mi><mn>2</mn></msub><mo>!</mo></mrow></mfrac></math>',
    vars: [['n', 'кількість елементів', 'ціле ≥ 0'], ['k₁, k₂', 'розміри груп однакових', 'цілі'], ['P', 'кількість перестановок', '—']],
    params: [
      { key: 'n', label: 'Елементів n', unit: '', min: 1, max: 5, step: 1, def: 4 },
      { key: 'r', label: 'Однакових r', unit: '', min: 1, max: 5, step: 1, def: 2 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.row = Array.from({ length: 5 }, () => ({ c: paint(lib.circle(svg, 20, ''), {}), l: lib.text(svg, '', 'label') }));
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const n = Math.round(p.n), r = Math.min(Math.round(p.r), n), base = Array.from({ length: n }, (_, i) => i < r ? 'А' : 'БВГД'[i - r]);
        const all = []; const go = (rest, acc) => { if (!rest.length) { all.push(acc); return; } const seen = new Set(); rest.forEach((c, i) => { if (seen.has(c)) return; seen.add(c); go(rest.slice(0, i).concat(rest.slice(i + 1)), acc + c); }); }; go(base, '');
        const j = Math.floor(t / 0.5) % all.length;
        el.row.forEach((q, i) => { const on = i < n, x = 180 + (i - (n - 1) / 2) * 56; q.c.el.style.display = q.l.el.style.display = on ? '' : 'none'; if (on) { q.c.set(x, 120); paint(q.c, { fill: all[j][i] === 'А' ? 'var(--v-force)' : 'var(--v-velocity)', fillOpacity: '0.3' }); paint(q.l, { fill: 'var(--text)', fontSize: '18px' }); q.l.set(x - 6, 126, all[j][i]); } });
        el.r1.put(`n = ${n};  однакових r = ${r}`);
        el.r2.put(`n!/r! = ${fact(n)}/${fact(r)} = ${fact(n) / fact(r)}`);
        el.r3.put(`переставлення ${j + 1} з ${all.length}`);
      }
    },
    example: p => { const n = Math.round(p.n), r = Math.min(Math.round(p.r), n); return { given: `n = ${n}; однакових ${r}`, steps: [`n! = ${fact(n)}`, `r! = ${fact(r)}`, `P = n!/r! = ${fact(n) / fact(r)}`], answer: `${fact(n) / fact(r)}` }; },
    apply: {
      inputs: [
        { key: 'n', label: 'n', unit: '', min: 0, max: 1000, def: 4, from: 'n' },
        { key: 'k1', label: 'Однакових k₁', unit: '', min: 1, max: 1000, def: 2, from: 'r' },
        { key: 'k2', label: 'Однакових k₂', unit: '', min: 1, max: 1000, def: 1 }
      ],
      calc: v => {
        const { n, k1, k2 } = v;
        if (![n, k1, k2].every(Number.isInteger) || k1 + (k2 > 1 ? k2 : 0) > n) return { steps: ['Потрібно цілі числа й k₁ + k₂ ≤ n (1 — повторів немає).'], result: 'Перевірте дані' };
        const P = fact(n) / (fact(k1) * fact(k2));
        return { steps: [`Дано: n = ${n}; k₁ = ${k1}; k₂ = ${k2}`, `n! = ${big(fact(n))}`, `k₁!·k₂! = ${big(fact(k1) * fact(k2))}`, `n!/(k₁!k₂!) = ${big(P)}`], result: `n! = ${big(fact(n))}; з повторами ${big(P)}` };
      },
      assumptions: ['Використовуються всі n елементів.', 'Порядок важливий.', 'Однакові елементи не розрізняються.'],
      limits: ['Розстановки по колу рахуються інакше.', 'Дуже великі числа показано наближено.', 'Тут не більше двох груп повторів.'],
      mistakes: ['Пишуть nⁿ замість n!.', 'Не ділять на факторіали повторів.', 'Вважають 0! = 0.', 'Ділять на k замість k!.'],
      refs: [{ name: 'Факторіал і перестановки з повторами', value: 'n!/(r₁!r₂!…)', src: 1 }, { name: 'Означення перестановки', value: 'порядок важливий', src: 2 }]
    },
    quiz: [
      { q: '4! = ?', options: ['16', '24', '10', '12'], right: 1, why: '1·2·3·4.' },
      { q: '0! = ?', options: ['0', 'n', '1', 'не визначено'], right: 2, why: 'За означенням.' },
      { q: 'Слово «ОКО»: перестановок', options: ['3', '6', '2', '9'], right: 0, why: '3!/2!.' },
      { q: '5 книжок на полиці:', options: ['25', '5', '60', '120'], right: 3, why: '5!.' },
      { q: 'Букви ААББ:', options: ['24', '6', '4', '12'], right: 1, why: '4!/(2!2!).' }
    ],
    note: 'Порядок виступу учасників конкурсу — це перестановка.',
    related: ['ma-27-001', 'ma-27-003'],
    checked: '2026-12-28',
    sources: [{ author: 'OpenStax', title: 'Algebra and Trigonometry 2e, 13 «Key Equations»', url: 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/13-key-equations', accessed: '2026-12-28' },
      { author: 'OpenStax', title: 'Algebra and Trigonometry 2e, 13 «Key Terms»', url: 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/13-key-terms', accessed: '2026-12-28' }]
  });
})();
