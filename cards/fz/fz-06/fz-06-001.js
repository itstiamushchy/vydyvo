/* Картка fz-06-001. Модель: візок тягнуть сталою силою F під кутом α до горизонту на шляху s; W = F·s·cosα; сила стала, рух рівномірний у візуалізації. */
(() => {
  const R = Math.PI / 180, TT = 5;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const GB = { x: 44, y: 150, w: 286, h: 90 };

  VYDYVO.card({
    id: 'fz-06-001',
    title: 'Механічна робота сили',
    level: 1,
    tags: ['енергія', 'робота', 'джоуль', 'потужність', 'кут'],
    desc: 'Робота сталої сили на прямолінійному переміщенні дорівнює добутку модуля сили, переміщення й косинуса кута між ними: A = F·s·cosα. ' +
          'Працює лише складова сили вздовж переміщення, F·cosα; при α = 90° робота нульова, при α > 90° — від’ємна. ' +
          'Робота дорівнює площі під графіком проєкції сили на переміщення від шляху, одиниця — джоуль (1 Дж = 1 Н·м); середня потужність P = A/t. ' +
          'Модель: стала сила, прямолінійний рух.',
    formula: '<math display="block"><mi>A</mi><mo>=</mo><mi>F</mi><mi>s</mi><mi>cos</mi><mi>α</mi><mo>,</mo><mspace width="1em"/><mi>P</mi><mo>=</mo><mfrac><mi>A</mi><mi>t</mi></mfrac></math>',
    vars: [
      ['F', 'модуль сили', 'Н'],
      ['s', 'переміщення', 'м'],
      ['α', 'кут між силою й переміщенням', '°'],
      ['A', 'робота сили', 'Дж'],
      ['P', 'середня потужність', 'Вт'],
      ['t', 'час виконання роботи', 'с']
    ],
    params: [
      { key: 'F',  label: 'Сила F', unit: 'Н', min: 1, max: 100, step: 1, def: 40 },
      { key: 's',  label: 'Переміщення s', unit: 'м', min: 1, max: 20, step: 1, def: 10 },
      { key: 'al', label: 'Кут α', unit: '°', min: 0, max: 85, step: 1, def: 30 }
    ],
    anim: {
      view: [360, 338],
      setup(svg, lib) {
        const el = { lib, svg, sig: '' };
        el.ground = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.ground.set(0, 112, 360, 112);
        el.cart = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.f = lib.arrow(svg, 'F', 'force'); el.fx = lib.arrow(svg, 'F cosα', 'velocity');
        lib.text(svg, 'F∥, Н', 'muted-label').set(6, GB.y - 8);
        lib.text(svg, 's, м', 'muted-label').set(GB.x + GB.w - 24, GB.y + GB.h + 28);
        el.area = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.3', stroke: 'none' });
        el.line = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3' });
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, a = p.al * R, Fp = p.F * Math.cos(a), tau = Math.min(t % (TT + 1), TT), sc = p.s * tau / TT;
        const ymax = Math.max(1, Math.ceil(Fp));
        const sig = [p.s, ymax].join('|');
        if (el.sig !== sig) {
          if (el.ax) el.ax.el.remove();
          el.ax = lib.axes(svg, GB, { xmin: 0, xmax: p.s, ymin: 0, ymax });
          el.sig = sig;
          for (const q of [el.area, el.line]) svg.appendChild(q.el);
        }
        const P = (x, y) => el.ax.toXY(x, y);
        el.area.set([P(0, 0), P(0, Fp), P(sc, Fp), P(sc, 0)]);
        el.line.set([P(0, Fp), P(p.s, Fp)]);
        const cx = 40 + 140 * sc / p.s;
        el.cart.set([[cx, 84], [cx + 50, 84], [cx + 50, 112], [cx, 112], [cx, 84]]);
        el.f.set(cx + 50, 90, 0.9 * p.F * Math.cos(a), -0.9 * p.F * Math.sin(a));
        el.fx.set(cx + 50, 104, 0.9 * Fp, 0);
        for (const q of [el.cart, el.f, el.fx]) svg.appendChild(q.el);
        el.r1.set(8, 288, `F∥ = F·cosα = ${num(Fp, 1)} Н;  s = ${num(sc, 1)} м`);
        el.r2.set(8, 306, `A = F·s·cosα = ${num(Fp * sc, 1)} Дж (площа під графіком)`);
        el.r3.set(8, 324, `повна робота на шляху ${num(p.s, 0)} м: ${num(Fp * p.s, 1)} Дж`);
      }
    },
    example: p => {
      const a = p.al * R, A = p.F * p.s * Math.cos(a), t = 5;
      return {
        given: `F = ${fmt(p.F)} Н; s = ${fmt(p.s)} м; α = ${fmt(p.al)}°; час t = ${t} с`,
        steps: [
          `Проєкція сили: F·cosα = ${fmt(p.F)}·${fmt(Math.cos(a))} = ${fmt(p.F * Math.cos(a))} Н`,
          `Робота: A = F·s·cosα = ${fmt(p.F * Math.cos(a))}·${fmt(p.s)} = ${fmt(A)} Дж`,
          `Середня потужність: P = A/t = ${fmt(A)}/${t} = ${fmt(A / t)} Вт`
        ],
        answer: `A = ${fmt(A)} Дж; P = ${fmt(A / t)} Вт`
      };
    },
    apply: {
      inputs: [
        { key: 'F', label: 'Сила F', unit: 'Н', min: 0, max: 1000000, def: 40, from: 'F' },
        { key: 's', label: 'Переміщення s', unit: 'м', min: 0, max: 1000000, def: 10, from: 's' },
        { key: 'al', label: 'Кут α між силою й переміщенням', unit: '°', min: 0, max: 180, def: 30, from: 'al' },
        { key: 't', label: 'Час виконання роботи t', unit: 'с', min: 0.001, max: 1000000, def: 5 }
      ],
      calc: v => {
        const A = v.F * v.s * Math.cos(v.al * R), P = A / v.t;
        return {
          warn: v.al > 90 ? 'α > 90°: сила гальмує рух, робота від’ємна.' : (v.al === 90 ? 'α = 90°: сила перпендикулярна до переміщення, робота нульова.' : ''),
          steps: [
            `Дано: F = ${fmt(v.F)} Н; s = ${fmt(v.s)} м; α = ${fmt(v.al)}°; t = ${fmt(v.t)} с`,
            `Робота: A = F·s·cosα = ${fmt(v.F)}·${fmt(v.s)}·${fmt(Math.cos(v.al * R))} = ${fmt(A)} Дж`,
            `Середня потужність: P = A/t = ${fmt(P)} Вт`
          ],
          result: `A = ${fmt(A)} Дж; P = ${fmt(P)} Вт`
        };
      },
      assumptions: [
        'Сила стала за модулем і напрямом, переміщення прямолінійне [1].',
        'α — кут між напрямом сили й напрямом переміщення.',
        'Потужність — середня за час t: P = A/t [2].'
      ],
      limits: [
        'Для змінної сили роботу знаходять як площу під графіком F∥(s) або інтегралом [1].',
        'Формула дає роботу однієї сили; повна робота — сума робіт усіх сил.',
        'Миттєва потужність P = F·v, а не A/t [2].'
      ],
      mistakes: [
        'Беруть sinα замість cosα: кут відлічують від переміщення, а не від вертикалі.',
        'Вважають, що сила, перпендикулярна до руху, виконує роботу: вона не виконує [1].',
        'Плутають джоулі (робота) й вати (потужність).',
        'Ігнорують знак роботи: гальмівна сила виконує від’ємну роботу [1].'
      ],
      refs: [
        { name: 'Робота сталої сили', value: 'W = F·d·cosθ', src: 1 },
        { name: 'Одиниця', value: '1 Дж = 1 Н·м', src: 1 },
        { name: 'Середня потужність', value: 'P = ΔW/Δt, 1 Вт = 1 Дж/с', src: 2 }
      ]
    },
    quiz: [
      { q: 'F = 40 Н, s = 10 м, α = 60°. Яка робота?',
        options: ['400 Дж', '200 Дж', '≈ 346 Дж', '0'], right: 1,
        why: 'A = 40·10·cos60° = 400·0,5 = 200 Дж [1].' },
      { q: 'Яка робота сили, перпендикулярної до переміщення (α = 90°)?',
        options: ['Максимальна', 'Нульова', 'Від’ємна', 'Дорівнює F·s'], right: 1,
        why: 'cos90° = 0; перпендикулярна сила роботи не виконує [1].' },
      { q: 'Яким є знак роботи сили тертя ковзання при русі тіла?',
        options: ['Додатний', 'Нульовий', 'Від’ємний', 'Залежить від маси'], right: 2,
        why: 'Сила тертя спрямована проти переміщення (α = 180°), cos180° = −1, робота від’ємна.' },
      { q: 'Робота 200 Дж виконана за 5 с. Яка середня потужність?',
        options: ['40 Вт', '1000 Вт', '195 Вт', '0,025 Вт'], right: 0,
        why: 'P = A/t = 200/5 = 40 Вт [2].' },
      { q: 'Чому дорівнює робота на графіку F∥(s)?',
        options: ['Нахилу графіка', 'Площі під графіком', 'Висоті графіка', 'Довжині графіка'], right: 1,
        why: 'Робота відповідає площі під кривою проєкції сили від переміщення [1].' }
    ],
    note: 'Заштрихована площа під графіком F∥(s) — це робота. Чим більший кут α, тим менша проєкція F·cosα і тим менша робота за тієї самої сили й шляху.',
    checked: '2026-12-19',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 7.1 «Work»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 7.1',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/7-1-work',
      accessed: '2026-12-19'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 7.4 «Power»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 7.4, рівняння 7.10, 7.12',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/7-4-power',
      accessed: '2026-12-19'
    }]
  });
})();
