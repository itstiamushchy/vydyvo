# «Видиво» (Vydyvo). Етап 3. Технічний проєкт

## 1. Формат картки

```js
VYDYVO.card({
  // обов'язкові поля
  id: 'fz-08-001',            // = назві файлу
  title: 'Математичний маятник',   // до 60 знаків
  level: 2,                   // 1–4
  tags: ['маятник', 'період'],     // 2–10
  desc: 'Тягарець на невагомій нерозтяжній нитці.',
  formula: '<math>…</math>',  // або def: 'означення'
  vars: [['T','період','с'], ['L','довжина','м']],
  params: [
    { key:'L', label:'Довжина', unit:'м',
      min:0.2, max:3, step:0.1, def:1 }
  ],                          // до 5
  anim: { view:[320,300], setup, frame, reset, step, dispose },
  example: p => ({ given:'…', steps:['…'], answer:'…' }),
  sources: [
    { author:'', title:'', publisher:'', year:0, pages:'' },
    { title:'', url:'', accessed:'РРРР-ММ-ДД' }
  ],

  // додаткові поля
  apply: { limits:['…'], calc: p => ({ steps:['…'], result:'…' }) },
  note: '…',
  quiz: [{ q:'…', options:['…','…'], right:0, why:'…' }],
  related: ['fz-08-002'],
  links: [{ title:'Обрахунок', url:'…' }],
  checked: 'РРРР-ММ-ДД',
  ref: 'fz-08-001'            // лише для картки-посилання
});
```

## 2. Функції сцени

| Функція | Обов'язкова | Виклик |
|---|---|---|
| `setup(svg, lib)` → `el` | так | один раз після завантаження |
| `frame(t, p, el, dt)` | так, для безперервного руху | кожен кадр; `t`, `dt` у секундах |
| `step(n, p, el)` → `{total, caption}` | так, для покрокових | кнопки «крок» |
| `reset(p, el)` | ні | скидання, зміна параметра |
| `dispose(el)` | ні | перехід до іншої картки |

## 3. Інтерфейси ядра

| Модуль | Інтерфейс |
|---|---|
| `loader` | `loadCatalog(subject)`, `loadCard(id)` → Promise; `unload(id)` |
| `router` | `go(path)`, `current()`, `onChange(fn)` |
| `engine` | `mount(card, svg)`, `play()`, `pause()`, `reset()`, `setSpeed(k)`, `setParam(key, v)`, `stepBy(±1)`, `destroy()` |
| `controls` | `build(box, params, onInput)`, `values()` |
| `search` | `query(text, {subject, levels})` → записи каталогу |
| `storage` | `get(key, def)`, `set(key, v)`, `toggleFav(id)`, `markDone(id, bool)` |
| `trainer` | `start(quiz)`, `answer(i)` → `{ok, why}` |

## 4. Бібліотека графіки

```js
lib.line(svg, cls)            // .set(x1, y1, x2, y2)
lib.circle(svg, r, cls)       // .set(x, y)
lib.path(svg, cls)            // .set(points)
lib.text(svg, str, cls)       // .set(x, y, str)
lib.arrow(svg, label, cls)    // .set(x, y, dx, dy)
lib.spring(svg, cls)          // .set(x1, y1, x2, y2)
lib.support(svg, type)        // .set(x, y, angle)
lib.axes(svg, box, ranges)    // .toXY(x, y)
lib.plot(axes, cls)           // .set(fn)
lib.solver.rk4(state, f, dt)  // → новий стан
```

## 5. Каталог

```js
VYDYVO.subjects([{ code:'fz', name:'Фізика',
  topics:[{ code:'fz-08', name:'Коливання' }] }]);

VYDYVO.catalog('fz', [
  { id:'fz-08-001', title:'Математичний маятник',
    topic:'fz-08', level:2, tags:['маятник'], v:1 }
]);
```

## 6. Правила роботи

- **Завантаження:** якщо після виконання файлу картка не зареєструвалась, показується помилка з її `id`.
- **Час:** `dt` = реальний інтервал × швидкість, обмежений 0,05 с.
- **Зміна параметра:** `t = 0`, викликається `reset`, приклад і розрахунок перераховуються.
- **Помилка у сцені:** зупиняється лише ця сцена.
- **Сховище:** ключі з префіксом `vydyvo.`; якщо сховище недоступне, дані тримаються в пам'яті.
- **Перевірка `validate.py`:** обов'язкові поля, унікальність `id`, непорожні `sources`, обсяг до 30 КБ.

## Відмінності від Додатка Б ТЗ

1. `sources`: структурований запис замість рядка (вимога 13.1.1).
2. `example`: функція від параметрів (FR-09).
3. `apply.calc`: повертає кроки й результат (FR-13).
4. Додано `anim.view` та аргумент `dt`.

## Наступний етап

Етап 4. Ядро: завантажувач, рушій, керування (після погодження формату).
