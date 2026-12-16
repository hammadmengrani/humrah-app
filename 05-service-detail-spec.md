# Task 05: Dynamic Service Detail Screen

## Objective
Build a dynamic, reusable **Service Detail** screen that displays full transparency for every home service (and featured pack) in the Humrah catalogue, matching the reference layout: a full-bleed hero image, service title, PKR pricing with strikethrough original price, rating summary, a prominent `BOOK` CTA button, an editorial overview section, and an `Includes` checklist.

This task is frontend-only using typed mock catalogue data. Do not connect a backend API. Follow [`rules.md`](./rules.md) and [`AGENTS.md`](./AGENTS.md) strictly.

---

## Current App Context
- Expo SDK 58, React Native, TypeScript, and Expo Router are used.
- Routes live under `src/app/`; route files must remain thin orchestrators with zero raw UI/styling clutter.
- Feature UI, types, and catalogue data live under `src/features/home/`.
- Design tokens live in `src/constants/theme.ts`; never scatter magic hex codes across components.
- Currently, `HomeScreen` renders `FeaturedPacksSection` and `ServicesGridSection` (`ServiceCard`), where tapping the `+` button toggles local `addedIds`, while tapping the card body itself does not yet open a detail view.
- Booking flow routes already exist under `src/app/(app)/(booking)/`:
  - `instant-service.tsx`
  - `booking-details.tsx`

---

## Navigation

```text
Home (ServiceCard / FeaturedPack press)
  -> /(app)/(booking)/service-detail?serviceId=<id>
  -> (Press BOOK) -> /(app)/(booking)/instant-service?mode=instant&serviceId=<id>
```

- Place the route inside the existing `(booking)` stack (`src/app/(app)/(booking)/service-detail.tsx`) so the bottom tab bar stays hidden automatically and native headers remain hidden (`headerShown: false`).
- Tapping a `ServiceCard` (outside its `+` add button) or a `FeaturedPack` card navigates to `/(app)/(booking)/service-detail` with `serviceId` (and optional `kind: 'service' | 'pack'`).
- Pressing the floating back button calls `router.back()`.
- Pressing `BOOK` navigates to `/(app)/(booking)/instant-service` with `mode: 'instant'` and `serviceId` preselected (and optionally `booking-details` if booking a fixed pack).
- If an invalid or missing `serviceId` is passed, render a clean fallback state with a `Go Back` action rather than crashing.

---

## Visual Layout & Sections (Matching Reference)

### 1. Full-Bleed Hero Image + Floating Back Button
- Top edge-to-edge hero image (`width: '100%'`, responsive height using `useWindowDimensions()` or aspect ratio, e.g., ~36–42% of screen height, `resizeMode="cover"`).
- No solid navigation bar above the image; the photo extends cleanly to the top edge under a light/translucent status bar.
- Render a floating circular back button positioned using `useSafeAreaInsets().top + theme.spacing.sm` so it never collides with notches or status bars.
- Back button must have `accessibilityRole="button"` and `accessibilityLabel="Go back"`.

### 2. Service Summary & `BOOK` Row
- White surface (`theme.colors.surface`) with horizontal padding (`theme.spacing.lg`) and vertical spacing (`theme.spacing.lg`).
- Two-column flex row (`alignItems: 'flex-start'`, `justifyContent: 'space-between'`):
  - **Left Column (`flex: 1`, `paddingRight: theme.spacing.md`)**:
    - **Title**: Large bold heading (`theme.typography.heroTitle` or `screenTitle`, `theme.colors.textPrimary`), wrapping cleanly up to 2 lines (e.g., `Bathroom Cleaning`).
    - **Price Row**: Current price in bold (`Rs. 600`, `theme.colors.textPrimary`) followed inline by the strikethrough original price (`Rs. 850`, `theme.colors.textSecondary`, `textDecorationLine: 'line-through'`). Format currency with `toLocaleString('en-PK')`.
    - **Rating Row**: Star icon (`Ionicons` `star`, `theme.colors.ratingStar` or centralized star token in `theme.ts`) + rating text (`4.9 (9k ratings)`, `theme.colors.textSecondary`, `theme.typography.caption`).
  - **Right Column**:
    - **`BOOK` Button**: Outlined soft-green button matching the reference (`backgroundColor: theme.colors.primarySoft`, `borderColor: theme.colors.primary`, `borderWidth: 1`, `borderRadius: theme.radius.sm` or `md`, horizontal padding `theme.spacing.xl`, vertical padding `theme.spacing.sm`).
    - Label: `BOOK` in bold uppercase (`theme.colors.primaryDark` / `theme.colors.primary`, `theme.typography.button` or `14`–`15px` `700`).
    - Provide accessible label: `Book <service.title>`.

### 3. Section Divider
- Full-width (or horizontally inset) hairline divider (`height: StyleSheet.hairlineWidth`, `backgroundColor: theme.colors.border`) separating the header summary from the description.

### 4. Editorial Overview Section
- **Headline**: Bold subheading (e.g., `"A Deeper, More Hygienic Clean"`, `fontSize: 16–18`, `fontWeight: '700'`, `theme.colors.textPrimary`).
- **Description**: Multi-line paragraph (`theme.typography.body`, `theme.colors.textSecondary` or `textPrimary` with comfortable `lineHeight: 22`) explaining the service standards, tools, and hygiene benefits.

### 5. `Includes` Checklist Section
- **Section Heading**: `Includes` (`fontSize: 17–18`, `fontWeight: '700'`, `theme.colors.textPrimary`).
- **Checklist Items**: Dynamic list rendered from `service.includes: string[]`:
  - Left: Solid green circular checkmark icon (`Ionicons` `checkmark-circle`, `size: 20–22`, `color: theme.colors.primary`).
  - Right (`flex: 1`): Multi-line descriptive text (`theme.typography.body`, `theme.colors.textPrimary`, `lineHeight: 20`).
  - Consistent vertical gap (`theme.spacing.md`) between items.
