// ценники привязаны к точкам фото и остаются на мебели при любой ширине экрана
function pins() {
  const im = document.querySelector('.room>img'),
    w = im.clientWidth,
    hh = im.clientHeight,
    k = Math.max(w / 1500, hh / ((1500 * 1095) / 1920)),
    iw = 1500 * k,
    ih = (iw * 1095) / 1920;
  document.querySelectorAll('.tag').forEach((e, i) => {
    e.style.left =
      Math.min(w - e.offsetWidth + 8, Math.max(20, (w - iw) * 0.46 + (iw * H[i][1]) / 100)) + 'px';
    e.style.top = hh - ih + (ih * H[i][2]) / 100 + 'px';
  });
}
new ResizeObserver(pins).observe(document.querySelector('.room>img'));
