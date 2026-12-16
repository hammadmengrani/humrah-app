# Task 07: Interactive "Proceed to Pay" Checkout Screen

## Objective
Build a dedicated, interactive **Payment Checkout** screen (`Proceed to pay` destination) that adapts to the selected payment method from `Payment Options` (**Mobile Wallet**, **Card**, or **Cash after service**), provides real-time form validation and visual feedback, simulates a brief processing state, and presents an in-screen **Booking Confirmed** state before navigating to Bookings or Home.

This task is frontend-only. Do not connect a real payment gateway, tokenize real cards, or persist transactions. Follow [`rules.md`](./rules.md) and [`AGENTS.md`](./AGENTS.md) strictly.

---

## Current App Context
- Expo SDK 58, React Native, TypeScript, and Expo Router are used.
- Routes live under `src/app/`; route files must remain thin orchestrators.
- Shared UI primitives exist in `src/components/ui/`: `Button`, `ScreenHeader`, `TextField`, `PhoneInput`, `OtpInput`, `Checkbox`, `PillSelector`.
- Theme tokens live in `src/constants/theme.ts`; never scatter magic hex codes.
- `Payment Options` (`/(app)/(booking)/payment-options`) passes the selected `amount`, `method` (`'wallet' | 'card' | 'cash'`), `provider` (e.g. `'jazzcash' | 'easypaisa' | 'sadapay' | 'nayapay'`), `bookingMode`, and `serviceCount` to this screen.

---

## Navigation

```text
Payment Options: /(app)/(booking)/payment-options
  -> (Press "Proceed to pay")
  -> /(app)/(booking)/payment-checkout?amount=<total>&method=<wallet|card|cash>&provider=<id>&bookingMode=<mode>&serviceCount=<count>
  -> (Complete interactive checkout -> Confirmed state)
  -> "View My Bookings" -> clearCart() + router.replace('/(app)/bookings')
  -> "Back to Home" -> clearCart() + router.replace('/(app)/home')
```

- Place the route inside the existing `(booking)` Stack (`src/app/(app)/(booking)/payment-checkout.tsx`) so the bottom tab bar and native header stay hidden.
- Pressing the header back arrow returns to `Payment Options` (`router.back()`) unless currently in the final confirmed state.

---

## Screen States & Interactive Flow

The screen has three clean, interactive stages managed cleanly via typed state:
1. **`input`** (Interactive method-specific checkout form)
2. **`processing`** (Simulated verification & booking confirmation animation)
3. **`confirmed`** (Interactive success receipt with reference ID and next actions)

---

### Stage 1: Interactive Checkout (`input`)

#### 1. Header & Order Summary Banner
- `ScreenHeader` with title `Checkout` (or `Complete Payment`) and working back action.
- Compact **Order Summary Card** at the top:
  - Left: Selected method badge (e.g., `JazzCash Wallet`, `Debit / Credit Card`, or `Cash after service`) + meta text (`Instant • 2 services` or `Scheduled • 1 service`).
  - Right: Payable amount **`Rs. <amount>`** (`toLocaleString('en-PK')`) in bold `theme.colors.primaryDark`.

#### 2. Method-Specific Interactive Panel

Render one of the following based on `method`:

##### A. Mobile Wallet (`method === 'wallet'`)
- **Wallet Provider Pill/Badge**: Shows selected provider (`JazzCash`, `Easypaisa`, `SadaPay`, or `NayaPay`) with an option to switch provider inline via `PillSelector` or compact chips.
- **Wallet Mobile Number**:
  - Uses shared `PhoneInput` (or `TextField` with numeric keyboard) for a 10–11 digit Pakistani mobile number (`03XX-XXXXXXX`).
  - Include a quick `"Use demo number"` chip that auto-fills a sample number (`03001234567`) for fast preview testing.
- **Interactive MPIN / OTP Verification Step**:
  - Tapping `"Send verification code"` reveals the shared `OtpInput` (4-digit preview code) with a `"Resend"` timer/button and a `"Fill demo code"` helper link.
  - Inline preview note: `"Preview mode: No real wallet deduction will occur."`
- **Primary CTA enabled** once mobile number is valid and 4-digit preview code is entered.

##### B. Card Payment (`method === 'card'`)
- **Live Interactive Card Preview**:
  - A sleek green-gradient/dark-green (`theme.colors.primaryDark` / `theme.colors.primary`) virtual card preview at the top of the form.
  - Updates **in real time** as the user types:
    - Formatted card number (e.g. `4242  ••••  ••••  4242` or live groups of 4, with `••••` placeholders for empty digits).
    - Cardholder name (defaults to `YOUR NAME`).
    - Expiry (`MM/YY`).
    - Detected brand label (`VISA` for `4...`, `MASTERCARD` for `5...`, `PAYPAK` otherwise).
- **Interactive Card Form**:
  - **Card Number** (`TextField`, numeric keyboard, auto-spaced `XXXX XXXX XXXX XXXX`, max 16 digits).
  - **Expiry (`MM/YY`)** & **CVV** (two-column flex row; auto-inserts `/` after `MM`; CVV uses `secureTextEntry`, 3–4 digits).
  - **Cardholder Name** (`TextField`).
  - Quick **`Fill demo card`** chip above/below the form that populates valid dummy test values so the user can test the interactive card preview in one tap.
  - Inline preview note: `"Demo card form only — do not enter real bank or card details."`
- **Primary CTA enabled** when card number (16 digits), expiry (`MM/YY`), CVV (3–4 digits), and name are valid.

