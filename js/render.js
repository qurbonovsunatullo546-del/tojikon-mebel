function toggle(k, p, b) {
  const add = !cart.has(k);
  if (add) fly(b.closest('.it')?.querySelector('img') || null);
  add ? cart.set(k, { p }) : cart.delete(k);
  draw();
}
function draw() {
  document.documentElement.lang = L === 'ru' ? 'ru' : 'tg';
  document.querySelectorAll('[data-t]').forEach((e) => (e.textContent = t()[e.dataset.t]));
  document
    .querySelectorAll('[data-l]')
    .forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === L));
  $('tags').innerHTML = H.map(
    (h, i) =>
      `<button class="tag" style="--i:${i}" data-h="${i}" aria-expanded="${i === hot}" aria-label="${(L === 'ru' ? h[4] : h[5])[0]}, ${money(q(h[3]))}">${f(q(h[3]))}</button>`,
  ).join('');
  const h = H[hot],
    hn = L === 'ru' ? h[4] : h[5];
  $('pop').innerHTML =
    `<h3>${hn[0]}, ${money(q(h[3]))}</h3><p>${hn[1]}</p><button class="b" data-add="${h[0]}" data-p="${q(h[3])}">${cart.has(h[0]) ? t().inn : t().add}</button>`;
  $('facts').innerHTML = t()
    .facts.map(
      (x, i) =>
        `<div class="up${seen.has('f' + i) ? ' on' : ''}" data-k="f${i}" style="--d:${i * 0.12}s"><b>${x[0]}</b>${x[1]}</div>`,
    )
    .join('');
  $('chips').innerHTML = ['all', 'bed', 'ugol', 'din', 'arm', 'tv']
    .map(
      (c) =>
        `<button data-c="${c}" aria-pressed="${c === cat}">${c === 'all' ? t().all : t().cats[c]}</button>`,
    )
    .join('');
  $('grid').innerHTML = P.filter((p) => cat === 'all' || p[2] === cat)
    .map((p, i) => {
      const n = L === 'ru' ? p[5] : p[6],
        inn = cart.has(p[0]);
      return `<article class="it"><div class="ph${seen.has(p[0]) ? '' : ' bl'}" data-k="${p[0]}"><img src="${IMG[p[1]]}" alt="${n[0]}"><span class="st">${p[3] ? t().stock : t().order}</span></div><h3>${n[0]}</h3><p class="d">${n[1]}</p><div class="pr"><b>${money(q(p[4]))}</b><s>${f(p[4])}</s><button class="${inn ? 'in' : ''}" data-add="${p[0]}" data-p="${q(p[4])}">${inn ? t().inn : t().add}</button></div></article>`;
    })
    .join('');
  $('rows').innerHTML =
    S.map(
      (s) =>
        `<label class="rw"><input type="checkbox" data-s="${s[0]}" ${off.has(s[0]) ? '' : 'checked'}><span>${L === 'ru' ? s[2] : s[3]}</span><span>${money(q(s[1]))}</span></label>`,
    ).join('') +
    `<div class="rw" style="cursor:default"><span>${L === 'ru' ? 'Матрас' : 'Матрас'}</span><span>${t().gift}</span></div>`;
  const o = S.filter((s) => !off.has(s[0])).reduce((a, s) => a + s[1], 0);
  $('tot').innerHTML = `<b>${money(shown || q(o))}</b>${o ? `<s>${f(o)}</s><em>−30%</em>` : ''}`;
  $('addset').disabled = !o;
  roll(q(o));
  $('how').innerHTML = t()
    .how.map((x) => `<li>${x}</li>`)
    .join('');
  const oi = Math.max(0, $('ot').selectedIndex);
  $('ot').innerHTML = t()
    .ot.map((x) => `<option>${x}</option>`)
    .join('');
  $('ot').selectedIndex = oi;
  $('dl').innerHTML = t()
    .dl.map((x) => `<dt>${x[0]}</dt><dd>${x[1]}</dd>`)
    .join('');
  $('faq').innerHTML = t()
    .faq.map(
      (x, i) => `<details${i ? '' : ' open'}><summary>${x[0]}</summary><p>${x[1]}</p></details>`,
    )
    .join('');
  document.querySelectorAll('.cnt').forEach((e) => (e.textContent = cart.size));
  $('bar').hidden = !cart.size;
  $('bart').textContent = `${cart.size} ${t().pcs}, ${money(total())}`;
  pins();
  watch();
}
