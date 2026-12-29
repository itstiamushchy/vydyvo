/* Картка ma-22-002. Модель: s(t) = s₀ + v₀t + at²/2. */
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
    id: 'ma-22-002',
    title: 'Похідна як швидкість зміни',
    level: 2,
    tags: ['похідна', 'миттєва швидкість', 'середня швидкість', 'рух'],
    desc: 'Середня швидкість на проміжку [t₀; t₀ + Δt] — це зміна шляху, поділена на Δt. Коли Δt прямує до нуля, вона прямує до миттєвої швидкості, тобто похідної s′(t₀). На графіку січна наближається до дотичної.',
    formula: '<math display="block"><msub><mi>v</mi><mi>с</mi></msub><mo>=</mo><mfrac><mrow><mi>s</mi><mo>(</mo><msub><mi>t</mi><mn>0</mn></msub><mo>+</mo><mi>Δ</mi><mi>t</mi><mo>)</mo><mo>−</mo><mi>s</mi><mo>(</mo><msub><mi>t</mi><mn>0</mn></msub><mo>)</mo></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac></math><math display="block"><mi>v</mi><mo>(</mo><msub><mi>t</mi><mn>0</mn></msub><mo>)</mo><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mo>+</mo><mi>a</mi><msub><mi>t</mi><mn>0</mn></msub></math>',
    vars: [['s', 'координата', 'м'], ['t', 'час', 'с'], ['v₀', 'початкова швидкість (на сцені 2 м/с)', 'м/с'], ['a', 'прискорення', 'м/с²'], ['Δt', 'тривалість проміжку', 'с']],
    params: [
      { key: 't', label: 't₀, с', unit: '', min: 0, max: 4, step: 0.5, def: 1 },
      { key: 'dt', label: 'Δt, с', unit: '', min: 0.1, max: 4, step: 0.1, def: 2 },
      { key: 'a', label: 'Прискорення a, м/с²', unit: '', min: 0, max: 4, step: 0.5, def: 2 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.f = pathv(svg, lib, 'var(--v-velocity)'); el.sec = ln(svg, lib, 'var(--v-force)', 2); el.tan = ln(svg, lib, 'var(--muted)', 2);
        el.p = paint(lib.circle(svg, 5, ''), { fill: 'var(--text)' }); el.q = paint(lib.circle(svg, 5, ''), { fill: 'var(--v-force)' });
        ln(svg, lib, 'var(--muted)', 1).set(20, 237, 340, 237); ln(svg, lib, 'var(--muted)', 1).set(20, 12, 20, 237);
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const s = x => 2 * x + p.a * x * x / 2, max = s(8), P = win(0, 8, 0, max, 12, 225);
        const dt = 0.01 + (p.dt - 0.01) * Math.max(0, 1 - (t % 8) / 5), t0 = p.t, v = 2 + p.a * t0;
        el.f.el.setAttribute('d', trace(P, s, 0, 8, 0, max)); el.p.set(...P(t0, s(t0))); el.q.set(...P(t0 + dt, s(t0 + dt)));
        const k = (s(t0 + dt) - s(t0)) / dt, a0 = Math.max(0, t0 - 1), b0 = Math.min(8, t0 + dt + 1);
        el.sec.set(...P(a0, s(t0) + k * (a0 - t0)), ...P(b0, s(t0) + k * (b0 - t0))); el.tan.set(...P(a0, s(t0) + v * (a0 - t0)), ...P(b0, s(t0) + v * (b0 - t0)));
        el.r1.put(`Δt = ${dt.toFixed(2).replace('.', ',')} с`);
        el.r2.put(`середня: ${k.toFixed(2).replace('.', ',')} м/с`);
        el.r3.put(`миттєва v(t₀) = ${fmt(v)} м/с`);
      }
    },
    example: p => { const v = 2 + p.a * p.t, c = v + p.a * p.dt / 2; return { given: `v₀ = 2 м/с; a = ${fmt(p.a)} м/с²; t₀ = ${fmt(p.t)} с; Δt = ${fmt(p.dt)} с`, steps: [`середня = v₀ + at₀ + aΔt/2 = ${fmt(c)} м/с`, `миттєва = v₀ + at₀ = ${fmt(v)} м/с`], answer: `${fmt(c)} м/с; ${fmt(v)} м/с` }; },
    apply: {
      inputs: [
        { key: 's0', label: 's₀', unit: 'м', min: -1000000, max: 1000000, def: 0 },
        { key: 'v0', label: 'v₀', unit: 'м/с', min: -1000000, max: 1000000, def: 2 },
        { key: 'a', label: 'a', unit: 'м/с²', min: -1000000, max: 1000000, def: 2, from: 'a' },
        { key: 't', label: 't₀', unit: 'с', min: 0, max: 1000000, def: 1, from: 't' },
        { key: 'dt', label: 'Δt', unit: 'с', min: 0.000001, max: 1000000, def: 2, from: 'dt' }
      ],
      calc: v => {
        const s = t => v.s0 + v.v0 * t + v.a * t * t / 2, A = s(v.t), B = s(v.t + v.dt), c = v.v0 + v.a * v.t + v.a * v.dt / 2, i = v.v0 + v.a * v.t;
        return { steps: [`Дано: s₀ = ${fmt(v.s0)} м; v₀ = ${fmt(v.v0)} м/с; a = ${fmt(v.a)} м/с²`, `s(t₀) = ${fmt(A)} м; s(t₀ + Δt) = ${fmt(B)} м`, `середня = Δs/Δt = ${fmt(c)} м/с`, `миттєва = s′(t₀) = v₀ + at₀ = ${fmt(i)} м/с`], result: `середня ${fmt(c)} м/с; миттєва ${fmt(i)} м/с` };
      },
      assumptions: ['Рух прямолінійний.', 'a стале.', 'Δt > 0.'],
      limits: ['Модель не описує змінне прискорення.', 'Від’ємна швидкість означає рух у зворотний бік.', 'На сцені v₀ = 2 м/с.'],
      mistakes: ['Беруть s(t₀)/t₀ за миттєву швидкість.', 'Підставляють Δt = 0 в дріб.', 'Плутають швидкість і шлях.', 'Забувають ½ у at²/2.'],
      refs: [{ name: 'Похідна, середня й миттєва швидкість', value: 'границя різницевого відношення', src: 1 }, { name: 'Степенева похідна', value: '(xⁿ)′ = nxⁿ⁻¹', src: 1 }]
    },
    quiz: [
      { q: 's = t². v при t = 3:', options: ['9', '6', '3', '2'], right: 1, why: '2t.' },
      { q: 'Середня швидкість s = t² на [1; 3]:', options: ['8', '2', '4', '6'], right: 2, why: '(9 − 1)/2.' },
      { q: 'Миттєва швидкість — це:', options: ['похідна шляху', 'шлях', 'прискорення', 'площа'], right: 0, why: 'За означенням.' },
      { q: 'Січна при Δt → 0 стає:', options: ['віссю', 'горизонталлю', 'вертикаллю', 'дотичною'], right: 3, why: 'Граничне положення.' },
      { q: 'Похідна швидкості:', options: ['шлях', 'прискорення', 'час', 'маса'], right: 1, why: 'Зміна швидкості.' }
    ],
    note: 'Спідометр показує наближення до миттєвої швидкості.',
    related: ['ma-21-002', 'ma-22-003'],
    checked: '2026-12-28',
    sources: [{ author: 'Edwin “Jed” Herman, Gilbert Strang (OpenStax)', title: 'Calculus Volume 1, 3 «Key Terms»', url: 'https://openstax.org/books/calculus-volume-1/pages/3-key-terms', accessed: '2026-12-28' }]
  });
})();
