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
  -> /(app)/(booking)/instant-service?mode=instant|scheduled
  -> /(app)/(booking)/booking-details?serviceId=...&durationMinutes=...&bookingMode=...&day=...&slot=...
  -> /(app)/bookings after mock confirmation
```

- Booking screens live inside a nested Expo Router Stack under the authenticated `(app)` group.
- The booking group is not a visible bottom tab.
- Hide the tab bar while either booking screen is open.
- Keep native headers hidden and use the shared `ScreenHeader` with a back action.
- Preserve the existing Home, Bookings, and Money tabs and their labels/icons.
- `Get Instant Service` opens the picker in `instant` mode; `Schedule for Later` opens it in `scheduled` mode.

## Screen 1: Service Timing

### Header and date strip
- Header title is `Get Instant Service` in instant mode and `Schedule for later` in scheduled mode.
- Use a back arrow and the shared `ScreenHeader`.
- In scheduled mode, show a horizontally scrollable date strip with `Today`, `Tomorrow`, and the following two actual weekdays. Do not hardcode weekday names that can become duplicated or stale.
- In instant mode, do not show future dates. Show an `As soon as possible` state and an arrival estimate.
- Include a concise availability/information message. Any arrival estimate is preview copy, not a live dispatch guarantee.

### Service duration
- In instant mode, show selectable service photo cards from the existing typed home-service catalogue. Each card displays its title, rating, and hourly PKR rate; selected/unselected state must be clear and accessible.
- In scheduled mode, retain the current `Hourly Service` default while the screen follows the reference date/time layout.
- Show the selected service name and its hourly rate above the duration controls.
- Offer `0.5 hr`, `1 hr`, `1.5 hr`, and `2 hr` duration tiles, with the computed PKR price inside each tile.
- Start at `1 hr` and make the selected tile visually distinct and screen-reader accessible.

### Service address
- Show a compact `Service address` summary before the sticky action row.
- `Change` opens a bottom-sheet address editor using the shared `TextField` primitive.
- Applying the edited address updates the current booking flow and sends it to the cart review screen.
- The address edit is local screen state only. It must not be presented as saved to the user's profile or persisted across sessions.

### Scheduled time selection
- Show a three-way `Morning`, `Afternoon`, `Evening` segmented control.
- Show a grid of standard time slots for the selected period. Changing date or period clears the selected slot.
- Require a slot before enabling `Add to cart` in scheduled mode.
- Show a note that the professional may arrive within 30 minutes of the selected slot. This is informational placeholder copy.
- Instant mode skips the date and time-slot controls and uses the `As soon as possible` state.

### Primary action and estimate
- Calculate the mock service estimate using:

```text
estimated service total = selected service hourly price * selected duration in hours
```

- Round to the nearest whole rupee and display with `Rs.` formatting.
- Keep the estimated total and `Add to cart` fixed in a safe-area-aware bottom action row.
- Pass service ID, duration, booking mode, date, and slot to the details route.

## Screen 2: My Cart / Booking Details

### Cart layout
- Header title: `My Cart` with a working back action.
- At the top, show an `Instant`, `Scheduled`, `Recurring` segmented control. Highlight the mode selected from the previous screen.
- The mode panel shows ASAP arrival copy, selected schedule day/time, or a recurring setup preview. Recurring weekday choices are local UI state only.
- Show `Review booking` and the current service count.
- Show the selected service and a duration stepper. The stepper changes duration by 30 minutes, with a 30-minute minimum and 4-hour maximum; update the estimate immediately.
- Include an `Add more services` action that returns to the previous selection screen.
- Include a `View all coupons` row. In this preview it must not apply a discount or change the total; show a clear not-available message.

### Booking and contact details
- Show a `Booking details` section with a clear static-preview marker.
- Show these static preview values in clearly labelled rows:

| Field | Preview value |
| --- | --- |
| Name | Hammad |
| Phone | +92 300 000 0000 |
| Email | hammad@example.com |
| Service address | House 12, Street 4, DHA Phase 5, Lahore |

These are demo values only. The phone and email are placeholders, not verified account details. Keep them in one typed feature-data module so they can be replaced when the customer supplies the real details or profile persistence is implemented. Do not read or write personal data from storage in this task.

### Price summary and confirmation
- Show item subtotal, taxes/service fee as `At checkout`, and an estimated total. Do not fabricate tax or discount amounts.
- Keep the amount and `Confirm request` action visible at the bottom, above the safe area.
- In mock mode, show a confirmation that no real booking was submitted, then navigate to the existing Bookings tab.
- Do not claim that a professional has been assigned or that payment has been taken.

## Visual and Interaction Requirements
- Follow the existing Humrah green/white palette and shared typography/spacing/radius tokens.
- Match the reference screenshots' hierarchy: date chips, duration tiles, time-of-day control and slot grid on the first screen; mode tabs, service stepper, coupons, booking details and sticky total on the cart screen.
- Apply Humrah's green/white theme from `theme.ts`; do not copy reference-app brand colors.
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
- Saving scheduled or recurring selections to a backend.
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
- Changing the address updates the cart review address but does not claim to save it to the profile.
- Review booking displays the selected service and all four static preview fields.
- Back actions preserve the selection and confirmation returns to Bookings.
- The confirmation copy makes clear that this is a local preview, not a real booking.
