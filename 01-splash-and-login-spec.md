# Task 01: Humrah Splash Screen & Welcome / Login Screen

## Objective
Build the initial onboarding and authentication entry flow for the **Humrah** mobile app (Expo / React Native + TypeScript + Expo Router):
1. **Splash Screen** — Clean minimalist brand splash displaying the **Humrah** wordmark.
2. **Welcome / Login Screen** — Branded hero header with `"Skip login"`, a 2-row service helper photo collage, and a phone-number login/sign-up bottom section.

> **Mandatory Standards:** Strictly follow [`rules.md`](./rules.md) and [`AGENTS.md`](./AGENTS.md).
> - Use **Expo Router** (`src/app/`).
> - Keep route files thin (orchestrators only); place all UI and logic in `src/components/`, `src/features/`, and `src/constants/`.
> - Run `npx expo install <pkg>` for any new Expo packages (`expo-router`, `expo-linear-gradient`, `react-native-safe-area-context`, etc.).
> - Verify with `npx tsc --noEmit` and `npx expo lint`.

---

## Brand & Design Tokens (`src/constants/theme.ts`)
Create a centralized theme file so all colors, typography, spacing, and radii are consistent and easy to update:
- **Brand Primary (Humrah Green):** `#16A34A` (vibrant emerald green; used for Splash wordmark, Login hero background, active CTA button, checked checkbox)
- **Brand Primary Dark / Pill:** `rgba(0, 0, 0, 0.25)` (for the `"Skip login"` pill on the green hero)
- **Background / Surface:** `#FFFFFF`
- **Text Primary:** `#111827`
- **Text Secondary / Muted:** `#6B7280`
- **Border / Input Stroke:** `#E5E7EB`
- **Input Background:** `#F9FAFB`
- **Disabled Button Background:** `#D1D5DB`
- **Disabled Button Text:** `#FFFFFF`

---

## Screen 1: Splash Screen (`src/app/index.tsx`)

### Visual Reference & Layout
- Full-screen pure white background (`#FFFFFF`).
- Centered **Humrah** wordmark (`BrandLogo` component):
  - Bold, clean, rounded sans-serif typography (`fontSize: 40`, `fontWeight: '800'`, `letterSpacing: -0.8`).
  - Color: `theme.colors.primary` (`#16A34A`).
- Status bar: dark icons (`style="dark"`) on white background.

### Behavior
- On mount, run initialization / auth check (e.g., check if user has a stored session or guest flag).
- After a brief splash duration (~1500ms) or once initialization completes:
  - Navigate via `router.replace('/(auth)/login')` (or to main home route if already authenticated).
- Also configure `app.json` splash background (`#FFFFFF`) so the native splash transitions smoothly into this screen without a flash.

---

## Screen 2: Welcome / Login Screen (`src/app/(auth)/login.tsx`)

### Visual Reference & Layout (Top-to-Bottom)

#### 1. Top Hero Header (`src/features/auth/components/AuthHeroHeader.tsx`)
- Background: `theme.colors.primary` (`#16A34A`), extending edge-to-edge behind the top status bar (`StatusBar` style `"light"`).
- Use `useSafeAreaInsets().top` for top padding so content never collides with the notch/status bar.
- **Top-right action:** `"Skip login"` pill button:
  - Rounded pill (`borderRadius: 999`), semi-transparent dark background (`rgba(0, 0, 0, 0.28)`), white text (`fontSize: 13`, `fontWeight: '600'`).
  - Tapping triggers `onSkipLogin` (sets guest mode and navigates to a placeholder `/(app)/home` screen).
- **Centered Brand Wordmark:** `"Humrah"` in white (`#FFFFFF`, `fontSize: 28`, `fontWeight: '800'`).
- **Hero Tagline:** Centered bold white headline:
  - `"Get Home Help\nin Minutes!"` (`fontSize: 24`, `fontWeight: '700'`, `textAlign: 'center'`, `lineHeight: 30`).

#### 2. 2-Row Service Helper Photo Collage (`src/features/auth/components/HelperCollage.tsx`)
- Positioned directly below the green hero header, overlapping the transition between the green header and the white bottom section.
- Displays **2 horizontal rows** of rounded rectangular photo cards (`3` visible cards per row, e.g., `borderRadius: 16`, `borderWidth: 2`, `borderColor: '#FFFFFF'`, subtle shadow).
- **Assets:** Load local images from `assets/images/helpers/`:
  - `helper-1.png` through `helper-6.png`
  - *Note:* If the image files are not yet added to `assets/images/helpers/`, render clean styled placeholder cards (soft tinted background + subtle icon/label) or a typed asset map so the app compiles and renders cleanly without crashing.
