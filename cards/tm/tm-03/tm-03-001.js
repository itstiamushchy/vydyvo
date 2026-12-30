/* Картка tm-03-001. Сила прикладена на кінці ручки; α — кут між віссю ручки та силою, «+» проти годинникової стрілки. M = F·l·sin α. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  /* Дуга реактивного / головного моменту; ccw — проти годинникової стрілки. */
  const moment = (lib, svg) => {
    const a = lib.path(svg, ''), h = lib.path(svg, '');
    a.el.style.stroke = 'var(--v-force)'; a.el.style.strokeWidth = '3'; h.el.style.fill = 'var(--v-force)';
    return { set(cx, cy, r, M) {
      const show = Math.abs(M) > 1e-9; a.el.style.display = h.el.style.display = show ? '' : 'none';
      if (!show) return;
      const dir = M > 0 ? 1 : -1, pts = [];
      for (let i = 0; i <= 24; i++) { const q = rad(-120 * dir + dir * 240 * i / 24); pts.push([cx + r * Math.cos(q), cy - r * Math.sin(q)]); }
      a.set(pts);
      const [x, y] = pts[24], [px, py] = pts[22], l = Math.hypot(x - px, y - py), ux = (x - px) / l, uy = (y - py) / l;
      h.el.setAttribute('d', `M${x + 8 * ux} ${y + 8 * uy}L${x - 5 * uy} ${y + 5 * ux}L${x + 5 * uy} ${y - 5 * ux}Z`);
    } };
  };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const solve = (F, al, l) => { const sn = Math.sin(rad(al)); return { M: F * l * sn, h: l * Math.abs(sn) }; };
  const sense = M => Math.abs(M) < 1e-9 ? 'обертання немає' : M > 0 ? 'проти годинникової стрілки' : 'за годинниковою стрілкою';
  VYDYVO.card({
    id: 'tm-03-001',
    title: 'Момент сили відносно точки',
    level: 1,
    tags: ['момент сили', 'плече', 'гайковий ключ', 'статика'],
    desc: 'Момент сили відносно точки показує, як сильно сила намагається повернути тіло навколо цієї точки. ' +
          'Його модуль дорівнює добутку сили на плече — найкоротшу відстань від точки до лінії дії сили; знак задає напрям обертання. ' +
          'Модель: ключ і сила лежать в одній площині, сила прикладена на кінці ручки.',
    formula: '<math display="block"><msub><mi>M</mi><mi>O</mi></msub><mo>=</mo><mo>±</mo><mi>F</mi><mo>·</mo><mi>h</mi><mo>,</mo><mspace width="1em"/><mi>h</mi><mo>=</mo><mi>l</mi><mo>·</mo><mo>|</mo><mi>sin</mi><mi>α</mi><mo>|</mo></math>',
    vars: [['M_O', 'момент сили відносно точки O (проти годинникової стрілки — «+»)', 'Н·м'], ['F', 'сила', 'Н'], ['h', 'плече сили', 'м'], ['l', 'відстань від O до точки прикладення', 'м'], ['α', 'кут між віссю ручки та силою', '°']],
    params: [
      { key: 'F',  label: 'Сила F', unit: 'Н', min: 10, max: 200, step: 5, def: 100 },
      { key: 'al', label: 'Кут α між ручкою та силою', unit: '°', min: -180, max: 180, step: 5, def: 60 },
      { key: 'l',  label: 'Довжина ключа l', unit: 'м', min: 0.1, max: 0.5, step: 0.05, def: 0.25 }
    ],
    anim: {
      view: [360, 360],
      setup(svg, lib) {
        const el = {};
        el.line = lib.line(svg, ''); el.line.el.style.stroke = 'var(--muted)'; el.line.el.setAttribute('stroke-dasharray', '5 4');
        el.key = lib.line(svg, 'rod'); el.key.el.style.strokeWidth = '14'; el.key.el.style.strokeLinecap = 'round';
        el.nut = lib.path(svg, ''); el.nut.el.style.fill = 'var(--panel)'; el.nut.el.style.stroke = 'var(--text)'; el.nut.el.style.strokeWidth = '3';
        el.h = lib.line(svg, ''); el.h.el.style.stroke = 'var(--v-velocity)'; el.h.el.style.strokeWidth = '3';
        el.tH = label(lib, svg, 0); el.tH.el.style.fill = 'var(--v-velocity)';
        el.F = lib.arrow(svg, '', 'force'); el.tF = tag(lib, svg);
        el.M = moment(lib, svg); el.lO = label(lib, svg, 0);
        el.r1 = label(lib, svg, 320); el.r2 = label(lib, svg, 338); el.r3 = label(lib, svg, 355);
        lib.text(svg, '1 м = 250 пікс.; стрілка: 0,4 пікс. на 1 Н', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.F, p.al, p.l), O = [180, 160], L = 250 * p.l;
        const th = rad(25) * Math.sign(Math.abs(k.M) < 1e-9 ? 0 : k.M) * (1 - Math.cos(t * 1.6)) / 2;   // ключ повертається за знаком моменту
        const ex = O[0] + L * Math.cos(th), ey = O[1] - L * Math.sin(th);
        const d = th + rad(p.al), ux = Math.cos(d), uy = -Math.sin(d), len = 0.4 * p.F;
        el.key.set(O[0], O[1], ex, ey);
        el.nut.set([0, 1, 2, 3, 4, 5, 6].map(i => [O[0] + 14 * Math.cos(th + i * Math.PI / 3), O[1] - 14 * Math.sin(th + i * Math.PI / 3)]));
        el.F.set(ex, ey, len * ux, len * uy); el.tF.set(ex + (len + 6) * ux - 4, ey + (len + 6) * uy + 4, 'F');
        const s = (O[0] - ex) * ux + (O[1] - ey) * uy, fx = ex + s * ux, fy = ey + s * uy;   // основа перпендикуляра
        el.line.set(ex - 140 * ux, ey - 140 * uy, ex + 140 * ux, ey + 140 * uy);
        el.h.set(O[0], O[1], fx, fy);
        el.tH.set((O[0] + fx) / 2 + 6, (O[1] + fy) / 2 - 6, k.h * 250 > 8 ? 'h' : '');
        el.M.set(O[0], O[1], 28, k.M); el.lO.set(O[0] - 34, O[1] + 36, 'O');
        el.r1.set(8, 320, `h = ${num(p.l)}·|sin ${fmt(p.al)}°| = ${num(k.h, 3)} м`);
        el.r2.set(8, 338, `M_O = F·h = ${num(k.M)} Н·м`);
        el.r3.set(8, 355, sense(k.M));
      }
    },
    example: p => {
      const k = solve(p.F, p.al, p.l);
      return {
        given: `F = ${fmt(p.F)} Н; l = ${num(p.l)} м; α = ${fmt(p.al)}°`,
        steps: [`Плече: h = l·|sin α| = ${num(k.h, 3)} м`, `M_O = F·l·sin α = ${num(k.M)} Н·м`, `Напрям: ${sense(k.M)}`],
        answer: `M_O ≈ ${num(k.M)} Н·м`
      };
    },
    apply: {
      inputs: [
        { key: 'F', label: 'Сила F', unit: 'Н', min: 0, max: 1000000, def: 100, from: 'F' },
        { key: 'l', label: 'Довжина l', unit: 'м', min: 0.001, max: 1000, def: 0.25, from: 'l' },
        { key: 'al', label: 'Кут α', unit: '°', min: -180, max: 180, def: 60, from: 'al' }
      ],
      calc: v => {
        const k = solve(v.F, v.al, v.l);
        return {
          steps: [`Дано: F = ${fmt(v.F)} Н; l = ${fmt(v.l)} м; α = ${fmt(v.al)}°`, `h = l·|sin α| = ${num(k.h, 4)} м`,
            `M_O = F·l·sin α = ${num(k.M)} Н·м`, `Напрям: ${sense(k.M)}`],
          result: `Плече ${num(k.h, 3)} м; M_O = ${num(k.M)} Н·м`
        };
      },
      assumptions: ['Сила й ключ лежать в одній площині.', 'Сила зосереджена та прикладена на відстані l від осі.', 'Ключ жорсткий.'],
      limits: ['Для сил у просторі потрібен момент відносно осі або векторний добуток.', 'Модель не визначає, чи витримають ключ і кріплення.'],
      mistakes: ['Беруть за плече довжину ручки при похилій силі.', 'Вимірюють плече до точки прикладення, а не до лінії дії.', 'Гублять знак моменту.']
    },
    quiz: [
      { q: 'Що таке плече сили?', options: ['Довжина ручки', 'Відстань від точки до лінії дії сили', 'Відстань до точки прикладення', 'Довжина стрілки сили'], right: 1, why: 'Плече — перпендикуляр від точки до лінії дії [1].' },
      { q: 'F = 100 Н, l = 0,3 м, α = 90°. Модуль моменту?', options: ['3 Н·м', '30 Н·м', '33 Н·м', '300 Н·м'], right: 1, why: '100·0,3 = 30 Н·м.' },
      { q: 'Коли момент відносно O дорівнює нулю?', options: ['Лінія дії проходить через O', 'Сила перпендикулярна ручці', 'Сила дуже мала за модулем порівняно з l', 'α = 45°'], right: 0, why: 'Плече дорівнює нулю [1].' },
      { q: 'При якому куті α момент найбільший за модулем?', options: ['0°', '45°', '90°', '180°'], right: 2, why: '|sin 90°| = 1.' },
      { q: 'Момент додатний, коли сила намагається повернути тіло:', options: ['за годинниковою стрілкою', 'проти годинникової стрілки', 'вздовж ручки', 'нікуди'], right: 1, why: 'Прийняте правило знаків картки.' }
    ],
    note: 'Подовжувач на ключі збільшує плече, тому та сама сила руки дає більший момент — і ризик зірвати різьбу.',
    related: ['tm-03-002'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 3.1, с. 14 (момент сили відносно точки)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
