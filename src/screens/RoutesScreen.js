import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppCard from '../components/AppCard';
import { MOCK_ROUTES } from '../data/mockRoutes';
import { COLORS, RADIUS, SPACING } from '../utils/theme';

/**
 * Routes screen: displays current mock bus routes and road/traffic status.
 */
export default function RoutesScreen() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.sectionTitle}>Monitored Bus Routes</Text>

      {MOCK_ROUTES.map((route) => (
        <AppCard
          key={route.id}
          title={`Route ${route.code}: ${route.name}`}
          subtitle={`Traffic: ${route.traffic}  •  Road: ${route.roadCondition}`}
        >
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={16} color={COLORS.blue} />
              <Text style={styles.metaText}>{route.travelTimeMin} min</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="alert-circle-outline" size={16} color={COLORS.warning} />
              <Text style={styles.metaText}>Delay: {route.delayMin} min</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{route.bunchingRisk} Risk</Text>
            </View>
          </View>
        </AppCard>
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
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: SPACING.md,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 13,
    color: COLORS.textPrimary,
    marginLeft: 4,
  },
  badge: {
    backgroundColor: COLORS.blueSoft,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.navy,
  },
});
