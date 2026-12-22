/* Картка fz-06-003. Модель: візок (матеріальна точка) масою m зі спокою з’їжджає похилою ділянкою гірки (кут α) з висоти h₁ до висоти h₂; тертя ковзання f = μ·m·g·cosα; опір повітря не враховано; g = 9,8 м/с². */
(() => {
  const G = 9.8, LP = 250, X0 = 24, YT = 36;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const rad = a => a * Math.PI / 180;
  // Δh = h1 − h2; втрати на тертя A = μ·m·g·cosα·s, s = Δh/sinα = μ·m·g·Δh/tgα
  const calc = (m, h1, h2, mu, al) => {
    const dh = h1 - h2, W = mu * m * G * dh / Math.tan(rad(al)), Ek = m * G * dh - W;
    return { dh, W, Ek, v: Ek > 0 ? Math.sqrt(2 * Ek / m) : 0, v0: dh > 0 ? Math.sqrt(2 * G * dh) : 0 };
  };

  VYDYVO.card({
    id: 'fz-06-003',
    title: 'Збереження енергії на гірці',
    level: 3,
    tags: ['енергія', 'закон збереження енергії', 'гірка', 'тертя', 'механічна енергія'],
    desc: 'Якщо неконсервативні сили (тертя, опір) не виконують роботи, повна механічна енергія E_к + E_п залишається сталою: під час спуску E_п переходить у E_к. ' +
          'Якщо діє тертя, механічна енергія зменшується на роботу сили тертя: A_тр = μ·m·g·cosα·s. ' +
          'Картка показує візок на похилій ділянці гірки та розподіл повної енергії між E_п, E_к і втратами (модель: матеріальна точка, μ стале, опір повітря не враховано, зі спокою; тертя враховує лише ковзання по схилу).',
    formula: '<math display="block"><mi>m</mi><mi>g</mi><msub><mi>h</mi><mn>1</mn></msub><mo>=</mo><mi>m</mi><mi>g</mi><msub><mi>h</mi><mn>2</mn></msub><mo>+</mo><mfrac><mrow><mi>m</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac><mo>+</mo><msub><mi>A</mi><mrow><mi>тр</mi></mrow></msub></math>' +
             '<math display="block"><msub><mi>A</mi><mrow><mi>тр</mi></mrow></msub><mo>=</mo><mi>μ</mi><mi>m</mi><mi>g</mi><mi>cos</mi><mi>α</mi><mo>·</mo><mi>s</mi><mo>,</mo><mspace width="1em"/><mi>s</mi><mo>=</mo><mfrac><mrow><msub><mi>h</mi><mn>1</mn></msub><mo>−</mo><msub><mi>h</mi><mn>2</mn></msub></mrow><mrow><mi>sin</mi><mi>α</mi></mrow></mfrac></math>',
    vars: [
      ['m', 'маса візка', 'кг'],
      ['h₁, h₂', 'початкова й поточна висота', 'м'],
      ['v', 'швидкість у точці h₂', 'м/с'],
      ['μ', 'коефіцієнт тертя ковзання', '—'],
      ['α', 'кут нахилу схилу', '°'],
      ['s', 'шлях по схилу', 'м'],
      ['A_тр', 'робота сили тертя (за модулем)', 'Дж']
    ],
    params: [
      { key: 'm', label: 'Маса m', unit: 'кг', min: 1, max: 50, step: 1, def: 2 },
      { key: 'h1', label: 'Початкова висота h₁', unit: 'м', min: 5, max: 30, step: 1, def: 10 },
      { key: 'h2', label: 'Висота точки h₂', unit: 'м', min: 0, max: 4, step: 0.5, def: 2 },
      { key: 'mu', label: 'Коефіцієнт тертя μ', unit: '', min: 0, max: 0.3, step: 0.05, def: 0.1 },
      { key: 'al', label: 'Кут схилу α', unit: '°', min: 20, max: 60, step: 5, def: 30 }
    ],
    anim: {
      view: [360, 368],
      setup(svg, lib) {
        const el = { lib, svg };
        el.slope = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '2.5' });
        el.ground = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' });
        el.lvl = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1' }); el.lvl.el.setAttribute('stroke-dasharray', '4 4');
        el.lvlT = lib.text(svg, 'h₂', 'muted-label');
        el.hT = lib.text(svg, 'h₁', 'muted-label');
        el.ball = lib.circle(svg, 8, 'bob');
        el.v = lib.arrow(svg, 'v', 'velocity');
        el.bp = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.6', stroke: 'none' });
        el.bk = st(lib.path(svg, ''), { fill: 'var(--v-force)', fillOpacity: '0.6', stroke: 'none' });
        el.bw = st(lib.path(svg, ''), { fill: 'var(--muted)', fillOpacity: '0.6', stroke: 'none' });
        const lg = (s, x, c) => { const q = lib.text(svg, s, 'muted-label'); q.el.style.fill = c; q.set(x, 266); };
        lg('E_п', 20, 'var(--accent)'); lg('E_к', 90, 'var(--v-force)'); lg('A_тр (втрати)', 160, 'var(--muted)');
        lib.text(svg, 'Довжина смуги = повна енергія m·g·h₁ (стала)', 'muted-label').set(20, 308);
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, a = rad(p.al), c = calc(p.m, p.h1, p.h2, p.mu, p.al);
        const tau = Math.min((t % 7) / 5, 1), f = tau * tau;
        const dx = Math.cos(a), dy = Math.sin(a), run = LP * dx, rise = LP * dy, yG = YT + rise;
        el.slope.set(X0, YT, X0 + run, yG);
        el.ground.set(X0, yG, X0 + run + 30, yG);
        const fe = c.dh / p.h1, ye = YT + fe * rise, xe = X0 + fe * run;
        el.lvl.set(X0 - 14, ye, xe + 24, ye);
        el.lvlT.set(xe + 28, ye + 4); el.hT.set(2, YT + 4);
        const sd = f * fe * LP, px = X0 + sd * dx, py = YT + sd * dy;
        el.ball.set(px + 8 * dy, py - 8 * dx);
        const h = p.h1 - f * c.dh, W = f * c.W, Ek = f * c.Ek, Ep = p.m * G * h, Etot = p.m * G * p.h1;
        const v = Math.sqrt(Math.max(2 * Ek / p.m, 0));
        el.v.set(px + 8 * dy, py - 8 * dx, 3 * v * dx * 0.9, 3 * v * dy * 0.9);
        const seg = (x0, w) => [[x0, 273], [x0 + w, 273], [x0 + w, 291], [x0, 291], [x0, 273]];
        const wp = 320 * Ep / Etot, wk = 320 * Ek / Etot, ww = 320 * W / Etot;
        el.bp.set(seg(20, wp)); el.bk.set(seg(20 + wp, wk)); el.bw.set(seg(20 + wp + wk, ww));
        svg.appendChild(el.ball.el); svg.appendChild(el.v.el);
        el.r1.set(8, 327, `h = ${num(h)} м;  v = ${num(v)} м/с`);
        el.r2.set(8, 345, `E_п = ${num(Ep, 0)} Дж;  E_к = ${num(Ek, 0)} Дж;  A_тр = ${num(W, 0)} Дж`);
        el.r3.set(8, 363, `E_п + E_к + A_тр = ${num(Ep + Ek + W, 0)} Дж  (m·g·h₁ = ${num(Etot, 0)} Дж)`);
      }
    },
    example: p => {
      const c = calc(p.m, p.h1, p.h2, p.mu, p.al), a = rad(p.al);
      return {
        given: `m = ${fmt(p.m)} кг; h₁ = ${fmt(p.h1)} м; h₂ = ${fmt(p.h2)} м; μ = ${fmt(p.mu)}; α = ${fmt(p.al)}°; g = 9,8 м/с²; старт зі спокою`,
        steps: [
          `Δh = h₁ − h₂ = ${fmt(c.dh)} м; шлях по схилу s = Δh/sinα = ${fmt(c.dh / Math.sin(a))} м`,
          `Втрати: A_тр = μ·m·g·cosα·s = ${fmt(c.W)} Дж`,
          `Енергія: m·g·Δh = A_тр + m·v²/2, звідси E_к = ${fmt(p.m * G * c.dh)} − ${fmt(c.W)} = ${fmt(c.Ek)} Дж`,
          `v = √(2·E_к/m) = ${fmt(c.v)} м/с (без тертя було б ${fmt(c.v0)} м/с)`
        ],
        answer: `v = ${fmt(c.v)} м/с; E_к = ${fmt(c.Ek)} Дж; A_тр = ${fmt(c.W)} Дж`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 1000000, def: 2, from: 'm' },
        { key: 'h1', label: 'Початкова висота h₁', unit: 'м', min: 0, max: 100000, def: 10, from: 'h1' },
        { key: 'h2', label: 'Кінцева висота h₂', unit: 'м', min: 0, max: 100000, def: 2, from: 'h2' },
        { key: 'mu', label: 'Коефіцієнт тертя μ', unit: '', min: 0, max: 5, def: 0.1, from: 'mu' },
        { key: 'al', label: 'Кут схилу α', unit: '°', min: 1, max: 89, def: 30, from: 'al' }
      ],
      calc: v => {
        const c = calc(v.m, v.h1, v.h2, v.mu, v.al), a = rad(v.al);
        let warn = '';
        if (v.h2 >= v.h1) warn = 'h₂ має бути меншою за h₁ — інакше тіло не спускається.';
        else if (c.Ek <= 0) warn = 'μ ≥ tgα: втрати на тертя не менші за виграш E_п — тіло не розганяється (v = 0).';
        return {
          warn,
          steps: [
            `Дано: m = ${fmt(v.m)} кг; h₁ = ${fmt(v.h1)} м; h₂ = ${fmt(v.h2)} м; μ = ${fmt(v.mu)}; α = ${fmt(v.al)}°; g = 9,8 м/с²`,
            `Шлях по схилу: s = (h₁ − h₂)/sinα = ${fmt(c.dh / Math.sin(a))} м`,
            `Втрати на тертя: A_тр = μ·m·g·cosα·s = ${fmt(c.W)} Дж`,
            `Кінетична енергія: E_к = m·g·(h₁ − h₂) − A_тр = ${fmt(Math.max(c.Ek, 0))} Дж`,
            `Швидкість: v = √(2·E_к/m) = ${fmt(c.v)} м/с; без тертя v = √(2·g·(h₁ − h₂)) = ${fmt(c.v0)} м/с`
          ],
          result: `v = ${fmt(c.v)} м/с; E_к = ${fmt(Math.max(c.Ek, 0))} Дж; A_тр = ${fmt(c.W)} Дж`
        };
      },
      assumptions: [
        'Механічна енергія зберігається, коли неконсервативні сили не виконують роботи; тоді K + U = const [1].',
        'Зміна механічної енергії дорівнює роботі неконсервативних сил: W_нк = Δ(K + U) [1].',
        'Сила тертя ковзання f = μ·N, на схилі N = m·g·cosα [2].'
      ],
      limits: [
        'Модель — пряма ділянка зі сталим кутом; для гірки з вигинами втрати на тертя залежать від форми траєкторії.',
        'Тіло вважається матеріальною точкою: обертання коліс і опір повітря не враховано.',
        'Якщо μ ≥ tgα, тіло зі спокою не розганяється (приймаємо те саме μ для спокою й руху).',
        'E_п = m·g·h діє при сталому g поблизу поверхні Землі.'
      ],
      mistakes: [
        'Додають роботу сили тертя до E_п, не змінюючи знак: тертя зменшує механічну енергію.',
        'Беруть N = m·g замість m·g·cosα на схилі [2].',
        'Вважають, що швидкість внизу залежить від маси: без тертя v = √(2gΔh), маса скорочується.',
        'Застосовують закон збереження механічної енергії, не перевіривши, що тертя й опір відсутні або малі [1].'
      ],
      refs: [
        { name: 'Зміна механічної енергії', value: 'W_нк = Δ(K + U)', src: 1 },
        { name: 'Збереження механічної енергії', value: '0 = W_нк = Δ(K + U)', src: 1 },
        { name: 'Сила тертя ковзання', value: 'f_k = μ_k·N', src: 2 }
      ]
    },
    quiz: [
      { q: 'Візок спускається зі спокою з висоти 10 м без тертя. Яка швидкість унизу (g = 9,8 м/с²)?',
        options: ['9,8 м/с', '14 м/с', '10 м/с', '196 м/с'], right: 1,
        why: 'm·g·h = m·v²/2, v = √(2·9,8·10) = 14 м/с; маса скорочується [1].' },
      { q: 'Масу візка збільшили вдвічі (тертя немає, висота та сама). Як зміниться швидкість унизу?',
        options: ['Зросте вдвічі', 'Зменшиться вдвічі', 'Не зміниться', 'Зросте в √2 раза'], right: 2,
        why: 'v = √(2gΔh) не залежить від маси [1].' },
      { q: 'Чи зберігається механічна енергія візка при русі з тертям?',
        options: ['Так, завжди', 'Ні, вона зменшується на роботу сили тертя', 'Так, але лише E_к', 'Ні, вона зростає'], right: 1,
        why: 'W_нк = Δ(K + U); робота тертя від’ємна, тому K + U зменшується [1].' },
      { q: 'α = 45° (tgα = 1), μ = 0,2. Яка частка зменшення E_п розсіюється як тертя?',
        options: ['2 %', '20 %', '45 %', '80 %'], right: 1,
        why: 'A_тр/(m·g·Δh) = μ·cosα·s/(m·g·Δh) = μ/tgα = 0,2, тобто 20 % [2].' },
      { q: 'Чому на схилі нормальна сила N менша за m·g?',
        options: ['Бо тіло рухається', 'Бо N = m·g·cosα, де α — кут схилу', 'Бо g на схилі менше', 'Бо тертя зменшує вагу'], right: 1,
        why: 'Складова ваги, перпендикулярна до схилу, дорівнює m·g·cosα [2].' }
    ],
    note: 'Без тертя швидкість унизу визначає лише різниця висот, а не форма гірки й не маса. З тертям втрати A_тр = μ·m·g·Δh/tgα: при тій самій різниці висот частка розсіяної енергії дорівнює μ/tgα, тому на положистішому схилі вона більша.',
    checked: '2026-12-21',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 8.3 «Conservation of Energy»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 8.3, рівняння 8.12–8.13, приклад 8.8',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/8-3-conservation-of-energy',
      accessed: '2026-12-21'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 6.2 «Friction»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 6.2, рівняння 6.2, приклад 6.11 «Downhill Skier»',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/6-2-friction',
      accessed: '2026-12-21'
    }]
  });
})();
