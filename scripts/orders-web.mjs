import { pricingSection } from './commercial.mjs';

export const ordersWeb = {
  slug: 'pedidos-web',
  name: 'Pedidos Web',
  intro: 'Publica tu menú, permite que tus clientes armen su carrito y recibe el resumen de cada pedido por WhatsApp.',
  faq: [
    ['¿Cómo recibo los pedidos?', 'Tu cliente elige los productos y cantidades, revisa el resumen y lo envía a tu negocio por WhatsApp.'],
    ['¿Qué inversión requiere?', 'La implementación y la mensualidad se muestran por separado en la sección de inversión.']
  ]
};

const photo = (priority = '') => `<img src="/assets/demos/tacos.webp" width="310" height="310" alt="Tacos del menú de Gorditacos" ${priority || 'loading="lazy"'} decoding="async">`;

export function ordersWebCard() {
  return `<a class="service-main service-showcase orders-web-card" href="/servicios/pedidos-web/">
    <div class="service-top"><span class="service-num">Pedidos Web</span><span class="service-icon" aria-hidden="true">↗</span></div>
    <h3>Del menú al pedido por WhatsApp.</h3>
    <p>Tus clientes eligen productos, revisan su carrito y te envían el pedido.</p>
    <div class="service-preview orders-card-preview motion-canvas" data-motion aria-hidden="true">
      <div class="orders-card-screen">
        <div class="orders-card-bar"><strong>Gorditacos</strong><span class="orders-card-count">Carrito · <b>2</b><i>0</i><i>1</i></span></div>
        <div class="orders-card-menu">
          ${photo()}
          <div class="orders-card-items">
            <strong>Menú</strong>
            <span>Deshebrada <b>× 1</b></span>
            <span>Chicharrón rojo <b>× 1</b></span>
          </div>
        </div>
        <span class="orders-card-send">Enviar pedido por WhatsApp<svg class="orders-card-pointer" viewBox="0 0 24 28" width="22" height="26"><path d="M3 2v21l6-5 4 8 4-2-4-8 8-1z" fill="white" stroke="#282e64" stroke-width="2" stroke-linejoin="round"/></svg></span>
        <div class="orders-card-chat">
          <div class="orders-chat-header">WhatsApp <strong>Gorditacos</strong></div>
          <div class="orders-chat-message">¡Hola! Quiero hacer este pedido:<br>1 de deshebrada<br>1 de chicharrón rojo <span>✓✓</span></div>
        </div>
      </div>
    </div>
    <span class="text-link">Conocer Pedidos Web</span>
  </a>`;
}

export function ordersWebPage(breadcrumbs, href) {
  return `<section class="presence-hero orders-hero"><div class="wrap">
    ${breadcrumbs}
    <div class="presence-opening">
      <div class="presence-copy">
        <p class="eyebrow">Pedidos Web</p>
        <h1>Tu menú en línea. <em>Tus pedidos en WhatsApp.</em></h1>
        <p>${ordersWeb.intro}</p>
        <a class="button" href="#precios">Ver demo e inversión</a>
      </div>
      <figure class="orders-hero-photo">
        ${photo('fetchpriority="high"')}
        <figcaption>Gorditacos · Ejemplo de menú</figcaption>
      </figure>
    </div>
  </div></section>
  <section class="section orders-workflow"><div class="wrap">
    <h2 class="section-title">Así llega un pedido</h2>
    <ol class="presence-benefit-grid">
      <li class="presence-benefit"><h3>Consulta el menú</h3><p>Tu cliente ve los productos y decide qué pedir desde su celular.</p></li>
      <li class="presence-benefit"><h3>Arma su carrito</h3><p>Agrega productos, elige las cantidades y revisa el resumen.</p></li>
      <li class="presence-benefit"><h3>Envía el pedido</h3><p>El resumen llega por WhatsApp para que puedas atenderlo.</p></li>
    </ol>
  </div></section>
  ${pricingSection(ordersWeb, href)}`;
}
