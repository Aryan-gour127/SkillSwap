# Discovery Marketplace & Filtering Reference

The Discover marketplace ([`DiscoverPage.jsx`](../src/pages/Discover/DiscoverPage.jsx)) enables students to browse and filter peers across campuses using [`UserCard.jsx`](../src/components/cards/UserCard.jsx).

---

## 1. Search & Filter Pipeline (`filteredUsers`)

`DiscoverPage` excludes `currentUser` (`user.id === currentUser.id`) and applies memoized (`useMemo`) filtering across four controls:

1. **Keyword Search (`searchQuery`)**: Matches `name`, `college`, `department`, `skillsOffered[].name`, and `skillsWanted[].name`. Also reads and syncs the `?skill=<name>` URL query parameter via `useSearchParams()` so links from [`GlobalSearchModal`](../src/components/common/GlobalSearchModal.jsx) pre-filter the marketplace.
2. **Category Strip (`selectedCategory`)**: Uses the 12 entries from `ALL_SKILL_CATEGORIES`:
   - `All Categories`, `Technology`, `Design`, `Creative`, `Engineering`, `Business`, `Career`, `Music`, `Marketing`, `Languages`, `Academic`, `Other`.
   - Matches if any offered or wanted skill belongs to the selected category.
3. **Minimum Reputation (`minRating`)**: Filters by `0` (All), `4.5` (`★ 4.5+ Verified Reputation`), or `4.8` (`★ 4.8+ Top Mentor Rating`).
4. **Campus Network (`collegeFilter`)**: Matches substring against `user.college` for `all`, `IIT`, `DTU`, `NID`, `BITS`, `SRCC`, and `Xavier`.

When active filters return zero peers, an empty-state panel prompts the user to reset filters via the inline `Reset Filters` button (which also clears `?skill=` from the URL).

---

## 2. `UserCard` Component (`src/components/cards/UserCard.jsx`)

Each peer card displays:
- **Header Strip**: College name and `★ <reputation>` badge.
- **Identity**: Avatar with verified check overlay (`verificationStatus === "verified"`), link to `/profile/:username`, department, year, and bio snippet (`line-clamp-2`).
- **Skills Preview**: Up to 3 `skillsOffered` chips (with proficiency `%` and `+N more` overflow pill) plus up to 2 `skillsWanted` chips.
- **Actions**: `Profile` link and `Exchange ⚡` button opening [`NewExchangeModal`](../src/components/exchange/NewExchangeModal.jsx) pre-populated with `targetUser.skillsOffered[0]?.name`.
