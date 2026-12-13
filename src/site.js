// Keep anchor offsets and sticky contents clear of the header at any text size.
const masthead = document.querySelector('.masthead');
if (masthead) {
  const updateHeaderHeight = () => document.documentElement.style.setProperty('--header-height', `${masthead.getBoundingClientRect().height}px`);
  updateHeaderHeight();
  new ResizeObserver(updateHeaderHeight).observe(masthead);
}

const track = document.querySelector('.article-track');
const controls = document.querySelector('.carousel-controls');
if (track && controls) {
  const cards = [...track.children];
  const previous = controls.querySelector('[data-previous]');
  const next = controls.querySelector('[data-next]');
  const status = controls.querySelector('.carousel-status');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const startOf = card => card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
  const current = () => cards.reduce((best, card, i) => Math.abs(startOf(card) - track.scrollLeft) < Math.abs(startOf(cards[best]) - track.scrollLeft) ? i : best, 0);
  function update() {
    const bounds = track.getBoundingClientRect();
    const visible = cards.map((card, i) => ({rect: card.getBoundingClientRect(), i})).filter(({rect}) => Math.min(bounds.right, rect.right) - Math.max(bounds.left, rect.left) > rect.width / 2);
    if (visible.length) {
      const first = visible[0].i + 1, last = visible.at(-1).i + 1;
      const label = `${first === last ? first : `${first}–${last}`} of ${cards.length}`;
      if (status.textContent !== label) status.textContent = label;
    }
    previous.setAttribute('aria-disabled', String(track.scrollLeft <= 2));
    next.setAttribute('aria-disabled', String(track.scrollLeft >= track.scrollWidth - track.clientWidth - 2));
  }
  function go(index) {
    track.scrollTo({left: startOf(cards[Math.max(0, Math.min(cards.length - 1, index))]), behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  }
  previous.addEventListener('click', () => { if (previous.getAttribute('aria-disabled') !== 'true') go(current() - 1); });
  next.addEventListener('click', () => { if (next.getAttribute('aria-disabled') !== 'true') go(current() + 1); });
  track.addEventListener('keydown', event => {
    if (event.target !== track) return;
    const index = current();
    const targets = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: cards.length - 1};
    if (!(event.key in targets)) return;
    event.preventDefault(); go(targets[event.key]);
  });
  let timer;
  track.addEventListener('scroll', () => { clearTimeout(timer); timer = setTimeout(update, 100); }, {passive: true});
  new ResizeObserver(update).observe(track);
  controls.hidden = false;
  update();
}

// Keep keyboard navigation at the selected section after an in-page link.
window.addEventListener('hashchange', () => {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!target) return;
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({preventScroll: true});
});
