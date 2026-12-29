/* Картка ma-27-001. Модель: три послідовні вибори з незмінною кількістю варіантів на кожному кроці. */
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
    id: 'ma-27-001',
    title: 'Дерево виборів і правило множення',
    level: 1,
    tags: ['комбінаторика', 'правило множення', 'дерево виборів', 'варіанти'],
    desc: 'Якщо на першому кроці є m варіантів, і після кожного з них на другому n, а далі k, то всього шляхів m·n·k. Дерево показує кожен шлях окремою гілкою.',
    formula: '<math display="block"><mi>N</mi><mo>=</mo><mi>m</mi><mo>⋅</mo><mi>n</mi><mo>⋅</mo><mi>k</mi></math>',
    vars: [['m, n, k', 'кількість виборів на кроках 1–3', 'цілі ≥ 1'], ['N', 'кількість варіантів', '—']],
    params: [
      { key: 'm', label: 'Крок 1', unit: '', min: 1, max: 4, step: 1, def: 2 },
      { key: 'n', label: 'Крок 2', unit: '', min: 1, max: 4, step: 1, def: 3 },
      { key: 'k', label: 'Крок 3', unit: '', min: 1, max: 4, step: 1, def: 2 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.t = pathv(svg, lib, 'var(--muted)', 1); el.h = pathv(svg, lib, 'var(--v-force)', 3);
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const { m, n, k } = p, N = m * n * k, Y = [16, 80, 150, 232], X = (level, i) => 10 + 340 * (i + 0.5) / [1, m, m * n, N][level];
        let d = ''; const cnt = [1, m, m * n, N], f = [0, m, n, k];
        for (let l = 1; l <= 3; l++) for (let i = 0; i < cnt[l]; i++) d += `M${X(l - 1, Math.floor(i / f[l]))} ${Y[l - 1]}L${X(l, i)} ${Y[l]}`;
        el.t.el.setAttribute('d', d);
        const j = Math.floor(t / 0.6) % N, path = [0, Math.floor(j / (n * k)), Math.floor(j / k), j];
        el.h.el.setAttribute('d', path.map((i, l) => (l ? 'L' : 'M') + X(l, i) + ' ' + Y[l]).join(''));
        el.r1.put(`${m} · ${n} · ${k} = ${N}`);
        el.r2.put(`шлях ${j + 1} з ${N}`);
        el.r3.put('кожна нижня точка — окремий варіант');
      }
    },
    example: p => ({ given: `m = ${p.m}; n = ${p.n}; k = ${p.k}`, steps: [`N = m·n·k = ${p.m}·${p.n}·${p.k}`, `N = ${p.m * p.n * p.k}`], answer: `${p.m * p.n * p.k} варіантів` }),
    apply: {
      inputs: [
        { key: 'm', label: 'Крок 1', unit: '', min: 0, max: 1000000, def: 2, from: 'm' },
        { key: 'n', label: 'Крок 2', unit: '', min: 0, max: 1000000, def: 3, from: 'n' },
        { key: 'k', label: 'Крок 3', unit: '', min: 0, max: 1000000, def: 2, from: 'k' }
      ],
      calc: v => {
        if (![v.m, v.n, v.k].every(Number.isInteger)) return { steps: ['Кількості мають бути цілими.'], result: 'Перевірте дані' };
        const N = BigInt(v.m) * BigInt(v.n) * BigInt(v.k);
        return { steps: [`Дано: ${v.m}; ${v.n}; ${v.k}`, `Після двох кроків: ${big(BigInt(v.m) * BigInt(v.n))}`, `N = m·n·k = ${big(N)}`], result: `${big(N)} варіантів` };
      },
      assumptions: ['Кількість виборів на кроці не залежить від попереднього вибору.', 'Кроки виконуються послідовно.', 'Порядок кроків сталий.'],
      limits: ['Якщо кількість залежить від гілки, просте множення не годиться.', 'Для «або» потрібне додавання.', 'На сцені до 4 виборів.'],
      mistakes: ['Додають замість множити.', 'Забувають про крок.', 'Рахують вузли замість шляхів.', 'Не враховують заборону повторів.'],
      refs: [{ name: 'Правило множення', value: 'm·n способів', src: 1 }]
    },
    quiz: [
      { q: '3 сорочки й 4 штанів. Комплектів:', options: ['7', '12', '34', '81'], right: 1, why: '3·4.' },
      { q: 'PIN із 2 цифр (повтори можна):', options: ['20', '90', '100', '10'], right: 2, why: '10·10.' },
      { q: '2 монети. Результатів:', options: ['4', '2', '3', '6'], right: 0, why: '2·2.' },
      { q: 'Кроки: 5, 1, 2. N =', options: ['8', '7', '52', '10'], right: 3, why: '5·1·2.' },
      { q: 'Коли додають?', options: ['послідовні кроки', 'або один, або інший вибір', 'завжди', 'ніколи'], right: 1, why: 'Несумісні варіанти.' }
    ],
    note: 'Кількість можливих паролів знаходять, перемножуючи кількості символів на кожній позиції.',
    related: ['ma-27-002', 'ma-27-003'],
    checked: '2026-12-28',
    sources: [{ author: 'OpenStax', title: 'Algebra and Trigonometry 2e, 13 «Key Terms»', url: 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/13-key-terms', accessed: '2026-12-28' }]
  });
})();
