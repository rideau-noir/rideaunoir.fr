// f/LAB — visionneuse de la galerie (clavier, flèches, balayage au doigt)
(function () {
  const v = document.querySelector('.visionneuse');
  const img = v.querySelector('img'), leg = v.querySelector('figcaption');
  let i = 0, x0 = null;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function montrer(n) {
    i = (n + PHOTOS.length) % PHOTOS.length;
    const p = PHOTOS[i];
    img.src = 'img/galerie/' + p.s + '.jpg';
    img.alt = p.t;
    leg.innerHTML = '<b>' + esc(p.t) + '</b>'
      + (p.r ? '<span class="mono">' + esc(p.r) + '</span>' : '')
      + (p.x ? '<p>' + esc(p.x) + '</p>' : '')
      + (p.e ? '<p><a href="episodes.html#' + p.e + '">Cette photo dans l’épisode ' + esc(p.e) + ' →</a></p>' : '');
    new Image().src = 'img/galerie/' + PHOTOS[(i + 1) % PHOTOS.length].s + '.jpg';
  }
  function ouvrir(n) { montrer(n); v.hidden = false; document.body.style.overflow = 'hidden'; v.querySelector('.fermer').focus(); }
  function fermer() { v.hidden = true; document.body.style.overflow = ''; }

  document.querySelectorAll('.tuile').forEach(t => t.querySelector('button').addEventListener('click', () => ouvrir(+t.dataset.i)));
  v.querySelector('.fermer').onclick = fermer;
  v.querySelector('.prec').onclick = () => montrer(i - 1);
  v.querySelector('.suiv').onclick = () => montrer(i + 1);
  v.addEventListener('click', ev => { if (ev.target === v || ev.target.tagName === 'FIGURE') fermer(); });
  document.addEventListener('keydown', ev => {
    if (v.hidden) return;
    if (ev.key === 'Escape') fermer();
    if (ev.key === 'ArrowLeft') montrer(i - 1);
    if (ev.key === 'ArrowRight') montrer(i + 1);
  });
  v.addEventListener('touchstart', ev => { x0 = ev.touches[0].clientX; }, { passive: true });
  v.addEventListener('touchend', ev => {
    if (x0 === null) return;
    const dx = ev.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) montrer(i + (dx < 0 ? 1 : -1));
  });
  // empêcher le clic droit « Enregistrer l'image » (protection symbolique)
  document.querySelectorAll('.murs img, .visionneuse img').forEach(el => el.addEventListener('contextmenu', ev => ev.preventDefault()));
})();