- **Bottom Fade:** Apply a vertical `LinearGradient` (`expo-linear-gradient`) from `rgba(255,255,255,0)` to `#FFFFFF` over the lower portion of the collage so it blends seamlessly into the white auth form below.

#### 3. Bottom Auth Form (`src/features/auth/components/PhoneLoginForm.tsx`)
- White background (`#FFFFFF`), wrapped with `KeyboardAvoidingView` + `ScrollView` (`keyboardShouldPersistTaps="handled"`) and bottom safe-area padding.
- **Heading:** `"Log in or Sign up"` (`fontSize: 20`, `fontWeight: '700'`, centered, `#111827`).
- **Phone Number Input (`src/components/ui/PhoneInput.tsx`):**
  - Rounded container (`borderRadius: 12`, `borderWidth: 1`, `borderColor: '#E5E7EB'`, `backgroundColor: '#F9FAFB'`, `height: 52`).
  - Left prefix: Country code `"+92"` (bold, `#111827`, separated cleanly from the input).
  - `TextInput`: placeholder `"Enter mobile number"`, `keyboardType="phone-pad"`, `maxLength={10}` (or `11` if leading zero is allowed; normalize cleanly).
- **WhatsApp Updates Opt-in (`src/components/ui/Checkbox.tsx`):**
  - Custom accessible checkbox (checked by default, green fill `#16A34A` with white checkmark) + label `"Get updates on WhatsApp"`.
- **Primary CTA Button (`src/components/ui/Button.tsx`):**
  - Label: `"Continue"`
  - Full width, `height: 52`, `borderRadius: 12`.
  - **Validation state:** Disabled (`#D1D5DB`) until a valid mobile number (e.g., 10 digits) is entered; active (`#16A34A`) when valid.
  - On press: trigger `onSubmitPhone(phoneNumber, whatsappOptIn)` (for now, show loading state briefly or navigate/log cleanly ready for OTP integration in the next task).
- **Legal Footer:**
  - Centered small muted text (`fontSize: 12`, `#6B7280`):
    `"By continuing, you agree to our Terms of Service & Privacy Policy"`
  - `"Terms of Service"` and `"Privacy Policy"` styled as underlined/tappable links.

---

## Suggested File Structure
```text
mobile/
├── assets/
│   └── images/
│       └── helpers/          # Drop generated helper-1.png .. helper-6.png here
├── src/
│   ├── app/
│   │   ├── _layout.tsx       # Root Stack + SafeAreaProvider
│   │   ├── index.tsx         # Screen 1: Splash Screen
│   │   ├── (auth)/
│   │   │   ├── _layout.tsx
│   │   │   └── login.tsx     # Screen 2: Welcome / Login Screen
│   │   └── (app)/
│   │       └── home.tsx      # Minimal placeholder screen for "Skip login"
│   ├── components/
│   │   └── ui/
│   │       ├── BrandLogo.tsx
│   │       ├── Button.tsx
│   │       ├── Checkbox.tsx
│   │       └── PhoneInput.tsx
│   ├── constants/
│   │   └── theme.ts
│   └── features/
│       └── auth/
│           ├── components/
│           │   ├── AuthHeroHeader.tsx
│           │   ├── HelperCollage.tsx
│           │   └── PhoneLoginForm.tsx
│           └── hooks/
│               └── useAuthEntry.ts
```

---

## Acceptance Criteria
1. App opens to the **Humrah** white splash screen and smoothly transitions to the **Welcome / Login** screen.
2. Welcome / Login screen matches the layout proportions: green hero header with `"Skip login"` pill, white `"Humrah"` wordmark, `"Get Home Help in Minutes!"` headline, 2-row rounded photo collage with white bottom fade, and white bottom login section.
3. `"Continue"` button stays disabled until a valid mobile number is entered, and enables in brand green once valid.
4. `"Skip login"` navigates cleanly to a placeholder Home screen.
5. Zero TypeScript errors (`npx tsc --noEmit`) and zero Expo lint errors (`npx expo lint`).
