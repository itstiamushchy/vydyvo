/* Картка fz-26-103. Модель: a = g·sin(α)/(1 + I/(mR²)); кочення без ковзання. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const G = 9.8;
  const K = [0.4, 0.5, 1, 0], NAME = ['куля', 'диск', 'обруч', 'брусок (без тертя)'], COL = ['#22c55e', '#2563eb', '#f97316', '#64748b'];
  const solve = (h, al, sh) => { const k = K[sh], a = G * Math.sin(al * Math.PI / 180) / (1 + k), v = Math.sqrt(2 * G * h / (1 + k)), s = h / Math.sin(al * Math.PI / 180); return { k, a, v, s, t: Math.sqrt(2 * s / a) }; };
  const steps = (h, al, sh) => { const q = solve(h, al, sh); return [
    `${NAME[sh]}: I/(mR²) = ${fmt(q.k)}`,
    `a = g·sin α/(1 + I/(mR²)) = ${fmt(q.a)} м/с²`,
    `Шлях по схилу: s = h/sin α = ${fmt(q.s)} м`,
    `v = √(2gh/(1 + I/(mR²))) = ${fmt(q.v)} м/с`,
    `t = √(2s/a) = ${fmt(q.t)} с`,
    `Частка обертальної енергії: ${fmt(q.k / (1 + q.k) * 100)} %`]; };
  const answer = (h, al, sh) => { const q = solve(h, al, sh); return `a = ${fmt(q.a)} м/с²; v = ${fmt(q.v)} м/с; t = ${fmt(q.t)} с`; };

  VYDYVO.card({
    id: 'fz-26-103',
    title: 'Скочування тіл з похилої площини',
    level: 3,
    tags: ['кочення', 'похила площина', 'момент інерції', 'куля', 'обруч', 'енергія обертання'],
    desc: 'Коли тіло котиться, частина потенціальної енергії йде на обертання, тому воно рухається повільніше, ніж брусок, що ковзає без тертя. Перегони виграє тіло з меншим I/(mR²); маса й радіус на результат не впливають. Межі: кочення без ковзання, втрат енергії немає.',
    formula: '<math display="block"><mi>a</mi><mo>=</mo><mfrac><mrow><mi>g</mi><mi>sin</mi><mi>α</mi></mrow><mrow><mn>1</mn><mo>+</mo><mi>I</mi><mo>/</mo><mo>(</mo><mi>m</mi><msup><mi>R</mi><mn>2</mn></msup><mo>)</mo></mrow></mfrac></math>',
    vars: [['a', 'прискорення центра мас', 'м/с²'], ['α', 'кут нахилу', '°'], ['I/(mR²)', 'куля 2/5, диск 1/2, обруч 1, брусок 0', ''], ['h', 'висота старту', 'м'], ['v, t', 'швидкість унизу та час спуску', 'м/с, с']],
    params: [
      { key: 'al', label: 'Кут нахилу α', unit: '°', min: 5, max: 45, step: 1, def: 20 },
      { key: 'h', label: 'Висота h', unit: 'м', min: 0.2, max: 3, step: 0.1, def: 1 },
      { key: 'sh', label: 'Тіло: 1 куля, 2 диск, 3 обруч, 4 брусок', unit: '', min: 1, max: 4, step: 1, def: 1 }
    ],
    anim: {
      view: [360, 418],
      setup(svg, lib) {
        const el = { l: [] };
        for (let i = 0; i < 4; i++) {
          const q = { line: ln(lib, svg, 'var(--muted)', 2), body: ln(lib, svg, COL[i], i === 2 ? 4 : 2), sp: ln(lib, svg, COL[i], 2), name: info(lib, svg) };
          q.body.el.style.fill = i === 2 ? 'none' : COL[i] + '44';
          el.l.push(q);
        }
        el.e1 = ln(lib, svg, 'none', 0, { fill: '#2563eb' }); el.e2 = ln(lib, svg, 'none', 0, { fill: '#f97316' });
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        cap(lib, svg, 'синє — поступальна, помаранчеве — обертальна енергія', 8, 412);
        return el;
      },
      frame(t, p, el) {
        const a = p.al * Math.PI / 180, all = [0, 1, 2, 3].map(i => solve(p.h, p.al, i)), tMax = all[2].t;
        const c = t % (tMax + 1.2), L = Math.min(300 / Math.cos(a), 62 / Math.sin(a)), dx = L * Math.cos(a), dy = L * Math.sin(a), R = 8;
        all.forEach((q, i) => {
          const g = el.l[i], y0 = 22 + 78 * i, x0 = 20;
          g.line.set([[x0, y0], [x0 + dx, y0 + dy], [x0, y0 + dy]]);
          const f = Math.min(q.a * c * c / 2 / q.s, 1), s = f * L;
          const nx = Math.sin(a), ny = -Math.cos(a), x = x0 + s * Math.cos(a) + R * nx, y = y0 + s * Math.sin(a) + R * ny;
          if (i < 3) { g.body.set(ring(x, y, R, 24)); const ph = s / R; g.sp.set([[x, y], [x + R * Math.cos(ph), y + R * Math.sin(ph)]]); }
          else {
            const cx = Math.cos(a) * R, cy = Math.sin(a) * R;
            g.body.set([[x - cx - R * nx, y - cy - R * ny], [x + cx - R * nx, y + cy - R * ny], [x + cx + R * nx * 0.6, y + cy + R * ny * 0.6], [x - cx + R * nx * 0.6, y - cy + R * ny * 0.6], [x - cx - R * nx, y - cy - R * ny]]);
            g.sp.set([[x, y], [x, y]]);
          }
          g.name.el.style.fontWeight = p.sh === i + 1 ? '700' : '400';
          g.name.set(200, y0 + 12, `${NAME[i].split(' ')[0]}: ${fmt(+q.t.toFixed(2))} с`);
        });
        const sel = all[p.sh - 1], f = Math.min(sel.a * c * c / 2 / sel.s, 1), rot = sel.k / (1 + sel.k), w = 340 * f;
        const rect = (o, x1, x2) => o.set([[x1, 342], [x2, 342], [x2, 356], [x1, 356], [x1, 342]]);
        rect(el.e1, 10, 10 + w * (1 - rot)); rect(el.e2, 10 + w * (1 - rot), 10 + w);
        el.r1.set(8, 376, `${NAME[p.sh - 1]}: v = ${fmt(+sel.v.toFixed(2))} м/с; a = ${fmt(+sel.a.toFixed(2))} м/с²`);
        el.r2.set(8, 394, `обертання забирає ${fmt(+(rot * 100).toFixed(1))} % енергії`);
      }
    },
    example: p => ({ given: `h = ${fmt(p.h)} м; α = ${fmt(p.al)}°; тіло: ${NAME[p.sh - 1]}`, steps: steps(p.h, p.al, p.sh - 1), answer: answer(p.h, p.al, p.sh - 1) }),
    apply: {
      inputs: [
        { key: 'h', label: 'Висота h', unit: 'м', min: 0.001, max: 1e+6, def: 1, from: 'h' },
        { key: 'al', label: 'Кут α', unit: '°', min: 0.1, max: 89, def: 20, from: 'al' },
        { key: 'sh', label: 'Форма тіла', options: ['суцільна куля', 'суцільний диск', 'обруч', 'брусок без тертя'], def: 0 }
      ],
      calc: v => ({ warn: v.al > 60 ? 'За крутого схилу тертя може не вистачити для кочення без ковзання.' : '', steps: [`Дано: h = ${fmt(v.h)} м; α = ${fmt(v.al)}°; g = 9,8 м/с²`, ...steps(v.h, v.al, v.sh)], result: answer(v.h, v.al, v.sh) }),
      assumptions: ['a = mg·sin α/(m + I/r²) [1].', 'Куля 2/5 mR², диск 1/2 mR² [2]; обруч mR² [3].', 'Статичне тертя при коченні без ковзання роботи не виконує [1].', 'g = 9,8 м/с² [4].'],
      limits: ['Кочення без ковзання; опору коченню й повітря немає.', 'Брусок ковзає зовсім без тертя.', 'Розміри тіл на рисунку умовні й малі порівняно зі схилом.'],
      mistakes: ['Вважають, що важче чи більше тіло скотиться швидше.', 'Забувають енергію обертання в законі збереження енергії.'],
      refs: [{ name: 'Суцільний циліндр', value: 'a = (2/3)g·sin α', src: 1 }]
    },
    quiz: [
      { q: 'Хто першим скотиться: куля, диск чи обруч?', options: ['куля', 'диск', 'обруч'], right: 0, why: 'Найменший I/(mR²).' },
      { q: 'Дві суцільні кулі різної маси…', options: ['важча швидша', 'прибувають одночасно', 'легша швидша'], right: 1, why: 'm і R скорочуються.' },
      { q: 'Яка частка енергії обруча — обертальна?', options: ['1/3', '1/2', '2/3'], right: 1, why: 'k/(1+k) = 1/2.' },
      { q: 'Чому брусок без тертя обганяє всіх?', options: ['не витрачає енергію на обертання', 'він важчий'], right: 0, why: 'I/(mR²) = 0.' },
      { q: 'Яке тертя забезпечує кочення без ковзання?', options: ['статичне', 'ковзання'], right: 0, why: 'Воно не виконує роботи [1].' }
    ],
    related: ['fz-03-003', 'fz-06-002'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 11.1 «Rolling Motion»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 11.4, приклад 11.1', url: 'https://openstax.org/books/university-physics-volume-1/pages/11-1-rolling-motion', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 10.5 «Calculating Moments of Inertia»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Диск; приклад 10.12 (куля)', url: 'https://openstax.org/books/university-physics-volume-1/pages/10-5-calculating-moments-of-inertia', accessed: '2026-12-27' }, { author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 10.3 «Dynamics of Rotational Motion: Rotational Inertia»', publisher: 'Houston: OpenStax', year: 2022, pages: 'Розд. 10.3', url: 'https://openstax.org/books/college-physics-2e/pages/10-3-dynamics-of-rotational-motion-rotational-inertia', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 6.1', publisher: 'Houston: OpenStax', year: 2016, pages: 'Приклад 6.3', url: 'https://openstax.org/books/university-physics-volume-1/pages/6-1-solving-problems-with-newtons-laws', accessed: '2026-12-27' }]
  });
})();
