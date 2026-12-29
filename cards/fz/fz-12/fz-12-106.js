/* Картка fz-12-106. Модель: фі = густина пари / густина насиченої пари; таблиця 13.5 з лінійною інтерполяцією. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const TAB = [[-20, 104, 0.89], [-10, 260, 2.36], [0, 610, 4.84], [5, 868, 6.80], [10, 1190, 9.40], [15, 1690, 12.8], [20, 2330, 17.2], [25, 3170, 23.0], [30, 4240, 30.4], [37, 6310, 44.0], [40, 7340, 51.1], [50, 12300, 82.4], [60, 19900, 130], [70, 31200, 197], [80, 47300, 294], [90, 70100, 418], [95, 85900, 505], [100, 101000, 598]];
  const at = (t, k) => { let i = 1; while (i < TAB.length - 1 && TAB[i][0] < t) i++; const a = TAB[i - 1], b = TAB[i]; return a[k] + (b[k] - a[k]) * (t - a[0]) / (b[0] - a[0]); };
  const dew = rho => { if (rho < TAB[0][2]) return null; let i = 1; while (i < TAB.length - 1 && TAB[i][2] < rho) i++; const a = TAB[i - 1], b = TAB[i]; return a[0] + (b[0] - a[0]) * (rho - a[2]) / (b[2] - a[2]); };
  const solve = (t, f) => { const ps = at(t, 1), rs = at(t, 2), rho = rs * f / 100; return { ps, rs, p: ps * f / 100, rho, td: dew(rho) }; };
  const td1 = q => q.td === null ? 'нижче −20 °C (поза таблицею)' : fmt(+q.td.toFixed(1)) + ' °C';
  const verdict = (q, ts) => q.td === null ? (ts < -20 ? 'поза таблицею' : 'конденсату немає') : ts <= q.td ? 'буде конденсат' : 'конденсату немає';
  const steps = (t, f, ts) => { const q = solve(t, f); return [
    `За таблицею при ${fmt(t)} °C: pₙ = ${fmt(q.ps)} Па; ρₙ = ${fmt(q.rs)} г/м³`,
    `Тиск пари: p = φ·pₙ = ${fmt(q.p)} Па`,
    `Абсолютна вологість: ρ = φ·ρₙ = ${fmt(q.rho)} г/м³`,
    `Точка роси (де ρₙ = ρ): ${td1(q)}`,
    `Поверхня ${fmt(ts)} °C: ${verdict(q, ts)}`]; };
  const answer = (t, f, ts) => { const q = solve(t, f); return `p = ${fmt(q.p)} Па; ρ = ${fmt(q.rho)} г/м³; точка роси ${td1(q)}; ${verdict(q, ts)}`; };

  VYDYVO.card({
    id: 'fz-12-106',
    title: 'Насичена пара, вологість, точка роси',
    level: 2,
    tags: ['насичена пара', 'вологість', 'точка роси', 'конденсат', 'випаровування'],
    desc: 'Над водою в закритій посудині молекули вилітають і повертаються; коли ці потоки зрівнюються, пара насичена. Відносна вологість показує, яку частку від насичення становить пара в повітрі. Якщо охолодити повітря до точки роси, пара конденсується. Межі: температури від −20 до 100 °C за таблицею джерела.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>φ</mi><mo>=</mo><mfrac><mrow><mi>p</mi></mrow><mrow><msub><mi>p</mi><mtext>н</mtext></msub></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>ρ</mi></mrow><mrow><msub><mi>ρ</mi><mtext>н</mtext></msub></mrow></mfrac></mtd></mtr></mtable></math>',
    vars: [['φ', 'відносна вологість', '%'], ['p, pₙ', 'тиск пари та насиченої пари', 'Па'], ['ρ, ρₙ', 'абсолютна вологість і густина насиченої пари', 'г/м³'], ['t_d', 'точка роси', '°C']],
    params: [
      { key: 't', label: 'Температура повітря', unit: '°C', min: -10, max: 40, step: 1, def: 25 },
      { key: 'f', label: 'Відносна вологість φ', unit: '%', min: 5, max: 100, step: 1, def: 41 },
      { key: 'ts', label: 'Температура поверхні', unit: '°C', min: -20, max: 40, step: 1, def: 5 }
    ],
    anim: {
      view: [360, 372],
      setup(svg, lib) {
        const el = { m: [], d: [] };
        el.wat = ln(lib, svg, 'none', 0, { fill: 'rgba(56,189,248,.45)' });
        el.wall = ln(lib, svg, 'var(--text)', 1, { fill: '#94a3b8' });
        ln(lib, svg, 'var(--text)', 2.5).set([[30, 20], [30, 280], [290, 280], [290, 20], [30, 20]]);
        for (let i = 0; i < 60; i++) el.m.push(dot(lib, svg, 4, 'var(--accent)'));
        for (let i = 0; i < 18; i++) el.d.push(dot(lib, svg, 4, '#38bdf8'));
        cap(lib, svg, 'вода', 40, 270); cap(lib, svg, 'стінка', 298, 16);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const q = solve(p.t, p.f), n = Math.max(3, Math.min(60, Math.round(q.rho))), sp = 0.6 + (p.t + 10) / 60;
        const bounce = (x, L) => { const u = ((x % (2 * L)) + 2 * L) % (2 * L); return u > L ? 2 * L - u : u; };
        el.wat.set([[30, 240], [290, 240], [290, 280], [30, 280], [30, 240]]);
        const hue = p.ts <= 0 ? '#60a5fa' : p.ts < 20 ? '#94a3b8' : '#fca5a5';
        el.wall.set([[290, 20], [304, 20], [304, 280], [290, 280], [290, 20]]); el.wall.el.style.fill = hue;
        el.m.forEach((d, i) => { d.el.style.display = i < n ? '' : 'none'; if (i < n) d.set(36 + bounce(i * 67 + t * sp * (23 + (i * 13) % 31), 248), 26 + bounce(i * 41 + t * sp * (19 + (i * 7) % 29), 208)); });
        const wet = q.td !== null && p.ts <= q.td, k = wet ? Math.min(18, 3 + Math.floor((t % 6) * 3)) : 0;
        el.d.forEach((d, i) => { d.el.style.display = i < k ? '' : 'none'; if (i < k) { d.el.setAttribute('r', 2.5 + Math.min(2.5, (t % 6) / 2)); d.set(286, 32 + (i * 97) % 200); } });
        el.r1.set(8, 312, `пара: ${fmt(+q.rho.toFixed(1))} г/м³ із ${fmt(+q.rs.toFixed(1))} можливих`);
        el.r2.set(8, 334, `точка роси: ${td1(q)}`);
        el.r3.set(8, 356, p.f >= 100 ? 'пара насичена' : wet ? (p.ts <= 0 ? 'на стінці іній' : 'на стінці роса') : 'стінка суха');
      }
    },
    example: p => ({ given: `t = ${fmt(p.t)} °C; φ = ${fmt(p.f)} %; поверхня ${fmt(p.ts)} °C`, steps: steps(p.t, p.f, p.ts), answer: answer(p.t, p.f, p.ts) }),
    apply: {
      inputs: [
        { key: 't', label: 'Температура повітря t', unit: '°C', min: -20, max: 100, def: 25, from: 't' },
        { key: 'f', label: 'Відносна вологість φ', unit: '%', min: 0, max: 100, def: 41, from: 'f' },
        { key: 'ts', label: 'Температура поверхні', unit: '°C', min: -273, max: 1000, def: 5, from: 'ts' }
      ],
      calc: v => ({ warn: '', steps: [`Дано: t = ${fmt(v.t)} °C; φ = ${fmt(v.f)} %`, ...steps(v.t, v.f, v.ts)], result: answer(v.t, v.f, v.ts) }),
      assumptions: ['pₙ і ρₙ — таблиця 13.5 [1].', 'Між рядками таблиці — лінійна інтерполяція (наближення картки).', 'Відношення тисків і густин пари вважаються однаковими.', 'Кількість молекул і крапель на рисунку умовна.'],
      limits: ['Температури від −20 до 100 °C.', 'Чиста вода з плоскою поверхнею.'],
      mistakes: ['Вважають, що відносна вологість не залежить від температури.', 'Плутають абсолютну й відносну вологість.'],
      refs: [{ name: 'ρₙ при 25 °C', value: '23,0 г/м³', src: 1 }, { name: 'Приклад: 25 °C, 9,40 г/м³', value: 'φ ≈ 40,9 %; точка роси 10 °C', src: 1 }]
    },
    quiz: [
      { q: 'Повітря 25 °C містить 11,5 г/м³ пари (ρₙ = 23). φ?', options: ['50 %', '11,5 %', '200 %'], right: 0, why: '11,5/23.' },
      { q: 'Повітря охолоджують без додавання пари. φ…', options: ['зменшується', 'зростає', 'стала'], right: 1, why: 'ρₙ зменшується [1].' },
      { q: 'Точка роси — це температура, при якій…', options: ['φ = 100 %', 'вода кипить', 'φ = 0'], right: 0, why: 'Пара стає насиченою [1].' },
      { q: 'Чому запотіває холодна склянка?', options: ['повітря біля неї охолоджується нижче точки роси', 'вода проходить крізь скло'], right: 0, why: 'Пара конденсується [1].' },
      { q: 'При φ = 100 % випаровування й конденсація…', options: ['припиняються', 'відбуваються з однаковою швидкістю'], right: 1, why: 'Динамічна рівновага.' }
    ],
    related: ['fz-12-001', 'fz-12-004'],
    checked: '2026-12-27',
    sources: [{ author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 13.6 «Humidity, Evaporation, and Boiling»', publisher: 'Houston: OpenStax', year: 2022, pages: 'Таблиця 13.5', url: 'https://openstax.org/books/college-physics-2e/pages/13-6-humidity-evaporation-and-boiling', accessed: '2026-12-27' }]
  });
})();
