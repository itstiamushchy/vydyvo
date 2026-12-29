/* Картка fz-10-106. Модель: M = v/c, sin α = c/v (v > c); затримка після прольоту над спостерігачем t = h/(v·tg α). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };
  const sci = x => x !== 0 && (Math.abs(x) >= 1e5 || Math.abs(x) < 1e-3) ? x.toExponential(3).replace('.', ',').replace('e+', '·10^').replace('e-', '·10^−') : fmt(x);
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const solve = (v, c, h) => { const M = v / c; if (M <= 1) return { M }; const a = Math.asin(c / v); return { M, a: a * 180 / Math.PI, t: h / (v * Math.tan(a)) }; };
  const steps = (v, c, h) => { const q = solve(v, c, h); return q.a === undefined ? [`M = v/c = ${fmt(q.M)}`, 'v ≤ c: конуса Маха немає'] : [`M = v/c = ${fmt(q.M)}`, `sin α = c/v → α = ${fmt(+q.a.toFixed(2))}°`, `t = h/(v·tg α) = ${sci(q.t)} с`]; };
  const answer = (v, c, h) => { const q = solve(v, c, h); return q.a === undefined ? `M = ${fmt(q.M)}; ударного конуса немає` : `M = ${fmt(q.M)}; α = ${fmt(+q.a.toFixed(2))}°; удар через ${sci(q.t)} с після прольоту над головою`; };

  VYDYVO.card({
    id: 'fz-10-106',
    title: 'Ударна хвиля: конус Маха',
    level: 3,
    tags: ['ударна хвиля', 'число Маха', 'конус Маха', 'надзвукова швидкість'],
    desc: 'Коли джерело рухається швидше за звук, його хвильові фронти накладаються в конус. Спостерігач на землі чує удар не тоді, коли літак над головою, а пізніше — коли його досягає поверхня конуса. Межі: однорідна атмосфера, прямий рівномірний політ.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>M</mi><mo>=</mo><mfrac><mi>v</mi><mi>c</mi></mfrac></mtd></mtr><mtr><mtd><mi>sin</mi><mi>α</mi><mo>=</mo><mfrac><mi>c</mi><mi>v</mi></mfrac></mtd></mtr></mtable></math>',
    vars: [['v', 'швидкість джерела', 'м/с'], ['c', 'швидкість звуку', 'м/с'], ['M', 'число Маха', ''], ['α', 'половинний кут конуса', '°'], ['h', 'висота польоту', 'м']],
    params: [
      { key: 'M', label: 'Число Маха M', unit: '', min: 0.5, max: 3, step: 0.1, def: 1.5 },
      { key: 'c', label: 'Швидкість звуку c', unit: 'м/с', min: 295, max: 345, step: 5, def: 340 },
      { key: 'h', label: 'Висота польоту h', unit: 'км', min: 1, max: 10, step: 0.5, def: 3 }
    ],
    anim: {
      view: [360, 350],
      setup(svg, lib) {
        const el = { c: [] };
        for (let i = 0; i < 16; i++) el.c.push(ln(lib, svg, '#2563eb', 1.2));
        el.k1 = ln(lib, svg, '#dc2626', 2.5); el.k2 = ln(lib, svg, '#dc2626', 2.5);
        el.g = ln(lib, svg, 'var(--muted)', 3); el.s = dot(lib, svg, 7, '#f59e0b'); el.o = dot(lib, svg, 7, '#059669');
        cap(lib, svg, 'спостерігач', 160, 268);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const cs = 55, vs = p.M * cs, y = 110, H = 120, ox = 190;
        const tEnd = (340 + H * 1.5) / vs, c = t % (tEnd + 0.8), x = 10 + vs * c;
        el.c.forEach((e, i) => { const te = c - (i + 1) * 0.22; const show = te >= 0 && cs * (c - te) <= 108; e.el.style.display = show ? '' : 'none'; if (show) { const r = cs * (c - te), px = 10 + vs * te, a = []; for (let k = 0; k <= 48; k++) { const f = k / 48 * 2 * Math.PI; a.push([Math.max(0, Math.min(360, px + r * Math.cos(f))), Math.max(0, Math.min(y + H, y + r * Math.sin(f)))]); } e.set(a); e.el.style.opacity = String(Math.max(0.2, 1 - i / 18)); } });
        const sup = p.M > 1, al = sup ? Math.asin(1 / p.M) : 0;
        [[el.k1, -1], [el.k2, 1]].forEach(([e, k]) => { e.el.style.display = sup ? '' : 'none'; if (sup) { const L = Math.min(vs * c * Math.cos(al), k > 0 ? H / Math.sin(al) : 105 / Math.sin(al)); e.set([[x, y], [x - L * Math.cos(al), y + k * L * Math.sin(al)]]); } });
        el.g.set([[0, y + H], [360, y + H]]); el.s.set(Math.min(380, x), y); el.o.set(ox, y + H + 8);
        const heard = sup ? x >= ox + H / Math.tan(al) : cs * c >= Math.hypot(ox - 10, H);
        el.o.el.style.fill = heard ? '#dc2626' : '#059669';
        const q = solve(p.M * p.c, p.c, p.h * 1000);
        el.r1.set(8, 296, `v = ${fmt(+(p.M * p.c).toFixed(0))} м/с; M = ${fmt(p.M)}`);
        el.r2.set(8, 320, sup ? `α = ${fmt(+q.a.toFixed(1))}°; удар через ${fmt(+q.t.toFixed(1))} с` : 'M ≤ 1: конуса немає');
        el.r3.set(8, 342, sup ? (heard ? 'спостерігач почув удар' : 'удар ще не долетів') : (heard ? 'звук дійшов без удару' : 'звук іще в дорозі'));
      }
    },
    example: p => { const v = +(p.M * p.c).toFixed(1); return { given: `v = ${fmt(v)} м/с; c = ${fmt(p.c)} м/с; h = ${fmt(p.h)} км`, steps: steps(v, p.c, p.h * 1000), answer: answer(v, p.c, p.h * 1000) }; },
    apply: {
      inputs: [
        { key: 'v', label: 'Швидкість джерела v', unit: 'м/с', min: 1, max: 1e+5, def: 510 },
        { key: 'c', label: 'Швидкість звуку c', unit: 'м/с', min: 1, max: 1e+5, def: 340, from: 'c' },
        { key: 'h', label: 'Висота польоту h', unit: 'м', min: 0, max: 1e+6, def: 3000 }
      ],
      calc: v => ({ warn: v.v <= v.c ? 'Швидкість не перевищує швидкість звуку: ударного конуса немає.' : '', steps: [`Дано: v = ${fmt(v.v)} м/с; c = ${fmt(v.c)} м/с; h = ${fmt(v.h)} м`, ...steps(v.v, v.c, v.h)], result: answer(v.v, v.c, v.h) }),
      assumptions: ['M = v/c, sin α = 1/M — рівняння 17.21, 17.22 [1].', 'Затримку від моменту прольоту над спостерігачем виведено з геометрії конуса: t = h/(v·tg α).'],
      limits: ['Однорідна атмосфера: швидкість звуку стала з висотою.', 'Прямий рівномірний горизонтальний політ.', 'Масштаб і час в анімації умовні.'],
      mistakes: ['Вважають, що удар чути лише в мить подолання звукового бар’єра.', 'Беруть sin α = v/c.'],
      refs: [{ name: 'SR-71, рекорд 1976 р.', value: 'M = 2,85', src: 1 }]
    },
    quiz: [
      { q: 'M = 2. Половинний кут конуса…', options: ['30°', '60°', '45°'], right: 0, why: 'sin α = 1/2 [1].' },
      { q: 'Швидкість зростає. Конус стає…', options: ['вужчим', 'ширшим'], right: 0, why: 'sin α = 1/M.' },
      { q: 'При M < 1 ударний конус…', options: ['є', 'відсутній'], right: 1, why: 'Фронти не наздоганяють джерело.' },
      { q: 'Коли спостерігач чує удар?', options: ['коли літак уже пролетів', 'рівно над головою'], right: 0, why: 'Конус тягнеться позаду [1].' },
      { q: 'M = 1,5 при c = 340 м/с. v =', options: ['510 м/с', '227 м/с'], right: 0, why: 'v = Mc.' }
    ],
    related: ['fz-10-003', 'fz-10-105'],
    checked: '2026-12-28',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 17.8 «Shock Waves»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 17.21, 17.22', url: 'https://openstax.org/books/university-physics-volume-1/pages/17-8-shock-waves', accessed: '2026-12-27' }]
  });
})();
