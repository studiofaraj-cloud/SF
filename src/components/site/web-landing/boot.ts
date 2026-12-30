export const LANDING_ID = 'web-landing';

/**
 * Turns the landing's motion on before the first paint, so nothing flashes.
 * If the page's JavaScript never arrives, everything is shown after 5s.
 */
export const MOTION_BOOT = `(function(){var p=document.getElementById('${LANDING_ID}');if(!p||matchMedia('(prefers-reduced-motion:reduce)').matches)return;p.setAttribute('data-m','');setTimeout(function(){if(!p.hasAttribute('data-ready'))p.removeAttribute('data-m')},5000)})()`;

export const WHATSAPP_TEXT = 'Ciao, vorrei parlare di un sito web.';
