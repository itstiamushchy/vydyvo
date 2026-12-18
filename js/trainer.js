/* Самоперевірка: запитання, відповіді, пояснення. Картки не змінює. */
VYDYVO.trainer = (() => {
  let quiz = [], i = 0, score = 0, answered = false;
  const current = () => i < quiz.length
    ? { n: i + 1, total: quiz.length, q: quiz[i].q, options: quiz[i].options } : null;
  return {
    start(q) { quiz = Array.isArray(q) ? q : []; i = 0; score = 0; answered = false; return current(); },
    answer(k) {
      if (answered || i >= quiz.length) return null;
      answered = true;
      const ok = k === quiz[i].right;
      if (ok) score++;
      return { ok, why: quiz[i].why, right: quiz[i].right };
    },
    next() { if (answered) { i++; answered = false; } return current(); },
    result: () => ({ score, total: quiz.length })
  };
})();
