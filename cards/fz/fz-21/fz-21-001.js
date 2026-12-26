/* Картка fz-21-001. Модель: рівняння Ейнштейна K = hf − A; h = 4,136·10⁻¹⁵ еВ·с. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;

  const H = 4.136e-15;
  const calc = (f, A) => { const E = H * f * 1e14, K = E - A; return { E, K, on: K > 0, fc: A / H / 1e14 }; };
  const steps = (f, A) => { const r = calc(f, A);
    return [`E = hf = ${fmt(r.E)} еВ`, r.on ? `E_к = hf − A = ${fmt(r.K)} еВ; U_з = ${fmt(r.K)} В` : 'hf ≤ A: фотоефекту немає', `гранична частота f_c = A/h = ${fmt(r.fc)}·10¹⁴ Гц`]; };
  const answer = (f, A) => { const r = calc(f, A); return r.on ? `E = ${fmt(r.E)} еВ; E_к = ${fmt(r.K)} еВ; U_з = ${fmt(r.K)} В` : `E = ${fmt(r.E)} еВ; фотоефекту немає`; };

  VYDYVO.card({
    id: 'fz-21-001',
    title: 'Фотоефект',
    level: 3,
    tags: ['фотоефект', 'фотон', 'робота виходу', 'запірна напруга', 'квантова фізика'],
    desc: 'Світло вибиває електрони з металу, якщо енергія фотона більша за роботу виходу. Максимальна кінетична енергія електронів залежить від частоти, а не від інтенсивності.',
    formula: '<math display="block"><msub><mi>E</mi><mi>к</mi></msub><mo>=</mo><mi>h</mi><mi>f</mi><mo>−</mo><mi>A</mi><mo>,</mo><mspace width="1em"/><mi>e</mi><msub><mi>U</mi><mi>з</mi></msub><mo>=</mo><msub><mi>E</mi><mi>к</mi></msub></math>',
    vars: [['h', 'стала Планка, 4,136·10⁻¹⁵', 'еВ·с'], ['f', 'частота світла', 'Гц'], ['A', 'робота виходу', 'еВ'], ['E_к', 'максимальна кінетична енергія електрона', 'еВ'], ['U_з', 'запірна напруга', 'В']],
    params: [
      { key: 'f', label: 'Частота f', unit: '·10¹⁴ Гц', min: 3, max: 15, step: 0.01, def: 6.97 },
      { key: 'i', label: 'Інтенсивність', unit: '%', min: 0, max: 100, step: 5, def: 50 },
      { key: 'A', label: 'Робота виходу A', unit: 'еВ', min: 2, max: 6.5, step: 0.01, def: 2.71 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { m: ln(lib, svg, 16, { stroke: '#94a3b8' }), ph: [], e: [] };
        for (let k = 0; k < 10; k++) el.ph.push(ln(lib, svg, 2));
        for (let k = 0; k < 10; k++) el.e.push(dot(lib, svg, 5, '#38bdf8'));
        el.t = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const r = calc(p.f, p.A), n = Math.ceil(p.i / 10), l = 2998 / p.f;
        const c = l >= 380 && l <= 750 ? `hsl(${Math.round(270 * (750 - l) / 370)}, 90%, 50%)` : '#a78bfa';
        el.m.set([[20, 225], [340, 225]]);
        el.ph.forEach((q, k) => {
          const hit = 45 + 29 * k, u = (t * 0.6 + k * 0.37) % 1, pts = [];
          if (k < n) { const x = hit - 90 * (1 - u), y = 215 - 185 * (1 - u);
            for (let j = 0; j <= 20; j++) { const s = j / 20, w = 4 * Math.sin(s * p.f * 3); pts.push([x - 22 * s * 0.45 + w * 0.9, y - 22 * s * 0.9 - w * 0.45]); } }
          q.set(pts); q.el.style.stroke = c;
        });
        el.e.forEach((d, k) => {
          const hit = 45 + 29 * k, u = (t * (0.25 + 0.45 * Math.sqrt(Math.max(r.K, 0))) + k * 0.23) % 1;
          d.set(hit + 40 * u, 212 - 170 * u); d.el.style.opacity = r.on && k < n ? String(1 - 0.6 * u) : '0';
        });
        el.t.set(150, 246, 'метал');
        el.r1.set(8, 270, `hf = ${fmt(+r.E.toFixed(3))} еВ; A = ${fmt(p.A)} еВ`);
        el.r2.set(8, 291, r.on ? `E_к = ${fmt(+r.K.toFixed(3))} еВ` : 'фотоефекту немає');
      }
    },
    example: p => ({ given: `f = ${fmt(p.f)}·10¹⁴ Гц; A = ${fmt(p.A)} еВ`, steps: steps(p.f, p.A), answer: answer(p.f, p.A) }),
    apply: {
      inputs: [
        { key: 'f', label: 'Частота f', unit: '·10¹⁴ Гц', min: 0.0001, max: 1e+6, def: 6.97, from: 'f' },
        { key: 'A', label: 'Робота виходу A', unit: 'еВ', min: 0.001, max: 1000, def: 2.71, from: 'A' }
      ],
      calc: v => ({ warn: '', steps: [`Дано: f = ${fmt(v.f)}·10¹⁴ Гц; A = ${fmt(v.A)} еВ`, ...steps(v.f, v.A)], result: answer(v.f, v.A) }),
      assumptions: ['E_к = hf − A, eU_з = E_к; h = 4,136·10⁻¹⁵ еВ·с [1].', 'A = 2,71 еВ і λ = 430 нм (кальцій) — приклад 6.7 [1]; f = c/λ при c ≈ 3·10⁸ м/с.', 'Кількість електронів на рисунку пропорційна інтенсивності: джерело вказує, що фотострум зростає з інтенсивністю [1], пропорційність — припущення.'],
      limits: ['Швидкості на рисунку умовні.', 'E_к — максимальна; розподіл енергій електронів не показано.', 'Межі повзунків умовні.'],
      mistakes: ['Вважають, що яскравіше світло дає швидші електрони.', 'Додають роботу виходу замість віднімати.'],
      refs: [{ name: 'A: Na / Al / Zn', value: '2,46 / 4,08 / 4,31 еВ', src: 1 }, { name: 'A: Fe / Cu / Pt', value: '4,50 / 4,70 / 6,35 еВ', src: 1 }]
    },
    quiz: [
      { q: 'Інтенсивність збільшили. E_к…', options: ['зросла', 'не змінилася', 'зменшилась'], right: 1, why: 'E_к залежить від частоти [1].' },
      { q: 'hf = 2,88 еВ, A = 2,71 еВ. E_к = ?', options: ['0,17 еВ', '5,59 еВ', '2,88 еВ'], right: 0, why: 'Приклад 6.7 [1].' },
      { q: 'Світло 300 нм падає на срібло (λ_c = 262 нм). Фотоефект…', options: ['є', 'відсутній', 'є лише при великій яскравості'], right: 1, why: 'λ > λ_c [1].' },
      { q: 'Гранична частота дорівнює…', options: ['A/h', 'h/A', 'Ah'], right: 0, why: 'f_c = A/h [1].' },
      { q: 'E_к = 0,80 еВ. Запірна напруга?', options: ['0,40 В', '0,80 В', '1,60 В'], right: 1, why: 'eU_з = E_к [1].' }
    ],
    note: 'Зменшуйте частоту, доки електрони не перестануть вилітати.',
    related: ['fz-21-003'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 6.2 «Photoelectric Effect»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 6.2; приклади 6.5–6.7', url: 'https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect', accessed: '2026-12-26' }]
  });
})();
