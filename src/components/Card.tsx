import { ReactNode } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, ElevationLevel, radii, shadows, spacing } from '../theme';

type Props = {
  elevation?: ElevationLevel;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/**
 * Elevated surface.
 *
 * - iOS draws the shadow from shadowColor/Offset/Opacity/Radius.
 * - Android draws it from `elevation`.
 * Both come from `shadows[...]` in theme.ts, which picks the right props per
 * platform. The card needs an opaque backgroundColor on both platforms, and
 * must NOT set `overflow: 'hidden'` (that clips the iOS shadow), so any
 * content that needs clipping goes in an inner view.
 */
export function Card({ elevation = 'md', style, children }: Props) {
  return <View style={[styles.card, shadows[elevation], style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.lg,
  },
});
