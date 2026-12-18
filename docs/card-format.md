# «Видиво». Формат картки

```js
VYDYVO.card({
  id, title, level, tags, desc, formula | def, vars, params, anim, example, sources,   // обов'язкові
  apply, note, quiz, related, links, checked, ref                                    // додаткові
});
```

| Поле | Вимога |
|---|---|
| `id` | `предмет-тема-номер`, збігається з назвою файлу, файл лежить у `cards/<предмет>/<предмет>-<тема>/` |
| `title` | до 60 знаків |
| `level` | 1 початківець, 2 досвідчений, 3 студент, 4 інженер |
| `tags` | 2–10 непорожніх рядків |
| `desc` | 1–4 речення, межі моделі вказуються тут |
| `formula` / `def` | MathML або означення |
| `vars` | `[символ, назва, одиниця]` |
| `params` | до 5: `key, label, unit, min, max, step, def` |
| `anim` | `view:[ш,в]`, `setup(svg, lib)`, `frame(t, p, el, dt)` або `step(n, p, el) → {total, caption}`, необов'язково `reset`, `dispose` |
| `example` | `p => ({ given, steps:[…], answer })` |
| `sources` | непорожній масив. Книга: `author, title, publisher, year, pages`. Електронне: `title, url, accessed`. Вигадані дані заборонені |
| `apply` | `{ inputs:[{key,label,unit,min,max,def,from?,when?} або {key,label,options,def}], calc: v => ({ steps:[…], result, warn? }), assumptions:[…], limits:[…], mistakes:[…], refs:[{name, value, src}] }`: шар «Застосувати». `src` — номер джерела зі `sources` (1…). Якщо поля немає, вкладка не показується |
| `quiz` | `[{ q, options:[…], right, why }]` |
| `related` | `id` наявних карток |
| `links` | `[{ title, url }]`, лише http(s) |
| `checked` | `РРРР-ММ-ДД` |
| `ref` | `id` картки, зміст якої показується; тоді потрібні лише `id, title, level, tags, ref` |

## Шари на сцені

Перемикачі з'являються, якщо на сцені є відповідні елементи:

- «Вектори» — елементи `lib.arrow` (клас `arrow`);
- «Графік» — елементи `lib.plot` або `lib.path(svg, 'plot')` (клас `plot`), типово вимкнено;
- «Підписи» — підписи стрілок і тексти з класом `label`.

Обмеження моделі, які мають бути видимі завжди, позначаються текстом без класу `label`.

## Бібліотека графіки

```
lib.line(svg, cls).set(x1, y1, x2, y2)      lib.circle(svg, r, cls).set(x, y)
lib.path(svg, cls).set(points)              lib.text(svg, str, cls).set(x, y, str)
lib.arrow(svg, label, cls).set(x, y, dx, dy)
lib.spring(svg, cls).set(x1, y1, x2, y2)    lib.support(svg, 'pin'|'roller'|'fixed').set(x, y, angle)
lib.axes(svg, {x, y, w, h}, {xmin, xmax, ymin, ymax}) → {toXY}
lib.plot(axes, cls).set(fn)                 lib.solver.rk4(state, f, dt)
lib.resistor(svg, cls).set(x1, y1, x2, y2)  lib.source(svg, cls).set(x1, y1, x2, y2)
```

`resistor` і `source` у ТЗ 9.6 не описані; їхній інтерфейс узято за аналогією з `spring`.

## Перевірка

`python3 tools/validate.py` перевіряє поля, шляхи, унікальність `id`, `sources`, `related`, `links`, `quiz`, `ref`, обсяг до 30 КБ і відповідність каталогу. Після змін карток: `python3 tools/build_catalog.py`.
