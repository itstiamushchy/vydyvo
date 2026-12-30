/* Картка tm-09-002. Вісь нерухома, тіло тверде; значення ω та ε відповідають показаній миті. Додатний напрям — проти годинникової стрілки. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  /* показ: рух від 0 до T, потім пауза 1,5 с */
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const solve = (r, w, e) => {
    const v = Math.abs(w) * r, at = Math.abs(e) * r, an = w * w * r;
    return { v, at, an, a: Math.hypot(at, an) };
  };
  VYDYVO.card({
    id: 'tm-09-002',
    title: 'Швидкість і прискорення точки обертового тіла',
    level: 2,
    tags: ['обертання твердого тіла', 'лінійна швидкість', 'доцентрове прискорення', 'кінематика'],
    desc: 'Кожна точка тіла, що обертається навколо нерухомої осі, рухається по колу. ' +
          'Її швидкість і обидві складові прискорення пропорційні відстані до осі. ' +
          'Швидкість і дотичне прискорення напрямлені по дотичній, нормальне — до осі.',
    formula: '<math display="block"><mi>v</mi><mo>=</mo><mi>ω</mi><mi>r</mi><mo>,</mo><mspace width="0.6em"/><msub><mi>a</mi><mi>τ</mi></msub><mo>=</mo><mi>ε</mi><mi>r</mi><mo>,</mo><mspace width="0.6em"/><msub><mi>a</mi><mi>n</mi></msub><mo>=</mo><msup><mi>ω</mi><mn>2</mn></msup><mi>r</mi></math>',
    vars: [['v', 'швидкість точки', 'м/с'], ['a_τ, a_n, a', 'дотичне, нормальне та повне прискорення', 'м/с²'], ['r', 'відстань від осі', 'м'], ['ω', 'кутова швидкість', 'рад/с'], ['ε', 'кутове прискорення', 'рад/с²']],
    params: [
      { key: 'r', label: 'Радіус r', unit: 'м', min: 0.1, max: 1, step: 0.1, def: 0.8 },
      { key: 'w', label: 'Кутова швидкість ω', unit: 'рад/с', min: -6, max: 6, step: 0.5, def: 3 },
      { key: 'e', label: 'Кутове прискорення ε', unit: 'рад/с²', min: -6, max: 6, step: 0.5, def: 5 }
    ],
    anim: {
      view: [360, 390],
      setup(svg, lib) {
        const el = {};
        el.disk = lib.circle(svg, 135, ''); el.disk.el.style.fill = 'var(--line)'; el.disk.el.style.opacity = '0.45'; el.disk.el.style.stroke = 'var(--text)';
        el.orb = stroke(lib.path(svg, ''), 'var(--muted)', '1.5', '5 4');
        el.rad = stroke(lib.line(svg, ''), 'var(--text)', '2'); el.O = lib.circle(svg, 5, 'bob');
        el.v = lib.arrow(svg, '', 'velocity'); el.at = lib.arrow(svg, '', 'force'); el.an = lib.arrow(svg, '', 'force'); el.a = lib.arrow(svg, '', 'force');
        el.tv = label(lib, svg, 0); el.tat = label(lib, svg, 0); el.tan = label(lib, svg, 0); el.ta = tag(lib, svg);
        el.P = lib.circle(svg, 6, 'bob');
        el.r1 = label(lib, svg, 342); el.r2 = label(lib, svg, 360); el.r3 = label(lib, svg, 378);
        lib.text(svg, 'Довжини стрілок — відносні', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.r, p.w, p.e), cx = 180, cy = 170, R = 40 + 90 * p.r, q = 0.8 + p.w * t * 0.4;
        const c = Math.cos(q), s = Math.sin(q), X = cx + R * c, Y = cy - R * s, tau = [-s, -c], nn = [-c, s];
        el.disk.set(cx, cy);
        el.orb.set(Array.from({ length: 91 }, (_, i) => [cx + R * Math.cos(i * Math.PI / 45), cy - R * Math.sin(i * Math.PI / 45)]));
        el.O.set(cx, cy); el.rad.set(cx, cy, X, Y);
        const sa = k.a > 0 ? Math.min(14, 75 / k.a) : 0, lv = 12 * p.w * p.r;
        const T = [tau[0] * p.e * p.r * sa, tau[1] * p.e * p.r * sa], N = [nn[0] * k.an * sa, nn[1] * k.an * sa];
        const ox = X - nn[0] * 12, oy = Y - nn[1] * 12;          // v — поруч, щоб не накривати aτ
        el.v.set(ox, oy, tau[0] * lv, tau[1] * lv); el.tv.set(ox + tau[0] * lv - nn[0] * 12 - 4, oy + tau[1] * lv - nn[1] * 12 + 4, k.v > 0 ? 'v' : '');
        el.at.set(X, Y, T[0], T[1]); el.an.set(X, Y, N[0], N[1]); el.a.set(X, Y, T[0] + N[0], T[1] + N[1]);
        el.a.el.style.strokeWidth = '5';
        el.tat.set(X + T[0] + nn[0] * 16 - 6, Y + T[1] + nn[1] * 16 + 4, k.at * sa > 10 ? 'aτ' : '');
        el.tan.set(X + N[0] + 6, Y + N[1] + 14, k.an * sa > 10 ? 'aₙ' : '');
        el.ta.set(X + T[0] + N[0] - 14, Y + T[1] + N[1] - 8, k.a > 0 ? 'a' : '');
        el.P.set(X, Y);
        el.r1.set(8, 342, `v = ω·r = ${num(k.v)} м/с`);
        el.r2.set(8, 360, `a_τ = ${num(k.at)};  a_n = ${num(k.an)} м/с²`);
        el.r3.set(8, 378, `a = ${num(k.a)} м/с²`);
      }
    },
    example: p => {
      const k = solve(p.r, p.w, p.e);
      return {
        given: `r = ${num(p.r, 1)} м; ω = ${num(p.w, 1)} рад/с; ε = ${num(p.e, 1)} рад/с²`,
        steps: [`v = |ω|·r = ${num(k.v)} м/с`, `a_τ = |ε|·r = ${num(k.at)} м/с²`, `a_n = ω²·r = ${num(k.an)} м/с²`, `a = √(a_τ² + a_n²) = ${num(k.a)} м/с²`],
        answer: `v ≈ ${num(k.v)} м/с; a ≈ ${num(k.a)} м/с²`
      };
    },
    apply: {
      inputs: [
        { key: 'r', label: 'Радіус r', unit: 'м', min: 0, max: 1000000, def: 0.8, from: 'r' },
        { key: 'w', label: 'Кутова швидкість ω', unit: 'рад/с', min: -1000000, max: 1000000, def: 3, from: 'w' },
        { key: 'e', label: 'Кутове прискорення ε', unit: 'рад/с²', min: -1000000, max: 1000000, def: 5, from: 'e' }
      ],
      calc: v => {
        const k = solve(v.r, v.w, v.e);
        return {
          steps: [`Дано: r = ${fmt(v.r)} м; ω = ${fmt(v.w)} рад/с; ε = ${fmt(v.e)} рад/с²`, `v = ${num(k.v)} м/с`, `a_τ = ${num(k.at)} м/с²`, `a_n = ${num(k.an)} м/с²`, `a = ${num(k.a)} м/с²`],
          result: `v = ${num(k.v)} м/с; a_τ = ${num(k.at)} м/с²; a_n = ${num(k.an)} м/с²; a = ${num(k.a)} м/с²`
        };
      },
      assumptions: ['Вісь обертання нерухома, тіло абсолютно тверде.', 'ω та ε взяті в одну мить; результати — модулі.'],
      limits: ['Якщо вісь рухається, додають переносний рух.', 'Міцність деталі під інерційними навантаженнями перевіряють окремо.'],
      mistakes: ['Підставляють об/хв замість рад/с.', 'Беруть діаметр замість радіуса.', 'Не підносять ω до квадрата в a_n.']
    },
    quiz: [
      { q: 'Точку перенесли вдвічі далі від осі. Її швидкість:', options: ['не зміниться', 'зросте вдвічі', 'зросте вчетверо', 'зменшиться'], right: 1, why: 'v = ωr [1].' },
      { q: 'ω подвоїли. Нормальне прискорення:', options: ['зросте вдвічі', 'не зміниться', 'зросте вчетверо', 'зменшиться вдвічі'], right: 2, why: 'a_n = ω²r.' },
      { q: 'ε = 0. Прискорення точки:', options: ['нульове', 'напрямлене до осі', 'по дотичній', 'від осі'], right: 1, why: 'Лишається тільки a_n [1].' },
      { q: 'ω = 10 рад/с, r = 0,5 м. v = ?', options: ['5 м/с', '20 м/с', '50 м/с', '10 м/с'], right: 0, why: '10·0,5 = 5.' },
      { q: 'У всіх точок диска однакові:', options: ['швидкості', 'прискорення', 'ω та ε', 'шляхи'], right: 2, why: 'Кутові величини спільні для тіла.' }
    ],
    note: 'Колова швидкість на ободі — основний параметр під час вибору шліфувального круга чи шківа.',
    related: ['tm-09-001', 'tm-08-002'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 7.2, с. 56–59 (швидкості та прискорення точок обертового тіла)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
