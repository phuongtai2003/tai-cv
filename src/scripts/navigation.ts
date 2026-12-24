/** Marks the section in view in the navigation bar and the navigation rail. */
const items = document.querySelectorAll<HTMLElement & { selected: boolean }>('m3e-nav-item[data-section]');
const rail = document.querySelector('m3e-nav-rail');
const sections = [...new Set([...items].map((item) => item.dataset.section!))]
  .map((id) => document.getElementById(id))
  .filter((section) => section !== null);

function select(id: string) {
  items.forEach((item) => {
    item.selected = item.dataset.section === id;
  });
}

function update() {
  const line = innerHeight * 0.4;
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const current = atEnd
    ? sections.at(-1)
    : sections.findLast((section) => section.getBoundingClientRect().top <= line);
  select((current ?? sections[0]).id);
}

/**
 * True while the page scrolls to a link that was clicked. The sections on the way are not marked
 * then, because each one would light up for a moment.
 */
let jumping = false;
let jumpEnd = 0;

/** Ends the jump once the page has not scrolled for a moment. */
function waitForJumpEnd() {
  clearTimeout(jumpEnd);
  jumpEnd = window.setTimeout(() => (jumping = false), 200);
}

document.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  const link = (event.target as Element).closest('[href^="#"]');
  const id = link?.getAttribute('href')?.slice(1);
  if (!id || !sections.some((section) => section.id === id)) return;
  jumping = true;
  select(id);
  waitForJumpEnd();
});

// Someone who scrolls during a jump takes over, so the marking follows the page again.
for (const type of ['wheel', 'touchmove', 'keydown']) {
  addEventListener(type, () => (jumping = false), { passive: true });
}

let waiting = false;
addEventListener(
  'scroll',
  () => {
    if (jumping) return waitForJumpEnd();
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      if (!jumping) update();
    });
  },
  { passive: true },
);

const wide = matchMedia('(min-width: 1200px)');
const setRailMode = () => rail?.setAttribute('mode', wide.matches ? 'expanded' : 'compact');
wide.addEventListener('change', setRailMode);
setRailMode();
update();
