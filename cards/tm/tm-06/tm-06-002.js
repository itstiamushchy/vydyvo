/* Картка tm-06-002. Осі проходять через початок координат; на сцені z = 1 м. M_x = y·F_z − z·F_y, M_y = z·F_x − x·F_z, M_z = x·F_y − y·F_x. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const axo = (cx, cy, s) => (X, Y, Z) => [cx + s * (Y - 0.5 * X), cy - s * (Z - 0.45 * X)];
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const vec = (a, from, to) => a.set(from[0], from[1], to[0] - from[0], to[1] - from[1]);
  const solve = (x, y, z, Fx, Fy, Fz) => ({ Mx: y * Fz - z * Fy, My: z * Fx - x * Fz, Mz: x * Fy - y * Fx });
  VYDYVO.card({
    id: 'tm-06-002',
    title: 'Момент сили відносно осі',
    level: 3,
    tags: ['момент відносно осі', 'просторова система сил', 'статика'],
    desc: 'Момент сили відносно осі характеризує її здатність повернути тіло навколо цієї осі. ' +
          'Щоб його знайти, силу проєктують на площину, перпендикулярну осі, і множать проєкцію на плече відносно точки перетину осі з площиною. ' +
          'Момент дорівнює нулю, якщо сила паралельна осі або її лінія дії перетинає вісь.',
    formula: '<math display="block"><msub><mi>M</mi><mi>z</mi></msub><mo>=</mo><mi>x</mi><msub><mi>F</mi><mi>y</mi></msub><mo>−</mo><mi>y</mi><msub><mi>F</mi><mi>x</mi></msub></math>',
    vars: [['M_x, M_y, M_z', 'моменти відносно осей («+» проти годинникової стрілки, якщо дивитися з кінця осі)', 'Н·м'], ['x, y, z', 'координати точки прикладення', 'м'], ['F_x, F_y, F_z', 'складові сили', 'Н']],
    params: [
      { key: 'x',  label: 'Точка: x', unit: 'м', min: -2, max: 2, step: 0.5, def: 1.5 },
      { key: 'y',  label: 'Точка: y', unit: 'м', min: -2, max: 2, step: 0.5, def: 1.5 },
      { key: 'Fx', label: 'Складова F_x', unit: 'Н', min: -50, max: 50, step: 5, def: -20 },
      { key: 'Fy', label: 'Складова F_y', unit: 'Н', min: -50, max: 50, step: 5, def: 30 },
      { key: 'Fz', label: 'Складова F_z', unit: 'Н', min: -50, max: 50, step: 5, def: 30 }
    ],
    anim: {
      view: [360, 400],
      setup(svg, lib) {
        const el = {};
        el.plane = lib.path(svg, ''); el.plane.el.style.fill = 'var(--line)'; el.plane.el.style.opacity = '0.45';
        el.ax = [0, 1, 2].map(() => stroke(lib.line(svg, ''), 'var(--muted)', '1.5')); el.al = [0, 1, 2].map(() => label(lib, svg, 0));
        el.d = [0, 1].map(() => stroke(lib.path(svg, ''), 'var(--muted)', '1.5', '5 4'));
        el.h = stroke(lib.line(svg, ''), 'var(--v-velocity)', '3');
        el.G = lib.arrow(svg, '', 'velocity'); el.tG = label(lib, svg, 0);
        el.F = lib.arrow(svg, '', 'force'); el.tF = tag(lib, svg);
        el.A = lib.circle(svg, 5, 'bob');
        el.cap = label(lib, svg, 0);
        el.r1 = label(lib, svg, 352); el.r2 = label(lib, svg, 370); el.r3 = label(lib, svg, 388);
        lib.text(svg, '1 м = 50 пікс.; 1 Н = 1,4 пікс.; z точки = 1 м', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const z = 1, k = solve(p.x, p.y, z, p.Fx, p.Fy, p.Fz), O = [180, 180], S = axo(180, 180, 50);
        const i = Math.floor(t / 3) % 3, axis = [2, 0, 1][i];         // показ по черзі: z, x, y
        const A = [p.x, p.y, z], F = [p.Fx, p.Fy, p.Fz], Ap = A.slice(), Fp = F.slice(); Ap[axis] = 0; Fp[axis] = 0;
        const K = 1.4 / 50, add = (a, v) => S(a[0] + v[0] * K, a[1] + v[1] * K, a[2] + v[2] * K);
        [0, 1, 2].forEach(j => {
          const e = [0, 0, 0]; e[j] = 2.6; const a = S(...e), b = S(...e.map(v => -v * 0.7));
          el.ax[j].set(b[0], b[1], a[0], a[1]); el.al[j].set(a[0] + 4, a[1] - 2, 'xyz'[j]);
          el.ax[j].el.style.stroke = j === axis ? 'var(--accent)' : 'var(--muted)'; el.ax[j].el.style.strokeWidth = j === axis ? '4' : '1.5';
        });
        const u = (axis + 1) % 3, v = (axis + 2) % 3;
        const corner = (a, b) => { const q = [0, 0, 0]; q[u] = a; q[v] = b; return S(...q); };
        el.plane.set([corner(-2, -2), corner(2, -2), corner(2, 2), corner(-2, 2), corner(-2, -2)]);
        vec(el.F, S(...A), add(A, F)); vec(el.G, S(...Ap), add(Ap, Fp));
        const tip = add(A, F), gtip = add(Ap, Fp);
        el.tF.set(tip[0] + 6, tip[1] - 4, 'F'); el.tG.set(gtip[0] + 6, gtip[1] + 12, Math.hypot(...Fp) > 4 ? "F'" : '');
        el.d[0].set([S(...A), S(...Ap)]); el.d[1].set([tip, gtip]); el.A.set(...S(...A));
        const n2 = Fp.reduce((s, q) => s + q * q, 0);
        let foot = null;
        if (n2 > 0) { const c = -Ap.reduce((s, q, j) => s + q * Fp[j], 0) / n2; foot = S(...Ap.map((q, j) => q + c * Fp[j])); }
        el.h.set(...(foot ? [O[0], O[1], foot[0], foot[1]] : [O[0], O[1], O[0], O[1]]));
        const name = 'xyz'[axis], M = [k.Mx, k.My, k.Mz][axis], arm = n2 > 0 ? Math.abs(M) / Math.sqrt(n2) : 0;
        el.cap.set(8, 330, `Вісь ${name}: F' = ${num(Math.sqrt(n2), 1)} Н, плече ${num(arm)} м`);
        el.r1.set(8, 352, `M_x = ${num(k.Mx, 1)} Н·м` + (axis === 0 ? '  ◄' : ''));
        el.r2.set(8, 370, `M_y = ${num(k.My, 1)} Н·м` + (axis === 1 ? '  ◄' : ''));
        el.r3.set(8, 388, `M_z = ${num(k.Mz, 1)} Н·м` + (axis === 2 ? '  ◄' : ''));
      }
    },
    example: p => {
      const k = solve(p.x, p.y, 1, p.Fx, p.Fy, p.Fz);
      return {
        given: `A(${num(p.x, 1)}; ${num(p.y, 1)}; 1) м; F(${fmt(p.Fx)}; ${fmt(p.Fy)}; ${fmt(p.Fz)}) Н`,
        steps: [`M_x = y·F_z − z·F_y = ${num(k.Mx)} Н·м`, `M_y = z·F_x − x·F_z = ${num(k.My)} Н·м`, `M_z = x·F_y − y·F_x = ${num(k.Mz)} Н·м`],
        answer: `M_x = ${num(k.Mx)}; M_y = ${num(k.My)}; M_z = ${num(k.Mz)} Н·м`
      };
    },
    apply: {
      inputs: [
        { key: 'x', label: 'Точка: x', unit: 'м', min: -1000000, max: 1000000, def: 1.5, from: 'x' },
        { key: 'y', label: 'Точка: y', unit: 'м', min: -1000000, max: 1000000, def: 1.5, from: 'y' },
        { key: 'z', label: 'Точка: z', unit: 'м', min: -1000000, max: 1000000, def: 1 },
        { key: 'Fx', label: 'Складова F_x', unit: 'Н', min: -100000000, max: 100000000, def: -20, from: 'Fx' },
        { key: 'Fy', label: 'Складова F_y', unit: 'Н', min: -100000000, max: 100000000, def: 30, from: 'Fy' },
        { key: 'Fz', label: 'Складова F_z', unit: 'Н', min: -100000000, max: 100000000, def: 30, from: 'Fz' }
      ],
      calc: v => {
        const k = solve(v.x, v.y, v.z, v.Fx, v.Fy, v.Fz);
        return {
          steps: [`Дано: A(${fmt(v.x)}; ${fmt(v.y)}; ${fmt(v.z)}) м; F(${fmt(v.Fx)}; ${fmt(v.Fy)}; ${fmt(v.Fz)}) Н`,
            `M_x = y·F_z − z·F_y = ${num(k.Mx)} Н·м`, `M_y = z·F_x − x·F_z = ${num(k.My)} Н·м`, `M_z = x·F_y − y·F_x = ${num(k.Mz)} Н·м`,
            `Модуль головного моменту відносно O: ${num(Math.hypot(k.Mx, k.My, k.Mz))} Н·м`],
          result: `M_x = ${num(k.Mx)}; M_y = ${num(k.My)}; M_z = ${num(k.Mz)} Н·м`
        };
      },
      assumptions: ['Осі взаємно перпендикулярні (права система) та проходять через початок координат.', 'Сила зосереджена, тіло абсолютно тверде.'],
      limits: ['Для осі, що не проходить через O, координати беруть відносно точки на цій осі.', 'Косокутне зображення спотворює довжини вздовж осі x.'],
      mistakes: ['Плутають порядок у формулі й дістають протилежний знак.', 'Враховують складову, паралельну осі.', 'Беруть плече до точки прикладення, а не до лінії дії проєкції.']
    },
    quiz: [
      { q: 'Сила паралельна осі z. M_z = ?', options: ['F·x', 'F·y', 'Нуль', 'F·z'], right: 2, why: 'Проєкція на площину, перпендикулярну осі, нульова [1].' },
      { q: 'Лінія дії сили перетинає вісь. Момент відносно цієї осі:', options: ['нуль', 'максимальний', 'дорівнює F', 'не визначений'], right: 0, why: 'Плече дорівнює нулю [1].' },
      { q: 'x = 2 м, y = 0, F_y = 10 Н. M_z = ?', options: ['0', '10 Н·м', '20 Н·м', '−20 Н·м'], right: 2, why: '2·10 − 0 = 20 Н·м.' },
      { q: 'Яка координата не входить у формулу M_z?', options: ['x', 'y', 'z', 'Усі входять'], right: 2, why: 'M_z = x·F_y − y·F_x.' },
      { q: 'Двері обертаються на завісах. Яка сила їх не відчинить?', options: ['Перпендикулярна полотну біля ручки', 'Паралельна осі завіс', 'Перпендикулярна біля середини', 'Похила до полотна'], right: 1, why: 'Момент відносно осі дорівнює нулю.' }
    ],
    note: 'Крутний момент на валу — це момент сил відносно осі вала.',
    related: ['tm-06-001', 'tm-03-001'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 3.3, с. 16 (момент сили відносно осі)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
