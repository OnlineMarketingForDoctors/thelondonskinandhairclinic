// Sticky section nav on the Conditions and Treatments pages: highlights the
// pill for the section that is on screen. Sections carry data-cgroup and
// pills carry data-cnav-link with the section id.
/* Highlight the area in the sticky nav that is currently on screen */
const links = new Map([...document.querySelectorAll<HTMLAnchorElement>('[data-cnav-link]')].map((a) => [a.dataset.cnavLink, a]));
const groups = [...document.querySelectorAll<HTMLElement>('[data-cgroup]')];
if ('IntersectionObserver' in window && groups.length) {
  const visible = new Map<string, number>();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
    let best = '';
    let max = 0;
    visible.forEach((r, id) => { if (r > max) { max = r; best = id; } });
    links.forEach((a, id) => {
      const on = id === best;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      // keep the active pill in view on phones, where the bar scrolls sideways
      if (on && a.parentElement?.parentElement) {
        const ul = a.parentElement.parentElement;
        if (ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
      }
    });
  }, { rootMargin: '-140px 0px -45% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] });
  groups.forEach((g) => io.observe(g));
}
