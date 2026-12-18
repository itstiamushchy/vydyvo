/* Картка ma-22-001. Модель: гладка функція f; січна через (x0, f(x0)) і (x0+h, f(x0+h)); при h → 0 нахил січної прямує до f′(x0). */
(() => {
  const num = (x, d = 2) => x.toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => (Math.abs(x) < 1e-3 && x !== 0 ? x.toExponential(2) : String(+x.toPrecision(4))).replace('.', ',').replace('-', '−');

  const FN = [
    { name: 'x²',    f: x => x * x,         d: x => 2 * x,         dt: 'f′(x) = 2x',   win: { xmin: -3, xmax: 4, ymin: -2,  ymax: 10 } },
    { name: 'x³',    f: x => x * x * x,     d: x => 3 * x * x,     dt: 'f′(x) = 3x²',  win: { xmin: -3, xmax: 4, ymin: -10, ymax: 12 } },
    { name: 'sin x', f: x => Math.sin(x),   d: x => Math.cos(x),    dt: 'f′(x) = cos x', win: { xmin: -3, xmax: 4, ymin: -2,  ymax: 2 } },
    { name: 'eˣ',    f: x => Math.exp(x),   d: x => Math.exp(x),    dt: 'f′(x) = eˣ',   win: { xmin: -3, xmax: 4, ymin: -2,  ymax: 10 } }
  ];
  const BOX = { x: 36, y: 14, w: 310, h: 224 };

  /* Відсікання відрізка прямокутником (Ліанг–Барський). Повертає [x1, y1, x2, y2] або null. */
  const clip = (x1, y1, x2, y2, b) => {
    let t0 = 0, t1 = 1;
    const dx = x2 - x1, dy = y2 - y1;
    const edges = [[-dx, x1 - b.x], [dx, b.x + b.w - x1], [-dy, y1 - b.y], [dy, b.y + b.h - y1]];
    for (const [pp, qq] of edges) {
      if (pp === 0) { if (qq < 0) return null; continue; }
      const r = qq / pp;
      if (pp < 0) { if (r > t1) return null; if (r > t0) t0 = r; }
      else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
    return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
  };

  const styled = (obj, o) => { Object.assign(obj.el.style, o); return obj; };

  VYDYVO.card({
    id: 'ma-22-001',
    title: 'Похідна як нахил дотичної',
    level: 2,
    tags: ['похідна', 'дотична', 'січна', 'границя', 'нахил'],
    desc: 'Похідна показує, як швидко змінюється величина в даний момент: швидкість — це похідна шляху, а нахил графіка в точці — геометричний вигляд цієї швидкості. ' +
          'Січна через точки x₀ і x₀ + h має нахил (f(x₀ + h) − f(x₀)) / h; коли h прямує до нуля, січна наближається до дотичної, а цей нахил — до f′(x₀). ' +
          'Картка працює для функцій x², x³, sin x і eˣ, які мають похідну в кожній точці. ' +
          'Якщо границя різницевого відношення не існує (наприклад, у вершині графіка |x|), дотичної немає.',
    formula: '<math display="block"><msup><mi>f</mi><mo>′</mo></msup><mo>(</mo><msub><mi>x</mi><mn>0</mn></msub><mo>)</mo><mo>=</mo>' +
             '<munder><mo>lim</mo><mrow><mi>h</mi><mo>→</mo><mn>0</mn></mrow></munder>' +
             '<mfrac><mrow><mi>f</mi><mo>(</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>h</mi><mo>)</mo><mo>−</mo><mi>f</mi><mo>(</mo><msub><mi>x</mi><mn>0</mn></msub><mo>)</mo></mrow><mi>h</mi></mfrac></math>' +
             '<math display="block"><mi>y</mi><mo>=</mo><mi>f</mi><mo>(</mo><msub><mi>x</mi><mn>0</mn></msub><mo>)</mo><mo>+</mo>' +
             '<msup><mi>f</mi><mo>′</mo></msup><mo>(</mo><msub><mi>x</mi><mn>0</mn></msub><mo>)</mo><mo>(</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub><mo>)</mo></math>',
    vars: [
      ['f(x)', 'функція (її графік — крива на сцені)', 'без одиниць'],
      ['x₀', 'абсциса точки дотику', 'без одиниць'],
      ['h', 'приріст аргументу', 'без одиниць'],
      ['k', 'нахил січної: (f(x₀ + h) − f(x₀)) / h', 'без одиниць'],
      ['f′(x₀)', 'похідна: нахил дотичної в точці x₀', 'без одиниць']
    ],
    params: [
      { key: 'fn', label: 'Функція (1 — x², 2 — x³, 3 — sin x, 4 — eˣ)', unit: '№', min: 1, max: 4, step: 1, def: 1 },
      { key: 'x0', label: 'Точка x₀', unit: '', min: -2, max: 2, step: 0.1, def: 1 },
      { key: 'h',  label: 'Приріст h (початковий)', unit: '', min: 0.01, max: 2, step: 0.01, def: 1 }
    ],
    anim: {
      view: [360, 336],
      setup(svg, lib) {
        const el = { svg, lib, cur: -1, ax: null, curve: null };
        const dash = { 'stroke-dasharray': '4 3' };
        el.legH = lib.line(svg, ''); el.legV = lib.line(svg, '');
        for (const l of [el.legH, el.legV]) { l.el.style.stroke = 'var(--muted)'; l.el.style.strokeWidth = '1.5'; l.el.setAttribute('stroke-dasharray', '4 3'); }
        el.sec = styled(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '2.5' });
        el.tan = styled(lib.line(svg, ''), { stroke: 'var(--v-velocity)', strokeWidth: '2.5' });
        el.p0 = styled(lib.circle(svg, 5, ''), { fill: 'var(--text)' });
        el.p1 = styled(lib.circle(svg, 5, ''), { fill: 'var(--v-force)' });
        el.lh = lib.text(svg, 'h', 'label'); el.lf = lib.text(svg, 'Δf', 'label');
        el.l0 = lib.text(svg, 'x₀', 'label'); el.l1 = lib.text(svg, 'x₀+h', 'label');
        for (const t of [el.lh, el.lf, el.l0, el.l1]) { t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; }
        el.r1 = lib.text(svg, '', 'label'); el.r2 = lib.text(svg, '', 'label'); el.r3 = lib.text(svg, '', 'label');
        for (const t of [el.r1, el.r2, el.r3]) { t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '13px'; }
        el.sk = lib.line(svg, ''); el.sk.el.style.stroke = 'var(--v-force)'; el.sk.el.style.strokeWidth = '3'; el.sk.set(232, 252, 256, 252);
        el.tk = lib.line(svg, ''); el.tk.el.style.stroke = 'var(--v-velocity)'; el.tk.el.style.strokeWidth = '3'; el.tk.set(232, 270, 256, 270);
        const a = lib.text(svg, 'січна', 'label'), b = lib.text(svg, 'дотична', 'label');
        a.set(262, 256); b.set(262, 274);
        for (const t of [a, b]) { t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '13px'; }
        lib.text(svg, 'Масштаби осей різні; h зменшується автоматично', 'muted-label').set(8, 326);
        el.top = [el.legH, el.legV, el.sec, el.tan, el.p0, el.p1, el.lh, el.lf, el.l0, el.l1, el.sk, el.tk];
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el;
        const i = Math.min(3, Math.max(0, Math.round(p.fn) - 1)), F = FN[i];
        if (el.cur !== i) {
          if (el.ax) { el.ax.el.remove(); el.curve.el.remove(); }
          el.ax = lib.axes(svg, BOX, F.win);
          el.curve = lib.path(svg, '');
          el.curve.el.style.stroke = 'var(--text)'; el.curve.el.style.strokeWidth = '2.5';
          const N = 300; let d = '', pen = false;
          for (let k = 0; k <= N; k++) {
            const x = F.win.xmin + (F.win.xmax - F.win.xmin) * k / N, y = F.f(x);
            if (y < F.win.ymin || y > F.win.ymax) { pen = false; continue; }
            const [px, py] = el.ax.toXY(x, y);
            d += (pen ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1); pen = true;
          }
          el.curve.el.setAttribute('d', d);
          svg.insertBefore(el.curve.el, el.legH.el);
          el.cur = i;
        }
        const phase = Math.min(t % 8, 6) / 6;
        const h = Math.max(p.h * Math.pow(0.005, phase), 1e-4);
        const x0 = p.x0, f0 = F.f(x0), x1 = x0 + h, f1 = F.f(x1);
        const k = (f1 - f0) / h, d0 = F.d(x0);
        const T = (x, y) => el.ax.toXY(x, y);
        const [a0x, a0y] = T(x0, f0), [a1x, a1y] = T(x1, f1), [cx, cy] = T(x1, f0);
        const inBox = (x, y) => x >= BOX.x && x <= BOX.x + BOX.w && y >= BOX.y && y <= BOX.y + BOX.h;
        const line = (obj, slope) => {
          const [ux, uy] = T(F.win.xmin, f0 + slope * (F.win.xmin - x0)), [vx, vy] = T(F.win.xmax, f0 + slope * (F.win.xmax - x0));
          const c = clip(ux, uy, vx, vy, BOX);
          if (c) { obj.el.style.display = ''; obj.set(c[0], c[1], c[2], c[3]); } else obj.el.style.display = 'none';
        };
        line(el.sec, k); line(el.tan, d0);
        el.p0.set(a0x, a0y); el.p0.el.style.display = inBox(a0x, a0y) ? '' : 'none';
        el.p1.set(a1x, a1y); el.p1.el.style.display = inBox(a1x, a1y) ? '' : 'none';
        const legOk = inBox(a1x, a1y) && inBox(cx, cy);
        for (const l of [el.legH, el.legV]) l.el.style.display = legOk ? '' : 'none';
        el.legH.set(a0x, a0y, cx, cy); el.legV.set(cx, cy, a1x, a1y);
        for (const l of [el.lh, el.lf]) l.el.style.display = legOk && h > 0.15 ? '' : 'none';
        el.lh.set((a0x + cx) / 2, a0y + (a1y < a0y ? 14 : -6)); el.lf.set(cx + 5, (cy + a1y) / 2);
        el.l0.set(a0x - 8, a0y + (a0y < BOX.y + BOX.h - 18 ? 16 : -10));
        el.l1.el.style.display = 'none';
        for (const q of el.top) svg.appendChild(q.el);
        el.r1.set(8, 262, `f(x) = ${F.name};  x₀ = ${fmt(x0)};  h = ${fmt(h)}`);
        el.r2.set(8, 280, `нахил січної k = ${fmt(k)}`);
        el.r3.set(8, 298, `f′(x₀) = ${fmt(d0)}  (нахил дотичної)`);
        for (const q of [el.r1, el.r2, el.r3]) svg.appendChild(q.el);
      }
    },
    example: p => {
      const F = FN[Math.min(3, Math.max(0, Math.round(p.fn) - 1))];
      const f0 = F.f(p.x0), f1 = F.f(p.x0 + p.h), k = (f1 - f0) / p.h, d0 = F.d(p.x0);
      return {
        given: `f(x) = ${F.name}; x₀ = ${fmt(p.x0)}; h = ${fmt(p.h)}`,
        steps: [
          `f(x₀) = ${fmt(f0)}; f(x₀ + h) = f(${fmt(p.x0 + p.h)}) = ${fmt(f1)}`,
          `k = (${fmt(f1)} − ${fmt(f0)}) / ${fmt(p.h)} = ${fmt(k)}`,
          `${F.dt}, тому f′(x₀) = ${fmt(d0)}`,
          `Дотична: y = ${fmt(f0)} + ${fmt(d0)}·(x − ${fmt(p.x0)})`
        ],
        answer: `k ≈ ${fmt(k)}; f′(x₀) = ${fmt(d0)}; різниця ${fmt(Math.abs(k - d0))}`
      };
    },
    apply: {
      inputs: [
        { key: 'fn', label: 'Функція', options: ['x²', 'x³', 'sin x (x у радіанах)', 'eˣ'], def: 0 },
        { key: 'x0', label: 'Точка x₀', unit: '', min: -10, max: 10, def: 1, from: 'x0' },
        { key: 'h', label: 'Приріст h (не нуль; може бути від’ємним)', unit: '', min: -5, max: 5, def: 0.5, from: 'h' }
      ],
      calc: v => {
        const F = FN[v.fn];
        if (v.h === 0) return { steps: ['h = 0: різницеве відношення не визначене (ділення на нуль). Беруть границю при h → 0.'], result: 'Введіть h ≠ 0', warn: 'h не може дорівнювати нулю.' };
        const f0 = F.f(v.x0), f1 = F.f(v.x0 + v.h), df = f1 - f0, k = df / v.h, d0 = F.d(v.x0);
        const warn = Math.abs(v.h) > 1 ? `|h| = ${fmt(Math.abs(v.h))} велике: січна помітно відрізняється від дотичної.` :
                     (Math.abs(v.h) < 1e-8 ? 'Дуже мале |h|: втрати точності при відніманні майже рівних чисел.' : '');
        return {
          warn,
          steps: [
            `Дано: f(x) = ${F.name}; x₀ = ${fmt(v.x0)}; h = ${fmt(v.h)}`,
            `f(x₀) = ${fmt(f0)}`,
            `f(x₀ + h) = f(${fmt(v.x0 + v.h)}) = ${fmt(f1)}`,
            `Δf = f(x₀ + h) − f(x₀) = ${fmt(f1)} − ${fmt(f0)} = ${fmt(df)}`,
            `Нахил січної: k = Δf / h = ${fmt(df)} / ${fmt(v.h)} = ${fmt(k)}`,
            `Похідна: ${F.dt}; f′(x₀) = ${fmt(d0)}`,
            `Відмінність нахилу січної від f′(x₀): |k − f′(x₀)| = ${fmt(Math.abs(k - d0))}`,
            `Рівняння дотичної: y = f(x₀) + f′(x₀)·(x − x₀) = ${fmt(f0)} + ${fmt(d0)}·(x − ${fmt(v.x0)})`
          ],
          result: `k = ${fmt(k)}; f′(x₀) = ${fmt(d0)}`
        };
      },
      assumptions: [
        'Функція має похідну в точці x₀ (границя різницевого відношення існує).',
        'Для sin x аргумент у радіанах.',
        'Похідні x², x³, sin x і eˣ взято з таблиці похідних джерела [2].'
      ],
      limits: [
        'Нахил січної дорівнює f′(x₀) лише в границі h → 0; при скінченному h це наближення.',
        'У точках зламу графіка (наприклад, |x| у нулі) похідної немає, у картці такі функції не розглядаються.',
        'Значення без одиниць: якщо x — час, а f — шлях, то f′ має одиницю «шлях / час».'
      ],
      mistakes: [
        'Підставляють h = 0 у різницеве відношення: виходить 0/0. Потрібна границя, а не підстановка.',
        'Плутають нахил січної (середня швидкість зміни) з нахилом дотичної (миттєва швидкість зміни).',
        'Для sin x беруть x у градусах: формула f′(x) = cos x справедлива лише для радіанів.',
        'Нахил на екрані оцінюють «на око», хоча масштаби осей різні: порівнюють числа, а не кути.'
      ],
      refs: [
        { name: 'Нахил січної', value: '(f(a + h) − f(a)) / h', src: 1 },
        { name: 'Нахил дотичної, похідна в точці a', value: 'границя нахилу січної при h → 0', src: 1 },
        { name: 'Похідні: (sin x)′ = cos x; (eˣ)′ = eˣ; (xⁿ)′ = n·xⁿ⁻¹', value: 'таблиця ключових рівнянь розділу 3', src: 2 }
      ]
    },
    quiz: [
      { q: 'Що геометрично означає f′(x₀)?',
        options: ['Значення функції в точці x₀', 'Нахил дотичної до графіка в точці x₀', 'Площу під графіком до точки x₀', 'Відстань між точками січної'], right: 1,
        why: 'За визначенням похідна в точці — нахил (кутовий коефіцієнт) дотичної до графіка [1].' },
      { q: 'Січну проведено через точки x₀ і x₀ + h. Що відбувається з нею, коли h прямує до нуля?',
        options: ['Вона стає горизонтальною', 'Вона віддаляється від графіка', 'Вона наближається до дотичної в точці x₀', 'Вона перестає перетинати графік'], right: 2,
        why: 'Нахил січної прямує до нахилу дотичної, тобто до f′(x₀) [1].' },
      { q: 'Для f(x) = x² знайдіть нахил січної при x₀ = 1 і h = 1.',
        options: ['2', '3', '4', '1'], right: 1,
        why: 'f(1) = 1, f(2) = 4, тому k = (4 − 1) / 1 = 3.' },
      { q: 'Для f(x) = x² чому дорівнює нахил дотичної в точці x₀ = 3?',
        options: ['3', '9', '6', '2'], right: 2,
        why: 'f′(x) = 2x, тому f′(3) = 6.' },
      { q: 'Чому в різницеве відношення не можна підставити h = 0?',
        options: ['Вийде ділення на нуль, тому беруть границю при h → 0', 'Тому що функція не визначена', 'Тому що похідна завжди дорівнює нулю', 'Підставляти можна, результат буде f′(x₀)'], right: 0,
        why: 'При h = 0 чисельник і знаменник дорівнюють нулю; похідну визначають як границю відношення при h → 0 [1].' }
    ],
    note: 'Спідометр показує миттєву швидкість: це нахил дотичної до графіка шляху в даний момент. Середня швидкість за якийсь проміжок — це нахил січної, і вона збігається з показом спідометра лише тоді, коли швидкість на проміжку не змінюється.',
    checked: '2026-12-17',
    sources: [{
      author: 'Gilbert Strang, Edwin “Jed” Herman et al.',
      title: 'Calculus Volume 1, розд. 3.1 «Defining the Derivative»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 3.1',
      url: 'https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative',
      accessed: '2026-12-17'
    }, {
      author: 'Gilbert Strang, Edwin “Jed” Herman et al.',
      title: 'Calculus Volume 1, розд. 3 «Key Equations» (таблиця ключових рівнянь)',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Key Equations, розд. 3',
      url: 'https://openstax.org/books/calculus-volume-1/pages/3-key-equations',
      accessed: '2026-12-17'
    }]
  });
})();
