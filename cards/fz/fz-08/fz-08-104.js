/* Картка fz-08-104. Додаткова до fz-08-004 (за планом). Модель: усталені вимушені коливання, A = (F₀/m)/√((ω₀² − ω²)² + (2βω)²), ω_рез = √(ω₀² − 2β²); в анімації m = 1 кг, k = 100 Н/м. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const spring = (path, x0, x1, y, h) => { const pts = [[x0, y], [x0 + 8, y]]; for (let i = 1; i < 20; i++) pts.push([x0 + 8 + (x1 - x0 - 16) * i / 20, y + (i % 2 ? -h : h)]); pts.push([x1 - 8, y], [x1, y]); path.set(pts); };
  const TAU = 2 * Math.PI;
  const amp = (m, k, beta, F0, w) => (F0 / m) / Math.sqrt((k / m - w * w) ** 2 + (2 * beta * w) ** 2);
  const calc = (m, k, beta, F0, f) => {
    const w0 = Math.sqrt(k / m), w = TAU * f, q = w0 * w0 - 2 * beta * beta;
    return { f0: w0 / TAU, fr: q > 0 ? Math.sqrt(q) / TAU : null, A: amp(m, k, beta, F0, w), lag: Math.atan2(2 * beta * w, w0 * w0 - w * w) };
  };

  VYDYVO.card({
    id: 'fz-08-104',
    title: 'Вимушені коливання та резонанс (за планом)',
    level: 4,
    tags: ['резонанс', 'вимушені коливання', 'резонансна частота', 'резонансна крива', 'згасання'],
    desc: 'Зовнішня періодична сила змушує тіло коливатися з її частотою. Амплітуда найбільша на резонансній частоті, яка за наявності згасання трохи нижча за власну. ' +
          'Відмінність від картки fz-08-004: рівень 4, вводять β, обчислюється резонансна частота в герцах, показано сім’ю кривих для різних β.',
    formula: '<math display="block"><mtable columnalign="left"><mtr><mtd><mi>A</mi><mo>=</mo><mfrac><mrow><msub><mi>F</mi><mn>0</mn></msub><mo>/</mo><mi>m</mi></mrow><msqrt><msup><mrow><mo>(</mo><msubsup><mi>ω</mi><mn>0</mn><mn>2</mn></msubsup><mo>−</mo><msup><mi>ω</mi><mn>2</mn></msup><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><mn>2</mn><mi>β</mi><mi>ω</mi><mo>)</mo></mrow><mn>2</mn></msup></msqrt></mfrac></mtd></mtr><mtr><mtd><msub><mi>ω</mi><mtext>рез</mtext></msub><mo>=</mo><msqrt><msubsup><mi>ω</mi><mn>0</mn><mn>2</mn></msubsup><mo>−</mo><mn>2</mn><msup><mi>β</mi><mn>2</mn></msup></msqrt></mtd></mtr></mtable></math>',
    vars: [['A', 'амплітуда', 'м'], ['F₀', 'амплітуда сили', 'Н'], ['ω₀', 'власна колова частота √(k/m)', 'рад/с'], ['ω', 'колова частота сили 2πf', 'рад/с'], ['β', 'згасання b/2m', '1/с']],
    params: [
      { key: 'f', label: 'Частота сили f', unit: 'Гц', min: 0.1, max: 3, step: 0.05, def: 1.2 },
      { key: 'beta', label: 'Згасання β', unit: '1/с', min: 0.3, max: 5, step: 0.1, def: 1 },
      { key: 'F0', label: 'Амплітуда сили F₀', unit: 'Н', min: 0.5, max: 5, step: 0.5, def: 1 }
    ],
    anim: {
      view: [360, 420],
      setup(svg, lib) {
        const el = { lib, svg, fam: [] };
        el.drv = lib.el(svg, 'rect'); el.drv.style.fill = 'var(--v-force)';
        el.rod = st(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '4' });
        el.sp = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2', fill: 'none' });
        el.glow = lib.circle(svg, 20, ''); st(el.glow, { fill: 'var(--accent)' });
        el.blk = lib.el(svg, 'rect'); el.blk.style.fill = 'var(--accent)';
        lib.line(svg, '').set(8, 92, 352, 92);
        lib.text(svg, 'сила', 'muted-label').set(8, 108); lib.text(svg, 'тіло', 'muted-label').set(228, 108);
        st(lib.path(svg, ''), { stroke: 'var(--muted)', fill: 'none' }).set([[30, 130], [30, 310], [345, 310]]);
        lib.text(svg, 'A(f)', 'muted-label').set(4, 124); lib.text(svg, '3 Гц', 'muted-label').set(322, 326);
        for (let i = 0; i < 4; i++) el.fam.push(st(lib.path(svg, ''), { stroke: 'var(--muted)', fill: 'none', opacity: '0.45' }));
        el.cur = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3', fill: 'none' });
        el.res = st(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeDasharray: '4 3' }); el.lr = lib.text(svg, 'f_рез', 'muted-label');
        el.dot = lib.circle(svg, 7, 'bob');
        el.r1 = info(lib, svg, 348); el.r2 = info(lib, svg, 366); el.r3 = info(lib, svg, 384); el.r4 = info(lib, svg, 402);
        return el;
      },
      frame(t, p, el) {
        const m = 1, k = 100, c = calc(m, k, p.beta, p.F0, p.f), w = TAU * p.f;
        const peak = c.fr === null ? p.F0 / k : amp(m, k, p.beta, p.F0, TAU * c.fr);
        const drive = Math.cos(w * t), x = Math.cos(w * t - c.lag), a = 62 * c.A / Math.max(peak, c.A);
        const dx = 45 + 12 * drive, bx = 230 + a * x;
        el.lib.attr(el.drv, { x: dx - 14, y: 45, width: 14, height: 30 });
        el.rod.set(8, 60, dx - 14, 60);
        spring(el.sp, dx, bx - 20, 60, 12);
        el.glow.set(bx, 60); el.glow.el.setAttribute('r', 20 + 26 * c.A / Math.max(peak, c.A)); el.glow.el.style.opacity = '0.18';
        el.lib.attr(el.blk, { x: bx - 20, y: 36, width: 40, height: 54 });
        const top = Math.max(peak, p.F0 / k) * 1.1, X = f => 30 + 315 * f / 3, Y = v => 310 - 170 * Math.min(v / top, 1.05);
        const curve = b => { const q = []; for (let i = 0; i <= 150; i++) { const f = 3 * i / 150; q.push([X(f), Y(amp(m, k, b, p.F0, TAU * f))]); } return q; };
        [0.5, 1, 2, 4].forEach((b, i) => el.fam[i].set(curve(b)));
        el.cur.set(curve(p.beta));
        const show = c.fr !== null; el.res.el.style.display = el.lr.el.style.display = show ? '' : 'none';
        if (show) { el.res.set(X(c.fr), 135, X(c.fr), 310); el.lr.set(X(c.fr) + 4, 144); }
        el.dot.set(X(p.f), Y(c.A));
        el.r1.set(8, 348, `A = ${fmt(c.A)} м; відставання ${num(c.lag * 180 / Math.PI, 0)}°`);
        el.r2.set(8, 366, `f₀ = ${fmt(c.f0)} Гц; f_рез = ${show ? fmt(c.fr) + ' Гц' : 'немає піку'}`);
        el.r3.set(8, 384, 'сірі криві: β = 0,5; 1; 2; 4 1/с');
        el.r4.set(8, 402, 'm = 1 кг, k = 100 Н/м; масштаб умовний');
      }
    },
    example: p => {
      const c = calc(1, 100, p.beta, p.F0, p.f);
      const fr = c.fr === null ? 'піку немає (β ≥ ω₀/√2)' : fmt(c.fr) + ' Гц';
      return { given: `m = 1 кг; k = 100 Н/м; β = ${fmt(p.beta)} 1/с; F₀ = ${fmt(p.F0)} Н; f = ${fmt(p.f)} Гц`, steps: [`f₀ = √(k/m)/2π = ${fmt(c.f0)} Гц`, `f_рез = √(ω₀² − 2β²)/2π = ${fr}`, `A = (F₀/m)/√((ω₀² − ω²)² + (2βω)²) = ${fmt(c.A)} м`], answer: `f_рез = ${fr}; A = ${fmt(c.A)} м` };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.000001, max: 1000000, def: 1 },
        { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 0.000001, max: 1000000000, def: 100 },
        { key: 'beta', label: 'Згасання β', unit: '1/с', min: 0.000001, max: 100000, def: 1, from: 'beta' },
        { key: 'F0', label: 'Амплітуда сили F₀', unit: 'Н', min: 0, max: 1000000000, def: 1, from: 'F0' },
        { key: 'f', label: 'Частота сили f', unit: 'Гц', min: 0, max: 1000000000, def: 1.2, from: 'f' }
      ],
      calc: v => {
        const c = calc(v.m, v.k, v.beta, v.F0, v.f);
        const fr = c.fr === null ? 'піку немає (β ≥ ω₀/√2)' : fmt(c.fr) + ' Гц';
        return { warn: '', steps: [`Дано: m = ${fmt(v.m)} кг; k = ${fmt(v.k)} Н/м; β = ${fmt(v.beta)} 1/с; F₀ = ${fmt(v.F0)} Н; f = ${fmt(v.f)} Гц`, `f₀ = √(k/m)/2π = ${fmt(c.f0)} Гц`, `f_рез = √(ω₀² − 2β²)/2π = ${fr}`, `A = ${fmt(c.A)} м`], result: `f₀ = ${fmt(c.f0)} Гц; f_рез = ${fr}; A = ${fmt(c.A)} м` };
      },
      assumptions: ['Усталений режим; амплітуда за рівнянням 23.6.6, де b/m = 2β [1].', 'Максимум амплітуди за ω = √(ω₀² − 2β²), якщо β < ω₀/√2 [1].', 'Зсув фаз за рівнянням 23.6.7 [1].'],
      limits: ['Перехідний процес після ввімкнення сили не показано.', 'Пружина лінійна, опір пропорційний швидкості.', 'У реальних конструкціях великі амплітуди виходять за межі лінійної моделі.'],
      mistakes: ['Вважають, що резонанс завжди точно на власній частоті.', 'Плутають ω (рад/с) і f (Гц).', 'Плутають β із b.'],
      refs: [{ name: 'Амплітуда вимушених коливань', value: 'x₀ = (F₀/m)/√((bω/m)² + (ω₀² − ω²)²)', src: 1 }]
    },
    quiz: [
      { q: 'Зі зростанням β пік резонансної кривої…', options: ['вищий', 'нижчий', 'не змінюється'], right: 1, why: 'Знаменник росте [1].' },
      { q: 'Резонансна частота порівняно з власною (β > 0)…', options: ['нижча', 'вища', 'дорівнює'], right: 0, why: 'ω_рез = √(ω₀² − 2β²) [1].' },
      { q: 'F₀ подвоїли. Амплітуда…', options: ['не зміниться', 'подвоїться', 'зросте вчетверо'], right: 1, why: 'A пропорційна F₀ [1].' },
      { q: 'Дуже мала частота сили. Амплітуда близька до…', options: ['F₀/k', '0', 'нескінченності'], right: 0, why: 'Статичне зміщення.' },
      { q: 'З якою частотою коливається тіло в усталеному режимі?', options: ['Власною', 'Частотою сили'], right: 1, why: 'x = x₀cos(ωt + φ) [1].' }
    ],
    note: 'Ведіть повзунок частоти через f_рез: тіло розгойдується найсильніше.',
    related: ['fz-08-004', 'fz-08-103'],
    checked: '2026-12-24',
    sources: [{ author: 'Peter Dourmashkin (MIT)', title: 'Classical Mechanics, 23.6 «Forced Damped Oscillator»', publisher: 'MIT OpenCourseWare / Physics LibreTexts', year: 2013, pages: 'рівняння 23.6.5–23.6.7', url: 'https://phys.libretexts.org/Bookshelves/Classical_Mechanics/Classical_Mechanics_(Dourmashkin)/23:_Simple_Harmonic_Motion/23.06:_Forced_Damped_Oscillator', accessed: '2026-12-24' }]
  });
})();
