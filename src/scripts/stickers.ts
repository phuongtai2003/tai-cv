/** Letters of the intro start as circles, settle into their shape, and change shape on hover and tap. */
const extraShapes = ['ghost-ish', 'heart', 'puffy', 'gem', '12-sided-cookie', '8-leaf-clover', 'pixel-circle', 'fan'];
const stickers = document.querySelectorAll<HTMLElement>('m3e-shape[data-shape]');

stickers.forEach((sticker, index) => {
  const { shape, morph } = sticker.dataset;
  if (!shape) return;
  let taps = index * 3;

  setTimeout(() => sticker.setAttribute('name', shape), 250 + index * 120);
  sticker.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse' && morph) sticker.setAttribute('name', morph);
  });
  sticker.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') sticker.setAttribute('name', shape);
  });
  sticker.addEventListener('click', () => {
    sticker.setAttribute('name', extraShapes[taps++ % extraShapes.length]);
  });
});
