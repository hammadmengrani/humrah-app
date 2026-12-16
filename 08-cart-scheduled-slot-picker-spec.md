# Task 08: Scheduled Day & Time Slot Picker in My Cart

## Objective
Allow users inside **My Cart** (`BookingDetailsScreen`) to select or change their **Scheduled day and time slot** directly when the `Scheduled` mode tab is active, and ensure the updated `bookingMode`, `day`, and `slot` propagate cleanly through **Payment Options**, **Checkout**, and the **Bookings** tab.

This task is frontend-only. Follow [`rules.md`](./rules.md) and [`AGENTS.md`](./AGENTS.md) strictly.

---

## Problem Being Solved
Currently in `src/features/home/components/BookingDetailsScreen.tsx`:
- When a user opens `My Cart` from Home (`Go to cart`) or switches from `Instant` to `Scheduled` inside `My Cart`, the Scheduled card displays `Today · As soon as possible` with no way to pick a date or time slot.
- Additionally, `booking-details.tsx` forwards the initial route params (`bookingMode`, `day`, `slot`) to `payment-options` rather than the updated mode/day/slot chosen inside `My Cart`.

---

## User Flow

```text
My Cart (Instant | Scheduled | Recurring)
  -> User taps "Scheduled" tab
  -> Scheduled card shows current slot (or "Select a day & time slot" if none) + "Select slot" / "Change" button
  -> User taps "Select slot" / "Change"
  -> Bottom-sheet ScheduleSlotModal opens:
       1. Day chips (Today, Tomorrow, + next 2 weekdays)
       2. Time-of-day tabs (Morning, Afternoon, Evening)
       3. Time slot grid (6 slots per period)
       4. "Confirm slot" button
  -> Modal closes -> Scheduled card updates to "<day> · <slot>"
  -> "Pay now | Rs. <total>" enables (blocked if Scheduled mode has no valid slot)
  -> Passes updated { totalAmount, bookingMode, day, slot } -> Payment Options -> Checkout -> Bookings
```

---

## UI & Component Design

### 1. Shared Schedule Constants (`src/features/home/data/instantBooking.ts`)
Avoid duplicating date/slot arrays between `InstantServiceScreen` and `ScheduleSlotModal`:
- Export `getUpcomingDayOptions(): string[]` (`Today`, `Tomorrow`, and the next 2 actual weekdays).
- Export `TIME_PERIODS: TimeOfDay[]` (`['Morning', 'Afternoon', 'Evening']`).
- Export `TIME_SLOTS: Record<TimeOfDay, string[]>`.
- Export helper `isValidScheduledSlot(slot?: string): boolean` (returns `false` for empty strings or `'As soon as possible'`).

### 2. Reusable `ScheduleSlotModal` (`src/features/home/components/ScheduleSlotModal.tsx`)
- Props-driven modal component:
  ```ts
  export interface ScheduleSlotModalProps {
    visible: boolean;
    initialDay: string;
    initialSlot: string;
    onClose: () => void;
    onConfirm: (day: string, slot: string) => void;
    style?: StyleProp<ViewStyle>;
  }
  ```
- **Layout**:
  - Bottom sheet modal (`Modal` with `animationType="slide"`, `transparent`, `theme.colors.skipPill` backdrop, `useSafeAreaInsets().bottom` footer padding).
  - Header: `"Select date & time"` + `Close` button.
  - **Day Strip**: Horizontal row of selectable chips (`Today`, `Tomorrow`, etc.).
  - **Period Selector**: 3-way segmented control (`Morning`, `Afternoon`, `Evening`) using `theme.colors.primarySoft` / `theme.colors.primary` for the active state.
  - **Time Slot Grid**: 2- or 3-column wrapped grid of time chips (`9:00 am`, `9:30 am`, etc.) with `accessibilityRole="radio"` and `accessibilityState={{ selected }}`.
  - **Footer**: Full-width `Button` labeled **`Confirm slot`** (disabled until a slot is selected).

### 3. `BookingDetailsScreen` Updates (`src/features/home/components/BookingDetailsScreen.tsx`)
- Track `selectedDay` (initialized from `day`) and `selectedSlot` (initialized from `slot`) in local state, alongside `selectedMode`.
- When `selectedMode === 'scheduled'`:
  - Check `hasValidSlot = isValidScheduledSlot(selectedSlot)`.
  - If valid: show **`<selectedDay> · <selectedSlot>`** and subtitle `"Your selected service slot"` with a **`Change`** button.
  - If not valid (e.g., switched from `Instant` where slot was `"As soon as possible"`): show **`Choose a time slot`** and subtitle `"Pick a day and arrival window"` with a **`Select slot`** button, and automatically open `ScheduleSlotModal` if the user taps the card or button.
- **Pay Button Guard**:
  - `canPay` requires `services.length > 0` AND (`selectedMode !== 'scheduled' || isValidScheduledSlot(selectedSlot)`).
- **Updated Callback**:
  - Pass `{ totalAmount, bookingMode: selectedMode === 'scheduled' ? 'scheduled' : 'instant', day: selectedMode === 'scheduled' ? selectedDay : 'Today', slot: selectedMode === 'scheduled' ? selectedSlot : 'As soon as possible' }` to `onProceedToPayment`.

### 4. Route Wiring (`src/app/(app)/(booking)/booking-details.tsx`)
- Forward the updated `bookingMode`, `day`, and `slot` from `onProceedToPayment` into `router.push('/(app)/(booking)/payment-options', ...)` so `PaymentCheckout` and `Bookings` receive the exact slot chosen in `My Cart`.

---

## `rules.md` Compliance
- **No Duplicated Logic**: Share `getUpcomingDayOptions`, `TIME_PERIODS`, and `TIME_SLOTS` between `InstantServiceScreen` and `ScheduleSlotModal`.
- **Props-Driven & Extensible**: `ScheduleSlotModal` accepts `style?: StyleProp<ViewStyle>` and exposes callbacks without navigation/API coupling.
- **Theme Tokens Only**: Use `theme.colors.*`, `theme.spacing.*`, `theme.radius.*`, and `theme.typography.*` exclusively.
- **Thin Route Orchestrator**: `booking-details.tsx` only passes navigation params.

---

## Suggested Files

```text
src/features/home/data/instantBooking.ts             # Shared day options, time periods, time slots & validator
src/features/home/components/InstantServiceScreen.tsx # Reuse shared schedule constants
src/features/home/components/ScheduleSlotModal.tsx   # Reusable day & time-slot picker modal
src/features/home/components/BookingDetailsScreen.tsx # Scheduled slot state, picker trigger, Pay guard
src/app/(app)/(booking)/booking-details.tsx          # Forward updated mode/day/slot to payment-options
```

---

## Verification
From the `mobile/` directory, run:

```bash
npx tsc --noEmit
npx expo lint
```

Also verify manually that:
- Opening `My Cart` from Home (`Go to cart`) and switching to `Scheduled` prompts to select a slot and disables `Pay now` until a slot is confirmed.
- Tapping `Select slot` / `Change` opens `ScheduleSlotModal`, lets the user pick a day, period, and time slot, and updates the Scheduled card immediately.
- Completing payment saves the booking in `Bookings` with the newly selected `day` and `slot`.
