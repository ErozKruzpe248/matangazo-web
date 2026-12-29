export function presenceWeb(service, breadcrumbs) {
  const benefits = service.benefits.map(([title, description]) => `
    <article class="presence-benefit">
      <h3>${title}</h3>
      <p>${description}</p>
    </article>`).join('');
  const scope = service.scope.map(item => `<li>${item}</li>`).join('');

  return `
  <section class="presence-hero">
    <div class="wrap">
      ${breadcrumbs}
      <div class="presence-opening">
        <div class="presence-copy">
          <h1>Todo tu negocio <em>en un solo enlace.</em></h1>
          <p>Presencia Web reúne lo que ofreces, dónde encontrarte y cómo contactarte en una página profesional con tu logo y tus colores.</p>
          <a class="button" href="#precios">Comparar planes</a>
        </div>
        <figure class="plan-overview">
          <img src="/assets/planes-comparativa.jpg?v=1" width="1050" height="320" fetchpriority="high" decoding="async" alt="Ejemplos de un sitio con un servicio destacado, un catálogo de servicios y un formulario de cotización">
          <figcaption><span>Básico</span><span>Esencial</span><span>Profesional</span></figcaption>
        </figure>
      </div>
    </div>
  </section>
  <section class="section presence-benefits">
    <div class="wrap">
      <h2 class="section-title">Qué es Presencia Web</h2>
      <div class="presence-benefit-grid">${benefits}</div>
    </div>
  </section>
  <section class="section presence-details" id="alcance">
    <span id="plantilla-1" aria-hidden="true"></span>
    <div class="wrap">
      <h2 class="section-title">Alcance de Presencia Web</h2>
      <p class="presence-lead">${service.scopeIntro}</p>
      <article class="presence-panel presence-includes">
        <h3>Qué incluye</h3>
        <ul>${scope}<li><a class="presence-orders-link" href="#precios">Compara los planes</a> para elegir cuántos servicios e imágenes mostrar.</li></ul>
      </article>
    </div>
  </section>`;
}
