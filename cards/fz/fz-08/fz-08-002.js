/* Картка fz-08-002. Модель: ідеальна невагома пружина (закон Гука) і вантаж маси m на гладкій горизонтальній поверхні; x = A·cos(ωt), ω = √(k/m); тертя й опору повітря немає. */
(() => {
  const SC = 350, XC = 180, GB = { x: 44, y: 112, w: 286, h: 70 };
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const calc = (m, k, A) => {
    const w = Math.sqrt(k / m), T = 2 * Math.PI / w;
    return { w, T, f: 1 / T, E: k * A * A / 2, vm: A * w };
  };

  VYDYVO.card({
    id: 'fz-08-002',
    title: 'Пружинний маятник і енергія коливань',
    level: 2,
    tags: ['пружинний маятник', 'період', 'енергія коливань', 'жорсткість', 'гармонічні коливання'],
    desc: 'Вантаж на пружині коливається з періодом T = 2π·√(m/k): він росте з масою й спадає із жорсткістю пружини, а від амплітуди не залежить. ' +
          'Повна енергія коливань E = kA²/2 стала: у крайніх точках вона вся потенціальна, у положенні рівноваги — вся кінетична, E_к + E_п = E. ' +
          'Найбільша швидкість v_max = A·ω = A·√(k/m) досягається в положенні рівноваги. Модель: ідеальна пружина, гладка поверхня, малі деформації за законом Гука.',
    formula: '<math display="block"><mi>T</mi><mo>=</mo><mn>2</mn><mi>π</mi><msqrt><mfrac><mi>m</mi><mi>k</mi></mfrac></msqrt></math>' +
             '<math display="block"><mi>E</mi><mo>=</mo><mfrac><mrow><mi>k</mi><msup><mi>A</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac><mo>,</mo><mspace width="1em"/><msub><mi>v</mi><mi>max</mi></msub><mo>=</mo><mi>A</mi><mi>ω</mi></math>',
    vars: [
      ['m', 'маса вантажу', 'кг'],
      ['k', 'жорсткість пружини', 'Н/м'],
      ['A', 'амплітуда (найбільше зміщення)', 'м'],
      ['ω', 'кутова частота, ω = √(k/m)', 'рад/с'],
      ['T', 'період', 'с'],
      ['f', 'частота, f = 1/T', 'Гц'],
      ['E', 'повна енергія коливань', 'Дж'],
      ['v_max', 'найбільша швидкість', 'м/с']
    ],
    params: [
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.5, max: 5, step: 0.5, def: 1 },
      { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 10, max: 100, step: 5, def: 40 },
      { key: 'A', label: 'Амплітуда A', unit: 'м', min: 0.02, max: 0.2, step: 0.01, def: 0.1 }
    ],
    anim: {
      view: [360, 388],
      setup(svg, lib) {
        const el = { lib, svg, sig: '' };
        el.wall = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '3' }); el.wall.set(20, 22, 20, 66);
        el.floor = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.floor.set(20, 66, 350, 66);
        el.eq = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1', strokeDasharray: '4 4' }); el.eq.set(XC, 16, XC, 66);
        el.spr = lib.spring(svg, ''); st(el.spr, { stroke: 'var(--text)', strokeWidth: '2' });
        el.blk = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.dot = lib.circle(svg, 5, 'bob');
        lib.text(svg, 'Масштаб сцени умовний; час реальний', 'muted-label').set(8, 12);
        lib.text(svg, 'x, м', 'muted-label').set(6, GB.y - 6);
        lib.text(svg, 't, с', 'muted-label').set(GB.x + GB.w - 22, GB.y + GB.h + 28);
        el.pe = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.6', stroke: 'none' });
        el.ke = st(lib.path(svg, ''), { fill: 'var(--v-force)', fillOpacity: '0.6', stroke: 'none' });
        el.tp = lib.text(svg, 'E_п', 'label'); el.tk = lib.text(svg, 'E_к', 'label');
        for (const q of [el.tp, el.tk]) q.el.style.fill = 'var(--text)';
        lib.text(svg, 'Повна енергія E (стала): E_п + E_к', 'muted-label').set(30, 230);
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r = [0, 1, 2, 3, 4].map(mk);
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, c = calc(p.m, p.k, p.A), W2 = 2 * c.T, sig = [p.m, p.k, p.A].join('|');
        if (el.sig !== sig) {
          if (el.ax) el.ax.el.remove();
          if (el.cv) el.cv.el.remove();
          el.ax = lib.axes(svg, GB, { xmin: 0, xmax: W2, ymin: -p.A, ymax: p.A });
          el.cv = lib.plot(el.ax, ''); el.cv.el.classList.remove('plot'); Object.assign(el.cv.el.style, { stroke: 'var(--accent)', strokeWidth: '2.5' }); el.cv.set(x => p.A * Math.cos(c.w * x));
          el.sig = sig;
        }
        const x = p.A * Math.cos(c.w * t), v = -p.A * c.w * Math.sin(c.w * t), tm = t % W2;
        const px = XC + SC * x, bw = 44;
        el.blk.set([[px - bw / 2, 66], [px + bw / 2, 66], [px + bw / 2, 30], [px - bw / 2, 30], [px - bw / 2, 66]]);
        el.spr.set(20, 48, px - bw / 2, 48);
        const [mx, my] = el.ax.toXY(tm, x); el.dot.set(mx, my);
        const Ep = p.k * x * x / 2, Ek = c.E - Ep, w0 = 30, wt = 300, wp = wt * Ep / c.E, YB = 238;
        el.pe.set([[w0, YB], [w0 + wp, YB], [w0 + wp, YB + 22], [w0, YB + 22], [w0, YB]]);
        el.ke.set([[w0 + wp, YB], [w0 + wt, YB], [w0 + wt, YB + 22], [w0 + wp, YB + 22], [w0 + wp, YB]]);
        el.tp.set(w0 + 4, YB + 40, 'E_п'); el.tk.set(w0 + wt - 28, YB + 40, 'E_к');
        for (const o of [el.blk, el.dot]) svg.appendChild(o.el);
        el.r[0].set(8, 296, `x = ${num(x, 3)} м;  v = ${num(v, 2)} м/с`);
        el.r[1].set(8, 314, `E_п = ${num(Ep, 3)} Дж;  E_к = ${num(Math.max(Ek, 0), 3)} Дж`);
        el.r[2].set(8, 332, `E = kA²/2 = ${num(c.E, 3)} Дж (стала)`);
        el.r[3].set(8, 350, `T = ${num(c.T, 3)} с;  f = ${num(c.f, 3)} Гц`);
        el.r[4].set(8, 368, `v_max = Aω = ${num(c.vm, 3)} м/с (при x = 0)`);
      }
    },
    example: p => {
      const c = calc(p.m, p.k, p.A);
      return {
        given: `m = ${fmt(p.m)} кг; k = ${fmt(p.k)} Н/м; A = ${fmt(p.A)} м`,
        steps: [
          `Кутова частота: ω = √(k/m) = √(${fmt(p.k)}/${fmt(p.m)}) = ${fmt(c.w)} рад/с`,
          `Період: T = 2π/ω = 2π·√(m/k) = ${fmt(c.T)} с; частота f = 1/T = ${fmt(c.f)} Гц`,
          `Повна енергія: E = kA²/2 = ${fmt(p.k)}·${fmt(p.A)}²/2 = ${fmt(c.E)} Дж`,
          `Найбільша швидкість: v_max = A·ω = ${fmt(p.A)}·${fmt(c.w)} = ${fmt(c.vm)} м/с`
        ],
        answer: `T = ${fmt(c.T)} с; f = ${fmt(c.f)} Гц; E = ${fmt(c.E)} Дж; v_max = ${fmt(c.vm)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса вантажу m', unit: 'кг', min: 0.000001, max: 1000000, def: 1, from: 'm' },
        { key: 'k', label: 'Жорсткість пружини k', unit: 'Н/м', min: 0.000001, max: 1000000000, def: 40, from: 'k' },
        { key: 'A', label: 'Амплітуда A', unit: 'м', min: 0, max: 1000, def: 0.1, from: 'A' }
      ],
      calc: v => {
        const c = calc(v.m, v.k, v.A);
        return {
          warn: '',
          steps: [
            `Дано: m = ${fmt(v.m)} кг; k = ${fmt(v.k)} Н/м; A = ${fmt(v.A)} м`,
            `Кутова частота: ω = √(k/m) = ${fmt(c.w)} рад/с`,
            `Період: T = 2π·√(m/k) = ${fmt(c.T)} с`,
            `Частота: f = 1/T = ${fmt(c.f)} Гц`,
            `Повна енергія: E = kA²/2 = ${fmt(c.E)} Дж`,
            `Найбільша швидкість: v_max = A·ω = ${fmt(c.vm)} м/с`,
            `Перевірка: m·v_max²/2 = ${fmt(v.m * c.vm * c.vm / 2)} Дж = E`
          ],
          result: `T = ${fmt(c.T)} с; f = ${fmt(c.f)} Гц; E = ${fmt(c.E)} Дж; v_max = ${fmt(c.vm)} м/с`
        };
      },
      assumptions: [
        'Період T = 2π·√(m/k), частота f = 1/T, кутова частота ω = √(k/m) [1].',
        'Найбільша швидкість v_max = A·ω [1]; повна енергія E = kA²/2 стала [2].',
        'У будь-який момент E = ½mv² + ½kx² [2].',
        'Пружина ідеальна й невагома, діє закон Гука; тертя й опору повітря немає.'
      ],
      limits: [
        'Закон Гука справджується лише для малих деформацій: за надто великої амплітуди пружина вже не лінійна.',
        'Маса самої пружини не враховується: модель точна, якщо вона значно менша за масу вантажу.',
        'Для вертикальної пружини вага вантажу лише зміщує положення рівноваги; період за цією ж формулою — виведення в межах моделі.',
        'Тертя й опір повітря не враховано, тому амплітуда й енергія сталі (див. картку fz-08-003).'
      ],
      mistakes: [
        'Вважають, що період залежить від амплітуди: у формулі T її немає [1].',
        'Підставляють масу в грамах або жорсткість у Н/см: потрібні кг і Н/м.',
        'Плутають кутову частоту ω (рад/с) із частотою f (Гц): f = ω/2π.',
        'Забувають піднести амплітуду до квадрата у виразі E = kA²/2.'
      ],
      refs: [
        { name: 'Період', value: 'T = 2π·√(m/k)', src: 1 },
        { name: 'Кутова частота', value: 'ω = √(k/m)', src: 1 },
        { name: 'Найбільша швидкість', value: 'v_max = A·ω', src: 1 },
        { name: 'Повна енергія', value: 'E = kA²/2', src: 2 }
      ]
    },
    quiz: [
      { q: 'Вантаж 1 кг на пружині 100 Н/м. Який період коливань?',
        options: ['≈ 0,63 с', '≈ 6,3 с', '≈ 0,16 с', '≈ 1,6 с'], right: 0,
        why: 'T = 2π·√(1/100) = 2π/10 ≈ 0,63 с [1].' },
      { q: 'Жорсткість пружини збільшили в 4 рази. Як змінився період?',
        options: ['Зменшився вдвічі', 'Збільшився вдвічі', 'Зменшився вчетверо', 'Не змінився'], right: 0,
        why: 'T пропорційний 1/√k, а √4 = 2: період вдвічі менший.' },
      { q: 'Амплітуду збільшили вдвічі. Що буде з періодом і енергією?',
        options: ['Період той самий, енергія ×4', 'Період ×2, енергія ×2', 'Період той самий, енергія ×2', 'Період ×4, енергія ×4'], right: 0,
        why: 'Період від A не залежить [1], а E = kA²/2 зростає в 4 рази [2].' },
      { q: 'm = 0,5 кг, k = 50 Н/м, A = 0,1 м. Яка найбільша швидкість?',
        options: ['1 м/с', '0,5 м/с', '10 м/с', '0,1 м/с'], right: 0,
        why: 'ω = √(50/0,5) = 10 рад/с; v_max = A·ω = 0,1·10 = 1 м/с [1].' },
      { q: 'У якому положенні кінетична енергія вантажу найбільша?',
        options: ['У положенні рівноваги', 'У крайніх точках', 'Посередині між ними', 'У всіх однакова'], right: 0,
        why: 'У положенні рівноваги x = 0, E_п = 0, і вся енергія E = kA²/2 кінетична [2].' }
    ],
    note: 'Для визначення маси за коливаннями (наприклад, у невагомості) вимірюють період вантажу на пружині з відомим k: m = k·T²/(4π²). Підвішений на пружині вантаж коливається з тим самим періодом, що й на гладкому столі.',
    related: ['fz-08-001', 'fz-06-002', 'fz-08-003'],
    checked: '2026-12-20',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 15.1 «Simple Harmonic Motion»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 15.1, рівняння 15.3, 15.7, 15.9–15.11',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion',
      accessed: '2026-12-20'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 15.2 «Energy in Simple Harmonic Motion»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 15.2, E = ½kA², K = ½mv², U = ½kx²',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/15-2-energy-in-simple-harmonic-motion',
      accessed: '2026-12-20'
    }]
  });
})();
