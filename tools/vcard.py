"""Розбір файлу картки: верхні поля об'єкта VYDYVO.card({...}) без виконання JavaScript.
Не підтримує регулярні вирази-літерали у файлах карток."""
import re

IDENT = re.compile(r'[A-Za-z_$][\w$]*')
ESC = {'n': '\n', 't': '\t', 'r': '\r', "'": "'", '"': '"', '\\': '\\', '`': '`', '/': '/'}


def skip_str(t, i):
    q = t[i]; i += 1
    while t[i] != q:
        i += 2 if t[i] == '\\' else 1
    return i + 1


def skip_tpl(t, i):
    i += 1
    while t[i] != '`':
        if t[i] == '\\': i += 2
        elif t[i:i + 2] == '${': i = find_close(t, i + 1) + 1
        else: i += 1
    return i + 1


def skip_ws(t, i):
    n = len(t)
    while i < n:
        if t[i].isspace(): i += 1
        elif t.startswith('//', i):
            j = t.find('\n', i); i = n if j < 0 else j + 1
        elif t.startswith('/*', i):
            j = t.find('*/', i); i = n if j < 0 else j + 2
        else: break
    return i


def find_close(t, i):
    depth, n = 0, len(t)
    while i < n:
        c = t[i]
        if c in '\'"': i = skip_str(t, i); continue
        if c == '`': i = skip_tpl(t, i); continue
        if t.startswith('//', i) or t.startswith('/*', i): i = skip_ws(t, i); continue
        if c in '([{': depth += 1
        elif c in ')]}':
            depth -= 1
            if depth == 0: return i
        i += 1
    raise ValueError('не знайдено закриваючу дужку')


def _value_end(t, j, close):
    k = j
    while k < close:
        c = t[k]
        if c in '\'"': k = skip_str(t, k); continue
        if c == '`': k = skip_tpl(t, k); continue
        if t.startswith('//', k) or t.startswith('/*', k): k = skip_ws(t, k); continue
        if c in '([{': k = find_close(t, k) + 1; continue
        if c == ',': break
        k += 1
    return k


def split_object(t, open_i):
    """Повертає список (ключ, сирий текст значення) верхнього рівня об'єкта."""
    close = find_close(t, open_i)
    i, out = open_i + 1, []
    while True:
        i = skip_ws(t, i)
        if i >= close: break
        if t[i] in '\'"':
            e = skip_str(t, i); key = str_value(t[i:e]); i = e
        else:
            m = IDENT.match(t, i)
            if not m: raise ValueError('ключ об\'єкта: позиція %d' % i)
            key, i = m.group(0), m.end()
        i = skip_ws(t, i)
        if t[i] == ':':
            j = skip_ws(t, i + 1); k = _value_end(t, j, close)
            out.append((key, t[j:k].strip()))
        elif t[i] == '(':
            pe = find_close(t, i); b = skip_ws(t, pe + 1); k = find_close(t, b) + 1
            out.append((key, t[i:k]))
        else:                                    # скорочений запис {a, b}
            out.append((key, key)); k = i
        i = skip_ws(t, k)
        if i < close and t[i] == ',': i += 1
    return out


def split_array(t, open_i):
    close = find_close(t, open_i)
    i, out = open_i + 1, []
    while True:
        i = skip_ws(t, i)
        if i >= close: break
        k = _value_end(t, i, close)
        out.append(t[i:k].strip())
        i = k + 1
    return out


def str_value(raw):
    """Рядковий літерал або сума літералів; інакше None."""
    raw = raw.strip(); i, parts = 0, []
    while i < len(raw):
        i = skip_ws(raw, i)
        if i >= len(raw): break
        if raw[i] not in '\'"`': return None
        e = skip_str(raw, i) if raw[i] != '`' else skip_tpl(raw, i)
        body = raw[i + 1:e - 1]
        if raw[i] == '`' and '${' in body: return None
        body = re.sub(r'\\u([0-9a-fA-F]{4})', lambda m: chr(int(m.group(1), 16)), body)
        parts.append(re.sub(r'\\(.)', lambda m: ESC.get(m.group(1), m.group(1)), body, flags=re.S))
        i = skip_ws(raw, e)
        if i < len(raw):
            if raw[i] != '+': return None
            i += 1
    return ''.join(parts) if parts else None


def num_value(raw):
    try: return float(raw.strip())
    except ValueError: return None


def str_list(raw):
    raw = raw.strip()
    if not raw.startswith('['): return None
    items = [str_value(x) for x in split_array(raw, 0)]
    return None if any(x is None for x in items) else items


def parse_card(text):
    """Поля верхнього рівня картки: {ключ: сирий текст}. Помилка, якщо карток не одна."""
    starts = [m.end() for m in re.finditer(r'VYDYVO\s*\.\s*card\s*\(', text)]
    if len(starts) != 1:
        raise ValueError('у файлі має бути рівно один виклик VYDYVO.card, знайдено: %d' % len(starts))
    o = skip_ws(text, starts[0])
    if text[o] != '{': raise ValueError('VYDYVO.card очікує об\'єкт')
    return dict(split_object(text, o))
