# Assignment 4: React Native (Expo, TypeScript)

```
npm install
npx expo start          # then press a (Android emulator), i (iOS simulator, macOS only) or w (web)
```

The app has four tabs, one per task.

| Task | Where |
|---|---|
| 1. ScrollView vs FlatList, 1,000 items | `src/screens/ListPerformanceScreen.tsx`, `src/lib/benchmark.ts`, `src/components/FpsMeter.tsx` |
| 2. Flexbox header / scrollable body / fixed footer | `src/screens/FlexboxLayoutScreen.tsx` |
| 3. Card shadow (iOS) vs elevation (Android) | `src/components/Card.tsx`, `shadows` in `src/theme.ts`, `src/screens/PlatformCardScreen.tsx` |
| 4. Design tokens | `src/theme.ts`; consumed by `Card`, `Button`, `ListRow` |

## 1. List performance

The same 1,000 rows (fixed 72px height) are rendered in a `ScrollView` (all mounted at once) and a
`FlatList` (`getItemLayout`, `initialNumToRender=12`, `windowSize=7`, `removeClippedSubviews`).
Rows are `React.memo`'d in both modes.

Inside the app:
- **Time to first content**: time from list mount to first content-size event.
- **Auto-scroll 5s**: scrolls top to bottom at constant speed and records the gap between frames
  (avg fps, min fps, frames over 25 ms). This measures the **JS thread**.
- A live **JS fps** badge.

For **UI-thread fps** use the platform overlay while the auto-scroll runs in each mode:
- Android: Dev Menu (`m` in the Expo terminal, or shake) → *Show Perf Monitor*, or
  Developer options → *Profile GPU rendering → On screen as bars*.
- iOS: Dev Menu (`Cmd+D` in the simulator) → *Show Perf Monitor*.

Run in a **release-like** build or at least a real device/emulator. Numbers from a dev build, a
hidden browser tab or a throttled window are not meaningful.

Expected result: `ScrollView` mounts all 1,000 rows up front (slow first render, high memory);
`FlatList` mounts a window of rows (fast first render, steady fps while scrolling).
**Record your measured numbers here after running on your device:**

| | Time to first content | Avg JS fps | Min JS fps | UI fps (Perf Monitor) |
|---|---|---|---|---|
| FlatList | | | | |
| ScrollView | | | | |

## 2. Flexbox layout

Recreates the left screen of the midsemester Figma design (energy investing home).
Root is a column: header (summary card), body (`flex: 1`, scrolls: map card plus two horizontally
scrolling card rows), footer (fixed height, row of four `flex: 1` tabs). No absolute positioning
and no `Dimensions` maths. Photos and icons in the design are drawn as colour blocks and glyphs,
and the dark palette lives in `darkColors` in `theme.ts`. Sizes were matched by eye from a
phone screenshot of the Figma, so compare against the original and adjust spacing as needed.

## 3. Platform shadows

`shadows.sm | md | lg` in `theme.ts` use `Platform.select`:
- iOS: `shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius`
- Android: `elevation` (+ `shadowColor` tint)
- Web: `boxShadow`

The Card tab prints the exact style object the current platform applies. Gotchas handled in
`Card.tsx`: opaque `backgroundColor` is required for Android elevation, and `overflow: 'hidden'`
on the same view would clip the iOS shadow.

## 4. Design tokens: before/after

`theme.ts` exports `colors`, `spacing`, `radii`, `fontSizes`, `fontWeights`, `typography`, `sizes`
and `shadows`. Refactored components:

```tsx
// Card: before
card: { backgroundColor: '#fff', borderRadius: 12, padding: 16,
        shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.15,
        shadowRadius: 6, elevation: 6 }
// Card: after
card: { backgroundColor: colors.surface, borderRadius: radii.md, padding: spacing.lg }
// + shadows[elevation] applied per platform

// Button: before
base: { height: 44, paddingHorizontal: 16, borderRadius: 6, ... }, primary: { backgroundColor: '#4F46E5' }
// Button: after
base: { height: sizes.buttonHeight, paddingHorizontal: spacing.lg, borderRadius: radii.sm, ... },
primary: { backgroundColor: colors.primary }

// ListRow: before
row: { height: 72, paddingHorizontal: 16, gap: 12, backgroundColor: '#fff' }, avatar: { width: 40, ... }
// ListRow: after
row: { height: sizes.listRow, paddingHorizontal: spacing.lg, gap: spacing.md, backgroundColor: colors.surface },
avatar: { width: sizes.avatar, ... }
```

## Verification status

- `npx tsc --noEmit`: passes.
- Web build bundles and all four tabs render; the auto-scroll test completes end to end.
- **Not yet run on an Android emulator or iOS simulator.** The iOS simulator requires macOS.
