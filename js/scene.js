/* ---------- сцена с логотипом ---------- */
document.querySelector('[data-mono]').src = document.querySelector('header .logo img').src;
const pin = $('pin'),
  logo = $('logo'),
  stage = $('stage'),
  wall = $('wall'),
  glow = $('glow'),
  px = LG.pad;
logo.style.setProperty('--m', `url(${LG.mask})`);
logo.innerHTML =
  `<img class="sh" alt="" src="${LG.shadow}" style="left:${-px[0]}%;top:${-px[1]}%;width:${100 + 2 * px[0]}%;height:${100 + 2 * px[1]}%">` +
  LG.parts
    .map(
      (p) =>
        `<span data-n="${p.n}" style="left:${p.l}%;top:${p.t}%;width:${p.w}%;height:${p.h}%"><img alt="" src="${p.s}"></span>`,
    )
    .join('') +
  '<div class="lit"><b></b><u></u></div>';
const el = Object.fromEntries([...logo.querySelectorAll('span')].map((e) => [e.dataset.n, e])),
  sh = logo.querySelector('.sh'),
  lit = logo.querySelector('.lit b');
const N = innerWidth < 820 ? 10 : 20;
wall.innerHTML = '<i></i>'.repeat(N);
const sl = [...wall.children];
// сборка логотипа по частям
const E = 'cubic-bezier(.16,.9,.25,1)';
let playing = [];
function assemble() {
  playing.forEach((a) => a.cancel());
  playing = [];
  logo.classList.remove('in');
  void logo.offsetWidth;
  logo.classList.add('in');
  $('cta').classList.add('in');
  if (calm) return;
  const go = (n, from, delay, dur, ease = E) =>
    playing.push(
      el[n].animate(
        [
          { opacity: 0, ...from },
          { opacity: 1, offset: 0.35 },
          { opacity: 1, transform: 'none', clipPath: 'inset(-20% -20% -20% -20%)' },
        ],
        { duration: dur, delay, easing: ease, fill: 'backwards' },
      ),
    );
  go('m1', { transform: 'translateX(-130%) rotate(-14deg)' }, 150, 1100);
  go('m2', { transform: 'translateY(-190%)' }, 480, 900, 'cubic-bezier(.3,1.35,.5,1)');
  go('m3', { transform: 'translate(70%,60%) rotate(150deg) scale(.5)' }, 650, 1250);
  for (let i = 0; i < 7; i++)
    go(
      'w' + i,
      { transform: 'perspective(600px) translateY(120%) rotateX(-95deg)' },
      1000 + i * 85,
      950,
      'cubic-bezier(.2,1.25,.4,1)',
    );
  go('l1', { clipPath: 'inset(0 0 0 100%)' }, 1650, 800);
  go('l2', { clipPath: 'inset(0 100% 0 0)' }, 1650, 800);
  go('mb', { transform: 'scale(1.5)' }, 1700, 900);
  go('tg', { clipPath: 'inset(0 100% 0 0)' }, 1950, 1300);
}
logo.addEventListener('click', assemble);
// прокрутка: логотип расходится, рейки поворачиваются как жалюзи
const cl = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a))),
  io = (k) => k * k * (3 - 2 * k);
let P0 = -1,
  mx = 0,
  my = 0,
  cx = 0,
  cy = 0,
  touched = 0;
