// Reviews carousel: a slow, continuous loop. The review list is rendered twice
// so the track can wrap seamlessly. It pauses on hover, keyboard focus, an open
// review, a touch drag, or when it is off screen. Arrows nudge it one card.
// Used on the homepage and on condition pages (src/components/ReviewsStrip.astro).
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const car = document.querySelector<HTMLElement>('[data-carousel]');
const track = document.querySelector<HTMLElement>('[data-car-track]');
const bar = document.querySelector<HTMLElement>('[data-car-bar]');
if (car && track) {
  const cards = [...track.children] as HTMLElement[];
  const half = cards.length / 2;
  const SPEED = 30; // pixels per second
  const paused = new Set<string>();
  let offset = 0;
  let loopW = 0;
  let last = 0;
  let tween: { from: number; to: number; t0: number } | null = null;

  const measure = () => { loopW = cards[half].offsetLeft - cards[0].offsetLeft; };
  const cardStep = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const render = () => {
    if (loopW) offset = ((offset % loopW) + loopW) % loopW;
    track.style.transform = `translate3d(${(-offset).toFixed(2)}px,0,0)`;
    if (bar && loopW) bar.style.width = `${Math.max(3, (offset / loopW) * 100)}%`;
  };
  const tick = (t: number) => {
    const dt = last ? Math.min(64, t - last) : 0;
    last = t;
    if (tween) {
      const p = Math.min(1, (t - tween.t0) / 650);
      offset = tween.from + (tween.to - tween.from) * (1 - Math.pow(1 - p, 3));
      if (p >= 1) tween = null;
    } else if (!reduce && paused.size === 0) {
      offset += (SPEED * dt) / 1000;
    }
    render();
    requestAnimationFrame(tick);
  };
  const nudge = (dir: number) => { tween = { from: offset, to: offset + dir * cardStep(), t0: performance.now() }; };
  const hold = (why: string, on: boolean) => { if (on) paused.add(why); else paused.delete(why); };

  document.querySelector('[data-car-next]')?.addEventListener('click', () => nudge(1));
  document.querySelector('[data-car-prev]')?.addEventListener('click', () => nudge(-1));
  car.addEventListener('mouseenter', () => hold('hover', true));
  car.addEventListener('mouseleave', () => hold('hover', false));
  car.addEventListener('focusin', () => hold('focus', true));
  car.addEventListener('focusout', () => hold('focus', false));
  document.addEventListener('visibilitychange', () => hold('hidden', document.hidden));
  new IntersectionObserver(([e]) => hold('offscreen', !e.isIntersecting)).observe(car);

  // touch: drag sideways to scroll the reviews; vertical swipes still scroll the page
  let sx = 0, sy = 0, so = 0, dragging = false;
  car.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; so = offset; dragging = false; hold('touch', true); }, { passive: true });
  car.addEventListener('touchmove', (e) => {
    const dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
    if (!dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) dragging = true;
    if (dragging) { tween = null; offset = so - dx; }
  }, { passive: true });
  car.addEventListener('touchend', () => hold('touch', false));
  car.addEventListener('touchcancel', () => hold('touch', false));

  // read more: expanding a review pauses the loop until it is closed again
  cards.forEach((c) => {
    const text = c.querySelector<HTMLElement>('[data-clamp]');
    const btn = c.querySelector<HTMLButtonElement>('[data-more]');
    if (!text || !btn) return;
    // keep the button's space reserved so collapsed cards stay the same height
    const check = () => { btn.classList.toggle('is-hidden', !(text.scrollHeight > text.clientHeight + 4 || c.classList.contains('is-open'))); };
    btn.addEventListener('click', () => {
      const open = c.classList.toggle('is-open');
      btn.textContent = open ? 'Show less' : 'Read more';
      btn.setAttribute('aria-expanded', String(open));
      hold('open', !!track.querySelector('.rcard.is-open'));
    });
    btn.setAttribute('aria-expanded', 'false');
    requestAnimationFrame(check);
    window.addEventListener('resize', check);
  });

  window.addEventListener('resize', measure);
  measure();
  requestAnimationFrame(tick);
}
