import { presenceDemo, ordersDemo } from './web-offer-demos.mjs';

const webRates = (implementation, monthly) => [
  {label: 'Implementación', amount: implementation},
  {label: 'Mensualidad', amount: monthly}
];

export const commercialTerms = {
  'diseno-web': [
    {
      name: 'Plan Básico', visual: 'basico', imageAlt: 'Página de un taller que destaca su servicio principal en computadora y celular',
      description: 'Una página profesional para tu servicio principal.',
      scope: 'Un servicio principal destacado', images: 5, updates: 1, rates: webRates(3000, 200)
    },
    {
      name: 'Plan Esencial', visual: 'esencial', imageAlt: 'Página con un catálogo de servicios organizado en seis categorías',
      description: 'Presenta varios servicios de forma clara y organizada.',
      scope: 'Hasta 6 servicios o categorías', images: 15, updates: 2, recommended: true,
      rates: webRates(3500, 250)
    },
    {
      name: 'Plan Profesional', visual: 'profesional', imageAlt: 'Formulario de cotización con campos de servicio, especificaciones y comentarios',
      description: 'Recibe la información que necesitas para preparar una cotización.',
      scope: 'Hasta 6 servicios o categorías', images: 25, updates: 3, rates: webRates(5000, 450),
      form: 'Formulario personalizado para solicitar cotización'
    }
  ],
  'pedidos-web': [
    {
      name: 'Pedidos Web',
      id: 'pedidos-web',
      demo: ordersDemo,
      rates: [
        {label: 'Implementación', amount: 4500},
        {label: 'Mensualidad', amount: 450}
      ]
    }
  ],
  'redes-sociales': [
    {
      name: 'Community Manager',
      rates: [{label: 'Precio total', amount: 26000}],
      duration: 'Tres meses',
      installmentAmount: 13000,
      advertisingExcluded: true
    }
  ],
  'identidad-de-marca': [
    {name: 'Diseño de marca', rates: [{label: 'Precio', amount: 6000}]}
  ],
  'posicionamiento-seo': [{name: 'Posicionamiento SEO', quote: true}],
  'google-ads': [{name: 'Google Ads', quote: true}],
  'automatizacion': [{name: 'Automatización', quote: true}]
};

export const communityManagerScope = [
  '12 Post Imagen',
  '8 videos reel',
  'Adaptación de cada publicación al formato Historia',
  'Calendario Semanal (Autorizado)',
  'Paleta de Colores y formatos establecidos',
  'Diseño y configuración de campaña (no incluye inversión)'
];

const money = amount => '$' + amount.toLocaleString('es-MX') + ' MXN';

const commercialCopy = {
  'redes-sociales': [
    'Sabemos que atender un negocio requiere tiempo y dedicación, y mantener tus redes sociales activas no siempre es una tarea sencilla.',
    'En Matangazo te ayudamos a mantener una presencia profesional en redes sociales, creando contenido que refleje la personalidad de tu negocio, comunique lo que tienes para ofrecer y te permita mantenerte cerca de tus clientes mientras tú te concentras en tu empresa.'
  ],
  'identidad-de-marca': [
    'Cada negocio tiene algo que lo hace especial. Una buena identidad de marca ayuda a transmitirlo, generar confianza y lograr que las personas te reconozcan y recuerden.',
    'En Matangazo trabajamos contigo para construir una imagen que represente quién eres, lo que ofrece tu negocio y cómo quieres que tus clientes te perciban. Queremos que tu marca tenga una personalidad propia y una imagen profesional que la acompañe en su crecimiento.'
  ],
  'posicionamiento-seo': [
    'Cuando alguien necesita un producto o servicio, uno de los primeros lugares donde lo busca es Google. Estar presente en esas búsquedas puede representar nuevas oportunidades para tu negocio.',
    'En Matangazo te ayudamos a mejorar tu presencia en internet mediante una estrategia de posicionamiento adaptada a tu empresa, buscando que más personas puedan encontrarte, conocer lo que ofreces y ponerse en contacto contigo.'
  ],
  'google-ads': [
    'Tener un buen producto o servicio no siempre es suficiente si las personas que lo necesitan todavía no conocen tu negocio.',
    'En Matangazo te ayudamos a promocionar tu empresa mediante campañas publicitarias en Google, buscando conectar con personas interesadas en lo que ofreces. Trabajamos contigo para definir tus objetivos y orientar tu inversión publicitaria hacia nuevas oportunidades comerciales.'
  ],
  'automatizacion': [
    '¿Cuánto tiempo dedica tu negocio a realizar tareas repetitivas que podrían hacerse de manera automática?',
    'En Matangazo analizamos la forma en que trabaja tu empresa para encontrar soluciones que simplifiquen tus actividades diarias, reduzcan el trabajo manual y te permitan aprovechar mejor tus recursos. Queremos que la tecnología trabaje a favor de tu negocio, para que tú y tu equipo puedan concentrarse en lo realmente importante.'
  ]
};

