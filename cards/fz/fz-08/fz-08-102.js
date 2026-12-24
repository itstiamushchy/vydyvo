/* Картка fz-08-102. Додаткова до fz-08-002 (за планом). Модель: тягарець на невагомій пружині без тертя; x = A·cos ωt, ω = √(k/m). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const spring = (path, x0, x1, y, h) => { const pts = [[x0, y], [x0 + 8, y]]; for (let i = 1; i < 20; i++) pts.push([x0 + 8 + (x1 - x0 - 16) * i / 20, y + (i % 2 ? -h : h)]); pts.push([x1 - 8, y], [x1, y]); path.set(pts); };
  const calc = (m, k, A) => { const w = Math.sqrt(k / m); return { w, T: 2 * Math.PI / w, f: w / (2 * Math.PI), E: k * A * A / 2, v: w * A }; };

  VYDYVO.card({
    id: 'fz-08-102',
    title: 'Пружинний маятник і енергія коливань (за планом)',
    level: 2,
    tags: ['пружинний маятник', 'коливання', 'енергія', 'період', 'графік x(t)'],
    desc: 'Тягарець на пружині коливається, а енергія переходить між потенціальною та кінетичною; їх сума стала. ' +
          'Відмінність від картки fz-08-002: тут синхронно будуються графіки x(t), E_к(t) і E_п(t).',
    formula: '<math display="block"><mi>x</mi><mo>=</mo><mi>A</mi><mi>cos</mi><mi>ω</mi><mi>t</mi><mo>,</mo><mspace width="1em"/><mi>E</mi><mo>=</mo><mfrac><mrow><mi>k</mi><msup><mi>A</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac></math>',
    vars: [['x', 'зміщення', 'м'], ['A', 'амплітуда', 'м'], ['ω', 'колова частота √(k/m)', 'рад/с'], ['T', 'період', 'с'], ['E', 'повна енергія', 'Дж']],
    params: [
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.1, max: 2, step: 0.1, def: 0.5 },
      { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 10, max: 200, step: 10, def: 50 },
      { key: 'A', label: 'Амплітуда A', unit: 'м', min: 0.02, max: 0.15, step: 0.01, def: 0.1 }
    ],
    anim: {
      view: [360, 420],
      setup(svg, lib) {
        const el = { lib, svg };
        lib.line(svg, '').set(14, 20, 14, 76); lib.line(svg, '').set(14, 76, 352, 76);
        st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeDasharray: '4 3' }).set(200, 14, 200, 84);
        el.sp = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2', fill: 'none' });
        el.blk = lib.el(svg, 'rect'); el.blk.style.fill = 'var(--accent)';
        const axis = (y0, lab) => { st(lib.line(svg, ''), { stroke: 'var(--muted)' }).set(30, y0, 345, y0); lib.text(svg, lab, 'muted-label').set(4, y0 - 36); };
        axis(150, 'x(t)'); axis(260, 'E_к(t)'); axis(350, 'E_п(t)');
        const g = c => st(lib.path(svg, ''), { stroke: c, strokeWidth: '2.5', fill: 'none' });
        el.gx = g('var(--text)'); el.gk = g('var(--v-force)'); el.gp = g('var(--accent)');
        const d = c => { const q = lib.circle(svg, 6, ''); st(q, { fill: c }); return q; };
        el.dx = d('var(--text)'); el.dk = d('var(--v-force)'); el.dp = d('var(--accent)');
        el.cur = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeDasharray: '2 3' });
        el.r1 = info(lib, svg, 374); el.r2 = info(lib, svg, 392); el.r3 = info(lib, svg, 410);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.m, p.k, p.A), W = 4, now = t % W, amp = 70 * Math.sqrt(p.A / 0.15), x = Math.cos(c.w * now);
        const bx = 200 + amp * x;
        spring(el.sp, 14, bx - 20, 52, 10);
        el.lib.attr(el.blk, { x: bx - 20, y: 30, width: 40, height: 44 });
        el.blk.style.fillOpacity = String(0.35 + 0.55 * Math.abs(Math.sin(c.w * now)));
        const X = s => 30 + 315 * s / W, fx = s => 150 - 32 * Math.cos(c.w * s), fk = s => 260 - 66 * Math.sin(c.w * s) ** 2, fp = s => 350 - 66 * Math.cos(c.w * s) ** 2;
        const n = Math.max(2, Math.ceil(600 * now / W)), a = [], b = [], d = [];
        for (let i = 0; i <= n; i++) { const s = now * i / n; a.push([X(s), fx(s)]); b.push([X(s), fk(s)]); d.push([X(s), fp(s)]); }
        el.gx.set(a); el.gk.set(b); el.gp.set(d);
        el.dx.set(X(now), fx(now)); el.dk.set(X(now), fk(now)); el.dp.set(X(now), fp(now));
        el.cur.set(X(now), 110, X(now), 350);
        el.r1.set(8, 374, `T = ${fmt(c.T)} с; f = ${fmt(c.f)} Гц; v_max = ${fmt(c.v)} м/с`);
        el.r2.set(8, 392, `E_к = ${fmt(c.E * (1 - x * x))} Дж; E_п = ${fmt(c.E * x * x)} Дж; E = ${fmt(c.E)} Дж`);
        el.r3.set(8, 410, 'реальний час, вікно 4 с; масштаб умовний');
      }
    },
    example: p => {
      const c = calc(p.m, p.k, p.A);
      return { given: `m = ${fmt(p.m)} кг; k = ${fmt(p.k)} Н/м; A = ${fmt(p.A)} м`, steps: [`ω = √(k/m) = ${fmt(c.w)} рад/с`, `T = 2π/ω = ${fmt(c.T)} с; f = ${fmt(c.f)} Гц`, `E = kA²/2 = ${fmt(c.E)} Дж`, `v_max = ωA = ${fmt(c.v)} м/с`], answer: `T = ${fmt(c.T)} с; E = ${fmt(c.E)} Дж; v_max = ${fmt(c.v)} м/с` };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.000001, max: 1000000, def: 0.5, from: 'm' },
        { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 0.000001, max: 1000000000, def: 50, from: 'k' },
        { key: 'A', label: 'Амплітуда A', unit: 'м', min: 0, max: 1000, def: 0.1, from: 'A' }
      ],
      calc: v => {
        const c = calc(v.m, v.k, v.A);
        return { warn: '', steps: [`Дано: m = ${fmt(v.m)} кг; k = ${fmt(v.k)} Н/м; A = ${fmt(v.A)} м`, `T = 2π√(m/k) = ${fmt(c.T)} с`, `f = 1/T = ${fmt(c.f)} Гц`, `E = kA²/2 = ${fmt(c.E)} Дж`, `v_max = √(k/m)·A = ${fmt(c.v)} м/с`], result: `T = ${fmt(c.T)} с; f = ${fmt(c.f)} Гц; E = ${fmt(c.E)} Дж; v_max = ${fmt(c.v)} м/с` };
      },
      assumptions: ['Гармонічні коливання x = A·cos ωt, ω = √(k/m) [1].', 'Без тертя, пружина невагома; E_к + E_п = kA²/2 [2].'],
      limits: ['Справедливо в межах пружної деформації.', 'Масу пружини не враховано.', 'Згасання не враховано.'],
      mistakes: ['Вважають, що період залежить від амплітуди.', 'Беруть амплітуду в сантиметрах.', 'Вважають, що E_к і E_п змінюються з періодом T (насправді T/2).'],
      refs: [{ name: 'Період', value: 'T = 2π√(m/k)', src: 1 }, { name: 'Енергія', value: 'E = kA²/2', src: 2 }]
    },
    quiz: [
      { q: 'Де швидкість тягарця найбільша?', options: ['У рівновазі', 'У крайньому положенні'], right: 0, why: 'Там уся енергія кінетична [2].' },
      { q: 'Амплітуду подвоїли. Енергія…', options: ['зросте вдвічі', 'зросте вчетверо', 'не зміниться'], right: 1, why: 'E = kA²/2 [2].' },
      { q: 'Масу збільшили в 4 рази. Період…', options: ['зросте вдвічі', 'зросте вчетверо', 'зменшиться'], right: 0, why: 'T ∝ √m [1].' },
      { q: 'З яким періодом змінюється E_к?', options: ['T', 'T/2', '2T'], right: 1, why: 'E_к ∝ sin²ωt [2].' },
      { q: 'x = A. Кінетична енергія…', options: ['максимальна', 'нульова', 'половина E'], right: 1, why: 'Швидкість нульова [2].' }
    ],
    note: 'Сума висот E_к та E_п у кожен момент однакова.',
    related: ['fz-08-002', 'fz-08-103'],
    checked: '2026-12-24',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 15.1 «Simple Harmonic Motion»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 15.1', url: 'https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion', accessed: '2026-12-24' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 15.2 «Energy in Simple Harmonic Motion»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 15.2', url: 'https://openstax.org/books/university-physics-volume-1/pages/15-2-energy-in-simple-harmonic-motion', accessed: '2026-12-24' }]
  });
})();
