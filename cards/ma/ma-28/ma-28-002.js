/* Картка ma-28-002. Модель: невелика числова вибірка; на сцені три значення змінні, п’ять сталих. */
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
    id: 'ma-28-002',
    title: 'Гістограма та міри центру',
    level: 2,
    tags: ['гістограма', 'середнє', 'медіана', 'статистика'],
    desc: 'Гістограма показує, скільки значень вибірки потрапляє в кожен інтервал. Середнє — сума значень, поділена на їх кількість, медіана — серединне значення впорядкованого ряду, мода — найчастіше значення. Середнє чутливіше до крайніх значень, ніж медіана.',
    formula: '<math display="block"><mover><mi>x</mi><mo>¯</mo></mover><mo>=</mo><mfrac><mrow><mo>∑</mo><msub><mi>x</mi><mi>i</mi></msub></mrow><mi>n</mi></mfrac></math><math display="block"><mi>s</mi><mo>=</mo><msqrt><mfrac><mrow><mo>∑</mo><msup><mrow><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover><mi>x</mi><mo>¯</mo></mover><mo>)</mo></mrow><mn>2</mn></msup></mrow><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></mfrac></msqrt></math>',
    vars: [['xᵢ', 'значення вибірки', '—'], ['n', 'обсяг вибірки', 'ціле'], ['x̄', 'середнє', '—'], ['s', 'вибіркове стандартне відхилення', '—'], ['w', 'ширина інтервалу', '—']],
    params: [
      { key: 'a', label: 'Значення x₁', unit: '', min: 0, max: 10, step: 1, def: 2 },
      { key: 'b', label: 'Значення x₂', unit: '', min: 0, max: 10, step: 1, def: 6 },
      { key: 'c', label: 'Значення x₃', unit: '', min: 0, max: 10, step: 1, def: 9 },
      { key: 'w', label: 'Ширина інтервалу', unit: '', min: 1, max: 4, step: 1, def: 2 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.bars = Array.from({ length: 11 }, () => poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)'));
        el.ax = ln(svg, lib, 'var(--muted)', 1); el.me = ln(svg, lib, 'var(--v-force)', 2.5); el.md = ln(svg, lib, 'var(--text)', 2.5); el.md.el.setAttribute('stroke-dasharray', '5 4');
        lib.text(svg, '0', 'muted-label').set(18, 244); lib.text(svg, '11', 'muted-label').set(328, 244);
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const data = [p.a, p.b, p.c, 3, 4, 5, 5, 7], w = Math.round(p.w), X = v => 20 + v * 320 / 11, shown = Math.min(8, Math.floor((t % 9) / 0.4) + 1), part = data.slice(0, shown);
        el.bars.forEach((q, i) => { const lo = i * w, cnt = part.filter(v => v >= lo && v < lo + w).length; q.el.style.display = cnt && lo < 11 ? '' : 'none'; if (cnt) { const x1 = X(lo), x2 = X(Math.min(11, lo + w)), y = 230 - cnt * 26; q.pts([[x1, 230], [x1, y], [x2, y], [x2, 230]]); } });
        const s = [...data].sort((x, y) => x - y), mean = data.reduce((x, y) => x + y, 0) / 8, med = (s[3] + s[4]) / 2;
        el.ax.set(20, 230, 340, 230); el.me.set(X(mean), 20, X(mean), 230); el.md.set(X(med), 20, X(med), 230);
        el.r1.put(`вибірка: ${data.join(', ')}`);
        el.r2.put(`середнє ${fmt(mean)} (суцільна червона)`);
        el.r3.put(`медіана ${fmt(med)} (штрихова)`);
      }
    },
    example: p => { const d = [p.a, p.b, p.c, 3, 4, 5, 5, 7], s = [...d].sort((x, y) => x - y), sum = d.reduce((x, y) => x + y, 0); return { given: d.join(', '), steps: [`сума = ${sum}; середнє = ${fmt(sum / 8)}`, `впорядковано: ${s.join(', ')}`, `медіана = ${fmt((s[3] + s[4]) / 2)}`], answer: `середнє ${fmt(sum / 8)}; медіана ${fmt((s[3] + s[4]) / 2)}` }; },
    apply: {
      inputs: [
        { key: 'n', label: 'Скільки чисел у ряді (2–10)', unit: '', min: 2, max: 10, def: 8 },
        { key: 'x1', label: 'x1', unit: '', min: -1000000000, max: 1000000000, def: 2, from: 'a' },
        { key: 'x2', label: 'x2', unit: '', min: -1000000000, max: 1000000000, def: 6, from: 'b' },
        { key: 'x3', label: 'x3', unit: '', min: -1000000000, max: 1000000000, def: 9, from: 'c' },
        { key: 'x4', label: 'x4', unit: '', min: -1000000000, max: 1000000000, def: 3 },
        { key: 'x5', label: 'x5', unit: '', min: -1000000000, max: 1000000000, def: 4 },
        { key: 'x6', label: 'x6', unit: '', min: -1000000000, max: 1000000000, def: 5 },
        { key: 'x7', label: 'x7', unit: '', min: -1000000000, max: 1000000000, def: 5 },
        { key: 'x8', label: 'x8', unit: '', min: -1000000000, max: 1000000000, def: 7 },
        { key: 'x9', label: 'x9', unit: '', min: -1000000000, max: 1000000000, def: 0 },
        { key: 'x10', label: 'x10', unit: '', min: -1000000000, max: 1000000000, def: 0 }
      ],
      calc: v => {
        if (!Number.isInteger(v.n)) return { steps: ['n має бути цілим.'], result: 'Перевірте n' };
        const d = Array.from({ length: v.n }, (_, i) => v['x' + (i + 1)]), n = d.length, s = [...d].sort((x, y) => x - y), mean = d.reduce((x, y) => x + y, 0) / n;
        const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, c = new Map(); d.forEach(x => c.set(x, (c.get(x) || 0) + 1));
        const top = Math.max(...c.values()), mode = top === 1 ? 'немає' : s.filter((x, i) => s.indexOf(x) === i && c.get(x) === top).map(fmt).join('; ');
        const ss = d.reduce((q, x) => q + (x - mean) ** 2, 0), sd = Math.sqrt(ss / (n - 1)), sg2 = Math.sqrt(ss / n);
        return { steps: [`Дано (${n}): ${d.map(fmt).join('; ')}`, `Середнє: ${fmt(mean)}`, `Впорядковано: ${s.map(fmt).join('; ')}`, `Медіана: ${fmt(med)}`, `Мода: ${mode}`, `Розмах: ${fmt(s[n - 1] - s[0])}`, `Вибіркове s (ділення на n − 1): ${fmt(sd)}`, `σ для сукупності (ділення на n): ${fmt(sg2)}`], result: `середнє ${fmt(mean)}; медіана ${fmt(med)}; мода ${mode}; розмах ${fmt(s[n - 1] - s[0])}; s = ${fmt(sd)}` };
      },
      assumptions: ['Дані числові.', 'Інтервали гістограми однакові, ліва межа входить.', 'Значення на сцені від 0 до 10.'],
      limits: ['Вигляд гістограми залежить від ширини інтервалу.', 'У «Застосувати» не більше 10 чисел.', 'Міри центру не показують форму розподілу повністю.'],
      mistakes: ['Беруть медіану з невпорядкованого ряду.', 'Плутають моду з найбільшим значенням.', 'Ділять на n замість n − 1 для вибіркового s.', 'Вважають середнє й медіану завжди рівними.'],
      refs: [{ name: 'Гістограма, середнє, медіана, мода', value: 'означення', src: 1 }]
    },
    quiz: [
      { q: 'Медіана 1, 3, 9:', options: ['4', '3', '9', '13'], right: 1, why: 'Середнє за порядком.' },
      { q: 'Середнє 2, 4, 9:', options: ['4', '9', '5', '15'], right: 2, why: '15/3.' },
      { q: 'Мода 1, 2, 2, 7:', options: ['2', '7', '3', '1'], right: 0, why: 'Найчастіше.' },
      { q: 'Розмах 3, 8, 10:', options: ['10', '21', '8', '7'], right: 3, why: '10 − 3.' },
      { q: 'Що сильніше змінить великий викид?', options: ['медіану', 'середнє', 'моду', 'кількість інтервалів'], right: 1, why: 'Входить у суму.' }
    ],
    note: 'Типову зарплату часто описують медіаною, бо вона менше залежить від крайніх значень.',
    related: ['ma-28-001', 'ma-28-003'],
    checked: '2026-12-29',
    sources: [{ author: 'OpenStax', title: 'Introductory Statistics 2e, 2.5 «Measures of the Center of the Data»', url: 'https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data', accessed: '2026-12-29' },
      { author: 'OpenStax', title: 'Introductory Statistics 2e, 2 «Chapter Review»', url: 'https://openstax.org/books/introductory-statistics-2e/pages/2-chapter-review', accessed: '2026-12-29' }]
  });
})();
