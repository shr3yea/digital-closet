# My Digital Closet

A small static web app for uploading clothing images, building an outfit from slots (top, bottom, shoes, accessory), and previewing a layered avatar in **The Fitting Room**.

## How to run

No build step or dependencies are required. Open `index.html` in a browser, or serve the folder with any static file server (for example `npx serve .` from this directory) if you prefer not to use the `file://` protocol.

## Features

- **Upload** — Pick an image and category (top, bottom, shoes, accessory, or other), then add it to the closet grid.
- **Closet grid** — All uploaded items appear as thumbnails with a category badge.
- **My Outfit** — Click an item to select it, then click an empty slot to assign it. Click a filled slot to clear it. Slots support keyboard activation (Enter / Space).
- **The Fitting Room** — Body type dropdown (Petite, Average, Tall, Curvy), height slider (150–180 cm), and a stacked avatar: base image plus empty layer images (`#avatar-top`, `#avatar-bottom`, `#avatar-shoes`, `#avatar-accessory`) positioned over the base for future try-on logic.

## Project layout

| File | Role |
|------|------|
| `index.html` | Structure and content |
| `styles.css` | Layout, theme, fitting-room avatar stacking |
| `script.js` | Uploads, grid cards, outfit slots, height label sync |
| `fonts/Wenstormy-Italic.ttf` | Optional display font (see `@font-face` in `styles.css`) |

## Customization ideas

- Replace the default `#avatar-base` image `src` in `index.html` with your own base model asset.
- In JavaScript, mirror outfit slot images onto the fitting-room layer elements by setting each layer `img`’s `src` to match the corresponding slot.

## Browser notes

Uploaded images use object URLs in memory; refreshing the page clears the closet until you add persistence (for example `localStorage` or a backend).
