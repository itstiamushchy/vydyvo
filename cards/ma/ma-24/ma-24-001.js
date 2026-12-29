/* Картка ma-24-001. Модель: y′ = kx − y. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };
  const sg = v => v < 0 ? `− ${fmt(-v)}` : `+ ${fmt(v)}`;
  const P = (x, y) => [180 + 20 * x, 128 - 20 * y];
  const axes = (svg, lib) => { ln(svg, lib, 'var(--muted)', 1).set(...P(-8, 0), ...P(8, 0)); ln(svg, lib, 'var(--muted)', 1).set(...P(0, -5.8), ...P(0, 5.8)); };
  const arrow = (svg, lib, c) => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: '2.5', fill: 'none' }); q.go = (a, b) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]) > 1 ? 9 : 0; q.el.setAttribute('d', `M${a[0]} ${a[1]}L${b[0]} ${b[1]}M${b[0] - L * Math.cos(g - 0.45)} ${b[1] - L * Math.sin(g - 0.45)}L${b[0]} ${b[1]}L${b[0] - L * Math.cos(g + 0.45)} ${b[1] - L * Math.sin(g + 0.45)}`); }; return q; };
  const win = (x0, x1, y0, y1, top, h) => (x, y) => [20 + (x - x0) / (x1 - x0) * 320, top + h - (y - y0) / (y1 - y0) * h];
  const trace = (P, f, x0, x1, y0, y1) => { let d = '', on = false; for (let i = 0; i <= 320; i++) { const x = x0 + (x1 - x0) * i / 320, y = f(x); if (Number.isFinite(y) && y >= y0 && y <= y1) { const q = P(x, y); d += (on ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); on = true; } else on = false; } return d; };
  const pathv = (svg, lib, c, w = 2.5) => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: w, fill: 'none' }); return q; };

  VYDYVO.card({
    id: 'ma-24-001',
    title: 'Поле напрямків',
    level: 3,
    tags: ['поле напрямків', 'диференціальне рівняння', 'інтегральна крива', 'нахил'],
    desc: 'Диференціальне рівняння y′ = f(x, y) задає нахил розв’язку в кожній точці. Короткі відрізки з цим нахилом у вузлах сітки утворюють поле напрямків, а крива розв’язку всюди дотикається до нього. Початкова точка вибирає одну криву.',
    formula: '<math display="block"><msup><mi>y</mi><mo>′</mo></msup><mo>=</mo><mi>k</mi><mi>x</mi><mo>−</mo><mi>y</mi></math><math display="block"><mi>tg</mi><mo>&#8289;</mo><mi>φ</mi><mo>=</mo><msup><mi>y</mi><mo>′</mo></msup></math>',
    vars: [['x, y', 'координати точки', '—'], ['k', 'параметр', '—'], ['y′', 'нахил поля', '—'], ['φ', 'кут нахилу', '°']],
    params: [
      { key: 'k', label: 'Параметр k', unit: '', min: -2, max: 2, step: 0.5, def: 1 },
      { key: 'x', label: 'x₀', unit: '', min: -3, max: 3, step: 0.5, def: -2 },
      { key: 'y', label: 'y₀', unit: '', min: -3, max: 3, step: 0.5, def: 2 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.g = pathv(svg, lib, 'var(--muted)', 1.5); el.f = pathv(svg, lib, 'var(--v-velocity)'); el.p = paint(lib.circle(svg, 5, ''), { fill: 'var(--v-force)' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const P = (x, y) => [180 + 32 * x, 126 - 32 * y];
        let d = ''; for (let x = -4.5; x <= 4.5; x += 0.75) for (let y = -3; y <= 3; y += 0.75) { const s = p.k * x - y, h = 0.22 / Math.hypot(1, s), a = P(x - h, y - s * h), b = P(x + h, y + s * h); d += `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`; }
        el.g.el.setAttribute('d', d);
        const C = p.y - p.k * (p.x - 1), y = x => p.k * (x - 1) + C * Math.exp(-(x - p.x)), x1 = p.x + (4.8 - p.x) * Math.min((t % 8) / 4, 1);
        el.f.el.setAttribute('d', trace(P, y, p.x, x1, -3.4, 3.6)); el.p.set(...P(p.x, p.y));
        el.r1.put(`y′ = ${fmt(p.k)}·x − y`);
        el.r2.put(`у точці (${fmt(p.x)}; ${fmt(p.y)}): y′ = ${fmt(p.k * p.x - p.y)}`);
        el.r3.put('крива йде вздовж відрізків поля');
      }
    },
    example: p => { const s = p.k * p.x - p.y; return { given: `k = ${fmt(p.k)}; точка (${fmt(p.x)}; ${fmt(p.y)})`, steps: [`y′ = kx − y = ${fmt(s)}`, `φ = arctg y′ = ${fmt(Math.atan(s) / R)}°`], answer: `нахил ${fmt(s)}` }; },
    apply: {
      inputs: [
        { key: 'x', label: 'x', unit: '', min: -1000000, max: 1000000, def: -2, from: 'x' },
        { key: 'y', label: 'y', unit: '', min: -1000000, max: 1000000, def: 2, from: 'y' },
        { key: 'k', label: 'k', unit: '', min: -1000000, max: 1000000, def: 1, from: 'k' }
      ],
      calc: v => {
        const s = v.k * v.x - v.y;
        return { steps: [`Дано: x = ${fmt(v.x)}; y = ${fmt(v.y)}; k = ${fmt(v.k)}`, `y′ = kx − y = ${fmt(s)}`, `φ = arctg(y′) = ${fmt(Math.atan(s) / R)}°`], result: `нахил ${fmt(s)}; кут ${fmt(Math.atan(s) / R)}°` };
      },
      assumptions: ['Однаковий масштаб осей.', 'k стале.', 'Розв’язок проходить через (x₀; y₀).'],
      limits: ['Поле показано лише у вузлах сітки.', 'Крива обрізана межами сцени.', 'Інші рівняння мають інші поля.'],
      mistakes: ['Беруть y′ за значення y.', 'Плутають знак у kx − y.', 'Вважають, що крива одна для всіх початкових умов.', 'Беруть кут замість тангенса.'],
      refs: [{ name: 'Поле напрямків і крива розв’язку', value: 'нахил = y′', src: 1 }]
    },
    quiz: [
      { q: 'k = 1, точка (2; 1). y′ = ?', options: ['3', '1', '−1', '2'], right: 1, why: '2 − 1.' },
      { q: 'y′ = 0 на прямій:', options: ['y = −kx', 'x = 0', 'y = kx', 'y = k'], right: 2, why: 'kx − y = 0.' },
      { q: 'y′ = 1 відповідає куту:', options: ['45°', '90°', '1°', '30°'], right: 0, why: 'tg 45° = 1.' },
      { q: 'Через задану точку тут проходить:', options: ['нуль кривих', 'дві криві', 'безліч кривих', 'одна крива'], right: 3, why: 'Єдиність розв’язку.' },
      { q: 'Відрізок поля показує:', options: ['значення y', 'напрям дотичної', 'площу', 'довжину кривої'], right: 1, why: 'Нахил.' }
    ],
    note: 'Траєкторію тріски в потоці визначає напрям течії в кожній точці.',
    related: ['ma-24-002', 'ma-24-003'],
    checked: '2026-12-28',
    sources: [{ author: 'Edwin “Jed” Herman, Gilbert Strang (OpenStax)', title: 'Calculus Volume 2, 4 «Key Terms»', url: 'https://openstax.org/books/calculus-volume-2/pages/4-key-terms', accessed: '2026-12-28' }]
  });
})();
