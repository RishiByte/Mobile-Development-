import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppCard from '../components/AppCard';
import AppButton from '../components/AppButton';
import StatusBadge from '../components/StatusBadge';
import { MOCK_ROUTES } from '../data/mockRoutes';
import { COLORS, SPACING } from '../utils/theme';

/**
 * Optimize screen: previews routes flagged for optimization.
 */
export default function OptimizeScreen({ navigation }) {
  const highTrafficRoutes = MOCK_ROUTES.filter(
    (r) => r.trafficLevel === 'High'
  );

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <AppCard
        title="Route Optimization"
        subtitle="Dynamic headway balancing and delay reduction"
      >
        <Text style={styles.bodyText}>
          RouteWise evaluates traffic level, road condition, travel time, and
          delays to detect bus bunching and suggest route adjustments.
        </Text>

        <View style={styles.priorityHeader}>
          <Ionicons name="warning-outline" size={16} color={COLORS.danger} />
          <Text style={styles.priorityTitle}>
            Routes needing attention ({highTrafficRoutes.length})
          </Text>
        </View>

        {highTrafficRoutes.map((route) => (
          <View key={route.id} style={styles.routeItem}>
            <Text style={styles.routeText}>
              Bus {route.busNumber} • {route.origin} → {route.destination}
            </Text>
            <StatusBadge level={route.trafficLevel} />
          </View>
        ))}

        <AppButton
          title="View All Routes"
          icon="bus-outline"
          variant="secondary"
          onPress={() => navigation.navigate('Routes')}
          style={styles.button}
        />
      </AppCard>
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
  bodyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.md,
  },
  priorityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  priorityTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.navy,
    marginLeft: 6,
  },
  routeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.xs,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  routeText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textPrimary,
    flex: 1,
    marginRight: SPACING.sm,
  },
  button: {
    marginTop: SPACING.md,
  },
});
