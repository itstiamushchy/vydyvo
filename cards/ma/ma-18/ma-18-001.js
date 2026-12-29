/* Картка ma-18-001. Модель: правильна n-кутна призма або піраміда (пряма). */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-18-001',
    title: 'Розгортка призми й піраміди',
    level: 2,
    tags: ['розгортка', 'призма', 'піраміда', 'площа поверхні'],
    desc: 'Розгортка — це всі грані тіла, викладені в одну площину. Площа повної поверхні дорівнює сумі площ граней. У правильної призми бічні грані — прямокутники a × h, у правильної піраміди — рівнобедрені трикутники з висотою l (апофема піраміди), де l² = h² + m², m — апофема основи.',
    formula: '<math display="block"><msub><mi>S</mi><mi>пр</mi></msub><mo>=</mo><mi>n</mi><mi>a</mi><mi>h</mi><mo>+</mo><mn>2</mn><mi>B</mi></math><math display="block"><msub><mi>S</mi><mi>пір</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>n</mi><mi>a</mi><mi>l</mi><mo>+</mo><mi>B</mi></math><math display="block"><mi>B</mi><mo>=</mo><mfrac><mrow><mi>n</mi><msup><mi>a</mi><mn>2</mn></msup></mrow><mrow><mn>4</mn><mi>tg</mi><mo>(</mo><mi>π</mi><mo>/</mo><mi>n</mi><mo>)</mo></mrow></mfrac></math>',
    vars: [['n', 'кількість сторін основи', 'ціле ≥ 3'], ['a', 'сторона основи', 'см'], ['h', 'висота тіла', 'см'], ['l', 'апофема піраміди', 'см'], ['B', 'площа основи', 'см²'], ['S', 'площа повної поверхні', 'см²']],
    params: [
      { key: 'type', label: 'Тіло: 0 — призма, 1 — піраміда', unit: '', min: 0, max: 1, step: 1, def: 0 },
      { key: 'n', label: 'Сторін основи n', unit: '', min: 3, max: 8, step: 1, def: 4 },
      { key: 'a', label: 'Сторона a, см', unit: '', min: 1, max: 5, step: 0.5, def: 3 },
      { key: 'h', label: 'Висота h, см', unit: '', min: 1, max: 6, step: 0.5, def: 4 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.f = []; for (let i = 0; i < 10; i++) el.f.push(poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)'));
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const n = Math.round(p.n), a = p.a, h = p.h, pyr = p.type >= 0.5, Rr = a / (2 * Math.sin(Math.PI / n)), mm = a / (2 * Math.tan(Math.PI / n)), l = Math.hypot(h, mm);
        const V = []; for (let i = 0; i < n; i++) { const g = -Math.PI / 2 - Math.PI / n + 2 * Math.PI * i / n; V.push([Rr * Math.cos(g), Rr * Math.sin(g), 0]); }
        const shape = k => {
          const faces = [V], a0 = pyr ? Math.atan2(h, -mm) : Math.PI / 2, al = a0 * (1 - k);
          for (let i = 0; i < n; i++) {
            const P = V[i], Q = V[(i + 1) % n], M = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], L = Math.hypot(...M), u = [M[0] / L, M[1] / L];
            const go = (q, d, g) => [q[0] + u[0] * d * Math.cos(g), q[1] + u[1] * d * Math.cos(g), q[2] + d * Math.sin(g)];
            if (pyr) faces.push([P, Q, go([M[0], M[1], 0], l, al)]);
            else {
              faces.push([P, Q, go(Q, h, al), go(P, h, al)]);
              if (i === 0) {
                const at = Math.PI * (1 - k), top = go([M[0], M[1], 0], h, al);
                faces.push(V.map(q => { const along = -u[1] * (q[0] - M[0]) + u[0] * (q[1] - M[1]), dep = -(u[0] * (q[0] - M[0]) + u[1] * (q[1] - M[1])); const c = go(top, dep, at); return [c[0] - u[1] * along, c[1] + u[0] * along, c[2]]; }));
              }
            }
          }
          return faces;
        };
        const u = t % 10, k = u < 2 ? 0 : u < 5 ? (u - 2) / 3 : u < 8 ? 1 : (10 - u) / 2;
        const pr = q => [q[0] + 0.45 * q[1], q[2] + 0.35 * q[1]];
        const T = fit(shape(0).concat(shape(1)).flat().map(pr), 20, 10, 320, 235), now = shape(k);
        el.f.forEach((f, i) => { f.el.style.display = i < now.length ? '' : 'none'; if (i < now.length) f.pts(now[i].map(q => T(pr(q)))); });
        const B = n * a * a / (4 * Math.tan(Math.PI / n)), side = pyr ? n * a * l / 2 : n * a * h;
        el.r1.put(`${pyr ? 'піраміда' : 'призма'}: n = ${n};  a = ${fmt(a)};  h = ${fmt(h)} см`);
        el.r2.put(`бічна = ${fmt(side)} см²;  повна = ${fmt(side + (pyr ? B : 2 * B))} см²`);
        el.r3.put(`V = ${fmt(pyr ? B * h / 3 : B * h)} см³`);
      }
    },
    example: p => { const n = Math.round(p.n), B = n * p.a * p.a / (4 * Math.tan(Math.PI / n)), pyr = p.type >= 0.5, l = Math.hypot(p.h, p.a / (2 * Math.tan(Math.PI / n))), s = pyr ? n * p.a * l / 2 : n * p.a * p.h;
      return { given: `${pyr ? 'піраміда' : 'призма'}; n = ${n}; a = ${fmt(p.a)}; h = ${fmt(p.h)} см`, steps: [`B = na²/(4 tg(π/n)) = ${fmt(B)} см²`, pyr ? `l = √(h² + m²) = ${fmt(l)} см; бічна = ½nal = ${fmt(s)} см²` : `бічна = nah = ${fmt(s)} см²`, `повна = ${fmt(s + (pyr ? B : 2 * B))} см²`], answer: `S = ${fmt(s + (pyr ? B : 2 * B))} см²` }; },
    apply: {
      inputs: [
        { key: 'type', label: 'Тіло', options: ['призма', 'піраміда'], def: 0, from: 'type' },
        { key: 'n', label: 'Сторін основи n (ціле)', unit: '', min: 3, max: 1000, def: 4, from: 'n' },
        { key: 'a', label: 'Сторона a', unit: 'см', min: 0.001, max: 1000000, def: 3, from: 'a' },
        { key: 'h', label: 'Висота h', unit: 'см', min: 0.001, max: 1000000, def: 4, from: 'h' }
      ],
      calc: v => {
        if (!Number.isInteger(v.n)) return { steps: ['n має бути цілим.'], result: 'Введіть ціле n', warn: 'n не ціле.' };
        const pyr = v.type >= 0.5, mm = v.a / (2 * Math.tan(Math.PI / v.n)), B = v.n * v.a * mm / 2, l = Math.hypot(v.h, mm), s = pyr ? v.n * v.a * l / 2 : v.n * v.a * v.h, S = s + (pyr ? B : 2 * B), V = pyr ? B * v.h / 3 : B * v.h;
        return { steps: [`Дано: n = ${v.n}; a = ${fmt(v.a)} см; h = ${fmt(v.h)} см`, `Апофема основи m = ${fmt(mm)} см`, `B = n·a·m/2 = ${fmt(B)} см²`, pyr ? `l = √(h² + m²) = ${fmt(l)} см` : 'Бічні грані — прямокутники', `Бічна: ${fmt(s)} см²`, `Повна: ${fmt(S)} см²`, `V = ${pyr ? 'Bh/3' : 'Bh'} = ${fmt(V)} см³`], result: `бічна ${fmt(s)} см²; повна ${fmt(S)} см²; V = ${fmt(V)} см³` };
      },
      assumptions: ['Основа — правильний багатокутник.', 'Тіло пряме: у піраміди вершина над центром основи.', 'Товщиною матеріалу нехтуємо.'],
      limits: ['Для похилих і неправильних тіл формули інші.', 'Припуски на склеювання не враховані.', 'На сцені n від 3 до 8.'],
      mistakes: ['Беруть висоту піраміди замість апофеми l.', 'Забувають другу основу призми.', 'Забувають ⅓ в об’ємі піраміди.', 'Плутають бічну й повну поверхню.'],
      refs: [{ name: 'Бічна й повна поверхня', value: 'сума площ граней', src: 1 }, { name: 'Об’єм піраміди', value: 'Bh/3', src: 1 }]
    },
    quiz: [
      { q: 'Скільки бічних граней у 6-кутної призми?', options: ['4', '6', '8', '12'], right: 1, why: 'По одній на кожну сторону.' },
      { q: 'Куб із ребром 2. Повна поверхня:', options: ['8', '16', '24', '12'], right: 2, why: '6 · 4.' },
      { q: 'Бічна грань правильної піраміди:', options: ['рівнобедрений трикутник', 'прямокутник', 'трапеція', 'круг'], right: 0, why: 'Бічні ребра рівні.' },
      { q: 'n = 4, a = 2, l = 3. Бічна поверхня піраміди:', options: ['24', '6', '8', '12'], right: 3, why: '½·4·2·3 = 12.' },
      { q: 'Апофема піраміди l і висота h:', options: ['l = h', 'l > h', 'l < h', 'не пов’язані'], right: 1, why: 'l² = h² + m².' }
    ],
    note: 'Картонну коробку викроюють із плаского аркуша саме за розгорткою.',
    related: ['ma-18-002', 'ma-18-004'],
    checked: '2026-12-28',
    sources: [{ author: 'P. Sanders', title: 'P. Sanders, University of South Carolina. Surface Area and Volume Formulas', url: 'https://people.math.sc.edu/sanders/222/Formulas.pdf', accessed: '2026-12-28' }]
  });
})();
