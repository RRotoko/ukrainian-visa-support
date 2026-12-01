# Ukrainian Visa Support — HTML prototype

Static prototype of the Figma design "Ukrainian Visa Support – WEB" (4 desktop frames, 1440 px).
No build step and no dependencies: plain HTML, one CSS file, one small JS file.

**Live:** https://rrotoko.github.io/ukrainian-visa-support/ (GitHub Pages, hidden from search engines with `noindex`)

## Open it locally

Double-click `index.html`, or serve the folder from the repo root (fonts and photos load the same either way):

```powershell
python -m http.server 5531
```

Then open http://localhost:5531.

## Pages

| File | Figma frame |
|---|---|
| `index.html` | Home |
| `about.html` | About Us |
| `services.html` | Service |
| `contact.html` | Contact Us |

## What follows the design exactly

Colours, fonts, font sizes, line heights, the 1140 px content grid and the vertical spacing are
taken from the SVG export of the Figma file and checked against the PNG export at 1440 px.

Fonts (Google Fonts): Abhaya Libre ExtraBold, Anton, Abril Fatface, Inter, Inter Tight.
Abhaya Libre, Anton and Abril Fatface have no Cyrillic, so Figma drew Cyrillic headings with a
fallback font. The prototype does the same on purpose with Noto Sans, which matches the PNG.

## What was added or changed (not in the design)

- **Photos** for every empty slot (`assets/photos/`, sources and licences in `assets/photos/CREDITS.md`).
  Two photos in the Figma file were Envato preview images with watermarks; they are not used.
- **Responsive layout** for tablet and phone (the design has desktop frames only), with a burger menu below 900 px.
- **Interactions:** accordions, form validation with a thank-you message (no backend yet),
  hover states, active menu item, scroll reveal, video placeholder button.
- **Texts I wrote** because the design shows only headings: "Наші цінності" and the answers to
  FAQ questions 2–4. Please check them with the client.
- **Testimonial avatars** are initials, not stock faces: the reviews must come from real clients.
- Muted text on dark backgrounds is slightly lighter than in the design (#7A8794 instead of #5C6C7B)
  so it passes WCAG AA contrast.
- A little more space above "Відгуки наших клієнтів" (in the design the heading touches the dark block).

## Still placeholder

Phone number, social links, "Умови та положення" / "Політика конфіденційності" pages, the testimonial
video, the reviews themselves, and form sending (needs a backend or a form service).
