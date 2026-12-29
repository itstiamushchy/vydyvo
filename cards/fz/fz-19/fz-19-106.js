/* Картка fz-19-106. Модель: тонка лінза біля ока; D = −1/d_д (міопія), D = 1/0,25 − 1/d_б (гіперметропія). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const d2 = x => fmt(+x.toFixed(2));
  const solve = (mode, x) => mode === 0 ? { D: -1 / x, s: [`D = −1/d_д = −1/${fmt(x)} = ${d2(-1 / x)} дптр`] } : { D: 4 - 1 / x, s: [`D = 1/0,25 − 1/d_б = 4 − 1/${fmt(x)} = ${d2(4 - 1 / x)} дптр`] };
  const lens = D => D < 0 ? 'розсіювальна лінза' : D > 0 ? 'збиральна лінза' : 'лінза не потрібна';
  const EYE = [{ n: 'норма', lo: 0, hi: 4 }, { n: 'короткозорість', lo: 2, hi: 6 }, { n: 'далекозорість', lo: -2, hi: 2 }];

  VYDYVO.card({
    id: 'fz-19-106',
    title: 'Око та корекція зору',
    level: 1,
    tags: ['око', 'короткозорість', 'далекозорість', 'окуляри', 'діоптрії'],
    desc: 'Здорове око фокусує зображення на сітківці. При короткозорості фокус опиняється перед сітківкою, при далекозорості — за нею; лінза окулярів виправляє це. Межі: тонка лінза біля ока. Картка не замінює огляд лікаря.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>D</mi><mo>=</mo><mo>−</mo><mfrac><mn>1</mn><msub><mi>d</mi><mi>д</mi></msub></mfrac></mtd></mtr><mtr><mtd><mi>D</mi><mo>=</mo><mfrac><mn>1</mn><mn>0,25</mn></mfrac><mo>−</mo><mfrac><mn>1</mn><msub><mi>d</mi><mi>б</mi></msub></mfrac></mtd></mtr></mtable></math>',
    vars: [['D', 'оптична сила лінзи', 'дптр'], ['d_д', 'дальня точка короткозорого ока', 'м'], ['d_б', 'найближча точка далекозорого ока', 'м'], ['0,25', 'нормальна найближча точка', 'м']],
    params: [
      { key: 'd', label: 'Відстань до предмета', unit: 'м', min: 0.25, max: 6, step: 0.25, def: 3 },
      { key: 'v', label: 'Зір: 1 норма, 2 коротко-, 3 далекозорість', unit: '', min: 1, max: 3, step: 1, def: 2 },
      { key: 'D', label: 'Лінза окулярів D', unit: 'дптр', min: -4, max: 4, step: 0.25, def: 0 }
    ],
    anim: {
      view: [360, 330],
      setup(svg, lib) {
        const el = {};
        el.eye = ln(lib, svg, 'var(--text)', 2); el.ret = ln(lib, svg, '#dc2626', 6);
        el.cl = ln(lib, svg, 'var(--accent)', 2, { fill: 'rgba(14,165,233,.25)' });
        el.gl = ln(lib, svg, '#a855f7', 2, { fill: 'rgba(168,85,247,.2)' });
        el.a = ln(lib, svg, '#f59e0b', 2); el.b = ln(lib, svg, '#f59e0b', 2);
        el.x1 = ln(lib, svg, '#f59e0b', 1.5, { strokeDasharray: '4 3' }); el.x2 = ln(lib, svg, '#f59e0b', 1.5, { strokeDasharray: '4 3' }); el.f = dot(lib, svg, 6, '#059669'); el.o = lib.arrow(svg, '', 'velocity'); el.pt = dot(lib, svg, 4, '#f59e0b');
        cap(lib, svg, 'сітківка', 296, 58); el.gc = info(lib, svg);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const E = EYE[p.v - 1], need = 1 / p.d - p.D, cx = 245, cy = 140, R = 75, ret = cx + R;
        el.eye.set(ring(cx, cy, R, 60));
        el.ret.set([...Array(21)].map((_, k) => { const f = -0.6 + k * 0.06; return [cx + R * Math.cos(f), cy + R * Math.sin(f)]; }));
        const lx = cx - R + 14;
        el.cl.set([[lx, cy - 34], [lx + 9, cy - 17], [lx + 12, cy], [lx + 9, cy + 17], [lx, cy + 34], [lx - 9, cy + 17], [lx - 12, cy], [lx - 9, cy - 17], [lx, cy - 34]]);
        const gx = 130, w = Math.abs(p.D) * 2.5;
        el.gl.el.style.display = p.D ? '' : 'none';
        if (p.D > 0) el.gl.set([[gx, cy - 45], [gx + w, cy], [gx, cy + 45], [gx - w, cy], [gx, cy - 45]]);
        else if (p.D < 0) el.gl.set([[gx - w - 2, cy - 45], [gx + w + 2, cy - 45], [gx + 2, cy], [gx + w + 2, cy + 45], [gx - w - 2, cy + 45], [gx - 2, cy], [gx - w - 2, cy - 45]]);
        el.gc.set(gx - 22, 76, p.D ? 'окуляри' : '');
        const err = need < E.lo ? need - E.lo : need > E.hi ? need - E.hi : 0;
        const fx = ret + Math.max(-70, Math.min(30, err * 14));
        const ox = 20 + (6 - p.d) * 2;
        el.o.set(ox, cy + 22, 0, -44); el.pt.set(ox, cy - 22);
        const h = 26, yIn = cy - h;
        const end = x => fx >= x ? [[fx, cy]] : [];
        const ray = s => { const top = [[ox, cy], [gx, cy + s * (h - p.D * 1.5)], [lx, cy + s * h]]; const tail = fx >= ret ? [[ret, cy + s * h * (fx - ret) / (fx - lx)]] : [[fx, cy], [ret, cy - s * h * (ret - fx) / (fx - lx)]]; return top.concat(tail); };
        el.a.set(ray(-1)); el.b.set(ray(1));
        el.f.set(fx, cy);
        [[el.x1, -1], [el.x2, 1]].forEach(([e, k]) => e.set(fx > ret ? [[ret, cy + k * h * (fx - ret) / (fx - lx)], [fx, cy]] : [[fx, cy], [fx, cy]]));
        const g = 0.55 + 0.45 * Math.abs(Math.sin(t * 2));
        el.f.el.style.opacity = String(err ? g : 1);
        el.r1.set(8, 260, `${E.n}; предмет на ${fmt(p.d)} м; лінза ${p.D > 0 ? '+' : ''}${fmt(p.D)} дптр`);
        el.r2.set(8, 284, err < 0 ? 'фокус перед сітківкою — нерізко' : err > 0 ? 'фокус за сітківкою — нерізко' : 'фокус на сітківці — різко');
        el.r3.set(8, 312, 'схема: зміщення фокуса перебільшено');
      }
    },
    example: p => { if (p.v === 3) { const q = solve(1, 0.5); return { given: 'далекозорість, найближча точка 0,5 м', steps: q.s, answer: `D = +${d2(q.D)} дптр, ${lens(q.D)}` }; } if (p.v === 2) { const q = solve(0, 0.5); return { given: 'короткозорість, дальня точка 0,5 м', steps: q.s, answer: `D = ${d2(q.D)} дптр, ${lens(q.D)}` }; } return { given: 'нормальний зір: найближча точка 0,25 м', steps: ['D = 1/0,25 − 1/0,25 = 0 дптр'], answer: 'лінза не потрібна' }; },
    apply: {
      inputs: [
        { key: 'mode', label: 'Вада зору', options: ['короткозорість (дальня точка)', 'далекозорість (найближча точка)'], def: 0 },
        { key: 'x', label: 'Дальня точка d_д', unit: 'м', min: 0.05, max: 1000, def: 0.3, when: { mode: 0 } },
        { key: 'y', label: 'Найближча точка d_б', unit: 'м', min: 0.25, max: 100, def: 1, when: { mode: 1 } }
      ],
      calc: v => { const x = v.mode === 0 ? v.x : v.y, q = solve(v.mode, x); return { warn: '', steps: [`Дано: ${v.mode === 0 ? 'дальня' : 'найближча'} точка ${fmt(x)} м`, ...q.s], result: `D = ${q.D > 0 ? '+' : ''}${d2(q.D)} дптр, ${lens(q.D)}` }; },
      assumptions: ['P = 1/d_o + 1/d_i, для коригувальних лінз d_i від’ємна; нормальна найближча точка 25 см [1].', 'Відстань між лінзою та оком прийнято рівною нулю. У прикладах 26.3 і 26.4 вона 1,5 см, тому там −3,51 і +3,24 дптр [1].', 'В анімації для наочності: акомодація 4 дптр, вада 2 дптр. Це припущення картки.'],
      limits: ['Астигматизм і вікові зміни не розглядаються.', 'Не замінює огляд лікаря та рецепт окулярів.', 'Схема ока й зміщення фокуса умовні.'],
      mistakes: ['Призначають збиральну лінзу при короткозорості.', 'Підставляють відстань у сантиметрах замість метрів.'],
      refs: [{ name: 'Нормальна найближча точка', value: '25 см', src: 1 }, { name: 'Приклад 26.3: дальня точка 30 см, лінза за 1,5 см', value: '−3,51 дптр', src: 1 }]
    },
    quiz: [
      { q: 'Короткозорому оку потрібна лінза…', options: ['розсіювальна', 'збиральна'], right: 0, why: 'D < 0 [1].' },
      { q: 'При далекозорості фокус близького предмета…', options: ['за сітківкою', 'перед сітківкою'], right: 0, why: 'Оптичної сили ока не вистачає.' },
      { q: 'Дальня точка 0,5 м. D =', options: ['−2 дптр', '+2 дптр', '−0,5 дптр'], right: 0, why: 'D = −1/0,5.' },
      { q: 'Найближча точка 1 м. D =', options: ['+3 дптр', '−3 дптр', '+1 дптр'], right: 0, why: 'D = 4 − 1.' },
      { q: 'Одиниця оптичної сили…', options: ['діоптрія (м⁻¹)', 'люмен'], right: 0, why: 'D = 1/F.' }
    ],
    related: ['fz-19-003', 'fz-19-004'],
    checked: '2026-12-27',
    sources: [{ author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 26.2 «Vision Correction»', publisher: 'Houston: OpenStax', year: 2022, pages: 'Приклади 26.3, 26.4', url: 'https://openstax.org/books/college-physics-2e/pages/26-2-vision-correction', accessed: '2026-12-27' }]
  });
})();
