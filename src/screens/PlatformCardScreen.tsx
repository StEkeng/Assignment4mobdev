import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { colors, ElevationLevel, shadows, spacing, typography } from '../theme';

const LEVELS: ElevationLevel[] = ['sm', 'md', 'lg'];

export default function PlatformCardScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={typography.title}>Platform shadows</Text>
      <Text style={typography.caption}>
        Running on: {Platform.OS} (v{String(Platform.Version)}). The style object below is what
        this platform actually applies.
      </Text>

      {LEVELS.map((level) => (
        <Card key={level} elevation={level}>
          <Text style={typography.heading}>Elevation {level}</Text>
          <Text style={styles.code}>{JSON.stringify(shadows[level], null, 2)}</Text>
        </Card>
      ))}

      <Text style={typography.caption}>
        iOS: shadowColor / shadowOffset / shadowOpacity / shadowRadius. Android: elevation (plus
        shadowColor tint). Web: boxShadow.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.xl },
  code: { ...typography.caption, fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }) },
});
