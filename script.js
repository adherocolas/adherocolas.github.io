/* =========================================================
   CONFIGURAÇÃO: coloque aqui o WhatsApp da Adhero
   Formato: 55 + DDD + número, só dígitos. Ex.: '5521987654321'
   Enquanto estiver vazio, os botões abrem um e-mail.
   ========================================================= */
const WHATSAPP = '5521980532299'; // Vagner · (21) 98053-2299
const EMAIL = 'contato@adherocolas.com.br';

/* Monta os links de contato a partir do atributo data-wa (mensagem pronta) */
document.querySelectorAll('[data-wa]').forEach((el) => {
  const msg = el.getAttribute('data-wa') || '';
  if (WHATSAPP) {
    el.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    el.target = '_blank';
    el.rel = 'noopener';
  } else {
    el.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Contato pelo site Adhero')}&body=${encodeURIComponent(msg)}`;
  }
});

/* "Voltar ao topo": rola até a abertura (hero) */
document.querySelectorAll('a[href="#topo"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#topo');
  });
});

/* WhatsApp flutuante: abre/fecha o painel de conversa */
const waWidget = document.getElementById('wa-widget');
if (waWidget) {
  const fab = waWidget.querySelector('.wa-fab');
  const bubble = waWidget.querySelector('.wa-bubble');
  const contact = waWidget.querySelector('.wa-contact');
  const setOpen = (open) => {
    waWidget.classList.toggle('is-open', open);
    fab.setAttribute('aria-expanded', String(open));
    fab.setAttribute('aria-label', open ? 'Fechar conversa' : 'Fale com o Vagner pelo WhatsApp');
    if (open) contact.focus({ preventScroll: true });
  };
  waWidget.querySelectorAll('[data-wa-toggle]').forEach((el) => {
    el.removeAttribute('target');
    el.addEventListener('click', (e) => {
      e.preventDefault();
      setOpen(!waWidget.classList.contains('is-open'));
    });
  });
  contact.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && waWidget.classList.contains('is-open')) { setOpen(false); fab.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (waWidget.classList.contains('is-open') && !waWidget.contains(e.target)) setOpen(false);
  });
  /* esconde o balão "Posso te ajudar?" quando o rodapé aparece, para não cobrir os links */
  const footBottom = document.querySelector('.footer__bottom');
  if (footBottom && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => bubble.classList.toggle('is-hidden', en.isIntersecting)).observe(footBottom);
  }
}

/* Sombra no header ao rolar */
const header = document.querySelector('.header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* Animação suave de entrada dos blocos */
const revealTargets = document.querySelectorAll('.card, .step, .aud, .faq details, .stat, .spec__table, .apply__media');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach((el) => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  revealTargets.forEach((el) => io.observe(el));
}

/* Ano no rodapé */
document.getElementById('ano').textContent = new Date().getFullYear();
