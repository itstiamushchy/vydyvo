/* Картка fz-08-004. Модель: вантаж m = 1 кг на пружині k = 40 Н/м під дією гармонічної сили F₀·cos(ωt) і сили опору −b·v, b = 2mβ; усталені коливання x = A(ω)·cos(ωt − δ). A = (F₀/m)/√((ω₀² − ω²)² + 4β²ω²). */
(() => {
  const M0 = 1, K0 = 40, FM = 3, XC = 180, GB = { x: 44, y: 124, w: 286, h: 96 };
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const amp = (m, k, beta, F0, w) => { const w0s = k / m; return (F0 / m) / Math.sqrt((w0s - w * w) ** 2 + 4 * beta * beta * w * w); };
  const res = (m, k, beta) => { const d = k / m - 2 * beta * beta; return d > 0 ? Math.sqrt(d) : 0; };
  const phase = (m, k, beta, w) => Math.atan2(2 * beta * w, k / m - w * w) * 180 / Math.PI;

  VYDYVO.card({
    id: 'fz-08-004',
    title: 'Вимушені коливання та резонанс',
    level: 4,
    tags: ['вимушені коливання', 'резонанс', 'власна частота', 'амплітуда', 'згасання', 'резонансна крива'],
    desc: 'Під дією періодичної сили F₀·cos(ωt) система після перехідного процесу коливається з частотою сили, а амплітуда залежить від співвідношення ω і власної частоти ω₀ = √(k/m). ' +
          'Коли частота сили наближається до власної, амплітуда різко зростає — резонанс; чим менше згасання, тим вищий і вужчий пік. Без опору амплітуда в моделі необмежена. ' +
          'Модель: m = 1 кг, k = 40 Н/м, опір F = −b·v (b = 2mβ), усталений режим; точне положення піка ω_рез = √(ω₀² − 2β²) виведено з формули амплітуди.',
    formula: '<math display="block"><mi>A</mi><mo>=</mo><mfrac><msub><mi>F</mi><mn>0</mn></msub><msqrt><mrow><msup><mi>m</mi><mn>2</mn></msup><msup><mrow><mo>(</mo><msup><mi>ω</mi><mn>2</mn></msup><mo>−</mo><msubsup><mi>ω</mi><mn>0</mn><mn>2</mn></msubsup><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup><msup><mi>ω</mi><mn>2</mn></msup></mrow></msqrt></mfrac></math>' +
             '<math display="block"><msub><mi>ω</mi><mi>рез</mi></msub><mo>=</mo><msqrt><mrow><msubsup><mi>ω</mi><mn>0</mn><mn>2</mn></msubsup><mo>−</mo><mn>2</mn><msup><mi>β</mi><mn>2</mn></msup></mrow></msqrt></math>',
    vars: [
      ['F₀', 'амплітуда зовнішньої сили', 'Н'],
      ['m', 'маса вантажу', 'кг'],
      ['k', 'жорсткість пружини', 'Н/м'],
      ['ω₀', 'власна кутова частота, √(k/m)', 'рад/с'],
      ['ω, f', 'кутова частота й частота сили (ω = 2πf)', 'рад/с; Гц'],
      ['b, β', 'коефіцієнт опору; β = b/(2m)', 'кг/с; 1/с'],
      ['A', 'амплітуда усталених коливань', 'м'],
      ['δ', 'відставання коливань за фазою від сили', '°']
    ],
    params: [
      { key: 'fd', label: 'Частота сили f', unit: 'Гц', min: 0.1, max: 3, step: 0.05, def: 0.8 },
      { key: 'beta', label: 'Коефіцієнт згасання β', unit: '1/с', min: 0.1, max: 2, step: 0.05, def: 0.5 },
      { key: 'F0', label: 'Амплітуда сили F₀', unit: 'Н', min: 1, max: 20, step: 1, def: 10 }
    ],
    anim: {
      view: [360, 372],
      setup(svg, lib) {
        const el = { lib, svg, sig: '' };
        el.wall = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '3' }); el.wall.set(20, 30, 20, 74);
        el.floor = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.floor.set(20, 74, 350, 74);
        el.eq = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1', strokeDasharray: '4 4' }); el.eq.set(XC, 22, XC, 74);
        el.spr = lib.spring(svg, ''); st(el.spr, { stroke: 'var(--text)', strokeWidth: '2' });
        el.blk = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.F = lib.arrow(svg, 'F', 'force');
        lib.text(svg, 'Масштаб сцени умовний; час реальний', 'muted-label').set(8, 12);
        lib.text(svg, 'A, м', 'muted-label').set(6, GB.y - 8);
        lib.text(svg, 'f, Гц', 'muted-label').set(GB.x + GB.w - 26, GB.y + GB.h + 28);
        el.f0 = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1.5', strokeDasharray: '4 4' });
        el.t0 = lib.text(svg, 'f₀', 'label'); el.t0.el.style.fill = 'var(--text)';
        el.dot = lib.circle(svg, 5, 'bob');
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r = [0, 1, 2, 3, 4].map(mk);
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, w0 = Math.sqrt(K0 / M0), w = 2 * Math.PI * p.fd, wr = res(M0, K0, p.beta);
        const Af = f => amp(M0, K0, p.beta, p.F0, 2 * Math.PI * f), sig = [p.beta, p.F0].join('|');
        let ym = 0; for (let i = 0; i <= 300; i++) ym = Math.max(ym, Af(FM * i / 300));
        if (el.sig !== sig) {
          if (el.ax) el.ax.el.remove();
          if (el.cv) el.cv.el.remove();
          el.ax = lib.axes(svg, GB, { xmin: 0, xmax: FM, ymin: 0, ymax: ym * 1.1 });
          el.cv = lib.plot(el.ax, ''); el.cv.el.classList.remove('plot'); Object.assign(el.cv.el.style, { stroke: 'var(--accent)', strokeWidth: '2.5' }); el.cv.set(Af);
          el.sig = sig;
        }
        const A = Af(p.fd), dl = phase(M0, K0, p.beta, w), x = A * Math.cos(w * t - dl * Math.PI / 180), sc = 55 / ym, px = XC + sc * x, bw = 44;
        el.blk.set([[px - bw / 2, 74], [px + bw / 2, 74], [px + bw / 2, 38], [px - bw / 2, 38], [px - bw / 2, 74]]);
        el.spr.set(20, 56, px - bw / 2, 56);
        el.F.set(px + bw / 2, 56, 40 * Math.cos(w * t) * p.F0 / 20 + 1e-4, 0);
        const [hx] = el.ax.toXY(w0 / (2 * Math.PI), 0), [, y0] = el.ax.toXY(0, 0), [, y1] = el.ax.toXY(0, ym * 1.1);
        el.f0.set(hx, y0, hx, y1); el.t0.set(hx + 3, y1 + 12, 'f₀');
        const [dx, dy] = el.ax.toXY(p.fd, A); el.dot.set(dx, dy);
        for (const o of [el.f0, el.t0, el.blk, el.F, el.dot]) svg.appendChild(o.el);
        el.r[0].set(8, 262, `f₀ = ${num(w0 / 2 / Math.PI, 3)} Гц;  f_рез = ${num(wr / 2 / Math.PI, 3)} Гц`);
        el.r[1].set(8, 280, `f = ${num(p.fd, 2)} Гц: A = ${num(A, 3)} м`);
        el.r[2].set(8, 298, `A(f_рез) = ${num(Af(wr / 2 / Math.PI), 3)} м;  A(0) = F₀/k = ${num(p.F0 / K0, 3)} м`);
        el.r[3].set(8, 316, `відставання за фазою δ = ${num(dl, 1)}°`);
        el.r[4].set(8, 334, `b = 2mβ = ${num(2 * M0 * p.beta, 2)} кг/с;  m = 1 кг, k = 40 Н/м`);
      }
    },
    example: p => {
      const w = 2 * Math.PI * p.fd, w0 = Math.sqrt(K0 / M0), wr = res(M0, K0, p.beta), A = amp(M0, K0, p.beta, p.F0, w);
      const b = 2 * M0 * p.beta;
      return {
        given: `m = 1 кг; k = 40 Н/м; β = ${fmt(p.beta)} 1/с; F₀ = ${fmt(p.F0)} Н; f = ${fmt(p.fd)} Гц`,
        steps: [
          `Власна частота: ω₀ = √(k/m) = ${fmt(w0)} рад/с; f₀ = ω₀/2π = ${fmt(w0 / 2 / Math.PI)} Гц`,
          `Коефіцієнт опору: b = 2mβ = ${fmt(b)} кг/с; ω = 2πf = ${fmt(w)} рад/с`,
          `Амплітуда: A = F₀ / √(m²(ω² − ω₀²)² + b²ω²) = ${fmt(A)} м`,
          `Положення піка: ω_рез = √(ω₀² − 2β²) = ${fmt(wr)} рад/с; f_рез = ${fmt(wr / 2 / Math.PI)} Гц`,
          `Статична відповідь (f → 0): F₀/k = ${fmt(p.F0 / K0)} м`
        ],
        answer: `A(${fmt(p.fd)} Гц) = ${fmt(A)} м; f_рез = ${fmt(wr / 2 / Math.PI)} Гц`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.000001, max: 1000000, def: 1 },
        { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 0.000001, max: 1000000000, def: 40 },
        { key: 'beta', label: 'Коефіцієнт згасання β = b/(2m)', unit: '1/с', min: 0.000001, max: 1000000, def: 0.5, from: 'beta' },
        { key: 'fd', label: 'Частота сили f', unit: 'Гц', min: 0, max: 1000000, def: 0.8, from: 'fd' },
        { key: 'F0', label: 'Амплітуда сили F₀', unit: 'Н', min: 0, max: 1000000, def: 10, from: 'F0' }
      ],
      calc: v => {
        const w0 = Math.sqrt(v.k / v.m), w = 2 * Math.PI * v.fd, b = 2 * v.m * v.beta, wr = res(v.m, v.k, v.beta);
        const A = amp(v.m, v.k, v.beta, v.F0, w), dl = phase(v.m, v.k, v.beta, w), Ar = wr > 0 ? amp(v.m, v.k, v.beta, v.F0, wr) : null;
        const peak = wr > 0 ? `Положення піка: ω_рез = √(ω₀² − 2β²) = ${fmt(wr)} рад/с; f_рез = ${fmt(wr / 2 / Math.PI)} Гц; A(f_рез) = ${fmt(Ar)} м` : 'Піка немає: 2β² ≥ ω₀², амплітуда спадає з частотою від A(0) = F₀/k';
        return {
          warn: v.beta >= w0 ? 'β ≥ ω₀: система перезгашена, вільних коливань немає; формула усталеної амплітуди все одно справджується.' : '',
          steps: [
            `Дано: m = ${fmt(v.m)} кг; k = ${fmt(v.k)} Н/м; β = ${fmt(v.beta)} 1/с; f = ${fmt(v.fd)} Гц; F₀ = ${fmt(v.F0)} Н`,
            `Власна частота: ω₀ = √(k/m) = ${fmt(w0)} рад/с; f₀ = ${fmt(w0 / 2 / Math.PI)} Гц`,
            `Коефіцієнт опору: b = 2mβ = ${fmt(b)} кг/с; ω = 2πf = ${fmt(w)} рад/с`,
            `Амплітуда на частоті f: A = F₀ / √(m²(ω² − ω₀²)² + b²ω²) = ${fmt(A)} м`,
            `Відставання коливань від сили за фазою: δ = ${fmt(dl)}°`,
            peak,
            `Статична відповідь: A(0) = F₀/k = ${fmt(v.F0 / v.k)} м`
          ],
          result: `f₀ = ${fmt(w0 / 2 / Math.PI)} Гц; ${wr > 0 ? 'f_рез = ' + fmt(wr / 2 / Math.PI) + ' Гц; ' : ''}A(f) = ${fmt(A)} м`
        };
      },
      assumptions: [
        'Усталена амплітуда: A = F₀ / √(m²(ω² − ω₀²)² + b²ω²), ω₀ = √(k/m) [1].',
        'Амплітуда велика, коли частота сили наближається до власної; найменше згасання дає найвищий і найвужчий пік; при b → 0 амплітуда необмежено зростає [1].',
        'Сила опору пропорційна швидкості, F = −b·v; β = b/(2m) [2].',
        'Для зсуву піка ω_рез = √(ω₀² − 2β²) — виведення з умови dA/dω = 0 для формули [1]; фазове відставання δ = arctg(2βω/(ω₀² − ω²)) — те саме виведення.'
      ],
      limits: [
        'Описано лише усталений режим: перехідний процес після увімкнення сили не розглядається.',
        'Лінійна модель: опір ∝ швидкості, пружина за законом Гука; у реальних системах за великих амплітуд це порушується.',
        'Резонанс може руйнувати конструкції, тому для реальних споруд і машин потрібні окремі розрахунки та норми; картка дає лише оцінку для лінійної системи.',
        'Сцена прив’язана до m = 1 кг і k = 40 Н/м; інші значення задаються у блоці «Застосувати».'
      ],
      mistakes: [
        'Вважають, що пік завжди точно на ω₀: при помітному згасанні він трохи зміщений униз до ω_рез.',
        'Плутають частоту f (Гц) і кутову ω (рад/с): у формулі амплітуди стоїть ω = 2πf.',
        'Підставляють β замість b у формулу амплітуди: b = 2mβ.',
        'Вважають, що амплітуда залежить лише від сили: вона визначається ще й близькістю до ω₀ та згасанням.'
      ],
      refs: [
        { name: 'Усталена амплітуда', value: 'A = F₀/√(m²(ω² − ω₀²)² + b²ω²)', src: 1 },
        { name: 'Власна частота', value: 'ω₀ = √(k/m)', src: 1 },
        { name: 'Сила опору', value: 'F = −b·v', src: 2 }
      ]
    },
    quiz: [
      { q: 'Для m = 1 кг, k = 40 Н/м яка власна частота f₀?',
        options: ['≈ 1,0 Гц', '≈ 6,3 Гц', '≈ 0,16 Гц', '40 Гц'], right: 0,
        why: 'ω₀ = √40 ≈ 6,32 рад/с; f₀ = ω₀/2π ≈ 1,0 Гц [1].' },
      { q: 'Як змінюється резонансний пік при зменшенні згасання?',
        options: ['Стає вищим і вужчим', 'Стає нижчим і ширшим', 'Зміщується до нуля', 'Зникає'], right: 0,
        why: 'Чим менше згасання, тим вищий і вужчий пік [1].' },
      { q: 'F₀ = 10 Н, k = 40 Н/м. Яке зміщення за дуже повільної дії сили (f → 0)?',
        options: ['0,25 м', '4 м', '0,025 м', '10 м'], right: 0,
        why: 'При ω → 0: A = F₀/(mω₀²) = F₀/k = 10/40 = 0,25 м.' },
      { q: 'Що відбувається з амплітудою за f = f₀ при дуже малому опорі?',
        options: ['Різко зростає', 'Дорівнює нулю', 'Не залежить від опору', 'Дорівнює F₀/k'], right: 0,
        why: 'При b → 0 амплітуда необмежено зростає [1].' },
      { q: 'Яке відставання коливань від сили за фазою точно на частоті ω = ω₀?',
        options: ['90°', '0°', '180°', '45°'], right: 0,
        why: 'δ = arctg(2βω/(ω₀² − ω²)); при ω = ω₀ знаменник нуль, δ = 90°.' }
    ],
    note: 'Щоб уникнути резонансу, змінюють власну частоту системи (масу, жорсткість) або вводять згасання (демпфери). Щоб використати його, налаштовують власну частоту на частоту потрібного сигналу — так працюють резонансні контури й камертони.',
    related: ['fz-08-003', 'fz-08-002', 'fz-08-001'],
    checked: '2026-12-20',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 15.6 «Forced Oscillations»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 15.6, рівняння 15.27–15.29, рис. 15.31',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations',
      accessed: '2026-12-20'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 15.5 «Damped Oscillations»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 15.5, F = −b·v, α = b/2m',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/15-5-damped-oscillations',
      accessed: '2026-12-20'
    }]
  });
})();
