# Kokaya — studio website

Single-page site for **Kokaya**, a bespoke art outsourcing studio for hard surface and environment world building.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Preview locally

Open `index.html` in a browser, or run a tiny server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Files

| File | What it holds |
| --- | --- |
| `index.html` | All page content: hero, work, services, process, studio, contact |
| `styles.css` | All styling. Colours and fonts are CSS variables at the top |
| `script.js` | Mobile menu, work filters, lightbox, scroll reveal, contact form |
| `assets/` | Favicon (put your own images here too) |

## Swapping in your own art

All images are placeholders from [picsum.photos](https://picsum.photos).

1. Put your renders in `assets/work/` (e.g. `assets/work/drydock.jpg`).
2. In `index.html`, find the `<figure class="work">` blocks and change:
   - `src` to a web-sized image (≈1600px wide),
   - `data-full` to the large version shown in the lightbox,
   - `alt`, `.work__title` and `.work__tag`.
3. `data-cat` sets which filter a piece belongs to: `hard-surface`, `environment` or `concept`.
4. Layout helpers: add `work--wide` (2 columns) or `work--tall` (2 rows) to a figure.
5. The hero image is the inline `background-image` on `.hero__bg`; the studio photo is in the `#about` section.

## Things to update before launch

- Email address `hello@kokaya.studio` (in the contact link and the form's `data-email`).
- Social links in `.socials` (currently `#`).
- Stats in the Studio section and the "Currently booking" line in the hero.

## Contact form

The form opens the visitor's email app with the enquiry filled in, so it works without a server.
To receive submissions directly instead, point the form at a service such as Formspree
(`<form action="https://formspree.io/f/your-id" method="POST">`) and remove the submit handler in `script.js`.

## Deploy

Any static host works: GitHub Pages (Settings → Pages → deploy from branch, root), Netlify or Vercel.
