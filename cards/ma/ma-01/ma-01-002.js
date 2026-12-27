/* Картка ma-01-002. Модель: відрізки |x| (від 0 до x) і |x − a| (від a до x) відкладаються поступово (період 6 с). */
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

  VYDYVO.card({
    id: 'ma-01-002', title: 'Модуль числа як відстань', level: 1,
    tags: ['модуль', 'абсолютна величина', 'відстань', 'числова пряма'],
    desc: 'Модуль потрібен, коли важливо, наскільки далеко, а не в який бік: на скільки градусів змінилася температура чи на скільки метрів точка відійшла від старту. |x| — відстань від числа x до нуля, а |x − a| — відстань між точками x і a на числовій прямій. У сцені x і a — цілі числа від −10 до 10.',
    formula: '<math display="block"><mrow><mo>|</mo><mi>x</mi><mo>|</mo></mrow><mo>=</mo><mrow><mo>{</mo><mtable><mtr><mtd><mi>x</mi><mo>,</mo><mi>x</mi><mo>≥</mo><mn>0</mn></mtd></mtr><mtr><mtd><mo>−</mo><mi>x</mi><mo>,</mo><mi>x</mi><mo>&lt;</mo><mn>0</mn></mtd></mtr></mtable></mrow></math><math display="block"><mi>d</mi><mo>=</mo><mo>|</mo><mi>x</mi><mo>−</mo><mi>a</mi><mo>|</mo></math>',
    vars: [['x', 'число (координата точки)', 'без одиниць'], ['a', 'друга точка', 'без одиниць'], ['d', 'відстань між x і a', 'одиничні відрізки']],
    params: [{ key: 'x', label: 'Число x', unit: '', min: -10, max: 10, step: 1, def: -6 }, { key: 'a', label: 'Точка a', unit: '', min: -10, max: 10, step: 1, def: 2 }],
    anim: { view: [360, 188],
      setup(svg, lib) {
        axis(svg, lib);
        const el = { m: stroke(lib.line(svg, ''), 'accent', 5), d: stroke(lib.line(svg, ''), 'bob', 3), x: dot(svg, lib, 'v-force'), a: dot(svg, lib, 'v-velocity'), tx: tx(svg, lib), ta: tx(svg, lib), td: tx(svg, lib), r: tx(svg, lib), s: tx(svg, lib) };
        for (const t of [el.tx, el.ta, el.td]) t.el.setAttribute('class', 'label');
        const n = fill(lib.text(svg, 'Товстий відрізок — |x|, тонкий угорі — |x − a|', 'muted-label'), 'muted'); n.el.style.textAnchor = 'middle'; n.set(180, 182);
        return el;
      },
      frame(t, p, el) {
        const m = Math.min(((t + 4) % 6) / 4, 1);
        el.m.set(X(0), 96, X(p.x * m), 96); el.d.set(X(p.a), 66, X(p.a + (p.x - p.a) * m), 66);
        el.x.set(X(p.x), 96); el.a.set(X(p.a), 96); el.tx.set(X(p.x), 142, 'x'); el.ta.set(X(p.a), 84, 'a');
        el.td.set(X((p.a + p.x) / 2), 58, '|x − a|');
        el.r.set(180, 22, `|x| = ${f(Math.abs(p.x))}`); el.s.set(180, 164, `|x − a| = ${f(Math.abs(p.x - p.a))}`);
      }
    },
    example: p => ({ given: `x = ${f(p.x)}; a = ${f(p.a)}`, steps: [`|x| = |${f(p.x)}| = ${f(Math.abs(p.x))}`, `x − a = ${f(p.x)} − ${q(p.a)} = ${f(p.x - p.a)}`], answer: `|x − a| = ${f(Math.abs(p.x - p.a))}` }),
    apply: {
      inputs: [{ key: 'x', label: 'Число x', unit: '', min: -1000, max: 1000, def: -6, from: 'x' }, { key: 'a', label: 'Точка a', unit: '', min: -1000, max: 1000, def: 2, from: 'a' }],
      calc: v => { const d = +(v.x - v.a).toFixed(6); return { steps: [`Дано: x = ${f(v.x)}; a = ${f(v.a)}`, v.x < 0 ? `x < 0, тому |x| = −${q(v.x)} = ${f(-v.x)}` : `x ≥ 0, тому |x| = x = ${f(v.x)}`, `x − a = ${f(v.x)} − ${q(v.a)} = ${f(d)}`, `|x − a| = |${f(d)}| = ${f(Math.abs(d))}`], result: `|x| = ${f(Math.abs(v.x))}; відстань ${f(Math.abs(d))}` }; },
      assumptions: ['Відстань вимірюють в одиничних відрізках прямої.', 'Одиничний відрізок усюди однаковий.', 'x і a — дійсні числа в одних і тих самих одиницях.'],
      limits: ['Повзунки сцени — цілі числа від −10 до 10; тут — від −1000 до 1000.', 'Результат округлюється до 6 знаків після коми.', 'Розглядаються лише дійсні числа.'],
      mistakes: ['Пишуть |x − a| = |x| − |a|. Для x = −6, a = 2: ліворуч 8, праворуч 4.', 'Вважають, що −x завжди від’ємне: при x = −6 маємо −x = 6.', 'Записують модуль від’ємним числом.', 'Забувають, що |x| = 5 мають два числа: 5 і −5.'],
      refs: [{ name: 'Модуль', value: 'відстань від початку відліку до числа', src: 1 }, { name: 'Означення |a|', value: 'a, якщо a > 0; −a, якщо a < 0; 0, якщо a = 0', src: 1 }, { name: 'Відстань', value: '|a − b|', src: 1 }]
    },
    note: 'Ліфт їде з поверху −2 (паркінг) на поверх 7. Пройдений шлях у поверхах — |7 − (−2)| = 9, і він такий самий у зворотний бік.',
    quiz: [
      { q: 'Чому дорівнює |−9|?', options: ['−9', '9', '0'], right: 1, why: 'Відстань від −9 до нуля дорівнює 9.' },
      { q: 'Які числа мають модуль 5?', options: ['Лише 5', 'Лише −5', '5 і −5'], right: 2, why: 'Обидва лежать за 5 одиниць від нуля.' },
      { q: 'Відстань між −3 і 2?', options: ['5', '1', '−5'], right: 0, why: '|−3 − 2| = 5.' },
      { q: 'Чому дорівнює −|−4|?', options: ['4', '−4', '0'], right: 1, why: 'Спершу модуль 4, потім знак мінус перед ним.' },
      { q: 'Коли |x| = −x?', options: ['Коли x > 0', 'Ніколи', 'Коли x ≤ 0'], right: 2, why: 'Для x ≤ 0 число −x невід’ємне.' }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Н. А. Тарасенкова, І. М. Богатирьова, О. М. Коломієць, З. О. Сердюк, Ю. В. Рудніцька', title: 'Математика: підручник для 6 класу, ч. 2 (§ 21, § 25)', publisher: 'Київ: УОВЦ «Оріон»', year: 2023, pages: 'с. 23–27, 78', url: 'https://znayshov.com/FR/22999/matematika_6kl_Tarasenkova_2023_2.pdf', accessed: '2026-12-27' }]
  });
})();
