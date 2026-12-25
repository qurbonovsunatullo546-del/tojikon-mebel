const X = () => `<button class="x" data-x aria-label="×">×</button>`;
function show() {
  const e = !cart.size;
  $('dbox').innerHTML =
    X() +
    `<h2 id="dh">${t().dh}</h2>` +
    (e
      ? `<p class="note">${t().empty}</p>`
      : [...cart]
          .map(
            ([k, c]) =>
              `<div class="li"><span>${name(k)}</span><b>${money(c.p)}</b><button data-rm="${k}" aria-label="${t().rm}">×</button></div>`,
          )
          .join('') +
        `<div class="sum"><span>${t().sum}</span><span>${money(total())}</span></div><label class="f">${t().nm}<input id="cn" autocomplete="name"></label><label class="f">${t().ct}<input id="cc"></label><button class="b" id="snd">${t().send}</button>`);
  if (!$('dlg').open) $('dlg').showModal();
}
function sent(m) {
  $('dbox').innerHTML =
    X() +
    `<h2 id="dh">${t().ready}</h2><div class="msg" id="mm"></div><p class="note" style="margin-bottom:16px">${t().nsent}</p><a class="b wa" id="wago" target="_blank" rel="noopener"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 20l1.3-4.2A8.5 8.5 0 1 1 8.600 19z"/><path d="M8.500 10.500h7M8.500 14h4"/></svg>${t().owa}</a><button class="b o" style="margin-top:10px" data-x>${t().back}</button>`;
  m += '\n' + t().dm;
  $('mm').textContent = m;
  $('wago').href = 'https://wa.me/992946118888?text=' + encodeURIComponent(m);
  if (!$('dlg').open) $('dlg').showModal();
}
