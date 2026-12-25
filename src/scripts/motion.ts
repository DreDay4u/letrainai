// One motion system for the whole site: the reading-progress bar, scroll-linked
// drawings ([data-scrub]) and a quiet rise for blocks below the first screen.
// Everything is visible without this script and when motion is reduced.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

const bar = document.querySelector<HTMLElement>('[data-progress]');
const scrubs = [...document.querySelectorAll<HTMLElement>('[data-scrub]')];

let queued = false;
const draw = () => {
  queued = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  if (bar) bar.style.scale = `${max > 0 ? clamp(scrollY / max) : 0} 1`;

  for (const el of scrubs) {
    const box = el.getBoundingClientRect();
    const pin = el.querySelector<HTMLElement>('[data-pin]');
    const pinned = !!pin && getComputedStyle(pin).position === 'sticky';
    // Pinned: progress through the held scroll distance. Otherwise: through the viewport.
    const p = calm
      ? 1
      : pinned
        ? clamp((80 - box.top) / (box.height - pin.offsetHeight) / 0.85)
        : clamp((innerHeight * 0.8 - box.top) / (box.height * 0.9));
    el.style.setProperty('--p', p.toFixed(4));
    for (const step of el.querySelectorAll<HTMLElement>('[data-at]')) {
      step.toggleAttribute('data-on', p >= Number(step.dataset.at) - 0.001);
    }
  }
};
const queue = () => {
  if (!queued) {
    queued = true;
    requestAnimationFrame(draw);
  }
};
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
draw();

if (!calm && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('rv-in');
        seen.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  const blocks = document.querySelectorAll<HTMLElement>('main section:not([data-scrub]) > *, main [data-stagger] > *');
  for (const el of blocks) {
    // Never hide what is already on screen, and leave staggered groups to their items.
    if (el.hasAttribute('data-stagger') || el.getBoundingClientRect().top < innerHeight) continue;
    if (el.parentElement?.hasAttribute('data-stagger')) {
      el.style.setProperty('--i', String([...el.parentElement.children].indexOf(el)));
    }
    el.classList.add('rv');
    seen.observe(el);
  }
}
