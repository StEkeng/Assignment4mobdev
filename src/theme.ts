/**
 * Design tokens for the app.
 *
 * Every styled component reads its colours, spacing, radii, type sizes and
 * shadows from here. No component should contain a hard-coded hex value,
 * pixel gap or font size.
 */
import { Platform, TextStyle, ViewStyle } from 'react-native';

// ---------------------------------------------------------------- colours
export const colors = {
  primary: '#4F46E5',
  primaryPressed: '#4338CA',
  onPrimary: '#FFFFFF',

  background: '#F3F4F6',
  surface: '#FFFFFF',
  surfaceMuted: '#F9FAFB',
  border: '#E5E7EB',

  textPrimary: '#111827',
  textSecondary: '#6B7280',
  textInverse: '#FFFFFF',

  success: '#16A34A',
  warning: '#D97706',
  danger: '#DC2626',

  shadow: '#000000',
} as const;

// Dark palette used by the midsemester (energy investing) layout.
export const darkColors = {
  background: '#101412',
  card: '#1A2420',
  cardAlt: '#222B27',
  text: '#FFFFFF',
  textMuted: '#9AA5A0',
  accent: '#C9D84A',
  positive: '#7BD88F',
  tabInactive: '#8B9690',
  imageSolar: '#2F6FA8',
  imageSunset: '#C98A4B',
  imageBuilding: '#3A3F45',
  imagePanel: '#E8E8E8',
  mapDot: '#C98A4B',
} as const;

// ---------------------------------------------------------------- spacing
// 4pt scale. Use these for padding, margin and gap.
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

// ----------------------------------------------------------------- radii
export const radii = {
  sm: 6,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

// ------------------------------------------------------------ typography
export const fontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} as const;

export const fontWeights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const satisfies Record<string, TextStyle['fontWeight']>;

export const typography = {
  title: { fontSize: fontSizes.xl, fontWeight: fontWeights.bold, color: colors.textPrimary },
  heading: { fontSize: fontSizes.lg, fontWeight: fontWeights.semibold, color: colors.textPrimary },
  body: { fontSize: fontSizes.md, fontWeight: fontWeights.regular, color: colors.textPrimary },
  caption: { fontSize: fontSizes.sm, fontWeight: fontWeights.regular, color: colors.textSecondary },
  label: { fontSize: fontSizes.xs, fontWeight: fontWeights.semibold, color: colors.textSecondary },
} as const satisfies Record<string, TextStyle>;

// ----------------------------------------------------------------- sizes
// Fixed dimensions that are part of the design system.
export const sizes = {
  avatar: 40,
  listRow: 72,
  header: 56,
  footer: 64,
  buttonHeight: 44,
  tabBarHeight: 48,
} as const;

// --------------------------------------------------------------- shadows
export type ElevationLevel = 'sm' | 'md' | 'lg';

type ShadowSpec = { offsetY: number; opacity: number; radius: number; elevation: number };

const shadowSpecs: Record<ElevationLevel, ShadowSpec> = {
  sm: { offsetY: 1, opacity: 0.1, radius: 2, elevation: 2 },
  md: { offsetY: 3, opacity: 0.15, radius: 6, elevation: 6 },
  lg: { offsetY: 8, opacity: 0.2, radius: 14, elevation: 12 },
};

/**
 * iOS has no `elevation`: it draws shadows with the shadow* props.
 * Android ignores the shadow* offset/opacity/radius props (it only honours
 * `shadowColor` for tinting on API 28+) and draws shadows from `elevation`.
 * Web gets a CSS box-shadow.
 */
function buildShadow({ offsetY, opacity, radius, elevation }: ShadowSpec): ViewStyle {
  return (
    Platform.select<ViewStyle>({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: offsetY },
        shadowOpacity: opacity,
        shadowRadius: radius,
      },
      android: {
        elevation,
        shadowColor: colors.shadow,
      },
      default: {
        boxShadow: `0px ${offsetY}px ${radius}px rgba(0, 0, 0, ${opacity})`,
      },
    }) ?? {}
  );
}

export const shadows: Record<ElevationLevel, ViewStyle> = {
  sm: buildShadow(shadowSpecs.sm),
  md: buildShadow(shadowSpecs.md),
  lg: buildShadow(shadowSpecs.lg),
};

// ---------------------------------------------------------------- bundle
export const theme = {
  colors,
  darkColors,
  spacing,
  radii,
  fontSizes,
  fontWeights,
  typography,
  sizes,
  shadows,
} as const;

export type Theme = typeof theme;
