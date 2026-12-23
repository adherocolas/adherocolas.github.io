/* =========================================================
   RASTREAMENTO DE ANÚNCIOS: Pixel da Meta e Google Ads
   Preencha os IDs abaixo. Enquanto estiverem vazios, nada é carregado.
   ========================================================= */
const META_PIXEL_ID = '1538596121667584';        // ex.: '123456789012345' (Gerenciador de Eventos da Meta)
const GOOGLE_ADS_ID = '';        // ex.: 'AW-123456789' (Google Ads > Metas > Conversões)
const GOOGLE_ADS_LABEL_WHATSAPP = ''; // rótulo da conversão "Clique no WhatsApp", ex.: 'AbCdEfGhIjKlMn'

/* ---------- Pixel da Meta ---------- */
if (META_PIXEL_ID) {
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');
}

/* ---------- Google Ads (gtag.js) ---------- */
if (GOOGLE_ADS_ID) {
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GOOGLE_ADS_ID);
}

/* ---------- Eventos de contato ----------
   WhatsApp → Meta "Contact" + conversão do Google Ads
   E-mail   → Meta "Contact"
   Instagram→ Meta evento personalizado "CliqueInstagram"
   (os botões que só abrem o painel do WhatsApp não contam; conta o clique que leva ao WhatsApp) */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || a.hasAttribute('data-wa-toggle')) return;
  const href = a.getAttribute('href');
  const local = (a.dataset.track || a.getAttribute('aria-label') || a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60);

  if (href.includes('wa.me/')) {
    if (window.fbq) fbq('track', 'Contact', { content_name: 'WhatsApp', content_category: local });
    if (window.gtag && GOOGLE_ADS_ID && GOOGLE_ADS_LABEL_WHATSAPP) {
      gtag('event', 'conversion', { send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_LABEL_WHATSAPP}` });
    }
  } else if (href.startsWith('mailto:')) {
    if (window.fbq) fbq('track', 'Contact', { content_name: 'E-mail', content_category: local });
  } else if (href.includes('instagram.com/')) {
    if (window.fbq) fbq('trackCustom', 'CliqueInstagram', { content_category: local });
  }
}, { capture: true });
