import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, sizes, spacing, typography } from '../theme';

export type Item = {
  id: string;
  title: string;
  subtitle: string;
  initials: string;
};

const AVATAR_COLORS = [colors.primary, colors.success, colors.warning, colors.danger] as const;

function ListRowBase({ item, index }: { item: Item; index: number }) {
  return (
    <View style={styles.row}>
      <View style={[styles.avatar, { backgroundColor: AVATAR_COLORS[index % AVATAR_COLORS.length] }]}>
        <Text style={styles.initials}>{item.initials}</Text>
      </View>
      <View style={styles.texts}>
        <Text style={typography.body} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={typography.caption} numberOfLines={1}>
          {item.subtitle}
        </Text>
      </View>
      <Text style={typography.label}>#{index + 1}</Text>
    </View>
  );
}

export const ListRow = memo(ListRowBase);

const styles = StyleSheet.create({
  row: {
    height: sizes.listRow,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: sizes.avatar,
    height: sizes.avatar,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: { ...typography.label, color: colors.textInverse },
  texts: { flex: 1 },
});
