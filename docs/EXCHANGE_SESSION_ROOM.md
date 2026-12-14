# Exchange Hub & Interactive Session Room Guide

Detailed walkthrough of [`ExchangeListPage.jsx`](../src/pages/Exchanges/ExchangeListPage.jsx) (`/exchanges`) and [`ExchangeDetailPage.jsx`](../src/pages/Exchanges/ExchangeDetailPage.jsx) (`/exchange/:id`).

---

## 1. Exchange Management Hub (`/exchanges`)

- **Header Banner**: Displays lifetime completed swaps (`currentUser.completedExchanges`) and a `Start an Exchange ⚡` button launching [`NewExchangeModal`](../src/components/exchange/NewExchangeModal.jsx).
- **Status Filter Tabs (`activeTab`)**:
  - `All Exchanges` (`all`)
  - `In Progress` (`active`) — filters `status === 'In Progress'`
  - `Scheduled` (`scheduled`) — filters `status === 'Scheduled'`
  - `Proposals` (`requested`) — filters `status === 'Requested'`
  - `Completed` (`completed`) — filters `status === 'Completed'`
- Each tab displays live counts computed via `filterCounts` and renders matching [`ExchangeCard`](../src/components/cards/ExchangeCard.jsx) items (or an empty-state prompt linking to `/matches`).

---

## 2. Interactive Session Room (`/exchange/:id`)

`ExchangeDetailPage` resolves `:id` from `exchanges` (defaulting to `exchanges[0]`) and provides:

### Session Controls & Simulated Video Arena
- **Launch / Leave Video Room (`handleToggleCall`)**: Toggles `inCall` state and dispatches a toast (`Joined live WebRTC room with <partnerName>!` / `Left video session room.`).
- When active, renders a dark (`bg-charcoal-950`) simulated WebRTC session arena with live status indicator (`LIVE SESSION (ENCRYPTED PEER WEBRTC)`), elapsed timer (`00:14:32`), peer screen/mic card, and current user camera/mic card.
- **Complete & Claim 10 CR**: Visible whenever `exchange.status !== 'Completed'`, opening [`CompleteExchangeModal`](../src/components/exchange/CompleteExchangeModal.jsx).

### Specs & Collaborative Scratchpad
- **Left Panel (`lg:col-span-5`)**: Displays exchange model (`exchange.type`), `duration`, `scheduledDate`, `+10 Skill Credits` reward, `You Teach` vs `You Learn` skill cards, and an `Open Chat Thread` link to `/messages`.
- **Right Panel (`lg:col-span-7`)**: Editable `Shared Session Scratchpad` textarea auto-saved to `localStorage` under `skillswap_notes_<exchange.id>` and an `Export Notes to Markdown` button (`handleExportMarkdown`) using [`downloadTextFile`](../src/utils/exporters.js) to download `skillswap-notes-<exchange.id>.md`.
