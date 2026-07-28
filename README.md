# Future Readiness — Mantra4Change

Campaign landing page for the Future Readiness initiative.

**Live:** https://sushantm4c.github.io/future-readiness/

Static HTML/CSS/JS. No build step, no dependencies, no framework. Open `index.html`
and it runs.

---

## Before you launch — 1 thing to change

Open `assets/js/data.js`, line 8:

```js
const SHARE_FORM_URL = 'https://forms.gle/REPLACE-WITH-YOUR-FORM-ID';
```

Replace it with the real Google Form link. That single constant drives the hero CTA,
the campaign button, the win screen and all 12 theme cards.

---

## Where everything lives

```
index.html                 all page markup
assets/css/style.css       brand tokens + every style
assets/js/data.js          ← all editable content (copy, themes, stories, links)
assets/js/main.js          nav, scroll reveals, counters, domain tabs
assets/js/game.js          the backpack sorting game
assets/img/                7 campaign illustrations + favicon
```

Almost everything you'd want to change is in **`data.js`**. It holds the five
domains, the twelve themes with their correct domain mapping, and the story cards.

---

## Brand

| Token | Hex | Used for |
|---|---|---|
| navy | `#273F7D` | primary, dark sections |
| sky | `#00B1FF` | accent, links, Awareness |
| green | `#38C68B` | Connectedness |
| orange | `#F59A3D` | Agency |
| yellow | `#FFCB37` | primary CTA, Well-being |
| pale | `#C1EBF4` | Mastery, muted text on dark |

**Headings:** Bricolage Grotesque (variable — weight, width and optical size axes are
all in use). **Body:** Inter. Both loaded from Google Fonts.

---

## The game

"Pack a future-ready backpack." Twelve campaign themes get sorted into the five
domains. The readiness meter fills as they land.

- Works by click-to-place, drag-and-drop, or keyboard
- A wrong guess is not punished — it surfaces that domain's definition instead
- Completing all twelve triggers the win panel and routes to the Google Form

To change which theme belongs where, edit the `domain` field in the `THEMES` array
in `data.js`. The slot counts recalculate themselves.

---

## Stories section

The three cards are placeholders, clearly labelled as such. Swap the `STORIES` array
in `data.js` for real submissions as they arrive. Add or remove entries freely — the
grid reflows.

---

## Accessibility

Skip link, visible keyboard focus, arrow-key navigation on the domain tabs,
`aria-live` on the game feedback, and `prefers-reduced-motion` honoured throughout
(animation and confetti both drop out).

---

## Moving it onto mantra4change.org

The main site is WordPress. When you're ready to move off Pages:

1. Update `og:url` and `og:image` in `index.html` to the final URL.
2. Hand `assets/` and the markup to whoever manages the theme, or drop the whole
   folder in and iframe it.

All asset paths are relative, so the folder works at any depth.

---

Built for Mantra4Change · Inspire · Enable · Transform
