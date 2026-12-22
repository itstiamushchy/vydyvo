/* Картка fz-05-002. Модель: брусок маси m ковзає по горизонтальній поверхні з початковою швидкістю v0; f = μ·N = μ·m·g; гальмує зі сталим a = μ·g; g = 9,8 м/с². */
(() => {
  const G = 9.8;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };

  VYDYVO.card({
    id: 'fz-05-002',
    title: 'Сила тертя ковзання F = μN',
    level: 2,
    tags: ['динаміка', 'тертя ковзання', 'гальмівний шлях', 'коефіцієнт тертя'],
    desc: 'Коли тіло ковзає по поверхні, на нього діє сила тертя ковзання, спрямована проти руху: f = μ·N, де N — сила нормальної реакції опори. ' +
          'На горизонтальній поверхні N = m·g, тому f = μ·m·g, прискорення гальмування a = f/m = μ·g не залежить від маси, а гальмівний шлях s = v₀²/(2μg). ' +
          'Картка показує брусок, що гальмує, зі стрілками сил N і f. ' +
          'Модель: сухе тертя, μ стале й не залежить від швидкості, поверхня горизонтальна, g = 9,8 м/с².',
    formula: '<math display="block"><mi>f</mi><mo>=</mo><mi>μ</mi><mi>N</mi><mo>=</mo><mi>μ</mi><mi>m</mi><mi>g</mi><mo>,</mo><mspace width="1em"/><mi>a</mi><mo>=</mo><mi>μ</mi><mi>g</mi><mo>,</mo><mspace width="1em"/><mi>s</mi><mo>=</mo><mfrac><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mrow><mn>2</mn><mi>μ</mi><mi>g</mi></mrow></mfrac></math>',
    vars: [
      ['m', 'маса бруска', 'кг'],
      ['μ', 'коефіцієнт тертя ковзання', '—'],
      ['v₀', 'початкова швидкість', 'м/с'],
      ['N', 'сила нормальної реакції, N = mg', 'Н'],
      ['f', 'сила тертя ковзання', 'Н'],
      ['a', 'прискорення гальмування', 'м/с²'],
      ['s', 'гальмівний шлях', 'м']
    ],
    params: [
      { key: 'm',  label: 'Маса m', unit: 'кг', min: 1, max: 20, step: 1, def: 5 },
      { key: 'mu', label: 'Коефіцієнт тертя μ', unit: '', min: 0.05, max: 1, step: 0.05, def: 0.3 },
      { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 1, max: 20, step: 1, def: 10 }
    ],
    anim: {
      view: [360, 258],
      setup(svg, lib) {
        const el = { lib, svg };
        el.ground = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.ground.set(0, 112, 360, 112);
        el.ticks = []; for (let i = 0; i < 12; i++) el.ticks.push(st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1.5' }));
        el.b = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.b.set([[150, 72], [210, 72], [210, 112], [150, 112], [150, 72]]);
        el.n = lib.arrow(svg, 'N', 'force'); el.f = lib.arrow(svg, 'f', 'force'); el.v = lib.arrow(svg, 'v', 'velocity');
        lib.text(svg, 'Ґрунт рухається назад, масштаб автоматичний', 'muted-label').set(8, 18);
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk(); el.r4 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, N = p.m * G, f = p.mu * N, a = p.mu * G, ts = p.v0 / a, s = p.v0 * p.v0 / (2 * a);
        const pxm = Math.min(40, 250 / s), tau = t % (ts + 1.2), tt = Math.min(tau, ts);
        const v = p.v0 - a * tt, x = p.v0 * tt - a * tt * tt / 2, moving = tau < ts;
        el.ticks.forEach((q, k) => { const px = (((k * 30 - x * pxm) % 360) + 360) % 360; q.set(px, 112, px, 120); });
        el.n.set(165, 72, 0, -0.3 * N);
        el.f.set(150, 104, moving ? -0.4 * f : 0, 0);
        el.v.set(180, 140, 5 * v, 0);
        for (const q of [el.b, el.n, el.f, el.v]) svg.appendChild(q.el);
        el.r1.set(8, 176, `N = mg = ${num(N)} Н;  f = μN = ${num(f)} Н`);
        el.r2.set(8, 194, `a = μg = ${num(a, 2)} м/с²;  v = ${num(v)} м/с`);
        el.r3.set(8, 212, `пройдено ${num(x)} м із s = v₀²/(2μg) = ${num(s)} м`);
        el.r4.set(8, 230, 'шлях гальмування від маси не залежить');
      }
    },
    example: p => {
      const N = p.m * G, f = p.mu * N, a = p.mu * G, s = p.v0 * p.v0 / (2 * a);
      return {
        given: `m = ${fmt(p.m)} кг; μ = ${fmt(p.mu)}; v₀ = ${fmt(p.v0)} м/с; g = 9,8 м/с²`,
        steps: [
          `N = mg = ${fmt(p.m)}·9,8 = ${fmt(N)} Н`,
          `f = μN = ${fmt(p.mu)}·${fmt(N)} = ${fmt(f)} Н`,
          `a = f/m = μg = ${fmt(a)} м/с²`,
          `s = v₀²/(2a) = ${fmt(p.v0 * p.v0)}/(2·${fmt(a)}) = ${fmt(s)} м`
        ],
        answer: `f = ${fmt(f)} Н; a = ${fmt(a)} м/с²; s = ${fmt(s)} м`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 1000000, def: 5, from: 'm' },
        { key: 'mu', label: 'Коефіцієнт тертя μ', unit: '', min: 0.001, max: 5, def: 0.3, from: 'mu' },
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 0, max: 100000, def: 10, from: 'v0' }
      ],
      calc: v => {
        const N = v.m * G, f = v.mu * N, a = v.mu * G, s = v.v0 * v.v0 / (2 * a);
        return {
          warn: '',
          steps: [
            `Дано: m = ${fmt(v.m)} кг; μ = ${fmt(v.mu)}; v₀ = ${fmt(v.v0)} м/с; g = 9,8 м/с²`,
            `N = mg = ${fmt(N)} Н`,
            `Сила тертя: f = μN = ${fmt(f)} Н`,
            `Прискорення гальмування: a = f/m = ${fmt(a)} м/с²`,
            `Гальмівний шлях: s = v₀²/(2a) = ${fmt(s)} м`
          ],
          result: `f = ${fmt(f)} Н; a = ${fmt(a)} м/с²; s = ${fmt(s)} м`
        };
      },
      assumptions: [
        'f = μ·N для тіла, що ковзає; μ — коефіцієнт тертя ковзання для даної пари поверхонь [1].',
        'Горизонтальна поверхня, N = mg; інших горизонтальних сил (тяга, опір повітря) немає.',
        'μ стале протягом гальмування; g = 9,8 м/с².'
      ],
      limits: [
        'Значення μ залежить від матеріалів і стану поверхонь (суха, мокра, обмерзла): його треба брати для конкретних умов, а не припускати.',
        'На похилій поверхні N ≠ mg (див. картку «Похила площина»).',
        'Реальний гальмівний шлях транспорту залежить також від часу реакції, технічного стану гальм і шин; ця модель їх не враховує.'
      ],
      mistakes: [
        'Вважають, що гальмівний шлях залежить від маси: m скорочується, a = μg.',
        'Забувають, що шлях зростає як v₀²: подвоєння швидкості збільшує шлях учетверо.',
        'Беруть N = m (кг) замість N = mg (Н).',
        'Напрям сили тертя ковзання вказують за рухом: вона спрямована проти руху [1].'
      ],
      refs: [
        { name: 'Тертя ковзання', value: 'f_k = μ_k·N', src: 1 },
        { name: 'Напрям', value: 'проти відносного руху поверхонь', src: 1 }
      ]
    },
    quiz: [
      { q: 'm = 5 кг, μ = 0,4, g = 9,8 м/с². Яка сила тертя ковзання?',
        options: ['2 Н', '19,6 Н', '49 Н', '12,25 Н'], right: 1,
        why: 'f = μmg = 0,4·5·9,8 = 19,6 Н [1].' },
      { q: 'Яке прискорення гальмування в тій самій задачі?',
        options: ['0,4 м/с²', '3,92 м/с²', '9,8 м/с²', '19,6 м/с²'], right: 1,
        why: 'a = f/m = μg = 0,4·9,8 = 3,92 м/с².' },
      { q: 'v₀ = 10 м/с, a = 3,92 м/с². Який гальмівний шлях?',
        options: ['≈ 12,8 м', '≈ 25,5 м', '≈ 2,6 м', '≈ 39 м'], right: 0,
        why: 's = v₀²/(2a) = 100/7,84 ≈ 12,8 м.' },
      { q: 'Масу бруска збільшили вдвічі (μ і v₀ ті самі). Як змінився гальмівний шлях?',
        options: ['Збільшився вдвічі', 'Зменшився вдвічі', 'Не змінився', 'Збільшився учетверо'], right: 2,
        why: 'a = μg не залежить від m, тому s = v₀²/(2μg) не змінюється.' },
      { q: 'Початкову швидкість збільшили вдвічі. Як змінився гальмівний шлях?',
        options: ['×2', '×4', '×1/2', 'Не змінився'], right: 1,
        why: 's ∝ v₀²: при подвоєнні v₀ шлях зростає в 4 рази.' }
    ],
    note: 'Ключовий результат: прискорення гальмування a = μg і гальмівний шлях s = v₀²/(2μg) не залежать від маси, а від швидкості залежать квадратично.',
    checked: '2026-12-19',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 6.2 «Friction»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 6.2, рівняння 6.2',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/6-2-friction',
      accessed: '2026-12-19'
    }]
  });
})();
