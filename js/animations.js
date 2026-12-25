// сумма комплекта прокручивается, а не прыгает
let rid = 0;
function roll(to) {
  const from = shown;
  cancelAnimationFrame(rid);
  if (!from || calm) {
    shown = to;
    $('tot').firstChild.textContent = money(to);
    return;
  }
  const t0 = performance.now();
  (function s(n) {
    const k = Math.min(1, (n - t0) / 600),
      e = 1 - (1 - k) ** 3;
    shown = Math.round(from + (to - from) * e);
    $('tot').firstChild.textContent = money(shown);
    if (k < 1) rid = requestAnimationFrame(s);
  })(t0);
}
// фото товара улетает в заявку
function fly(im) {
  if (!im || calm || !im.animate) return;
  const a = im.getBoundingClientRect(),
    z = document.querySelector('.cartb').getBoundingClientRect(),
    c = im.cloneNode();
  c.className = 'fly';
  c.alt = '';
  Object.assign(c.style, {
    left: a.left + 'px',
    top: a.top + 'px',
    width: a.width + 'px',
    height: a.height + 'px',
  });
  document.body.append(c);
  const x = z.left + z.width / 2 - a.left - a.width / 2,
    y = z.top + z.height / 2 - a.top - a.height / 2;
  c.animate(
    [
      { transform: 'none' },
      {
        transform: `translate(${x * 0.45}px,${y * 0.45 - 90}px) scale(.45) rotate(-7deg)`,
        offset: 0.5,
      },
      { transform: `translate(${x}px,${y}px) scale(.05)`, opacity: 0.3 },
    ],
    { duration: 850, easing: 'cubic-bezier(.5,0,.3,1)' },
  ).onfinish = () => {
    c.remove();
    document
      .querySelector('.cartb')
      .animate([{ transform: 'none' }, { transform: 'scale(1.16)' }, { transform: 'none' }], 320);
  };
}
const eye = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const n = e.target;
      eye.unobserve(n);
      n.classList.add('on');
      if (n.dataset.k) seen.add(n.dataset.k);
      setTimeout(() => n.classList.add('done'), 1500);
    }),
  { threshold: 0.05, rootMargin: '0px 0px -8% 0px' },
);
const watch = () =>
  document.querySelectorAll('.bl:not(.on),.up:not(.on)').forEach((n) => eye.observe(n));
