VYDYVO.router = (() => {
  const handlers = [];
  const current = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  addEventListener('hashchange', () => handlers.forEach(fn => fn(current())));
  return {
    current,
    go: path => { location.hash = '#/' + path; },
    onChange: fn => handlers.push(fn)
  };
})();
