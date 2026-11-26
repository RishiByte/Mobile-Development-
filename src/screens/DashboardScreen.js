import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppCard from '../components/AppCard';
import AppButton from '../components/AppButton';
import { MOCK_ROUTES } from '../data/mockRoutes';
import { COLORS, RADIUS, SPACING } from '../utils/theme';

/**
 * Dashboard screen: gives a quick system snapshot and navigation shortcuts.
 */
export default function DashboardScreen({ navigation }) {
  const totalRoutes = MOCK_ROUTES.length;
  const highRiskCount = MOCK_ROUTES.filter(
    (route) => route.bunchingRisk === 'High'
  ).length;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      <View style={styles.banner}>
        <View style={styles.bannerHeader}>
          <Ionicons name="bus" size={24} color={COLORS.white} />
          <Text style={styles.bannerTitle}>RouteWise Control</Text>
        </View>
        <Text style={styles.bannerSubtitle}>
          Smart bus route monitoring to reduce delays and prevent bus bunching.
        </Text>
      </View>

      <View style={styles.statsRow}>
        <AppCard style={[styles.statCard, styles.statCardLeft]}>
          <Text style={styles.statValue}>{totalRoutes}</Text>
          <Text style={styles.statLabel}>Active Routes</Text>
        </AppCard>
        <AppCard style={styles.statCard}>
          <Text style={[styles.statValue, { color: COLORS.danger }]}>
            {highRiskCount}
          </Text>
          <Text style={styles.statLabel}>Bunching Alerts</Text>
        </AppCard>
      </View>

      <AppCard
        title="Quick Actions"
        subtitle="Inspect route conditions or preview route optimization."
      >
        <AppButton
          title="View Bus Routes"
          icon="map-outline"
          onPress={() => navigation.navigate('Routes')}
          style={styles.actionButton}
        />
        <AppButton
          title="Go to Optimize"
          icon="flash-outline"
          variant="outline"
          onPress={() => navigation.navigate('Optimize')}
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
  banner: {
    backgroundColor: COLORS.navy,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  bannerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '700',
    marginLeft: SPACING.sm,
  },
  bannerSubtitle: {
    color: COLORS.blueSoft,
    fontSize: 14,
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statCardLeft: {
    marginRight: SPACING.sm,
  },
  statValue: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.blue,
  },
  statLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  actionButton: {
    marginBottom: SPACING.sm,
  },
});
