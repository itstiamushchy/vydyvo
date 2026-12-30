/* Картка tm-02-002. F1 (вниз) у точці A(3;0), F2 (вправо) у точці B(1;2), центр зведення O(x0;0). M_O > 0 — проти годинникової стрілки. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  /* Дуга реактивного / головного моменту; ccw — проти годинникової стрілки. */
  const moment = (lib, svg) => {
    const a = lib.path(svg, ''), h = lib.path(svg, '');
    a.el.style.stroke = 'var(--v-force)'; a.el.style.strokeWidth = '3'; h.el.style.fill = 'var(--v-force)';
    return { set(cx, cy, r, M) {
      const show = Math.abs(M) > 1e-9; a.el.style.display = h.el.style.display = show ? '' : 'none';
      if (!show) return;
      const dir = M > 0 ? 1 : -1, pts = [];
      for (let i = 0; i <= 24; i++) { const q = rad(-120 * dir + dir * 240 * i / 24); pts.push([cx + r * Math.cos(q), cy - r * Math.sin(q)]); }
      a.set(pts);
      const [x, y] = pts[24], [px, py] = pts[22], l = Math.hypot(x - px, y - py), ux = (x - px) / l, uy = (y - py) / l;
      h.el.setAttribute('d', `M${x + 8 * ux} ${y + 8 * uy}L${x - 5 * uy} ${y + 5 * ux}L${x + 5 * uy} ${y - 5 * ux}Z`);
    } };
  };
  /* list: [{Fx, Fy, x, y}], O = [ox, oy]. M0 — момент відносно початку координат. */
  const solve = (list, ox, oy) => {
    const Rx = list.reduce((s, f) => s + f.Fx, 0), Ry = list.reduce((s, f) => s + f.Fy, 0);
    const m = list.map(f => (f.x - ox) * f.Fy - (f.y - oy) * f.Fx);
    const M = m.reduce((s, v) => s + v, 0), R = Math.hypot(Rx, Ry), M0 = list.reduce((s, f) => s + f.x * f.Fy - f.y * f.Fx, 0);
    return { Rx, Ry, R, m, M, M0 };
  };
  const forces = p => [{ Fx: 0, Fy: -p.F1, x: 3, y: 0 }, { Fx: p.F2, Fy: 0, x: 1, y: 2 }];
  VYDYVO.card({
    id: 'tm-02-002',
    title: 'Зведення плоскої системи сил до центра',
    level: 3,
    tags: ['головний вектор', 'головний момент', 'лема Пуансо', 'зведення сил', 'статика'],
    desc: 'Силу можна перенести паралельно в іншу точку тіла, якщо додати пару сил з моментом, рівним моменту цієї сили відносно нової точки. ' +
          'Перенісши всі сили в центр O, дістають один головний вектор і один головний момент; вектор від вибору центра не залежить, а момент залежить. ' +
          'На сцені: F1 напрямлена вниз у точці A(3; 0) м, F2 — вправо в точці B(1; 2) м, центр O рухається вздовж осі x.',
    formula: '<math display="block"><msup><mi>R</mi><mo>′</mo></msup><mo>=</mo><mo>∑</mo><msub><mi>F</mi><mi>i</mi></msub><mo>,</mo><mspace width="1em"/>' +
             '<msub><mi>M</mi><mi>O</mi></msub><mo>=</mo><mo>∑</mo><mrow><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><msub><mi>F</mi><mi>iy</mi></msub><mo>−</mo><msub><mi>y</mi><mi>i</mi></msub><msub><mi>F</mi><mi>ix</mi></msub><mo>)</mo></mrow></math>',
    vars: [['R′', 'головний вектор', 'Н'], ['M_O', 'головний момент відносно центра O (проти годинникової стрілки — додатний)', 'Н·м'], ['x_i, y_i', 'координати точки прикладення сили відносно O', 'м'], ['F_ix, F_iy', 'проєкції сили', 'Н']],
    params: [
      { key: 'x0', label: 'Абсциса центра O', unit: 'м', min: 0, max: 4, step: 0.1, def: 0 },
      { key: 'F1', label: 'Сила F1', unit: 'Н', min: 10, max: 100, step: 5, def: 60 },
      { key: 'F2', label: 'Сила F2', unit: 'Н', min: 10, max: 100, step: 5, def: 40 }
    ],
    anim: {
      view: [360, 370],
      setup(svg, lib) {
        const el = {};
        const ax = lib.line(svg, ''); ax.el.style.stroke = 'var(--muted)'; ax.set(20, 190, 350, 190);
        const ay = lib.line(svg, ''); ay.el.style.stroke = 'var(--muted)'; ay.set(50, 40, 50, 300);
        for (let i = 1; i <= 4; i++) lib.text(svg, String(i), 'muted-label').set(46 + 65 * i, 206);
        el.line = lib.line(svg, ''); el.line.el.style.stroke = 'var(--v-velocity)'; el.line.el.setAttribute('stroke-dasharray', '6 4');
        el.F = [1, 2].map(i => lib.arrow(svg, 'F' + i, 'force'));
        el.G = [1, 2].map(() => { const a = lib.arrow(svg, '', 'force'); a.el.style.opacity = '0.45'; return a; });
        el.A = lib.circle(svg, 4, 'bob'); el.B = lib.circle(svg, 4, 'bob'); el.O = lib.circle(svg, 6, 'bob');
        el.R = lib.arrow(svg, 'R′', 'velocity'); el.M = moment(lib, svg);
        el.lO = label(lib, svg, 0);
        el.r1 = label(lib, svg, 330); el.r2 = label(lib, svg, 348); el.r3 = label(lib, svg, 364);
        lib.text(svg, '1 м = 65 пікс.; стрілки: 1 пікс. на 1 Н', 'muted-label').set(8, 16);
        lib.text(svg, 'A', 'muted-label').set(250, 182); lib.text(svg, 'B', 'muted-label').set(102, 56);
        return el;
      },
      frame(t, p, el) {
        const list = forces(p), k = solve(list, p.x0, 0), S = 1, C = 65;
        const T = (x, y) => [50 + C * x, 190 - C * y];
        const u = t % 6, q = u < 2 ? 1 : u < 3 ? 0 : Math.min(1, (u - 3) / 2);   // перенесення сил у центр O
        const [ox, oy] = T(p.x0, 0);
        list.forEach((f, i) => {
          const [x, y] = T(f.x, f.y);
          el.F[i].set(x, y, S * f.Fx, -S * f.Fy);
          el.G[i].set(x + (ox - x) * q, y + (oy - y) * q, S * f.Fx, -S * f.Fy);
        });
        el.A.set(...T(3, 0)); el.B.set(...T(1, 2)); el.O.set(ox, oy);
        const done = q === 1;
        el.R.set(ox, oy, done ? S * k.Rx : 0, done ? -S * k.Ry : 0);
        el.M.set(ox, oy, 24, done ? k.M : 0);
        el.lO.set(ox - 16, oy - 10, 'O');
        /* лінія дії рівнодійної: F1·x + F2·y = 3·F1 + 2·F2 */
        const yAt = x => (3 * p.F1 + 2 * p.F2 - p.F1 * x) / p.F2;
        const xAt = y => (3 * p.F1 + 2 * p.F2 - p.F2 * y) / p.F1;
        const x1 = Math.max(-0.5, xAt(2.3)), x2 = Math.min(4.5, xAt(-1.6));
        el.line.set(...T(x1, yAt(x1)), ...T(x2, yAt(x2)));
        el.r1.set(8, 330, `R′ = √(${fmt(p.F2)}² + ${fmt(p.F1)}²) = ${num(k.R)} Н`);
        el.r2.set(8, 348, `M_O = −${fmt(p.F1)}·(3 − ${num(p.x0, 1)}) − ${fmt(p.F2)}·2 = ${num(k.M, 1)} Н·м`);
        el.r3.set(8, 364, `Пунктир — лінія дії рівнодійної; від O: ${num(Math.abs(k.M) / k.R)} м`);
      }
    },
    example: p => {
      const k = solve(forces(p), p.x0, 0);
      return {
        given: `F1 = ${fmt(p.F1)} Н вниз, A(3; 0); F2 = ${fmt(p.F2)} Н вправо, B(1; 2); O(${num(p.x0, 1)}; 0)`,
        steps: [`R′_x = ${num(k.Rx)} Н; R′_y = ${num(k.Ry)} Н; R′ = ${num(k.R)} Н`,
          `M_O(F1) = ${num(k.m[0], 1)} Н·м; M_O(F2) = ${num(k.m[1], 1)} Н·м`,
          `M_O = ${num(k.M, 1)} Н·м (знак «−» — за годинниковою стрілкою)`,
          `Відстань від O до лінії дії рівнодійної: d = |M_O| / R′ = ${num(Math.abs(k.M) / k.R)} м`],
        answer: `R′ ≈ ${num(k.R)} Н; M_O ≈ ${num(k.M, 1)} Н·м`
      };
    },
    apply: {
      inputs: [
        { key: 'ax', label: 'F1: проєкція на x', unit: 'Н', min: -1000000, max: 1000000, def: 0 },
        { key: 'ay', label: 'F1: проєкція на y', unit: 'Н', min: -1000000, max: 1000000, def: -60 },
        { key: 'x1', label: 'F1: координата x', unit: 'м', min: -1000, max: 1000, def: 3 },
        { key: 'y1', label: 'F1: координата y', unit: 'м', min: -1000, max: 1000, def: 0 },
        { key: 'bx', label: 'F2: проєкція на x', unit: 'Н', min: -1000000, max: 1000000, def: 40 },
        { key: 'by', label: 'F2: проєкція на y', unit: 'Н', min: -1000000, max: 1000000, def: 0 },
        { key: 'x2', label: 'F2: координата x', unit: 'м', min: -1000, max: 1000, def: 1 },
        { key: 'y2', label: 'F2: координата y', unit: 'м', min: -1000, max: 1000, def: 2 },
        { key: 'ox', label: 'Центр O: x', unit: 'м', min: -1000, max: 1000, def: 0 },
        { key: 'oy', label: 'Центр O: y', unit: 'м', min: -1000, max: 1000, def: 0 }
      ],
      calc: v => {
        const k = solve([{ Fx: v.ax, Fy: v.ay, x: v.x1, y: v.y1 }, { Fx: v.bx, Fy: v.by, x: v.x2, y: v.y2 }], v.ox, v.oy);
        const steps = [`Головний вектор: R′_x = ${num(k.Rx)} Н; R′_y = ${num(k.Ry)} Н; R′ = ${num(k.R)} Н`,
          `Момент F1 відносно O: ${num(k.m[0])} Н·м`, `Момент F2 відносно O: ${num(k.m[1])} Н·м`, `Головний момент: M_O = ${num(k.M)} Н·м`];
        let result;
        if (k.R < 1e-9) result = Math.abs(k.M) < 1e-9 ? 'R′ = 0, M_O = 0: система зрівноважена' : `R′ = 0: система зводиться до пари з моментом ${num(k.M)} Н·м`;
        else {
          steps.push(`Відстань від O до лінії дії рівнодійної: d = |M_O| / R′ = ${num(Math.abs(k.M) / k.R, 3)} м`,
            `Лінія дії рівнодійної: (${num(k.Ry)})·x − (${num(k.Rx)})·y = ${num(k.M0)}`);
          result = `Рівнодійна R = ${num(k.R)} Н на відстані ${num(Math.abs(k.M) / k.R, 3)} м від O`;
        }
        return { steps, result };
      },
      assumptions: ['Тіло абсолютно тверде.', 'Усі сили лежать в одній площині.', 'Зосереджені пари сил у системі відсутні.'],
      limits: ['Перенесення сили в іншу точку з приєднанням пари справедливе лише для твердого тіла.', 'Якщо R′ = 0, рівнодійної немає: система зводиться до пари або зрівноважена.'],
      mistakes: ['Переносять силу в центр без приєднаної пари.', 'Беруть координати від початку осей замість центра O.', 'Гублять знак моменту.']
    },
    quiz: [
      { q: 'Що треба додати, переносячи силу в іншу точку тіла?', options: ['Ще одну таку саму силу', 'Пару сил з моментом сили відносно нової точки', 'Нічого', 'Реакцію опори'], right: 1, why: 'Лема про паралельне перенесення сили [1].' },
      { q: 'Що не залежить від вибору центра зведення?', options: ['Головний момент', 'Головний вектор', 'Плечі сил', 'Приєднані пари'], right: 1, why: 'Головний вектор — сума сил [1].' },
      { q: 'R′ = 0, M_O ≠ 0. До чого зводиться система?', options: ['До рівнодійної', 'До пари сил', 'До рівноваги', 'До двох рівнодійних'], right: 1, why: 'Лишається тільки момент.' },
      { q: 'Центр O взяли на лінії дії рівнодійної. M_O = ?', options: ['Нуль', 'Максимум', 'R′', 'Не визначений'], right: 0, why: 'Плече рівнодійної дорівнює нулю.' },
      { q: 'R′ = 20 Н, M_O = 10 Н·м. Відстань до лінії дії рівнодійної:', options: ['0,5 м', '2 м', '10 м', '200 м'], right: 0, why: 'd = |M_O| / R′ = 10 / 20 = 0,5 м.' }
    ],
    note: 'Зведення до центра показує, яке зусилля й який крутний вплив діють на кріплення, коли навантаження прикладені в різних місцях деталі.',
    related: ['tm-02-001'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 4.1–4.3, с. 20–22 (лема про перенесення сили, головний вектор і головний момент)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