const icon = (symbol, label) => `<span class="commercial-icon" role="img" aria-label="${label}">${symbol}</span>`;

const serviceVisuals = {
  'redes-sociales': () => `<div class="price-card-visual social-commercial">
    <img src="/assets/servicios/redes-sociales.webp" alt="Composición de publicaciones para redes sociales en un celular y en tarjetas." width="840" height="560" loading="lazy" decoding="async">
    <div class="social-totals" aria-label="Contenido incluido"><div><b>12</b><span>Post Imagen</span></div><div><b>8</b><span>videos reel</span></div></div>
    <div class="commercial-tags"><span>${icon('▣','Historias')}Adaptación a Historia</span><span>${icon('▦','Calendario')}Calendario semanal</span><span>${icon('◐','Identidad visual')}Paleta y formatos</span></div>
  </div>`,
  'identidad-de-marca': () => `<div class="price-card-visual brand-commercial" aria-label="Ejemplo editorial de identidad gráfica de Matangazo">
    <div class="brand-sheet"><img src="/assets/matangazo-logo-horizontal.png" alt="Logotipo de Matangazo" width="800" height="127" loading="lazy" decoding="async"><p>Una identidad que se reconoce.</p><div class="brand-swatches" aria-label="Colores de la marca"><span></span><span></span><span></span></div></div>
    <figure><img src="/assets/marca-aplicada.webp" alt="Identidad de Matangazo aplicada a una taza" width="459" height="347" loading="lazy" decoding="async"><figcaption>Ejemplo visual de aplicación de marca</figcaption></figure>
    <img class="brand-symbol" src="/assets/simbolo-matangazo.png" alt="" width="256" height="256" loading="lazy" decoding="async">
  </div>`,
  'posicionamiento-seo': () => `<div class="price-card-visual seo-commercial">
    <img src="/assets/servicios/posicionamiento-seo.webp" alt="Una lupa destaca uno de los resultados de una búsqueda." width="840" height="560" loading="lazy" decoding="async">
    <ol class="commercial-steps" aria-label="Etapas del trabajo SEO"><li>${icon('⌕','Diagnóstico')}<span>Diagnóstico</span></li><li>${icon('◇','Estrategia')}<span>Estrategia</span></li><li>${icon('↗','Seguimiento')}<span>Seguimiento</span></li></ol>
  </div>`,
  'google-ads': () => `<div class="price-card-visual ads-commercial">
    <img src="/assets/servicios/google-ads.webp" alt="Un cursor señala el botón de un anuncio patrocinado." width="840" height="560" loading="lazy" decoding="async">
    <ol class="campaign-route" aria-label="Recorrido comercial de una campaña"><li>Búsqueda</li><li>Anuncio</li><li>Página de destino</li><li>Contacto</li></ol>
    <div class="investment-split"><div><small>Inversión publicitaria</small><strong>Se destina a Google</strong></div><div><small>Gestión de campañas</small><strong>Servicio de Matangazo</strong></div></div>
  </div>`,
  'automatizacion': () => `<div class="price-card-visual automation-commercial">
    <p class="visual-kicker">Ejemplo ilustrativo</p>
    <div class="process-compare"><div><strong>Proceso manual</strong><ol><li>Recibir consulta</li><li>Copiar información</li><li>Registrar contacto</li><li>Notificar al equipo</li></ol></div><div class="automated-process"><strong>Proceso automatizado</strong><ol><li>Recibir consulta</li><li>Registro y notificación</li><li>Atención al cliente</li></ol></div></div>
  </div>`
};

