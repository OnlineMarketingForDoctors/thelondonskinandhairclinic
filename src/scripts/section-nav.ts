// Sticky section nav (Conditions, Treatments and condition pages): highlights
// the pill for the section being read. Sections carry data-cgroup and pills
// carry data-cnav-link with the section id. The current section is the last
// one whose top has scrolled past the sticky bar.
const links = new Map([...document.querySelectorAll<HTMLAnchorElement>('[data-cnav-link]')].map((a) => [a.dataset.cnavLink, a]));
const groups = [...document.querySelectorAll<HTMLElement>('[data-cgroup]')];
if (groups.length && links.size) {
  let current = '';
  const update = () => {
    // just below the sticky bar, wherever the header puts it
    const bar = document.querySelector<HTMLElement>('.cnav');
    const line = (bar ? bar.getBoundingClientRect().bottom : 140) + 30;
    let id = '';
    for (const g of groups) if (g.getBoundingClientRect().top <= line) id = g.id;
    // at the very bottom of the page, the last section is the current one
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) id = groups[groups.length - 1].id;
    if (id === current) return;
    current = id;
    links.forEach((a, key) => {
      const on = key === id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      // keep the active pill in view on phones, where the bar scrolls sideways
      if (on && a.parentElement?.parentElement) {
        const ul = a.parentElement.parentElement;
        if (ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
      }
    });
  };
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
}
