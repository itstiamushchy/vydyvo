/* Картка fz-01-105. Модель: v = v' + u, течія однорідна, v ≪ c. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });

  const solve = (v, u, a, H) => { const r = a * Math.PI / 180, vy = v * Math.cos(r), vx = u - v * Math.sin(r), t = H / vy; return { vx, vy, t, s: Math.hypot(vx, vy), d: vx * t }; };
  const steps = (v, u, a, H) => { const q = solve(v, u, a, H); return [
    `Поперек річки: v_y = v·cos α = ${fmt(v)}·cos ${fmt(a)}° = ${fmt(q.vy)} м/с`,
    `Уздовж берега: v_x = u − v·sin α = ${fmt(q.vx)} м/с`,
    `Відносно берега: V = √(v_x² + v_y²) = ${fmt(q.s)} м/с`,
    `Час переправи: t = H / v_y = ${fmt(q.t)} с`,
    `Знесення: d = v_x·t = ${fmt(q.d)} м`]; };
  const answer = (v, u, a, H) => { const q = solve(v, u, a, H); return `V = ${fmt(q.s)} м/с; t = ${fmt(q.t)} с; знесення ${fmt(q.d)} м`; };

  VYDYVO.card({
    id: 'fz-01-105',
    title: 'Відносність руху',
    level: 1,
    tags: ['відносність руху', 'додавання швидкостей', 'човен', 'течія', 'система відліку'],
    desc: 'Швидкість тіла залежить від того, відносно чого її вимірюють. Швидкість човна відносно берега — це векторна сума його швидкості відносно води та швидкості течії. Межі: течія однакова по всій ширині, v ≪ c.',
    formula: '<math display="block"><mover><mi>V</mi><mo>→</mo></mover><mo>=</mo><mover><mi>v</mi><mo>→</mo></mover><mo>+</mo><mover><mi>u</mi><mo>→</mo></mover></math>',
    vars: [['v', 'швидкість човна відносно води', 'м/с'], ['u', 'швидкість течії', 'м/с'], ['V', 'швидкість човна відносно берега', 'м/с'], ['α', 'кут курсу від перпендикуляра, «+» проти течії', '°'], ['H', 'ширина річки', 'м']],
    params: [
      { key: 'v', label: 'Швидкість човна v', unit: 'м/с', min: 0.5, max: 6, step: 0.1, def: 4.5 },
      { key: 'u', label: 'Швидкість течії u', unit: 'м/с', min: 0, max: 5, step: 0.1, def: 3 },
      { key: 'a', label: 'Кут курсу α', unit: '°', min: -60, max: 60, step: 1, def: 0 },
      { key: 'H', label: 'Ширина річки H', unit: 'м', min: 20, max: 200, step: 5, def: 90 }
    ],
    anim: {
      view: [360, 388],
      setup(svg, lib) {
        const el = {};
        el.w = ln(lib, svg, 'none', 0, { fill: 'rgba(56,189,248,.14)' });
        el.b1 = ln(lib, svg, 'var(--muted)', 3); el.b2 = ln(lib, svg, 'var(--muted)', 3);
        el.fl = []; for (let i = 0; i < 9; i++) el.fl.push(ln(lib, svg, '#38bdf8', 2));
        el.rel = ln(lib, svg, '#94a3b8', 2.5, { strokeDasharray: '5 4' });
        el.gr = ln(lib, svg, 'var(--accent)', 3);
        el.raft = ln(lib, svg, '#a16207', 2, { fill: '#ca8a04' });
        el.boat = dot(lib, svg, 7, 'var(--accent)');
        el.va = lib.arrow(svg, 'v', 'velocity'); el.ua = lib.arrow(svg, 'u', 'force'); el.Va = lib.arrow(svg, 'V', 'velocity');
        cap(lib, svg, 'суцільний слід — з берега', 8, 300); cap(lib, svg, 'штрихи — з плота', 8, 316);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const q = solve(p.v, p.u, p.a, p.H), r = p.a * Math.PI / 180;
        const k = Math.min(230 / p.H, 300 / (Math.abs(q.d) + p.u * q.t + p.H * Math.abs(Math.tan(r)) + 1e-9));
        const T = q.t, tau = Math.min((t % 6) / 4.5, 1) * T;
        const relEnd = -p.v * Math.sin(r) * T;
        const lo = Math.min(0, q.d, relEnd), hi = Math.max(0, q.d, relEnd, p.u * T);
        const x0 = 180 - k * (lo + hi) / 2, y0 = 260, yb = y0 - k * p.H;
        const X = x => x0 + k * x, Y = y => y0 - k * y;
        el.w.set([[0, y0], [360, y0], [360, yb], [0, yb], [0, y0]]);
        el.b1.set([[0, y0], [360, y0]]); el.b2.set([[0, yb], [360, yb]]);
        el.fl.forEach((f, i) => { const fx = (i * 83 + p.u * t * 14) % 360, fy = yb + 12 + ((i * 47) % Math.max(y0 - yb - 24, 1)); f.set([[fx, fy], [fx + 3 + 4 * p.u, fy]]); });
        const bx = X(q.vx * tau), by = Y(q.vy * tau), rx = X(p.u * tau);
        el.gr.set([[X(0), y0], [bx, by]]);
        el.rel.set([[rx, y0], [bx, by]]);
        el.raft.set([[rx - 9, y0 - 4], [rx + 9, y0 - 4], [rx + 9, y0 + 4], [rx - 9, y0 + 4], [rx - 9, y0 - 4]]);
        el.boat.set(bx, by);
        const s = 11;
        el.va.set(bx, by, -s * p.v * Math.sin(r), -s * q.vy);
        el.ua.set(bx - s * p.v * Math.sin(r), by - s * q.vy, s * p.u, 0);
        el.Va.set(bx, by, s * q.vx, -s * q.vy);
        el.r1.set(8, 342, `V = ${fmt(q.s)} м/с`); el.r2.set(8, 360, `час переправи ${fmt(q.t)} с`); el.r3.set(8, 378, `знесення ${fmt(q.d)} м`);
      }
    },
    example: p => ({ given: `v = ${fmt(p.v)} м/с; u = ${fmt(p.u)} м/с; α = ${fmt(p.a)}°; H = ${fmt(p.H)} м`, steps: steps(p.v, p.u, p.a, p.H), answer: answer(p.v, p.u, p.a, p.H) }),
    apply: {
      inputs: [
        { key: 'v', label: 'Швидкість човна v', unit: 'м/с', min: 0.01, max: 1000, def: 4.5, from: 'v' },
        { key: 'u', label: 'Швидкість течії u', unit: 'м/с', min: 0, max: 1000, def: 3, from: 'u' },
        { key: 'a', label: 'Кут курсу α', unit: '°', min: -89, max: 89, def: 0, from: 'a' },
        { key: 'H', label: 'Ширина H', unit: 'м', min: 0, max: 1000000, def: 90, from: 'H' }
      ],
      calc: v => ({ warn: v.u >= v.v ? 'Течія не повільніша за човен: переправитися без знесення неможливо.' : '', steps: [`Дано: v = ${fmt(v.v)} м/с; u = ${fmt(v.u)} м/с; α = ${fmt(v.a)}°; H = ${fmt(v.H)} м`, ...steps(v.v, v.u, v.a, v.H)], result: answer(v.v, v.u, v.a, v.H) }),
      assumptions: ['Швидкості додаються векторно: V = v + u [1].', 'v = 4,5 м/с і u = 3 м/с — дані задачі про човен [1].'],
      limits: ['Течія однакова по всій ширині.', 'v ≪ c.', 'Кут відраховано від перпендикуляра до берегів.'],
      mistakes: ['Додають модулі швидкостей замість векторів.', 'Ділять ширину на V замість поперечної складової v_y.'],
      refs: [{ name: 'Додавання швидкостей', value: 'v_PE = v_PT + v_TE', src: 1 }]
    },
    quiz: [
      { q: 'v = 4 м/с упоперек, u = 3 м/с. Швидкість відносно берега?', options: ['7 м/с', '5 м/с', '1 м/с'], right: 1, why: '√(4² + 3²) = 5.' },
      { q: 'Чи залежить час переправи від течії, якщо курс і v ті самі?', options: ['Так', 'Ні'], right: 1, why: 't = H / (v·cos α).' },
      { q: 'H = 90 м, v_y = 4,5 м/с. Час?', options: ['20 с', '30 с', '405 с'], right: 0, why: '90 / 4,5.' },
      { q: 'Яким бачить рух човна спостерігач на плоту?', options: ['Зі швидкістю v', 'Зі швидкістю V', 'Зі швидкістю u'], right: 0, why: 'Пліт рухається разом з водою.' },
      { q: 'Щоб не було знесення, потрібно…', options: ['v·sin α = u', 'α = 0', 'u = v·cos α'], right: 0, why: 'v_x = 0.' }
    ],
    related: ['fz-01-001', 'fz-02-001'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 4.5 «Relative Motion in One and Two Dimensions»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 4.5, рівняння 4.35; Check Your Understanding 4.6', url: 'https://openstax.org/books/university-physics-volume-1/pages/4-5-relative-motion-in-one-and-two-dimensions', accessed: '2026-12-27' }]
  });
})();