function offerContent(offer, serviceSlug) {
  const rates = (offer.rates || []).map(rate =>
    `<div class="price-line"><span>${rate.label}</span><b>${money(rate.amount)}</b></div>`
  ).join('');
  const duration = offer.duration ? `<div class="price-note">Duración del servicio · ${offer.duration}</div>` : '';
  const installments = offer.installmentAmount ? `<div class="price-note">Pago en dos parcialidades de ${money(offer.installmentAmount)}.</div>` : '';
  const advertising = offer.advertisingExcluded ? '<div class="price-note">No incluye inversión publicitaria.</div>' : '';
  const copyParagraphs = commercialCopy[serviceSlug]?.map(paragraph => `<p>${paragraph}</p>`).join('') || '';
  const copy = copyParagraphs ? `<div class="commercial-copy">${copyParagraphs}</div>` : '';
  const quote = offer.quote ? '<div class="quote-label">Cotización personalizada</div>' : '';
  return `<h3 class="price-name">${offer.name}</h3>${offer.demo?.() || ''}${copy}${quote}${rates}${duration}${installments}${advertising}`;
}

export function pricingSection(service, href) {
  const offers = commercialTerms[service.slug];
  if (service.slug === 'diseno-web') return webPricing(offers);
  const visual = serviceVisuals[service.slug];
  const cards = offers.map(offer => {
    const details = `${offerContent(offer, service.slug)}<a class="button" href="${href}">Solicitar cotización</a>`;
    const content = visual ? `<div class="price-card-copy">${details}</div>${visual()}` : details;
    return `<article class="price-card${visual ? ' price-card-illustrated' : ''}"${offer.id ? ` id="${offer.id}"` : ''}>${content}</article>`;
  }).join('');
  return `<section class="section" id="precios"><div class="wrap"><h2 class="section-title">${offers.every(offer => offer.quote) ? 'Solicita una cotización.' : 'Servicios e inversión.'}</h2><div class="price-grid" data-price-service="${service.slug}">${cards}</div></div></section>`;
}

function webPricing(plans) {
  const cards = plans.map(plan => {
    const message = encodeURIComponent(`Hola, Matangazo. Me interesa el ${plan.name} de Presencia Web.`);
    return `<article id="plan-${plan.visual}" class="web-plan${plan.recommended ? ' plan-recommended' : ''}">
      <div class="web-plan-heading">
        <h3>${plan.name}</h3>
        ${plan.recommended ? '<span class="plan-label">Recomendado</span>' : ''}
        <p>${plan.description}</p>
      </div>
      <img class="web-plan-image" src="/assets/plan-${plan.visual}.jpg?v=1" width="720" height="660" loading="lazy" decoding="async" alt="${plan.imageAlt}">
      <div class="web-plan-body">
        <ul class="web-plan-features">
          <li><strong>${plan.scope}</strong></li>
          ${plan.form ? `<li><strong>${plan.form}</strong></li>` : ''}
          <li>Galería de hasta ${plan.images} imágenes</li>
          <li>Información de tu negocio, ubicación y horarios</li>
          <li>Contacto por WhatsApp y correo electrónico</li>
          <li>Mantenimiento incluido</li>
          <li>${plan.updates === 1 ? '1 cambio menor' : `${plan.updates} cambios menores`} de contenido al mes</li>
        </ul>
        <div class="web-plan-rates">
          ${plan.rates.map(rate => `<div><span>${rate.label}</span><b>${money(rate.amount)}</b></div>`).join('')}
        </div>
        <a class="button" href="https://wa.me/528115963472?text=${message}">Consultar ${plan.name}</a>
      </div>
    </article>`;
  }).join('');
  return `<section class="section web-plan-section" id="precios"><div class="wrap">
    <p class="eyebrow">Planes de Presencia Web</p>
    <h2 class="section-title">Elige el plan <span class="blue-text">para tu negocio.</span></h2>
    <p>Compara qué puedes mostrar, cómo te contactan tus clientes y cuántas actualizaciones puedes hacer al mes.</p>
    <nav class="web-plan-jump" aria-label="Ir a un plan">
      ${plans.map(plan => `<a href="#plan-${plan.visual}">${plan.name}</a>`).join('')}
    </nav>
    <div class="web-plans">${cards}</div>
    <p class="plan-note"><strong>¿Qué es un cambio menor?</strong> Actualizar fotos, textos o datos en secciones existentes sin modificar la estructura de la página.</p>
  </div></section>
  <section class="section"><div class="wrap">
    <h2 class="section-title">Así se ve una Presencia Web</h2>
    <p>Explora la portada, los servicios y la ubicación de Taller El Moreno.</p>
    ${presenceDemo()}
  </div></section>`.replace(/^[ \t]+$/gm, '');
}
