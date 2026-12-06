const screens = {
  pos: ['Del producto a la venta, en una sola pantalla.', 'Consulta el catálogo, personaliza productos y organiza el pedido antes de confirmar la venta.', 'Punto de venta PowerPOS con catálogo y pedido de demostración'],
  cocina: ['Cada pedido tiene su lugar en la cocina.', 'Para restaurantes y bares con preparación: consulta los pedidos pendientes y actualiza su estado en cocina.', 'Pantalla real de cocina PowerPOS con pedidos de demostración'],
  reportes: ['Mira tu operación con más claridad.', 'Consulta información de ventas y reportes para acompañar tus decisiones.', 'Pantalla real de reportes PowerPOS con datos de demostración']
};
const tabs = [...document.querySelectorAll('[data-tab]')];
function selectScreen(key, focus = false) {
  if (!screens[key]) return;
  tabs.forEach(tab => { const selected = tab.dataset.tab === key; tab.setAttribute('aria-selected', String(selected)); tab.tabIndex = selected ? 0 : -1; if (selected && focus) tab.focus(); });
  document.getElementById('product-panel').setAttribute('aria-labelledby', `tab-${key}`);
  document.getElementById('screen-title').textContent = screens[key][0];
  document.getElementById('screen-description').textContent = screens[key][1];
  const img = document.getElementById('product-image'); img.src = `assets/${key}.png`; img.alt = screens[key][2];
}
tabs.forEach((tab, i) => { tab.addEventListener('click', () => selectScreen(tab.dataset.tab)); tab.addEventListener('keydown', e => { let next; if (e.key === 'ArrowRight') next = (i + 1) % tabs.length; if (e.key === 'ArrowLeft') next = (i + tabs.length - 1) % tabs.length; if (e.key === 'Home') next = 0; if (e.key === 'End') next = tabs.length - 1; if (next !== undefined) { e.preventDefault(); selectScreen(tabs[next].dataset.tab, true); } }); });
document.querySelectorAll('[data-select]').forEach(link => link.addEventListener('click', () => selectScreen(link.dataset.select)));
const message = 'Hola, quiero conocer PowerPOS y agendar una demostración para mi negocio.';
document.querySelectorAll('.demo').forEach(link => { link.href = `https://wa.me/573026931489?text=${encodeURIComponent(message)}`; link.target = '_blank'; link.rel = 'noopener noreferrer'; });
document.getElementById('year').textContent = new Date().getFullYear();

// Experiencia con scroll: portada en 3D, historia del pedido y carrusel inclinado.
(() => {
  const hero = document.querySelector('.hero-3d');
  const etapa = document.querySelector('.story-stage');
  const pasos = [...document.querySelectorAll('.story-step')];
  const escenas = [...document.querySelectorAll('.scene')];
  const historia = document.querySelector('.story-steps');
  const pista = document.querySelector('.stores-track');
  const tarjetas = pista ? [...pista.querySelectorAll('.store-card')] : [];
  const activar = (i) => {
    pasos.forEach((p, n) => p.classList.toggle('on', n === i));
    escenas.forEach((e, n) => e.classList.toggle('on', n === i));
  };
  if (pasos.length) {
    activar(0);
    const obs = new IntersectionObserver((entradas) => entradas.forEach((e) => { if (e.isIntersecting) activar(Number(e.target.dataset.step)); }), { rootMargin: '-45% 0px -45% 0px' });
    pasos.forEach((p) => obs.observe(p));
  }
  let cuadro = 0;
  const actualizar = () => {
    cuadro = 0;
    if (hero) hero.style.setProperty('--h', Math.min(1, Math.max(0, scrollY / 380)).toFixed(3));
    if (historia && etapa) {
      const r = historia.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * .5 - r.top) / r.height));
      etapa.style.setProperty('--p', p.toFixed(3));
    }
    if (pista) {
      const centro = pista.getBoundingClientRect().left + pista.clientWidth / 2;
      tarjetas.forEach((t) => {
        const b = t.getBoundingClientRect();
        const r = Math.max(-1.4, Math.min(1.4, (b.left + b.width / 2 - centro) / b.width));
        t.style.setProperty('--r', r.toFixed(3));
      });
    }
  };
  const pedir = () => { if (!cuadro) cuadro = requestAnimationFrame(actualizar); };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  pista?.addEventListener('scroll', pedir, { passive: true });
  actualizar();
  // Empieza el carrusel en la segunda tarjeta para que se vea inclinado a ambos lados.
  if (pista && tarjetas[1] && pista.scrollWidth > pista.clientWidth) pista.scrollLeft = tarjetas[1].offsetLeft - (pista.clientWidth - tarjetas[1].offsetWidth) / 2;
})();

// Encabezado compacto al bajar y menú del celular.
(() => {
  const header = document.querySelector('.header');
  const boton = document.querySelector('.menu-boton');
  if (!header) return;
  const compactar = () => header.classList.toggle('compacta', scrollY > 12);
  compactar();
  addEventListener('scroll', compactar, { passive: true });
  if (!boton) return;
  const abrir = (si) => {
    header.classList.toggle('menu-abierto', si);
    boton.setAttribute('aria-expanded', String(si));
    boton.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú');
  };
  boton.addEventListener('click', () => abrir(boton.getAttribute('aria-expanded') !== 'true'));
  header.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => abrir(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') abrir(false); });
  document.addEventListener('pointerdown', (e) => { if (!header.contains(e.target)) abrir(false); });
})();