##### C. Cash After Service (`method === 'cash'`)
- **Cash Payment Overview Card**:
  - Clear breakdown: `"Pay Rs. <amount> in cash or local transfer directly to your Humrah helper once the job is completed."`
- **Interactive Readiness & Instructions**:
  - Shared `Checkbox` (`"I confirm I will pay Rs. <amount> upon service completion"`).
  - Optional **Helper Note** (`TextField`, e.g., `"Gate code, floor, or change request..."`, multiline).
- **Primary CTA enabled** when the confirmation checkbox is checked.

#### 3. Sticky Safe-Area Footer
- Safe-area aware bottom bar (`useSafeAreaInsets().bottom`) with full-width `Button`:
  - Label for `wallet` / `card`: **`Pay Rs. <amount>`**
  - Label for `cash`: **`Confirm Cash Booking`**
  - Disabled until the active method's validation passes.

---

### Stage 2: Processing State (`processing`)
- Centered, distraction-free card/view with `ActivityIndicator` (`theme.colors.primary`) and animated/stepped status copy:
  - Step 1 (~600ms): `"Verifying payment details..."` (or `"Confirming cash request..."`)
  - Step 2 (~600ms): `"Creating your booking preview..."`
- Clean up any `setTimeout` timers in `useEffect` on unmount so there are no state updates on unmounted components.

---

### Stage 3: Booking Confirmed State (`confirmed`)
- Centered success layout inside safe areas:
  - Large circular green check badge (`theme.colors.primarySoft` background + `Ionicons` `checkmark-circle` in `theme.colors.primary`).
  - Heading: **`Booking Preview Confirmed!`**
  - Subtext: `"No real payment was charged. This is a local preview of your booking."`
  - **Receipt Summary Card**:
    - Booking Reference: `#HMR-XXXX` (deterministic or generated preview ID)
    - Payment Method: e.g., `JazzCash (Preview)` / `Card •••• 4242 (Preview)` / `Cash after service`
    - Amount: `Rs. <amount>`
    - Mode: `Instant` or `Scheduled` (`serviceCount` service(s))
  - **Action Buttons**:
    - Primary `Button`: **`View My Bookings`** -> calls `onViewBookings` (`clearCart()` + `router.replace('/(app)/bookings')`)
    - Secondary `Button` (outlined/ghost): **`Back to Home`** -> calls `onGoHome` (`clearCart()` + `router.replace('/(app)/home')`)

---

## Architecture & `rules.md` Compliance

1. **Thin Route Orchestrator (`src/app/(app)/(booking)/payment-checkout.tsx`)**:
   - Reads `amount`, `method`, `provider`, `bookingMode`, `serviceCount` from `useLocalSearchParams`.
   - Calls `useCart().clearCart()` when the user exits the confirmed state (`onViewBookings` or `onGoHome`).
   - Contains **no** `StyleSheet`, form logic, or UI markup.

2. **Keyboard & Safe Area Handling (Mandatory per `rules.md` Section 3)**:
   - Wrap the `input` stage form in `KeyboardAvoidingView` (`behavior={Platform.OS === 'ios' ? 'padding' : 'height'}`) and `ScrollView` (`keyboardShouldPersistTaps="handled"`).
   - Respect `SafeAreaView` / `useSafeAreaInsets()` on all stages.

3. **Modular, Props-Driven Components (`src/features/home/components/`)**:
   - `PaymentCheckoutScreen.tsx`: Coordinates the 3 stages (`input` | `processing` | `confirmed`) and delegates method forms to focused subcomponents:
     - `WalletCheckoutForm.tsx`
     - `CardCheckoutForm.tsx` (with live virtual card preview)
     - `CashCheckoutForm.tsx`
     - `CheckoutConfirmationView.tsx`
   - All components accept `style?: StyleProp<ViewStyle>`, extend native props where applicable, use `theme.ts` tokens exclusively, and contain zero `any` types.
   - No `React.forwardRef` (React 19).

---

## Suggested Files

```text
src/features/home/components/WalletCheckoutForm.tsx       # Interactive wallet number + OTP preview form
src/features/home/components/CardCheckoutForm.tsx         # Live virtual card preview + validated card inputs
src/features/home/components/CashCheckoutForm.tsx         # Cash confirmation checkbox + helper note
src/features/home/components/CheckoutConfirmationView.tsx # Confirmed receipt + Bookings/Home actions
src/features/home/components/PaymentCheckoutScreen.tsx    # Main 3-stage interactive checkout screen
src/app/(app)/(booking)/payment-checkout.tsx              # Thin Expo Router orchestrator
```

---

## Verification
From the `mobile/` directory, run:

```bash
npx tsc --noEmit
npx expo lint
```

Also verify manually that:
- Selecting **Mobile Wallet**, **Card**, or **Cash after service** on `Payment Options` and tapping `Proceed to pay` opens `Payment Checkout` with the matching interactive form.
- Typing into the Card form updates the virtual card preview live, and `Fill demo card` populates valid test values.
- Typing into the Wallet form validates the mobile number and 4-digit preview OTP.
- Keyboard does not cover inputs on iOS or Android (`KeyboardAvoidingView` + `keyboardShouldPersistTaps="handled"`).
- Tapping `Pay Rs. <amount>` / `Confirm Cash Booking` shows the processing state, transitions to `Booking Preview Confirmed!`, and `View My Bookings` / `Back to Home` clears the cart and navigates cleanly.
