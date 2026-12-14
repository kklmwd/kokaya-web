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
| `work.js` | **The image list: hero image and slider projects** |
| `script.js` | Builds the slider from `work.js`; arrows and keyboard control |
| `assets/` | Favicon (put your own images here too) |

## Changing the images (no coding needed)

All images live in `assets/work/` and are listed in **`work.js`**. You can do this right on github.com:

1. Open the `assets/work` folder → **Add file → Upload files** → drop your images → **Commit changes**.
2. Open `work.js` → click the ✏️ pencil → change `HERO` or add/edit/remove a line in `WORK` (file name, title, category) → **Commit changes**.
3. Order in `WORK` is the order in the slider. Images around 1600px wide (hero 1920px) load fast.

## Before launch

Replace `hello@kokaya.studio` and the social links (currently `#`).

## Deploy

Any static host works: GitHub Pages (Settings → Pages → deploy from branch, root), Netlify or Vercel.
