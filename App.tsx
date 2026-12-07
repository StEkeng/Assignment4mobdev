import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import FlexboxLayoutScreen from './src/screens/FlexboxLayoutScreen';
import ListPerformanceScreen from './src/screens/ListPerformanceScreen';
import PlatformCardScreen from './src/screens/PlatformCardScreen';
import TokensScreen from './src/screens/TokensScreen';
import { colors, fontSizes, fontWeights, sizes, spacing } from './src/theme';

const TABS = [
  { key: 'list', label: '1 List', Screen: ListPerformanceScreen },
  { key: 'flex', label: '2 Flexbox', Screen: FlexboxLayoutScreen },
  { key: 'card', label: '3 Card', Screen: PlatformCardScreen },
  { key: 'tokens', label: '4 Tokens', Screen: TokensScreen },
] as const;

export default function App() {
  const [active, setActive] = useState<(typeof TABS)[number]['key']>('list');
  const { Screen } = TABS.find((t) => t.key === active)!;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.root} edges={['top', 'left', 'right', 'bottom']}>
        <View style={styles.tabBar}>
          {TABS.map((tab) => {
            const selected = tab.key === active;
            return (
              <Pressable
                key={tab.key}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                onPress={() => setActive(tab.key)}
                style={[styles.tab, selected && styles.tabSelected]}
              >
                <Text style={[styles.tabLabel, selected && styles.tabLabelSelected]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <View style={styles.content}>
          <Screen />
        </View>
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  tabBar: {
    height: sizes.tabBarHeight,
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabSelected: { borderBottomColor: colors.primary },
  tabLabel: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    color: colors.textSecondary,
  },
  tabLabelSelected: { color: colors.primary, fontWeight: fontWeights.semibold },
  content: { flex: 1 },
});
