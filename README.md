# Youssef Barakat portfolio site

Static site: one HTML page, one stylesheet, one small script block, no frameworks, no fonts to download, no trackers.

```
index.html                    the page
style.css                     all styles
assets/portrait.jpg|webp      his photo (720×960, 3:4)
assets/Youssef_Barakat_CV.pdf his CV, wired to the Download CV buttons
```

Open `index.html` in a browser to see it. Nothing needs building.

## What to change, and where

**Text** is all in `index.html`, in the section it belongs to. Sections are marked with
`<!-- ============ NAME ============ -->` comments.

**The three case studies** are `<article class="case">` blocks. Each has three
`case-cell` divs: Problem, What I built, What changed. Keep that shape; it is what
makes them read as work rather than as a list of skills.

**Photo.** Replace `assets/portrait.jpg` (and `portrait.webp`) with a new studio shot at
3:4. The frame does not crop faces; `object-position: 50% 12%` keeps the head in view if
a replacement is wider.

**A real screenshot for a case.** Case 2 uses a YouTube thumbnail as proof. Cases 1 and 3
have no public screenshot because the systems are internal. To add one, put the image in
`assets/` and drop this into the case's `<aside class="case-side">`:

```html
<figure class="shot"><img src="assets/mismar-dashboard.png" alt="Pricing dashboard" width="1200" height="750" loading="lazy"><figcaption>Pricing view, numbers blurred.</figcaption></figure>
```

`.shot` needs no new CSS if the image is 16:10 or wider; it inherits the card width.

**CV.** `assets/Youssef_Barakat_CV.pdf` is the two-page CV from the old site. Replace the
file, keep the name, and every CV button keeps working.

## Deploying (not done yet)

The site is not deployed and the old GitHub Pages site is untouched. When the design is
approved, publishing means replacing the files in the `youssef_barakat` repository
(`https://github.com/ybarkat-dotcom/youssef_barakat`): `index.html`, `style.css`, `assets/`.
Keep `CNAME`/settings as they are. Nothing else on that repository needs to change.

## Performance and behaviour

- First load: about 70 KB (HTML + CSS + WebP portrait), no webfonts, no blocking requests.
- The YouTube thumbnail is lazy-loaded, so it costs nothing until the reader reaches it.
- The moving background is two CSS layers animated on `transform` only (no layout, no
  repaint). It pauses when the tab is hidden, and is switched off entirely for
  `prefers-reduced-motion`, `saveData`, or a device reporting two cores or fewer.
- Sections fade in on scroll through `IntersectionObserver`; with no JS, or if the
  observer never fires, everything is visible (there is a 2-second fallback).
- No horizontal scroll down to 320 px.

## Where the facts came from

Everything on the page is from his own material: the previous portfolio's `content.js`
(roles, dates, certifications, awards, links), his CV PDF, and the YouTube lecture he
cites in his own job applications (`youtu.be/YVEsYPGCaOM`). Nothing was rounded up and no
employer, client, testimonial or metric was invented. The 2,500+ students figure is the
one he settled on for public use.

## The one colour

The accent is a single line in `style.css` (line 17):

    --accent:#1a3fd0;   /* deep blue | green #0f7a4e | warm orange #c2410c */

Everything that uses it derives from it: the hover shade, the chip tint and the
light in the moving background. It appears in five places only — the available
dot, the numbers in the hero and the stats band, the primary button, the case
numbers, and the background light. Every other element is paper, ink or grey.
