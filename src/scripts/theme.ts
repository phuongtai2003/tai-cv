/** Color theme and light or dark mode. The choice is kept in this browser only. */
const root = document.documentElement;

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be blocked. The choice then lasts until the page is closed.
  }
}

/** Colors the browser's own bars like the page. */
function updateBrowserColor() {
  const color = getComputedStyle(document.body).backgroundColor;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
}

document.querySelectorAll<HTMLInputElement>('input[name="theme"]').forEach((input) => {
  const swatch = input.parentElement!.querySelector('m3e-shape')!;
  const draw = () => swatch.setAttribute('name', input.checked ? '9-sided-cookie' : 'circle');
  input.checked = input.value === (root.dataset.theme ?? 'lime-soda');
  draw();
  input.form?.addEventListener('change', draw);
  input.addEventListener('change', () => {
    root.dataset.theme = input.value;
    save('theme', input.value);
    updateBrowserColor();
  });
});

document.querySelectorAll<HTMLInputElement>('input[name="scheme"]').forEach((input) => {
  input.checked = input.value === (root.dataset.scheme ?? 'system');
  input.addEventListener('change', () => {
    root.dataset.scheme = input.value;
    save('scheme', input.value);
    updateBrowserColor();
  });
});

matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateBrowserColor);
updateBrowserColor();