- Bottom safe-area padding (`useSafeAreaInsets().bottom + theme.spacing.xl`) inside the `ScrollView` so the last checklist item is never clipped on gesture-bar devices.

---

## Data Model & Catalogue Updates

Extend `HomeService` (and optionally `FeaturedPack`) in `src/features/home/types.ts` with rich detail fields so **every** service in `src/features/home/data/mockServices.ts` renders its own tailored content without hardcoding anything in UI components:

```ts
export interface ServiceDetailContent {
  tagline: string;      // e.g. "A Deeper, More Hygienic Clean"
  description: string;  // Detailed overview paragraph
  includes: string[];   // 3–5 bullet points for the Includes checklist
}

export interface HomeService {
  id: string;
  title: string;
  rating: string;
  price: number;
  originalPrice: number;
  image: ImageSourcePropType;
  detail: ServiceDetailContent;
}
```

Populate `detail` for all 6 services in `mockServices.ts`:
1. `hourly-service` — Hourly Service
2. `packing-unpacking` — Packing or Unpacking
3. `bathroom-cleaning` — Bathroom Cleaning
4. `dusting-wiping` — Dusting & Wiping
5. `sweeping-mopping` — Sweeping & Mopping
6. `utensils-kitchen` — Utensils & Kitchen

*(Optional: add `detail` to `FeaturedPack` as well so tapping featured packs also opens the detail view seamlessly.)*

---

## Architecture & `rules.md` Compliance

1. **Thin Route Orchestrator (`src/app/(app)/(booking)/service-detail.tsx`)**:
   - Reads `serviceId` (and optional `kind`) via `useLocalSearchParams<{ serviceId?: string; kind?: string }>()`.
   - Looks up the item via a typed selector/helper (e.g., `getServiceDetailById(serviceId)` in `src/features/home/data/mockServices.ts`).
   - Passes data and navigation callbacks (`onBack`, `onBook`) to `ServiceDetailScreen`.
   - Contains **no** `StyleSheet`, layout JSX, or business logic.

2. **Props-Driven Presentational Components (`src/features/home/components/`)**:
   - `ServiceDetailScreen.tsx`: Scrollable screen composition assembling the hero, summary/BOOK row, divider, overview, and `Includes` list. Accepts `service`, `onBack`, `onBook`, and optional `style?: StyleProp<ViewStyle>`.
   - `ServiceIncludesList.tsx` (or `ChecklistRow` in `src/components/ui/`): Reusable checklist component taking `title: string`, `items: string[]`, and `style?: StyleProp<ViewStyle>`.
   - All components must extend appropriate React Native prop interfaces (`ViewProps`, `PressableProps`, etc.), avoid `any`, and accept optional `style` overrides.
   - Update `ServiceCard.tsx` (and `ServicesGridSection.tsx` / `HomeScreen.tsx`) to accept an `onPress?: (serviceId: string) => void` callback on the card container while keeping the `+` button independent (`onAdd`).

3. **Theme Tokens (`src/constants/theme.ts`)**:
   - Reuse `colors.primary`, `colors.primarySoft`, `colors.primaryDark`, `colors.surface`, `colors.textPrimary`, `colors.textSecondary`, `colors.border`, `spacing`, `radius`, and `typography`.
   - Add a semantic `ratingStar: '#E5A100'` token in `theme.ts` if not already present so no hex literal is hardcoded in components.

4. **React 19 & Safe Area**:
   - Do not use `React.forwardRef`; pass `ref` as a standard prop if needed.
   - Use `useSafeAreaInsets()` from `react-native-safe-area-context` for the floating back button and scroll bottom padding.
   - Use flex layouts and `useWindowDimensions()` instead of fixed pixel widths so the layout adapts cleanly across small Android phones and large iOS devices.

---

## Suggested Files

```text
src/constants/theme.ts                              # Add semantic ratingStar token if missing
src/features/home/types.ts                          # Add ServiceDetailContent interface
src/features/home/data/mockServices.ts              # Add detail copy + includes for every service + lookup helper
src/features/home/components/ServiceIncludesList.tsx # Reusable checklist component
src/features/home/components/ServiceDetailScreen.tsx # Presentational detail screen
src/features/home/components/ServiceCard.tsx         # Add onPress prop for navigating to detail
src/features/home/components/ServicesGridSection.tsx # Pass onServicePress through to ServiceCard
src/features/home/components/HomeScreen.tsx          # Wire navigation to /(app)/(booking)/service-detail
src/app/(app)/(booking)/service-detail.tsx          # Thin Expo Router orchestrator
```

---

## Out of Scope
- Backend API integration or dynamic CMS fetching.
- User reviews list, photo gallery carousel, or FAQ accordions (keep the screen clean and faithful to the reference screenshot).
- Payment or checkout processing.

---

## Verification
From the `mobile/` directory, run:

```bash
npx tsc --noEmit
npx expo lint
```

Also verify manually that:
- Tapping any service card on the Home screen opens `service-detail` with that service's photo, title, PKR price, original strikethrough price, rating, tagline, description, and `Includes` checklist.
- Tapping the `+` button on `ServiceCard` still toggles `addedIds` without accidentally navigating.
- The floating back button respects the top safe area and returns to the Home screen.
- Tapping `BOOK` navigates to `/(app)/(booking)/instant-service` with `mode=instant` and the selected `serviceId`.
- All components follow [`rules.md`](./rules.md) with zero hardcoded hex colors or route-level UI clutter.
