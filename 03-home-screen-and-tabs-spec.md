# Task 03: Humrah Home Screen & Bottom Tab Navigation

## Objective
Build the main **Home Screen** and **Bottom Tab Navigation** inside the authenticated app group (`src/app/(app)/`) using Expo Router Tabs, following the layout in the reference screenshots (adapted for **Humrah** in Pakistan — using `Rs.` pricing and Pakistani home-service categories).

> **Mandatory Standards:** Follow [`rules.md`](./rules.md) and [`AGENTS.md`](./AGENTS.md).
> - Keep route files in `src/app/` thin (orchestrators only).
> - Put reusable UI in `src/components/ui/` and Home/Tabs components, data, and hooks in `src/features/home/`.
> - Use `theme` tokens from `src/constants/theme.ts`.
> - Verify with `npx tsc --noEmit` and `npx expo lint`.

---

## 1. Bottom Tab Navigation (`src/app/(app)/_layout.tsx`)
Replace the single stack in `src/app/(app)/_layout.tsx` with **Expo Router `<Tabs>`** (3 tabs, clean white tab bar, subtle top border, active tint `theme.colors.primary` `#16A34A`, inactive tint `#6B7280`):
1. **Home** (`home.tsx`) — Home icon + label `"Home"`
2. **Bookings** (`bookings.tsx`) — Calendar/List icon + label `"Bookings"` (clean placeholder screen for now)
3. **Money** (`money.tsx`) — Wallet icon + label `"Money"` (clean placeholder screen for now)

*(Keep `headerShown: false` on `<Tabs>` so the Home screen renders its own custom location header.)*

---

## 2. Home Screen Layout (`src/app/(app)/home.tsx` → `src/features/home/components/HomeScreen.tsx`)

### A. Top Hero & Sticky Location Header (`HomeHeader.tsx`)
- **Top Bar** (respecting `useSafeAreaInsets().top`, overlaid cleanly on the hero or sticky on scroll):
  - **Left:** Tappable address selector (`"DHA Phase 5 ▾"`) + 1-line truncated street subtitle (`"House 12, Street 4, DHA Phase 5..."`). Tapping opens/navigates to address selection.
  - **Right:** Two circular icon buttons — **Rewards/Gift** pill & **Profile** avatar button.
- **Hero Illustration Banner:**
  - Full-width warm illustrated banner of Pakistani home helpers in a bright modern living room/kitchen (if image asset is not added yet, render a warm emerald-and-amber gradient banner placeholder).
- **2 Overlapping Quick-Action Cards** (floating over the bottom edge of the hero banner):
  1. **`"Get Instant Service"`** — White card, rounded corners (`16`), soft shadow, green lightning icon (`⚡`).
  2. **`"Schedule for Later"`** — White card, rounded corners (`16`), soft shadow, small pill chip `"Today, 12:00 PM"`, green calendar icon (`📅`).

### B. Featured Packs Carousel (`FeaturedPacksSection.tsx`)
- **Section Header:** Centered decorative title `"✦ Home & Deep Clean Packs ✦"` + subtitle `"Get your home spotless & celebration-ready!"`
- **Horizontal `FlatList` / `ScrollView`** of pack cards (`width ~ 170`):
  - Top `"NEW"` red pill badge (`#EF4444`).
  - Service photo (or clean placeholder) with overlapping `"ADD"` button (mint/white pill with green border).
  - Price: e.g. `"Rs. 999"` (bold)
  - Duration: `"⏱ 1.5 hours"`
  - Title: e.g. `"Complete Home Help"`, `"Express Kitchen & Living Cleanup"`

### C. All House Help Services 3-Column Grid (`ServicesGridSection.tsx`)
- **Section Header:** `"All house help services"` + subtitle `"Schedule & book for later"`
- **3-Column Grid** (`flexDirection: 'row'`, `flexWrap: 'wrap'` or `FlatList` `numColumns={3}`):
  - Each card (`ServiceCard.tsx`) displays:
    - Top rating pill: `"★ 4.9 (12k)"`
    - Square rounded service image (or clean tinted placeholder) + circular `+` add button at bottom-right
    - Service title (2 lines max):
      - `"Hourly Service"`
      - `"Packing or Unpacking"`
      - `"Bathroom Cleaning"`
      - `"Dusting & Wiping"`
      - `"Sweeping & Mopping"`
      - `"Utensils & Kitchen"`
    - Price row: `"Rs. 450"` (bold) + strikethrough `"Rs. 700"` (muted)

---

## 3. Suggested File Structure
```text
mobile/src/
├── app/(app)/
│   ├── _layout.tsx           # Expo Router <Tabs> (Home, Bookings, Money)
│   ├── home.tsx              # Orchestrator for HomeScreen
│   ├── bookings.tsx          # Placeholder Bookings tab
│   └── money.tsx             # Placeholder Money/Wallet tab
└── features/home/
    ├── components/
    │   ├── HomeScreen.tsx
    │   ├── HomeHeader.tsx
    │   ├── QuickActionCards.tsx
    │   ├── FeaturedPacksSection.tsx
    │   ├── ServicesGridSection.tsx
    │   └── ServiceCard.tsx
    ├── data/
    │   └── mockServices.ts   # Typed mock packs & services list (PKR pricing)
    └── types.ts
```
