# Shree Luxmi Bakers & Sweets - Website

Plain HTML, CSS and JavaScript. No build step.

## Preview
- Quick: unzip, then double-click `index.html`.
- Local server: in this folder run `python -m http.server 8000` (on Windows, `py -m http.server 8000`), then open http://localhost:8000
- On your phone (same Wi-Fi as the PC): open `http://YOUR-PC-IP:8000` (find the IP with `ipconfig`).

## Publish on GitHub Pages
1. Create a new repository (keep it separate from other projects).
2. Upload the *contents* of this folder, so `index.html` is at the top level.
3. Settings > Pages > Deploy from a branch > `main` / `(root)` > Save.

## Edit content
Everything common is in `assets/js/content.js`: contact numbers, social links, outlets, products, hampers, collections and main homepage text.
Page headings and paragraphs on inner pages are in the `.html` files.

Sample products in `content.js` must be checked against what you actually sell.

## Photographs
Put them in `assets/images/` with these exact lowercase names, as real WebP files
(convert PNG/JPG at https://squoosh.app; aim for under 300 KB each).
A placeholder shows until the file exists.

| File | Ratio |
|---|---|
| hero-patisserie-desktop.webp | 16:9 |
| hero-patisserie-mobile.webp | 4:5 |
| collection-sweets.webp, collection-cakes.webp, collection-bakery.webp, collection-gifting.webp | 4:5 |
| brand-story.webp | 4:5 |
| gifting-editorial.webp | 16:9 |
| hamper-festive.webp, hamper-wedding.webp, hamper-corporate.webp | 4:5 |
| product-featured-01.webp, -02, -03 | 1:1 |
| outlet-interior.webp | 3:2 |
| gallery-01.webp to gallery-04.webp | 4:5 |
| contact-editorial.webp | 4:5 |

`gifting-editorial.webp` is also shown in a 4:5 arch on the homepage, so keep its subject in the centre.
The products are matched as: 01 Kaju Katli, 02 Celebration Cake, 03 Assorted Pastries.
For other products, set their `image` field in `content.js`.

## Notes
- The website has no server: forms prepare a message that the visitor sends through WhatsApp or email.
- Fonts load from Google Fonts.
