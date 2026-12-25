{
  const f = document.getElementById('f');
  // "Me interesa" y "Escoger" dejan listo el formulario
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-prog],[data-plan]');
    if (!b) return;
    if (b.dataset.prog) f.programa.value = b.dataset.prog;
    if (b.dataset.plan) f.horario.value = b.dataset.plan;
    setTimeout(() => f.nombre.focus({ preventScroll: true }), 600);
  });
  f.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const v = (k) => f[k].value.trim();
    if (!v('nombre')) { f.nombre.value = ''; f.nombre.reportValidity(); return; }
    const msg = [`Hola, soy ${v('nombre')}. Quiero ${f.dataset.que}.`, `Sede: ${f.dataset.sede}`, `Programa: ${v('programa')}`, `Horario: ${v('horario')}`, v('duda') && `Pregunta: ${v('duda')}`].filter(Boolean).join('\n');
    const url = `https://wa.me/${f.dataset.wa}?text=${encodeURIComponent(msg)}`;
    if (!window.open(url, '_blank')) location.href = url;
  });
}
{
  // Video de la portada: se puede pausar, y arranca quieto si la persona pidió menos movimiento
  const cine = document.querySelector('.cine'), v = cine.querySelector('video'), b = cine.querySelector('.pausa');
  const pinta = () => { cine.classList.toggle('quieto', v.paused); b.setAttribute('aria-label', v.paused ? 'Reproducir el video' : 'Pausar el video'); };
  v.addEventListener('play', pinta); v.addEventListener('pause', pinta);
  b.addEventListener('click', () => (v.paused ? v.play() : v.pause()));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); }
  pinta();
  // Galería: el video se descarga solo cuando lo tocan, y suena uno a la vez
  document.querySelectorAll('.video button').forEach((btn) => btn.addEventListener('click', () => {
    document.querySelectorAll('.video video').forEach((x) => x.pause());
    const n = document.createElement('video');
    Object.assign(n, { src: btn.dataset.src, controls: true, playsInline: true, poster: btn.querySelector('img').src });
    n.setAttribute('aria-label', btn.getAttribute('aria-label'));
    n.addEventListener('play', () => document.querySelectorAll('.video video').forEach((x) => x !== n && x.pause()));
    btn.replaceWith(n); n.focus(); n.play().catch(() => {});
  }));
}
