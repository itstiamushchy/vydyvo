/* Картка fz-16-102. Модель: котушка й зона однорідного поля магніта рухаються одна відносно одної; Φ = B·l·x, ε = NBlv. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const L = 0.25, SLOW = 0.05;
  const calc = (v, N, B) => ({ dF: B * L * L, dt: L / v, e: N * B * L * v });
  const state = (t, v) => { const d = L / v / SLOW, pause = 0.8, T = 2 * d + 2 * pause, u = t % T;
    if (u < d) return { x: u / d, s: 1, u, T, d, pause };
    if (u < d + pause) return { x: 1, s: 0, u, T, d, pause };
    if (u < 2 * d + pause) return { x: 1 - (u - d - pause) / d, s: -1, u, T, d, pause };
    return { x: 0, s: 0, u, T, d, pause }; };

  VYDYVO.card({
    id: 'fz-16-102',
    title: 'Закон Фарадея (за планом)',
    level: 3,
    tags: ['закон Фарадея', 'ЕРС індукції', 'котушка', 'гальванометр', 'індукція'],
    desc: 'ЕРС індукції в котушці дорівнює швидкості зміни потокозчеплення, взятій зі знаком мінус. ' +
          'На картці магніт входить у котушку й виходить з неї, а стрілка й графік показують ЕРС.',
    formula: '<math display="block"><mi>ε</mi><mo>=</mo><mo>−</mo><mi>N</mi><mfrac><mrow><mi>d</mi><mi>Φ</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></math>',
    vars: [['ε', 'ЕРС індукції', 'В'], ['N', 'кількість витків', '—'], ['Φ', 'магнітний потік крізь виток', 'Вб'], ['t', 'час', 'с']],
    params: [
      { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 3, max: 8, step: 0.5, def: 3 },
      { key: 'N', label: 'Витків N', unit: '', min: 50, max: 1000, step: 50, def: 200 },
      { key: 'B', label: 'Індукція B', unit: 'Тл', min: 0.05, max: 0.75, step: 0.05, def: 0.5 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = {};
        el.coil = [];
        for (let i = 0; i < 7; i++) el.coil.push(st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '3' }));
        el.mag = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2', fill: 'var(--accent)', fillOpacity: '0.35' });
        el.magN = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2', fill: 'var(--v-force)', fillOpacity: '0.35' });
        el.sT = info(lib, svg); el.nT = info(lib, svg);
        el.magT = info(lib, svg);
        el.dial = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2' });
        el.need = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '3' });
        el.ax = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '1', opacity: '0.5' });
        el.gr = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2.5' });
        el.dot = lib.circle(svg, 4, ''); el.dot.el.style.fill = 'var(--text)';
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.v, p.N, p.B), q = state(t, p.v), emf = -q.s * c.e;
        el.coil.forEach((k, i) => { const x = 170 + i * 14, pts = [];
          for (let a = 0; a <= 24; a++) pts.push([x + 9 * Math.cos(a * Math.PI / 12), 60 + 42 * Math.sin(a * Math.PI / 12)]);
          k.set(pts); });
        const mx = 70 + q.x * 98;
        el.mag.set([[mx, 38], [mx + 49, 38], [mx + 49, 82], [mx, 82], [mx, 38]]);
        el.magN.set([[mx + 49, 38], [mx + 98, 38], [mx + 98, 82], [mx + 49, 82], [mx + 49, 38]]);
        el.sT.set(mx + 20, 65, 'S'); el.nT.set(mx + 68, 65, 'N');
        el.magT.set(mx + 4, 12, 'магніт');
        const arc = []; for (let a = 200; a <= 340; a += 10) arc.push([60 + 45 * Math.cos(a * Math.PI / 180), 175 + 45 * Math.sin(a * Math.PI / 180)]);
        el.dial.set(arc);
        const k = Math.sign(emf) * Math.sqrt(Math.abs(emf) / 1500), a = (270 + 70 * k) * Math.PI / 180;
        el.need.set(60, 175, 60 + 42 * Math.cos(a), 175 + 42 * Math.sin(a));
        const X = u => 130 + 215 * u / q.T, Y = s => 165 - 35 * s;
        el.ax.set([[130, 120], [130, 210], [130, 165], [345, 165]]);
        const d = q.d, ps = q.pause;
        el.gr.set([[X(0), Y(-1)], [X(d), Y(-1)], [X(d), Y(0)], [X(d + ps), Y(0)], [X(d + ps), Y(1)], [X(2 * d + ps), Y(1)], [X(2 * d + ps), Y(0)], [X(q.T), Y(0)]]);
        el.dot.set(X(q.u), Y(-q.s));
        el.r1.set(8, 250, `ε = ${sci(emf)} В (|ε| = NBlv = ${sci(c.e)} В)`);
        el.r2.set(8, 270, 'рух показано сповільненим у 20 разів');
      }
    },
    example: p => { const c = calc(p.v, p.N, p.B);
      return { given: `v = ${fmt(p.v)} м/с; N = ${fmt(p.N)}; B = ${fmt(p.B)} Тл; l = 0,25 м`,
        steps: [`ΔΦ = B·l² = ${sci(c.dF)} Вб`, `Δt = l/v = ${sci(c.dt)} с`, `|ε| = N·ΔΦ/Δt = ${sci(c.e)} В`], answer: `|ε| = ${sci(c.e)} В` }; },
    apply: {
      inputs: [
        { key: 'F', label: 'Зміна потоку ΔΦ', unit: 'Вб', min: 0, max: 1000, def: 0.03125 },
        { key: 'T', label: 'Час Δt', unit: 'с', min: 0.000001, max: 1000000, def: 0.08333 },
        { key: 'N', label: 'Витків N', unit: '', min: 1, max: 1000000, def: 200, from: 'N' }
      ],
      calc: v => { const e = v.N * v.F / v.T;
        return { warn: '', steps: [`Дано: ΔΦ = ${sci(v.F)} Вб; Δt = ${sci(v.T)} с; N = ${fmt(v.N)}`, `|ε| = N·ΔΦ/Δt = ${sci(e)} В`], result: `Середня ЕРС |ε| = ${sci(e)} В` }; },
      assumptions: [
        'Закон ε = −N dΦ/dt [1].',
        'Котушка квадратна зі стороною l = 0,25 м; типові N = 200 [1].',
        'Магніт замінено зоною однорідного поля тієї ж ширини: Φ = B·l·x [2]; рух витка відносно межі однорідного поля за задачею 38 [3].',
        'Межі N: 50 (задача 24) … 1000 (задача 40) [3].',
        'Значення B: 0,05 (задача 56), 0,50 (задача 24), 0,75 Тл (задача 57) [3].',
        'Значення v: 3 (задача 45), 5 (задача 46), 8 м/с (задача 42). У задачах це швидкість стрижня, тут вона взята для магніта [3].'
      ],
      limits: ['Поле реального магніта неоднорідне, тому графік ЕРС має інший вигляд.', 'Уповільнення та паузи між входом і виходом — лише для показу.', 'Знак ЕРС залежить від вибраного напряму обходу контуру.'],
      mistakes: ['Вважають, що ЕРС є, поки потік великий; вона є лише під час зміни потоку.', 'Забувають помножити на кількість витків.'],
      refs: [{ name: 'Сторона квадратної котушки', value: '0,25 м', src: 1 }]
    },
    quiz: [
      { q: 'Магніт нерухомий усередині котушки. ЕРС…', options: ['максимальна', 'дорівнює нулю', 'від’ємна'], right: 1, why: 'Потік не змінюється [1].' },
      { q: 'Швидкість руху подвоїли. |ε|…', options: ['зросла вдвічі', 'не змінилась', 'зменшилась вдвічі'], right: 0, why: 'Той самий ΔΦ за вдвічі менший час [1].' },
      { q: 'N = 100, ΔΦ = 0,02 Вб, Δt = 0,1 с. |ε| = ?', options: ['2 В', '20 В', '200 В'], right: 1, why: '100·0,02/0,1 = 20.' },
      { q: 'Знак мінус у законі відображає…', options: ['правило Ленца', 'опір котушки', 'втрати тепла'], right: 0, why: 'ЕРС протидіє зміні потоку [1].' },
      { q: 'Одиниця ЕРС…', options: ['Вебер', 'Вольт', 'Тесла'], right: 1, why: 'Вб/с = В.' }
    ],
    note: 'Збільште швидкість: імпульс ЕРС стає вищим і коротшим.',
    related: ['fz-16-002'],
    checked: '2026-12-25',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 13.1 «Faraday’s Law»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 13.1, рівняння 13.3; приклад 13.1', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law', accessed: '2026-12-25' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 13.3 «Motional Emf»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 13.3, рис. 13.12', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-3-motional-emf', accessed: '2026-12-25' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 13 «Problems»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Задачі 24, 38, 40, 42, 43, 45, 46, 56, 57', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-problems', accessed: '2026-12-25' }]
  });
})();
