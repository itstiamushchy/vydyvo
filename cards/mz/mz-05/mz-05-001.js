/* Картка mz-05-001. Модель: діаграма стану Pb–Sn; лінії — ламані через опорні точки з джерел [1], [2], [3], [4]:
   Pb 327,46 °C; Sn 232 °C; евтектика 183 °C, 61,9 % Sn; α 18,3 %, β 97,8 % Sn при 183 °C;
   150 °C: α 11 %, β 99 %; 220 °C: α 17 %, L 46 %; розчинність Sn в α при кімнатній температурі ≈ 2 %.
   Між опорними точками лінії прямі. Склад — мас. % Sn. */
(() => {
  const TPB = 327.46, TSN = 232, TE = 183, CA = 18.3, CE = 61.9, CB = 97.8;
  const num = (x, d = 1) => x.toFixed(d).replace('.', ',').replace('-', '−');
  const pc = x => num(x * 100, 1) + ' %';

  /* Лінії діаграми: склад C (мас. % Sn) ↔ температура T (°C) */
  const TLIQ = c => c <= CE ? TPB - (TPB - TE) / CE * c : TE + (TSN - TE) / (100 - CE) * (c - CE);
  const CL_LEFT = T => (TPB - T) * CE / (TPB - TE);
  const CL_RIGHT = T => CE + (T - TE) * (100 - CE) / (TSN - TE);
  const CA_SOL = T => T >= 220 ? (TPB - T) * 17 / (TPB - 220) : 17 + (220 - T) * (CA - 17) / (220 - TE);
  const TS_A = c => c <= 17 ? TPB - c * (TPB - 220) / 17 : 220 - (c - 17) * (220 - TE) / (CA - 17);
  const CB_SOL = T => CB + (100 - CB) * (T - TE) / (TSN - TE);
  const TS_B = c => TE + (c - CB) * (TSN - TE) / (100 - CB);
  const CA_SOLV = T => T >= 150 ? 11 + (CA - 11) * (T - 150) / (TE - 150) : 2 + 9 * (T - 20) / 130;
  const TA_SOLV = c => c >= 11 ? 150 + (c - 11) * (TE - 150) / (CA - 11) : 20 + (c - 2) * 130 / 9;
  const CB_SOLV = T => T >= 150 ? 99 - 1.2 * (T - 150) / (TE - 150) : 99;
  const TB_SOLV = c => 150 + (99 - c) * (TE - 150) / 1.2;

  /* Стан сплаву C0 при температурі T: фази, їхні склади й частки; micro — частки для схеми структури. */
  const state = (c, T) => {
    const one = (n, nm) => ({ name: nm || n, ph: [{ n, C: c, W: 1 }], micro: [[n, 1]] });
    const two = (nm, a, ca, b, cb, micro) => {
      const wa = (cb - c) / (cb - ca), wb = (c - ca) / (cb - ca);
      return { name: nm, ph: [{ n: a, C: ca, W: wa }, { n: b, C: cb, W: wb }], micro: micro || [[a, wa], [b, wb]] };
    };
    if (T > TLIQ(c)) return one('L', 'L');
    if (T > TE) {
      if (c <= CA && T <= TS_A(c)) return one('α');
      if (c >= CB && T <= TS_B(c)) return one('β');
      if (c < CE) return two('α + L', 'α', CA_SOL(T), 'L', CL_LEFT(T));
      return two('β + L', 'L', CL_RIGHT(T), 'β', CB_SOL(T));
    }
    if (c <= CA) {
      if (c <= 2 || T > TA_SOLV(c)) return one('α');
      return two('α + β', 'α', CA_SOLV(T), 'β', CB_SOLV(T));
    }
    if (c >= CB) {
      if (c >= 99 || T > TB_SOLV(c)) return one('β');
      return two('α + β', 'α', CA_SOLV(T), 'β', CB_SOLV(T));
    }
    let micro;
    if (c < CE) { const wp = (CE - c) / (CE - CA); micro = [['α', wp], ['E', 1 - wp]]; }
    else if (c === CE) micro = [['E', 1]];
    else { const wp = (c - CE) / (CB - CE); micro = [['β', wp], ['E', 1 - wp]]; }
    return two('α + β', 'α', CA_SOLV(T), 'β', CB_SOLV(T), micro);
  };

  /* Частка евтектики відразу нижче 183 °C для сплаву між α і β */
  const eutFrac = c => c <= CE ? (c - CA) / (CE - CA) : (CB - c) / (CB - CE);

  /* Крива охолодження: умовний час (1 од. на °C в однофазному стані, 2 — у двофазному, зупинка 100·частка евтектики) */
  const coolPts = c => {
    const pts = [[0, 350]]; let t = 0, T = 350;
    const go = (to, rate) => { if (to < T) { t += (T - to) * rate; T = to; pts.push([t, T]); } };
    const hold = d => { t += d; pts.push([t, T]); };
    const tl = TLIQ(c);
    if (c <= CA) {
      go(tl, 1); go(TS_A(c), 2);
      if (c > 2) go(TA_SOLV(c), 1);
      go(20, c > 2 ? 1.4 : 1);
    } else if (c < CB) {
      go(tl, 1); go(TE, 2); hold(100 * eutFrac(c)); go(20, 1);
    } else {
      go(tl, 1); go(TS_B(c), 2);
      if (c < 99) { go(TB_SOLV(c), 1); go(20, 1.4); } else go(20, 1);
    }
    return pts;
  };
  const timeAt = (pts, Tq) => {
    for (let i = 1; i < pts.length; i++) {
      const [t1, T1] = pts[i - 1], [t2, T2] = pts[i];
      if (T1 >= Tq && Tq >= T2) return T1 === T2 ? t1 : t1 + (T1 - Tq) / (T1 - T2) * (t2 - t1);
    }
    return pts[pts.length - 1][0];
  };

  /* Покроковий розрахунок за правилом важеля (для прикладу й калькулятора) */
  const lever = (c, T) => {
    const s = state(c, T), steps = [];
    const eut = T <= TE && c > CA && c < CB;
    steps.push(`Дано: C₀ = ${num(c)} % Sn; T = ${num(T, 0)} °C`);
    steps.push(`Ліквідус при C₀: T_лікв = ${num(TLIQ(c))} °C`);
    if (s.ph.length === 1) {
      steps.push(`Точка (C₀; T) лежить в однофазній області «${s.name}»: склад фази C = C₀ = ${num(c)} % Sn, частка 100 %`);
      return { s, steps, result: `${s.name}: C = ${num(c)} % Sn, частка 100 %` };
    }
    const [a, b] = s.ph;
    steps.push(`Область «${s.name}». Горизонталь (конода) при ${num(T, 0)} °C: C_${a.n} = ${num(a.C)} % Sn, C_${b.n} = ${num(b.C)} % Sn`);
    steps.push(`W_${a.n} = (C_${b.n} − C₀) / (C_${b.n} − C_${a.n}) = (${num(b.C)} − ${num(c)}) / (${num(b.C)} − ${num(a.C)}) = ${num(a.W, 3)} = ${pc(a.W)}`);
    steps.push(`W_${b.n} = (C₀ − C_${a.n}) / (C_${b.n} − C_${a.n}) = (${num(c)} − ${num(a.C)}) / (${num(b.C)} − ${num(a.C)}) = ${num(b.W, 3)} = ${pc(b.W)}`);
    steps.push(`Перевірка: W_${a.n} + W_${b.n} = ${pc(a.W + b.W)}`);
    if (eut) {
      const wp = s.micro[0][1], we = s.micro[1] ? s.micro[1][1] : 1;
      const pn = c < CE ? 'α' : 'β';
      steps.push(c === CE ? 'Структура: 100 % евтектики (α + β)' :
        `Структура: первинна фаза ${pn} — ${pc(wp)}, евтектика (α + β) — ${pc(we)}`);
    }
    return { s, steps, result: `${s.name}: ${a.n} — ${num(a.C)} % Sn, ${pc(a.W)}; ${b.n} — ${num(b.C)} % Sn, ${pc(b.W)}` };
  };

  /* Фіксований порядок клітинок для схеми структури (детермінований перемішувач) */
  const ORDER = (() => {
    const a = Array.from({ length: 100 }, (_, i) => i); let x = 12345;
    for (let i = 99; i > 0; i--) { x = (Math.imul(x, 1664525) + 1013904223) >>> 0; const j = Math.floor(x / 4294967296 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  })();

  const AX = { x: 36, y: 22, w: 180, h: 240 }, RNG = { xmin: 0, xmax: 100, ymin: 20, ymax: 350 };
  const CX = 246, CW = 100, CY = 22, CH = 100, MX = 246, MY = 154;
  const KIND = { L: 'transparent', 'α': 'var(--l3)', 'β': 'var(--bob)', E: 'url(#vydyvo-mz05-e)' };

  VYDYVO.card({
    id: 'mz-05-001',
    title: 'Діаграма стану та охолодження сплаву',
    level: 3,
    tags: ['діаграма стану', 'евтектика', 'ліквідус', 'солідус', 'правило важеля', 'Pb–Sn'],
    desc: 'Діаграма стану показує, які фази й якого складу існують у сплаві за даної температури; за нею визначають, коли сплав почне й закінчить тверднути та яка в нього буде структура. ' +
          'Картка веде сплав системи Pb–Sn із 350 °C донизу: перетин ліквідусу, солідусу, евтектичної горизонталі та ліній розчинності, поруч — крива охолодження й схема мікроструктури. ' +
          'Склад і частки фаз знаходять за правилом важеля на горизонталі (коноді) при вибраній температурі. ' +
          'Лінії діаграми прямі між опорними точками з джерел, час на кривій охолодження умовний, а мікроструктура — схема, не зображення шліфа.',
    formula: '<math display="block"><msub><mi>W</mi><mn>1</mn></msub><mo>=</mo><mfrac><mrow><msub><mi>C</mi><mn>2</mn></msub><mo>−</mo><msub><mi>C</mi><mn>0</mn></msub></mrow>' +
             '<mrow><msub><mi>C</mi><mn>2</mn></msub><mo>−</mo><msub><mi>C</mi><mn>1</mn></msub></mrow></mfrac></math>' +
             '<math display="block"><msub><mi>W</mi><mn>2</mn></msub><mo>=</mo><mfrac><mrow><msub><mi>C</mi><mn>0</mn></msub><mo>−</mo><msub><mi>C</mi><mn>1</mn></msub></mrow>' +
             '<mrow><msub><mi>C</mi><mn>2</mn></msub><mo>−</mo><msub><mi>C</mi><mn>1</mn></msub></mrow></mfrac></math>',
    vars: [
      ['C₀', 'склад сплаву (вміст Sn)', 'мас. %'],
      ['C₁, C₂', 'склади фаз на кінцях коноди (C₁ < C₂)', 'мас. % Sn'],
      ['W₁, W₂', 'масові частки фаз 1 і 2 (W₁ + W₂ = 1)', 'частка; у картці в %'],
      ['T', 'температура', '°C']
    ],
    params: [
      { key: 'C0', label: 'Склад сплаву (олово)', unit: 'мас. %', min: 1, max: 99, step: 1, def: 40 },
      { key: 'dT', label: 'Крок охолодження', unit: '°C', min: 5, max: 30, step: 5, def: 10 }
    ],
    anim: {
      view: [360, 366],
      setup(svg, lib) {
        const el = { lib };
        const defs = lib.el(svg, 'defs'), pat = lib.el(defs, 'pattern');
        lib.attr(pat, { id: 'vydyvo-mz05-e', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
        const r1 = lib.el(pat, 'rect'), r2 = lib.el(pat, 'rect');
        lib.attr(r1, { x: 0, y: 0, width: 3, height: 6 }); r1.style.fill = 'var(--l3)';
        lib.attr(r2, { x: 3, y: 0, width: 3, height: 6 }); r2.style.fill = 'var(--bob)';
        el.ax = lib.axes(svg, AX, RNG);
        const P = (c, T) => el.ax.toXY(c, T);
        el.P = P;
        const poly = (pts, st) => { const l = lib.path(svg, ''); l.set(pts.map(q => P(q[0], q[1]))); Object.assign(l.el.style, st); return l; };
        poly([[0, TPB], [CE, TE], [100, TSN]], { stroke: 'var(--accent)', strokeWidth: '2.5' });
        poly([[0, TPB], [17, 220], [CA, TE]], { stroke: 'var(--text)', strokeWidth: '2' });
        poly([[CB, TE], [100, TSN]], { stroke: 'var(--text)', strokeWidth: '2' });
        poly([[CA, TE], [CB, TE]], { stroke: 'var(--text)', strokeWidth: '2' });
        poly([[CA, TE], [11, 150], [2, 20]], { stroke: 'var(--muted)', strokeWidth: '2', strokeDasharray: '5 3' });
        poly([[CB, TE], [99, 150], [99, 20]], { stroke: 'var(--muted)', strokeWidth: '2', strokeDasharray: '5 3' });
        const lab = (s, c, T, dx, dy) => { const t = lib.text(svg, s, 'label'); const [x, y] = P(c, T); t.set(x + (dx || 0), y + (dy || 0)); t.el.style.fill = 'var(--muted)'; t.el.style.fontSize = '12px'; return t; };
        lab('L', 40, 300, 0, 0); lab('α + L', 19, 203, 0, 0); lab('β + L', 80, 193, 0, 0);
        lab('α', 3, 262, 0, 0); lab('β', 100, 110, 5, 0); lab('α + β', 38, 100, 0, 0);
        lab('183', 0, 183, -30, 4); lab('E', CE, TE, -3, -6);
        lib.text(svg, 'T, °C', 'muted-label').set(8, 14); lib.text(svg, 'Sn, мас. %', 'muted-label').set(150, 292);
        el.alloy = lib.line(svg, ''); Object.assign(el.alloy.el.style, { stroke: 'var(--v-force)', strokeWidth: '1.5' }); el.alloy.el.setAttribute('stroke-dasharray', '4 3');
        el.tie = lib.line(svg, ''); Object.assign(el.tie.el.style, { stroke: 'var(--bob)', strokeWidth: '4' });
        el.dot = lib.circle(svg, 5, ''); el.dot.el.style.fill = 'var(--v-force)';
        /* крива охолодження */
        const cl = (x1, y1, x2, y2) => { const l = lib.line(svg, ''); l.set(x1, y1, x2, y2); Object.assign(l.el.style, { stroke: 'var(--muted)', strokeWidth: '1.5' }); };
        cl(CX, CY, CX, CY + CH); cl(CX, CY + CH, CX + CW, CY + CH);
        const t1 = lib.text(svg, 'Охолодження', 'muted-label'); t1.set(CX, 14);
        const t2 = lib.text(svg, 't (умовно)', 'muted-label'); t2.set(CX + 38, CY + CH + 13);
        el.cool = lib.path(svg, ''); Object.assign(el.cool.el.style, { stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.cdot = lib.circle(svg, 4, ''); el.cdot.el.style.fill = 'var(--v-force)';
        /* схема мікроструктури */
        lib.text(svg, 'Мікроструктура', 'muted-label').set(MX, 148);
        el.cells = [];
        for (let i = 0; i < 100; i++) {
          const r = lib.el(svg, 'rect'); lib.attr(r, { x: MX + (i % 10) * 10, y: MY + Math.floor(i / 10) * 10, width: 10, height: 10 });
          r.style.stroke = 'var(--line)'; r.style.strokeWidth = '0.5'; r.style.fill = 'transparent'; el.cells.push(r);
        }
        const leg = (y, kind, s) => {
          const r = lib.el(svg, 'rect'); lib.attr(r, { x: MX, y, width: 11, height: 11 }); r.style.fill = KIND[kind]; r.style.stroke = 'var(--muted)'; r.style.strokeWidth = '1';
          const t = lib.text(svg, s, 'muted-label'); t.set(MX + 16, y + 10);
        };
        leg(262, 'α', 'α (Pb)'); leg(277, 'β', 'β (Sn)'); leg(292, 'E', 'евтектика'); leg(307, 'L', 'рідина L');
        /* читання */
        const mk = y => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
        el.r1 = mk(312); el.r2 = mk(328); el.r3 = mk(344);
        lib.text(svg, 'Лінії прямі між опорними точками; час на кривій умовний', 'muted-label').set(8, 360);
        el.sig = '';
        return el;
      },
      step(n, p, el) {
        const c = p.C0, dT = p.dT, total = Math.floor(330 / dT) + 1;
        const k = Math.min(Math.max(n, 0), total - 1), T = 350 - k * dT;
        const s = state(c, T), P = el.P;
        const [ax1, ay1] = P(c, 350), [ax2, ay2] = P(c, 20);
        el.alloy.set(ax1, ay1, ax2, ay2);
        const [dx, dy] = P(c, T); el.dot.set(dx, dy);
        if (s.ph.length === 2) {
          const [a, b] = s.ph, [x1, y1] = P(a.C, T), [x2] = P(b.C, T);
          el.tie.el.style.display = ''; el.tie.set(x1, y1, x2, y1);
        } else el.tie.el.style.display = 'none';
        const pts = coolPts(c), tot = pts[pts.length - 1][0] || 1;
        el.cool.set(pts.map(q => [CX + CW * q[0] / tot, CY + CH * (350 - q[1]) / 330]));
        const tn = timeAt(pts, T);
        el.cdot.set(CX + CW * tn / tot, CY + CH * (350 - T) / 330);
        const sig = c + '|' + T;
        if (el.sig !== sig) {
          el.sig = sig;
          let idx = 0, cum = 0;
          const kinds = new Array(100).fill('L');
          for (const [kd, fr] of s.micro) { const m = Math.round((cum + fr) * 100) - Math.round(cum * 100); for (let q = 0; q < m && idx < 100; q++) kinds[ORDER[idx++]] = kd; cum += fr; }
          el.cells.forEach((r, i) => { r.style.fill = KIND[kinds[i]]; });
        }
        el.r1.set(8, 312, `T = ${num(T, 0)} °C: ${s.name}; сплав ${num(c, 0)} % Sn`);
        const row = (t, f) => f ? `${f.n}: ${num(f.C)} % Sn, частка ${pc(f.W)}` : '';
        el.r2.set(8, 328, row(0, s.ph[0])); el.r3.set(8, 344, row(0, s.ph[1]));
        /* підпис кроку */
        let cap = `Крок ${k + 1}. T = ${num(T, 0)} °C: ${s.name}.`;
        if (k > 0) {
          const pv = state(c, T + dT), hasL = x => x.ph.some(f => f.n === 'L');
          if (T + dT > TE && T <= TE && c > CA && c < CB) cap += ' Перетнуто евтектичну горизонталь: L → α + β.';
          else if (pv.name === 'L' && s.name !== 'L') cap += ' Перетнуто ліквідус: з’явилися перші кристали.';
          else if (hasL(pv) && !hasL(s)) cap += ' Перетнуто солідус: рідини не лишилось.';
          else if (pv.ph.length === 1 && s.ph.length === 2 && !hasL(s)) cap += ' Перетнуто лінію розчинності: виділяється друга тверда фаза.';
        }
        return { total, caption: cap };
      }
    },
    example: p => {
      const r = lever(p.C0, 150);
      return { given: `Сплав ${num(p.C0, 0)} % Sn–${num(100 - p.C0, 0)} % Pb охолоджено до 150 °C`, steps: r.steps.slice(1), answer: r.result };
    },
    apply: {
      inputs: [
        { key: 'C0', label: 'Склад сплаву (олово)', unit: 'мас. %', min: 0.1, max: 99.9, def: 40, from: 'C0' },
        { key: 'T', label: 'Температура', unit: '°C', min: 20, max: 350, def: 220 }
      ],
      calc: v => {
        const r = lever(v.C0, v.T);
        const warn = v.T === TE ? 'При 183 °C відбувається евтектичне перетворення; розрахунок наведено для стану відразу після нього.' :
                     (v.T <= 150 ? 'Нижче 150 °C межа розчинності β узята сталою (99 % Sn): це наближення моделі.' : '');
        return { steps: r.steps, result: r.result, warn };
      },
      assumptions: [
        'Система Pb–Sn у рівновазі: охолодження настільки повільне, що склади фаз встигають вирівнюватися.',
        'Склад — масові відсотки олова, частки фаз — масові.',
        'Лінії діаграми — ламані через опорні точки джерел; між ними лінійна інтерполяція.'
      ],
      limits: [
        'Опорні значення лінійних ділянок взято з джерел [1], [2], [3], [4]; проміжні точки ліній — наближення моделі, особливо α-солідус при 0–17 % Sn (T > 220 °C).',
        'Нижче 150 °C межа розчинності β узята сталою (99 % Sn).',
        'Нерівноважне охолодження (швидке) дає інші структури, ніж на діаграмі.',
        'Крива охолодження показує лише характер перегинів і зупинки; нахили й тривалість умовні.'
      ],
      mistakes: [
        'Беруть склад фази з вертикалі сплаву, а не з кінців коноди на лініях діаграми.',
        'Плутають частки фаз при температурі T зі структурою: нижче 183 °C фаз лише дві (α + β), а структурних складових — первинна фаза й евтектика.',
        'Міняють місцями «плечі» важеля: частка фази пропорційна плечу до протилежного кінця коноди.',
        'Ставлять температуру точно 183 °C: це температура перетворення, а не стану, де діють звичайні правила двофазної області.'
      ],
      refs: [
        { name: 'Температура плавлення Pb', value: '327,46 °C', src: 3 },
        { name: 'Температура плавлення (кристалізації) Sn', value: '232 °C', src: 4 },
        { name: 'Евтектика Pb–Sn', value: '183 °C; 61,9 % Sn; α 18,3 % Sn; β 97,8 % Sn', src: 2 },
        { name: '150 °C, сплав 40 % Sn', value: 'C_α = 11 %, C_β = 99 %; W_α ≈ 0,67, W_β ≈ 0,33', src: 2 },
        { name: '220 °C, сплав 40 % Sn', value: 'C_α = 17 %, C_L = 46 %; W_α ≈ 0,21, W_L ≈ 0,79', src: 2 },
        { name: 'Розчинність Sn в α при кімнатній температурі', value: 'близько 2 %', src: 2 }
      ]
    },
    quiz: [
      { q: 'Сплав охолоджують із рідкого стану. Що відбувається при перетині ліквідусу?',
        options: ['Весь сплав стає твердим', 'З’являються перші кристали твердої фази', 'Рідина стає однорідною', 'Відбувається евтектичне перетворення'], right: 1,
        why: 'Ліквідус — межа, нижче якої в рідині починають з’являтися кристали; повністю тверднути сплав закінчує на солідусі [2].' },
      { q: 'Сплав 40 % Sn при 220 °C: C_α = 17 %, C_L = 46 %. Яка частка рідини?',
        options: ['≈ 21 %', '≈ 50 %', '≈ 67 %', '≈ 79 %'], right: 3,
        why: 'W_L = (C₀ − C_α) / (C_L − C_α) = (40 − 17) / (46 − 17) = 23 / 29 ≈ 0,79 [2].' },
      { q: 'Сплав 40 % Sn при 150 °C: C_α = 11 %, C_β = 99 %. Яка частка фази α?',
        options: ['≈ 33 %', '≈ 50 %', '≈ 67 %', '≈ 88 %'], right: 2,
        why: 'W_α = (99 − 40) / (99 − 11) = 59 / 88 ≈ 0,67 [2].' },
      { q: 'Яка ознака евтектичного перетворення на кривій охолодження сплаву з евтектичною складовою?',
        options: ['Горизонтальна ділянка при сталій температурі', 'Різке прискорення охолодження', 'Підвищення температури вище ліквідусу', 'Ознак немає'], right: 0,
        why: 'Поки рідина перетворюється на α + β, температура не падає; для Pb–Sn це 183 °C [4].' },
      { q: 'Як змінюється вигляд структури сплаву 30 % Sn нижче 183 °C?',
        options: ['Лише евтектика', 'Лише первинна α', 'Первинна α та евтектика α + β', 'Рідина й α'], right: 2,
        why: 'Сплав лівіше евтектичної точки (18,3 < C₀ < 61,9): первинна α кристалізується першою, залишок рідини при 183 °C перетворюється на евтектику α + β [2].' }
    ],
    note: 'На кривій охолодження сплаву з евтектичною складовою є горизонтальна ділянка при 183 °C: поки рідина перетворюється на α + β, температура не падає. За тривалістю такої зупинки й нахилами кривої пізнають ліквідус і евтектику під час термічного аналізу [4].',
    checked: '2026-12-17',
    sources: [{
      author: 'William D. Callister Jr., David G. Rethwisch',
      title: 'Materials Science and Engineering: An Introduction, 7th ed.',
      publisher: 'Hoboken: John Wiley & Sons',
      year: 2007,
      pages: 'Розд. 9 «Phase Diagrams» (бінарні евтектичні системи, правило важеля)'
    }, {
      title: 'Chapter 9: Phase Diagrams (слайди за Callister: Pb–Sn, приклади при 150 °C і 220 °C, евтектика)',
      url: 'https://avys.omu.edu.tr/storage/app/public/eburgaz/126494/ch09.pdf',
      accessed: '2026-12-17'
    }, {
      title: 'Los Alamos National Laboratory. Periodic Table of Elements: Lead',
      url: 'https://periodic.lanl.gov/82.shtml',
      accessed: '2026-12-17'
    }, {
      author: 'Jim Clark',
      title: 'Liquid-Solid Phase Diagrams: Tin and Lead',
      publisher: 'LibreTexts (Chemistry)',
      url: 'https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_(Physical_and_Theoretical_Chemistry)/Equilibria/Physical_Equilibria/Liquid-Solid_Phase_Diagrams%3A_Tin_and_Lead',
      accessed: '2026-12-17'
    }]
  });
})();
