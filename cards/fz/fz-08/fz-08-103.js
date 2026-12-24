/* Картка fz-08-103. Додаткова до fz-08-003 (за планом). Модель: лінійне згасання, β = b/2m < ω₀; x(t) = A₀·e^(−βt)·cos(ωt + φ), v(0) = 0. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const spring = (path, x0, x1, y, h) => { const pts = [[x0, y], [x0 + 8, y]]; for (let i = 1; i < 20; i++) pts.push([x0 + 8 + (x1 - x0 - 16) * i / 20, y + (i % 2 ? -h : h)]); pts.push([x1 - 8, y], [x1, y]); path.set(pts); };
  const calc = (A0, beta, t) => ({ A: A0 * Math.exp(-beta * t), half: beta > 0 ? Math.LN2 / beta : Infinity });
  const half = h => Number.isFinite(h) ? fmt(h) + ' с' : '∞ (згасання немає)';

  VYDYVO.card({
    id: 'fz-08-103',
    title: 'Згасаючі коливання (за планом)',
    level: 3,
    tags: ['згасаючі коливання', 'амплітуда', 'обвідна', 'коефіцієнт згасання', 'час спаду вдвічі'],
    desc: 'Через опір амплітуда спадає за експонентою A(t) = A₀·e^(−βt). Кожні ln2/β секунд вона зменшується вдвічі. ' +
          'Відмінність від картки fz-08-003: там фіксована A₀ = 0,1 м і вводять b; тут задають A₀ та β і отримують амплітуду в момент t та час спаду вдвічі.',
    formula: '<math display="block"><mi>A</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>A</mi><mn>0</mn></msub><msup><mi>e</mi><mrow><mo>−</mo><mi>β</mi><mi>t</mi></mrow></msup><mo>,</mo><mspace width="1em"/><msub><mi>t</mi><mrow><mn>1</mn><mo>/</mo><mn>2</mn></mrow></msub><mo>=</mo><mfrac><mrow><mi>ln</mi><mn>2</mn></mrow><mi>β</mi></mfrac></math>',
    vars: [['A₀', 'початкова амплітуда', 'м'], ['β', 'коефіцієнт згасання b/2m', '1/с'], ['t', 'час', 'с'], ['ω', 'частота √(ω₀² − β²)', 'рад/с']],
    params: [
      { key: 'beta', label: 'Згасання β', unit: '1/с', min: 0, max: 2, step: 0.05, def: 0.5 },
      { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 10, max: 200, step: 10, def: 50 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.1, max: 2, step: 0.1, def: 0.5 },
      { key: 'A0', label: 'Амплітуда A₀', unit: 'м', min: 0.02, max: 0.2, step: 0.01, def: 0.1 }
    ],
    anim: {
      view: [360, 400],
      setup(svg, lib) {
        const el = { lib, svg, mk: [] };
        lib.line(svg, '').set(14, 14, 14, 74); lib.line(svg, '').set(14, 74, 352, 74);
        el.g1 = st(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeDasharray: '4 3', strokeWidth: '2' }); el.g2 = st(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeDasharray: '4 3', strokeWidth: '2' });
        el.sp = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2', fill: 'none' });
        el.blk = lib.el(svg, 'rect'); el.blk.style.fill = 'var(--accent)'; el.blk.style.fillOpacity = '0.6';
        el.env = lib.el(svg, 'path'); el.env.style.fill = 'var(--v-force)'; el.env.style.fillOpacity = '0.13';
        st(lib.line(svg, ''), { stroke: 'var(--muted)' }).set(30, 210, 345, 210);
        lib.text(svg, 'x(t)', 'muted-label').set(4, 112); lib.text(svg, '6 с', 'muted-label').set(330, 318);
        el.gx = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2.5', fill: 'none' });
        el.dot = lib.circle(svg, 6, 'bob');
        for (let i = 0; i < 3; i++) el.mk.push([st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeDasharray: '3 3' }), lib.text(svg, '', 'muted-label')]);
        el.r1 = info(lib, svg, 340); el.r2 = info(lib, svg, 358); el.r3 = info(lib, svg, 376); el.r4 = info(lib, svg, 394);
        return el;
      },
      frame(t, p, el) {
        const W = 6, now = t % (W + 1) > W ? W : t % (W + 1), w0 = Math.sqrt(p.k / p.m), w = Math.sqrt(w0 * w0 - p.beta * p.beta);
        const phi = -Math.atan(p.beta / w), x = s => Math.exp(-p.beta * s) * Math.cos(w * s + phi) / Math.cos(phi);
        const env = s => Math.min(1 / Math.cos(phi), Math.exp(-p.beta * s) / Math.cos(phi)), amp = 40 + 60 * p.A0 / 0.2;
        const bx = 200 + amp * x(now);
        spring(el.sp, 14, bx - 18, 50, 9);
        el.lib.attr(el.blk, { x: bx - 18, y: 30, width: 36, height: 42 });
        const e = amp * env(now); el.g1.set(200 - e, 18, 200 - e, 82); el.g2.set(200 + e, 18, 200 + e, 82);
        const X = s => 30 + 315 * s / W, H = 40 + 55 * p.A0 / 0.2, Y = v => 210 - H * v;
        let up = '', dn = '';
        for (let i = 0; i <= 80; i++) { const s = W * i / 80; up += `${i ? 'L' : 'M'}${X(s)},${Y(env(s))}`; dn = `L${X(s)},${Y(-env(s))}` + dn; }
        el.lib.attr(el.env, { d: up + dn + 'Z' });
        const n = Math.max(2, Math.ceil(600 * now / W)), pts = [];
        for (let i = 0; i <= n; i++) { const s = now * i / n; pts.push([X(s), Y(x(s))]); }
        el.gx.set(pts); el.dot.set(X(now), Y(x(now)));
        const half = p.beta > 0 ? Math.LN2 / p.beta : Infinity;
        el.mk.forEach(([ln, tx], i) => {
          const s = half * (i + 1), on = s <= W;
          ln.el.style.display = tx.el.style.display = on ? '' : 'none';
          if (on) { ln.set(X(s), 108, X(s), 310); if (half * 60 > 26 || i === 0) tx.set(X(s) + 2, 310, `A₀/${2 ** (i + 1)}`); else tx.el.style.display = 'none'; }
        });
        el.r1.set(8, 340, `t = ${num(now, 1)} с; амплітуда A(t) = ${fmt(p.A0 * Math.exp(-p.beta * now))} м`);
        el.r2.set(8, 358, `час спаду вдвічі t½ = ${Number.isFinite(half) ? fmt(half) + ' с' : '∞'}`);
        el.r3.set(8, 376, `ω = ${fmt(w)} рад/с; x = ${fmt(p.A0 * x(now))} м`);
        el.r4.set(8, 394, 'реальний час; масштаб умовний');
      }
    },
    example: p => {
      const c = calc(p.A0, p.beta, 2);
      return { given: `A₀ = ${fmt(p.A0)} м; β = ${fmt(p.beta)} 1/с; t = 2 с`, steps: [`A(t) = A₀·e^(−βt) = ${fmt(p.A0)}·e^(−${fmt(p.beta)}·2) = ${fmt(c.A)} м`, `t½ = ln2/β = ${half(c.half)}`], answer: `A(2 с) = ${fmt(c.A)} м; t½ = ${half(c.half)}` };
    },
    apply: {
      inputs: [
        { key: 'A0', label: 'Початкова амплітуда A₀', unit: 'м', min: 0, max: 1000, def: 0.1, from: 'A0' },
        { key: 'beta', label: 'Коефіцієнт згасання β', unit: '1/с', min: 0, max: 100000, def: 0.5, from: 'beta' },
        { key: 't', label: 'Момент часу t', unit: 'с', min: 0, max: 1000000, def: 2 }
      ],
      calc: v => {
        const c = calc(v.A0, v.beta, v.t);
        return { warn: '', steps: [`Дано: A₀ = ${fmt(v.A0)} м; β = ${fmt(v.beta)} 1/с; t = ${fmt(v.t)} с`, `A(t) = A₀·e^(−βt) = ${fmt(c.A)} м`, `t½ = ln2/β = ${half(c.half)}`], result: `A(t) = ${fmt(c.A)} м; t½ = ${half(c.half)}` };
      },
      assumptions: ['Сила опору F = −bv, β = b/2m; x(t) = A₀·e^(−βt)·cos(ωt + φ), ω = √(ω₀² − β²) [1].', 'Лише коливальний режим β < ω₀ [1].', 't½ = ln2/β отримано з обвідної e^(−βt) = 1/2 [1].'],
      limits: ['Опір має бути пропорційним швидкості.', 'Для сухого тертя спад не експоненційний.', 'За β ≥ ω₀ коливань немає — дивіться fz-08-003.'],
      mistakes: ['Плутають β із коефіцієнтом опору b.', 'Вважають, що амплітуда спадає лінійно.', 'Беруть lg замість ln.'],
      refs: [{ name: 'Згасаючий рух', value: 'x(t) = A₀e^(−bt/2m)cos(ωt + φ)', src: 1 }]
    },
    quiz: [
      { q: 'β подвоїли. Час спаду вдвічі…', options: ['зменшиться вдвічі', 'подвоїться', 'не зміниться'], right: 0, why: 't½ = ln2/β.' },
      { q: 'Через 2t½ амплітуда дорівнює…', options: ['0', 'A₀/4', 'A₀/2'], right: 1, why: 'Двічі по половині.' },
      { q: 'β = b/2m. Масу збільшили (b те саме). Згасання…', options: ['повільніше', 'швидше', 'те саме'], right: 0, why: 'β зменшується [1].' },
      { q: 'Частота згасаючих коливань порівняно з ω₀…', options: ['більша', 'менша', 'така сама'], right: 1, why: 'ω = √(ω₀² − β²) [1].' },
      { q: 'Від чого не залежить t½?', options: ['Від A₀', 'Від β'], right: 0, why: 't½ = ln2/β.' }
    ],
    note: 'Червоні межі біля пружини стискаються разом з обвідною.',
    related: ['fz-08-003', 'fz-08-104'],
    checked: '2026-12-24',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 15.5 «Damped Oscillations»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 15.5, рівняння 15.24–15.26', url: 'https://openstax.org/books/university-physics-volume-1/pages/15-5-damped-oscillations', accessed: '2026-12-24' }]
  });
})();
