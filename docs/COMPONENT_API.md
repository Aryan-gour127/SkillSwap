# Common UI Component API Reference

Detailed props and behavior reference for reusable primitives in [`src/components/common/`](../src/components/common/).

---

## 1. `Button` (`src/components/common/Button.jsx`)

| Prop | Type | Default | Values / Notes |
| :--- | :--- | :--- | :--- |
| `variant` | `string` | `'primary'` | `'primary'`, `'navy'`, `'secondary'`, `'outline'`, `'sun'`, `'ghost'`, `'danger'` |
| `size` | `string` | `'md'` | `'sm'`, `'md'`, `'lg'` |
| `icon` | `Component` | `null` | Lucide icon component |
| `iconPosition` | `string` | `'left'` | `'left'` \| `'right'` |
| `disabled` | `boolean` | `false` | Disables click and hover translation |
| `loading` | `boolean` | `false` | Replaces content with a spinner and disables button |
| `type` | `string` | `'button'` | HTML button type (`'button'`, `'submit'`, etc.) |
| `className` | `string` | `''` | Additional Tailwind utility classes |

---

## 2. `Badge` & `VerifiedBadge` (`src/components/common/Badge.jsx`)

### `Badge`
| Prop | Type | Default | Values / Notes |
| :--- | :--- | :--- | :--- |
| `variant` | `string` | `'default'` | `'default'`, `'coral'`, `'sun'`, `'navy'`, `'olive'`, `'outline'`, `'verified'` |
| `size` | `string` | `'md'` | `'sm'` \| `'md'` |
| `icon` | `Component` | `null` | Optional leading Lucide icon |

### `VerifiedBadge`
| Prop | Type | Default | Notes |
| :--- | :--- | :--- | :--- |
| `level` | `string` | `"Expert"` | Renders `<level> Verified` with `CheckCircle2` icon |
| `className` | `string` | `""` | Additional classes |

---

## 3. `Modal` (`src/components/common/Modal.jsx`)

| Prop | Type | Default | Notes |
| :--- | :--- | :--- | :--- |
| `isOpen` | `boolean` | — | Renders `null` when `false` |
| `onClose` | `function` | — | Invoked on backdrop click, `Escape` key, or close button |
| `title` | `string` | — | Header title |
| `subtitle` | `string` | — | Monospace subtitle below `title` |
| `maxWidth` | `string` | `'max-w-xl'` | Tailwind max-width container class |
| `showClose` | `boolean` | `true` | Toggles top-right `X` close button |

Locks `document.body.style.overflow = 'hidden'` while mounted and open, applies `role="dialog"` / `aria-modal="true"` with `aria-labelledby` (or fallback `aria-label`), and exposes an accessible close button (`aria-label="Close modal"`).

---

## 4. Feedback Primitives (`src/components/common/FeedbackComponents.jsx`)

- **`ProgressBar`**: `{ value = 50, max = 100, label = "", color = "bg-coral-500", showPercentage = true }` — clamps width to `[0%, 100%]`.
- **`RatingStars`**: `{ rating = 5.0, count = null, size = "sm", interactive = false, onRate = null }` — `size` accepts `"sm"`, `"md"`, `"lg"`. When `interactive` is `true`, clicking a star invokes `onRate(star)`.
- **`Toast`**: `{ toast, onClose }` — renders a persistent `role="region"` (`aria-live="polite"`) notification container at `fixed bottom-6 right-6 z-50` and displays `{ id, message, type }` (`'success'`, `'error'`, `'info'`) with a dismiss button wired to `dismissToast` in `AppContext`.

---

## 5. Match Indicators (`src/components/common/MatchScoreBadge.jsx`)

- **`MatchScoreBadge`**: `{ score = 85, size = "md", showLabel = true, className = "" }` — SVG circular ring (`sm: 44px`, `md: 64px`, `lg: 88px`). Color thresholds: `>= 90` coral, `>= 75` sun, `< 75` charcoal.
- **`MatchBreakdownBar`**: `{ label, value, max = 40, color = "bg-coral-500" }` — displays `value/max (pct%)`.

---

## 6. Editorial Graphic Accents (`src/components/common/GraphicAccents.jsx`)

- **`Starburst`**: `{ className, points = 12, fill = "currentColor" }` — dynamically builds a `points * 2` vertex SVG star path.
- **`Squiggle`**: `{ className, strokeWidth = 3 }` — hand-drawn Bezier squiggle SVG.
- **`DoodleLoop`**: `{ className }` — spiral loop SVG accent.
- **`ComicBadge`**: `{ text = "NEW", bg = "bg-sun-400", textColor = "text-charcoal-900", className = "" }` — tilted `-3deg` comic stamp.
- **`SkillSwapLogo`**: `{ size = "md", withText = true, className = "" }` — `sm`, `md`, `lg` monogram with optional wordmark.
- **`EditorialFrame`**: `{ children, className = "", header = null, footer = null }` — bordered container with optional header/footer strips.

---

## 7. State Views & Error Recovery (`StateViews.jsx`, `ErrorBoundary.jsx`)

- **`EmptyState`**: `{ icon = Compass, title, description, actionLabel = null, onAction = null }` — reusable empty-state card used in `DiscoverPage` and `ExchangeListPage`.
- **`ErrorState`**: `{ title, description, actionLabel = 'Reload Page', onAction = null }` — `role="alert"` error panel with retry CTA.
- **`ErrorBoundary`**: Class boundary wrapping `<Routes>` in [`src/App.jsx`](../src/App.jsx) that catches runtime render errors and renders `ErrorState` with a `Try Again` reset handler.
