/* Картка fz-06-003. Модель: тіло маси m без початкової швидкості ковзає з висоти h₁ прямою похилою площиною (кут α, коефіцієнт тертя ковзання μ); E_п = mgh, E_к = mv²/2, робота тертя W = μ·mg·cosα·s, s = Δh/sinα; g = 9,8 м/с². */
(() => {
  const G = 9.8, R = Math.PI / 180, TT = 5, LEN = 200, TX = 24, BY = 226, HB = 150;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const phys = (h1, h2, al, mu, m) => {
    const a = al * R, dh = h1 - h2, go = Math.tan(a) > mu + 1e-12, reach = dh >= 0;
    const s = reach ? dh / Math.sin(a) : 0, move = go && reach;
    const W = move ? mu * m * G * Math.cos(a) * s : 0, Ek = move ? m * G * dh - W : 0;
    return { a, dh, go, reach, s, W, Ek, v: Math.sqrt(2 * Ek / m), vfree: reach ? Math.sqrt(2 * G * dh) : 0, acc: go ? G * (Math.sin(a) - mu * Math.cos(a)) : 0, crit: Math.atan(mu) / R };
  };

  VYDYVO.card({
    id: 'fz-06-003',
    title: 'Збереження енергії на гірці',
    level: 3,
    tags: ['енергія', 'збереження енергії', 'гірка', 'тертя', 'швидкість', 'втрати енергії'],
    desc: 'Коли на тіло діють лише сила тяжіння й нормальна реакція, механічна енергія E = E_к + E_п стала: тіло, що спустилося на Δh, набуває швидкості v = √(2g·Δh) незалежно від маси й форми гірки. ' +
          'Тертя виконує від’ємну роботу, тому E_п перетворюється не лише на E_к, а й на Q — втрати на тертя: E_к = mgΔh − Q, а на прямому схилі Q = μ·mg·cosα·s, де s = Δh/sinα. ' +
          'Модель: пряма похила площина, тіло без початкової швидкості, μ стале, g = 9,8 м/с²; тіло ковзає, обертання не враховано.',
    formula: '<math display="block"><msub><mi>E</mi><mi>п1</mi></msub><mo>=</mo><msub><mi>E</mi><mi>п2</mi></msub><mo>+</mo><msub><mi>E</mi><mi>к2</mi></msub><mo>+</mo><mi>Q</mi></math><math display="block"><mi>Q</mi><mo>=</mo><mi>μ</mi><mi>m</mi><mi>g</mi><mi>cos</mi><mi>α</mi><mo>·</mo><mi>s</mi></math><math display="block"><mi>v</mi><mo>=</mo><msqrt><mrow><mn>2</mn><mi>g</mi><mi>Δh</mi><mo>(</mo><mn>1</mn><mo>−</mo><mfrac><mrow><mi>μ</mi></mrow><mrow><mi>tg</mi><mi>α</mi></mrow></mfrac><mo>)</mo></mrow></msqrt></math>',
    vars: [
      ['h₁', 'початкова висота', 'м'],
      ['h₂', 'висота розглянутої точки', 'м'],
      ['Δh', 'спуск, Δh = h₁ − h₂', 'м'],
      ['m', 'маса тіла', 'кг'],
      ['α', 'кут нахилу площини', '°'],
      ['μ', 'коефіцієнт тертя ковзання', '—'],
      ['s', 'шлях уздовж площини', 'м'],
      ['E_к', 'кінетична енергія в точці', 'Дж'],
      ['Q', 'втрати на тертя (робота сили тертя за модулем)', 'Дж'],
      ['v', 'швидкість у точці', 'м/с']
    ],
    params: [
      { key: 'h1', label: 'Початкова висота h₁', unit: 'м', min: 1, max: 20, step: 1, def: 10 },
      { key: 'h2', label: 'Висота точки h₂', unit: 'м', min: 0, max: 20, step: 1, def: 2 },
      { key: 'al', label: 'Кут α', unit: '°', min: 15, max: 60, step: 1, def: 30 },
      { key: 'mu', label: 'Коефіцієнт тертя μ', unit: '', min: 0, max: 0.5, step: 0.05, def: 0.1 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 1, max: 20, step: 1, def: 2 }
    ],
    anim: {
      view: [360, 356],
      setup(svg, lib) {
        const el = { lib, svg };
        el.ground = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.ground.set(8, BY, 352, BY);
        el.ramp = st(lib.path(svg, ''), { fill: 'var(--muted)', fillOpacity: '0.15', stroke: 'var(--muted)', strokeWidth: '2' });
        el.mark = lib.circle(svg, 4, 'bob'); el.mk = lib.text(svg, 'h₂', 'label'); el.mk.el.style.fill = 'var(--text)';
        el.cart = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.mg = lib.arrow(svg, 'mg', 'force'); el.n = lib.arrow(svg, 'N', 'force'); el.f = lib.arrow(svg, 'f', 'force'); el.v = lib.arrow(svg, 'v', 'velocity');
        el.bq = st(lib.path(svg, ''), { fill: 'var(--muted)', fillOpacity: '0.55', stroke: 'none' });
        el.bk = st(lib.path(svg, ''), { fill: 'var(--v-force)', fillOpacity: '0.6', stroke: 'none' });
        el.bp = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.6', stroke: 'none' });
        el.tq = lib.text(svg, 'Q', 'label'); el.tk = lib.text(svg, 'E_к', 'label'); el.tp = lib.text(svg, 'E_п', 'label');
        for (const q of [el.tq, el.tk, el.tp]) q.el.style.fill = 'var(--text)';
        lib.text(svg, 'Умовний масштаб часу; пряма ділянка', 'muted-label').set(8, 16);
        lib.text(svg, 'Висота стовпчика = mgh₁', 'muted-label').set(196, 64);
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk(); el.r4 = mk(); el.r5 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, h2 = Math.min(p.h2, p.h1), r = phys(p.h1, h2, p.al, p.mu, p.m), a = r.a, c = Math.cos(a), s = Math.sin(a);
        const u = [c, s], n = [s, -c], top = [TX, BY - LEN * s], X = f => 18 + f * (LEN - 36);
        const pt = f => [top[0] + X(f) * u[0], top[1] + X(f) * u[1]];
        el.ramp.set([top, [TX + LEN * c, BY], [TX, BY], top]);
        const f2 = (p.h1 - h2) / p.h1, M = pt(f2);
        el.mark.set(M[0] + 0 * n[0], M[1]); el.mk.set(M[0] + 8, M[1] - 8);
        const tau = Math.min(t % (TT + 1.2), TT) / TT, sm = r.go && r.reach ? r.s * tau * tau : 0;
        const fs = sm / (p.h1 / s), P = pt(fs), q = (w, h) => [P[0] + w * u[0] + h * n[0], P[1] + w * u[1] + h * n[1]];
        el.cart.set([q(-16, 0), q(16, 0), q(16, 20), q(-16, 20), q(-16, 0)]);
        const hn = p.h1 - sm * s, Q = r.go ? p.mu * p.m * G * c * sm : 0, Ep = p.m * G * hn, E0 = p.m * G * p.h1, Ek = Math.max(E0 - Ep - Q, 0), vn = Math.sqrt(2 * Ek / p.m);
        const C = q(0, 10), k = 0.25, N = p.m * G * c, fr = r.go ? p.mu * N : p.m * G * s;
        el.mg.set(C[0], C[1], 0, k * p.m * G);
        el.n.set(C[0], C[1], k * N * n[0], k * N * n[1]);
        el.f.set(C[0], C[1], -k * fr * u[0], -k * fr * u[1]);
        el.v.set(C[0], C[1], 3.5 * vn * u[0], 3.5 * vn * u[1]);
        for (const o of [el.mark, el.cart, el.mg, el.n, el.f, el.v]) svg.appendChild(o.el);
        const bar = (y0, y1) => [[250, y0], [290, y0], [290, y1], [250, y1], [250, y0]], sc = HB / E0;
        const y1 = BY - Ep * sc, y2 = y1 - Ek * sc, y3 = y2 - Q * sc;
        el.bp.set(bar(BY, y1)); el.bk.set(bar(y1, y2)); el.bq.set(bar(y2, y3));
        el.tp.set(296, (BY + y1) / 2 + 4); el.tk.set(296, (y1 + y2) / 2 + 4); el.tq.set(296, (y2 + y3) / 2 + 4);
        el.r1.set(8, 252, `h = ${num(hn)} м;  v = ${num(vn)} м/с`);
        el.r2.set(8, 270, `E_п = ${num(Ep)} Дж;  E_к = ${num(Ek)} Дж;  Q = ${num(Q)} Дж`);
        el.r3.set(8, 288, `E_п + E_к + Q = mgh₁ = ${num(E0)} Дж`);
        el.r4.set(8, 306, !r.reach ? 'h₂ > h₁: точка вище старту, тіло туди не потрапить' : `у точці h₂: v = ${num(r.v, 2)} м/с;  E_к = ${num(r.Ek)} Дж`);
        el.r5.set(8, 324, r.go ? `a = g(sinα − μcosα) = ${num(r.acc, 2)} м/с²` : `tgα ≤ μ (α_кр = ${num(r.crit)}°): тіло не рушає`);
      }
    },
    example: p => {
      const h2 = Math.min(p.h2, p.h1), r = phys(p.h1, h2, p.al, p.mu, p.m), c = Math.cos(r.a);
      const head = `h₁ = ${fmt(p.h1)} м; h₂ = ${fmt(h2)} м; α = ${fmt(p.al)}°; μ = ${fmt(p.mu)}; m = ${fmt(p.m)} кг; g = 9,8 м/с²`;
      if (!r.go) return { given: head, steps: [`tgα = ${fmt(Math.tan(r.a))} ≤ μ = ${fmt(p.mu)}: тертя спокою утримує тіло`], answer: 'тіло не рушає: v = 0; E_к = 0 Дж' };
      if (!r.reach) return { given: head, steps: ['h₂ > h₁: Δh < 0, тіло зі спокою не піднімається'], answer: 'точка недосяжна' };
      return {
        given: head,
        steps: [
          `Δh = h₁ − h₂ = ${fmt(r.dh)} м; шлях s = Δh / sinα = ${fmt(r.s)} м`,
          `Втрати на тертя: Q = μ·mg·cosα·s = ${fmt(p.mu)}·${fmt(p.m)}·9,8·${fmt(c)}·${fmt(r.s)} = ${fmt(r.W)} Дж`,
          `E_к = mgΔh − Q = ${fmt(p.m * G * r.dh)} − ${fmt(r.W)} = ${fmt(r.Ek)} Дж`,
          `v = √(2E_к / m) = ${fmt(r.v)} м/с; без тертя було б √(2gΔh) = ${fmt(r.vfree)} м/с`
        ],
        answer: `v = ${fmt(r.v)} м/с; E_к = ${fmt(r.Ek)} Дж; Q = ${fmt(r.W)} Дж`
      };
    },
    apply: {
      inputs: [
        { key: 'h1', label: 'Початкова висота h₁', unit: 'м', min: 0, max: 1000000, def: 10, from: 'h1' },
        { key: 'h2', label: 'Висота точки h₂', unit: 'м', min: 0, max: 1000000, def: 2, from: 'h2' },
        { key: 'al', label: 'Кут схилу α', unit: '°', min: 1, max: 89, def: 30, from: 'al' },
        { key: 'mu', label: 'Коефіцієнт тертя μ (0 — без тертя)', unit: '', min: 0, max: 5, def: 0.1, from: 'mu' },
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 1000000, def: 2, from: 'm' }
      ],
      calc: v => {
        const r = phys(v.h1, v.h2, v.al, v.mu, v.m), c = Math.cos(r.a);
        const head = `Дано: h₁ = ${fmt(v.h1)} м; h₂ = ${fmt(v.h2)} м; α = ${fmt(v.al)}°; μ = ${fmt(v.mu)}; m = ${fmt(v.m)} кг; g = 9,8 м/с²`;
        if (!r.reach) return { warn: 'h₂ вища за h₁: зі спокою тіло в цю точку не потрапить.', steps: [head], result: 'точка недосяжна' };
        if (!r.go) return { warn: 'tgα ≤ μ: тертя спокою утримує тіло, воно не рушає.', steps: [head, `tgα = ${fmt(Math.tan(r.a))}; критичний кут α_кр = arctg μ = ${fmt(r.crit)}°`], result: 'v = 0 м/с; E_к = 0 Дж' };
        return {
          warn: '',
          steps: [
            head,
            `Спуск: Δh = h₁ − h₂ = ${fmt(r.dh)} м; шлях уздовж площини s = Δh / sinα = ${fmt(r.s)} м`,
            `Запас енергії: mgΔh = ${fmt(v.m * G * r.dh)} Дж`,
            `Втрати на тертя: Q = μ·mg·cosα·s = ${fmt(r.W)} Дж`,
            `Кінетична енергія в точці: E_к = mgΔh − Q = ${fmt(r.Ek)} Дж`,
            `Швидкість: v = √(2E_к / m) = ${fmt(r.v)} м/с`,
            `Для порівняння, без тертя: v = √(2gΔh) = ${fmt(r.vfree)} м/с`
          ],
          result: `v = ${fmt(r.v)} м/с; E_к = ${fmt(r.Ek)} Дж; Q = ${fmt(r.W)} Дж`
        };
      },
      assumptions: [
        'Якщо немає тертя й інших непотенціальних сил, механічна енергія E = K + U стала [1].',
        'Якщо працює сила тертя, зміна повної механічної енергії дорівнює роботі цієї сили: W_нк = ΔE [1].',
        'Сила тертя ковзання f = μ·N, на похилій площині N = mg·cosα [2].',
        'Вираз Q = μ·mg·cosα·Δh/sinα — виведення в межах моделі прямого схилу зі сталим μ.',
        'g = 9,8 м/с².'
      ],
      limits: [
        'Для μ = 0 швидкість залежить лише від Δh і не залежить від форми гірки; для μ > 0 втрати залежать від форми шляху, тому формула Q справджується тільки для прямого схилу.',
        'Тіло ковзає без обертання: для коліс і кулі, що котиться, частина енергії йде на обертання, тож швидкість буде меншою.',
        'Значення μ залежить від матеріалів і стану поверхонь; його треба брати для конкретного випадку.',
        'Опір повітря не враховано.'
      ],
      mistakes: [
        'Додають масу у вираз швидкості: у v = √(2gΔh) маса скорочується.',
        'Беруть для Δh довжину схилу замість різниці висот.',
        'Рахують втрати на тертя як μ·mg·s без cosα: нормальна реакція на схилі менша за mg [2].',
        'Не перевіряють умову tgα > μ: за її порушення тіло не почне рухатися.'
      ],
      refs: [
        { name: 'Повна механічна енергія', value: 'E = K + U', src: 1 },
        { name: 'Робота непотенціальних сил', value: 'W_нк = ΔE', src: 1 },
        { name: 'Тертя ковзання', value: 'f_k = μ_k·N', src: 2 },
        { name: 'Нормальна реакція на схилі', value: 'N = mg·cosθ', src: 2 }
      ]
    },
    quiz: [
      { q: 'Без тертя тіло спустилося на 5 м (g = 9,8 м/с²). Яка швидкість унизу?',
        options: ['≈ 9,9 м/с', '≈ 4,9 м/с', '≈ 7,0 м/с', '49 м/с'], right: 0,
        why: 'v = √(2gΔh) = √(2·9,8·5) = √98 ≈ 9,9 м/с [1].' },
      { q: 'Чи залежить швидкість унизу гладкої гірки від маси тіла?',
        options: ['Так, важче тіло швидше', 'Так, легше тіло швидше', 'Ні, маса скорочується', 'Залежить від кольору гірки'], right: 2,
        why: 'mgΔh = mv²/2: маса m скорочується, тож v = √(2gΔh).' },
      { q: 'm = 2 кг, спуск Δh = 6 м, тертя немає. Яка E_к унизу?',
        options: ['≈ 117,6 Дж', '≈ 58,8 Дж', '12 Дж', '≈ 235,2 Дж'], right: 0,
        why: 'E_к = mgΔh = 2·9,8·6 = 117,6 Дж.' },
      { q: 'Той самий спуск по схилу 30° із μ = 0,2. Яка E_к унизу?',
        options: ['≈ 76,9 Дж', '≈ 117,6 Дж', '≈ 40,7 Дж', '≈ 157,6 Дж'], right: 0,
        why: 's = 6/sin30° = 12 м; Q = 0,2·2·9,8·cos30°·12 ≈ 40,7 Дж; E_к = 117,6 − 40,7 ≈ 76,9 Дж [1, 2].' },
      { q: 'α = 30° (tg30° ≈ 0,577), μ = 0,6. Чи рушить тіло зі спокою?',
        options: ['Так, рівноприскорено', 'Так, але повільно', 'Ні, tgα < μ', 'Залежить від маси'], right: 2,
        why: 'Рух починається, якщо tgα > μ; тут 0,577 < 0,6 [2].' }
    ],
    note: 'На прямому схилі швидкість внизу v = √(2gΔh·(1 − μ/tgα)): що крутіший схил, то менша частка енергії забирає тертя. Якщо μ наближається до tgα, швидкість унизу прямує до нуля. Цей метод швидше за другий закон Ньютона, коли потрібна лише швидкість у точці, а не час руху.',
    related: ['fz-06-002', 'fz-05-004', 'fz-05-002'],
    checked: '2026-12-20',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 8.3 «Conservation of Energy»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 8.3, E = K + U; рівняння 8.12–8.13 (W_nc = ΔE)',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/8-3-conservation-of-energy',
      accessed: '2026-12-20'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 6.2 «Friction»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 6.2, рівняння 6.1–6.2, приклад 6.11 «Downhill Skier»',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/6-2-friction',
      accessed: '2026-12-20'
    }]
  });
})();
