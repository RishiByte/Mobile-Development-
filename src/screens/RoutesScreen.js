import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import RouteCard from '../components/RouteCard';
import { MOCK_ROUTES } from '../data/mockRoutes';
import { COLORS, SPACING } from '../utils/theme';

/**
 * Routes screen: lists all monitored bus routes using reusable RouteCard.
 */
export default function RoutesScreen() {
  const totalBuses = MOCK_ROUTES.reduce((sum, r) => sum + r.busesCount, 0);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>All Active Bus Routes</Text>
        <Text style={styles.summaryText}>
          {MOCK_ROUTES.length} routes • {totalBuses} buses
        </Text>
      </View>

      {MOCK_ROUTES.map((route) => (
        <RouteCard key={route.id} route={route} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.navy,
  },
  summaryText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
});
