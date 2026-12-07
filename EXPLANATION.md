# What was done

This is an Expo (React Native, TypeScript) app with one tab per task of Assignment 4.

1. **List performance** (`src/screens/ListPerformanceScreen.tsx`)
   Renders the same 1,000 rows with `FlatList` and with `ScrollView`. An auto-scroll test and a
   live JS fps counter report time to first content, average/minimum fps and slow frames.
   UI-thread fps is read from the Perf Monitor overlay on a device or emulator.

2. **Flexbox layout** (`src/screens/FlexboxLayoutScreen.tsx`)
   Recreates the midsemester Figma screen (header summary card, scrollable body, fixed footer tab
   bar) using Flexbox properties only: no absolute positioning.

3. **Platform styling** (`src/components/Card.tsx`, `shadows` in `src/theme.ts`)
   The card uses `shadow*` props on iOS, `elevation` on Android and `boxShadow` on web, chosen
   with `Platform.select`. The Card tab prints the style object actually applied.

4. **Design tokens** (`src/theme.ts`)
   Colours, spacing, radii, typography, sizes and shadows live in one file. `Card`, `Button` and
   `ListRow` read from it instead of hardcoded values.

## Run it

```
npm install
npx expo start
```

## Status

- TypeScript typecheck passes and the app renders in the web build.
- Still to do: run on an Android emulator and an iOS simulator (iOS needs macOS), then record the
  measured list-performance numbers in `README.md`.
