// Portada con carrusel automático: con 2 a 4 fotos se deslizan solas hacia el lado, sin depender del scroll.
(() => {
  const PAUSA = 2000;   // tiempo que se ve cada foto (milisegundos)
  const DESLIZ = 1100;  // duración del deslizamiento (milisegundos)
  const hero = document.getElementById('inicio');
  const escena = document.getElementById('hero-scrub');
  const pista = document.getElementById('hero-pista');
  const puntos = document.getElementById('hero-contador');
  const menosMovimiento = matchMedia('(prefers-reduced-motion: reduce)');
  let total = 0, actual = 0, reloj = 0;

  function mover(i, animar = true) {
    actual = i;
    pista.style.transition = animar && !menosMovimiento.matches ? `transform ${DESLIZ}ms cubic-bezier(.45,0,.2,1)` : 'none';
    pista.style.transform = `translate3d(${-i * 100}%,0,0)`;
    [...puntos.children].forEach((p, n) => p.setAttribute('aria-current', String(n === i % total)));
  }
  function siguiente() {
    // Al final hay una copia de la primera foto: se vuelve al inicio sin que se note.
    if (actual >= total) { mover(0, false); pista.getBoundingClientRect(); }
    mover(actual + 1);
  }
  function programar() {
    clearInterval(reloj);
    if (total > 1 && !document.hidden && !menosMovimiento.matches) reloj = setInterval(siguiente, PAUSA + DESLIZ);
  }
  function diapositiva(foto, i) {
    const figura = document.createElement('figure');
    figura.className = 'hero-diapositiva';
    const img = document.createElement('img');
    img.src = foto.url;
    img.alt = foto.titulo || `Fotografía ${i + 1} del vivero`;
    img.decoding = 'async';
    figura.append(img);
    if (foto.titulo || foto.descripcion) {
      const pie = document.createElement('figcaption');
      for (const [etiqueta, texto] of [['strong', foto.titulo], ['span', foto.descripcion]]) {
        if (!texto) continue;
        const el = document.createElement(etiqueta); el.textContent = texto; pie.append(el);
      }
      figura.append(pie);
    }
    return figura;
  }

  // Devuelve true si el carrusel tomó la portada (2 o más fotos).
  window.portadaScrub = fotos => {
    clearInterval(reloj);
    pista.replaceChildren();
    puntos.replaceChildren();
    total = fotos.length > 1 ? fotos.length : 0;
    hero.classList.toggle('is-carrusel', total > 0);
    escena.hidden = puntos.hidden = !total;
    if (!total) return false;

    fotos.forEach((foto, i) => {
      pista.append(diapositiva(foto, i));
      const punto = document.createElement('button');
      punto.type = 'button'; punto.setAttribute('aria-label', `Ver fotografía ${i + 1}`);
      punto.addEventListener('click', () => { mover(i); programar(); });
      puntos.append(punto);
    });
    const copia = diapositiva(fotos[0], 0);
    copia.setAttribute('aria-hidden', 'true');
    pista.append(copia);
    mover(0, false);
    programar();
    return true;
  };

  document.addEventListener('visibilitychange', programar);
  menosMovimiento.addEventListener?.('change', programar);
})();
