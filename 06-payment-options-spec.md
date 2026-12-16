# Task 06: Cart "Pay now" & Payment Options Flow

## Objective
Update the **My Cart** (`BookingDetailsScreen`) primary CTA from `Confirm request` to **`Pay now | Rs. <total>`**, and build a new **Payment Options** screen matching the reference layout. Selecting a payment method enables **`Proceed to pay`**, which completes the local preview booking and navigates to the Bookings tab.

This task is frontend-only. Do not integrate a real payment gateway (no Stripe, JazzCash SDK, Easypaisa SDK, or backend charge). Follow [`rules.md`](./rules.md) and [`AGENTS.md`](./AGENTS.md) strictly.

---

## Current App Context
- Expo SDK 58, React Native, TypeScript, and Expo Router are used.
- Routes live under `src/app/`; route files must remain thin orchestrators with zero raw UI/styling clutter.
- Feature UI, hooks, and data live under `src/features/home/` (or `src/features/booking/` — keep consistent with existing `src/features/home/` booking components).
- Reuse shared primitives from `src/components/ui/` (`Button`, `ScreenHeader`, etc.) and tokens from `src/constants/theme.ts`.
- Currently in `src/app/(app)/(booking)/booking-details.tsx` and `src/features/home/components/BookingDetailsScreen.tsx`:
  - The footer button is labeled `"Confirm request"` and calls `onConfirm`, which immediately shows an `Alert` and navigates to `/(app)/bookings`.

---

## Navigation

```text
My Cart: /(app)/(booking)/booking-details
  -> (Press "Pay now | Rs. <total>")
  -> /(app)/(booking)/payment-options?amount=<total>&bookingMode=<mode>&serviceCount=<count>
  -> (Select payment method -> Press "Proceed to pay")
  -> /(app)/(booking)/payment-checkout?amount=<total>&method=<wallet|card|cash>&provider=<id>&bookingMode=<mode>&serviceCount=<count>
```

- Place the new route inside the existing `(booking)` Stack (`src/app/(app)/(booking)/payment-options.tsx`) so the bottom tab bar remains hidden and native headers stay hidden (`headerShown: false`).
- Pressing the back button in `Payment Options` returns to `My Cart` (`router.back()`), preserving all cart items, durations, and booking details.

---

## Screen 1 Update: My Cart (`BookingDetailsScreen`)

### Footer CTA Change
- In `src/features/home/components/BookingDetailsScreen.tsx`:
  - Replace the `"Confirm request"` button label with a dynamic payment label:
    ```text
    Pay now | Rs. <totalPrice formatted with en-PK>
    ```
    *(Example: `Pay now | Rs. 1,050`)*
  - Rename/update the callback prop cleanly (e.g. `onProceedToPayment: (totalAmount: number) => void` or update `onConfirm` in `booking-details.tsx` to navigate to `/(app)/(booking)/payment-options` with `amount`, `bookingMode`, and `serviceCount` params).
  - Keep the footer safe-area aware (`useSafeAreaInsets().bottom`) and disable the button if `totalPrice <= 0` or `serviceCount === 0`.

---

## Screen 2: Payment Options (`PaymentOptionsScreen`)

Match the visual hierarchy of the reference screenshot while using Humrah's green/white `theme.ts` tokens and Pakistan (`Rs.` PKR) payment methods:

### 1. Header
- Use `ScreenHeader` (or a clean header row with back arrow) showing:
  - **Title**: `Payment Options`
  - **Subtitle**: `To Pay: Rs. <amount>` (formatted with `toLocaleString('en-PK')`, `theme.colors.textSecondary`, `theme.typography.caption`).

### 2. Coupons Row
- Rounded surface card (`borderColor: theme.colors.border`, `borderRadius: theme.radius.md`, `backgroundColor: theme.colors.surface`) at the top of the scroll content:
  - Left: Discount/coupon icon (`Ionicons` `pricetag-outline` or `ticket-outline`, `theme.colors.textPrimary`) + **`Coupons available`** label.
  - Right: Chevron (`Ionicons` `chevron-forward`, `theme.colors.textSecondary`).
  - Pressing this row shows a clear preview notice (e.g. `Alert` or inline message: `"Coupons are not available in this preview."`) without changing the payable total.

### 3. Payment Method Sections
Render grouped, radio-selectable payment options in a `ScrollView`:

1. **Mobile Wallets** (Section label: `Mobile Wallets`, uppercase or muted `theme.colors.textSecondary`):
   - Card container for **`Pay via Mobile Wallet`** with subtitle `"Use JazzCash, Easypaisa, SadaPay or NayaPay"` and a radio indicator (`selected` / `unselected`) on the top-right.
   - Inside the card, display a horizontal row of quick-select wallet tiles/chips (e.g. `JazzCash`, `Easypaisa`, `SadaPay`, `NayaPay`) with crisp icon badges and labels. Tapping either the card or any wallet chip selects that wallet option and marks the card active (`borderColor: theme.colors.primary`, `backgroundColor: theme.colors.primarySoft` tint or subtle active ring).

