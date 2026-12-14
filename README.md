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
| `index.html` | All page content: hero, project slider, contact |
| `styles.css` | All styling. Colours and fonts are CSS variables at the top |
| `script.js` | Project slider arrows and keyboard control |
| `assets/` | Favicon (put your own images here too) |

## Swapping in your own art

All images are placeholders from [picsum.photos](https://picsum.photos).

1. Put your renders in `assets/work/` (e.g. `assets/work/drydock.jpg`, about 1600×1000).
2. In `index.html`, each project is a `<figure class="slide">`. Change its `src`, `alt` and the two caption spans (title and category). Add or remove figures freely.
3. The hero image is the `background-image` on the `.hero` section.

## Before launch

Replace `hello@kokaya.studio` and the social links (currently `#`).

## Deploy

Any static host works: GitHub Pages (Settings → Pages → deploy from branch, root), Netlify or Vercel.
