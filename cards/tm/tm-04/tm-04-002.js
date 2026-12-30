/* Картка tm-04-002. П-подібна невагома рама; A — нерухомий шарнір, B — коток; F у лівому верхньому куті; q на ригелі. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const solve = (h, l, F, al, q) => {
    const Fc = F * Math.cos(rad(al)), Fs = F * Math.sin(rad(al)), RB = q * l / 2 + Fc * h / l;
    return { Fc, Fs, HA: -Fc, VA: Fs + q * l - RB, RB };
  };
  VYDYVO.card({
    id: 'tm-04-002',
    title: 'Рівновага плоскої рами',
    level: 3,
    tags: ['рама', 'реакції опор', 'три рівняння рівноваги', 'статика'],
    desc: 'Для твердого тіла під плоскою системою сил є три незалежні рівняння рівноваги, тому з них знаходять три невідомі реакції рами. ' +
          'Момент рахують відносно опори, через яку проходять дві невідомі, щоб одразу дістати третю. ' +
          'Модель: невагома П-подібна рама, A — нерухомий шарнір, B — коток, сила F у лівому верхньому куті, q на ригелі.',
    formula: '<math display="block"><msub><mi>R</mi><mi>B</mi></msub><mo>=</mo><mfrac><mrow><mi>q</mi><mi>l</mi></mrow><mn>2</mn></mfrac><mo>+</mo><mi>F</mi><mi>cos</mi><mi>α</mi><mfrac><mi>h</mi><mi>l</mi></mfrac></math>',
    vars: [['H_A, V_A', 'реакції опори A (вправо та вгору — «+»)', 'Н'], ['R_B', 'реакція котка (вгору — «+»)', 'Н'], ['F, α', 'сила та її кут до горизонталі (вправо-вниз)', 'Н, °'], ['q', 'навантаження на ригелі', 'Н/м'], ['h, l', 'висота стояків і проліт', 'м']],
    params: [
      { key: 'h',  label: 'Висота h', unit: 'м', min: 1, max: 4, step: 0.5, def: 3 },
      { key: 'l',  label: 'Проліт l', unit: 'м', min: 2, max: 6, step: 0.5, def: 4 },
      { key: 'F',  label: 'Сила F', unit: 'Н', min: 0, max: 100, step: 5, def: 40 },
      { key: 'al', label: 'Кут α до горизонталі', unit: '°', min: 0, max: 180, step: 5, def: 30 },
      { key: 'q',  label: 'Навантаження q', unit: 'Н/м', min: 0, max: 40, step: 5, def: 10 }
    ],
    anim: {
      view: [360, 430],
      setup(svg, lib) {
        const el = {};
        el.fr = lib.path(svg, ''); el.fr.el.style.stroke = 'var(--text)'; el.fr.el.style.strokeWidth = '7'; el.fr.el.style.fill = 'none';
        el.sA = lib.support(svg, 'pin'); el.sB = lib.support(svg, 'roller');
        el.top = lib.path(svg, ''); el.top.el.style.stroke = 'var(--v-force)'; el.top.el.style.strokeWidth = '2';
        el.q = Array.from({ length: 9 }, () => lib.arrow(svg, '', 'force'));
        el.F = lib.arrow(svg, '', 'force'); el.H = lib.arrow(svg, '', 'force'); el.V = lib.arrow(svg, '', 'force'); el.R = lib.arrow(svg, '', 'force');
        el.tF = tag(lib, svg); el.tq = tag(lib, svg); el.tH = tag(lib, svg); el.tV = tag(lib, svg); el.tR = tag(lib, svg);
        el.lA = label(lib, svg, 0); el.lB = label(lib, svg, 0); el.sc = lib.text(svg, '', 'muted-label');
        el.r1 = label(lib, svg, 388); el.r2 = label(lib, svg, 406); el.r3 = label(lib, svg, 424);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.h, p.l, p.F, p.al, p.q), u = t % 6;
        const g = u < 2 ? 1 : u < 3 ? 3 - u : u < 3.5 ? 0 : Math.min(1, (u - 3.5) / 2);
        const x0 = 80, x1 = 80 + 42 * p.l, yb = 270, yt = 270 - 42 * p.h;
        const S = Math.min(0.9, 70 / Math.max(p.F, Math.abs(k.HA), Math.abs(k.VA), Math.abs(k.RB), 1));
        el.fr.set([[x0, yb], [x0, yt], [x1, yt], [x1, yb]]); el.sA.set(x0, yb + 4, 0); el.sB.set(x1, yb + 4, 0);
        const qh = 0.8 * p.q * g;
        el.q.forEach((a, i) => { const x = x0 + (x1 - x0) * i / 8; a.set(x, yt - 4 - qh, 0, qh); });
        el.top.set(qh > 1 ? [[x0, yt - 4 - qh], [x1, yt - 4 - qh]] : null);
        el.tq.set(x1 + 8, yt - 4 - qh / 2, qh > 1 ? 'q' : '');
        const dx = S * p.F * g * Math.cos(rad(p.al)), dy = S * p.F * g * Math.sin(rad(p.al));
        el.F.set(x0 - dx, yt - dy, dx, dy); el.tF.set(x0 - dx - 14, yt - dy - 4, p.F * g > 0 ? 'F' : '');
        const H = S * k.HA * g, V = S * k.VA * g, R = S * k.RB * g;
        el.H.set(x0 - H, yb, H, 0); el.V.set(x0, yb + V, 0, -V); el.R.set(x1, yb + R, 0, -R);
        el.tH.set(H < 0 ? x0 - H - 6 : x0 - H - 14, yb - 8, Math.abs(H) > 4 ? 'HA' : '');
        el.tV.set(x0 + 8, V > 0 ? Math.max(yb + 36, yb + V) : yb - 30, 'VA');
        el.tR.set(x1 + 8, R > 0 ? Math.max(yb + 36, yb + R) : yb - 30, 'RB');
        el.lA.set(x0 - 28, yb + 34, 'A'); el.lB.set(x1 + 18, yb + 12, 'B');
        el.sc.set(8, 16, `1 м = 42 пікс.; сили: ${num(S)} пікс. на 1 Н`);
        el.r1.set(8, 388, `ΣX = 0: H_A = ${num(k.HA)} Н`);
        el.r2.set(8, 406, `ΣM_A = 0: R_B = ${num(k.RB)} Н`);
        el.r3.set(8, 424, `ΣY = 0: V_A = ${num(k.VA)} Н`);
      }
    },
    example: p => {
      const k = solve(p.h, p.l, p.F, p.al, p.q);
      return {
        given: `h = ${num(p.h, 1)} м; l = ${num(p.l, 1)} м; F = ${fmt(p.F)} Н; α = ${fmt(p.al)}°; q = ${fmt(p.q)} Н/м`,
        steps: [`ΣX = 0: H_A = −F·cos α = ${num(k.HA)} Н`, `ΣM_A = 0: R_B·l − q·l²/2 − F·cos α·h = 0 → R_B = ${num(k.RB)} Н`,
          `ΣY = 0: V_A = F·sin α + q·l − R_B = ${num(k.VA)} Н`],
        answer: `H_A ≈ ${num(k.HA)} Н; V_A ≈ ${num(k.VA)} Н; R_B ≈ ${num(k.RB)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'h', label: 'Висота h', unit: 'м', min: 0.1, max: 1000, def: 3, from: 'h' },
        { key: 'l', label: 'Проліт l', unit: 'м', min: 0.1, max: 1000, def: 4, from: 'l' },
        { key: 'F', label: 'Сила F', unit: 'Н', min: 0, max: 100000000, def: 40, from: 'F' },
        { key: 'al', label: 'Кут α', unit: '°', min: 0, max: 180, def: 30, from: 'al' },
        { key: 'q', label: 'Навантаження q', unit: 'Н/м', min: 0, max: 100000000, def: 10, from: 'q' }
      ],
      calc: v => {
        const k = solve(v.h, v.l, v.F, v.al, v.q);
        const chk = -v.l * k.VA + v.l * k.Fs - v.h * k.Fc + v.q * v.l * v.l / 2;
        return {
          steps: [`Дано: h = ${fmt(v.h)} м; l = ${fmt(v.l)} м; F = ${fmt(v.F)} Н; α = ${fmt(v.al)}°; q = ${fmt(v.q)} Н/м`,
            `ΣX = 0: H_A + F·cos α = 0 → H_A = ${num(k.HA)} Н`,
            `ΣM_A = 0: R_B·l − q·l²/2 − F·cos α·h = 0 → R_B = ${num(k.RB)} Н`,
            `ΣY = 0: V_A + R_B − F·sin α − q·l = 0 → V_A = ${num(k.VA)} Н`,
            `Перевірка ΣM_B = ${num(chk)}`],
          result: `H_A = ${num(k.HA)} Н; V_A = ${num(k.VA)} Н; R_B = ${num(k.RB)} Н`
        };
      },
      assumptions: ['Рама невагома й абсолютно жорстка.', 'Опори ідеальні, тертя немає.', 'Усі сили лежать у площині рами.'],
      limits: ['Від’ємна реакція означає, що вона напрямлена протилежно; звичайний коток без захвату тоді відірвався б.', 'Зусилля всередині стояків і ригеля модель не визначає.'],
      mistakes: ['Забувають момент горизонтальної складової F на плечі h.', 'Плутають знак моменту розподіленого навантаження.', 'Складають моменти відносно точки, де невідомі не виключаються.']
    },
    quiz: [
      { q: 'Скільки незалежних рівнянь рівноваги дає плоска система сил?', options: ['Два', 'Три', 'Чотири', 'Шість'], right: 1, why: 'Дві проєкції та момент [1].' },
      { q: 'Відносно якої точки зручно складати моменти, щоб знайти R_B?', options: ['B', 'A', 'Середини ригеля', 'Будь-якої без різниці для обчислень'], right: 1, why: 'H_A і V_A проходять через A.' },
      { q: 'α = 90°. Чому дорівнює H_A?', options: ['F', 'Нулю', 'q·l', 'F·h/l'], right: 1, why: 'cos 90° = 0.' },
      { q: 'Чому R_B залежить від h?', options: ['Через вагу стояків', 'Через момент горизонтальної складової сили відносно A', 'Через довжину q', 'Не залежить'], right: 1, why: 'Плече F·cos α дорівнює h.' },
      { q: 'V_A вийшла від’ємною. Це означає:', options: ['помилку', 'реакція напрямлена вниз', 'опори немає', 'рама невагома'], right: 1, why: 'Додатним прийнято напрям вгору.' }
    ],
    note: 'Вітрове навантаження на раму ангара дає саме такий перекидний момент: одна опора довантажується, інша розвантажується.',
    related: ['tm-04-001', 'tm-01-002'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 4.7, с. 25–28 (рівняння рівноваги)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
