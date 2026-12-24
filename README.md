# tai-cv

The CV of Nguyen Phuong Tai as a website in Material 3 Expressive style: <https://phuongtai2003.github.io/tai-cv/>

Built with [Astro](https://astro.build) and [m3e](https://github.com/matraic/m3e). It has four color themes, a light and a dark mode, and a layout for phones, tablets and desktops.

## Run it

Needs Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

`npm run build` checks the types and writes the site to `dist/`. Every push to `main` publishes it to GitHub Pages.

## Change the CV

- **Text:** edit `src/data/cv.ts`.
- **PDF:** replace `public/Nguyen-Phuong-Tai-CV.pdf`. Keep the file name.
- **Colors:** edit `src/styles/themes.css`.

## Credits

- Colors and shape stickers come from [Motif](https://github.com/phuongtai2003/motif-android-app).
- Icons are [Material Symbols](https://github.com/google/material-design-icons), under the Apache License 2.0.
- The font is [Google Sans Flex](https://github.com/google/fonts/tree/main/ofl/googlesansflex), under the SIL Open Font License 1.1.
