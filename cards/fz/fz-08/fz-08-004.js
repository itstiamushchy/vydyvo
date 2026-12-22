/* Картка fz-08-004. Модель: усталені вимушені коливання тягарця маси m на пружині жорсткістю k = 100 Н/м під дією гармонічної сили F = F₀·cos(ωt) з опором F = −b·v; амплітуда A = F₀/√(m²(ω² − ω₀²)² + b²ω²); перехідний процес не враховано. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const K = 100, XEQ = 190, WALL = 30, BW = 30, GB = { x: 44, y: 150, w: 296, h: 110 }, WMAX = 20;
  const amp = (m, k, b, F0, w) => F0 / Math.sqrt(m * m * Math.pow(w * w - k / m, 2) + b * b * w * w);
  const delta = (m, k, b, w) => Math.atan2(b * w, m * (k / m - w * w));   // x = A·cos(ωt − δ), сила F₀·cos(ωt)

  VYDYVO.card({
    id: 'fz-08-004',
    title: 'Вимушені коливання та резонанс',
    level: 3,
    tags: ['коливання', 'вимушені коливання', 'резонанс', 'амплітуда', 'згасання'],
    desc: 'Під дією періодичної сили система коливається з частотою цієї сили, а амплітуда усталених коливань залежить від співвідношення частоти ω сили й власної частоти ω₀ = √(k/m). ' +
          'Найбільша амплітуда виникає, коли частота сили збігається з власною частотою системи (резонанс); чим менше згасання, тим вищий і вужчий пік. ' +
          'Картка показує резонансну криву A(ω) і рух тягарця (модель: лінійний опір, k = 100 Н/м, усталений режим; зміщення тягарця на малюнку показано в масштабі до піку).',
    formula: '<math display="block"><mi>A</mi><mo>=</mo><mfrac><msub><mi>F</mi><mn>0</mn></msub><msqrt><mrow><msup><mi>m</mi><mn>2</mn></msup><msup><mrow><mo>(</mo><msup><mi>ω</mi><mn>2</mn></msup><mo>−</mo><msubsup><mi>ω</mi><mn>0</mn><mn>2</mn></msubsup><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup><msup><mi>ω</mi><mn>2</mn></msup></mrow></msqrt></mfrac></math>' +
             '<math display="block"><msub><mi>ω</mi><mn>0</mn></msub><mo>=</mo><msqrt><mfrac><mi>k</mi><mi>m</mi></mfrac></msqrt><mo>,</mo><mspace width="1em"/><mi>A</mi><mo>(</mo><msub><mi>ω</mi><mn>0</mn></msub><mo>)</mo><mo>=</mo><mfrac><msub><mi>F</mi><mn>0</mn></msub><mrow><mi>b</mi><msub><mi>ω</mi><mn>0</mn></msub></mrow></mfrac></math>',
    vars: [
      ['F₀', 'амплітуда зовнішньої сили', 'Н'],
      ['ω', 'колова частота зовнішньої сили', 'рад/с'],
      ['ω₀', 'власна колова частота, √(k/m)', 'рад/с'],
      ['m', 'маса тягарця', 'кг'],
      ['b', 'коефіцієнт опору (F = −b·v)', 'кг/с'],
      ['A', 'амплітуда усталених коливань', 'м']
    ],
    params: [
      { key: 'w', label: 'Частота сили ω', unit: 'рад/с', min: 1, max: 20, step: 0.5, def: 8 },
      { key: 'b', label: 'Опір b', unit: 'кг/с', min: 0.5, max: 10, step: 0.5, def: 2 },
      { key: 'F0', label: 'Амплітуда сили F₀', unit: 'Н', min: 0.5, max: 5, step: 0.5, def: 1 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.5, max: 2, step: 0.1, def: 1 }
    ],
    anim: {
      view: [360, 346],
      setup(svg, lib) {
        const el = { lib, svg };
        el.wall = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '4' }); el.wall.set(WALL, 40, WALL, 100);
        el.floor = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.floor.set(WALL, 100, 350, 100);
        el.sp = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2', fill: 'none' });
        el.blk = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.35', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.F = lib.arrow(svg, 'F', 'force');
        lib.text(svg, 'A, м', 'muted-label').set(6, GB.y - 8);
        lib.text(svg, 'ω, рад/с', 'muted-label').set(GB.x + GB.w - 50, GB.y + GB.h + 20);
        el.curve = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2.5', fill: 'none' });
        el.w0 = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1' }); el.w0.el.setAttribute('stroke-dasharray', '4 4');
        el.w0t = lib.text(svg, 'ω₀', 'muted-label');
        el.dot = lib.circle(svg, 6, 'bob');
        const mk = y => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
        el.r1 = mk(298); el.r2 = mk(316); el.r3 = mk(334);
        el.sig = '';
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, w0 = Math.sqrt(K / p.m), A = amp(p.m, K, p.b, p.F0, p.w);
        const sig = [p.m, p.b, p.F0].join('|');
        if (el.sig !== sig) {
          if (el.ax) el.ax.el.remove();
          let pk = 0;
          for (let i = 0; i <= 240; i++) pk = Math.max(pk, amp(p.m, K, p.b, p.F0, 0.1 + (WMAX - 0.1) * i / 240));
          el.pk = pk;
          el.ax = lib.axes(svg, GB, { xmin: 0, xmax: WMAX, ymin: 0, ymax: pk * 1.15 });
          const cv = [];
          for (let i = 0; i <= 240; i++) { const w = 0.1 + (WMAX - 0.1) * i / 240; cv.push(el.ax.toXY(w, amp(p.m, K, p.b, p.F0, w))); }
          el.curve.set(cv);
          const [x0, y0] = el.ax.toXY(w0, 0), [, y1] = el.ax.toXY(w0, pk * 1.15);
          el.w0.set(x0, y0, x0, y1); el.w0t.set(x0 - 8, y1 + 12);
          for (const q of [el.w0, el.curve]) svg.appendChild(q.el);
          el.sig = sig;
        }
        const d = delta(p.m, K, p.b, p.w);
        const x = A * Math.cos(p.w * t - d), Fs = p.F0 * Math.cos(p.w * t);
        const cx = XEQ + 80 * x / el.pk, L = cx - BW / 2, n = 12, pts = [[WALL, 70]];
        for (let i = 0; i < n; i++) pts.push([WALL + (L - WALL) * (i + 0.5) / n, 70 + (i % 2 ? 9 : -9)]);
        pts.push([L, 70]);
        el.sp.set(pts);
        el.blk.set([[L, 100], [L + BW, 100], [L + BW, 40], [L, 40], [L, 100]]);
        el.F.set(cx, 120, 50 * Fs / p.F0, 0);
        const [dx, dy] = el.ax.toXY(p.w, A);
        el.dot.set(dx, dy);
        for (const q of [el.blk, el.F, el.dot]) svg.appendChild(q.el);
        el.r1.set(8, 298, `ω₀ = ${num(w0)} рад/с;  ω = ${num(p.w, 1)} рад/с;  ω/ω₀ = ${num(p.w / w0)}`);
        el.r2.set(8, 316, `A = ${num(A * 100, 2)} см;  A_стат = F₀/k = ${num(p.F0 / K * 100, 2)} см`);
        el.r3.set(8, 334, `Зсув фази: x відстає від сили на ${num(d * 180 / Math.PI, 0)}°`);
      }
    },
    example: p => {
      const w0 = Math.sqrt(K / p.m), A = amp(p.m, K, p.b, p.F0, p.w), Ar = p.F0 / (p.b * w0);
      return {
        given: `m = ${fmt(p.m)} кг; k = 100 Н/м; b = ${fmt(p.b)} кг/с; F₀ = ${fmt(p.F0)} Н; ω = ${fmt(p.w)} рад/с`,
        steps: [
          `ω₀ = √(k/m) = ${fmt(w0)} рад/с`,
          `m²(ω² − ω₀²)² = ${fmt(p.m * p.m * Math.pow(p.w * p.w - w0 * w0, 2))}; b²ω² = ${fmt(p.b * p.b * p.w * p.w)}`,
          `A = F₀/√(…) = ${fmt(A)} м = ${fmt(A * 100)} см`,
          `У резонансі (ω = ω₀): A_рез = F₀/(b·ω₀) = ${fmt(Ar)} м; відношення A/A_рез = ${fmt(A / Ar)}`
        ],
        answer: `A = ${fmt(A)} м; A_рез = ${fmt(Ar)} м`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 100000, def: 1, from: 'm' },
        { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 0.01, max: 10000000, def: 100 },
        { key: 'b', label: 'Коефіцієнт опору b', unit: 'кг/с', min: 0.0001, max: 100000, def: 2, from: 'b' },
        { key: 'F0', label: 'Амплітуда сили F₀', unit: 'Н', min: 0, max: 10000000, def: 1, from: 'F0' },
        { key: 'w', label: 'Частота сили ω', unit: 'рад/с', min: 0, max: 100000, def: 8, from: 'w' }
      ],
      calc: v => {
        const w0 = Math.sqrt(v.k / v.m), A = amp(v.m, v.k, v.b, v.F0, v.w), Ar = v.F0 / (v.b * w0);
        return {
          warn: '',
          steps: [
            `Дано: m = ${fmt(v.m)} кг; k = ${fmt(v.k)} Н/м; b = ${fmt(v.b)} кг/с; F₀ = ${fmt(v.F0)} Н; ω = ${fmt(v.w)} рад/с`,
            `Власна частота: ω₀ = √(k/m) = ${fmt(w0)} рад/с (f₀ = ${fmt(w0 / (2 * Math.PI))} Гц)`,
            `Амплітуда: A = F₀/√(m²(ω² − ω₀²)² + b²ω²) = ${fmt(A)} м`,
            `Амплітуда в резонансі: A_рез = F₀/(b·ω₀) = ${fmt(Ar)} м`,
            `Статичне зміщення від F₀: F₀/k = ${fmt(v.F0 / v.k)} м`
          ],
          result: `A = ${fmt(A)} м; A_рез = ${fmt(Ar)} м`
        };
      },
      assumptions: [
        'Усталені вимушені коливання: A = F₀/√(m²(ω² − ω₀²)² + b²ω²) [1].',
        'Найбільша амплітуда — коли частота сили дорівнює власній частоті; амплітуда в резонансі A_max = F₀/(b·ω) [1].',
        'Чим менше згасання, тим вищий і вужчий резонансний пік; при b = 0 амплітуда в моделі нескінченна [1].'
      ],
      limits: [
        'Модель лінійна (F = −kx, F = −bv); у реальних системах при великих амплітудах з’являються нелінійні ефекти.',
        'Показано лише усталений режим; перехідний процес на початку дії сили не враховано.',
        'Положення піку: джерело вважає його при ω₀; для сильного згасання точний максимум A(ω) зміщений трохи нижче ω₀ (у картці крива будується за точною формулою).',
        'У реальній системі амплітуда в резонансі обмежена опором, тому «нескінченна» амплітуда — наслідок моделі без згасання.'
      ],
      mistakes: [
        'Вважають, що амплітуда залежить лише від F₀: вона визначається ще співвідношенням ω/ω₀ та b.',
        'Беруть ω у Гц, а ω₀ — у рад/с: ω = 2πf.',
        'Вважають, що в резонансі амплітуда завжди нескінченна: вона скінченна, якщо b > 0 [1].',
        'Плутають власну частоту системи й частоту згасаючих коливань: вони збігаються лише при b → 0.'
      ],
      refs: [
        { name: 'Амплітуда усталених коливань', value: 'A = F₀/√(m²(ω² − ω₀²)² + b²ω²)', src: 1 },
        { name: 'Власна частота', value: 'ω₀ = √(k/m)', src: 1 },
        { name: 'Амплітуда в резонансі', value: 'A_max = F₀/(b·ω)', src: 1 }
      ]
    },
    quiz: [
      { q: 'За якої умови виникає резонанс у моделі зі слабким згасанням?',
        options: ['ω набагато менша за ω₀', 'ω збігається з ω₀', 'ω набагато більша за ω₀', 'F₀ дуже велика'], right: 1,
        why: 'Максимальна амплітуда виникає, коли частота сили дорівнює власній частоті системи [1].' },
      { q: 'm = 1 кг, k = 100 Н/м. Яка власна частота ω₀?',
        options: ['100 рад/с', '10 рад/с', '1 рад/с', '0,1 рад/с'], right: 1,
        why: 'ω₀ = √(k/m) = √100 = 10 рад/с [1].' },
      { q: 'При ω = ω₀ = 10 рад/с, b = 2 кг/с, F₀ = 1 Н яка амплітуда?',
        options: ['0,5 м', '0,05 м', '0,2 м', '0,005 м'], right: 1,
        why: 'A = F₀/(b·ω) = 1/(2·10) = 0,05 м [1].' },
      { q: 'Як зміниться амплітуда в резонансі, якщо b зменшити вдвічі (F₀ та ω₀ ті самі)?',
        options: ['Зменшиться вдвічі', 'Зросте вдвічі', 'Не зміниться', 'Зросте вчетверо'], right: 1,
        why: 'A_рез = F₀/(b·ω): при b/2 амплітуда подвоюється [1].' },
      { q: 'Як змінюється резонансний пік зі зменшенням згасання?',
        options: ['Нижчий і ширший', 'Вищий і вужчий', 'Вищий і ширший', 'Не змінюється'], right: 1,
        why: 'Найбільший відгук — при найменшому згасанні; чим менше згасання, тим вужчий резонанс [1].' }
    ],
    note: 'Резонанс — не «особливий» режим, а максимум на кривій A(ω). Зі зростанням опору пік знижується й розширюється [1].',
    checked: '2026-12-21',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 15.6 «Forced Oscillations»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 15.6, рівняння 15.27–15.29',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations',
      accessed: '2026-12-21'
    }]
  });
})();
