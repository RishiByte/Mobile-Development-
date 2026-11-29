import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AppCard from '../components/AppCard';
import AppButton from '../components/AppButton';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import RouteCard from '../components/RouteCard';
import { MOCK_ROUTES } from '../data/mockRoutes';
import { formatReadableDate, getGreeting } from '../utils/formatters';
import { COLORS, RADIUS, SPACING } from '../utils/theme';

/**
 * Dashboard screen: modern transit overview with KPIs, traffic summary,
 * active route previews, and quick access to route optimization.
 */
export default function DashboardScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const now = new Date();
  const greeting = getGreeting(now);
  const formattedDate = formatReadableDate(now);

  const totalBuses = MOCK_ROUTES.reduce((sum, r) => sum + r.busesCount, 0);
  const activeRoutes = MOCK_ROUTES.length;
  const delayedBuses = MOCK_ROUTES.reduce((sum, r) => sum + r.delayedBuses, 0);
  const congestedRoutes = MOCK_ROUTES.filter(
    (r) => r.trafficLevel === 'High'
  ).length;

  const lowCount = MOCK_ROUTES.filter((r) => r.trafficLevel === 'Low').length;
  const moderateCount = MOCK_ROUTES.filter(
    (r) => r.trafficLevel === 'Medium' || r.trafficLevel === 'Moderate'
  ).length;
  const highCount = congestedRoutes;

  // Overall network status based on congested vs smooth routes
  const overallTraffic =
    highCount >= 4 ? 'High' : highCount > 0 ? 'Moderate' : 'Low';

  const previewRoutes = MOCK_ROUTES.slice(0, 3);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Navy Header */}
      <View style={[styles.header, { paddingTop: insets.top + SPACING.md }]}>
        <View style={styles.headerTopRow}>
          <View style={styles.brandRow}>
            <View style={styles.logoBox}>
              <Ionicons name="bus" size={20} color={COLORS.white} />
            </View>
            <View style={styles.brandTextWrap}>
              <Text style={styles.appTitle} numberOfLines={1}>
                RouteWise
              </Text>
              <Text style={styles.appSubtitle} numberOfLines={1}>
                Smart Transit Management
              </Text>
            </View>
          </View>
          <StatusBadge level={overallTraffic} label={`Traffic: ${overallTraffic}`} />
        </View>

        <View style={styles.greetingBar}>
          <Ionicons name="calendar-outline" size={14} color={COLORS.blueSoft} />
          <Text style={styles.greetingText} numberOfLines={1}>
            {greeting}  •  {formattedDate}
          </Text>
        </View>
      </View>

      <View style={styles.body}>
        {/* 2x2 Statistic Cards */}
        <View style={styles.statsRow}>
          <StatCard
            icon="bus-outline"
            label="Total buses"
            value={totalBuses}
            accentColor={COLORS.blue}
            tintColor={COLORS.blueSoft}
            style={styles.statLeft}
          />
          <StatCard
            icon="git-branch-outline"
            label="Active routes"
            value={activeRoutes}
            accentColor={COLORS.navy}
            tintColor={COLORS.blueSoft}
          />
        </View>

        <View style={styles.statsRow}>
          <StatCard
            icon="time-outline"
            label="Delayed buses"
            value={delayedBuses}
            accentColor={COLORS.warning}
            tintColor={COLORS.warningSoft}
            style={styles.statLeft}
          />
          <StatCard
            icon="warning-outline"
            label="Congested routes"
            value={congestedRoutes}
            accentColor={COLORS.danger}
            tintColor={COLORS.dangerSoft}
          />
        </View>

        {/* Traffic Overview Section */}
        <Text style={styles.sectionTitle}>Traffic Overview</Text>
        <AppCard>
          <View style={styles.overviewHeader}>
            <View style={styles.overviewTitleWrap}>
              <Ionicons name="speedometer-outline" size={18} color={COLORS.navy} />
              <Text style={styles.overviewHeading}>Network Traffic Level</Text>
            </View>
            <StatusBadge level={overallTraffic} />
          </View>

          <Text style={styles.overviewDesc}>
            {congestedRoutes} of {activeRoutes} routes are experiencing heavy
            congestion, creating bunching risk on peak corridors.
          </Text>

          <View style={styles.levelGrid}>
            <View style={styles.levelBox}>
              <StatusBadge level="Low" />
              <Text style={styles.levelCount}>{lowCount} routes</Text>
            </View>
            <View style={styles.levelBox}>
              <StatusBadge level="Moderate" />
              <Text style={styles.levelCount}>{moderateCount} routes</Text>
            </View>
            <View style={styles.levelBox}>
              <StatusBadge level="High" />
              <Text style={styles.levelCount}>{highCount} routes</Text>
            </View>
          </View>
        </AppCard>

        {/* Active Bus Routes Section */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Active Bus Routes</Text>
          <Pressable onPress={() => navigation.navigate('Routes')}>
            <Text style={styles.seeAllLink}>See all ({activeRoutes})</Text>
          </Pressable>
        </View>

        {previewRoutes.map((route) => (
          <RouteCard key={route.id} route={route} />
        ))}

        {/* Primary CTA */}
        <AppButton
          title="Optimize Routes"
          icon="flash-outline"
          onPress={() => navigation.navigate('Optimize')}
          style={styles.optimizeButton}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: SPACING.xl,
  },
  header: {
    backgroundColor: COLORS.navy,
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.lg,
    borderBottomLeftRadius: RADIUS.lg,
    borderBottomRightRadius: RADIUS.lg,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.sm,
  },
  brandTextWrap: {
    flex: 1,
  },
  logoBox: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  appTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  appSubtitle: {
    color: COLORS.blueSoft,
    fontSize: 12,
    fontWeight: '500',
  },
  greetingBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.md,
    backgroundColor: COLORS.navyLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 8,
    borderRadius: RADIUS.sm,
  },
  greetingText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '500',
    marginLeft: 6,
  },
  body: {
    padding: SPACING.md,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statLeft: {
    marginRight: SPACING.sm,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.xs,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.navy,
    marginTop: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  seeAllLink: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.blue,
    marginBottom: SPACING.sm,
  },
  overviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  overviewTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  overviewHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.navy,
    marginLeft: 6,
  },
  overviewDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
    marginBottom: SPACING.sm,
  },
  levelGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
  },
  levelBox: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.xs,
    alignItems: 'center',
  },
  levelCount: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.navy,
    marginTop: 4,
  },
  optimizeButton: {
    marginTop: SPACING.sm,
  },
});
