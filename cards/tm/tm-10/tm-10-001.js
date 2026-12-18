/* Картка tm-10-001. Модель: плоский кривошипно-повзунний механізм, жорсткі ланки, кривошип обертається рівномірно проти годинникової стрілки.
   O = (0, 0), A = r(cos φ, sin φ), B = (xB, 0), xB = r cos φ + √(l² − r² sin² φ). МЦШ P шатуна AB — перетин прямої OA з вертикаллю через B. */
(() => {
  const S = 150, OX = 60, OY = 125;               // пікселів на метр, положення O на сцені
  const BOXV = { x: 4, y: 20, w: 352, h: 216 };   // область, куди заходять допоміжні лінії
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(3)).replace('.', ',').replace('-', '−');
  const num = (x, d = 2) => x.toFixed(d).replace('.', ',').replace('-', '−');

  /* Кінематика механізму для кута φ (рад), довжин r, l (м), швидкості точки A vA (м/с). */
  const solve = (phi, r, l, vA) => {
    const c = Math.cos(phi), s = Math.sin(phi);
    const dx = Math.sqrt(l * l - r * r * s * s);
    const xB = r * c + dx, w = vA / r;
    const wAB = -w * r * c / dx;                  // рад/с, «+» проти годинникової стрілки
    const vBx = -vA * s * xB / dx;                // м/с, вздовж осі x
    const far = Math.abs(c) < 0.02;
    const AP = far ? Infinity : Math.abs(xB / c - r);
    const BP = far ? Infinity : Math.abs(xB * s / c);
    return { c, s, dx, xB, w, wAB, vBx, far, AP, BP, P: far ? null : [xB, xB * s / c] };
  };

  const clip = (x1, y1, x2, y2, b) => {
    let t0 = 0, t1 = 1;
    const dx = x2 - x1, dy = y2 - y1;
    for (const [pp, qq] of [[-dx, x1 - b.x], [dx, b.x + b.w - x1], [-dy, y1 - b.y], [dy, b.y + b.h - y1]]) {
      if (pp === 0) { if (qq < 0) return null; continue; }
      const r = qq / pp;
      if (pp < 0) { if (r > t1) return null; if (r > t0) t0 = r; }
      else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
    return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
  };

  VYDYVO.card({
    id: 'tm-10-001',
    title: 'Миттєвий центр швидкостей',
    level: 3,
    tags: ['МЦШ', 'плоский рух', 'шатун', 'кутова швидкість', 'кривошипно-повзунний механізм'],
    desc: 'Миттєвий центр швидкостей (МЦШ) — точка рухомої плоскої фігури, швидкість якої в цей момент дорівнює нулю; відносно неї фігура миттєво обертається, тому за МЦШ швидко знаходять кутову швидкість ланки й швидкості її точок. ' +
          'Якщо відомі напрямки швидкостей двох точок, МЦШ лежить на перетині перпендикулярів до цих швидкостей, а швидкість точки пропорційна її відстані до МЦШ. ' +
          'Картка показує шатун кривошипно-повзунного механізму: кривошип обертається рівномірно проти годинникової стрілки, ланки жорсткі, шарніри без зазорів. ' +
          'МЦШ визначає лише швидкості: прискорення в цій точці в загальному випадку не дорівнює нулю, а її положення змінюється з кожним моментом руху.',
    formula: '<math display="block"><mi>ω</mi><mo>=</mo><mfrac><msub><mi>v</mi><mi>A</mi></msub><mrow><mi>A</mi><mi>P</mi></mrow></mfrac>' +
             '<mo>=</mo><mfrac><msub><mi>v</mi><mi>B</mi></msub><mrow><mi>B</mi><mi>P</mi></mrow></mfrac></math>',
    vars: [
      ['ω', 'кутова швидкість шатуна AB', 'рад/с'],
      ['v_A, v_B', 'швидкості точок A і B', 'м/с'],
      ['AP, BP', 'відстані від точок A і B до МЦШ P', 'м'],
      ['φ', 'кут повороту кривошипа OA від осі напрямної', '°'],
      ['r, l', 'довжини кривошипа OA і шатуна AB', 'м']
    ],
    params: [
      { key: 'phi', label: 'Кут кривошипа φ', unit: '°', min: 0, max: 360, step: 1, def: 40 },
      { key: 'r',   label: 'Довжина кривошипа r', unit: 'м', min: 0.1, max: 0.3, step: 0.01, def: 0.2 },
      { key: 'l',   label: 'Довжина шатуна l', unit: 'м', min: 0.4, max: 1, step: 0.05, def: 0.6 },
      { key: 'vA',  label: 'Швидкість точки A', unit: 'м/с', min: 0.5, max: 10, step: 0.5, def: 2 }
    ],
    anim: {
      view: [360, 314],
      setup(svg, lib) {
        const el = { lib };
        el.guide = lib.line(svg, ''); el.guide.el.style.stroke = 'var(--muted)'; el.guide.el.style.strokeWidth = '2'; el.guide.set(OX - 40, OY, 350, OY);
        lib.support(svg, 'pin').set(OX, OY, 0);
        el.perA = lib.line(svg, ''); el.perB = lib.line(svg, '');
        for (const l of [el.perA, el.perB]) { l.el.style.stroke = 'var(--muted)'; l.el.style.strokeWidth = '1.5'; l.el.setAttribute('stroke-dasharray', '5 4'); }
        el.crank = lib.line(svg, 'rod'); el.crank.el.style.strokeWidth = '5';
        el.rod = lib.line(svg, 'rod'); el.rod.el.style.strokeWidth = '4';
        el.block = lib.el(svg, 'rect', ''); lib.attr(el.block, { width: 28, height: 16, rx: 3 });
        el.block.style.fill = 'var(--panel)'; el.block.style.stroke = 'var(--text)'; el.block.style.strokeWidth = '2';
        el.pa = lib.circle(svg, 5, 'bob'); el.po = lib.circle(svg, 4, 'bob');
        el.P = lib.circle(svg, 6, ''); el.P.el.style.fill = 'var(--v-force)';
        el.vA = lib.arrow(svg, 'vA', 'velocity'); el.vB = lib.arrow(svg, 'vB', 'velocity');
        const mk = (str, y, size) => { const t = lib.text(svg, str, 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = size || '12px'; t.set(8, y); return t; };
        el.lO = mk('O', 0); el.lA = mk('A', 0); el.lB = mk('B', 0); el.lP = mk('P — МЦШ', 0);
        el.r1 = mk('', 258); el.r2 = mk('', 274); el.r3 = mk('', 290); el.r4 = mk('', 306);
        lib.text(svg, 'Стрілки: 8 пікс. на 1 м/с; обертання кривошипа уповільнено', 'muted-label').set(8, 13);
        return el;
      },
      frame(t, p, el) {
        const lib = el.lib;
        const phi = (p.phi * Math.PI / 180 + 0.6 * t) % (2 * Math.PI);
        const k = solve(phi, p.r, p.l, p.vA);
        const T = (x, y) => [OX + S * x, OY - S * y];
        const [ax, ay] = T(p.r * k.c, p.r * k.s), [bx, by] = T(k.xB, 0);
        el.crank.set(OX, OY, ax, ay); el.rod.set(ax, ay, bx, by);
        lib.attr(el.block, { x: bx - 14, y: by - 8 });
        el.pa.set(ax, ay); el.po.set(OX, OY);
        el.vA.set(ax, ay, -8 * p.vA * k.s, -8 * p.vA * k.c);
        el.vB.set(bx, by - 18, 8 * k.vBx, 0);
        /* перпендикуляри до швидкостей: через A — пряма OA, через B — вертикаль */
        const reach = k.far ? 6 : 6;
        const sA = k.far ? 1 : Math.sign(k.xB / k.c - p.r) || 1;
        const lenA = k.far ? reach : Math.min(k.AP, reach);
        const eA = T(p.r * k.c + sA * k.c * lenA, p.r * k.s + sA * k.s * lenA);
        const cA = clip(ax, ay, eA[0], eA[1], BOXV);
        if (cA) { el.perA.el.style.display = ''; el.perA.set(cA[0], cA[1], cA[2], cA[3]); } else el.perA.el.style.display = 'none';
        const sB = k.far ? 1 : Math.sign(k.xB * k.s / k.c) || 1;
        const lenB = k.far ? reach : Math.min(k.BP, reach);
        const eB = T(k.xB, sB * lenB);
        const cB = clip(bx, by, eB[0], eB[1], BOXV);
        if (cB) { el.perB.el.style.display = ''; el.perB.set(cB[0], cB[1], cB[2], cB[3]); } else el.perB.el.style.display = 'none';
        let pIn = false;
        if (k.P) {
          const [px, py] = T(k.P[0], k.P[1]);
          pIn = px >= BOXV.x && px <= BOXV.x + BOXV.w && py >= BOXV.y && py <= BOXV.y + BOXV.h;
          el.P.set(px, py);
          el.lP.set(Math.min(px + 9, 290), py + (py > 40 ? -9 : 16));
        }
        el.P.el.style.display = pIn ? '' : 'none';
        el.lP.el.style.display = pIn ? '' : 'none';
        el.lO.set(OX - 16, OY - 8); el.lA.set(ax + (k.c >= 0 ? 8 : -16), ay + (k.s >= 0 ? -8 : 16)); el.lB.set(bx + 16, by + 4);
        const wdir = Math.abs(k.wAB) < 1e-9 ? '' : (k.wAB < 0 ? ' (за год. стрілкою)' : ' (проти год. стрілки)');
        el.r1.set(8, 258, `φ = ${num(phi * 180 / Math.PI, 0)}°;  ω кривошипа = ${fmt(k.w)} рад/с`);
        el.r2.set(8, 274, k.far ? 'МЦШ у нескінченності: шатун миттєво рухається поступально' :
                                   `AP = ${fmt(k.AP)} м;  BP = ${fmt(k.BP)} м${pIn ? '' : ' (P поза сценою)'}`);
        el.r3.set(8, 290, `ω шатуна = ${fmt(Math.abs(k.wAB))} рад/с${wdir}`);
        el.r4.set(8, 306, `vB = ${fmt(Math.abs(k.vBx))} м/с`);
      }
    },
    example: p => {
      const phi = p.phi * Math.PI / 180, k = solve(phi, p.r, p.l, p.vA);
      const head = `r = ${fmt(p.r)} м; l = ${fmt(p.l)} м; φ = ${fmt(p.phi)}°; v_A = ${fmt(p.vA)} м/с`;
      const xb = `x_B = r·cos φ + √(l² − r²·sin² φ) = ${fmt(k.xB)} м`;
      if (k.far) {
        return { given: head, steps: [xb, 'cos φ ≈ 0: швидкості точок A і B паралельні, перпендикуляри до них не перетинаються — МЦШ у нескінченності.', 'Шатун рухається миттєво поступально: ω = 0, v_B = v_A.'],
                 answer: `ω = 0; v_B = ${fmt(p.vA)} м/с` };
      }
      const wAB = p.vA / k.AP, vB = wAB * k.BP;
      return {
        given: head,
        steps: [
          xb,
          `МЦШ P лежить на прямій OA і на вертикалі через B: AP = |x_B / cos φ − r| = ${fmt(k.AP)} м`,
          `BP = |x_B·tg φ| = ${fmt(k.BP)} м`,
          `ω = v_A / AP = ${fmt(p.vA)} / ${fmt(k.AP)} = ${fmt(wAB)} рад/с`,
          `v_B = ω·BP = ${fmt(wAB)} · ${fmt(k.BP)} = ${fmt(vB)} м/с`
        ],
        answer: `ω шатуна ≈ ${fmt(wAB)} рад/с; v_B ≈ ${fmt(vB)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'v1', label: 'Швидкість першої точки v₁', unit: 'м/с', min: 0, max: 1000, def: 2 },
        { key: 'd1', label: 'Відстань від першої точки до МЦШ r₁', unit: 'м', min: 0.001, max: 1000, def: 1.15 },
        { key: 'd2', label: 'Відстань від другої точки до МЦШ r₂', unit: 'м', min: 0, max: 1000, def: 1.17 },
        { key: 'd3', label: 'Відстань від третьої точки до МЦШ r₃', unit: 'м', min: 0, max: 1000, def: 0.5 }
      ],
      calc: v => {
        const w = v.v1 / v.d1, v2 = w * v.d2, v3 = w * v.d3;
        return {
          steps: [
            `Дано: v₁ = ${fmt(v.v1)} м/с; r₁ = ${fmt(v.d1)} м; r₂ = ${fmt(v.d2)} м; r₃ = ${fmt(v.d3)} м`,
            `Кутова швидкість ланки: ω = v₁ / r₁ = ${fmt(v.v1)} / ${fmt(v.d1)} = ${fmt(w)} рад/с`,
            `v₂ = ω·r₂ = ${fmt(w)} · ${fmt(v.d2)} = ${fmt(v2)} м/с`,
            `v₃ = ω·r₃ = ${fmt(w)} · ${fmt(v.d3)} = ${fmt(v3)} м/с`,
            'Напрям: швидкість кожної точки перпендикулярна до відрізка, що з’єднує її з МЦШ, і спрямована в бік обертання ланки.'
          ],
          result: `ω = ${fmt(w)} рад/с; v₂ = ${fmt(v2)} м/с; v₃ = ${fmt(v3)} м/с`
        };
      },
      assumptions: [
        'Ланка жорстка й рухається в одній площині.',
        'МЦШ уже знайдено (графічно, як перетин перпендикулярів до швидкостей) і виміряно відстані до нього.',
        'Усі відстані взято в одному масштабі й одиницях (метри).'
      ],
      limits: [
        'МЦШ дає лише швидкості: прискорення точки, що збігається з МЦШ, не обов’язково нульове [1].',
        'Якщо швидкості двох точок паралельні й перпендикуляри не перетинаються, МЦШ у нескінченності: ω = 0, швидкості точок однакові.',
        'Формули положення повзуна й МЦШ у кривошипно-повзунному механізмі на сцені виведено з геометрії схеми; джерела [1], [2] подають сам метод МЦШ.'
      ],
      mistakes: [
        'Проводять перпендикуляри до ланок, а не до швидкостей точок; для точки на кривошипі перпендикуляр до v_A збігається з лінією OA, а для повзуна — вертикаль.',
        'Беруть за r відстань до центра ланки замість відстані до МЦШ.',
        'Вважають, що точка МЦШ нерухома: вона миттєва й в іншому положенні механізму лежить в іншому місці.',
        'Користуються МЦШ для прискорень, як для швидкостей [1].'
      ]
    },
    quiz: [
      { q: 'Відомі напрямки швидкостей двох точок плоскої фігури. Як знайти МЦШ?',
        options: ['Як середину відрізка між цими точками', 'Як перетин перпендикулярів до цих швидкостей, проведених через ці точки', 'Як перетин напрямків самих швидкостей', 'Як центр ваги фігури'], right: 1,
        why: 'МЦШ лежить на перпендикулярі до швидкості кожної точки, тому знаходиться на перетині двох перпендикулярів [1][2].' },
      { q: 'Чому дорівнює швидкість точки, яка в цей момент збігається з МЦШ?',
        options: ['Нулю', 'Швидкості центра ланки', 'Максимальній швидкості в ланці', 'ω·l, де l — довжина ланки'], right: 0,
        why: 'За означенням МЦШ — точка, швидкість якої в цей момент дорівнює нулю [1].' },
      { q: 'Швидкість точки 3 м/с, її відстань до МЦШ 0,5 м. Яка швидкість точки на відстані 1,5 м від МЦШ тієї самої ланки?',
        options: ['1 м/с', '3 м/с', '6 м/с', '9 м/с'], right: 3,
        why: 'ω = 3 / 0,5 = 6 рад/с, v = ω·r = 6 · 1,5 = 9 м/с.' },
      { q: 'Кривошип лежить вздовж напрямної (φ = 0°). Де в цей момент МЦШ шатуна на сцені?',
        options: ['У точці O', 'У точці A', 'У точці B, тому v_B = 0', 'У нескінченності'], right: 2,
        why: 'v_A перпендикулярна напрямній, перпендикуляр через A — сама напрямна; через B перпендикуляр — вертикаль; вони перетинаються в точці B.' },
      { q: 'Чи можна визначати прискорення точок ланки так само, за відстанями до МЦШ?',
        options: ['Так, a = ω²·r для всіх точок', 'Ні: МЦШ не обов’язково має нульове прискорення', 'Так, але лише для кривошипа', 'Так, якщо ω стале'], right: 1,
        why: 'Джерело [1] прямо зазначає: МЦШ не обов’язково має нульове прискорення.' }
    ],
    note: 'Із МЦШ швидко видно, що в кривошипно-повзунному механізмі ω шатуна змінюється в ході оберту. У момент, коли кривошип перпендикулярний напрямній, шатун миттєво рухається поступально, і швидкість повзуна дорівнює швидкості точки A.',
    checked: '2026-12-17',
    sources: [{
      title: 'Mechanics Map. Instantaneous Center of Zero Velocity (ICZV)',
      url: 'https://mechanicsmap.psu.edu/websites/12_rigid_body_kinematics/12-7_instantaneous_center_of_zero_velocity/instantaneous_center_of_zero_velocity.html',
      accessed: '2026-12-17'
    }, {
      title: 'Instant centre of rotation (Wikipedia)',
      url: 'https://en.wikipedia.org/wiki/Instant_centre_of_rotation',
      accessed: '2026-12-17'
    }]
  });
})();
