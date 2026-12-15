# Mobile Architecture & Component Guidelines (Expo / React Native)

As a Senior Software Engineering standard, this project strictly adheres to a modular, scalable, and highly reusable component-driven architecture tailored for **Expo (SDK 58+)**, **Expo Router**, and **React Native (TypeScript)**.

> **Tooling & SDK Note:** Always follow `AGENTS.md` for Expo SDK commands (`npx expo install <pkg>`, `npx expo lint`, `npx tsc --noEmit`) and verify versioned Expo APIs before writing native/Expo module code.

---

## 1. Reusability & Dynamic Components
- **Abstract & Dynamic:** All UI components must be designed to be highly reusable and dynamic. Hardcoding content, copy, or direct API calls inside presentational components is strictly prohibited.
- **Props-Driven (Presentational):** Components in `src/components/` should be "dumb" (presentational), meaning they render exactly what is passed to them via props and emit user actions via callbacks (e.g., `onPress`, `onChangeText`).

## 2. Screen Composition (The "Screen Rule")
- **Screens as Orchestrators:** Direct UI layout clutter or raw styling definitions inside Expo Router screen files (`src/app/**/*.tsx`) is NOT allowed.
- **Component Assembly:** Route files in `src/app/` act purely as orchestrators. They read route params (`useLocalSearchParams`), consume feature hooks/state, handle navigation (`router`), and assemble the screen by importing reusable components from `src/components/` and `src/features/`.
- **Keep Non-Route Code Outside `src/app/`:** Every file inside `src/app/` is treated as a route by Expo Router. Keep components, hooks, services, constants, and types in `src/`.

## 3. Styling, Theme Tokens & Mobile Responsiveness
- **Centralized Design Tokens:** Define colors, typography, spacing, and border radii in `src/constants/theme.ts`. Never scatter magic hex codes across components.
- **Extensible Styling:** Every reusable UI component must accept an optional `style?: StyleProp<ViewStyle>` (or `TextStyle` / `ImageStyle`) prop so parent components or screens can extend or override styles cleanly:
  ```tsx
  import { StyleProp, StyleSheet, View, ViewProps, ViewStyle } from 'react-native';
  import { theme } from '@/constants/theme';

  interface CardProps extends ViewProps {
    style?: StyleProp<ViewStyle>;
  }

  export const Card = ({ style, children, ...props }: CardProps) => {
    return (
      <View style={[styles.card, style]} {...props}>
        {children}
      </View>
    );
  };

  const styles = StyleSheet.create({
    card: {
      borderRadius: theme.radius.lg,
      backgroundColor: theme.colors.surface,
      padding: theme.spacing.md,
    },
  });
  ```
- *(If NativeWind is explicitly installed in `package.json`, use a `cn()` helper with `clsx` + `tailwind-merge` alongside `className?: string`; otherwise default to `StyleSheet.create` + `theme` tokens.)*
- **Mobile-First Layout:**
  - Always respect device safe areas using `react-native-safe-area-context` (`SafeAreaView` or `useSafeAreaInsets`).
  - Wrap form/input screens in `KeyboardAvoidingView` (with `Platform.OS === 'ios' ? 'padding' : 'height'`) and `ScrollView` (`keyboardShouldPersistTaps="handled"`) so inputs are never hidden by the keyboard.
  - Avoid rigid fixed widths that break across small Android phones and large iOS devices; prefer flex layouts, percentages, or `useWindowDimensions()`.

## 4. Separation of Concerns (UI vs. Business Logic)
- **Feature-Based Modules:** Organize domain logic under `src/features/<feature>/` with clear subfolders:
  - `components/` — Feature-specific composite UI
  - `hooks/` — State, mutations, and side-effects
  - `services/` — API clients, storage, and native integrations
  - `types.ts` — Feature-specific TypeScript interfaces
- **Pure UI Primitives:** Generic building blocks (`Button`, `TextInput`, `Checkbox`, `BrandLogo`) live in `src/components/ui/` and have zero knowledge of business logic or navigation.

## 5. TypeScript Best Practices
- **Strict Interfaces:** Always define explicit, strict TypeScript `interface` or `type` declarations for all component props and service payloads. Avoid `any` at all costs.
- **Extend Native Props:** Extend standard React Native prop interfaces (e.g., `PressableProps`, `TextInputProps`, `ViewProps`, `TextProps`) so components natively support accessibility props, `testID`, and standard native attributes without manual prop mapping.

## 6. Refs in React 19
- This project uses **React 19**. Pass `ref` directly as a standard prop (e.g., `ref?: React.Ref<TextInput>`) when a component needs to expose its underlying native instance (such as focusing a `TextInput` or scrolling a `ScrollView`), without wrapping in `React.forwardRef`.

## 7. Authentication & Secure Storage (Mobile)
- **No Browser Cookies:** Mobile apps do not use web `HttpOnly` cookies. Store sensitive tokens (access/refresh JWTs) using `expo-secure-store` (Keychain on iOS, EncryptedSharedPreferences on Android), wrapped in a dedicated service (`src/features/auth/services/tokenStorage.ts`) with a safe fallback check for `Platform.OS === 'web'`.
- **Generic Errors:** Auth failures must show clear, generic user-facing messages (e.g., `"Invalid phone number or verification code."`) without leaking account existence.
- **Route Protection & Guest Mode:** Manage auth state in `src/app/_layout.tsx` (or an AuthProvider) using Expo Router route groups (`(auth)` vs `(tabs)` / `(app)`). If the product supports `"Skip login"` (guest browsing), track guest mode cleanly in auth state so protected actions can prompt for login when needed.

## 8. Code Updates & Modification
- **No Terminal/EOF Updates:** Never use `cat << EOF` or bash redirection commands to inject, update, or modify source code.
- **Manual Tool Usage:** All code modifications must be done explicitly through standard file editing/writing tools so every change can be cleanly reviewed.
- **Verification:** Before finishing any task, run `npx tsc --noEmit` and `npx expo lint` to ensure zero type or lint errors.
