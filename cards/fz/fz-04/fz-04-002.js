/* Картка fz-04-002. Модель: брусок маси m на гладкій горизонтальній поверхні, стала сила F; a = F/m; v = a·t; x = a·t²/2. */
(() => {
  const TC = 6;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const GB = { x: 44, y: 150, w: 286, h: 100 };

  VYDYVO.card({
    id: 'fz-04-002',
    title: 'Другий закон Ньютона: сила, маса, прискорення',
    level: 2,
    tags: ['динаміка', 'закони Ньютона', 'сила', 'маса', 'прискорення'],
    desc: 'Другий закон Ньютона: прискорення тіла прямо пропорційне результуючій зовнішній силі, спрямоване в той самий бік і обернено пропорційне масі: a = F/m. ' +
          'Одиниця сили — ньютон: 1 Н = 1 кг·м/с². ' +
          'Картка показує брусок, який починає рух зі спокою під дією сили F, і будує графік v(t); нахил графіка — це прискорення. ' +
          'Модель: матеріальна точка на гладкій поверхні, сила стала, тертя й опір відсутні.',
    formula: '<math display="block"><mi>a</mi><mo>=</mo><mfrac><mi>F</mi><mi>m</mi></mfrac><mo>,</mo><mspace width="1em"/><mi>v</mi><mo>=</mo><mi>a</mi><mi>t</mi><mo>,</mo><mspace width="1em"/><mi>x</mi><mo>=</mo><mfrac><mrow><mi>a</mi><msup><mi>t</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac></math>',
    vars: [
      ['F', 'результуюча сила', 'Н'],
      ['m', 'маса тіла', 'кг'],
      ['a', 'прискорення', 'м/с²'],
      ['v', 'швидкість (старт зі спокою)', 'м/с'],
      ['x', 'пройдений шлях', 'м']
    ],
    params: [
      { key: 'F', label: 'Сила F', unit: 'Н', min: 1, max: 20, step: 1, def: 10 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 1, max: 10, step: 1, def: 2 }
    ],
    anim: {
      view: [360, 338],
      setup(svg, lib) {
        const el = { lib, svg, sig: '' };
        el.ground = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.ground.set(0, 112, 360, 112);
        el.ticks = []; for (let i = 0; i < 12; i++) el.ticks.push(st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1.5' }));
        el.brick = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.f = lib.arrow(svg, 'F', 'force');
        el.lm = lib.text(svg, '', 'label'); el.lm.el.style.fill = 'var(--text)';
        lib.text(svg, 'Масштаб ґрунту підібрано автоматично', 'muted-label').set(8, 18);
        lib.text(svg, 'v, м/с', 'muted-label').set(6, GB.y - 8);
        lib.text(svg, 't, с', 'muted-label').set(GB.x + GB.w - 24, GB.y + GB.h + 28);
        el.full = st(lib.path(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2', strokeDasharray: '5 4' });
        el.part = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3.5' });
        el.dot = lib.circle(svg, 5, ''); el.dot.el.style.fill = 'var(--v-force)';
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, a = p.F / p.m, tau = Math.min(t % (TC + 1), TC);
        const vmax = Math.max(1, Math.ceil(a * TC)), w = 40 + 4 * p.m, xend = a * TC * TC / 2, pxm = 300 / xend;
        const sig = [vmax].join('|');
        if (el.sig !== sig) {
          if (el.ax) el.ax.el.remove();
          el.ax = lib.axes(svg, GB, { xmin: 0, xmax: TC, ymin: 0, ymax: vmax });
          el.sig = sig;
          for (const q of [el.full, el.part, el.dot]) svg.appendChild(q.el);
        }
        const v = a * tau, x = a * tau * tau / 2;
        el.ticks.forEach((q, k) => { const px = (((k * 30 - x * pxm) % 360) + 360) % 360; q.set(px, 112, px, 120); });
        el.brick.set([[180 - w / 2, 72], [180 + w / 2, 72], [180 + w / 2, 112], [180 - w / 2, 112], [180 - w / 2, 72]]);
        el.lm.set(180 - 12, 98, `${num(p.m, 0)} кг`);
        el.f.set(180 + w / 2, 92, 5 * p.F, 0);
        for (const q of [el.brick, el.lm, el.f]) svg.appendChild(q.el);
        const P = (s, y) => el.ax.toXY(s, y);
        el.full.set([P(0, 0), P(TC, a * TC)]);
        el.part.set([P(0, 0), P(tau, v)]); el.dot.set(...P(tau, v));
        el.r1.set(8, 292, `a = F/m = ${num(p.F, 0)}/${num(p.m, 0)} = ${num(a, 2)} м/с²`);
        el.r2.set(8, 310, `t = ${num(tau)} с;  v = ${num(v, 2)} м/с`);
        el.r3.set(8, 328, `шлях x = ${num(x, 2)} м`);
      }
    },
    example: p => {
      const a = p.F / p.m, t = 5, v = a * t, x = a * t * t / 2;
      return {
        given: `F = ${fmt(p.F)} Н; m = ${fmt(p.m)} кг; t = ${t} с; v₀ = 0`,
        steps: [
          `Прискорення: a = F/m = ${fmt(p.F)}/${fmt(p.m)} = ${fmt(a)} м/с²`,
          `Швидкість: v = a·t = ${fmt(a)}·${t} = ${fmt(v)} м/с`,
          `Шлях: x = a·t²/2 = ${fmt(a)}·${t * t}/2 = ${fmt(x)} м`
        ],
        answer: `a = ${fmt(a)} м/с²; v = ${fmt(v)} м/с; x = ${fmt(x)} м`
      };
    },
    apply: {
      inputs: [
        { key: 'F', label: 'Сила F', unit: 'Н', min: 0, max: 1000000, def: 10, from: 'F' },
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 1000000, def: 2, from: 'm' },
        { key: 't', label: 'Час дії сили t', unit: 'с', min: 0, max: 1000000, def: 5 }
      ],
      calc: v => {
        const a = v.F / v.m, vf = a * v.t, x = a * v.t * v.t / 2;
        return {
          warn: '',
          steps: [
            `Дано: F = ${fmt(v.F)} Н; m = ${fmt(v.m)} кг; t = ${fmt(v.t)} с; початкова швидкість 0`,
            `Прискорення: a = F/m = ${fmt(v.F)}/${fmt(v.m)} = ${fmt(a)} м/с²`,
            `Швидкість: v = a·t = ${fmt(a)}·${fmt(v.t)} = ${fmt(vf)} м/с`,
            `Шлях: x = a·t²/2 = ${fmt(x)} м`
          ],
          result: `a = ${fmt(a)} м/с²; v = ${fmt(vf)} м/с; x = ${fmt(x)} м`
        };
      },
      assumptions: [
        'F — результуюча всіх сил уздовж осі руху, стала в часі [1].',
        'Маса стала; тіло стартує зі спокою (v₀ = 0); поверхня гладка.',
        'Сила в ньютонах, маса в кілограмах, час у секундах.'
      ],
      limits: [
        'Якщо діє тертя чи опір, у F підставляють результуючу (F − тертя), а не тільки силу тяги.',
        'При швидкостях, близьких до швидкості світла, закон у такому вигляді не діє.',
        'Для змінної сили a = F(t)/m змінюється, формули v = at і x = at²/2 не діють.'
      ],
      mistakes: [
        'Підставляють у формулу окрему силу замість результуючої [1].',
        'Плутають масу (кг) і вагу (Н).',
        'Беруть m у грамах із F у ньютонах.',
        'Вважають, що більша сила дає більшу швидкість «одразу»: сила дає прискорення, швидкість зростає з часом.'
      ],
      refs: [
        { name: 'Другий закон', value: 'a = F_рез/m', src: 1 },
        { name: 'Одиниця сили', value: '1 Н = 1 кг·м/с²', src: 1 }
      ]
    },
    quiz: [
      { q: 'F = 12 Н, m = 3 кг. Яке прискорення?',
        options: ['2 м/с²', '4 м/с²', '9 м/с²', '36 м/с²'], right: 1,
        why: 'a = F/m = 12/3 = 4 м/с² [1].' },
      { q: 'Для a = 4 м/с², t = 2 с (старт зі спокою) знайдіть швидкість.',
        options: ['2 м/с', '6 м/с', '8 м/с', '16 м/с'], right: 2,
        why: 'v = a·t = 4·2 = 8 м/с.' },
      { q: 'Яким буде шлях за ті самі 2 с?',
        options: ['4 м', '8 м', '16 м', '2 м'], right: 1,
        why: 'x = a·t²/2 = 4·4/2 = 8 м.' },
      { q: 'Силу збільшили вдвічі за незмінної маси. Як змінилося прискорення?',
        options: ['Зменшилось вдвічі', 'Не змінилось', 'Збільшилось вдвічі', 'Збільшилось учетверо'], right: 2,
        why: 'a = F/m прямо пропорційне F [1].' },
      { q: 'Масу збільшили вдвічі за незмінної сили. Як змінилося прискорення?',
        options: ['Зменшилось вдвічі', 'Не змінилось', 'Збільшилось вдвічі', 'Стало нульовим'], right: 0,
        why: 'a обернено пропорційне m [1].' }
    ],
    note: 'Нахил графіка v(t) дорівнює прискоренню a = F/m: що більша маса, то положистіша лінія за тієї самої сили [1].',
    checked: '2026-12-19',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 5.3 «Newton’s Second Law»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 5.3, рівняння 5.3–5.5',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law',
      accessed: '2026-12-19'
    }]
  });
})();
