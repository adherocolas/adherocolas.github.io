/* =========================================================
   CONFIGURAÇÃO: coloque aqui o WhatsApp da Adhero
   Formato: 55 + DDD + número, só dígitos. Ex.: '5521987654321'
   Enquanto estiver vazio, os botões abrem um e-mail.
   ========================================================= */
const WHATSAPP = '5521980532299'; // Vagner · (21) 98053-2299
const EMAIL = 'adhero.colas@gmail.com';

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
