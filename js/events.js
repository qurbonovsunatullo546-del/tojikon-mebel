document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.l) {
    L = d.l;
    draw();
  } else if (d.h) {
    hot = +d.h;
    draw();
    document.querySelector(`[data-h="${hot}"]`).focus();
  } else if (d.c) {
    cat = d.c;
    seen.clear();
    draw();
    document.querySelector(`[data-c="${cat}"]`).focus();
  } else if (d.add) {
    toggle(d.add, +d.p, b);
    document.querySelector(`[data-add="${d.add}"]`)?.focus({ preventScroll: true });
  } else if ('open' in d) show();
  else if ('x' in d) $('dlg').close();
  else if (d.rm) {
    cart.delete(d.rm);
    draw();
    show();
  } else if (b.id === 'addset') {
    const a = S.filter((s) => !off.has(s[0]));
    cart.set('set', { p: q(a.reduce((x, s) => x + s[1], 0)), parts: a.map((s) => s[0]) });
    draw();
    show();
  } else if (b.id === 'snd') {
    const n = $('cn').value.trim(),
      c = $('cc').value.trim();
    sent(
      [
        t().hello,
        ...[...cart].map(([k, v]) => `• ${name(k)}, ${money(v.p)}`),
        `${t().sum}: ${money(total())}`,
        n && `${t().nm}: ${n}`,
        c && `${t().ct}: ${c}`,
      ]
        .filter(Boolean)
        .join('\n'),
    );
  }
});
$('rows').addEventListener('change', (e) => {
  const s = e.target.dataset.s;
  off.has(s) ? off.delete(s) : off.add(s);
  draw();
  document.querySelector(`[data-s="${s}"]`).focus();
});
$('of').addEventListener('submit', (e) => {
  e.preventDefault();
  sent(
    [
      t().hello,
      '• ' + $('ot').value,
      `${t().f2}: ${$('ow').value}`,
      $('ohg').value && `${t().f3}: ${$('ohg').value}`,
      $('oc').value && `${t().f4}: ${$('oc').value}`,
    ]
      .filter(Boolean)
      .join('\n'),
  );
});
draw();
