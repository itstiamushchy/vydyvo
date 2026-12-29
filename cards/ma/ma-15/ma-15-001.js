/* Картка ma-15-001. Модель: прямокутний трикутник з катетами a, b і гіпотенузою c. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-15-001',
    title: 'Теорема Піфагора',
    level: 1,
    tags: ['теорема Піфагора', 'прямокутний трикутник', 'гіпотенуза', 'катет'],
    desc: 'У прямокутному трикутнику квадрат гіпотенузи дорівнює сумі квадратів катетів. На сцені той самий великий квадрат зі стороною a + b заповнюють чотири однакові трикутники: в одному положенні вільними лишаються квадрати a² і b², в іншому — квадрат c². Теорема справедлива лише для прямокутних трикутників на площині.',
    formula: '<math display="block"><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup><mo>=</mo><msup><mi>c</mi><mn>2</mn></msup></math>',
    vars: [['a', 'перший катет', 'см'], ['b', 'другий катет', 'см'], ['c', 'гіпотенуза', 'см']],
    params: [
      { key: 'a', label: 'Катет a, см', unit: '', min: 1, max: 8, step: 0.5, def: 3 },
      { key: 'b', label: 'Катет b, см', unit: '', min: 1, max: 8, step: 0.5, def: 4 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.big = poly(svg, lib, 'var(--text)');
        el.t = [0, 1, 2, 3].map(() => poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)'));
        el.la = lib.text(svg, '', 'label'); paint(el.la, { fill: 'var(--text)', fontSize: '13px' });
        el.lb = lib.text(svg, '', 'label'); paint(el.lb, { fill: 'var(--text)', fontSize: '13px' });
        el.lc = lib.text(svg, '', 'label'); paint(el.lc, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const a = p.a, b = p.b, s = a + b, c = Math.hypot(a, b);
        const T = fit([[0, 0], [s, s]], 60, 8, 240, 234);
        el.big.pts([[0, 0], [s, 0], [s, s], [0, s]].map(T));
        const u = t % 8, k = u < 2 ? 0 : u < 4 ? (u - 2) / 2 : u < 6 ? 1 : (8 - u) / 2;
        const tri = [[[[0, 0], [a, 0], [0, b]], [0, 0]], [[[s, 0], [s, a], [a, 0]], [0, b]], [[[s, s], [b, s], [s, a]], [-b, -a]], [[[0, s], [0, b], [b, s]], [a, 0]]];
        tri.forEach(([v, d], i) => el.t[i].pts(v.map(([x, y]) => T([x + d[0] * (1 - k), y + d[1] * (1 - k)]))));
        const put = (l, x, y, str) => { const q = T([x, y]); l.set(q[0] - 8, q[1] + 4, str); };
        el.la.el.style.display = el.lb.el.style.display = k === 0 ? '' : 'none'; el.lc.el.style.display = k === 1 ? '' : 'none';
        put(el.la, a / 2, b + a / 2, 'a²'); put(el.lb, a + b / 2, b / 2, 'b²'); put(el.lc, s / 2, s / 2, 'c²');
        el.r1.put(`a = ${fmt(a)} см;  b = ${fmt(b)} см;  c = ${fmt(c)} см`);
        el.r2.put(`a² + b² = ${fmt(a * a)} + ${fmt(b * b)} = ${fmt(a * a + b * b)}`);
        el.r3.put(`c² = ${fmt(c * c)}`);
      }
    },
    example: p => { const c = Math.hypot(p.a, p.b); return { given: `a = ${fmt(p.a)} см; b = ${fmt(p.b)} см`,
      steps: [`c² = a² + b² = ${fmt(p.a * p.a)} + ${fmt(p.b * p.b)} = ${fmt(c * c)}`, `c = √${fmt(c * c)} = ${fmt(c)} см`], answer: `c = ${fmt(c)} см` }; },
    apply: {
      inputs: [
        { key: 'mode', label: 'Шукаємо', options: ['гіпотенузу c', 'катет b'], def: 0 },
        { key: 'a', label: 'Катет a', unit: 'см', min: 0.001, max: 1000000, def: 3, from: 'a' },
        { key: 'b', label: 'Катет b', unit: 'см', min: 0.001, max: 1000000, def: 4, from: 'b', when: { mode: 0 } },
        { key: 'c', label: 'Гіпотенуза c', unit: 'см', min: 0.001, max: 1000000, def: 5, when: { mode: 1 } }
      ],
      calc: v => {
        if (v.mode === 1 && v.c <= v.a) return { steps: ['Гіпотенуза має бути довшою за катет.'], result: 'Перевірте дані', warn: 'c ≤ a: такого трикутника немає.' };
        const b = v.mode === 0 ? v.b : Math.sqrt(v.c * v.c - v.a * v.a), c = v.mode === 0 ? Math.hypot(v.a, v.b) : v.c;
        return { steps: [v.mode === 0 ? `Дано: a = ${fmt(v.a)} см; b = ${fmt(b)} см` : `Дано: a = ${fmt(v.a)} см; c = ${fmt(c)} см`,
          v.mode === 0 ? `c = √(a² + b²) = ${fmt(c)} см` : `b = √(c² − a²) = ${fmt(b)} см`, `Перевірка: a² + b² = ${fmt(v.a * v.a + b * b)}; c² = ${fmt(c * c)}`],
          result: v.mode === 0 ? `c = ${fmt(c)} см` : `b = ${fmt(b)} см` };
      },
      assumptions: ['Трикутник прямокутний.', 'Геометрія площинна.', 'a і b в однакових одиницях.'],
      limits: ['Для непрямокутних трикутників потрібна теорема косинусів.', 'На сфері теорема не виконується.', 'Результат округлено.'],
      mistakes: ['Додають катети: c = a + b.', 'Забувають добути корінь.', 'Беруть катет за гіпотенузу.', 'Підставляють різні одиниці.'],
      refs: [{ name: 'Теорема Піфагора', value: 'a² + b² = c²', src: 1 }]
    },
    quiz: [
      { q: 'a = 6, b = 8. c = ?', options: ['14', '10', '100', '48'], right: 1, why: '√(36 + 64) = 10.' },
      { q: 'c = 13, a = 5. b = ?', options: ['8', '18', '12', '144'], right: 2, why: '√(169 − 25) = 12.' },
      { q: 'Де лежить гіпотенуза?', options: ['Навпроти прямого кута', 'Біля прямого кута', 'Навпроти найменшого кута', 'Це будь-яка сторона'], right: 0, why: 'Гіпотенуза — сторона навпроти кута 90°.' },
      { q: 'Чи прямокутний трикутник 2, 3, 4?', options: ['Так', 'Лише рівнобедрений', 'Неможливо визначити', 'Ні'], right: 3, why: '4 + 9 = 13, а не 16.' },
      { q: 'Для яких трикутників теорема вірна?', options: ['Для всіх', 'Для прямокутних', 'Для гострокутних', 'Для рівносторонніх'], right: 1, why: 'Лише для прямокутних.' }
    ],
    note: 'Щоб перевірити прямий кут на ділянці, відкладають 3 м і 4 м: діагональ має бути 5 м.',
    related: ['ma-15-004'],
    checked: '2026-12-28',
    sources: [{ author: 'Donna Kirk', title: 'OpenStax. Contemporary Mathematics, 10.8 «Right Triangle Trigonometry»', url: 'https://openstax.org/books/contemporary-mathematics/pages/10-8-right-triangle-trigonometry', accessed: '2026-12-28' }]
  });
})();
