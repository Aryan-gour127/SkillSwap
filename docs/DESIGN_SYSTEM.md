# Editorial Design System & Component Library

SkillSwap uses an editorial, magazine-inspired visual language pairing warm cream surfaces, deep charcoal ink, coral-orange accents, crisp dark borders, and tactile offset shadows.

---

## 1. Color Palette (`tailwind.config.js`)

| Token Group | Shades / Hex Values | Usage |
| :--- | :--- | :--- |
| **`cream`** | `50: #FDFBF7`, `100: #FAF7F2`, `200: #F4EFEA`, `300: #EBE3DA`, `400: #DFD5C8`, `500: #C8BCAC` | Primary page background (`#FAF7F2`), soft surfaces, scrollbar tracks |
| **`charcoal`** | `950: #0B0F19`, `900: #121826`, `850: #161F30`, `800: #1E2738`, `700: #2D3748`, `600: #4A5568`, `500: #718096` | Primary ink (`#121826`), dark banners, borders, and offset shadows |
| **`coral`** | `400: #FF7A59`, `500: #FF5733`, `600: #E04826`, `700: #C2381A` | Primary brand accent, CTAs, active indicators, match highlights |
| **`sun`** | `400: #FCD34D`, `500: #F59E0B`, `600: #D97706` | Credit wallet highlights, comic badges, secondary match scores |
| **`olive`** | `500: #4E6E5D`, `600: #3D5849` | Community & proximity accents |
| **`sand`** | `#EFE9DF` | Neutral editorial surfaces |

---

## 2. Typography (`index.html` & `tailwind.config.js`)

Loaded via Google Fonts in `index.html`:
- **`font-display`** (`Space Grotesk`, `Plus Jakarta Sans`): Bold, tight-leading section titles and hero headlines.
- **`font-sans`** (`Plus Jakarta Sans`, `Inter`): Clean UI copy and card descriptions.
- **`font-mono`** (`JetBrains Mono`): Micro-labels, college tags, credit counters, match percentages, and keyboard hints (`⌘K`).
- **`font-serif`** (`Newsreader`): Italicized editorial pull-quotes and manifesto statements.

---

## 3. Editorial Shadows & Utility Classes (`src/index.css`)

Custom Tailwind shadows and `@layer components` utilities:
- `shadow-editorial`: `4px 4px 0px 0px #121826`
- `shadow-editorial-sm`: `2px 2px 0px 0px #121826`
- `shadow-editorial-lg`: `6px 6px 0px 0px #121826`
- `shadow-editorial-coral`: `4px 4px 0px 0px #FF5733`
- `.editorial-card`, `.editorial-card-interactive`, `.editorial-card-coral`, `.editorial-card-navy`, `.editorial-tag`, `.editorial-btn`

---

## 4. Reusable Component Catalog (`src/components/`)

### Common Primitives (`src/components/common/`)
- **`Button.jsx`**: Supports `primary`, `navy`, `secondary`, `outline`, `sun`, `ghost`, `danger` variants; `sm`, `md`, `lg` sizes; loading spinner and left/right icon slots.
- **`Badge.jsx`**: `Badge` (`default`, `coral`, `sun`, `navy`, `olive`, `outline`, `verified`) and `VerifiedBadge`.
- **`GraphicAccents.jsx`**: Brand logo (`SkillSwapLogo`), SVG `Starburst`, `Squiggle`, `DoodleLoop`, `ComicBadge`, and `EditorialFrame`.
- **`MatchScoreBadge.jsx`**: `MatchScoreBadge` (SVG circular progress ring) and `MatchBreakdownBar`.
- **`Modal.jsx`**: Accessible framed modal with `Escape` key handler and body scroll lock.
- **`FeedbackComponents.jsx`**: `ProgressBar`, interactive `RatingStars`, and `Toast`.
- **`StateViews.jsx`**: Reusable `EmptyState` and `ErrorState` editorial panels.
- **`ErrorBoundary.jsx`**: Route-level error boundary rendering `ErrorState`.
- **`GlobalSearchModal.jsx`**: `Cmd/Ctrl + K` global search across students, skills taxonomy, circles, and services.

### Navigation (`src/components/navigation/`)
- **`Navbar.jsx`**: Campus status top bar, desktop links (`Discover`, `AI Matches`, `Exchanges`, `Community`, `Services`, `Passport`), `⌘K` search button, credit pill, notification drawer, demo persona switcher, `Escape` dismissal, and `aria-label`/`aria-expanded` attributes.
- **`MobileNav.jsx`**: Fixed 6-tab bottom bar for mobile/tablet (`Home`, `Discover`, `Matches`, `Exchanges`, `Messages`, `Profile`) with active exchange count badge.
- **`Footer.jsx`**: Editorial manifesto, platform links, and campus newsletter dispatch input.

### Domain Cards & Modals
- **`cards/`**: `MatchCard`, `UserCard`, `ExchangeCard`, `ServiceCard`, `CommunityCard`
- **`exchange/`**: `NewExchangeModal`, `CompleteExchangeModal`
- **`ai/`**: `AIAssistantModal` (floating `Ask SkillSwap AI` assistant backed by `aiAdvisorService.js`, with `Escape` key dismissal and dialog ARIA attributes)