2. **Cards** (Section label: `Cards`):
   - Selectable card row with card icon (`Ionicons` `card-outline`), title **`Cards`**, subtitle `"Visa, Mastercard & PayPak"`, and a radio indicator (or chevron) on the right.
   - Tapping selects `"card"` as the payment method (and optionally reveals a compact preview note: `"Card entry is simulated in preview mode"` — do not collect real card numbers or CVVs).

3. **Cash on Service** (Section label: `Pay Later`):
   - Selectable card row with cash icon (`Ionicons` `cash-outline`), title **`Cash after service`**, subtitle `"Pay the helper directly after completion"`, and a radio indicator on the right.

- Expose `accessibilityRole="radio"` and `accessibilityState={{ selected }}` on each selectable payment option.

### 4. Sticky Bottom `Proceed to pay` Footer
- Safe-area aware bottom bar (`paddingBottom: Math.max(insets.bottom, theme.spacing.md)`) with a subtle top border (`theme.colors.border`).
- Full-width `Button` labeled **`Proceed to pay`**.
- **Disabled by default** (`disabled={!selectedMethod}`) using `theme.colors.disabledBackground` until the user selects a payment method.
- When enabled and pressed:
  - Call `onProceedToPay({ methodId, providerId })`.
  - In `src/app/(app)/(booking)/payment-options.tsx`, navigate to `/(app)/(booking)/payment-checkout` passing `amount`, `method`, `provider`, `bookingMode`, and `serviceCount` (see [`07-payment-checkout-spec.md`](./07-payment-checkout-spec.md)).

---

## Architecture & `rules.md` Compliance

1. **Thin Route Orchestrators (`src/app/(app)/(booking)/`)**:
   - `booking-details.tsx`: Passes `onConfirm` / `onProceedToPayment` that pushes to `/(app)/(booking)/payment-options` with `amount` and `bookingMode` params (no `Alert` here anymore).
   - `payment-options.tsx`: Reads `useLocalSearchParams<{ amount?: string; bookingMode?: string; serviceCount?: string }>()`, handles `router.back()`, `clearCart()`, and confirmation `Alert` -> `router.replace('/(app)/bookings')`. Contains **no** `StyleSheet` or UI markup.

2. **Props-Driven Presentational Components (`src/features/home/components/`)**:
   - `PaymentOptionsScreen.tsx`: Receives `amount: number`, `onBack: () => void`, `onCouponPress: () => void`, `onProceedToPay: (methodLabel: string) => void`, and optional `style?: StyleProp<ViewStyle>`. Manages only local UI selection state (`selectedMethod` / `selectedWallet`).
   - `PaymentMethodCard.tsx` (optional reusable subcomponent): Extends `PressableProps`, accepts `title`, `subtitle`, `selected`, `iconName`, optional `children` (for wallet chips), and `style?: StyleProp<ViewStyle>`.

3. **Data & Types (`src/features/home/`)**:
   - Define strict TypeScript interfaces in `src/features/home/types.ts` (e.g., `PaymentMethodId = 'wallet' | 'card' | 'cash'`, `WalletProviderOption`).
   - Keep static wallet/payment options in `src/features/home/data/instantBooking.ts` (or `paymentOptions.ts`) — never hardcode option arrays inside presentational components.

4. **Theme Tokens & React 19**:
   - Use only `theme.ts` tokens (`colors`, `spacing`, `radius`, `typography`); zero hardcoded hex codes.
   - Do not use `React.forwardRef`.
   - Use flex layouts and `useSafeAreaInsets()` so the layout works across small Android phones and large iOS devices.

---

## Suggested Files

```text
src/features/home/types.ts                          # Add PaymentMethodId & WalletProviderOption types
src/features/home/data/paymentOptions.ts            # Static typed wallet & payment method options
src/features/home/components/PaymentMethodCard.tsx  # Reusable radio-selectable payment card
src/features/home/components/PaymentOptionsScreen.tsx # Presentational Payment Options screen
src/features/home/components/BookingDetailsScreen.tsx # Update CTA label to "Pay now | Rs. <total>"
src/app/(app)/(booking)/booking-details.tsx         # Navigate to payment-options instead of Alert
src/app/(app)/(booking)/payment-options.tsx         # Thin Expo Router orchestrator
```

---

## Out of Scope
- Real payment gateway SDKs, card tokenization, OTP 3DS flows, or live wallet redirects.
- Applying real coupon codes or modifying the total price.
- Persisting payment methods or transaction history to backend/storage.

---

## Verification
From the `mobile/` directory, run:

```bash
npx tsc --noEmit
npx expo lint
```

Also verify manually that:
- `My Cart` shows `Pay now | Rs. <total>` in the sticky bottom bar and updates dynamically when service duration changes.
- Tapping `Pay now | Rs. <total>` opens `Payment Options` with the exact payable amount under the header.
- `Proceed to pay` starts disabled and becomes enabled as soon as a wallet, card, or cash option is selected.
- Tapping `Coupons available` shows the preview-only message without altering the total.
- Tapping `Proceed to pay` clears the cart, shows the non-charging preview confirmation, and navigates to `/(app)/bookings`.
