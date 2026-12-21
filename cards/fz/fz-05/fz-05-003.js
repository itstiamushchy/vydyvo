/* Картка fz-05-003. Модель: колесо радіуса R і брусок з однаковим навантаженням N = m·g рухаються рівномірно; F_кочення = b·N/R (b — коефіцієнт опору коченню, має розмірність довжини), F_ковзання = μ·N; g = 9,8 м/с². */
(() => {
  const G = 9.8, X0 = 44, DEC = 46;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const LG = v => Math.max(2, DEC * (Math.log10(Math.max(v, 1e-9)) + 3));

  VYDYVO.card({
    id: 'fz-05-003',
    title: 'Тертя кочення',
    level: 3,
    tags: ['динаміка', 'тертя кочення', 'опір коченню', 'колесо', 'порівняння з ковзанням'],
    desc: 'Колесо, що котиться, зазнає сили опору коченню F = b·N/R, де N — навантаження на колесо, R — радіус, b — коефіцієнт опору коченню з розмірністю довжини (еквівалентно F = C·N, де C = b/R — безрозмірний коефіцієнт). ' +
          'Для бруска, що ковзає, F = μ·N; коефіцієнт опору коченню, як правило, значно менший за коефіцієнт тертя ковзання, тому котити легше, ніж тягти. ' +
          'Картка порівнює обидві сили для однакового навантаження на логарифмічній шкалі. ' +
          'Модель: рівномірний рух по горизонтальній поверхні, b і μ сталі, g = 9,8 м/с².',
    formula: '<math display="block"><msub><mi>F</mi><mi>кот</mi></msub><mo>=</mo><mfrac><mrow><mi>b</mi><mi>N</mi></mrow><mi>R</mi></mfrac><mo>=</mo><mi>C</mi><mi>N</mi></math>' +
             '<math display="block"><msub><mi>F</mi><mi>ков</mi></msub><mo>=</mo><mi>μ</mi><mi>N</mi><mo>,</mo><mspace width="1em"/><mi>N</mi><mo>=</mo><mi>m</mi><mi>g</mi></math>',
    vars: [
      ['m', 'маса навантаження', 'кг'],
      ['R', 'радіус колеса', 'м'],
      ['b', 'коефіцієнт опору коченню (довжина)', 'м'],
      ['C', 'безрозмірний коефіцієнт кочення, C = b/R', '—'],
      ['μ', 'коефіцієнт тертя ковзання', '—'],
      ['N', 'навантаження, N = mg', 'Н']
    ],
    params: [
      { key: 'm',  label: 'Навантаження m', unit: 'кг', min: 1, max: 100, step: 1, def: 20 },
      { key: 'R',  label: 'Радіус колеса R', unit: 'м', min: 0.05, max: 0.5, step: 0.05, def: 0.15 },
      { key: 'b',  label: 'Коефіцієнт кочення b', unit: 'м', min: 0.0005, max: 0.01, step: 0.0005, def: 0.002 },
      { key: 'mu', label: 'Коефіцієнт ковзання μ', unit: '', min: 0.1, max: 0.8, step: 0.05, def: 0.4 }
    ],
    anim: {
      view: [360, 352],
      setup(svg, lib) {
        const el = { lib, svg };
        el.g1 = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.g1.set(0, 92, 360, 92);
        el.g2 = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.g2.set(0, 160, 360, 160);
        el.w = st(lib.circle(svg, 22, ''), { fill: 'none', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.sp1 = st(lib.line(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2' }); el.sp2 = st(lib.line(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2' });
        el.blk = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        lib.text(svg, 'Колесо (рівномірне кочення)', 'muted-label').set(8, 18);
        lib.text(svg, 'Брусок (рівномірне ковзання)', 'muted-label').set(8, 108);
        el.nm1 = lib.text(svg, 'кочення', 'muted-label'); el.nm1.set(X0, 194);
        el.nm2 = lib.text(svg, 'ковзання', 'muted-label'); el.nm2.set(X0, 226);
        el.ax = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1.5' }); el.ax.set(X0, 254, X0 + 6 * DEC, 254);
        for (let k = 0; k <= 6; k++) {
          const tk = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1.5' }); tk.set(X0 + k * DEC, 254, X0 + k * DEC, 259);
          const lb = lib.text(svg, num(Math.pow(10, k - 3), k < 3 ? 3 - k : 0), 'muted-label'); lb.set(X0 + k * DEC - 10, 272);
        }
        lib.text(svg, 'F, Н (логарифмічна шкала)', 'muted-label').set(X0, 288);
        el.bar1 = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.6', stroke: 'none' });
        el.bar2 = st(lib.path(svg, ''), { fill: 'var(--v-force)', fillOpacity: '0.6', stroke: 'none' });
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const N = p.m * G, Fr = p.b * N / p.R, Fs = p.mu * N, dx = (t * 50) % 240, cx = 60 + dx, ang = dx / 22;
        el.w.set(cx, 70);
        el.sp1.set(cx, 70, cx + 22 * Math.cos(ang), 70 + 22 * Math.sin(ang));
        el.sp2.set(cx, 70, cx - 22 * Math.cos(ang), 70 - 22 * Math.sin(ang));
        const bx = 36 + dx;
        el.blk.set([[bx, 128], [bx + 48, 128], [bx + 48, 160], [bx, 160], [bx, 128]]);
        el.bar1.set([[X0, 198], [X0 + LG(Fr), 198], [X0 + LG(Fr), 214], [X0, 214], [X0, 198]]);
        el.bar2.set([[X0, 230], [X0 + LG(Fs), 230], [X0 + LG(Fs), 246], [X0, 246], [X0, 230]]);
        el.r1.set(8, 312, `N = mg = ${num(N)} Н;  C = b/R = ${num(p.b / p.R, 4)}`);
        el.r2.set(8, 330, `F_кочення = bN/R = ${num(Fr, 2)} Н;  F_ковзання = μN = ${num(Fs, 1)} Н`);
        el.r3.set(8, 348, `F_ковзання / F_кочення = ${num(Fs / Fr, 1)}`);
      }
    },
    example: p => {
      const N = p.m * G, C = p.b / p.R, Fr = C * N, Fs = p.mu * N;
      return {
        given: `m = ${fmt(p.m)} кг; R = ${fmt(p.R)} м; b = ${fmt(p.b)} м; μ = ${fmt(p.mu)}; g = 9,8 м/с²`,
        steps: [
          `N = mg = ${fmt(p.m)}·9,8 = ${fmt(N)} Н`,
          `C = b/R = ${fmt(p.b)}/${fmt(p.R)} = ${fmt(C)}`,
          `F_кочення = C·N = ${fmt(C)}·${fmt(N)} = ${fmt(Fr)} Н`,
          `F_ковзання = μN = ${fmt(p.mu)}·${fmt(N)} = ${fmt(Fs)} Н; відношення = ${fmt(Fs / Fr)}`
        ],
        answer: `F_кочення = ${fmt(Fr)} Н; F_ковзання = ${fmt(Fs)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса навантаження m', unit: 'кг', min: 0.001, max: 1000000, def: 20, from: 'm' },
        { key: 'R', label: 'Радіус колеса R', unit: 'м', min: 0.001, max: 1000, def: 0.15, from: 'R' },
        { key: 'b', label: 'Коефіцієнт кочення b', unit: 'м', min: 0, max: 1, def: 0.002, from: 'b' },
        { key: 'mu', label: 'Коефіцієнт ковзання μ (для порівняння)', unit: '', min: 0.001, max: 5, def: 0.4, from: 'mu' }
      ],
      calc: v => {
        const N = v.m * G, C = v.b / v.R, Fr = C * N, Fs = v.mu * N;
        return {
          warn: Fr > Fs ? 'Опір коченню більший за тертя ковзання — перевірте введені коефіцієнти.' : '',
          steps: [
            `Дано: m = ${fmt(v.m)} кг; R = ${fmt(v.R)} м; b = ${fmt(v.b)} м; μ = ${fmt(v.mu)}; g = 9,8 м/с²`,
            `Навантаження: N = mg = ${fmt(N)} Н`,
            `Безрозмірний коефіцієнт: C = b/R = ${fmt(C)}`,
            `Опір коченню: F = C·N = bN/R = ${fmt(Fr)} Н`,
            `Для порівняння, ковзання: F = μN = ${fmt(Fs)} Н (відношення ковзання до кочення: ${fmt(Fs / Fr)})`
          ],
          result: `F_кочення = ${fmt(Fr)} Н; F_ковзання = ${fmt(Fs)} Н`
        };
      },
      assumptions: [
        'Рівномірний рух по горизонтальній поверхні; сила тяги дорівнює силі опору.',
        'Опір коченню F = C·N, C = b/R; коефіцієнт b — довжина, що залежить від матеріалів колеса та поверхні [1].',
        'Коефіцієнти b і μ сталі й задані для конкретної пари матеріалів; g = 9,8 м/с².'
      ],
      limits: [
        'Коефіцієнт кочення залежить від матеріалу, тиску в шині, швидкості й стану поверхні; значення треба брати з довідників для конкретного випадку, а не припускати.',
        'Модель не враховує опір повітря, пробуксовування й тертя в підшипниках.',
        'Загальне правило «F = bN/R» — наближення; точний опір залежить від конструкції колеса [1].'
      ],
      mistakes: [
        'Ставлять b у метри, а R у міліметри (або навпаки): обидва мають бути в метрах.',
        'Беруть коефіцієнт ковзання μ замість коефіцієнта кочення.',
        'Вважають опір коченню нульовим: він малий, але ненульовий [1].',
        'Плутають безрозмірний C = b/R з довжиною b.'
      ],
      refs: [
        { name: 'Коефіцієнт кочення', value: 'F = C·N (C безрозмірний)', src: 1 },
        { name: 'Коефіцієнт b', value: 'довжина; C = b/R', src: 1 },
        { name: 'Порівняння', value: 'опір коченню, як правило, значно менший за тертя ковзання', src: 1 }
      ]
    },
    quiz: [
      { q: 'm = 20 кг, g = 9,8 м/с², R = 0,15 м, b = 0,002 м. Чому дорівнює C = b/R?',
        options: ['0,0133', '0,133', '0,3', '13,3'], right: 0,
        why: 'C = 0,002/0,15 ≈ 0,0133.' },
      { q: 'Для тих самих даних знайдіть опір коченню F = C·N (N = 196 Н).',
        options: ['≈ 0,26 Н', '≈ 2,6 Н', '≈ 26 Н', '≈ 78 Н'], right: 1,
        why: 'F = 0,0133·196 ≈ 2,6 Н.' },
      { q: 'Для μ = 0,4 і N = 196 Н знайдіть силу тертя ковзання. У скільки разів вона більша за опір коченню (≈ 2,6 Н)?',
        options: ['≈ 78 Н; у ≈ 30 разів', '≈ 78 Н; у ≈ 3 рази', '≈ 7,8 Н; у ≈ 3 рази', '≈ 196 Н; у ≈ 75 разів'], right: 0,
        why: 'F = 0,4·196 = 78,4 Н; відношення 78,4/2,6 ≈ 30.' },
      { q: 'Радіус колеса збільшили вдвічі (b і N незмінні). Як змінився опір коченню?',
        options: ['Зріс удвічі', 'Зменшився вдвічі', 'Не змінився', 'Зріс учетверо'], right: 1,
        why: 'F = bN/R обернено пропорційна R.' },
      { q: 'Як співвідносяться опір коченню й тертя ковзання за однакового навантаження зазвичай?',
        options: ['Кочення значно менше', 'Кочення значно більше', 'Однакові', 'Залежить від кольору'], right: 0,
        why: 'Коефіцієнт опору коченню, як правило, значно менший за коефіцієнт тертя ковзання [1].' }
    ],
    note: 'Колесо вигідне, бо замінює ковзання коченням: сила опору, як правило, значно менша за тертя ковзання за однакового навантаження. Точне відношення залежить від μ, b і R, тож слайдери показують лише модель, а не таблицю матеріалів.',
    checked: '2026-12-19',
    sources: [{
      author: 'Wikipedia contributors',
      title: 'Rolling resistance',
      publisher: 'Wikimedia Foundation',
      url: 'https://en.wikipedia.org/wiki/Rolling_friction',
      accessed: '2026-12-19'
    }]
  });
})();
