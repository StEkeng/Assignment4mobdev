import { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors, radii, spacing, typography } from '../theme';

/**
 * Live JS-thread frames-per-second counter. It owns its own state so its
 * once-a-second update never re-renders the list next to it.
 */
export function FpsMeter() {
  const [fps, setFps] = useState(0);

  useEffect(() => {
    let frames = 0;
    let last = 0;
    let raf = 0;
    const loop = (now: number) => {
      if (last === 0) last = now;
      frames += 1;
      if (now - last >= 1000) {
        setFps(Math.round((frames * 1000) / (now - last)));
        frames = 0;
        last = now;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const color = fps >= 55 ? colors.success : fps >= 40 ? colors.warning : colors.danger;
  return <Text style={[styles.text, { color }]}>JS {fps} fps</Text>;
}

const styles = StyleSheet.create({
  text: {
    ...typography.label,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    overflow: 'hidden',
  },
});
