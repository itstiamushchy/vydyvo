#!/usr/bin/env python3
"""Формує catalog/<предмет>.js із файлів карток. Ручне редагування каталогів не передбачене.
Запуск: python3 tools/build_catalog.py [корінь проєкту]"""
import hashlib, json, os, re, sys, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vcard import parse_card, str_value, num_value, str_list

STATE = 'tools/catalog_state.json'


def q(s):
    return "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', ' ') + "'"


def subjects(root):
    t = open(os.path.join(root, 'catalog/subjects.js'), encoding='utf-8').read()
    return json.loads(t[t.index('(') + 1:t.rindex(')')])


def read_entries(root):
    """Картки з файлів: (записи, помилки)."""
    out, errs = [], []
    for p in sorted(glob.glob(os.path.join(root, 'cards/*/*/*.js'))):
        rel = os.path.relpath(p, root)
        raw = open(p, 'rb').read()
        try:
            f = parse_card(raw.decode('utf-8'))
            cid = str_value(f.get('id', '')) or ''
            m = re.fullmatch(r'([a-z]{2})-(\d{2})-\d{3}', cid)
            title, lvl, tags = str_value(f.get('title', '')), num_value(f.get('level', '')), str_list(f.get('tags', ''))
            if not m or title is None or lvl is None or tags is None:
                raise ValueError('немає коректних id, title, level, tags')
            out.append({'id': cid, 'title': title, 'topic': cid.rsplit('-', 1)[0], 'level': int(lvl),
                        'tags': tags, 'sha': hashlib.sha1(raw).hexdigest(), 'file': rel})
        except Exception as e:
            errs.append('%s: %s' % (rel, e))
    return out, errs


def old_versions(root, code):
    p = os.path.join(root, 'catalog/%s.js' % code)
    if not os.path.exists(p): return {}
    t = open(p, encoding='utf-8').read()
    return {m.group(1): int(m.group(2)) for m in re.finditer(r"id:'([^']+)'.*?v:(\d+)", t, re.S)}


def render(code, items):
    if not items: return "VYDYVO.catalog('%s', []);\n" % code
    rows = []
    for c in items:
        rows.append("  { id:%s, title:%s, topic:%s, level:%d,\n    tags:[%s], v:%d }" % (
            q(c['id']), q(c['title']), q(c['topic']), c['level'], ','.join(q(x) for x in c['tags']), c['v']))
    return "VYDYVO.catalog('%s', [\n%s\n]);\n" % (code, ',\n'.join(rows))


def build(root):
    """Повертає (тексти каталогів {код: текст}, новий стан, записи, помилки). Нічого не пише."""
    entries, errs = read_entries(root)
    sp = os.path.join(root, STATE)
    state = json.load(open(sp, encoding='utf-8')) if os.path.exists(sp) else {}
    new_state = {}
    olds = {}
    for c in entries:
        code = c['id'][:2]
        olds.setdefault(code, old_versions(root, code))
        st = state.get(c['id'])
        if st is None: v = olds[code].get(c['id'], 1)
        elif st['sha'] != c['sha']: v = st['v'] + 1
        else: v = st['v']
        c['v'] = v
        new_state[c['id']] = {'sha': c['sha'], 'v': v}
    codes = [s['code'] for s in subjects(root)]
    texts = {}
    for code in sorted(set(codes) | {c['id'][:2] for c in entries}):
        texts[code] = render(code, sorted((c for c in entries if c['id'][:2] == code), key=lambda c: c['id']))
    return texts, new_state, entries, errs


def main():
    root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
    texts, state, entries, errs = build(root)
    for e in errs: print('ПОМИЛКА', e)
    if errs: sys.exit(1)
    for code, t in texts.items():
        p = os.path.join(root, 'catalog/%s.js' % code)
        if not os.path.exists(p) or open(p, encoding='utf-8').read() != t:
            open(p, 'w', encoding='utf-8', newline='\n').write(t); print('записано', 'catalog/%s.js' % code)
    json.dump(state, open(os.path.join(root, STATE), 'w', encoding='utf-8'), ensure_ascii=False, indent=1, sort_keys=True)
    print('карток: %d, предметів: %d' % (len(entries), len(texts)))


if __name__ == '__main__':
    main()
