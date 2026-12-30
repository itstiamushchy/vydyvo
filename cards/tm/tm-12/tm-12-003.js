/* Картка tm-12-003. Вертикальне падіння з опором F = b·v, g = 9,81 м/с², виштовхувальна сила не враховується. Додатний напрям — униз. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const fill = (el, f, s, op) => { el.el.style.fill = f; if (s) { el.el.style.stroke = s; el.el.style.strokeWidth = '2'; } if (op !== undefined) el.el.style.opacity = op; return el; };
  const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  const G = 9.81;
  const solve = (m, b, v0, t) => { const tau = m / b, vl = G * tau; return { tau, vl, v: vl + (v0 - vl) * Math.exp(-t / tau) }; };
  VYDYVO.card({
    id: 'tm-12-003',
    title: 'Сила, що залежить від швидкості (опір)',
    level: 3,
    tags: ['динаміка точки', 'опір середовища', 'гранична швидкість', 'диференціальне рівняння руху'],
    desc: 'Сила опору середовища залежить від швидкості тіла. ' +
          'Під час падіння з лінійним опором b·v прискорення зменшується, доки опір не зрівняється з вагою; швидкість наближається до сталої — граничної. ' +
          'Модель: вертикальне падіння точки.',
    formula: '<math display="block"><mi>m</mi><mfrac><mrow><mi>d</mi><mi>v</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mi>m</mi><mi>g</mi><mo>−</mo><mi>b</mi><mi>v</mi><mo>,</mo><mspace width="0.6em"/><mi>v</mi><mo>=</mo><msub><mi>v</mi><mi>гр</mi></msub><mo>+</mo><mo>(</mo><msub><mi>v</mi><mn>0</mn></msub><mo>−</mo><msub><mi>v</mi><mi>гр</mi></msub><mo>)</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>b</mi><mi>t</mi><mo>/</mo><mi>m</mi></mrow></msup><mo>,</mo><mspace width="0.6em"/><msub><mi>v</mi><mi>гр</mi></msub><mo>=</mo><mfrac><mrow><mi>m</mi><mi>g</mi></mrow><mi>b</mi></mfrac></math>',
    vars: [['m', 'маса', 'кг'], ['b', 'коефіцієнт опору', 'кг/с'], ['v, v₀', 'швидкість і початкова швидкість (униз)', 'м/с'], ['v_гр', 'гранична швидкість', 'м/с'], ['g', 'прискорення вільного падіння, 9,81 [2]', 'м/с²']],
    params: [
      { key: 'm', label: 'Маса m', unit: 'кг', min: 1, max: 100, step: 1, def: 10 },
      { key: 'b', label: 'Коефіцієнт опору b', unit: 'кг/с', min: 1, max: 50, step: 1, def: 5 },
      { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 0, max: 50, step: 1, def: 0 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.air = Array.from({ length: 6 }, () => stroke(lib.line(svg, ''), 'var(--muted)', '1.5'));
        el.body = fill(lib.circle(svg, 16, ''), 'var(--line)', 'var(--text)');
        el.W = lib.arrow(svg, '', 'force'); el.R = lib.arrow(svg, '', 'force'); el.tW = tag(lib, svg); el.tR = tag(lib, svg);
        el.ax = [0, 1].map(() => stroke(lib.line(svg, ''), 'var(--muted)', '1'));
        el.lim = stroke(lib.line(svg, ''), 'var(--accent)', '1.5', '6 4');
        el.g = stroke(lib.path(svg, ''), 'var(--v-velocity)', '2.5'); el.d = lib.circle(svg, 4, 'bob');
        el.tl = label(lib, svg, 0); el.tv = label(lib, svg, 0);
        el.r1 = label(lib, svg, 340); el.r2 = label(lib, svg, 358); el.r3 = label(lib, svg, 376);
        lib.text(svg, 'Графік v(t) за час 5m/b', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const T = 5 * p.m / p.b, s = (t % 7) / 6, u = T * Math.min(s, 1), k = solve(p.m, p.b, p.v0, u);
        const max = Math.max(k.vl, p.v0, 1);
        el.air.forEach((l, i) => { const x = i < 3 ? 25 + i * 14 : 90 + (i - 3) * 14, y = 40 + ((i * 47 - t * 60 * k.v / max) % 160 + 160) % 160; l.set(x, y, x, y + 16); });
        const cy = 130, scale = 70 / Math.max(k.vl, p.v0);
        el.body.set(72, cy);
        el.W.set(72, cy + 16, 0, k.vl * scale); el.tW.set(80, cy + 16 + k.vl * scale, 'mg');
        const R = k.v * scale; el.R.set(72, cy - 16, 0, -R); el.tR.set(80, cy - 16 - R + 8, R > 4 ? 'bv' : '');
        const P = (q, v) => [150 + 190 * q / T, 260 - 180 * v / max];
        el.ax[0].set(150, 260, 345, 260); el.ax[1].set(150, 60, 150, 260);
        const yl = P(0, k.vl)[1]; el.lim.set(150, yl, 340, yl); el.tl.set(290, yl - 6, 'v_гр');
        el.g.set(Array.from({ length: 101 }, (_, i) => P(T * i / 100, solve(p.m, p.b, p.v0, T * i / 100).v)));
        el.d.set(...P(u, k.v)); el.tv.set(136, 56, 'v');
        el.r1.set(8, 340, `t = ${num(u)} с;  v = ${num(k.v)} м/с`);
        el.r2.set(8, 358, `v_гр = mg/b = ${num(k.vl)} м/с`);
        el.r3.set(8, 376, `m/b = ${num(k.tau)} с`);
      }
    },
    example: p => {
      const t = p.m / p.b, k = solve(p.m, p.b, p.v0, t);
      return {
        given: `m = ${fmt(p.m)} кг; b = ${fmt(p.b)} кг/с; v₀ = ${fmt(p.v0)} м/с; t = m/b`,
        steps: [`v_гр = mg/b = ${num(k.vl)} м/с`, `t = m/b = ${num(t)} с`, `v = v_гр + (v₀ − v_гр)·e^(−1) = ${num(k.v)} м/с`],
        answer: `v ≈ ${num(k.v)} м/с; v_гр ≈ ${num(k.vl)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 1000000000, def: 10, from: 'm' },
        { key: 'b', label: 'Коефіцієнт опору b', unit: 'кг/с', min: 0.001, max: 1000000000, def: 5, from: 'b' },
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: -1000000, max: 1000000, def: 0, from: 'v0' },
        { key: 't', label: 'Час t', unit: 'с', min: 0, max: 1000000000, def: 2 }
      ],
      calc: v => {
        const k = solve(v.m, v.b, v.v0, v.t);
        return {
          steps: [`Дано: m = ${fmt(v.m)} кг; b = ${fmt(v.b)} кг/с; v₀ = ${fmt(v.v0)} м/с; t = ${fmt(v.t)} с`, `v_гр = mg/b = ${num(k.vl)} м/с`, `v(t) = ${num(k.v)} м/с`],
          result: `v(t) = ${num(k.v)} м/с; v_гр = ${num(k.vl)} м/с`
        };
      },
      assumptions: ['Тіло — матеріальна точка, рух вертикальний.', 'Опір F = b·v, g = 9,81 м/с² [2].', 'Виштовхувальна сила не враховується.'],
      limits: ['За великих швидкостей опір пропорційний квадрату швидкості, і формули не застосовні.', 'b визначають експериментально.'],
      mistakes: ['Вважають, що швидкість досягає v_гр за скінченний час.', 'Застосовують v = gt, нехтуючи опором.', 'Плутають напрям сили опору.']
    },
    quiz: [
      { q: 'Коли падіння стає майже рівномірним?', options: ['Коли опір зрівнюється з вагою', 'Коли опір зникає', 'Одразу після старту', 'Ніколи не стає'], right: 0, why: 'Тоді прискорення прямує до нуля [1].' },
      { q: 'Масу подвоїли за того самого b. v_гр:', options: ['не зміниться', 'зменшиться вдвічі', 'зросте вдвічі', 'зросте вчетверо'], right: 2, why: 'v_гр = mg/b.' },
      { q: 'v₀ > v_гр. Швидкість тіла:', options: ['зростає', 'зменшується до v_гр', 'стає нульовою', 'не змінюється'], right: 1, why: 'Опір більший за вагу.' },
      { q: 'Куди напрямлена сила опору?', options: ['За швидкістю', 'Униз', 'Проти швидкості', 'Горизонтально'], right: 2, why: 'Опір протидіє руху [1].' },
      { q: 'Прискорення в мить старту з v₀ = 0:', options: ['0', 'g/2', 'b/m', 'g'], right: 3, why: 'Опору ще немає.' }
    ],
    note: 'Так оцінюють швидкість осідання дрібних частинок у в’язкому середовищі.',
    related: ['tm-12-001', 'tm-12-002'],
    checked: '2026-12-30',
    sources: [{
      author: 'Пожуєв В. І., Пожуєв А. В., Шевченко В. Г., Омельченко О. С.',
      title: 'Методичні вказівки до розв’язання основної задачі динаміки точки аналітичними методами',
      publisher: 'Запоріжжя: НУ «Запорізька політехніка»',
      year: 2026,
      pages: 'П. 2.4, с. 46–53 (сила залежить від швидкості)',
      url: 'https://eir.zp.edu.ua/bitstreams/abe1865b-7c1a-42c7-9ddf-5daa8a2f160c/download',
      accessed: '2026-12-30'
    }, {
      author: 'BIPM',
      title: 'Declaration 2 of the 3rd CGPM (1901): conventional value of gn = 980,665 cm/s²',
      publisher: 'Bureau International des Poids et Mesures',
      year: 1901,
      pages: 'Декларація 2',
      url: 'https://www.bipm.org/en/committees/cg/cgpm/3-1901/resolution-2',
      accessed: '2026-12-30'
    }]
  });
})();
