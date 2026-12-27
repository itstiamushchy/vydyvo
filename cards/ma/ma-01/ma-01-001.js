/* Картка ma-01-001. Модель: точки a і b на прямій; у русі вони плавно міняються місцями (період 8 с). */
(() => {
  const f = x => String(+x.toFixed(6)).replace('.', ',').replace('-', '−');
  const q = x => (x < 0 ? '(' + f(x) + ')' : f(x));
  const X = (v, k = 16) => 180 + v * k;
  const stroke = (o, c, w = 2) => { o.el.style.stroke = 'var(--' + c + ')'; o.el.style.strokeWidth = w; return o; };
  const fill = (o, c) => { o.el.style.fill = 'var(--' + c + ')'; return o; };
  const axis = (svg, lib) => {
    stroke(lib.line(svg, ''), 'muted', 1).set(12, 96, 348, 96);
    return [-10, -5, 0, 5, 10].map(v => {
      stroke(lib.line(svg, ''), 'muted', 1).set(X(v), 91, X(v), 101);
      const t = fill(lib.text(svg, f(v), ''), 'muted'); t.el.style.textAnchor = 'middle'; t.set(X(v), 118); return t;
    });
  };
  const dot = (svg, lib, c) => fill(lib.circle(svg, 6, ''), c);
  const tx = (svg, lib) => { const t = fill(lib.text(svg, '', ''), 'text'); t.el.style.textAnchor = 'middle'; return t; };

  const sg = (a, b) => (a > b ? '>' : a < b ? '<' : '=');
  VYDYVO.card({
    id: 'ma-01-001', title: 'Порівняння чисел на прямій', level: 1,
    tags: ['числова пряма', 'порівняння', 'нерівність', 'відстань'],
    desc: 'Щоб порівняти температури, висоти чи залишки на рахунку, числа позначають на числовій прямій: більше число лежить правіше. Різниця b − a показує, яке з чисел більше (вона додатна, якщо b > a), а її модуль — відстань d між точками. У сцені точки a і b плавно міняються місцями; повзунки задають цілі числа від −10 до 10.',
    formula: '<math display="block"><mi>b</mi><mo>&gt;</mo><mi>a</mi><mo>⇔</mo><mi>b</mi><mo>−</mo><mi>a</mi><mo>&gt;</mo><mn>0</mn></math><math display="block"><mi>d</mi><mo>=</mo><mo>|</mo><mi>b</mi><mo>−</mo><mi>a</mi><mo>|</mo></math>',
    vars: [['a', 'перше число (координата точки)', 'без одиниць'], ['b', 'друге число (координата точки)', 'без одиниць'], ['d', 'відстань між точками a і b', 'одиничні відрізки']],
    params: [{ key: 'a', label: 'Число a', unit: '', min: -10, max: 10, step: 1, def: -4 }, { key: 'b', label: 'Число b', unit: '', min: -10, max: 10, step: 1, def: 3 }],
    anim: { view: [360, 188],
      setup(svg, lib) {
        axis(svg, lib);
        const v = lib.arrow(svg, '', ''); v.el.style.color = 'var(--accent)';
        const el = { v, d: stroke(lib.line(svg, ''), 'accent', 4), A: dot(svg, lib, 'v-force'), B: dot(svg, lib, 'v-velocity'), ta: tx(svg, lib), tb: tx(svg, lib), r: tx(svg, lib), s: tx(svg, lib), vl: tx(svg, lib) };
        el.vl.el.setAttribute('class', 'label');
        const n = fill(lib.text(svg, 'Точки міняються місцями, щоб показати зміну знака', 'muted-label'), 'muted'); n.el.style.textAnchor = 'middle'; n.set(180, 182);
        return el;
      },
      frame(t, p, el) {
        const m = (1 - Math.cos(Math.PI * t / 4)) / 2, r1 = x => Math.round(x * 10) / 10;
        const a = r1(p.a + (p.b - p.a) * m), b = r1(p.b + (p.a - p.b) * m), d = r1(b - a);
        el.d.set(X(a), 96, X(b), 96); el.A.set(X(a), 96); el.B.set(X(b), 96);
        el.ta.set(X(a), 78, 'a'); el.tb.set(X(b), 142, 'b'); el.v.set(X(a), 56, X(b) - X(a), 0); el.vl.set((X(a) + X(b)) / 2, 46, d ? 'b − a' : '');
        el.r.set(180, 22, `a = ${f(a)} ${sg(a, b)} b = ${f(b)}`);
        el.s.set(180, 164, `b − a = ${f(d)};  d = ${f(Math.abs(d))}`);
      }
    },
    example: p => ({ given: `a = ${f(p.a)}; b = ${f(p.b)}`, steps: [`b − a = ${f(p.b)} − ${q(p.a)} = ${f(p.b - p.a)}`, `Відстань: |b − a| = ${f(Math.abs(p.b - p.a))}`], answer: `${f(p.a)} ${sg(p.a, p.b)} ${f(p.b)}` }),
    apply: {
      inputs: [{ key: 'a', label: 'Число a', unit: '', min: -1000, max: 1000, def: -4, from: 'a' }, { key: 'b', label: 'Число b', unit: '', min: -1000, max: 1000, def: 3, from: 'b' }],
      calc: v => { const d = +(v.b - v.a).toFixed(6); return { steps: [`Дано: a = ${f(v.a)}; b = ${f(v.b)}`, `b − a = ${f(v.b)} − ${q(v.a)} = ${f(d)}`, d > 0 ? 'Різниця додатна, тому b > a (b лежить правіше).' : d < 0 ? 'Різниця від’ємна, тому b < a (b лежить лівіше).' : 'Різниця дорівнює нулю: a = b, точки збігаються.', `Відстань: d = |b − a| = |${f(d)}| = ${f(Math.abs(d))}`], result: `${f(v.a)} ${sg(v.a, v.b)} ${f(v.b)}; d = ${f(Math.abs(d))}` }; },
      assumptions: ['Пряма спрямована вправо: числа зростають зліва направо.', 'Одиничний відрізок на всій прямій однаковий.', 'a і b — дійсні числа в одних і тих самих одиницях.'],
      limits: ['Повзунки сцени — лише цілі числа від −10 до 10; тут — від −1000 до 1000.', 'Результат округлюється до 6 знаків після коми.', 'Порівнюються тільки дійсні числа.'],
      mistakes: ['Вважають −7 більшим за −2, бо 7 більше за 2.', 'Відстань записують від’ємною: вона завжди не менша за нуль.', 'Віднімаючи від’ємне число, гублять знак: 3 − (−4) = 7, а не −1.', 'Порівнюють модулі замість самих чисел.'],
      refs: [{ name: 'Порядок на прямій', value: 'правіша точка відповідає більшому числу', src: 1 }, { name: 'Означення порядку', value: 'a < b, якщо b − a додатне', src: 2 }, { name: 'Відстань між точками', value: '|a − b|', src: 1 }]
    },
    note: 'Надворі вранці було −7 °C, а вдень −2 °C. −2 лежить на шкалі вище (на прямій — правіше), тому вдень тепліше, а різниця становить 5 градусів.',
    quiz: [
      { q: 'Що більше: −7 чи −2?', options: ['−7', '−2', 'Вони рівні'], right: 1, why: '−2 лежить правіше на прямій.' },
      { q: 'Яка відстань між −3 і 4?', options: ['1', '−7', '7'], right: 2, why: '|4 − (−3)| = 7.' },
      { q: 'b − a < 0. Що це означає?', options: ['b лежить лівіше за a', 'b лежить правіше за a', 'a = b'], right: 0, why: 'Від’ємна різниця означає b < a.' },
      { q: 'Яке з чисел найменше: 0, −1, −10?', options: ['0', '−10', '−1'], right: 1, why: '−10 лежить найлівіше.' },
      { q: 'Чи може відстань між двома точками бути від’ємною?', options: ['Так, якщо b < a', 'Так, якщо обидва числа від’ємні', 'Ні'], right: 2, why: 'Відстань — це модуль різниці, він не буває від’ємним.' }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Н. А. Тарасенкова, І. М. Богатирьова, О. М. Коломієць, З. О. Сердюк, Ю. В. Рудніцька', title: 'Математика: підручник для 6 класу, ч. 2 (§ 20, § 23)', publisher: 'Київ: УОВЦ «Оріон»', year: 2023, pages: 'с. 12–15, 44–47, 78', url: 'https://znayshov.com/FR/22999/matematika_6kl_Tarasenkova_2023_2.pdf', accessed: '2026-12-27' }, { author: 'Robert Gardner', title: '1.2. Properties of the Real Numbers as an Ordered Field (East Tennessee State University)', url: 'https://faculty.etsu.edu/gardnerr/4217/notes/1-2.pdf', pages: 'с. 6', accessed: '2026-12-27' }]
  });
})();
