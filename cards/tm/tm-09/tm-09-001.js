/* Картка tm-09-001. ε стале, φ₀ = 0. Кількість обертів — за повним пройденим кутом, з урахуванням зміни напряму. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  /* показ: рух від 0 до T, потім пауза 1,5 с */
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const solve = (w0, e, t) => {
    const phi = w0 * t + e * t * t / 2, w = w0 + e * t, ts = e !== 0 ? -w0 / e : -1;
    let path = Math.abs(phi);
    if (ts > 0 && ts < t) { const ps = w0 * ts + e * ts * ts / 2; path = Math.abs(ps) + Math.abs(phi - ps); }
    return { phi, w, path, N: path / (2 * Math.PI), ts: ts > 0 && ts < t ? ts : null };
  };
  VYDYVO.card({
    id: 'tm-09-001',
    title: 'Кут повороту, кутова швидкість і прискорення',
    level: 1,
    tags: ['обертання твердого тіла', 'кутова швидкість', 'кутове прискорення', 'кінематика'],
    desc: 'Положення тіла, що обертається навколо нерухомої осі, задає один кут φ. ' +
          'Його похідна за часом — кутова швидкість ω, а похідна ω — кутове прискорення ε. ' +
          'Модель: диск із сталим ε; графіки показують φ, ω та ε в часі.',
    formula: '<math display="block"><mi>ω</mi><mo>=</mo><msub><mi>ω</mi><mn>0</mn></msub><mo>+</mo><mi>ε</mi><mi>t</mi><mo>,</mo><mspace width="1em"/><mi>φ</mi><mo>=</mo><msub><mi>ω</mi><mn>0</mn></msub><mi>t</mi><mo>+</mo><mfrac><mrow><mi>ε</mi><msup><mi>t</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac></math>',
    vars: [['φ', 'кут повороту', 'рад'], ['ω, ω₀', 'кутова швидкість і її початкове значення', 'рад/с'], ['ε', 'кутове прискорення', 'рад/с²'], ['t', 'час', 'с'], ['N', 'кількість обертів', '—']],
    params: [
      { key: 'w0', label: 'Початкова ω₀', unit: 'рад/с', min: -10, max: 10, step: 1, def: 6 },
      { key: 'e', label: 'Прискорення ε', unit: 'рад/с²', min: -5, max: 5, step: 0.5, def: -1.5 },
      { key: 't', label: 'Момент часу t', unit: 'с', min: 0.5, max: 10, step: 0.5, def: 6 }
    ],
    anim: {
      view: [360, 430],
      setup(svg, lib) {
        const el = {};
        el.disk = lib.circle(svg, 55, ''); el.disk.el.style.fill = 'var(--line)'; el.disk.el.style.stroke = 'var(--text)'; el.disk.el.style.strokeWidth = '2';
        el.ref = stroke(lib.line(svg, ''), 'var(--muted)', '1.5', '5 4');
        el.spoke = stroke(lib.line(svg, ''), 'var(--v-velocity)', '4');
        el.g = ['φ', 'ω', 'ε'].map((s, i) => {
          const y = 180 + 72 * i;
          const g = { axis: stroke(lib.line(svg, ''), 'var(--muted)', '1'), line: stroke(lib.path(svg, ''), i === 0 ? 'var(--accent)' : i === 1 ? 'var(--v-velocity)' : 'var(--v-force)', '2.5'), dot: lib.circle(svg, 4, 'bob') };
          lib.text(svg, s, 'muted-label').set(10, y);
          return g;
        });
        el.r1 = label(lib, svg, 398); el.r2 = label(lib, svg, 416);
        lib.text(svg, 'Масштаб кожного графіка — свій', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const u = clock(t, p.t), k = solve(p.w0, p.e, u);
        el.disk.set(180, 92);
        el.ref.set(180, 92, 235, 92); el.spoke.set(180, 92, 180 + 55 * Math.cos(k.phi), 92 - 55 * Math.sin(k.phi));
        const series = [s => solve(p.w0, p.e, s).phi, s => p.w0 + p.e * s, () => p.e];
        series.forEach((f, i) => {
          const y0 = 180 + 72 * i, max = Math.max(...Array.from({ length: 101 }, (_, j) => Math.abs(f(p.t * j / 100))), 1e-9);
          const P = s => [30 + 310 * s / p.t, y0 - 30 * f(s) / max];
          el.g[i].axis.set(30, y0, 340, y0);
          el.g[i].line.set(Array.from({ length: 101 }, (_, j) => P(p.t * j / 100)));
          el.g[i].dot.set(...P(u));
        });
        el.r1.set(8, 398, `t = ${num(u, 2)} с;  φ = ${num(k.phi)} рад`);
        el.r2.set(8, 416, `ω = ${num(k.w)} рад/с;  обертів: ${num(k.N)}`);
      }
    },
    example: p => {
      const k = solve(p.w0, p.e, p.t);
      return {
        given: `ω₀ = ${fmt(p.w0)} рад/с; ε = ${num(p.e, 1)} рад/с²; t = ${num(p.t, 1)} с`,
        steps: [`ω = ω₀ + εt = ${num(k.w)} рад/с`, `φ = ω₀t + εt²/2 = ${num(k.phi)} рад`,
          k.ts === null ? 'Напрям обертання не змінюється' : `Напрям змінюється в момент t = −ω₀/ε = ${num(k.ts)} с`, `Пройдений кут ${num(k.path)} рад; N = кут / 2π = ${num(k.N)}`],
        answer: `φ ≈ ${num(k.phi)} рад; ω ≈ ${num(k.w)} рад/с; N ≈ ${num(k.N)}`
      };
    },
    apply: {
      inputs: [
        { key: 'w0', label: 'Початкова ω₀', unit: 'рад/с', min: -1000000, max: 1000000, def: 6, from: 'w0' },
        { key: 'e', label: 'Прискорення ε', unit: 'рад/с²', min: -1000000, max: 1000000, def: -1.5, from: 'e' },
        { key: 't', label: 'Час t', unit: 'с', min: 0, max: 1000000, def: 6, from: 't' }
      ],
      calc: v => {
        const k = solve(v.w0, v.e, v.t);
        return {
          steps: [`Дано: ω₀ = ${fmt(v.w0)} рад/с; ε = ${fmt(v.e)} рад/с²; t = ${fmt(v.t)} с`, `ω = ${num(k.w)} рад/с`, `φ = ${num(k.phi)} рад`,
            k.ts === null ? 'Напрям обертання не змінюється' : `Зупинка й реверс при t = ${num(k.ts)} с`, `N = ${num(k.path)} / 2π = ${num(k.N)}`],
          result: `φ = ${num(k.phi)} рад; ω = ${num(k.w)} рад/с; обертів: ${num(k.N)}`
        };
      },
      assumptions: ['Вісь обертання нерухома, тіло абсолютно тверде.', 'ε стале, φ₀ = 0; додатний напрям — проти годинникової стрілки.'],
      limits: ['Для змінного ε потрібно інтегрувати.', 'φ може бути від’ємним, а кількість обертів — ні.'],
      mistakes: ['Плутають радіани з обертами.', 'Забувають про реверс під час підрахунку обертів.', 'Переводять об/хв у рад/с без множника π/30.']
    },
    quiz: [
      { q: 'Скільки радіан в одному оберті?', options: ['π', '2π', '360', '1'], right: 1, why: 'Повне коло — 2π рад.' },
      { q: 'ω₀ = 2 рад/с, ε = 3 рад/с², t = 2 с. ω = ?', options: ['8 рад/с', '5 рад/с', '10 рад/с', '12 рад/с'], right: 0, why: '2 + 3·2 = 8.' },
      { q: 'ω > 0, ε < 0. Обертання:', options: ['прискорене', 'сповільнене', 'рівномірне', 'відсутнє'], right: 1, why: 'Знаки ω та ε різні [1].' },
      { q: 'Графік φ(t) за сталого ε ≠ 0 — це:', options: ['пряма', 'парабола', 'коло', 'синусоїда'], right: 1, why: 'φ — квадратична функція часу.' },
      { q: '300 об/хв — це приблизно:', options: ['300 рад/с', '5 рад/с', '31,4 рад/с', '188 рад/с'], right: 2, why: '300·π/30 ≈ 31,4.' }
    ],
    note: 'Так оцінюють час розгону або вибігу вала електродвигуна.',
    related: ['tm-09-002'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 7.2, с. 55–59 (обертання навколо нерухомої осі)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
