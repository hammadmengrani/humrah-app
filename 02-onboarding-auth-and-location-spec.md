# Task 02: Humrah Auth Completion, Onboarding & Location Flow

## Objective
Build the next 5 frontend screens (no backend required yet — use local state, mock validation, and clean Expo Router navigation) continuing from `Login` (`/(auth)/login`):
1. **OTP Verification** (`/(auth)/otp`)
2. **Referral Code** (`/(auth)/referral`)
3. **Profile Details — "Help us know you better"** (`/(auth)/profile`)
4. **Location Permission / Hub Check — "What's your location?"** (`/(auth)/location`)
5. **Add Address Details** (`/(auth)/address`) → navigates to `/(app)/home`

> **Mandatory Standards:** Follow [`rules.md`](./rules.md) and [`AGENTS.md`](./AGENTS.md).
> - Route files in `src/app/` must stay thin orchestrators.
> - Reusable primitives live in `src/components/ui/`; feature screens & hooks live in `src/features/auth/` and `src/features/location/`.
> - Use `theme` tokens from `src/constants/theme.ts`.
> - Verify with `npx tsc --noEmit` and `npx expo lint`.

---

## Navigation Flow (Frontend Mock)
1. `/(auth)/login` (`submitPhone`) → `router.push({ pathname: '/(auth)/otp', params: { phone: '+92 ' + phoneNumber } })`
2. `/(auth)/otp` (entering 4 digits or tapping verify) → `router.replace('/(auth)/referral')`
3. `/(auth)/referral` (`Continue` or `Skip for now`) → `router.replace('/(auth)/profile')`
4. `/(auth)/profile` (`Confirm details` with valid First name) → `router.replace('/(auth)/location')`
5. `/(auth)/location`:
   - `"Use current location"` → `router.push('/(auth)/address')` (with prefilled mock/current area summary)
   - `"Enter location manually"` → `router.push('/(auth)/address')`
6. `/(auth)/address` (`Save address`) → `router.replace('/(app)/home')`

---

## Screen Specifications

### 1. OTP Verification (`src/app/(auth)/otp.tsx`)
- **Header (`ScreenHeader`):** Back arrow `←` + title `"OTP verification"`.
- **Body:**
  - Centered heading: `"Enter the OTP sent to"` + bold formatted phone number from route params.
  - **4-digit OTP Input (`OtpInput`):** 4 individual rounded boxes (`borderRadius: 12`, active box highlighted with `theme.colors.primary`). Auto-advances on input, supports backspace, and auto-submits when all 4 digits are filled (any 4 digits succeed in mock mode).
  - **Resend Timer:** `"Resend SMS in 45s"` countdown; turns into tappable green `"Resend SMS"` at `0s` and resets timer.

### 2. Referral Code (`src/app/(auth)/referral.tsx`)
- **Top Visual:** Friendly clapping/celebration emblem (clean green-accented badge/emoji/illustration).
- **Heading:** `"Enter referral code"`
- **Subtitle:** `"It's optional, you can skip this"`
- **Input (`TextField`):** Placeholder `"Enter referral code"`, optional uppercase formatting.
- **Actions (Bottom):**
  - Primary green button (`Button`): `"Continue"`
  - Secondary text button: `"Skip for now"` (green text)

### 3. Profile Details (`src/app/(auth)/profile.tsx`)
- **Heading:** `"Help us "` + `<Text style={{ color: theme.colors.primary }}>know you</Text>` + `" better"`
- **Form Fields (`TextField`):**
  - `"First name"` (required; green focus border)
  - `"Last name (optional)"`
  - `"Email (optional)"` (`keyboardType="email-address"`, `autoCapitalize="none"`)
- **Primary CTA (`Button`):** `"Confirm details"` — disabled until `firstName.trim().length > 0`.

### 4. Location Permission / Hub Check (`src/app/(auth)/location.tsx`)
- **Heading:** `"What's your location?"`
- **Subtitle:** `"We need your location to show you our serviceable hubs."`
- **Center Illustration:**
  - Load `assets/images/location-hubs.png` (`resizeMode="contain"`).
  - If the image file is not yet added, render a clean isometric/hub placeholder card so the app compiles and renders cleanly without crashing.
- **Actions (Bottom):**
  - Primary green button (`Button`): `"Use current location"` (with location/crosshair icon).
  - Secondary green text link: `"Enter location manually"`.

### 5. Add Address Details (`src/app/(auth)/address.tsx`)
- **Header (`ScreenHeader`):** Back arrow `←` + title `"Add address details"`.
- **Section 1 — `"Your address"`:**
  - `TextField`: `"Flat/House No.*"` (required)
  - `TextField`: `"Enter complete address*"` (required) + helper caption: `"Example: House 12, Street 4, DHA Phase 5"`
  - `TextField`: `"Street (recommended)"`
  - Selected Area / Landmark summary card with `"Change"` action.
  - `"Save address as"` pill selector: `Home`, `Parents`, `Other` (selected pill gets green border + soft green background).
- **Section 2 — `"Receiver details"`:**
  - Helper text: `"Our professional will reach out to the receiver on this number"`
  - Toggle pills: `"For myself"` / `"For someone else"`
  - If `"For someone else"` is selected, show optional `"Receiver name"` and `"Receiver phone"` inputs.
- **Sticky Bottom CTA (`Button`):** `"Save address"` — disabled until `flatOrHouseNo` and `completeAddress` are filled.
