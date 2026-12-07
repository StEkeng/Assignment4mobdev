import { ComponentRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { FlatList, ListRenderItem, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { FpsMeter } from '../components/FpsMeter';
import { Item, ListRow } from '../components/ListRow';
import { runAutoScroll, ScrollStats } from '../lib/benchmark';
import { colors, radii, sizes, spacing, typography } from '../theme';

const ITEM_COUNT = 1000;
const SCROLL_DURATION_MS = 5000;

type Mode = 'scrollview' | 'flatlist';

type ListHandle = {
  scrollTo: (y: number) => void;
  getMaxOffset: () => number;
};

function makeItems(): Item[] {
  return Array.from({ length: ITEM_COUNT }, (_, i) => ({
    id: String(i),
    title: `Item number ${i + 1}`,
    subtitle: `Row ${i + 1} of ${ITEM_COUNT}`,
    initials: String((i + 1) % 100).padStart(2, '0'),
  }));
}

type BigListProps = {
  mode: Mode;
  items: Item[];
  onFirstContent: (ms: number) => void;
  handleRef: Ref<ListHandle>;
};

/** Renders the same 1,000 rows with either ScrollView or FlatList. */
const BigList = memo(function BigList({ mode, items, onFirstContent, handleRef }: BigListProps) {
  const t0 = useRef(performance.now());
  const reported = useRef(false);
  const viewportHeight = useRef(0);
  const scrollViewRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const flatListRef = useRef<FlatList<Item>>(null);

  useImperativeHandle(handleRef, () => ({
    scrollTo: (y: number) => {
      if (mode === 'scrollview') scrollViewRef.current?.scrollTo({ y, animated: false });
      else flatListRef.current?.scrollToOffset({ offset: y, animated: false });
    },
    getMaxOffset: () => Math.max(0, items.length * sizes.listRow - viewportHeight.current),
  }));

  const reportOnce = useCallback(() => {
    if (reported.current) return;
    reported.current = true;
    onFirstContent(performance.now() - t0.current);
  }, [onFirstContent]);

  const renderItem: ListRenderItem<Item> = useCallback(
    ({ item, index }) => <ListRow item={item} index={index} />,
    [],
  );
  const getItemLayout = useCallback(
    (_: ArrayLike<Item> | null | undefined, index: number) => ({
      length: sizes.listRow,
      offset: sizes.listRow * index,
      index,
    }),
    [],
  );

  const onLayout = (e: { nativeEvent: { layout: { height: number } } }) => {
    viewportHeight.current = e.nativeEvent.layout.height;
  };

  if (mode === 'scrollview') {
    return (
      <ScrollView
        ref={scrollViewRef}
        style={styles.list}
        onLayout={onLayout}
        onContentSizeChange={reportOnce}
      >
        {items.map((item, i) => (
          <ListRow key={item.id} item={item} index={i} />
        ))}
      </ScrollView>
    );
  }

  return (
    <FlatList
      ref={flatListRef}
      style={styles.list}
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      getItemLayout={getItemLayout}
      initialNumToRender={12}
      maxToRenderPerBatch={10}
      windowSize={7}
      removeClippedSubviews
      onLayout={onLayout}
      onContentSizeChange={reportOnce}
    />
  );
});

export default function ListPerformanceScreen() {
  const [mode, setMode] = useState<Mode>('flatlist');
  const [mountMs, setMountMs] = useState<Record<Mode, number | null>>({
    scrollview: null,
    flatlist: null,
  });
  const [results, setResults] = useState<Record<Mode, ScrollStats | null>>({
    scrollview: null,
    flatlist: null,
  });
  const [running, setRunning] = useState(false);

  const items = useMemo(makeItems, []);
  const handleRef = useRef<ListHandle>(null);

  const onFirstContent = useCallback(
    (ms: number) => setMountMs((prev) => ({ ...prev, [mode]: ms })),
    [mode],
  );

  const runTest = async () => {
    const handle = handleRef.current;
    if (!handle || running) return;
    setRunning(true);
    const stats = await runAutoScroll({
      durationMs: SCROLL_DURATION_MS,
      maxOffset: handle.getMaxOffset(),
      scrollTo: handle.scrollTo,
    });
    setResults((prev) => ({ ...prev, [mode]: stats }));
    setRunning(false);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.toolbar}>
        <View style={styles.toggle}>
          <Button
            title="FlatList"
            variant={mode === 'flatlist' ? 'primary' : 'secondary'}
            disabled={running}
            onPress={() => setMode('flatlist')}
          />
          <Button
            title="ScrollView"
            variant={mode === 'scrollview' ? 'primary' : 'secondary'}
            disabled={running}
            onPress={() => setMode('scrollview')}
          />
        </View>
        <FpsMeter />
      </View>

      <View style={styles.listWrap}>
        {/* key remounts the list so mount time is measured fresh per mode */}
        <BigList
          key={mode}
          mode={mode}
          items={items}
          onFirstContent={onFirstContent}
          handleRef={handleRef}
        />
      </View>

      <Card elevation="sm" style={styles.results}>
        <View style={styles.resultsHeader}>
          <Text style={typography.heading}>Results ({ITEM_COUNT} rows)</Text>
          <Button
            title={running ? 'Scrolling…' : `Auto-scroll ${SCROLL_DURATION_MS / 1000}s`}
            disabled={running}
            onPress={runTest}
          />
        </View>
        <View style={styles.table}>
          <ResultRow label="" a="FlatList" b="ScrollView" head />
          <ResultRow
            label="Time to first content"
            a={fmtMs(mountMs.flatlist)}
            b={fmtMs(mountMs.scrollview)}
          />
          <ResultRow
            label="Avg JS fps"
            a={fmtNum(results.flatlist?.avgFps)}
            b={fmtNum(results.scrollview?.avgFps)}
          />
          <ResultRow
            label="Min JS fps"
            a={fmtNum(results.flatlist?.minFps)}
            b={fmtNum(results.scrollview?.minFps)}
          />
          <ResultRow
            label="Slow frames (>25ms)"
            a={results.flatlist ? String(results.flatlist.slowFrames) : '–'}
            b={results.scrollview ? String(results.scrollview.slowFrames) : '–'}
          />
        </View>
        <Text style={typography.caption}>
          For UI-thread fps, open the Dev Menu → “Show Perf Monitor” (Android: Dev Menu →
          Perf Monitor; iOS: Cmd+D / shake) and run the auto-scroll in each mode.
        </Text>
      </Card>
    </View>
  );
}

function ResultRow({ label, a, b, head }: { label: string; a: string; b: string; head?: boolean }) {
  const textStyle = head ? typography.label : typography.body;
  return (
    <View style={styles.tableRow}>
      <Text style={[styles.cellLabel, textStyle]}>{label}</Text>
      <Text style={[styles.cell, textStyle]}>{a}</Text>
      <Text style={[styles.cell, textStyle]}>{b}</Text>
    </View>
  );
}

const fmtMs = (v: number | null) => (v == null ? '–' : `${v.toFixed(0)} ms`);
const fmtNum = (v: number | undefined) => (v == null ? '–' : v.toFixed(1));

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    gap: spacing.md,
  },
  toggle: { flexDirection: 'row', gap: spacing.sm },
  listWrap: {
    flex: 1,
    marginHorizontal: spacing.md,
    borderRadius: radii.md,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  list: { flex: 1 },
  results: { margin: spacing.md, gap: spacing.md },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  table: { gap: spacing.xs },
  tableRow: { flexDirection: 'row', alignItems: 'center' },
  cellLabel: { flex: 2 },
  cell: { flex: 1, textAlign: 'right' },
});
