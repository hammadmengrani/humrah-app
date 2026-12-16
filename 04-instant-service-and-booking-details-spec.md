# Task 04: Instant Service and Booking Details

## Objective
Build the first mock instant-booking flow from the Home screen. The flow lets a guest choose one home service and a duration, review the booking, verify the contact and service address, and confirm a local preview request.

This task is frontend-only. Do not connect a backend, payment provider, maps/geocoding service, or real availability API. Follow [`rules.md`](./rules.md) and [`AGENTS.md`](./AGENTS.md) strictly.

## Current App Context
- Expo SDK 58, React Native, TypeScript, and Expo Router are used.
- Routes live under `src/app/`; route components must remain thin orchestrators.
- Screen UI, state, and feature data belong under `src/features/home/`.
- Reuse shared primitives from `src/components/ui/`.
- Use design tokens from `src/constants/theme.ts`; do not add untracked color literals.
- The current `HomeScreen` has a **Get Instant Service** quick action. It opens the instant-service flow.
- The existing Bookings tab is a placeholder and is the destination after mock confirmation.

## Navigation

```text
Home
  -> /(app)/(booking)/instant-service
  -> /(app)/(booking)/booking-details?serviceId=...&durationMinutes=...
  -> /(app)/bookings after mock confirmation
```

- Booking screens live inside a nested Expo Router Stack under the authenticated `(app)` group.
- The booking group is not a visible bottom tab.
- Hide the tab bar while either booking screen is open.
- Keep native headers hidden and use the shared `ScreenHeader` with a back action.
- Preserve the existing Home, Bookings, and Money tabs and their labels/icons.

## Screen 1: Get Instant Service

### Header and intro
- Header title: `Get Instant Service` with a working back action.
- Explain that the customer can request help immediately.
- Show a clear notice that a professional is usually requested within 30 minutes. This is informational mock copy, not a live availability guarantee.

### Service selection
- Show the available home-service choices from the existing typed mock service catalog.
- Exactly one service is selected at a time.
- Each option shows its title, rating, and hourly price in PKR.
- Selected/unselected states must be visually distinct and accessible as radio choices.
- Start with `Hourly Service` selected unless the product owner changes the default.

### Duration selection
- Provide `30 min`, `1 hr`, `1.5 hr`, and `2 hr` options.
- Start at `1 hr`.
- Make selected state clear and accessible.
- Recalculate the estimated total immediately when the service or duration changes.

### Estimate and primary action
- Calculate the mock service estimate using:

```text
estimated service total = selected service hourly price * selected duration in hours
```

- Round to the nearest whole rupee and display with `Rs.` formatting.
- Keep the estimated total and `Review booking` button visible in a safe-area-aware bottom action row.
- `Review booking` passes the selected service ID and duration to the next route.

## Screen 2: Booking Details

### Booking summary
- Header title: `Booking details` with a working back action.
- Show `Instant service`, the approximate arrival copy, selected service, selected duration, and estimated service total.
- Show estimated taxes as not yet calculated; do not imply that tax or a final checkout amount is available.
- Repeat the estimated total near the confirmation button.

### Static customer contact and address
Show the following static preview values in clearly labelled rows:

| Field | Preview value |
| --- | --- |
| Name | Hammad |
| Phone | +92 300 000 0000 |
| Email | hammad@example.com |
| Service address | House 12, Street 4, DHA Phase 5, Lahore |

These are demo values only. The phone and email are placeholders, not verified account details. Keep them in one typed feature-data module so they can be replaced when the customer supplies the real details or profile persistence is implemented. Do not read or write personal data from storage in this task.

### Confirmation
- Primary action label: `Confirm instant request`.
- In mock mode, show a clear confirmation that no real booking was submitted.
- After acknowledgement, navigate to the existing Bookings tab.
- Do not claim that a professional has been assigned or that payment has been taken.

## Visual and Interaction Requirements
- Follow the existing Humrah green/white palette and shared typography/spacing/radius tokens.
- Prefer simple, scan-friendly grouped sections over decorative nested cards.
- Keep controls usable on narrow Android phones and larger iOS screens; allow content to scroll while keeping the primary action reachable.
- Respect safe areas and keyboard/screen-reader accessibility conventions.
- All icon-only controls need accessible labels; selected options should expose their state.
- Presentational feature components must receive their data and callbacks through props and accept an optional `style` prop.
- Avoid new dependencies unless a required capability is unavailable in the current project.

## Suggested Files

```text
src/app/(app)/_layout.tsx                         # Hide booking group from the tabs bar
src/app/(app)/(booking)/_layout.tsx               # Nested Stack, no native header
src/app/(app)/(booking)/instant-service.tsx       # Thin route orchestrator
src/app/(app)/(booking)/booking-details.tsx       # Thin route orchestrator and route params
src/features/home/components/InstantServiceScreen.tsx
src/features/home/components/BookingDetailsScreen.tsx
src/features/home/data/instantBooking.ts           # Static customer preview data
src/features/home/data/mockServices.ts             # Existing mock service catalogue
```

## Out of Scope
- Real service availability, dispatch, or provider assignment.
- Scheduling for a future date, recurring bookings, or slot selection.
- Cart persistence, coupons, payments, taxes, and order history.
- Editing/saving the static profile or address values.
- Authentication/authorization changes.

## Verification
From the `mobile/` directory, run:

```bash
npx tsc --noEmit
npx expo lint
```

Also verify manually that:
- The Home quick action opens the instant-service screen without the tab bar.
- Changing service/duration updates the estimate.
- Review booking displays the selected service and all four static preview fields.
- Back actions preserve the selection and confirmation returns to Bookings.
- The confirmation copy makes clear that this is a local preview, not a real booking.
