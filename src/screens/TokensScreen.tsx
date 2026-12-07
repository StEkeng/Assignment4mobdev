import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { colors, fontSizes, radii, spacing, typography } from '../theme';

/** Shows every token in theme.ts, plus the three refactored components. */
export default function TokensScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Card>
        <Text style={typography.heading}>Colours</Text>
        <View style={styles.wrap}>
          {Object.entries(colors).map(([name, value]) => (
            <View key={name} style={styles.swatchBox}>
              <View style={[styles.swatch, { backgroundColor: value }]} />
              <Text style={typography.label}>{name}</Text>
            </View>
          ))}
        </View>
      </Card>

      <Card>
        <Text style={typography.heading}>Spacing</Text>
        {Object.entries(spacing).map(([name, value]) => (
          <View key={name} style={styles.row}>
            <Text style={styles.name}>
              {name} · {value}
            </Text>
            <View style={[styles.bar, { width: value * 4 }]} />
          </View>
        ))}
      </Card>

      <Card>
        <Text style={typography.heading}>Radii & type scale</Text>
        <View style={styles.wrap}>
          {Object.entries(radii).map(([name, value]) => (
            <View key={name} style={styles.swatchBox}>
              <View style={[styles.swatch, { borderRadius: Math.min(value, 24) }]} />
              <Text style={typography.label}>{name}</Text>
            </View>
          ))}
        </View>
        {Object.entries(fontSizes).map(([name, value]) => (
          <Text key={name} style={{ fontSize: value, color: colors.textPrimary }}>
            {name} · {value}
          </Text>
        ))}
      </Card>

      <Card>
        <Text style={typography.heading}>Components</Text>
        <View style={styles.buttons}>
          <Button title="Primary" onPress={() => {}} />
          <Button title="Secondary" variant="secondary" onPress={() => {}} />
        </View>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.lg },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginTop: spacing.md },
  swatchBox: { alignItems: 'center', gap: spacing.xs },
  swatch: {
    width: spacing.xxl + spacing.md,
    height: spacing.xxl + spacing.md,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceMuted,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.sm },
  name: { ...typography.caption, width: 80 },
  bar: { height: spacing.md, borderRadius: radii.sm, backgroundColor: colors.primary },
  buttons: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.md },
});
