/* Картка fz-11-105. Модель: h = 2·s·cos(q)/(r·g·радіус); тонкий циліндричний капіляр. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const G = 9.8;
  const solve = (s, th, rho, r) => { const c = Math.cos(th * Math.PI / 180); return { h: 2 * s * c / (rho * G * r), dp: 2 * s * c / r }; };
  const steps = (s, th, rho, r) => { const q = solve(s, th, rho, r); return [
    `h = 2σ·cos θ/(ρgr) = 2·${fmt(s)}·cos ${fmt(th)}°/(${fmt(rho)}·9,8·${fmt(r)}) = ${fmt(q.h * 1000)} мм`,
    `Перепад тиску на меніску: Δp = 2σ/R = 2σ·cos θ/r = ${fmt(q.dp)} Па`,
    q.h > 0.0000001 ? 'θ < 90°: рідина піднімається, меніск увігнутий' : q.h < -0.0000001 ? 'θ > 90°: рідина опускається, меніск опуклий' : 'θ = 90°: рівень не змінюється']; };
  const answer = (s, th, rho, r) => { const q = solve(s, th, rho, r); return `h = ${fmt(q.h * 1000)} мм; Δp = ${fmt(Math.abs(q.dp))} Па`; };

  VYDYVO.card({
    id: 'fz-11-105',
    title: 'Поверхневий натяг і капіляри',
    level: 2,
    tags: ['поверхневий натяг', 'капіляр', 'меніск', 'крайовий кут', 'змочування'],
    desc: 'Молекулу всередині рідини сусіди тягнуть у всі боки, а біля поверхні — переважно всередину, тому поверхня намагається скоротитися. У тонкій трубці рідина, що змочує стінки, піднімається, а та, що не змочує, опускається. Межі: тонкий циліндричний капіляр, чиста поверхня.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>h</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>σ</mi><mi>cos</mi><mi>θ</mi></mrow><mrow><mi>ρ</mi><mi>g</mi><mi>r</mi></mrow></mfrac></mtd></mtr><mtr><mtd><mi>Δ</mi><mi>p</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>σ</mi></mrow><mrow><mi>R</mi></mrow></mfrac></mtd></mtr></mtable></math>',
    vars: [['σ', 'коефіцієнт поверхневого натягу', 'Н/м'], ['θ', 'крайовий кут', '°'], ['ρ', 'густина рідини', 'кг/м³'], ['r', 'радіус капіляра', 'м'], ['R', 'радіус кривини меніска, R = r/cos θ', 'м'], ['h', 'висота підняття («−» — опускання)', 'м']],
    params: [
      { key: 'r', label: 'Радіус капіляра r', unit: 'мм', min: 0.2, max: 2, step: 0.1, def: 0.5 },
      { key: 's', label: 'Поверхневий натяг σ', unit: 'Н/м', min: 0.02, max: 0.5, step: 0.001, def: 0.073 },
      { key: 'th', label: 'Крайовий кут θ', unit: '°', min: 0, max: 180, step: 1, def: 0 },
      { key: 'rho', label: 'Густина ρ', unit: 'кг/м³', min: 500, max: 14000, step: 100, def: 1000 }
    ],
    anim: {
      view: [360, 408],
      setup(svg, lib) {
        const el = { mol: [], f: [], tubes: [] };
        ln(lib, svg, 'none', 0, { fill: 'rgba(56,189,248,.2)' }).set([[8, 60], [150, 60], [150, 170], [8, 170], [8, 60]]);
        for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) el.mol.push(dot(lib, svg, 6, '#38bdf8'));
        for (let i = 0; i < 7; i++) el.f.push(lib.arrow(svg, '', 'force'));
        cap(lib, svg, 'біля поверхні рівнодійна — всередину', 8, 188);
        el.bath = ln(lib, svg, 'none', 0, { fill: 'rgba(56,189,248,.45)' });
        for (let i = 0; i < 3; i++) el.tubes.push({ fill: ln(lib, svg, 'none', 0, { fill: 'rgba(56,189,248,.45)' }), w: ln(lib, svg, 'var(--text)', 2), v: ln(lib, svg, 'var(--text)', 2), n: info(lib, svg) });
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) el.mol[j * 5 + i].set(22 + 28 * i + 2 * Math.sin(t * 5 + i * 2 + j), 72 + 28 * j + 2 * Math.cos(t * 4 + i + j * 3));
        const L = 14 + Math.min(p.s, 0.1) * 80;
        const dirs = [[50, 72, 0, L], [50, 72, -L, 0], [50, 72, L, 0], [106, 128, 0, L], [106, 128, 0, -L], [106, 128, -L, 0], [106, 128, L, 0]];
        el.f.forEach((a, i) => a.set(dirs[i][0], dirs[i][1], dirs[i][2], dirs[i][3]));
        const base = 300;
        
        const radii = [p.r / 2, p.r, p.r * 2], hs = radii.map(r => solve(p.s, p.th, p.rho, r / 1000).h * 1000);
        const scale = Math.min(3, 80 / Math.max(1e-9, ...hs.map(Math.abs))), ease = Math.min(1, (t % 8) / 2);
        const wid = radii.map(r => 7 + Math.min(18, r * 6));
        let d = 'M8 336H352V342H8Z', from = 8;
        wid.forEach((w, i) => { const cx = 200 + 55 * i; d += `M${from} ${base}H${cx - w}V336H${from}Z`; from = cx + w; });
        el.bath.el.setAttribute('d', d + `M${from} ${base}H352V336H${from}Z`);
        el.tubes.forEach((g, i) => {
          const cx = 200 + 55 * i, w = wid[i], y = base - hs[i] * scale * ease;
          const bend = w * 0.7 * Math.cos(p.th * Math.PI / 180), top = [];
          for (let k = 0; k <= 16; k++) { const u = -1 + k / 8; top.push([cx + u * w, y - bend * (u * u - 0.5)]); }
          g.fill.set([...top, [cx + w, 336], [cx - w, 336], top[0]]);
          g.fill.el.style.fill = 'rgba(56,189,248,.45)';
          g.w.set([[cx - w, 195], [cx - w, 326]]); g.v.set([[cx + w, 195], [cx + w, 326]]);
          g.n.set(cx - 22, 358, `${fmt(+hs[i].toFixed(1))} мм`);
        });
        el.r1.set(8, 380, `трубки: r/2, r, 2r; у середній h = ${fmt(+hs[1].toFixed(2))} мм`);
        el.r2.set(8, 400, p.th < 90 ? 'змочує: піднімається' : p.th > 90 ? 'не змочує: опускається' : 'θ = 90°: рівень не змінюється');
      }
    },
    example: p => ({ given: `σ = ${fmt(p.s)} Н/м; θ = ${fmt(p.th)}°; ρ = ${fmt(p.rho)} кг/м³; r = ${fmt(p.r)} мм`, steps: steps(p.s, p.th, p.rho, p.r / 1000), answer: answer(p.s, p.th, p.rho, p.r / 1000) }),
    apply: {
      inputs: [
        { key: 's', label: 'Поверхневий натяг σ', unit: 'Н/м', min: 0, max: 10, def: 0.0728 },
        { key: 'th', label: 'Крайовий кут θ', unit: '°', min: 0, max: 180, def: 0, from: 'th' },
        { key: 'rho', label: 'Густина ρ', unit: 'кг/м³', min: 1, max: 30000, def: 1000, from: 'rho' },
        { key: 'r', label: 'Радіус капіляра r', unit: 'м', min: 1e-9, max: 0.01, def: 0.0005 }
      ],
      calc: v => ({ warn: v.r > 0.002 ? 'Для широкої трубки формула неточна.' : '', steps: [`Дано: σ = ${fmt(v.s)} Н/м; θ = ${fmt(v.th)}°; ρ = ${fmt(v.rho)} кг/м³; r = ${fmt(v.r)} м`, ...steps(v.s, v.th, v.rho, v.r)], result: answer(v.s, v.th, v.rho, v.r) }),
      assumptions: ['h = 2γ·cos θ/(ρgr) [1].', 'σ води при 20 °C 0,0728 Н/м, ртуті 0,465 Н/м; кути: вода–скло 0°, ртуть–скло 140° [1].', 'g = 9,8 м/с², густина води 1000 кг/м³.'],
      limits: ['Тонкий циліндричний капіляр, меніск — частина сфери.', 'Забруднення змінюють σ і θ.', 'Висоти на рисунку масштабовано, форма меніска умовна.'],
      mistakes: ['Підставляють діаметр замість радіуса.', 'Гублять знак cos θ для рідини, що не змочує.'],
      refs: [{ name: 'Вода 0 / 20 / 100 °C', value: '0,0756 / 0,0728 / 0,0589 Н/м', src: 1 }, { name: 'Ртуть; етанол; гліцерин', value: '0,465; 0,0223; 0,0631 Н/м', src: 1 }]
    },
    quiz: [
      { q: 'Радіус капіляра зменшили вдвічі. h…', options: ['зросте вдвічі', 'зменшиться вдвічі', 'не зміниться'], right: 0, why: 'h ∝ 1/r.' },
      { q: 'Ртуть у скляному капілярі…', options: ['піднімається', 'опускається'], right: 1, why: 'θ = 140° > 90° [1].' },
      { q: 'Меніск води в чистій скляній трубці…', options: ['увігнутий', 'опуклий'], right: 0, why: 'Вода змочує скло.' },
      { q: 'З нагріванням поверхневий натяг води…', options: ['зростає', 'зменшується'], right: 1, why: '0,0756 → 0,0589 Н/м [1].' },
      { q: 'Одиниця σ?', options: ['Н/м', 'Па', 'Дж'], right: 0, why: 'Сила на одиницю довжини.' }
    ],
    related: ['fz-11-001', 'fz-11-003'],
    checked: '2026-12-27',
    sources: [{ author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 11.8 «Cohesion and Adhesion in Liquids»', publisher: 'Houston: OpenStax', year: 2022, pages: 'Таблиці 11.3, 11.4; рівняння 11.51', url: 'https://openstax.org/books/college-physics-2e/pages/11-8-cohesion-and-adhesion-in-liquids-surface-tension-and-capillary-action', accessed: '2026-12-27' }]
  });
})();
