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

let waiting = false;
addEventListener(
  'scroll',
  () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      update();
    });
  },
  { passive: true },
);

const wide = matchMedia('(min-width: 1200px)');
const setRailMode = () => rail?.setAttribute('mode', wide.matches ? 'expanded' : 'compact');
wide.addEventListener('change', setRailMode);
setRailMode();
update();
