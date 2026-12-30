/* Картка tm-01-003. Консольна невагома балка, одна сила на вільному кінці. X = −F·cos α, Y = F·sin α, M = F·sin α·l (проти годинникової стрілки «+»). */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  /* Цикл 6 с: в’язь замінено реакцією → показано в’язь → знову реакція. Повертає частку реакції 0…1. */
  const release = t => { const u = t % 6; return u < 2 ? 1 : u < 3 ? 3 - u : u < 4 ? 0 : u < 5.5 ? (u - 4) / 1.5 : 1; };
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
  const solve = (F, al, l) => {
    const X = -F * Math.cos(rad(al)), Y = F * Math.sin(rad(al));
    return { X, Y, R: Math.hypot(X, Y), M: Y * l };
  };
  VYDYVO.card({
    id: 'tm-01-003',
    title: 'Жорстке защемлення',
    level: 2,
    tags: ['в’язі', 'защемлення', 'консоль', 'реактивний момент', 'статика'],
    desc: 'Жорстке защемлення не дає балці ні переміщуватися, ні повертатися, тому крім двох складових сили виникає реактивний момент. ' +
          'Саме момент защемлення росте разом із вильотом, тому довгі консолі вимагають міцного кріплення. ' +
          'Модель: невагома жорстка балка, одна зосереджена сила на вільному кінці, усі сили в одній площині.',
    formula: '<math display="block"><msub><mi>M</mi><mi>A</mi></msub><mo>=</mo><mi>F</mi><mo>·</mo><mi>sin</mi><mi>α</mi><mo>·</mo><mi>l</mi></math>',
    vars: [['M_A', 'реактивний момент (проти годинникової стрілки — додатний)', 'Н·м'], ['X_A, Y_A', 'складові реакції: X_A = −F·cos α, Y_A = F·sin α', 'Н'], ['F', 'сила на вільному кінці', 'Н'], ['α', 'кут між силою та віссю балки', '°'], ['l', 'виліт консолі', 'м']],
    params: [
      { key: 'F',  label: 'Сила F', unit: 'Н', min: 10, max: 100, step: 5, def: 50 },
      { key: 'al', label: 'Кут сили α до осі балки', unit: '°', min: 0, max: 180, step: 5, def: 60 },
      { key: 'l',  label: 'Виліт l', unit: 'м', min: 0.5, max: 3, step: 0.1, def: 2 }
    ],
    anim: {
      view: [400, 310],
      setup(svg, lib) {
        const el = {};
        el.wall = lib.support(svg, 'fixed'); el.wall.set(120, 130, 0);
        el.beam = lib.line(svg, 'rod'); el.beam.el.style.strokeWidth = '8';
        el.F = lib.arrow(svg, '', 'force'); el.X = lib.arrow(svg, '', 'force'); el.Y = lib.arrow(svg, '', 'force');
        el.tF = tag(lib, svg); el.tX = tag(lib, svg); el.tY = tag(lib, svg);
        el.M = moment(lib, svg); el.lM = tag(lib, svg);
        el.r1 = label(lib, svg, 260); el.r2 = label(lib, svg, 278); el.r3 = label(lib, svg, 296);
        lib.text(svg, '1 м = 60 пікс.; стрілки: 0,8 пікс. на 1 Н', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.F, p.al, p.l), s = release(t), x = 120 + 60 * p.l, len = 0.8 * p.F;
        const dx = len * Math.cos(rad(p.al)), dy = len * Math.sin(rad(p.al));
        el.beam.set(120, 130, x, 130);
        el.F.set(x - dx, 126 - dy, dx, dy); el.tF.set(x - dx - 4, 122 - dy, 'F');
        el.wall.el.style.opacity = 1 - 0.75 * s;
        const X = 0.8 * k.X * s, Y = -0.8 * k.Y * s;
        el.X.set(120 - X, 130, X, 0);
        el.Y.set(120, 130 - Y, 0, Y);
        el.tY.set(128, Math.max(175, 130 - Y), s > 0.05 && Math.abs(k.Y) > 1e-9 ? 'YA' : '');
        el.tX.set(120 - X - 10, 150, s > 0.05 && Math.abs(k.X) > 1e-9 ? 'XA' : '');
        el.M.set(120, 130, 34, k.M * s);
        el.lM.set(62, 105, s > 0.05 && Math.abs(k.M) > 1e-9 ? 'MA' : '');
        el.r1.set(8, 260, `X_A = ${num(k.X)} Н;  Y_A = ${num(k.Y)} Н`);
        el.r2.set(8, 278, `M_A = ${fmt(p.F)}·sin ${fmt(p.al)}°·${num(p.l, 1)} = ${num(k.M)} Н·м`);
        el.r3.set(8, 296, Math.abs(k.M) < 1e-9 ? 'Сила вздовж балки: моменту немає' : 'M_A напрямлений проти годинникової стрілки');
      }
    },
    example: p => {
      const k = solve(p.F, p.al, p.l);
      return {
        given: `F = ${fmt(p.F)} Н; α = ${fmt(p.al)}°; l = ${num(p.l, 1)} м`,
        steps: [`ΣF_x = 0: X_A = −F·cos α = ${num(k.X)} Н`, `ΣF_y = 0: Y_A = F·sin α = ${num(k.Y)} Н`, `ΣM_A = 0: M_A = F·sin α·l = ${num(k.M)} Н·м`],
        answer: `X_A ≈ ${num(k.X)} Н; Y_A ≈ ${num(k.Y)} Н; M_A ≈ ${num(k.M)} Н·м`
      };
    },
    apply: {
      inputs: [
        { key: 'F', label: 'Сила F', unit: 'Н', min: 0, max: 1000000, def: 50, from: 'F' },
        { key: 'al', label: 'Кут сили α до осі балки', unit: '°', min: 0, max: 180, def: 60, from: 'al' },
        { key: 'l', label: 'Виліт l', unit: 'м', min: 0.01, max: 100, def: 2, from: 'l' }
      ],
      calc: v => {
        const k = solve(v.F, v.al, v.l);
        return {
          steps: [`Дано: F = ${fmt(v.F)} Н; α = ${fmt(v.al)}°; l = ${fmt(v.l)} м`,
            `ΣF_x = 0: X_A = −F·cos α = ${num(k.X)} Н`, `ΣF_y = 0: Y_A = F·sin α = ${num(k.Y)} Н`,
            `Повна сила реакції: R_A = √(X_A² + Y_A²) = ${num(k.R)} Н`,
            `ΣM_A = 0: M_A = F·sin α·l = ${num(k.Y)} · ${fmt(v.l)} = ${num(k.M)} Н·м`],
          result: `X_A = ${num(k.X)} Н; Y_A = ${num(k.Y)} Н; M_A = ${num(k.M)} Н·м`
        };
      },
      assumptions: ['Балка невагома й абсолютно жорстка.', 'Защемлення ідеальне: не переміщується й не повертається.', 'Сила прикладена на вільному кінці.'],
      limits: ['Власна вага балки й розподілене навантаження не враховані.', 'Модель не визначає напружень і прогину — це задачі опору матеріалів.'],
      mistakes: ['Забувають реактивний момент.', 'Обчислюють момент як F·l без sin α при похилій силі.', 'Вимірюють виліт не від площини защемлення.']
    },
    quiz: [
      { q: 'Скільки невідомих дає плоске жорстке защемлення?', options: ['Одну', 'Дві', 'Три', 'Шість'], right: 2, why: 'Дві складові сили та реактивний момент [1].' },
      { q: 'Виліт консолі збільшили вдвічі. Що станеться з M_A?', options: ['Не зміниться', 'Збільшиться вдвічі', 'Зменшиться вдвічі', 'Збільшиться вчетверо'], right: 1, why: 'M_A = F·sin α·l — пропорційний l.' },
      { q: 'При α = 0° чому дорівнює M_A?', options: ['F·l', 'F·l/2', 'Нулю', 'F'], right: 2, why: 'Лінія дії сили проходить через точку A, плече нуль.' },
      { q: 'F = 100 Н вертикальна, l = 1,5 м. M_A = ?', options: ['66,7 Н·м', '100 Н·м', '150 Н·м', '300 Н·м'], right: 2, why: '100·1,5 = 150 Н·м.' },
      { q: 'Чим защемлення відрізняється від нерухомого шарніра?', options: ['Забороняє ще й поворот', 'Дає лише вертикальну реакцію', 'Дозволяє ковзання', 'Нічим'], right: 0, why: 'Заборона повороту породжує реактивний момент.' }
    ],
    note: 'Так закріплені балконна плита, стріла настінного кронштейна, стовп, забетонований у ґрунт.',
    related: ['tm-01-002', 'tm-02-002'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 2.6–2.7, с. 11–13 (в’язі та їх реакції)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
