/* Картка fz-09-002. Модель: гармонічна поздовжня біжуча хвиля вздовж осі x: зміщення частинок від положення рівноваги ξ(x₀,t) = A·sin(kx₀ − ωt) уздовж x; хвиля поширюється в бік +x; v = λf; на малюнку A обмежено умовою kA < 1 (частинки не перетинаються). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const X0 = 20, PXM = 80, XW = 4, ND = 40, ROWS = [70, 86, 102, 118], BASE = 205, PY = 150, MK = 5, XH = 2;
  const calc = (A, lam, f) => ({ v: lam * f, T: 1 / f, w: 2 * Math.PI * f, k: 2 * Math.PI / lam, vmax: A * 2 * Math.PI * f });

  VYDYVO.card({
    id: 'fz-09-002',
    title: 'Поздовжня хвиля',
    level: 2,
    tags: ['хвилі', 'поздовжня хвиля', 'стиснення', 'розрідження', 'звук'],
    desc: 'У поздовжній хвилі частинки середовища коливаються вздовж напрямку поширення хвилі, утворюючи області стиснення й розрідження, що рухаються зі швидкістю хвилі. ' +
          'Звук у повітрі й більшості рідин — поздовжня хвиля; її швидкість, як і в поперечної, дорівнює v = λ·f. ' +
          'Картка показує зміщення частинок і графік ξ(x) (модель: синусоїдна хвиля, однорідне середовище без втрат, зміщення на малюнку обмежено умовою k·A < 1, щоб частинки не перетиналися).',
    formula: '<math display="block"><mi>ξ</mi><mo>(</mo><msub><mi>x</mi><mn>0</mn></msub><mo>,</mo><mi>t</mi><mo>)</mo><mo>=</mo><mi>A</mi><mi>sin</mi><mo>(</mo><mi>k</mi><msub><mi>x</mi><mn>0</mn></msub><mo>−</mo><mi>ω</mi><mi>t</mi><mo>)</mo></math>' +
             '<math display="block"><mi>v</mi><mo>=</mo><mi>λ</mi><mi>f</mi><mo>,</mo><mspace width="1em"/><mi>k</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>π</mi></mrow><mi>λ</mi></mfrac><mo>,</mo><mspace width="1em"/><mi>ω</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>f</mi></math>',
    vars: [
      ['ξ', 'зміщення частинки від рівноваги вздовж x', 'м'],
      ['x₀', 'положення рівноваги частинки', 'м'],
      ['A', 'амплітуда зміщення', 'м'],
      ['λ', 'довжина хвилі', 'м'],
      ['f', 'частота', 'Гц'],
      ['v', 'швидкість хвилі', 'м/с']
    ],
    params: [
      { key: 'A', label: 'Амплітуда зміщення A', unit: 'м', min: 0.05, max: 0.3, step: 0.05, def: 0.15 },
      { key: 'lam', label: 'Довжина хвилі λ', unit: 'м', min: 1, max: 4, step: 0.5, def: 2 },
      { key: 'f', label: 'Частота f', unit: 'Гц', min: 0.2, max: 2, step: 0.1, def: 0.5 }
    ],
    anim: {
      view: [360, 330],
      setup(svg, lib) {
        const el = { lib, svg };
        el.rows = [];
        for (let r = 0; r < ROWS.length; r++) {
          const row = [];
          for (let i = 0; i <= ND; i++) row.push(lib.circle(svg, 2.6, 'bob'));
          el.rows.push(row);
        }
        el.hl = lib.circle(svg, 4.5, 'bob'); st(el.hl, { fill: 'var(--v-force)' });
        el.hv = lib.arrow(svg, 'v_x', 'velocity');
        el.wv = lib.arrow(svg, 'v', 'velocity');
        el.base = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1' }); el.base.set(X0, BASE, X0 + PXM * XW, BASE);
        lib.text(svg, 'ξ(x)', 'muted-label').set(2, BASE - 40);
        el.cur = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2.5', fill: 'none' });
        el.cm = []; el.rf = [];
        for (let i = 0; i < MK; i++) {
          const a = lib.text(svg, 'С', 'muted-label'), b = lib.text(svg, 'Р', 'muted-label');
          a.el.style.fill = 'var(--v-force)'; b.el.style.fill = 'var(--accent)';
          el.cm.push(a); el.rf.push(b);
        }
        const mk = y => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
        el.r1 = mk(268); el.r2 = mk(286); el.r3 = mk(304); el.r4 = mk(322);
        lib.text(svg, 'С — стиснення, Р — розрідження', 'muted-label').set(8, 32);
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, c = calc(p.A, p.lam, p.f), Ae = Math.min(p.A, 0.9 * p.lam / (2 * Math.PI));
        const xi = x0 => Ae * Math.sin(c.k * x0 - c.w * t);
        for (let r = 0; r < ROWS.length; r++) for (let i = 0; i <= ND; i++) {
          const x0 = XW * i / ND;
          el.rows[r][i].set(X0 + PXM * (x0 + xi(x0)), ROWS[r]);
        }
        const hx = XH + xi(XH);
        el.hl.set(X0 + PXM * hx, ROWS[1]);
        const vx = -Ae * c.w * Math.cos(c.k * XH - c.w * t);
        el.hv.set(X0 + PXM * hx, ROWS[3] + 22, 50 * vx / Math.max(Ae * c.w, 1e-9), 0);
        el.wv.set(X0 + PXM * XW - 90, 30, 70, 0);
        const cp = [];
        for (let i = 0; i <= 160; i++) { const x = XW * i / 160; cp.push([X0 + PXM * x, BASE - PY * xi(x)]); }
        el.cur.set(cp);
        for (let i = 0; i < MK; i++) {
          const xc = ((Math.PI + c.w * t) % (2 * Math.PI)) / c.k + i * p.lam, xr = ((c.w * t) % (2 * Math.PI)) / c.k + i * p.lam;
          if (xc <= XW) el.cm[i].set(X0 + PXM * xc - 4, 52); else el.cm[i].set(-50, -50);
          if (xr <= XW) el.rf[i].set(X0 + PXM * xr - 4, 52); else el.rf[i].set(-50, -50);
        }
        for (const q of [el.hl, el.hv, el.wv]) svg.appendChild(q.el);
        el.r1.set(8, 268, `v = λ·f = ${num(c.v)} м/с;  T = ${num(c.T)} с`);
        el.r2.set(8, 286, `k = ${num(c.k)} рад/м;  ω = ${num(c.w)} рад/с`);
        el.r3.set(8, 304, `Червона частинка (x₀ = 2 м): v_x = ${num(vx)} м/с`);
        el.r4.set(8, 322, Ae < p.A - 1e-9 ? `A на малюнку обмежено до ${num(Ae, 3)} м (k·A < 1)` : `A = ${num(p.A)} м;  k·A = ${num(c.k * p.A)} (< 1)`);
      }
    },
    example: p => {
      const c = calc(p.A, p.lam, p.f);
      return {
        given: `A = ${fmt(p.A)} м; λ = ${fmt(p.lam)} м; f = ${fmt(p.f)} Гц`,
        steps: [
          `T = 1/f = ${fmt(c.T)} с`,
          `v = λ·f = ${fmt(p.lam)}·${fmt(p.f)} = ${fmt(c.v)} м/с`,
          `ω = 2πf = ${fmt(c.w)} рад/с; k = 2π/λ = ${fmt(c.k)} рад/м`,
          `Найбільша швидкість коливань частинок уздовж x: A·ω = ${fmt(c.vmax)} м/с (це не швидкість хвилі)`
        ],
        answer: `v = ${fmt(c.v)} м/с; T = ${fmt(c.T)} с; v_x,max = ${fmt(c.vmax)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'A', label: 'Амплітуда зміщення A', unit: 'м', min: 0, max: 1000, def: 0.15, from: 'A' },
        { key: 'lam', label: 'Довжина хвилі λ', unit: 'м', min: 0.000001, max: 10000000, def: 2, from: 'lam' },
        { key: 'f', label: 'Частота f', unit: 'Гц', min: 0.000001, max: 10000000, def: 0.5, from: 'f' }
      ],
      calc: v => {
        const c = calc(v.A, v.lam, v.f);
        return {
          warn: c.k * v.A >= 1 ? 'k·A ≥ 1: у такій моделі сусідні частинки перетиналися б — амплітуда задана завелика для лінійної картини.' : '',
          steps: [
            `Дано: A = ${fmt(v.A)} м; λ = ${fmt(v.lam)} м; f = ${fmt(v.f)} Гц`,
            `Період: T = 1/f = ${fmt(c.T)} с`,
            `Швидкість хвилі: v = λ·f = ${fmt(c.v)} м/с`,
            `k = 2π/λ = ${fmt(c.k)} рад/м; ω = 2πf = ${fmt(c.w)} рад/с`,
            `Найбільша швидкість частинок: A·ω = ${fmt(c.vmax)} м/с`
          ],
          result: `v = ${fmt(c.v)} м/с; T = ${fmt(c.T)} с`
        };
      },
      assumptions: [
        'Поздовжня хвиля: збурення середовища паралельне до напрямку поширення [1].',
        'Швидкість хвилі v = λ/T = λf — для хвиль усіх типів [1].',
        'Звук у повітрі та більшості рідин — поздовжня хвиля з областями стиснення (високий тиск) і розрідження (низький тиск) [2].',
        'Зміщення частинок моделюють гармонічною функцією s(x,t) = s_max·cos(kx ∓ ωt + φ) [2]; у картці використано синус — це інший вибір початкової фази φ.'
      ],
      limits: [
        'Швидкість хвилі задається властивостями середовища (для звуку в газі — температурою, складом тощо), а не довільна: у картці λ і f задають v.',
        'Модель лінійна: при k·A ≥ 1 частинки в одновимірній картині перетиналися б, тому на малюнку амплітуда обмежена.',
        'Модель одновимірна й без втрат; затухання й відбиття не враховано.',
        'Положення стиснень (θ = kx₀ − ωt = π) і розріджень (θ = 0) — наслідок моделі (стиснення там, де сусідні частинки зближуються, ∂ξ/∂x мінімальна); перевірено чисельно.'
      ],
      mistakes: [
        'Вважають, що частинки переміщуються разом із хвилею: вони коливаються навколо положення рівноваги.',
        'Плутають швидкість хвилі v із швидкістю частинок v_x = A·ω (максимум).',
        'Відносять стиснення до місця найбільшого зміщення: у цій моделі стиснення й розрідження — там, де ξ = 0, а зміщення максимальне посередині між ними.',
        'Вважають звук поперечною хвилею в повітрі: у рідинах і газах він поздовжній [2].'
      ],
      refs: [
        { name: 'Швидкість хвилі', value: 'v = λ/T = λf', src: 1 },
        { name: 'Зміщення в звуковій хвилі', value: 's(x,t) = s_max·cos(kx ∓ ωt + φ)', src: 2 }
      ]
    },
    quiz: [
      { q: 'У поздовжній хвилі частинки середовища коливаються…',
        options: ['перпендикулярно до напрямку поширення', 'вздовж напрямку поширення', 'по колу', 'не коливаються'], right: 1,
        why: 'Збурення паралельне до напрямку поширення хвилі [1].' },
      { q: 'Яка область у звуковій хвилі має підвищений тиск?',
        options: ['Розрідження', 'Стиснення', 'Вузол', 'Пучність'], right: 1,
        why: 'Стиснення — області високого тиску, розрідження — низького [2].' },
      { q: 'λ = 2 м, f = 0,5 Гц. Яка швидкість хвилі?',
        options: ['4 м/с', '1 м/с', '0,25 м/с', '2,5 м/с'], right: 1,
        why: 'v = λ·f = 2·0,5 = 1 м/с [1].' },
      { q: 'Яка з хвиль у повітрі є поздовжньою?',
        options: ['Звукова', 'Хвиля на поверхні струни', 'Хвиля на воді (гребінь)', 'Жодна'], right: 0,
        why: 'Звук у повітрі — поздовжня хвиля [2].' },
      { q: 'Чи переміщуються частинки повітря разом зі звуковою хвилею на великі відстані?',
        options: ['Так, зі швидкістю хвилі', 'Ні, вони коливаються біля положення рівноваги', 'Так, зі швидкістю світла', 'Лише в рідинах'], right: 1,
        why: 'У хвилі поширюється збурення, а частинки зміщуються лише навколо положень рівноваги [1].' }
    ],
    note: 'Поздовжню хвилю легко побачити за червоною частинкою: вона коливається вздовж осі x, а області стиснення (С) та розрідження (Р) біжать уздовж x зі швидкістю хвилі v = λf.',
    checked: '2026-12-21',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 16.1 «Traveling Waves»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 16.1, рівняння 16.1, означення поздовжньої хвилі',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/16-1-traveling-waves',
      accessed: '2026-12-21'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 17.1 «Sound Waves»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 17.1, рівняння 17.1–17.2; стиснення й розрідження',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/17-1-sound-waves',
      accessed: '2026-12-21'
    }]
  });
})();
