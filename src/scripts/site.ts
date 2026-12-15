// Behaviour shared by every page: sticky header, mobile menu, back-to-top,
// scroll reveals and parallax. Page-specific scripts live on the page.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Header state + back to top */
const header = document.querySelector('[data-header]');
const toTop = document.querySelector('[data-to-top]');
const onScroll = () => {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 40);
  toTop?.classList.toggle('is-visible', y > 700);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

/* Mobile menu */
const toggle = document.querySelector('[data-menu-toggle]');
const mnav = document.getElementById('mnav');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
  if (mnav) mnav.hidden = open;
  document.body.classList.toggle('menu-open', !open);
});

/* Scroll reveals */
const reveals = document.querySelectorAll('.reveal');
if (reduce || !('IntersectionObserver' in window)) reveals.forEach((el) => el.classList.add('is-in'));
else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));
}

/* Parallax satellites */
const para = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
const paraBg = [...document.querySelectorAll<HTMLElement>('[data-parallax-bg]')];
if (!reduce && (para.length || paraBg.length)) {
  let ticking = false;
  const run = () => {
    const vh = window.innerHeight;
    para.forEach((el) => {
      const r = el.getBoundingClientRect();
      const off = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax || '0');
      el.style.setProperty('--py', `${off.toFixed(1)}px`);
    });
    paraBg.forEach((el) => {
      const r = el.parentElement!.getBoundingClientRect();
      el.style.transform = `translate3d(0, ${(r.top * -0.15).toFixed(1)}px, 0) scale(1.15)`;
    });
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
  run();
}
