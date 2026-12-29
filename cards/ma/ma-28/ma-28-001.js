/* Картка ma-28-001. Модель: незалежні випробування з однаковою ймовірністю успіху p. */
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
    id: 'ma-28-001',
    title: 'Імовірність і частота випробувань',
    level: 1,
    tags: ['імовірність', 'частота', 'випробування', 'закон великих чисел'],
    desc: 'Для рівноможливих результатів імовірність події дорівнює m/n. Відносна частота — частка успіхів у серії спроб. Вона випадкова, але зі збільшенням кількості спроб має тенденцію наближатися до ймовірності (закон великих чисел).',
    formula: '<math display="block"><mi>P</mi><mo>=</mo><mfrac><mi>m</mi><mi>n</mi></mfrac></math><math display="block"><mi>E</mi><mo>=</mo><mi>N</mi><mo>⋅</mo><mi>p</mi></math>',
    vars: [['m', 'сприятливі результати', 'ціле'], ['n', 'усі рівноможливі результати', 'ціле'], ['p', 'ймовірність', 'від 0 до 1'], ['N', 'кількість спроб', 'ціле'], ['E', 'очікувана кількість успіхів', '—']],
    params: [
      { key: 'N', label: 'Кількість кидань N', unit: '', min: 10, max: 1000, step: 10, def: 300 },
      { key: 'p', label: 'Імовірність p', unit: '', min: 0, max: 1, step: 0.05, def: 0.5 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.p = ln(svg, lib, 'var(--v-force)', 2); el.f = pathv(svg, lib, 'var(--v-velocity)', 2); el.ax = ln(svg, lib, 'var(--muted)', 1);
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        let s = 12345, hits = 0, d = ''; const N = Math.round(p.N), shown = Math.max(1, Math.round(N * Math.min((t % 10) / 6, 1))), X = i => 20 + 320 * i / N, Y = f => 230 - 215 * f;
        for (let i = 1; i <= shown; i++) { s = (s * 48271) % 2147483647; if (s / 2147483647 < p.p) hits++; d += (i === 1 ? 'M' : 'L') + X(i).toFixed(1) + ' ' + Y(hits / i).toFixed(1); }
        el.f.el.setAttribute('d', d); el.p.set(20, Y(p.p), 340, Y(p.p)); el.ax.set(20, 230, 340, 230);
        el.r1.put(`спроб ${shown};  успіхів ${hits}`);
        el.r2.put(`частота ${fmt(hits / shown)};  p = ${fmt(p.p)}`);
        el.r3.put('імітація з фіксованою послідовністю');
      }
    },
    example: p => ({ given: `N = ${p.N}; p = ${fmt(p.p)}`, steps: [`E = N·p = ${fmt(p.N * p.p)}`, 'фактична кількість успіхів випадкова'], answer: `близько ${fmt(p.N * p.p)}` }),
    apply: {
      inputs: [
        { key: 'm', label: 'Сприятливих m', unit: '', min: 0, max: 1000000000, def: 1 },
        { key: 'n', label: 'Усіх n', unit: '', min: 1, max: 1000000000, def: 6 },
        { key: 'N', label: 'Спроб N', unit: '', min: 0, max: 1000000000, def: 300, from: 'N' }
      ],
      calc: v => {
        if (![v.m, v.n, v.N].every(Number.isInteger) || v.m > v.n) return { steps: ['Потрібно цілі числа й m ≤ n.'], result: 'Перевірте дані' };
        const P = v.m / v.n;
        return { steps: [`Дано: m = ${v.m}; n = ${v.n}; N = ${v.N}`, `P = m/n = ${fmt(P)}`, `E = N·P = ${fmt(v.N * P)}`], result: `P = ${fmt(P)}; очікувано ${fmt(v.N * P)} успіхів` };
      },
      assumptions: ['Результати рівноможливі (для m/n).', 'Спроби незалежні.', 'p стала.'],
      limits: ['Коротка серія може сильно відхилятися від p.', 'Наближення не монотонне.', 'На сцені псевдовипадкова, відтворювана послідовність.'],
      mistakes: ['Вважають, що після серії невдач успіх «мусить» випасти.', 'Плутають частоту з імовірністю.', 'Чекають точно N·p успіхів.', 'Беруть нерівноможливі результати в m/n.'],
      refs: [{ name: 'Імовірність рівноможливих подій', value: 'm/n', src: 1 }, { name: 'Закон великих чисел', value: 'частота наближається до p', src: 1 }]
    },
    quiz: [
      { q: 'P випадіння 6 на кубику:', options: ['1/2', '1/6', '6', '1/3'], right: 1, why: '1 з 6.' },
      { q: 'P парного числа:', options: ['1/6', '1/3', '1/2', '2/3'], right: 2, why: '3 з 6.' },
      { q: 'Після 5 орлів P решки:', options: ['1/2', 'більше 1/2', '1', 'менше 1/2'], right: 0, why: 'Кидки незалежні.' },
      { q: 'N = 600, p = 1/6. E =', options: ['6', '60', '360', '100'], right: 3, why: '600/6.' },
      { q: 'Зі збільшенням N частота:', options: ['точно p', 'має тенденцію до p', 'росте', 'спадає'], right: 1, why: 'Закон великих чисел.' }
    ],
    note: 'Частку бракованих деталей оцінюють за великою перевіреною партією.',
    related: ['ma-27-003'],
    checked: '2026-12-28',
    sources: [{ author: 'OpenStax', title: 'Statistics, 3.1 «Terminology»', url: 'https://openstax.org/books/statistics/pages/3-1-terminology', accessed: '2026-12-28' }]
  });
})();
