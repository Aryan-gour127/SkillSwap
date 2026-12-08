# CSS Utilities & Tailwind Theme Reference

Exact reference for [`src/index.css`](../src/index.css) custom rules and [`tailwind.config.js`](../tailwind.config.js) extensions.

---

## 1. Root CSS Variables (`src/index.css`)

```css
:root {
  --bg-cream: #FAF7F2;
  --text-navy: #121826;
  --coral-accent: #FF5733;
  --border-dark: #121826;
}
```

- `body` sets `background-color: #FAF7F2`, `color: #121826`, and `font-feature-settings: "cv02", "cv03", "cv04", "cv11"`.
- Custom `8px` scrollbars use `#F4EFEA` tracks (`border-left: 1px solid #121826`) and `#121826` thumbs turning `#FF5733` on hover.

---

## 2. Editorial Component Utility Classes (`@layer components`)

| Class | Styling & Behavior |
| :--- | :--- |
| `.editorial-border` | `border: 1.5px solid #121826` |
| `.editorial-border-b` / `.editorial-border-r` | `1.5px solid #121826` bottom/right dividers |
| `.editorial-card` | White card, `1.5px` border, `4px 4px` shadow; lifts `(-2px, -2px)` to `6px 6px` on hover |
| `.editorial-card-interactive` | `3px 3px` shadow; lifts to `5px 5px` on hover and depresses to `(1px, 1px)` on `:active` |
| `.editorial-card-coral` | `#FF5733` background, white text, `4px 4px` charcoal shadow |
| `.editorial-card-navy` | `#121826` background, `#FAF7F2` text, `4px 4px` coral shadow |
| `.editorial-tag` | Uppercase `JetBrains Mono` (`0.75rem`), `#FAF7F2` surface, `1px` dark border |
| `.editorial-btn` | `1.5px` border, `3px 3px` shadow, hover lift & active press |

---

## 3. Tailwind Extensions (`tailwind.config.js`)

- **Custom `borderWidth`**: `'3': '3px'` (`border-3`).
- **Custom `boxShadow`**: `editorial`, `editorial-sm`, `editorial-lg`, `editorial-coral`, `editorial-white`.
- **Print Styles (`@media print` in `src/index.css`)**:
  - Forces white background and black ink on `body`.
  - Hides `nav`, `footer`, `.no-print`, `button`, and `.ai-assistant-btn`.
  - Strips box-shadow on `.passport-print-container`, applying a `2px solid #000000` border at `100%` width.
