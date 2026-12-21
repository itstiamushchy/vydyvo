/* Картка fz-09-001. Модель: гармонічна поперечна хвиля на натягнутій мотузці, y(x,t) = A·sin(kx − ωt), k = 2π/λ, ω = 2πf, біжить праворуч зі швидкістю v = λ·f; без згасання. */
(() => {
  const SX = 56, X0 = 12, YE = 130, SY = 400, NP = 24;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };

  VYDYVO.card({
    id: 'fz-09-001',
    title: 'Поперечна хвиля',
    level: 1,
    tags: ['хвиля', 'поперечна хвиля', 'довжина хвилі', 'період', 'швидкість хвилі'],
    desc: 'У поперечній хвилі частинки середовища коливаються перпендикулярно до напрямку поширення хвилі, а сам профіль хвилі біжить уздовж мотузки. ' +
          'Довжина хвилі λ — відстань між двома сусідніми однаковими точками профілю (наприклад, гребенями), період T — час одного коливання частинки, f = 1/T. ' +
          'Швидкість хвилі v = λ/T = λ·f; вона не дорівнює швидкості руху частинок. Модель: гармонічна хвиля без згасання, що біжить праворуч.',
    formula: '<math display="block"><mi>v</mi><mo>=</mo><mfrac><mi>λ</mi><mi>T</mi></mfrac><mo>=</mo><mi>λ</mi><mi>f</mi></math>' +
             '<math display="block"><mi>T</mi><mo>=</mo><mfrac><mn>1</mn><mi>f</mi></mfrac></math>',
    vars: [
      ['λ', 'довжина хвилі', 'м'],
      ['f', 'частота', 'Гц'],
      ['T', 'період, T = 1/f', 'с'],
      ['v', 'швидкість поширення хвилі', 'м/с'],
      ['A', 'амплітуда (найбільше зміщення частинки)', 'м']
    ],
    params: [
      { key: 'A', label: 'Амплітуда A', unit: 'м', min: 0.01, max: 0.1, step: 0.01, def: 0.06 },
      { key: 'lam', label: 'Довжина хвилі λ', unit: 'м', min: 0.5, max: 3, step: 0.25, def: 2 },
      { key: 'f', label: 'Частота f', unit: 'Гц', min: 0.2, max: 1.5, step: 0.1, def: 0.5 }
    ],
    anim: {
      view: [360, 330],
      setup(svg, lib) {
        const el = { lib, svg };
        el.eq = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1', strokeDasharray: '4 4' }); el.eq.set(8, YE, 352, YE);
        el.rope = st(lib.path(svg, ''), { fill: 'none', stroke: 'var(--accent)', strokeWidth: '3' });
        el.pt = Array.from({ length: NP }, () => st(lib.circle(svg, 3, ''), { fill: 'var(--muted)' }));
        el.hl = lib.circle(svg, 6, 'bob');
        el.trk = st(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '2' });
        el.lb = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '1.5' });
        el.lt = lib.text(svg, 'λ', 'label'); el.lt.el.style.fill = 'var(--text)';
        el.pl = lib.text(svg, 'частинка', 'label'); el.pl.el.style.fill = 'var(--text)';
        el.v = lib.arrow(svg, 'v', 'velocity');
        lib.text(svg, 'Вертикальний масштаб збільшено; час реальний', 'muted-label').set(8, 12);
        lib.text(svg, 'Напрямок хвилі', 'muted-label').set(246, 52);
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r = [0, 1, 2, 3].map(mk);
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, k = 2 * Math.PI / p.lam, w = 2 * Math.PI * p.f, v = p.lam * p.f;
        const Y = (x, tt) => YE - SY * p.A * Math.sin(k * x - w * tt), PX = x => X0 + SX * x;
        const pts = []; for (let i = 0; i <= 150; i++) { const x = 6 * i / 150; pts.push([PX(x), Y(x, t)]); }
        el.rope.set(pts);
        el.pt.forEach((c, i) => c.set(PX(0.125 + i * 0.25), Y(0.125 + i * 0.25, t)));
        const xh = 0.125 + 4 * 0.25, hx = PX(xh), hy = Y(xh, t);
        el.hl.set(hx, hy); el.trk.set(hx, YE - SY * p.A, hx, YE + SY * p.A); el.pl.set(hx + 8, YE + SY * p.A + 14, 'частинка');
        const x1 = (((Math.PI / 2 + w * t) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) / k, yc = YE - SY * p.A - 16;
        el.lb.set(PX(x1), yc, PX(x1 + p.lam), yc); el.lt.set(PX(x1 + p.lam / 2) - 4, yc - 5, 'λ');
        el.v.set(262, 34, 60, 0);
        for (const o of [el.trk, el.hl, el.pl]) svg.appendChild(o.el);
        el.r[0].set(8, 238, `λ = ${num(p.lam, 2)} м;  f = ${num(p.f, 1)} Гц;  A = ${num(p.A, 2)} м`);
        el.r[1].set(8, 256, `T = 1/f = ${num(1 / p.f, 2)} с`);
        el.r[2].set(8, 274, `v = λ·f = ${num(v, 2)} м/с`);
        el.r[3].set(8, 292, `за час T хвиля проходить λ = ${num(p.lam, 2)} м`);
      }
    },
    example: p => {
      const v = p.lam * p.f, T = 1 / p.f;
      return {
        given: `λ = ${fmt(p.lam)} м; f = ${fmt(p.f)} Гц; A = ${fmt(p.A)} м`,
        steps: [
          `Період: T = 1/f = 1/${fmt(p.f)} = ${fmt(T)} с`,
          `Швидкість хвилі: v = λ·f = ${fmt(p.lam)}·${fmt(p.f)} = ${fmt(v)} м/с`,
          `Перевірка: v = λ/T = ${fmt(p.lam)}/${fmt(T)} = ${fmt(p.lam / T)} м/с`
        ],
        answer: `v = ${fmt(v)} м/с; T = ${fmt(T)} с`
      };
    },
    apply: {
      inputs: [
        { key: 'f', label: 'Частота f', unit: 'Гц', min: 0.000001, max: 1000000000, def: 0.5, from: 'f' },
        { key: 'lam', label: 'Довжина хвилі λ', unit: 'м', min: 0.000001, max: 1000000, def: 2, from: 'lam' }
      ],
      calc: v => {
        const sp = v.lam * v.f, T = 1 / v.f;
        return {
          warn: '',
          steps: [
            `Дано: f = ${fmt(v.f)} Гц; λ = ${fmt(v.lam)} м`,
            `Період: T = 1/f = ${fmt(T)} с`,
            `Швидкість хвилі: v = λ·f = ${fmt(sp)} м/с`,
            `Перевірка: v = λ/T = ${fmt(v.lam / T)} м/с`
          ],
          result: `v = ${fmt(sp)} м/с; T = ${fmt(T)} с`
        };
      },
      assumptions: [
        'Швидкість, довжина хвилі, період і частота пов’язані: v = λ/T = λ·f [1].',
        'У поперечній хвилі збурення середовища перпендикулярне до напрямку поширення [1].',
        'Швидкість хвилі v — не швидкість руху частинок: частинки коливаються біля положення рівноваги [2].'
      ],
      limits: [
        'Формула v = λ·f пов’язує величини гармонічної хвилі; сама швидкість визначається властивостями середовища (для мотузки — силою натягу й масою одиниці довжини), а не вибором f або λ.',
        'При зміні частоти джерела в тому самому середовищі змінюється довжина хвилі, а швидкість залишається тією самою.',
        'Модель не враховує згасання й відбиття хвилі від кінців.',
        'Масштаб на сцені по вертикалі збільшено, реальна амплітуда значно менша за довжину хвилі.'
      ],
      mistakes: [
        'Вважають, що частинки мотузки біжать разом із хвилею: вони коливаються поперек напрямку хвилі.',
        'Плутають період і частоту: T = 1/f.',
        'Не переводять одиниці: довжина хвилі в метрах, частота в герцах.',
        'Беруть довжину хвилі як відстань між гребенем і западиною, а не між двома гребенями.'
      ],
      refs: [
        { name: 'Швидкість хвилі', value: 'v = λ/T = λf', src: 1 },
        { name: 'Частота', value: 'f = 1/T', src: 1 },
        { name: 'Хвильове число й кутова частота', value: 'k = 2π/λ, ω = 2π/T', src: 2 }
      ]
    },
    quiz: [
      { q: 'Хвиля має довжину 2 м і частоту 3 Гц. Яка її швидкість?',
        options: ['6 м/с', '1,5 м/с', '0,67 м/с', '5 м/с'], right: 0,
        why: 'v = λ·f = 2·3 = 6 м/с [1].' },
      { q: 'Чому дорівнює період хвилі з частотою 4 Гц?',
        options: ['0,25 с', '4 с', '0,4 с', '2,5 с'], right: 0,
        why: 'T = 1/f = 1/4 = 0,25 с.' },
      { q: 'Як рухаються частинки мотузки в поперечній хвилі?',
        options: ['Перпендикулярно до напрямку хвилі', 'Уздовж напрямку хвилі', 'Разом із хвилею з її швидкістю', 'Нерухомі'], right: 0,
        why: 'У поперечній хвилі збурення перпендикулярне до напрямку поширення [1].' },
      { q: 'v = 6 м/с, f = 2 Гц. Яка довжина хвилі?',
        options: ['3 м', '12 м', '0,33 м', '8 м'], right: 0,
        why: 'λ = v/f = 6/2 = 3 м.' },
      { q: 'Частоту джерела подвоїли, середовище те саме. Що з довжиною хвилі?',
        options: ['Зменшилась удвічі', 'Збільшилась удвічі', 'Не змінилась', 'Стала нульовою'], right: 0,
        why: 'Швидкість у середовищі та сама, тож λ = v/f зменшується вдвічі.' }
    ],
    note: 'За виміряними частотою та довжиною хвилі можна знайти швидкість її поширення: v = λ·f. Це застосовують для хвиль на воді, на струнах і в інших середовищах, де довжину хвилі легко виміряти.',
    related: ['fz-08-001', 'fz-09-002'],
    checked: '2026-12-20',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 16.1 «Traveling Waves»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 16.1, рівняння 16.1 (v = λ/T = λf); поперечні й поздовжні хвилі',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/16-1-traveling-waves',
      accessed: '2026-12-20'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 16.2 «Mathematics of Waves»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 16.2, k = 2π/λ (16.2), ω = 2π/T, v = ω/k, рівняння 16.4; швидкість частинки й швидкість хвилі',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/16-2-mathematics-of-waves',
      accessed: '2026-12-20'
    }]
  });
})();
