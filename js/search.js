/* Пошук у каталогах. Файли карток не читає. */
VYDYVO.search = (() => {
  let all = [], ready = null;
  const norm = s => String(s).toLowerCase().replace(/[’ʼ`]/g, "'").trim();

  function load() {
    if (!ready) {
      const codes = VYDYVO.subjects().map(s => s.code);
      ready = Promise.all(codes.map(c => VYDYVO.loader.loadCatalog(c)))
        .then(lists => { all = lists.flat(); return all.length; });
    }
    return ready;
  }

  function query(text, opts = {}) {
    const words = norm(text || '').split(/[\s,.;:!?()]+/).filter(Boolean);
    if (!words.length) return [];
    const out = [];
    for (const c of all) {
      if (opts.subject && c.id.slice(0, 2) !== opts.subject) continue;
      if (opts.levels && opts.levels.length && !opts.levels.includes(c.level)) continue;
      const title = norm(c.title), tags = (c.tags || []).map(norm), id = c.id;
      let score = 0;
      for (const w of words) {
        const tw = title.split(/[\s\-–—]+/);
        if (tw.some(x => x.startsWith(w))) score += 0;
        else if (title.includes(w)) score += 1;
        else if (tags.some(t => t.includes(w))) score += 2;
        else if (id.includes(w)) score += 3;
        else { score = -1; break; }
      }
      if (score >= 0) out.push({ c, score });
    }
    return out.sort((a, b) => a.score - b.score || a.c.title.localeCompare(b.c.title, 'uk')).map(x => x.c);
  }

  return { ready: load, query };
})();
