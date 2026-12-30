/* Картка tm-03-002. Дві вертикальні протилежні сили: вниз у x = 0, вгору в x = d; точка відліку O на горизонтальній осі. M = F·d. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  /* Дуга реактивного / головного моменту; ccw — проти годинникової стрілки. */
  const moment = (lib, svg) => {
    const a = lib.path(svg, ''), h = lib.path(svg, '');
    a.el.style.stroke = 'var(--v-force)'; a.el.style.strokeWidth = '3'; h.el.style.fill = 'var(--v-force)';
    return { set(cx, cy, r, M) {
      const show = Math.abs(M) > 1e-9; a.el.style.display = h.el.style.display = show ? '' : 'none';
      if (!show) return;
      const dir = M > 0 ? 1 : -1, pts = [];
      for (let i = 0; i <= 24; i++) { const q = rad(-120 * dir + dir * 240 * i / 24); pts.push([cx + r * Math.cos(q), cy - r * Math.sin(q)]); }
      a.set(pts);
      const [x, y] = pts[24], [px, py] = pts[22], l = Math.hypot(x - px, y - py), ux = (x - px) / l, uy = (y - py) / l;
      h.el.setAttribute('d', `M${x + 8 * ux} ${y + 8 * uy}L${x - 5 * uy} ${y + 5 * ux}L${x + 5 * uy} ${y - 5 * ux}Z`);
    } };
  };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const solve = (F, d, x) => { const m1 = -x * -F, m2 = (d - x) * F; return { m1, m2, M: m1 + m2 }; };
  VYDYVO.card({
    id: 'tm-03-002',
    title: 'Пара сил',
    level: 2,
    tags: ['пара сил', 'момент пари', 'плече пари', 'статика'],
    desc: 'Пара сил — це дві рівні за модулем паралельні сили протилежного напрямку, лінії дії яких не збігаються. ' +
          'Рівнодійної пара не має, вона лише обертає тіло, а її момент однаковий відносно будь-якої точки площини. ' +
          'На сцені обидві сили вертикальні, а точка відліку O рухається горизонтально.',
    formula: '<math display="block"><mi>M</mi><mo>=</mo><mo>±</mo><mi>F</mi><mo>·</mo><mi>d</mi></math>',
    vars: [['M', 'момент пари (проти годинникової стрілки — «+»)', 'Н·м'], ['F', 'модуль кожної сили', 'Н'], ['d', 'плече пари — відстань між лініями дії', 'м']],
    params: [
      { key: 'F',  label: 'Сила F', unit: 'Н', min: 10, max: 100, step: 5, def: 50 },
      { key: 'd',  label: 'Плече пари d', unit: 'м', min: 0.5, max: 3, step: 0.1, def: 2 },
      { key: 'x0', label: 'Точка відліку O, абсциса', unit: 'м', min: -1, max: 4, step: 0.1, def: -0.5 }
    ],
    anim: {
      view: [360, 350],
      setup(svg, lib) {
        const el = {};
        const ax = lib.line(svg, ''); ax.el.style.stroke = 'var(--line)'; ax.set(10, 130, 350, 130);
        el.beam = lib.line(svg, 'rod'); el.beam.el.style.strokeWidth = '8';
        el.F1 = lib.arrow(svg, '', 'force'); el.F2 = lib.arrow(svg, '', 'force'); el.t1 = tag(lib, svg); el.t2 = tag(lib, svg);
        el.O = lib.circle(svg, 6, 'bob'); el.lO = label(lib, svg, 0);
        el.P = lib.circle(svg, 5, ''); el.P.el.style.fill = 'none'; el.P.el.style.stroke = 'var(--v-velocity)'; el.P.el.style.strokeWidth = '3';
        el.M = moment(lib, svg);
        el.bar = [0, 1, 2].map(i => { const l = lib.line(svg, ''); l.el.style.stroke = i < 2 ? 'var(--v-force)' : 'var(--v-velocity)'; l.el.style.strokeWidth = '10'; return l; });
        el.tb = [0, 1, 2].map(i => label(lib, svg, 0));
        const z = lib.line(svg, ''); z.el.style.stroke = 'var(--muted)'; z.set(180, 232, 180, 300);
        el.r1 = label(lib, svg, 328); el.r2 = label(lib, svg, 345);
        lib.text(svg, '1 м = 60 пікс.; стрілки: 0,8 пікс. на 1 Н', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const X = x => 80 + 60 * x, len = 0.8 * p.F;
        const xp = 1.5 - 2.5 * Math.cos(t * 0.9);                 // пробна точка пробігає вісь
        const k = solve(p.F, p.d, xp), o = solve(p.F, p.d, p.x0);
        el.beam.set(X(0), 130, X(p.d), 130);
        el.F1.set(X(0), 130, 0, len); el.t1.set(X(0) - 18, 130 + len, 'F');
        el.F2.set(X(p.d), 130, 0, -len); el.t2.set(X(p.d) + 8, 134 - len, "F′");
        el.O.set(X(p.x0), 130); el.lO.set(X(p.x0) - 4, 152, 'O'); el.P.set(X(xp), 130);
        el.M.set(X(p.d / 2), 130, 22, o.M);
        const S = 130 / Math.max(Math.abs(k.m1), Math.abs(k.m2), Math.abs(k.M), 1);
        [k.m1, k.m2, k.M].forEach((m, i) => {
          el.bar[i].set(180, 242 + 24 * i, 180 + S * m, 242 + 24 * i);
          el.tb[i].set(8, 246 + 24 * i, ['M(F) =', "M(F′) =", 'сума ='][i] + ' ' + num(m, 1));
        });
        el.r1.set(8, 328, `M = F·d = ${fmt(p.F)}·${num(p.d, 1)} = ${num(o.M, 1)} Н·м`);
        el.r2.set(8, 345, `Від O: ${num(o.m1, 1)} + (${num(o.m2, 1)}) = ${num(o.M, 1)} Н·м`);
      }
    },
    example: p => {
      const k = solve(p.F, p.d, p.x0);
      return {
        given: `F = ${fmt(p.F)} Н; d = ${num(p.d, 1)} м; O: x = ${num(p.x0, 1)} м`,
        steps: [`Момент сили F (вниз, x = 0) відносно O: ${num(k.m1, 1)} Н·м`, `Момент сили F′ (вгору, x = d) відносно O: ${num(k.m2, 1)} Н·м`,
          `Сума: ${num(k.M, 1)} Н·м = F·d — від положення O не залежить`],
        answer: `M = ${num(k.M, 1)} Н·м, проти годинникової стрілки`
      };
    },
    apply: {
      inputs: [
        { key: 'F', label: 'Сила F', unit: 'Н', min: 0, max: 1000000, def: 50, from: 'F' },
        { key: 'd', label: 'Плече d', unit: 'м', min: 0, max: 1000, def: 2, from: 'd' },
        { key: 'dir', label: 'Напрям обертання', options: ['проти годинникової стрілки', 'за годинниковою стрілкою'], def: 0 },
        { key: 'xa', label: 'Перевірка: точка A, x', unit: 'м', min: -1000, max: 1000, def: 0.5 },
        { key: 'xb', label: 'Перевірка: точка B, x', unit: 'м', min: -1000, max: 1000, def: 5 }
      ],
      calc: v => {
        const g = v.dir ? -1 : 1;
        const line = (name, x) => { const k = solve(v.F, v.d, x); return `Відносно ${name} (x = ${fmt(x)}): ${num(g * k.m1)} + (${num(g * k.m2)}) = ${num(g * k.M)} Н·м`; };
        return {
          steps: [`Дано: F = ${fmt(v.F)} Н; d = ${fmt(v.d)} м`, `M = F·d = ${num(v.F * v.d)} Н·м`, line('A', v.xa), line('B', v.xb)],
          result: `M = ${num(g * v.F * v.d)} Н·м`
        };
      },
      assumptions: ['Сили рівні за модулем, паралельні та протилежно напрямлені.', 'Тіло абсолютно тверде.', 'Координату x відлічують перпендикулярно до ліній дії сил.'],
      limits: ['Пару не можна замінити однією силою.', 'Перенесення пари в площині її дії допустиме лише для твердого тіла.'],
      mistakes: ['Вважають пару зрівноваженою, бо сума сил нуль.', 'Беруть плечем відстань між точками прикладення, а не між лініями дії.', 'Подвоюють момент: M = 2F·d.']
    },
    quiz: [
      { q: 'Чому дорівнює головний вектор пари?', options: ['2F', 'F', 'Нулю', 'F·d'], right: 2, why: 'Сили рівні й протилежні.' },
      { q: 'Як зміниться момент пари, якщо точку відліку перенести?', options: ['Не зміниться', 'Зросте', 'Зменшиться', 'Змінить знак'], right: 0, why: 'Момент пари не залежить від точки [1].' },
      { q: 'F = 20 Н, d = 0,5 м. Момент пари?', options: ['5 Н·м', '10 Н·м', '20 Н·м', '40 Н·м'], right: 1, why: '20·0,5 = 10 Н·м.' },
      { q: 'Чим можна зрівноважити пару сил?', options: ['Однією силою', 'Іншою парою з протилежним моментом', 'Нічим', 'Силою 2F'], right: 1, why: 'Одна сила не дає нульової суми сил разом з нульовим моментом [1].' },
      { q: 'Приклад пари сил:', options: ['Вага вантажу на гаку', 'Дві руки, що крутять кермо в протилежні боки', 'Натяг одного троса', 'Реакція котка'], right: 1, why: 'Дві протилежні паралельні сили на різних лініях.' }
    ],
    note: 'Мітчик вороткою крутять двома руками: пара сил обертає інструмент і не згинає його вбік.',
    related: ['tm-03-001', 'tm-02-002'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 3.4–3.5, с. 17–19 (пара сил, теореми про пари)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
