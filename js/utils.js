const $ = (i) => document.getElementById(i),
  q = (n) => Math.round(n * 0.7),
  f = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
let L = 'ru',
  cat = 'all',
  hot = 0,
  cart = new Map(),
  off = new Set(),
  seen = new Set(),
  shown = 0;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const t = () => T[L],
  nm = (a) => a[L === 'ru' ? 0 : 1],
  money = (n) => f(n) + '\u00a0' + t().som;
const name = (k) => {
  const p = P.find((p) => p[0] === k);
  if (p) return (L === 'ru' ? p[5] : p[6])[0];
  const h = H.find((h) => h[0] === k);
  if (h) return (L === 'ru' ? h[4] : h[5])[0];
  return (
    t().setn +
    ': ' +
    S.filter((s) => cart.get(k).parts.includes(s[0]))
      .map((s) => (L === 'ru' ? s[2] : s[3]))
      .join(', ')
  );
};
const total = () => [...cart.values()].reduce((a, c) => a + c.p, 0);
