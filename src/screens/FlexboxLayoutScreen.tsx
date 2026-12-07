import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { darkColors, fontSizes, fontWeights, radii, sizes, spacing } from '../theme';

/**
 * Midsemester Figma screen (energy investing home), built with Flexbox only.
 * No absolute positioning and no Dimensions maths.
 *
 *  - Root: a column. Header and footer have fixed heights; the body is
 *    `flex: 1` and scrolls inside the remaining space.
 *  - Header: summary card, a row with `flex: 1` text block and an illustration.
 *  - Body: map card, then two titled sections of horizontally scrolling cards
 *    (each section title is a row with `space-between`).
 *  - Footer: a row of four equal `flex: 1` tabs.
 *
 * The photos in the design are drawn as solid colour blocks.
 */

const STOCKS = [
  { name: 'Millmando', tag: '0.523', returns: '15.8% returns in 3 months', color: darkColors.imageSunset },
  { name: 'Millmando', tag: '0.267', returns: '7.5% returns in 9 months', color: darkColors.imageSolar },
  { name: 'Millmando', tag: '0.301', returns: '9.1% returns in 6 months', color: darkColors.imageSunset },
];

const ACTIVE = [
  { key: 'a', color: darkColors.imageBuilding },
  { key: 'b', color: darkColors.imagePanel },
  { key: 'c', color: darkColors.imageBuilding },
];

const TABS = [
  { label: 'Home', glyph: '⌂', active: false },
  { label: 'Energy', glyph: 'ϟ', active: false },
  { label: 'Invest', glyph: '▲', active: true },
  { label: 'Feed', glyph: '▤', active: false },
];

export default function FlexboxLayoutScreen() {
  return (
    <View style={styles.root}>
      {/* ---------- header ---------- */}
      <View style={styles.header}>
        <View style={styles.summary}>
          <View style={styles.summaryText}>
            <View style={styles.pill}>
              <Text style={styles.pillText}>5.0416 aggregated increase</Text>
            </View>
            <Text style={styles.muted}>Total investment</Text>
            <Text style={styles.amount}>$4,251.56</Text>
          </View>
          <View style={styles.illustration}>
            <View style={styles.coinTop} />
            <View style={styles.coinStack}>
              <View style={styles.coin} />
              <View style={styles.coin} />
              <View style={styles.coin} />
            </View>
          </View>
          <View style={styles.infoWrap}>
            <View style={styles.info}>
              <Text style={styles.infoText}>i</Text>
            </View>
          </View>
        </View>
      </View>

      {/* ---------- scrollable body ---------- */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <View style={styles.map}>
          <View style={styles.mapRowTop}>
            <View style={styles.mapDot} />
          </View>
          <View style={styles.mapRowBottom}>
            <View style={styles.mapDot} />
          </View>
        </View>

        <SectionTitle title="Available Stocks" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hRow}>
          {STOCKS.map((s, i) => (
            <View key={i} style={styles.stockCard}>
              <View style={[styles.photo, { backgroundColor: s.color }]} />
              <View style={styles.stockMeta}>
                <Text style={styles.stockName}>{s.name}</Text>
                <Text style={styles.stockTag}>{s.tag}</Text>
              </View>
              <Text style={styles.stockReturns}>{s.returns}</Text>
            </View>
          ))}
        </ScrollView>

        <SectionTitle title="Active investments" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hRow}>
          {ACTIVE.map((a) => (
            <View key={a.key} style={styles.activeCard}>
              <View style={[styles.photo, styles.activePhoto, { backgroundColor: a.color }]} />
            </View>
          ))}
        </ScrollView>
      </ScrollView>

      {/* ---------- fixed footer ---------- */}
      <View style={styles.footer}>
        {TABS.map((t) => (
          <View key={t.label} style={styles.tab}>
            <Text style={[styles.glyph, t.active && styles.tabActive]}>{t.glyph}</Text>
            <Text style={[styles.tabLabel, t.active && styles.tabActive]}>{t.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionText}>{title}</Text>
      <Text style={styles.seeAll}>See all ›</Text>
    </View>
  );
}

const CARD_WIDTH = sizes.avatar * 3 + spacing.lg; // 136

const styles = StyleSheet.create({
  root: { flex: 1, flexDirection: 'column', backgroundColor: darkColors.background },

  // header
  header: { padding: spacing.lg, paddingBottom: spacing.sm },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
    borderRadius: radii.lg,
    backgroundColor: darkColors.card,
  },
  summaryText: { flex: 1, gap: spacing.xs, alignItems: 'flex-start' },
  pill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.pill,
    backgroundColor: darkColors.cardAlt,
  },
  pillText: { fontSize: fontSizes.xs, color: darkColors.positive },
  muted: { fontSize: fontSizes.xs, color: darkColors.textMuted },
  amount: { fontSize: fontSizes.lg, fontWeight: fontWeights.bold, color: darkColors.text },
  illustration: { alignItems: 'center', justifyContent: 'flex-end', gap: spacing.xs },
  coinTop: {
    width: spacing.xl,
    height: spacing.xl,
    borderRadius: radii.pill,
    backgroundColor: darkColors.accent,
  },
  coinStack: { alignItems: 'center', gap: spacing.xxs },
  coin: {
    width: spacing.xxl,
    height: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: darkColors.accent,
    opacity: 0.8,
  },
  infoWrap: { alignSelf: 'flex-start', marginLeft: spacing.sm },
  info: {
    width: spacing.lg,
    height: spacing.lg,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: darkColors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: { fontSize: fontSizes.xs, color: darkColors.textMuted },

  // body
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, gap: spacing.md },
  map: {
    height: sizes.listRow * 2,
    justifyContent: 'space-between',
    padding: spacing.lg,
    borderRadius: radii.lg,
    backgroundColor: darkColors.card,
  },
  mapRowTop: { flexDirection: 'row', justifyContent: 'center' },
  mapRowBottom: { flexDirection: 'row', justifyContent: 'flex-end' },
  mapDot: {
    width: spacing.lg,
    height: spacing.md,
    borderRadius: radii.sm,
    backgroundColor: darkColors.mapDot,
  },
  sectionTitle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionText: { fontSize: fontSizes.sm, fontWeight: fontWeights.medium, color: darkColors.text },
  seeAll: { fontSize: fontSizes.xs, color: darkColors.text },
  hRow: { gap: spacing.md },
  stockCard: {
    width: CARD_WIDTH,
    padding: spacing.sm,
    gap: spacing.xs,
    borderRadius: radii.md,
    backgroundColor: darkColors.card,
  },
  photo: { height: sizes.listRow, borderRadius: radii.sm },
  activePhoto: { height: sizes.listRow * 2 },
  stockMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stockName: { fontSize: fontSizes.xs, fontWeight: fontWeights.medium, color: darkColors.text },
  stockTag: { fontSize: fontSizes.xs, color: darkColors.textMuted },
  stockReturns: { fontSize: fontSizes.xs, color: darkColors.textMuted },
  activeCard: {
    width: CARD_WIDTH,
    padding: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: darkColors.card,
  },

  // footer
  footer: {
    height: sizes.footer,
    flexDirection: 'row',
    backgroundColor: darkColors.background,
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.xxs },
  glyph: { fontSize: fontSizes.md, color: darkColors.tabInactive },
  tabLabel: { fontSize: fontSizes.xs, color: darkColors.tabInactive },
  tabActive: { color: darkColors.text },
});
