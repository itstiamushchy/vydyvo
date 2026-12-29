/* Картка fz-14-105. Модель: I = P/U; R = r·2l/S; Q = I^2·R; температуру проводу не обчислюємо. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const RHO = [1.68e-8, 2.65e-8], MAT = ['мідь', 'алюміній'];
  const solve = (P, U, l, S, m) => { const I = P / U, R = RHO[m] * 2 * l / (S * 1e-6); return { I, R, dU: I * R, Q: I * I * R }; };
  const steps = (P, U, l, S, m, h) => { const q = solve(P, U, l, S, m); return [
    `Струм: I = P/U = ${fmt(q.I)} А`,
    `Опір двох жил: R = ρ·2l/S = ${fmt(q.R)} Ом (${MAT[m]})`,
    `Втрата напруги: ΔU = IR = ${fmt(q.dU)} В (${fmt(q.dU / U * 100)} %)`,
    `Тепло в проводі щосекунди: I²R = ${fmt(q.Q)} Вт`,
    `Енергія за ${fmt(h)} год: навантаження ${fmt(P * h / 1000)} кВт·год; провід ${fmt(q.Q * h / 1000)} кВт·год`]; };
  const answer = (P, U, l, S, m, h) => { const q = solve(P, U, l, S, m); return `I = ${fmt(q.I)} А; R = ${fmt(q.R)} Ом; ΔU = ${fmt(q.dU)} В; у проводі ${fmt(q.Q)} Вт (${fmt(q.Q * h / 1000)} кВт·год)`; };

  VYDYVO.card({
    id: 'fz-14-105',
    title: 'Потужність струму та нагрівання проводу',
    level: 1,
    tags: ['потужність струму', 'закон Джоуля — Ленца', 'переріз проводу', 'запобіжник', 'кВт·год'],
    desc: 'Струм нагріває провід: що більший струм і опір, то більше тепла. Тонший і довший провід має більший опір, тому гріється сильніше. Запобіжник розриває коло, коли струм перевищує його номінал. Межі: температуру проводу не обчислюємо; допустимий струм визначають за нормами, тут він не наводиться.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>P</mi><mo>=</mo><mi>U</mi><mi>I</mi><mo>,</mo><mspace width="1em"/><mi>Q</mi><mo>=</mo><msup><mi>I</mi><mn>2</mn></msup><mi>R</mi><mi>t</mi></mtd></mtr><mtr><mtd><mi>R</mi><mo>=</mo><mfrac><mrow><mi>ρ</mi><mi>l</mi></mrow><mrow><mi>S</mi></mrow></mfrac></mtd></mtr></mtable></math>',
    vars: [['P', 'потужність навантаження', 'Вт'], ['U, I', 'напруга й струм', 'В, А'], ['ρ', 'питомий опір', 'Ом·м'], ['l', 'довжина лінії в один бік (дві жили — 2l)', 'м'], ['S', 'переріз жили', 'мм²']],
    params: [
      { key: 'U', label: 'Напруга U', unit: 'В', min: 12, max: 400, step: 1, def: 230 },
      { key: 'P', label: 'Потужність навантаження P', unit: 'Вт', min: 100, max: 7000, step: 100, def: 2000 },
      { key: 'S', label: 'Переріз S', unit: 'мм²', min: 0.5, max: 6, step: 0.25, def: 1.5 },
      { key: 'l', label: 'Довжина лінії l', unit: 'м', min: 1, max: 100, step: 1, def: 20 },
      { key: 'm', label: 'Матеріал: 1 мідь, 2 алюміній', unit: '', min: 1, max: 2, step: 1, def: 1 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = { e: [] };
        ln(lib, svg, 'var(--text)', 2, { fill: '#e2e8f0' }).set([[10, 70], [50, 70], [50, 150], [10, 150], [10, 70]]);
        el.fbox = ln(lib, svg, 'var(--text)', 1.5);
        el.fw = ln(lib, svg, 'var(--text)', 2);
        el.w1 = ln(lib, svg, '#000', 6); el.w2 = ln(lib, svg, '#000', 6);
        el.load = ln(lib, svg, 'var(--text)', 2, { fill: '#e2e8f0' });
        for (let i = 0; i < 16; i++) el.e.push(dot(lib, svg, 3, '#38bdf8'));
        cap(lib, svg, 'джерело', 8, 168); cap(lib, svg, 'запобіжник 16 А', 66, 46); cap(lib, svg, 'навантаження', 268, 168);
        el.h1 = dot(lib, svg, 0, '#f97316');
        ln(lib, svg, 'var(--text)', 1).set([[20, 300], [340, 300]]);
        el.bar = ln(lib, svg, 'none', 0, { fill: '#f97316' });
        cap(lib, svg, 'тепло на 1 м жили', 20, 318);
        el.u = info(lib, svg); el.i = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const m = p.m - 1, q = solve(p.P, p.U, p.l, p.S, m), c = t % 6, blown = q.I > 16 && c > 2;
        const perM = q.I * q.I * RHO[m] / (p.S * 1e-6), k = blown ? 0 : Math.min(1, perM / 8);
        const col = `rgb(${Math.round(120 + 135 * k)},${Math.round(113 - 80 * k)},${Math.round(108 - 90 * k)})`;
        const th = 2 + p.S * 1.4;
        [el.w1, el.w2].forEach(w => { w.el.style.stroke = col; w.el.style.strokeWidth = String(th); });
        el.w1.set([[126, 80], [300, 80]]); el.w2.set([[50, 140], [300, 140]]);
        el.fbox.set([[70, 68], [122, 68], [122, 92], [70, 92], [70, 68]]);
        el.fw.set(blown ? [[50, 80], [86, 80], [92, 70], [92, 70], [102, 90], [106, 80], [126, 80]] : [[50, 80], [126, 80]]);
        el.fw.el.style.strokeDasharray = blown ? '8 6' : '';
        el.load.set([[300, 70], [344, 70], [344, 150], [300, 150], [300, 70]]); el.load.el.style.fill = blown ? '#e2e8f0' : '#fde68a';
        const sp = blown ? 0 : Math.min(q.I, 30) * 6;
        el.e.forEach((d, i) => { const u = (i * 31 + t * sp) % 500; d.el.style.display = blown ? 'none' : ''; if (u < 250) d.set(50 + u, 80); else d.set(300 - (u - 250), 140); });
        const w = blown ? 0 : 320 * Math.min(1, perM / 20);
        el.bar.set([[20, 280], [20 + w, 280], [20 + w, 298], [20, 298], [20, 280]]);
        el.u.set(8, 208, `I = P/U = ${fmt(+q.I.toFixed(2))} А`);
        el.i.set(8, 228, `R лінії = ${fmt(+q.R.toFixed(3))} Ом; ΔU = ${fmt(+q.dU.toFixed(2))} В`);
        el.r1.set(8, 340, `у проводі: ${fmt(+q.Q.toFixed(1))} Вт (${fmt(+perM.toFixed(2))} Вт/м)`);
        el.r2.set(8, 358, blown ? 'запобіжник перегорів' : q.I > 16 ? 'струм більший за 16 А' : 'коло замкнене');
        el.r3.set(8, 376, `${MAT[m]}, ${fmt(p.S)} мм²`);
      }
    },
    example: p => ({ given: `P = ${fmt(p.P)} Вт; U = ${fmt(p.U)} В; l = ${fmt(p.l)} м; S = ${fmt(p.S)} мм²; ${MAT[p.m - 1]}; t = 1 год`, steps: steps(p.P, p.U, p.l, p.S, p.m - 1, 1), answer: answer(p.P, p.U, p.l, p.S, p.m - 1, 1) }),
    apply: {
      inputs: [
        { key: 'P', label: 'Потужність P', unit: 'Вт', min: 0, max: 1e+9, def: 2000, from: 'P' },
        { key: 'U', label: 'Напруга U', unit: 'В', min: 0.001, max: 1e+7, def: 230, from: 'U' },
        { key: 'l', label: 'Довжина лінії l (в один бік)', unit: 'м', min: 0, max: 1e+7, def: 20, from: 'l' },
        { key: 'S', label: 'Переріз жили S', unit: 'мм²', min: 0.001, max: 1e+5, def: 1.5, from: 'S' },
        { key: 'm', label: 'Матеріал', options: ['мідь', 'алюміній'], def: 0 },
        { key: 'h', label: 'Час роботи', unit: 'год', min: 0, max: 1e+6, def: 1 }
      ],
      calc: v => { const q = solve(v.P, v.U, v.l, v.S, v.m); return { warn: q.dU > 0.1 * v.U ? 'Втрата напруги понад 10 %: спрощення I = P/U стає неточним.' : '', steps: [`Дано: P = ${fmt(v.P)} Вт; U = ${fmt(v.U)} В; l = ${fmt(v.l)} м; S = ${fmt(v.S)} мм²`, ...steps(v.P, v.U, v.l, v.S, v.m, v.h)], result: answer(v.P, v.U, v.l, v.S, v.m, v.h) }; },
      assumptions: ['P = IU, P = I²R [1].', 'ρ при 20 °C: мідь 1,68·10⁻⁸, алюміній 2,65·10⁻⁸ Ом·м; R = ρL/A [2].', 'l — довжина в один бік, опір рахується для двох жил (2l).', 'I = P/U: падіння напруги в лінії на струм не впливає (спрощення).', 'Колір проводу, перегорання та номінал 16 А на рисунку навчальні й умовні.'],
      limits: ['Температуру проводу й зміну ρ з нагріванням не враховано.', 'Картка не визначає допустимий струм і не замінює норм електромонтажу.', 'Постійний струм або чисто активне навантаження.'],
      mistakes: ['Враховують лише одну жилу з двох.', 'Підставляють переріз у мм² без переведення в м².'],
      refs: [{ name: 'Питомий опір: мідь', value: '1,68·10⁻⁸ Ом·м', src: 2 }, { name: 'Алюміній', value: '2,65·10⁻⁸ Ом·м', src: 2 }, { name: '1 кВт·год', value: '3,6·10⁶ Дж', src: 1 }]
    },
    quiz: [
      { q: 'Струм подвоїли. Тепло в тому самому проводі…', options: ['×2', '×4', '×1'], right: 1, why: 'Q = I²Rt.' },
      { q: 'Переріз зменшили вдвічі. Опір…', options: ['удвічі більший', 'удвічі менший'], right: 0, why: 'R = ρl/S.' },
      { q: 'P = 2300 Вт, U = 230 В. Струм?', options: ['10 А', '23 А', '0,1 А'], right: 0, why: 'I = P/U.' },
      { q: '100 Вт працює 10 год. Енергія?', options: ['1 кВт·год', '10 кВт·год', '1000 кВт·год'], right: 0, why: '0,1 кВт · 10 год.' },
      { q: 'Запобіжник вмикають…', options: ['послідовно з навантаженням', 'паралельно навантаженню'], right: 0, why: 'Через нього має йти весь струм.' }
    ],
    related: ['fz-14-001', 'fz-14-003'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 9.5 «Electrical Energy and Power»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 9.12, 9.13', url: 'https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 9.3 «Resistivity and Resistance»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Таблиця 9.1, рівняння 9.9', url: 'https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance', accessed: '2026-12-27' }]
  });
})();
