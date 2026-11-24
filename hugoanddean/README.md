# Hugo & Dean — portfolio site

A static rebuild of hugoanddean.com (previously on Wix). No framework, no build tools beyond Node.

- `index.html` — home: the column of project stills.
- `<slug>/index.html` — one page per project (generated).
- `projects.json` — **all content**: project order, titles, home thumbnails, Vimeo IDs, images, text.
- `assets/` — stylesheet, a tiny scroll-reveal script, and all images (downloaded from the old site).

## Editing
1. Change `projects.json` (reorder projects, add a block, swap a Vimeo ID…).
2. Run `node build.js` to regenerate the HTML.

Block types inside a project: `video` (`vimeo`, `ratio`, `autoplay`), `text` (`html`, `size`: small|large),
`columns` (side-by-side image/video columns), and for the TLT page `feature`, `stills`, `poster`.
Add `"theme": "dark"` to a project for the black page style.

## Hosting
Any static host works (GitHub Pages, Netlify, Vercel, Cloudflare Pages): publish this folder as-is.
Videos stream from Vimeo, as before.
