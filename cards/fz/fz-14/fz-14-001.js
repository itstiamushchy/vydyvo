/* Картка fz-14-001. Модель: омічний резистор сталого опору (стала температура), проводи, прилади й джерело ідеальні; I = U/R, P = UI. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const wire = (lib, svg, pts) => { const w = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2', fill: 'none' }); w.set(pts); return w; };
  const res = (lib, svg, x, y, name) => {
    const r = lib.el(svg, 'rect'); lib.attr(r, { x: x - 26, y: y - 10, width: 52, height: 20 }); r.style.fill = 'var(--muted)';
    lib.text(svg, name, 'muted-label').set(x - 8, y - 15);
  };
  const source = (lib, svg, x, y) => {
    const g = lib.el(svg, 'rect'); lib.attr(g, { x: x - 20, y: y - 14, width: 40, height: 28 }); g.style.fill = 'var(--accent)'; g.style.fillOpacity = '0.35';
    lib.text(svg, '+', 'label').set(x - 34, y - 8); lib.text(svg, '−', 'label').set(x + 24, y - 8);
  };
  const dots = (lib, svg, pts, n) => {
    const len = [], q = [];
    let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); len.push(l); L += l; }
    for (let i = 0; i < n; i++) q.push(lib.circle(svg, 3.2, 'bob'));
    return shift => q.forEach((c, i) => {
      let s = ((shift + i * L / n) % L + L) % L, k = 0;
      while (k < len.length - 1 && s > len[k]) { s -= len[k]; k++; }
      const u = len[k] ? s / len[k] : 0;
      c.set(pts[k][0] + (pts[k + 1][0] - pts[k][0]) * u, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * u);
    });
  };
  const speed = I => I > 0 ? 12 + 30 * Math.log10(1 + I * 5) : 0;
  const calc = (U, R) => ({ I: U / R, P: U * U / R });

  VYDYVO.card({
    id: 'fz-14-001',
    title: 'Закон Ома для ділянки кола',
    level: 1,
    tags: ['електрика', 'закон Ома', 'струм', 'напруга', 'опір'],
    desc: 'Сила струму в омічному провіднику пропорційна напрузі на ньому й обернено пропорційна його опору. ' +
          'Картка показує коло з джерелом, резистором, амперметром і вольтметром (модель: опір сталий за сталої температури, проводи, прилади й джерело ідеальні).',
    formula: '<math display="block"><mi>I</mi><mo>=</mo><mfrac><mi>U</mi><mi>R</mi></mfrac><mo>,</mo><mspace width="1em"/><mi>P</mi><mo>=</mo><mi>U</mi><mi>I</mi></math>',
    vars: [['I', 'сила струму', 'А'], ['U', 'напруга на ділянці', 'В'], ['R', 'опір', 'Ом'], ['P', 'потужність', 'Вт']],
    params: [
      { key: 'U', label: 'Напруга U', unit: 'В', min: 0, max: 24, step: 0.5, def: 12 },
      { key: 'R', label: 'Опір R', unit: 'Ом', min: 1, max: 100, step: 1, def: 10 }
    ],
    anim: {
      view: [360, 290],
      setup(svg, lib) {
        const el = { lib, svg };
        const loop = [[40, 50], [320, 50], [320, 160], [40, 160], [40, 50]];
        wire(lib, svg, loop); wire(lib, svg, [[120, 160], [120, 205], [240, 205], [240, 160]]);
        source(lib, svg, 180, 50); res(lib, svg, 180, 160, 'R');
        const meter = (x, y, n) => { const c = lib.circle(svg, 14, ''); c.set(x, y); st(c, { fill: 'var(--muted)' }); lib.text(svg, n, 'label').set(x - 5, y + 5); };
        el.dots = dots(lib, svg, loop, 22);
        meter(320, 105, 'A'); meter(180, 205, 'V');
        el.r1 = info(lib, svg, 244); el.r2 = info(lib, svg, 262); el.r3 = info(lib, svg, 280);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.U, p.R);
        el.dots(speed(c.I) * t);
        el.r1.set(8, 244, `амперметр: I = U/R = ${sci(c.I)} А`);
        el.r2.set(8, 262, `вольтметр: U = ${num(p.U, 1)} В`);
        el.r3.set(8, 280, `P = UI = ${sci(c.P)} Вт`);
      }
    },
    example: p => {
      const c = calc(p.U, p.R);
      return { given: `U = ${fmt(p.U)} В; R = ${fmt(p.R)} Ом`, steps: [`I = U/R = ${fmt(p.U)}/${fmt(p.R)} = ${sci(c.I)} А`, `P = UI = ${sci(c.P)} Вт`], answer: `I = ${sci(c.I)} А; P = ${sci(c.P)} Вт` };
    },
    apply: {
      inputs: [
        { key: 'U', label: 'Напруга U', unit: 'В', min: 0, max: 1000000000, def: 12, from: 'U' },
        { key: 'R', label: 'Опір R', unit: 'Ом', min: 0.000001, max: 1000000000, def: 10, from: 'R' }
      ],
      calc: v => {
        const c = calc(v.U, v.R);
        return { warn: '', steps: [`Дано: U = ${fmt(v.U)} В; R = ${fmt(v.R)} Ом`, `I = U/R = ${sci(c.I)} А`, `P = UI = ${sci(c.P)} Вт`], result: `I = ${sci(c.I)} А; P = ${sci(c.P)} Вт` };
      },
      assumptions: [
        'I = U/R для омічних матеріалів; опір залежить від температури, тому він сталий лише за сталої температури [1].',
        'P = IU [2].',
        'Амперметр має дуже малий опір, вольтметр дуже великий; тут їх прийнято ідеальними [3].',
        'Опором проводів і внутрішнім опором джерела знехтувано [4].',
        'Точки на схемі показують електрони: вони рухаються проти умовного напряму струму; швидкість умовна й значно прискорена [5].'
      ],
      limits: [
        'Для неомічних елементів (діод, транзистор) пропорційність не виконується [1].',
        'Нагрівання резистора змінює його опір [1].',
        'Картка не перевіряє допустиму потужність конкретного резистора: дивіться паспортні дані.'
      ],
      mistakes: ['Підставляють кОм замість Ом без переведення.', 'Вмикають амперметр паралельно.', 'Вважають, що опір залежить від напруги в омічному провіднику.'],
      refs: [{ name: 'Закон Ома', value: 'I = U/R', src: 1 }]
    },
    quiz: [
      { q: 'Напругу подвоїли, R сталий. Струм…', options: ['подвоїться', 'не зміниться', 'зменшиться вдвічі'], right: 0, why: 'I = U/R [1].' },
      { q: 'U = 12 В, R = 6 Ом. I = ?', options: ['0,5 А', '2 А', '72 А'], right: 1, why: '12/6 = 2 А.' },
      { q: 'Як вмикають вольтметр?', options: ['Послідовно', 'Паралельно ділянці'], right: 1, why: 'Вольтметр вимірює напругу на ділянці [3].' },
      { q: 'U = 10 В, I = 0,5 А. P = ?', options: ['5 Вт', '20 Вт', '0,05 Вт'], right: 0, why: 'P = UI [2].' },
      { q: 'Чи є діод омічним елементом?', options: ['Так', 'Ні'], right: 1, why: 'Залежність I(U) нелінійна [1].' }
    ],
    note: 'Амперметр увімкнено послідовно, вольтметр паралельно резистору.',
    related: ['fz-14-002', 'fz-14-003', 'fz-14-004'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 9.4 «Ohm’s Law»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 9.4', url: 'https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 9.5 «Electrical Energy and Power»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 9.5, рівняння 9.12–9.13', url: 'https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 10.4 «Electrical Measuring Instruments»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 10.4', url: 'https://openstax.org/books/university-physics-volume-2/pages/10-4-electrical-measuring-instruments', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 10.2 «Resistors in Series and Parallel»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 10.2', url: 'https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 9.2 «Model of Conduction in Metals»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 9.2, дрейфова швидкість', url: 'https://openstax.org/books/university-physics-volume-2/pages/9-2-model-of-conduction-in-metals', accessed: '2026-12-23' }]
  });
})();
