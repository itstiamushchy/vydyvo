/* Картка fz-10-104. Модель: відкрита труба f = nv/(2L), закрита з одного кінця f = (2n−1)v/(4L); без кінцевої поправки. */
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
  const solve = (L, v, type, n) => { const h = type === 0 ? n : 2 * n - 1, lam = (type === 0 ? 2 : 4) * L / h; return { h, lam, f: v / lam }; };
  const steps = (L, v, type, n) => { const q = solve(L, v, type, n); return [
    type === 0 ? `λ = 2L/n = 2·${fmt(L)}/${fmt(n)} = ${sci(q.lam)} м` : `λ = 4L/(2n−1) = 4·${fmt(L)}/${q.h} = ${sci(q.lam)} м`,
    `f = v/λ = ${fmt(v)}/${sci(q.lam)} = ${sci(q.f)} Гц`]; };
  const answer = (L, v, type, n) => { const q = solve(L, v, type, n); return `λ = ${sci(q.lam)} м; f = ${sci(q.f)} Гц`; };

  VYDYVO.card({
    id: 'fz-10-104',
    title: 'Стоячі хвилі в трубах',
    level: 2,
    tags: ['стоячі хвилі', 'труба', 'гармоніки', 'резонанс', 'духові інструменти'],
    desc: 'Повітря в трубі коливається лише з певними частотами. Біля відкритого кінця — пучність зміщення, біля закритого — вузол. Тому труба, закрита з одного кінця, має тільки непарні гармоніки. Межі: без кінцевої поправки.',
    formula: '<math display="block"><mtable><mtr><mtd><msub><mi>f</mi><mtext>відкр</mtext></msub><mo>=</mo><mfrac><mrow><mi>n</mi><mi>v</mi></mrow><mrow><mn>2</mn><mi>L</mi></mrow></mfrac></mtd></mtr><mtr><mtd><msub><mi>f</mi><mtext>закр</mtext></msub><mo>=</mo><mfrac><mrow><mo>(</mo><mn>2</mn><mi>n</mi><mo>−</mo><mn>1</mn><mo>)</mo><mi>v</mi></mrow><mrow><mn>4</mn><mi>L</mi></mrow></mfrac></mtd></mtr></mtable></math>',
    vars: [['f', 'частота', 'Гц'], ['λ', 'довжина хвилі', 'м'], ['v', 'швидкість звуку', 'м/с'], ['L', 'довжина труби', 'м'], ['n', 'номер коливання: 1, 2, 3…', '']],
    params: [
      { key: 'L', label: 'Довжина труби L', unit: 'м', min: 0.25, max: 2, step: 0.05, def: 0.5 },
      { key: 'n', label: 'Номер n', unit: '', min: 1, max: 5, step: 1, def: 1 },
      { key: 'v', label: 'Швидкість звуку v', unit: 'м/с', min: 300, max: 360, step: 1, def: 343 },
      { key: 'ty', label: 'Труба: 1 відкрита, 2 закрита', unit: '', min: 1, max: 2, step: 1, def: 1 }
    ],
    anim: {
      view: [360, 340],
      setup(svg, lib) {
        const el = { d: [], n: [] };
        el.tube = ln(lib, svg, 'var(--text)', 3); el.end = ln(lib, svg, 'var(--text)', 6);
        for (let i = 0; i < 160; i++) el.d.push(dot(lib, svg, 2.5, '#2563eb'));
        for (let i = 0; i < 6; i++) el.n.push(ln(lib, svg, '#dc2626', 1.5, { strokeDasharray: '4 3' }));
        el.ax = ln(lib, svg, 'var(--text)', 3); el.a = ln(lib, svg, '#059669', 2); el.b = ln(lib, svg, '#059669', 2); el.w = ln(lib, svg, '#f59e0b', 2.5);
        cap(lib, svg, 'частинки повітря; пунктир — вузли зміщення', 8, 20); cap(lib, svg, 'амплітуда зміщення', 8, 162);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const type = p.ty - 1, q = solve(p.L, p.v, type, p.n), W = 80 + p.L * 130, x0 = (360 - W) / 2;
        const A = u => type === 0 ? Math.cos(p.n * Math.PI * u) : Math.sin(q.h * Math.PI * u / 2);
        const s = Math.sin(t * 4), amp = Math.min(10, W / (3 * Math.PI * q.h));
        el.tube.set([[x0, 40], [x0 + W, 40]]); el.ax.set([[x0, 130], [x0 + W, 130]]);
        el.end.set(type ? [[x0, 38], [x0, 132]] : [[x0, 40], [x0, 40]]);
        el.d.forEach((d, i) => { const u = (i % 32 + 0.5) / 32, row = Math.floor(i / 32); d.set(x0 + u * W + amp * A(u) * s, 52 + row * 17); });
        const nodes = []; for (let k = 0; k <= 6; k++) { const u = type === 0 ? (2 * k + 1) / (2 * p.n) : 2 * k / q.h; if (u <= 1) nodes.push(u); }
        el.n.forEach((n, i) => { n.el.style.display = i < nodes.length ? '' : 'none'; if (i < nodes.length) n.set([[x0 + nodes[i] * W, 40], [x0 + nodes[i] * W, 130]]); });
        const c = k => { const a = []; for (let i = 0; i <= 120; i++) { const u = i / 120; a.push([x0 + u * W, 210 - 34 * k * A(u)]); } return a; };
        el.a.set(c(1)); el.b.set(c(-1)); el.w.set(c(s));
        el.r1.set(8, 286, `λ = ${sci(+q.lam.toFixed(3))} м; f = ${fmt(+q.f.toFixed(1))} Гц`);
        el.r2.set(8, 312, type ? `закрита зліва; гармоніка №${q.h}` : `відкрита; гармоніка №${p.n}`);
      }
    },
    example: p => ({ given: `L = ${fmt(p.L)} м; v = ${fmt(p.v)} м/с; ${p.ty === 1 ? 'відкрита' : 'закрита з одного кінця'} труба; n = ${fmt(p.n)}`, steps: steps(p.L, p.v, p.ty - 1, p.n), answer: answer(p.L, p.v, p.ty - 1, p.n) }),
    apply: {
      inputs: [
        { key: 'type', label: 'Тип труби', options: ['відкрита з обох кінців', 'закрита з одного кінця'], def: 0 },
        { key: 'L', label: 'Довжина L', unit: 'м', min: 0.001, max: 1000, def: 0.5, from: 'L' },
        { key: 'v', label: 'Швидкість звуку v', unit: 'м/с', min: 1, max: 1e+5, def: 343, from: 'v' },
        { key: 'n', label: 'Номер n', unit: '', min: 1, max: 1000, step: 1, def: 1, from: 'n' }
      ],
      calc: v => ({ warn: '', steps: [`Дано: ${v.type === 0 ? 'відкрита' : 'закрита'} труба; L = ${fmt(v.L)} м; v = ${fmt(v.v)} м/с; n = ${fmt(v.n)}`, ...steps(v.L, v.v, v.type, v.n)], result: answer(v.L, v.v, v.type, v.n) }),
      assumptions: ['Відкрита труба: λ = 2L/n, f = nv/(2L); закрита: λ = 4L/n, f = nv/(4L) для непарних n — рівняння 17.13–17.16 [1]. Тут непарний номер записано як 2n − 1.', 'Швидкість звуку в повітрі при 20 °C — 343 м/с [2].'],
      limits: ['Кінцеву поправку не враховано.', 'Коливання в анімації сповільнені, зміщення перебільшено.'],
      mistakes: ['Шукають парні гармоніки в трубі, закритій з одного кінця.', 'Плутають вузли зміщення з вузлами тиску.'],
      refs: [{ name: 'Повітря, 20 °C', value: '343 м/с', src: 2 }]
    },
    quiz: [
      { q: 'Біля закритого кінця…', options: ['вузол зміщення', 'пучність зміщення'], right: 0, why: 'Повітря не може рухатися крізь стінку [1].' },
      { q: 'Основна частота відкритої труби порівняно із закритою тієї ж довжини…', options: ['удвічі вища', 'удвічі нижча'], right: 0, why: 'v/2L проти v/4L.' },
      { q: 'Трубу вкоротили. Звук…', options: ['вищий', 'нижчий'], right: 0, why: 'f ∝ 1/L.' },
      { q: 'Закрита труба має гармоніки…', options: ['лише непарні', 'усі'], right: 0, why: '[1].' },
      { q: 'L = 1 м, v = 340 м/с, відкрита труба, n = 1. f =', options: ['170 Гц', '340 Гц'], right: 0, why: '340/2.' }
    ],
    related: ['fz-10-002', 'fz-09-105'],
    checked: '2026-12-28',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 17.4 «Normal Modes of a Standing Sound Wave»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 17.13–17.16', url: 'https://openstax.org/books/university-physics-volume-1/pages/17-4-normal-modes-of-a-standing-sound-wave', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 17.2 «Speed of Sound»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Таблиця 17.1', url: 'https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound', accessed: '2026-12-27' }]
  });
})();
