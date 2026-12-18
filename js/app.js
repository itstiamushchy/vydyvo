/* Оболонка: екрани, шапка, меню, налаштування. Зміст карток не містить. */
(() => {
  const { loader, router, engine, controls, storage, search, trainer } = VYDYVO;
  const $ = id => document.getElementById(id);
  const view = $('view'), side = $('side'), qIn = $('q'), brand = $('brand'), ctitle = $('ctitle');
  const fav = $('fav'), back = $('back'), menuBtn = $('menu'), themeBtn = $('theme'), scrim = $('scrim');
  const root = document.documentElement;
  const levels = { 1: ['Початківець', 'var(--l1)'], 2: ['Досвідчений', 'var(--l2)'],
                   3: ['Студент', 'var(--l3)'], 4: ['Інженер', 'var(--l4)'] };
  const wide = matchMedia('(min-width:900px)');
  let visit = 0, returnTo = '#/', selected = -1;

  /* ---------- допоміжне ---------- */
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const k in attrs) if (attrs[k] !== null && attrs[k] !== false && attrs[k] !== undefined) el.setAttribute(k, attrs[k]);
    for (const kid of kids.flat()) if (kid !== null && kid !== undefined && kid !== false) el.append(kid);
    return el;
  };
  const hashOf = id => `#/${id.slice(0, 2)}/${id.slice(0, 5)}/${id}`;
  const href = c => hashOf(c.id);
  const subj = code => VYDYVO.subjects().find(s => s.code === code);
  const topicName = id => { const s = subj(id.slice(0, 2)); const t = s && s.topics.find(x => x.code === id.slice(0, 5)); return t ? t.name : ''; };
  const cardsOf = code => loader.loadCatalog(code);
  const allCards = async () => (await Promise.all(VYDYVO.subjects().map(s => cardsOf(s.code)))).flat();
  const list = key => { const a = storage.get(key, []); return Array.isArray(a) ? a : []; };
  const levelSel = () => { const a = list('levels').filter(x => levels[x]); return a.length ? a : [1, 2, 3, 4]; };

  /* ---------- тема та рух ---------- */
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const theme = () => { const t = storage.get('theme', 'system'); return t === 'system' || !['light', 'dark'].includes(t) ? (dark.matches ? 'dark' : 'light') : t; };
  const applyTheme = () => { root.dataset.theme = theme(); };
  themeBtn.addEventListener('click', () => { storage.set('theme', theme() === 'dark' ? 'light' : 'dark'); applyTheme(); });
  dark.addEventListener('change', applyTheme);
  applyTheme();
  const reduced = () => { const m = storage.get('motion', 'system');
    return m === 'reduce' || (m !== 'full' && matchMedia('(prefers-reduced-motion: reduce)').matches); };

  /* ---------- шапка, меню, бічна панель ---------- */
  let upPath = '';
  function header({ text = 'ВИДИВО', link = '#/', title = '', home = false, search = true, up = '' } = {}) {
    brand.textContent = text; brand.setAttribute('href', link);
    ctitle.textContent = title;
    back.hidden = home; menuBtn.hidden = !home;
    qIn.hidden = !search;
    upPath = up;
    fav.textContent = '☆'; fav.setAttribute('aria-pressed', 'false'); fav.setAttribute('aria-label', 'Обране');
    fav.onclick = () => router.go('fav');
  }
  back.addEventListener('click', () => router.go(upPath));
  function toggleMenu(on) {
    document.body.classList.toggle('menu-open', on);
    scrim.hidden = !on; menuBtn.setAttribute('aria-expanded', String(on));
  }
  menuBtn.addEventListener('click', () => toggleMenu(!document.body.classList.contains('menu-open')));
  scrim.addEventListener('click', () => toggleMenu(false));
  side.addEventListener('click', e => { if (e.target.closest('a')) toggleMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });
  view.setAttribute('tabindex', '-1');
  const focusView = () => { if (document.activeElement !== qIn) view.focus({ preventScroll: true }); };
  const setSide = items => side.replaceChildren(...items);
  const navLink = (text, hash, current) => h('a', { href: hash, 'aria-current': current ? 'page' : null }, text);
  const menuLinks = cur => [
    ...VYDYVO.subjects().map(s => navLink(s.name, '#/' + s.code, cur === s.code)),
    navLink('Обране', '#/fav', cur === 'fav'), navLink('Налаштування', '#/settings', cur === 'settings')];

  function message(text, backHash) {
    view.replaceChildren(h('div', { class: 'box error', role: 'alert' }, h('p', {}, text),
      h('a', { href: backHash || '#/' }, 'Повернутися')));
  }

  const levelChip = c => h('span', { class: 'level muted', style: '--c:' + levels[c.level][1] }, levels[c.level][0]);
  function cardRow(c, meta) {
    const star = h('button', { type: 'button', class: 'star', 'aria-label': 'Обране: ' + c.title }, '☆');
    const set = on => { star.textContent = on ? '★' : '☆'; star.setAttribute('aria-pressed', String(on)); };
    set(list('fav').includes(c.id));
    star.addEventListener('click', () => set(storage.toggleFav(c.id)));
    return h('div', { class: 'row' },
      h('a', { class: 'link', href: href(c) }, h('div', {}, c.title),
        h('div', { class: 'muted' }, meta || '', meta ? ' · ' : '', levelChip(c))), star);
  }

  /* ---------- головний екран ---------- */
  async function home(token) {
    document.title = 'Видиво';
    header({ home: true }); setSide(menuLinks(''));
    const subjects = VYDYVO.subjects();
    const lists = await Promise.all(subjects.map(s => cardsOf(s.code)));
    if (token !== visit) return;
    const tiles = h('div', { class: 'tiles' }, subjects.map((s, i) =>
      h('a', { class: 'tile', href: '#/' + s.code }, h('strong', {}, s.name), h('div', { class: 'muted' }, 'Карток: ' + lists[i].length))));
    const flat = lists.flat(), done = new Set(list('done'));
    const last = storage.get('last', null), lastCard = last && flat.find(c => c.id === last.id);
    view.replaceChildren(...[h('h1', {}, 'Предмети'), tiles,
      lastCard ? h('a', { class: 'row', href: href(lastCard) }, h('span', { class: 'link' }, 'Продовжити: ' + lastCard.title + ' →')) : null,
      h('p', { class: 'muted' }, `Вивчено: ${flat.filter(c => done.has(c.id)).length} із ${flat.length}`)].filter(Boolean));
    focusView();
  }

  /* ---------- предмет ---------- */
  async function subject(code, topicCode, token) {
    const s = subj(code);
    if (!s) { header({}); return message('Невідомий предмет: ' + code); }
    document.title = s.name + ' — Видиво';
    header({ text: s.name, link: '#/' + code, up: '' });
    const cards = await cardsOf(code);
    if (token !== visit) return;
    const done = new Set(list('done'));
    const levelBar = () => {
      const bar = h('div', { class: 'filter', role: 'group', 'aria-label': 'Рівень' }, h('span', {}, 'Рівень:'));
      const sel = new Set(levelSel());
      for (const n of [1, 2, 3, 4]) {
        const b = h('button', { type: 'button', 'aria-pressed': String(sel.has(n) && sel.size < 4 ? true : false), 'aria-label': `Рівень ${n}, ${levels[n][0]}`, title: levels[n][0] }, String(n));
        b.addEventListener('click', () => {
          const cur = new Set(levelSel().length === 4 ? [] : levelSel());
          cur.has(n) ? cur.delete(n) : cur.add(n);
          storage.set('levels', cur.size === 4 ? [] : [...cur]);
          draw(n);
        });
        bar.append(b);
      }
      return bar;
    };
    const draw = (focusIdx = -1) => {
      const openTopics = new Set([...view.querySelectorAll('details[open]')].map(d => d.dataset.t));
      const sel = new Set(levelSel());
      const shown = c => sel.has(c.level);
      const progress = h('p', { class: 'muted' }, `Вивчено: ${cards.filter(c => done.has(c.id)).length} із ${cards.length}`);
      if (wide.matches) {
        const topic = s.topics.find(t => t.code === topicCode) || s.topics.find(t => cards.some(c => c.topic === t.code)) || s.topics[0];
        setSide(s.topics.map(t => navLink(`${t.name}`, `#/${code}/${t.code}`, topic && topic.code === t.code)));
        const mine = cards.filter(c => topic && c.topic === topic.code && shown(c));
        view.replaceChildren(h('h1', {}, topic ? topic.name : s.name), levelBar(), progress,
          mine.length ? h('div', { class: 'grid' }, mine.map(c => cardRow(c)))
            : h('p', { class: 'muted' }, 'Карток за цим вибором немає.'));
      } else {
        setSide([]);
        view.replaceChildren(levelBar(), progress, ...s.topics.map(t => {
          const mine = cards.filter(c => c.topic === t.code && shown(c));
          const d = h('details', { 'data-t': t.code }, h('summary', {}, h('span', {}, t.name), h('span', { class: 'muted' }, String(mine.length))),
            mine.length ? mine.map(c => cardRow(c)) : h('p', { class: 'muted' }, 'Карток поки немає.'));
          if (t.code === topicCode || openTopics.has(t.code)) d.open = true;
          return d;
        }));
      }
      if (focusIdx > 0) { const b = view.querySelectorAll('.filter button')[focusIdx - 1]; if (b) b.focus(); }
      else focusView();
    };
    draw();
  }

  /* ---------- пошук ---------- */
  async function searchView(token) {
    document.title = 'Пошук — Видиво';
    header({ up: '' }); setSide(menuLinks(''));
    await search.ready();
    if (token !== visit) return;
    showResults();
    focusView();
  }
  function showResults() {
    const text = qIn.value.trim();
    selected = -1;
    if (!text) { view.replaceChildren(h('h1', {}, 'Пошук'), h('p', { class: 'muted' }, 'Введіть назву картки або ключове слово.')); return; }
    const res = search.query(text, { levels: levelSel().length === 4 ? [] : levelSel() });
    view.replaceChildren(h('h1', {}, 'Пошук'), res.length
      ? h('div', { class: 'results', role: 'group', 'aria-label': 'Результати пошуку' },
          res.map(c => cardRow(c, (subj(c.id.slice(0, 2)) || {}).name)))
      : h('p', { class: 'muted', role: 'status' }, 'Нічого не знайдено.'));
  }
  qIn.addEventListener('input', () => {
    if (router.current()[0] !== 'search') { returnTo = location.hash || '#/'; router.go('search'); }
    else showResults();
  });
  qIn.addEventListener('keydown', e => {
    if (router.current()[0] !== 'search') return;
    const rows = [...view.querySelectorAll('.results .row')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!rows.length) return;
      selected = (selected + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length;
      rows.forEach((r, i) => { r.setAttribute('aria-current', String(i === selected)); if (i === selected) r.scrollIntoView({ block: 'nearest' }); });
    } else if (e.key === 'Enter') {
      const r = rows[selected >= 0 ? selected : 0];
      if (r) location.hash = r.querySelector('a').getAttribute('href');
    } else if (e.key === 'Escape') {
      qIn.value = ''; location.hash = returnTo;
    }
  });

  /* ---------- обране та історія ---------- */
  async function favView(token) {
    document.title = 'Обране — Видиво';
    header({ up: '' }); setSide(menuLinks('fav'));
    const flat = await allCards();
    if (token !== visit) return;
    const byId = new Map(flat.map(c => [c.id, c]));
    const parts = [h('h1', {}, 'Обране')];
    const ids = list('fav').filter(id => byId.has(id));
    if (!ids.length) parts.push(h('p', { class: 'muted' }, 'Поки що порожньо. Додайте картку кнопкою ☆.'));
    for (const s of VYDYVO.subjects()) {
      const mine = ids.filter(id => id.startsWith(s.code + '-'));
      if (mine.length) parts.push(h('h2', {}, s.name), h('div', {}, mine.map(id => cardRow(byId.get(id)))));
    }
    const hist = list('hist').filter(id => byId.has(id));
    parts.push(h('h2', {}, 'Історія'), hist.length
      ? h('div', {}, hist.map(id => cardRow(byId.get(id), topicName(id))))
      : h('p', { class: 'muted' }, 'Ви ще не відкривали карток.'));
    view.replaceChildren(...parts);
    focusView();
  }

  /* ---------- налаштування ---------- */
  function settingsView() {
    document.title = 'Налаштування — Видиво';
    header({ up: '', search: false }); setSide(menuLinks('settings'));
    const choice = (key, def, opts, after) => {
      const box = h('div', { class: 'group', role: 'group' });
      const mark = () => box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === storage.get(key, def))));
      for (const [v, text] of opts) {
        const b = h('button', { type: 'button', 'data-v': v }, text);
        b.addEventListener('click', () => { storage.set(key, v); mark(); if (after) after(); });
        box.append(b);
      }
      mark(); return box;
    };
    const status = h('p', { class: 'muted', role: 'status' });
    const sel = h('select', { 'aria-label': 'Предмет для збереження' }, VYDYVO.subjects().map(s => h('option', { value: s.code }, s.name)));
    const saveBtn = h('button', { type: 'button' }, 'Зберегти предмет для роботи без мережі');
    saveBtn.addEventListener('click', () => saveSubject(sel.value, status));
    const clearBtn = h('button', { type: 'button' }, 'Очистити дані');
    clearBtn.addEventListener('click', () => {
      if (!confirm('Видалити обране, історію, прогрес і налаштування на цьому пристрої?')) return;
      storage.clear(); applyTheme(); settingsView(); view.prepend(h('p', { role: 'status' }, 'Дані очищено.'));
    });
    view.replaceChildren(h('div', { class: 'settings' }, h('h1', {}, 'Налаштування'),
      h('h2', {}, 'Тема'), choice('theme', 'system', [['system', 'Як у системі'], ['light', 'Світла'], ['dark', 'Темна']], applyTheme),
      h('h2', {}, 'Рух'), choice('motion', 'system', [['system', 'Як у системі'], ['reduce', 'Зменшити рух'], ['full', 'Повний рух']]),
      h('h2', {}, 'Збереження предмета'), h('div', { class: 'group' }, sel, saveBtn), status,
      h('h2', {}, 'Дані'), h('p', { class: 'muted' }, 'Усе зберігається лише на цьому пристрої.'), h('div', { class: 'group' }, clearBtn)));
    focusView();
  }
  async function saveSubject(code, status) {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) {
      status.textContent = 'Збереження працює лише під час роботи через вебсервер. З локального диска всі файли вже доступні.'; return;
    }
    status.textContent = 'Зберігаю…';
    try {
      const reg = await navigator.serviceWorker.ready;
      const cards = await cardsOf(code);
      const urls = [`catalog/${code}.js`, ...cards.map(c => loader.url(c.id))];
      const ch = new MessageChannel();
      ch.port1.onmessage = e => { status.textContent = e.data.fail ? `Збережено ${e.data.ok}, не вдалося ${e.data.fail}.` : `Збережено файлів: ${e.data.ok}.`; };
      reg.active.postMessage({ type: 'cache', urls }, [ch.port2]);
    } catch (e) { status.textContent = 'Не вдалося зберегти: ' + e.message; }
  }

  /* ---------- тренажер ---------- */
  async function trainerView(id, token) {
    header({ up: id ? `${id.slice(0, 2)}/${id.slice(0, 5)}/${id}` : '', search: false }); setSide(menuLinks(''));
    if (!id) return message('Не вказано картку для самоперевірки.');
    let card;
    try { card = await loader.loadCard(id); } catch (e) { return token === visit && message('Картку не знайдено: ' + id); }
    if (token !== visit) return;
    if (card.ref) { try { card = { ...(await loader.loadCard(card.ref)), id: card.id, title: card.title }; } catch (e) { /* без квізу */ } }
    document.title = 'Самоперевірка — Видиво';
    brand.textContent = card.title; brand.setAttribute('href', hashOf(id));
    if (!Array.isArray(card.quiz) || !card.quiz.length) return message('Для цієї картки самоперевірки немає.', hashOf(id));
    const box = h('div');
    const show = q => {
      if (!q) {
        const r = trainer.result();
        box.replaceChildren(h('h1', {}, 'Підсумок'), h('p', { role: 'status' }, `Правильних відповідей: ${r.score} із ${r.total}.`),
          h('button', { type: 'button', class: 'btn' }, 'Пройти ще раз'), ' ', h('a', { class: 'btn', href: hashOf(id) }, 'До картки'));
        box.querySelector('button').addEventListener('click', () => show(trainer.start(card.quiz)));
        return;
      }
      const result = h('div', { role: 'status', 'aria-live': 'polite' });
      const next = h('button', { type: 'button', class: 'btn', hidden: true }, 'Далі →');
      const opts = q.options.map((t, i) => {
        const b = h('button', { type: 'button', class: 'opt' }, t);
        b.addEventListener('click', () => {
          const r = trainer.answer(i);
          if (!r) return;
          opts.forEach((o, k) => { o.disabled = true; if (k === r.right) o.classList.add('ok'); });
          if (!r.ok) b.classList.add('bad');
          result.replaceChildren(h('strong', {}, r.ok ? 'Правильно. ' : 'Неправильно. '), r.why || '');
          next.hidden = false; next.focus();
        });
        return b;
      });
      next.addEventListener('click', () => show(trainer.next()));
      box.replaceChildren(h('p', { class: 'muted' }, `Запитання ${q.n} із ${q.total}`), h('h1', {}, q.q), ...opts, result, next);
    };
    view.replaceChildren(box);
    show(trainer.start(card.quiz));
    focusView();
  }

  /* ---------- картка ---------- */
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  const fsOk = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);

  async function open(code, id, token) {
    const s = subj(code);
    header({ text: s ? s.name : 'ВИДИВО', link: '#/' + code, up: code, search: false });
    const cards = await cardsOf(code);
    if (token !== visit) return;
    if (!cards.some(c => c.id === id)) {
      message(`Невідомий ідентифікатор картки: ${id}. Відкривається каталог предмета.`, '#/' + code);
      setTimeout(() => { if (token === visit) router.go(code); }, 4000);
      return;
    }
    let card, show;
    try {
      card = await loader.loadCard(id);
      show = card;
      if (card.ref) {
        const base = await loader.loadCard(card.ref);
        show = { ...base, id: card.id, title: card.title || base.title, level: card.level || base.level, tags: card.tags || base.tags };
      }
    } catch (e) {
      if (token === visit) message(`Не вдалося відкрити картку ${id}. ${e.message}`, '#/' + code);
      return;
    }
    if (token !== visit) return;
    storage.set('last', { id });
    storage.set('hist', [id, ...list('hist').filter(x => x !== id)].slice(0, 20));
    try { render(show, cards, code); }
    catch (e) { console.error(e); message(`Помилка в картці ${id}: ${e.message}`, '#/' + code); }
  }

  function render(card, cards, code) {
    const [levelName, color] = levels[card.level] || ['', 'var(--muted)'];
    const s = subj(code);
    document.title = card.title + ' — Видиво';
    header({ text: `${s ? s.name : ''} · ${topicName(card.id)}`, link: '#/' + code, title: card.title, up: code, search: false });
    setSide(cards.filter(c => c.topic === card.id.slice(0, 5)).map(c => navLink(c.title, href(c), c.id === card.id)));

    const formula = h('div', { class: 'box l-u' });
    if (card.formula) formula.innerHTML = card.formula;      // розмітка лише з файлів виробу
    else formula.textContent = card.def || '';
    for (const [sym, name, unit] of card.vars || []) formula.append(h('div', { class: 'muted' }, `${sym} — ${name}, ${unit}`));

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', card.title);
    const bar = h('div', { class: 'bar' });
    const params = h('div');
    const scene = h('section', { class: 'scene box' }, svg, bar, params);
    const a = card.anim || {};
    const stepMode = !a.frame && !!a.step;
    let playBtn;
    if (stepMode) {
      bar.className = 'step-bar';
      const prevB = h('button', { type: 'button', 'aria-label': 'Крок назад' }, '◀ Крок');
      const nextB = h('button', { type: 'button', 'aria-label': 'Крок вперед' }, 'Крок ▶');
      const count = h('span', { class: 'muted' }), cap = h('div', { class: 'caption', role: 'status', 'aria-live': 'polite' });
      prevB.addEventListener('click', () => engine.stepBy(-1)); nextB.addEventListener('click', () => engine.stepBy(1));
      const resetB = h('button', { type: 'button', 'aria-label': 'Скинути' }, '↺');
      resetB.addEventListener('click', () => engine.reset());
      bar.append(prevB, count, nextB, resetB);
      bar.stepUi = { prevB, nextB, count, cap };
    } else {
      playBtn = h('button', { type: 'button', 'aria-label': 'Пуск' }, '▶');
      const resetBtn = h('button', { type: 'button', 'aria-label': 'Скинути' }, '↺');
      bar.append(playBtn, resetBtn);
      for (const k of [0.25, 0.5, 1, 2]) {
        const b = h('button', { type: 'button', 'aria-pressed': String(k === 1), 'data-speed': k }, String(k).replace('.', ',') + '×');
        b.addEventListener('click', () => { engine.setSpeed(k); bar.querySelectorAll('[data-speed]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
        bar.append(b);
      }
      playBtn.addEventListener('click', () => engine.toggle());
      resetBtn.addEventListener('click', () => engine.reset());
    }
    if (fsOk) {
      const fs = h('button', { type: 'button', 'aria-label': 'Повний екран' }, '⛶');
      fs.addEventListener('click', () => {
        if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        else { const r = (scene.requestFullscreen || scene.webkitRequestFullscreen).call(scene); if (r && r.catch) r.catch(() => {}); }
      });
      bar.append(fs);
    }
    if (bar.stepUi) bar.append(bar.stepUi.cap);

    const example = h('section', { class: 'box l-u' });
    const showExample = () => {
      if (!card.example) return;
      const x = card.example(controls.values());
      example.replaceChildren(h('h2', {}, 'Приклад'), h('div', {}, 'Дано: ' + x.given), ...x.steps.map(t => h('div', {}, t)), h('strong', {}, x.answer));
    };
    const applyBox = h('section', { class: 'box apply l-a' });
    const calcState = {};
    const cfmt = v => String(v).replace('.', ',');
    const buildCalc = ap => {
      const sv = controls.values();
      for (const i of ap.inputs) if (!(i.key in calcState)) calcState[i.key] = (i.from && sv[i.from] != null) ? sv[i.from] : i.def;
      const vis = i => !i.when || Object.entries(i.when).every(([k, v]) => calcState[k] === v);
      const form = h('div', { class: 'calc' }), out = h('div', { class: 'calc-out', 'aria-live': 'polite' });
      const compute = () => {
        const bad = ap.inputs.find(i => vis(i) && !i.options && !(calcState[i.key] >= i.min && calcState[i.key] <= i.max));
        if (bad) { out.replaceChildren(h('div', { class: 'muted' }, `Введіть «${bad.label}» від ${cfmt(bad.min)} до ${cfmt(bad.max)} ${bad.unit || ''}.`)); return; }
        const r = ap.calc({ ...calcState });
        out.replaceChildren(...(r.warn ? [h('div', { class: 'warn' }, r.warn)] : []), ...r.steps.map(t => h('div', {}, t)), h('strong', {}, r.result));
      };
      const field = i => {
        if (i.options) {
          const s = h('select', {}, i.options.map((o, n) => h('option', { value: String(n) }, o)));
          s.value = String(calcState[i.key]);
          s.onchange = () => { calcState[i.key] = +s.value; draw(); const again = form.querySelector('select'); if (again) again.focus(); };
          return h('label', {}, h('span', {}, i.label), s);
        }
        const n = h('input', { type: 'number', min: i.min, max: i.max, step: i.step || 'any', value: String(calcState[i.key]), inputmode: 'decimal' });
        n.oninput = () => { calcState[i.key] = n.valueAsNumber; compute(); };
        return h('label', {}, h('span', {}, i.label), n, h('span', { class: 'muted' }, i.unit || ''));
      };
      const draw = () => { form.replaceChildren(...ap.inputs.filter(vis).map(field)); compute(); };
      draw();
      return [h('h2', {}, 'Калькулятор'), form, out];
    };
    const showApply = () => {
      const ap = card.apply; if (!ap) return;
      const kids = [], list = (title, v) => { const a = [].concat(v || []); if (a.length) kids.push(h('h2', {}, title), h('ul', {}, a.map(t => h('li', {}, t)))); };
      if (ap.calc && ap.inputs) kids.push(...buildCalc(ap));
      else if (ap.calc) { const r = ap.calc(controls.values()); kids.push(h('h2', {}, 'Розрахунок'), ...r.steps.map(t => h('div', {}, t)), h('strong', {}, r.result)); }
      list('Припущення моделі', ap.assumptions);
      list('Межі моделі', ap.limits);
      list('Типові помилки', ap.mistakes);
      if (ap.refs && ap.refs.length) kids.push(h('h2', {}, 'Довідкові значення'), h('ul', {}, ap.refs.map(r => h('li', {}, `${r.name}: ${r.value}`, r.src ? ` [${r.src}]` : null))));
      applyBox.replaceChildren(...kids);
    };

    const sources = h('section', { class: 'box' }, h('h2', {}, 'Джерела'));
    for (const [si, src] of (card.sources || []).entries()) {
      const clean = x => String(x).replace(/\.$/, '');
      const text = [src.author, src.title, [src.publisher, src.year].filter(Boolean).map(clean).join(', '), src.pages]
        .filter(Boolean).map(clean).join('. ') + '.';
      sources.append(h('div', {}, `[${si + 1}] ` + text, src.url ? h('a', { href: src.url, target: '_blank', rel: 'noopener' }, ' ' + src.url) : null,
        src.accessed ? ` (звернення: ${src.accessed})` : null));
    }
    if (!(card.sources || []).length) sources.append('Джерело не вказане.');
    if (card.checked) sources.append(h('div', { class: 'muted' }, 'Перевірено: ' + card.checked));

    const related = h('section', { class: 'box', hidden: true }, h('h2', {}, 'Пов’язані картки'));
    if (card.related && card.related.length) allCards().then(flat => {
      const mine = card.related.map(id => flat.find(c => c.id === id)).filter(Boolean);
      if (mine.length) { related.append(...mine.map(c => h('div', {}, h('a', { href: href(c) }, c.title)))); related.hidden = false; }
    });
    const links = (card.links || []).filter(l => l && /^https?:\/\//.test(l.url));
    const extra = h('section', { class: 'box', hidden: !links.length }, h('h2', {}, 'Інші матеріали'),
      links.map(l => h('div', {}, h('a', { href: l.url, target: '_blank', rel: 'noopener' }, l.title))));

    const tabU = h('button', { type: 'button', role: 'tab', 'aria-selected': 'true' }, 'Зрозуміти');
    const tabA = h('button', { type: 'button', role: 'tab', 'aria-selected': 'false' }, 'Застосувати');
    const article = h('article', { class: 'card', 'data-layer': 'u' });
    const layer = k => { article.dataset.layer = k; tabU.setAttribute('aria-selected', String(k === 'u')); tabA.setAttribute('aria-selected', String(k === 'a')); if (k === 'a') showApply(); };
    tabU.addEventListener('click', () => layer('u')); tabA.addEventListener('click', () => layer('a'));

    const i = cards.findIndex(c => c.id === card.id), prev = cards[i - 1], next = cards[i + 1];
    const doneBtn = h('button', { type: 'button', class: 'done', 'aria-pressed': String(list('done').includes(card.id)) }, '✓ Вивчено');
    doneBtn.addEventListener('click', () => doneBtn.setAttribute('aria-pressed', String(storage.markDone(card.id, doneBtn.getAttribute('aria-pressed') !== 'true'))));
    const step = (c, cls, text) => c ? h('a', { class: 'btn ' + cls, href: href(c) }, text) : h('span', { class: 'btn off ' + cls, 'aria-disabled': 'true' }, text);
    const nav = h('nav', { class: 'nav', 'aria-label': 'Перехід між картками' }, step(prev, 'prev', '← Назад'), doneBtn, step(next, 'next', 'Далі →'));

    const setFav = on => { fav.setAttribute('aria-pressed', String(on)); fav.textContent = on ? '★' : '☆'; fav.setAttribute('aria-label', on ? 'Прибрати з обраного' : 'Додати в обране'); };
    setFav(list('fav').includes(card.id));
    fav.onclick = () => setFav(storage.toggleFav(card.id));

    article.append(...[h('h1', {}, card.title), h('div', { class: 'level', style: '--c:' + color }, levelName),
      card.apply ? h('div', { class: 'tabs', role: 'tablist' }, tabU, tabA) : null,
      h('p', { class: 'l-u' }, card.desc), formula, scene, example, applyBox,
      card.note ? h('p', { class: 'box l-u' }, card.note) : null,
      Array.isArray(card.quiz) && card.quiz.length ? h('p', { class: 'l-u' }, h('a', { class: 'btn', href: '#/trainer/' + card.id }, 'Самоперевірка')) : null,
      sources, related, extra, nav].filter(Boolean));
    view.replaceChildren(article);
    focusView();

    controls.build(params, card.params, (key, v) => { engine.setParam(key, v); showExample(); if (article.dataset.layer === 'a') showApply(); });
    showExample();
    engine.on({
      onState: on => { if (playBtn) { playBtn.textContent = on ? '❚❚' : '▶'; playBtn.setAttribute('aria-label', on ? 'Пауза' : 'Пуск'); } },
      onStep: (n, total, caption) => {
        const u = bar.stepUi; if (!u) return;
        u.count.textContent = `${n + 1} / ${total}`; u.cap.textContent = caption || '';
        u.prevB.disabled = n <= 0; u.nextB.disabled = n >= total - 1;
      },
      onError: () => scene.replaceChildren(h('p', { class: 'error', role: 'alert' }, `Помилка сцени в картці ${card.id}`))
    });
    engine.mount(card, svg);

    const layerBox = h('div', { class: 'layers' });
    const toggle = (cls, label, on) => {
      const cb = h('input', { type: 'checkbox' }); cb.checked = on;
      const set = () => svg.classList.toggle(cls, !cb.checked);
      cb.addEventListener('change', set); set();
      layerBox.append(h('label', {}, cb, label));
    };
    if (svg.querySelector('.arrow')) toggle('hide-vectors', 'Вектори', true);
    if (svg.querySelector('.plot')) toggle('hide-plot', 'Графік', false);
    if (svg.querySelector('.arrow text, .label')) toggle('hide-labels', 'Підписи', true);
    if (layerBox.children.length) scene.append(layerBox);
    if (!stepMode && !reduced()) engine.play();
  }

  /* ---------- маршрути ---------- */
  function route(parts) {
    const token = ++visit;
    if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    engine.destroy();
    toggleMenu(false);
    const [a, b, c] = parts;
    if (a !== 'search') qIn.value = '';
    window.scrollTo(0, 0);
    if (!a) home(token);
    else if (a === 'search') searchView(token);
    else if (a === 'fav') favView(token);
    else if (a === 'settings') settingsView();
    else if (a === 'trainer') trainerView(b, token);
    else if (c) open(a, c, token);
    else subject(a, b, token);
  }
  router.onChange(route);
  wide.addEventListener('change', () => {
    toggleMenu(false);
    const [a, , c] = router.current();
    if (c && !['trainer', 'search', 'fav', 'settings'].includes(a)) return;   // сторінка картки: лише CSS, параметри зберігаються
    route(router.current());
  });
  route(router.current());

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
