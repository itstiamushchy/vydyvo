/* Картка fz-16-003. Модель: прямий магніт рухається вздовж осі витка; показано лише напрями. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const SLOW = 0.02;
  const dirTxt = (pole, away) => ((pole === 0) !== (away === 1)) ? 'проти годинникової стрілки' : 'за годинниковою стрілкою';

  VYDYVO.card({
    id: 'fz-16-003',
    title: 'Правило Ленца',
    level: 3,
    tags: ['правило Ленца', 'індукційний струм', 'магніт', 'напрям струму', 'індукція'],
    desc: 'Індукційний струм має такий напрям, що його поле протидіє зміні магнітного потоку, яка його викликала. ' +
          'На картці магніт наближається до витка або віддаляється від нього.',
    formula: '<math display="block"><mi>ε</mi><mo>=</mo><mo>−</mo><mfrac><mrow><mi>d</mi><mi>Φ</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></math>',
    vars: [['ε', 'ЕРС індукції', 'В'], ['Φ', 'магнітний потік', 'Вб'], ['t', 'час', 'с']],
    params: [
      { key: 'd', label: 'Напрям: 0 — ближче, 1 — далі', unit: '', min: 0, max: 1, step: 1, def: 0 },
      { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 3, max: 8, step: 0.5, def: 3 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = {};
        el.loop = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '5' });
        el.near = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '10' });
        el.cur = [lib.arrow(svg, 'I', 'velocity'), lib.arrow(svg, '', 'velocity')];
        el.mag = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '3' });
        el.sep = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '2' });
        el.s = info(lib, svg); el.n = info(lib, svg);
        el.move = lib.arrow(svg, 'v', 'velocity');
        el.bi = lib.arrow(svg, 'B інд', 'velocity');
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg); el.cap = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const away = Math.round(p.d), u = (t * SLOW * p.v / 0.25) % 1, x = 20 + 90 * (away ? 1 - u : u);
        const pts = []; for (let a = 0; a <= 36; a++) pts.push([270 + 22 * Math.cos(a * Math.PI / 18), 110 + 65 * Math.sin(a * Math.PI / 18)]);
        el.loop.set(pts);
        el.near.set(pts.filter((q, i) => i <= 9 || i >= 27).slice(10).concat(pts.filter((q, i) => i <= 9)));
        el.mag.set([[x, 90], [x + 110, 90], [x + 110, 130], [x, 130], [x, 90]]);
        el.sep.set(x + 55, 90, x + 55, 130);
        el.s.set(x + 22, 115, 'S'); el.n.set(x + 78, 115, 'N');
        el.move.set(x + 55, 70, away ? -55 : 55, 0);
        const sg = away ? -1 : 1;
        el.cur[0].set(248, 110 - 22 * sg, 0, 44 * sg);
        el.cur[1].set(292, 110 + 22 * sg, 0, -44 * sg);
        el.bi.set(270, 110, -60 * sg, 0);
        el.cap.set(150, 196, 'товста половина — ближня');
        el.r1.set(8, 225, `потік крізь виток ${away ? 'спадає' : 'зростає'}`);
        el.r2.set(8, 245, `струм з боку магніта: ${dirTxt(0, away)}`);
        el.r3.set(8, 265, away ? 'виток притягує магніт, що віддаляється' : 'виток відштовхує магніт, що наближається');
      }
    },
    example: p => { const away = Math.round(p.d);
      return { given: `північний полюс магніта ${away ? 'віддаляється від витка' : 'наближається до витка'}`,
        steps: [`Потік крізь виток ${away ? 'спадає' : 'зростає'}`, `Поле струму спрямоване ${away ? 'так само, як поле магніта' : 'проти поля магніта'}`], answer: `Струм з боку магніта — ${dirTxt(0, away)}` }; },
    apply: {
      inputs: [
        { key: 'c', label: 'Зміна потоку', options: ['зростає', 'спадає'], def: 0 },
        { key: 'b', label: 'Напрям B магніта', options: ['від спостерігача крізь виток', 'до спостерігача крізь виток'], def: 0 }
      ],
      calc: v => { const dir = dirTxt(v.b, v.c);
        return { warn: '', steps: [`Потік ${v.c ? 'спадає' : 'зростає'}: поле струму ${v.c ? 'співнапрямлене з B' : 'протилежне до B'}`, 'Напрям струму — за правилом правої руки'], result: `Струм (з боку спостерігача): ${dir}` }; },
      assumptions: [
        'Струм протидіє зміні потоку; при наближенні північного полюса з боку магніта струм іде проти годинникової стрілки [1].',
        'При віддаленні магніта поле струму співнапрямлене з полем магніта [2].',
        'Значення швидкості 3, 5, 8 м/с взяті із задач 45, 46, 42, де це швидкість стрижня [3]; вони впливають лише на темп анімації.'
      ],
      limits: ['Показано тільки напрями, величину струму не обчислено.', 'Анімацію сповільнено; положення й розміри умовні.'],
      mistakes: ['Вважають, що струм завжди протидіє полю магніта; він протидіє зміні потоку.', 'Визначають напрям «за годинниковою», не вказавши, з якого боку дивляться.']
    },
    quiz: [
      { q: 'N-полюс наближається. Ближня грань витка стає…', options: ['південним полюсом', 'північним полюсом', 'нейтральною'], right: 1, why: 'Вона відштовхує магніт [1].' },
      { q: 'N-полюс віддаляється. Виток…', options: ['притягує магніт', 'відштовхує магніт', 'не діє'], right: 0, why: 'Протидіє спаданню потоку [2].' },
      { q: 'Магніт нерухомий. Індукційний струм…', options: ['максимальний', 'відсутній', 'змінний'], right: 1, why: 'Потік не змінюється [1].' },
      { q: 'S-полюс наближається. З боку магніта струм іде…', options: ['за годинниковою', 'проти годинникової', 'не виникає'], right: 0, why: 'Ближня грань стає південним полюсом [1].' },
      { q: 'Правило Ленца визначає…', options: ['величину опору', 'напрям індукційного струму', 'масу магніта'], right: 1, why: 'Це правило напряму [1].' }
    ],
    note: 'Перемкніть напрям руху: струм змінить напрям на протилежний.',
    related: ['fz-16-002', 'fz-16-001'],
    checked: '2026-12-25',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 13.2 «Lenz’s Law»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 13.2, рис. 13.7', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-2-lenzs-law', accessed: '2026-12-25' }, { author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 23.2 «Faraday’s Law of Induction: Lenz’s Law»', publisher: 'Houston: OpenStax', year: 2022, pages: 'Розд. 23.2, рис. 23.7', url: 'https://openstax.org/books/college-physics-2e/pages/23-2-faradays-law-of-induction-lenzs-law', accessed: '2026-12-25' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 13 «Problems»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Задачі 24, 38, 40, 42, 43, 45, 46, 56, 57', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-problems', accessed: '2026-12-25' }]
  });
})();