function scene() {
  const r = stage.getBoundingClientRect(),
    p = calm
      ? r.top < -60
        ? 1
        : 0
      : cl(
          document.querySelector('header').offsetHeight - r.top,
          0,
          stage.offsetHeight - pin.offsetHeight - 80,
        );
  if (Math.abs(p - P0) < 0.0004) return p;
  P0 = p;
  const a = io(cl(p, 0.06, 0.5)),
    W = logo.offsetWidth;
  const mv = (n, x, y, rot) =>
    (el[n].style.transform = a
      ? `translate(${x * a * W}px,${y * a * W}px) rotate(${rot * a}deg)`
      : '');
  mv('m1', -0.45, -0.5, -18);
  mv('m2', 0.1, -0.75, 10);
  mv('m3', 0.55, -0.3, 60);
  for (let i = 0; i < 7; i++)
    mv('w' + i, (i - 3) * 0.17, 0.12 + 0.05 * Math.abs(i - 3), (i - 3) * 7);
  mv('l1', -0.6, 0.2, 0);
  mv('l2', 0.6, 0.2, 0);
  mv('mb', 0, 0.4, 0);
  mv('tg', 0, 0.5, 0);
  logo.style.opacity = 1 - cl(p, 0.26, 0.5);
  logo.style.visibility = p > 0.5 ? 'hidden' : '';
  sh.style.visibility = lit.parentNode.style.visibility = p > 0.05 ? 'hidden' : '';
  glow.style.opacity = 1 - cl(p, 0.2, 0.5);
  $('cta').style.cssText =
    p > 0.02
      ? `opacity:${1 - cl(p, 0.02, 0.14)};transition:none;visibility:${p > 0.14 ? 'hidden' : ''}`
      : '';
  sl.forEach((s, i) => {
    const d = Math.abs(i - (N - 1) / 2) / (N / 2),
      k = io(cl(p, 0.24 + d * 0.22, 0.6 + d * 0.22));
    s.style.transform = `rotateY(${k * 90 * (i < N / 2 ? -1 : 1)}deg)`;
    s.style.visibility = k >= 1 ? 'hidden' : '';
  });
  wall.style.pointerEvents = logo.style.pointerEvents = p > 0.4 ? 'none' : '';
  document.querySelector('.room>img').style.transform =
    `scale(${1.22 - 0.22 * io(cl(p, 0.3, 0.95))})`;
  pin.classList.toggle('open', p > 0.86);
  return p;
}
// свет и наклон следуют за курсором, на телефоне плывут сами; пыль в луче
addEventListener(
  'pointermove',
  (e) => {
    if (e.pointerType === 'touch') return;
    touched = 1;
    mx = (e.clientX / innerWidth) * 2 - 1;
    my = (e.clientY / innerHeight) * 2 - 1;
  },
  { passive: true },
);
const cv = $('dust'),
  g = cv.getContext('2d');
let cw,
  ch,
  on = true;
const D = Array.from({ length: innerWidth < 820 ? 26 : 60 }, () => ({
  x: Math.random(),
  y: Math.random(),
  z: 0.3 + Math.random(),
  f: Math.random() * 7,
}));
function size() {
  document.documentElement.style.setProperty(
    '--dm',
    document.querySelector('.demo').offsetHeight + 'px',
  );
  cw = cv.width = pin.clientWidth;
  ch = cv.height = pin.clientHeight;
  P0 = -1;
  scene();
  pins();
}
addEventListener('resize', size);
function tick(n) {
  if (!on) return;
  requestAnimationFrame(tick);
  const p = scene();
  if (p > 0.5) {
    g.clearRect(0, 0, cw, ch);
    return;
  }
  if (!touched) {
    mx = Math.sin(n / 2300) * 0.75;
    my = Math.cos(n / 3100) * 0.55;
  }
  cx += (mx - cx) * 0.06;
  cy += (my - cy) * 0.06;
  logo.style.transform = `rotateY(${cx * 11}deg) rotateX(${-cy * 8}deg) scale(${1 + io(cl(p, 0.06, 0.5)) * 0.5})`;
  sh.style.transform = `translate(${-cx * 2.4}%,${2 - cy * 2.4}%)`;
  lit.style.setProperty('--x', 50 + cx * 55 + '%');
  lit.style.setProperty('--y', 45 + cy * 55 + '%');
  glow.style.transform = `translate(${cx * 22}%,${cy * 18}%)`;
  g.clearRect(0, 0, cw, ch);
  g.fillStyle = '#ffd3a3';
  for (const d of D) {
    d.y -= 0.00035 * d.z;
    d.x += Math.sin(n / 2600 + d.f) * 0.0002;
    if (d.y < -0.02) {
      d.y = 1.02;
      d.x = Math.random();
    }
    g.globalAlpha = (0.25 + 0.3 * Math.sin(n / 900 + d.f)) * d.z * (1 - p * 2);
    if (g.globalAlpha > 0) {
      g.beginPath();
      g.arc(d.x * cw, d.y * ch, d.z * 1.5, 0, 7);
      g.fill();
    }
  }
}
if (calm) {
  addEventListener('scroll', scene, { passive: true });
} else
  new IntersectionObserver((e) => {
    const v = e[0].isIntersecting;
    if (v && !on) {
      on = true;
      requestAnimationFrame(tick);
    } else if (!v) {
      on = false;
      scene();
    }
  }).observe(stage);
size();
assemble();
if (!calm) requestAnimationFrame(tick);
