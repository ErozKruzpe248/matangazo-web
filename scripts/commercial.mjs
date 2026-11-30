import { presenceDemo, ordersDemo } from './web-offer-demos.mjs';

export const commercialTerms = {
  'diseno-web': [
    {
      name: 'Presencia Web',
      demo: presenceDemo,
      rates: [
        {label: 'Implementación', amount: 3500},
        {label: 'Mensualidad', amount: 250}
      ]
    },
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

function offerContent(offer) {
  const rates = (offer.rates || []).map(rate =>
    `<div class="price-line"><span>${rate.label}</span><b>${money(rate.amount)}</b></div>`
  ).join('');
  const duration = offer.duration ? `<div class="price-note">Duración del servicio · ${offer.duration}</div>` : '';
  const installments = offer.installmentAmount ? `<div class="price-note">Pago en dos parcialidades de ${money(offer.installmentAmount)}.</div>` : '';
  const advertising = offer.advertisingExcluded ? '<div class="price-note">No incluye inversión publicitaria.</div>' : '';
  return `<h3 class="price-name">${offer.name}</h3>${offer.demo?.() || ''}${rates}${duration}${installments}${advertising}`;
}

export function pricingSection(service, href) {
  const offers = commercialTerms[service.slug];
  const visual = serviceVisuals[service.slug];
  const cards = offers.map(offer => {
    const details = `${offerContent(offer)}<a class="button" href="${href}">Solicitar cotización</a>`;
    const content = visual ? `<div class="price-card-copy">${details}</div>${visual()}` : details;
    return `<article class="price-card${visual ? ' price-card-illustrated' : ''}"${offer.id ? ` id="${offer.id}"` : ''}>${content}</article>`;
  }).join('');
  return `<section class="section" id="precios"><div class="wrap"><h2 class="section-title">${offers.every(offer => offer.quote) ? 'Solicita una cotización.' : 'Servicios e inversión.'}</h2><div class="price-grid" data-price-service="${service.slug}">${cards}</div></div></section>`;
}
