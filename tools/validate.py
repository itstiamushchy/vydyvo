#!/usr/bin/env python3
"""Перевірка карток і каталогу (ТЗ 17.1, техпроєкт §6).
Запуск: python3 tools/validate.py [корінь проєкту]. Код виходу 1, якщо є помилки."""
import json, os, re, sys, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vcard import parse_card, split_object, split_array, str_value, num_value, str_list
import build_catalog as bc

MAX_BYTES = 30 * 1024
REQUIRED = ['id', 'title', 'level', 'tags', 'desc', 'vars', 'params', 'anim', 'example', 'sources']
PARAM = ['key', 'label', 'unit', 'min', 'max', 'step', 'def']


def check_card(path, root, topics, seen, ids):
    E, W = [], []
    rel = os.path.relpath(path, root)
    raw = open(path, 'rb').read()
    if len(raw) > MAX_BYTES: E.append('обсяг %d КБ більший за 30 КБ' % (len(raw) // 1024))
    try: f = parse_card(raw.decode('utf-8'))
    except Exception as e: return ['не вдалося розібрати: %s' % e], W
    cid = str_value(f.get('id', '')) or ''
    if not re.fullmatch(r'[a-z]{2}-\d{2}-\d{3}', cid): E.append('id «%s» не відповідає формату предмет-тема-номер' % cid)
    else:
        if os.path.basename(path) != cid + '.js': E.append('id «%s» не збігається з назвою файлу' % cid)
        exp = 'cards/%s/%s/%s.js' % (cid[:2], cid[:5], cid)
        if rel.replace(os.sep, '/') != exp: E.append('файл має лежати в %s' % exp)
        if cid[:5] not in topics: E.append('тема %s відсутня в catalog/subjects.js' % cid[:5])
        if cid in seen: E.append('id повторюється: %s і %s' % (cid, seen[cid]))
        seen[cid] = rel
    if 'ref' in f:                                           # картка-посилання
        need = ['id', 'title', 'level', 'tags', 'ref']
    else:
        need = REQUIRED + ([] if ('formula' in f or 'def' in f) else ['formula або def'])
    for k in need:
        if k not in f: E.append('немає обов\'язкового поля «%s»' % k)
    t = str_value(f.get('title', ''))
    if t is not None and not 1 <= len(t) <= 60: E.append('title: %d знаків (потрібно 1–60)' % len(t))
    lv = num_value(f.get('level', ''))
    if 'level' in f and lv not in (1, 2, 3, 4): E.append('level має бути 1–4')
    tg = str_list(f['tags']) if 'tags' in f else None
    if 'tags' in f and (tg is None or not 2 <= len(tg) <= 10 or any(not x.strip() for x in tg)): E.append('tags: потрібно 2–10 непорожніх рядків')
    if 'desc' in f:
        d = str_value(f['desc'])
        if not d or not d.strip(): E.append('desc порожнє')
        elif not 1 <= len(re.findall(r'[.!?…](?=\s|$)', d)) <= 4: W.append('desc: перевірте обсяг (1–4 речення)')
    if 'checked' in f:
        c = str_value(f['checked'])
        if not c or not re.fullmatch(r'\d{4}-\d{2}-\d{2}', c): E.append('checked: формат РРРР-ММ-ДД')
    if 'ref' in f:
        r = str_value(f['ref'])
        if r not in ids: E.append('ref: картки %s немає' % r)
        return E, W
    if 'related' in f:
        rl = str_list(f['related'])
        if rl is None: E.append('related: має бути масив ідентифікаторів')
        else:
            for r in rl:
                if r not in ids: E.append('related: картки %s немає' % r)
                if r == cid: E.append('related: картка посилається на себе')
    if 'links' in f:
        try:
            for i, it in enumerate(split_array(f['links'], 0), 1):
                o = dict(split_object(it, 0)); u = str_value(o.get('url', '')) or ''
                if not str_value(o.get('title', '')): E.append('links[%d]: немає title' % i)
                if not re.match(r'https?://', u): E.append('links[%d]: url має починатися з http:// або https://' % i)
        except Exception as e: E.append('links: %s' % e)
    if 'apply' in f:
        try:
            ap = dict(split_object(f['apply'], 0))
            if 'calc' not in ap: E.append('apply: немає calc')
            for k in ('assumptions', 'limits', 'mistakes'):
                if k in ap and not (str_list(ap[k]) or str_value(ap[k])): E.append('apply.%s: має бути рядок або непорожній масив рядків' % k)
            if 'inputs' in ap:
                for i, it in enumerate(split_array(ap['inputs'], 0), 1):
                    o = dict(split_object(it, 0))
                    if not str_value(o.get('key', '')) or not str_value(o.get('label', '')): E.append('apply.inputs[%d]: потрібні key і label' % i)
                    if 'options' not in o and any(num_value(o.get(k, '')) is None for k in ('min', 'max', 'def')): E.append('apply.inputs[%d]: потрібні options або min, max, def' % i)
            if 'refs' in ap:
                nsrc = len(split_array(f['sources'], 0)) if 'sources' in f else 0
                for i, it in enumerate(split_array(ap['refs'], 0), 1):
                    o = dict(split_object(it, 0)); sn = num_value(o.get('src', ''))
                    if not str_value(o.get('name', '')) or not str_value(o.get('value', '')): E.append('apply.refs[%d]: потрібні name і value' % i)
                    if sn is None or sn != int(sn) or not 1 <= sn <= nsrc: E.append('apply.refs[%d]: src має бути номером джерела 1…%d' % (i, nsrc))
        except Exception as e: E.append('apply: %s' % e)
    if 'quiz' in f:
        try:
            for i, it in enumerate(split_array(f['quiz'], 0), 1):
                o = dict(split_object(it, 0))
                opts = str_list(o['options']) if 'options' in o else None
                rt = num_value(o.get('right', ''))
                if not str_value(o.get('q', '')): E.append('quiz[%d]: немає q' % i)
                if not opts or len(opts) < 2: E.append('quiz[%d]: потрібно щонайменше 2 варіанти' % i)
                elif rt is None or rt != int(rt) or not 0 <= rt < len(opts): E.append('quiz[%d]: right поза межами options' % i)
                if not str_value(o.get('why', '')): E.append('quiz[%d]: немає why' % i)
        except Exception as e: E.append('quiz: %s' % e)
    # params
    if 'params' in f:
        try:
            items = split_array(f['params'], 0)
            if len(items) > 5: E.append('params: %d, дозволено до 5' % len(items))
            keys = []
            for i, it in enumerate(items, 1):
                o = dict(split_object(it, 0))
                for k in PARAM:
                    if k not in o: E.append('params[%d]: немає «%s»' % (i, k))
                keys.append(str_value(o.get('key', '')))
                mn, mx, st, df = (num_value(o.get(k, '')) for k in ('min', 'max', 'step', 'def'))
                if None not in (mn, mx, df) and not mn <= df <= mx: E.append('params[%d]: def поза межами' % i)
                if None not in (mn, mx) and mn >= mx: E.append('params[%d]: min ≥ max' % i)
                if st is not None and st <= 0: E.append('params[%d]: step ≤ 0' % i)
            if len(set(keys)) != len(keys): E.append('params: key повторюється')
        except Exception as e: E.append('params: %s' % e)
    # vars
    if 'vars' in f and 'formula' in f:
        try:
            if not split_array(f['vars'], 0): E.append('vars порожнє при наявній formula')
        except Exception as e: E.append('vars: %s' % e)
    # anim
    if 'anim' in f:
        try:
            a = dict(split_object(f['anim'], 0))
            if 'setup' not in a: E.append('anim: немає setup')
            if 'frame' not in a and 'step' not in a: E.append('anim: потрібен frame або step')
            v = a.get('view')
            if v is None or len(split_array(v, 0)) != 2 or any(num_value(x) is None for x in split_array(v, 0)): E.append('anim.view має бути [ширина, висота]')
        except Exception as e: E.append('anim: %s' % e)
    # sources
    if 'sources' in f:
        try:
            ss = split_array(f['sources'], 0)
            if not ss: E.append('sources порожнє: картка без джерела не приймається')
            for i, s in enumerate(ss, 1):
                o = {k: v for k, v in split_object(s, 0)}
                val = lambda k: (str_value(o[k]) if k in o and str_value(o[k]) is not None else (o.get(k, '').strip() if k in o else None))
                for k, v in o.items():
                    if v in ("''", '""', '0'): E.append('sources[%d]: поле «%s» не заповнене' % (i, k))
                if not val('title') or val('title') in ("''", '""'): E.append('sources[%d]: немає title' % i)
                book = 'publisher' in o and 'year' in o
                web = 'url' in o and 'accessed' in o
                if not (book or web): E.append('sources[%d]: потрібні publisher і year або url і accessed' % i)
                if book and not ('pages' in o): W.append('sources[%d]: не вказано сторінку чи розділ' % i)
                if 'author' not in o: W.append('sources[%d]: немає author (вказується за наявності)' % i)
        except Exception as e: E.append('sources: %s' % e)
    return E, W


def main():
    root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
    errors = warns = 0
    topics = {t['code'] for s in bc.subjects(root) for t in s['topics']}
    seen = {}
    files = sorted(glob.glob(os.path.join(root, 'cards/*/*/*.js')))
    ids = {os.path.basename(p)[:-3] for p in files}
    for p in files:
        E, W = check_card(p, root, topics, seen, ids)
        rel = os.path.relpath(p, root)
        for m in E: print('ПОМИЛКА  %s: %s' % (rel, m))
        for m in W: print('УВАГА    %s: %s' % (rel, m))
        errors += len(E); warns += len(W)
    texts, _, _, errs = bc.build(root)
    for e in errs: print('ПОМИЛКА  %s' % e); errors += 1
    for code, t in texts.items():
        p = os.path.join(root, 'catalog/%s.js' % code)
        if not os.path.exists(p) or open(p, encoding='utf-8').read() != t:
            print('ПОМИЛКА  catalog/%s.js не відповідає карткам: запустіть tools/build_catalog.py' % code); errors += 1
    print('карток: %d, помилок: %d, уваг: %d' % (len(files), errors, warns))
    sys.exit(1 if errors else 0)


if __name__ == '__main__':
    main()
