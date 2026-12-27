/* Картка ma-01-003. Модель: додавання і віднімання — стрілка a від 0, далі від кінця a стрілка b або −b; множення — |a| кроків; кроки з’являються по черзі (період 6 с). */
(() => {
  const f = x => String(+x.toFixed(6)).replace('.', ',').replace('-', '−');
  const q = x => (x < 0 ? '(' + f(x) + ')' : f(x));
  const X = (v, k = 16) => 180 + v * k;
  const stroke = (o, c, w = 2) => { o.el.style.stroke = 'var(--' + c + ')'; o.el.style.strokeWidth = w; return o; };
  const fill = (o, c) => { o.el.style.fill = 'var(--' + c + ')'; return o; };
  const axis = (svg, lib) => {
    stroke(lib.line(svg, ''), 'muted', 1).set(12, 96, 348, 96);
    return [-10, -5, 0, 5, 10].map(v => {
      stroke(lib.line(svg, ''), 'muted', 1).set(X(v), 91, X(v), 101);
      const t = fill(lib.text(svg, f(v), ''), 'muted'); t.el.style.textAnchor = 'middle'; t.set(X(v), 118); return t;
    });
  };
  const dot = (svg, lib, c) => fill(lib.circle(svg, 6, ''), c);
  const tx = (svg, lib) => { const t = fill(lib.text(svg, '', ''), 'text'); t.el.style.textAnchor = 'middle'; return t; };

  const calc = (a, b, op) => (op === 1 ? a + b : op === 2 ? a - b : a * b);
  const S = ['+', '−', '·'];
  const line = (a, b, op) => `${f(a)} ${S[op - 1]} ${q(b)} = ${f(calc(a, b, op))}`;
  VYDYVO.card({
    id: 'ma-01-003', title: 'Дії з від’ємними числами', level: 1,
    tags: ['від’ємні числа', 'додавання', 'віднімання', 'множення', 'знаки'],
    desc: 'Дії з від’ємними числами можна побачити як кроки по прямій: додатний крок веде вправо, від’ємний — вліво. Віднімання b замінюють додаванням −b, а добуток a · b у сцені — це |a| кроків, напрямок яких залежить від знаків. У сцені a і b — цілі числа від −5 до 5.',
    formula: '<math><mi>a</mi><mo>−</mo><mi>b</mi><mo>=</mo><mi>a</mi><mo>+</mo><mo>(</mo><mo>−</mo><mi>b</mi><mo>)</mo></math>',
    vars: [['a', 'перше число', '—'], ['b', 'друге число', '—']],
    params: [{ key: 'a', label: 'Число a', unit: '', min: -5, max: 5, step: 1, def: 3 }, { key: 'b', label: 'Число b', unit: '', min: -5, max: 5, step: 1, def: -5 }, { key: 'op', label: 'Дія: 1 «+», 2 «−», 3 «·»', unit: '', min: 1, max: 3, step: 1, def: 1 }],
    anim: { view: [360, 174],
      setup(svg, lib) {
        const n = axis(svg, lib);
        const v = Array.from({ length: 5 }, () => lib.arrow(svg, '', ''));
        const el = { n, v, s: dot(svg, lib, 'muted'), e: dot(svg, lib, 'text'), l1: tx(svg, lib), l2: tx(svg, lib), r: tx(svg, lib), c: tx(svg, lib) };
        el.l1.el.setAttribute('class', 'label'); el.l2.el.setAttribute('class', 'label');
        el.m = fill(lib.text(svg, '', 'muted-label'), 'muted'); el.m.el.style.textAnchor = 'middle';
        return el;
      },
      frame(t, p, el) {
        const k = p.op === 3 ? 6.4 : 16, res = calc(p.a, p.b, p.op), tau = (t + 4.5) % 6;
        [-10, -5, 0, 5, 10].forEach((v, i) => el.n[i].set(X(v), 118, f(p.op === 3 ? v * 2.5 : v)));
        const steps = p.op === 1 ? [p.a, p.b] : p.op === 2 ? [p.a, -p.b] : Array(Math.abs(p.a)).fill(Math.sign(p.a) * p.b);
        const dur = 4 / Math.max(steps.length, 1);
        let x = 0;
        el.v.forEach((v, i) => {
          const st = steps[i] || 0, part = Math.min(Math.max((tau - i * dur) / dur, 0), 1);
          v.el.style.color = 'var(--' + (p.op !== 3 && i === 0 ? 'v-force' : 'v-velocity') + ')';
          v.set(X(x, k), i % 2 ? 58 : 76, st * k * part, 0);
          x += st;
        });
        el.l1.set(X(p.a / 2, k), 92, p.op !== 3 && p.a ? 'a' : '');
        el.l2.set(X(p.a + (steps[1] || 0) / 2, k), 50, p.op !== 3 && p.b ? (p.op === 1 ? 'b' : '−b') : '');
        el.s.set(X(0), 96); el.e.set(X(res, k), 96);
        el.r.set(180, 24, line(p.a, p.b, p.op));
        el.c.set(180, 142, p.op === 3 ? `кроків: ${Math.abs(p.a)}, кожен ${f(Math.sign(p.a) * p.b)}` : 'спочатку a, потім від його кінця ' + (p.op === 1 ? 'b' : '−b'));
        el.m.set(180, 164, p.op === 3 ? 'Масштаб прямої зменшено у 2,5 раза' : '');
      }
    },
    example: p => ({ given: `a = ${f(p.a)}; b = ${f(p.b)}`, steps: [p.op === 2 ? `a − b = ${f(p.a)} + ${q(-p.b)}` : p.op === 3 ? `Модулі: ${Math.abs(p.a)} · ${Math.abs(p.b)} = ${Math.abs(p.a * p.b)}` : `Почати з 0, крок ${f(p.a)}, потім крок ${f(p.b)}`], answer: line(p.a, p.b, p.op) }),
    apply: {
      inputs: [{ key: 'op', label: 'Дія', options: ['додавання a + b', 'віднімання a − b', 'множення a · b'], def: 0 }, { key: 'a', label: 'Число a', unit: '', min: -1000, max: 1000, def: 3, from: 'a' }, { key: 'b', label: 'Число b', unit: '', min: -1000, max: 1000, def: -5, from: 'b' }],
      calc: v => {
        const op = Number(v.op) + 1, r = +calc(v.a, v.b, op).toFixed(6);
        const how = op === 1 ? (v.a * v.b >= 0 ? 'Знаки однакові: модулі додають, знак спільний.' : 'Знаки різні: від більшого модуля віднімають менший, знак — від числа з більшим модулем.')
          : op === 2 ? `a − b = a + (−b) = ${f(v.a)} + ${q(-v.b)}`
          : (r === 0 ? 'Один із множників нуль, добуток 0.' : v.a * v.b > 0 ? 'Знаки однакові: добуток додатний.' : 'Знаки різні: добуток від’ємний.');
        return { steps: [`Дано: a = ${f(v.a)}; b = ${f(v.b)}`, how, ...(op === 3 ? [`|a| · |b| = ${f(Math.abs(v.a))} · ${f(Math.abs(v.b))} = ${f(Math.abs(r))}`] : [])], result: `${f(v.a)} ${S[op - 1]} ${q(v.b)} = ${f(r)}` };
      },
      assumptions: ['Дії виконуються з дійсними числами.', 'Додатний крок по прямій веде вправо, від’ємний — вліво.', 'Віднімання замінюють додаванням протилежного числа.'],
      limits: ['Повзунки сцени — цілі числа від −5 до 5; тут — від −1000 до 1000.', 'Результат округлюється до 6 знаків після коми.', 'Ділення в цій картці не розглядається.'],
      mistakes: ['Переносять правило «мінус на мінус дає плюс» на додавання: −2 + (−3) = −5, а не 5.', 'Віднімаючи від’ємне, не змінюють знак: 4 − (−3) = 7, а не 1.', 'Гублять знак добутку: (−4) · 2 = −8.', 'Вважають, що сума завжди більша за кожен доданок.'],
      refs: [{ name: 'Додавання', value: 'однакові знаки — додати модулі; різні — відняти', src: 1 }, { name: 'Віднімання', value: 'a − b = a + (−b)', src: 1 }, { name: 'Знак добутку', value: 'однакові знаки — «+», різні — «−»', src: 1 }]
    },
    note: 'На рахунку −200 грн (борг). Ще одна покупка на 100 грн: −200 + (−100) = −300. Поповнення на 500 грн: −300 + 500 = 200 грн.',
    quiz: [
      { q: '4 − (−3) = ?', options: ['1', '7', '−7'], right: 1, why: 'Віднімання −3 — це додавання 3.' },
      { q: '(−4) · (−2) = ?', options: ['−8', '−6', '8'], right: 2, why: 'Однакові знаки дають додатний добуток.' },
      { q: '−5 + 3 = ?', options: ['−2', '2', '−8'], right: 0, why: 'Від 5 відняти 3, знак — від числа з більшим модулем.' },
      { q: '−2 + (−6) = ?', options: ['8', '−8', '4'], right: 1, why: 'Знаки однакові: 2 + 6 = 8 зі знаком мінус.' },
      { q: '3 · (−5) = ?', options: ['15', '−2', '−15'], right: 2, why: 'Різні знаки дають від’ємний добуток.' }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Н. А. Тарасенкова, І. М. Богатирьова, О. М. Коломієць, З. О. Сердюк, Ю. В. Рудніцька', title: 'Математика: підручник для 6 класу, ч. 2 (§ 24–26)', publisher: 'Київ: УОВЦ «Оріон»', year: 2023, pages: 'с. 52–58, 68–71, 80–86', url: 'https://znayshov.com/FR/22999/matematika_6kl_Tarasenkova_2023_2.pdf', accessed: '2026-12-27' }]
  });
})();
