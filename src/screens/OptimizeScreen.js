import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppCard from '../components/AppCard';
import AppButton from '../components/AppButton';
import LocationSelector from '../components/LocationSelector';
import StatusBadge from '../components/StatusBadge';
import { MOCK_ROUTES } from '../data/mockRoutes';
import {
  getAvailableLocations,
  optimizeRoutes,
  simulateTraffic,
} from '../utils/routeOptimizer';
import { COLORS, RADIUS, SPACING } from '../utils/theme';

const LOCATIONS = getAvailableLocations();

const TRAFFIC_OPTIONS = [
  { level: 'Low', color: COLORS.success, soft: COLORS.successSoft },
  { level: 'Medium', color: COLORS.warning, soft: COLORS.warningSoft },
  { level: 'High', color: COLORS.danger, soft: COLORS.dangerSoft },
];

/**
 * Optimize screen: traffic simulator, origin/destination picker, prominent
 * recommended route, before-vs-after summary, and side-by-side comparison.
 */
export default function OptimizeScreen() {
  const [origin, setOrigin] = useState('Connaught Place');
  const [destination, setDestination] = useState('Kashmere Gate');
  const [trafficLevel, setTrafficLevel] = useState('Low');
  const [simulatedRoutes, setSimulatedRoutes] = useState(() =>
    simulateTraffic(MOCK_ROUTES, 'Low')
  );
  const [result, setResult] = useState(() =>
    optimizeRoutes(
      'Connaught Place',
      'Kashmere Gate',
      simulateTraffic(MOCK_ROUTES, 'Low')
    )
  );

  // Updates simulated route data, congestion statuses, travel times, and recommendation
  const handleTrafficChange = (level) => {
    setTrafficLevel(level);
    const updatedRoutes = simulateTraffic(MOCK_ROUTES, level);
    setSimulatedRoutes(updatedRoutes);
    setResult(optimizeRoutes(origin, destination, updatedRoutes));
  };

  const handleSwap = () => {
    setOrigin(destination);
    setDestination(origin);
    setResult(optimizeRoutes(destination, origin, simulatedRoutes));
  };

  const handleOptimize = () => {
    setResult(optimizeRoutes(origin, destination, simulatedRoutes));
  };

  const onTimeCount = simulatedRoutes.filter(
    (r) => r.busStatus === 'On Time'
  ).length;
  const delayedCount = simulatedRoutes.filter(
    (r) => r.busStatus === 'Delayed'
  ).length;
  const congestedCount = simulatedRoutes.filter(
    (r) => r.busStatus === 'Congested'
  ).length;

  const recommended = result.routes[0];
  const baseline = result.routes[result.routes.length - 1];
  const alternatives = result.routes.slice(1);

  // Effective trip time = travel time + delay
  const recommendedTotalMin = recommended
    ? recommended.estimatedTimeMin + recommended.delayMin
    : 0;
  const baselineTotalMin = baseline
    ? baseline.estimatedTimeMin + baseline.delayMin
    : 0;
  const estimatedTimeSaved = Math.max(0, baselineTotalMin - recommendedTotalMin);
  const scoreImprovement =
    recommended && baseline
      ? Number((baseline.score - recommended.score).toFixed(1))
      : 0;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Traffic Simulation Section */}
      <AppCard
        title="Traffic Simulation"
        subtitle="Test how route recommendations adapt to changing traffic"
      >
        <View style={styles.segmentedRow}>
          {TRAFFIC_OPTIONS.map((option) => {
            const isSelected = trafficLevel === option.level;
            return (
              <Pressable
                key={option.level}
                onPress={() => handleTrafficChange(option.level)}
                style={[
                  styles.segmentButton,
                  isSelected && {
                    backgroundColor: option.soft,
                    borderColor: option.color,
                  },
                ]}
              >
                <View
                  style={[styles.segmentDot, { backgroundColor: option.color }]}
                />
                <Text
                  style={[
                    styles.segmentText,
                    isSelected && { color: option.color, fontWeight: '700' },
                  ]}
                >
                  {option.level}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.simStatusRow}>
          <Text style={styles.simStatusItem}>
            On Time: <Text style={styles.simBold}>{onTimeCount}</Text>
          </Text>
          <Text style={styles.simStatusItem}>
            Delayed: <Text style={styles.simBold}>{delayedCount}</Text>
          </Text>
          <Text style={styles.simStatusItem}>
            Congested: <Text style={styles.simBold}>{congestedCount}</Text>
          </Text>
        </View>

        <View style={styles.simNotice}>
          <Ionicons
            name="information-circle-outline"
            size={15}
            color={COLORS.blue}
          />
          <Text style={styles.simNoticeText}>
            Data is simulated locally for demonstration purposes (no live API).
          </Text>
        </View>
      </AppCard>

      {/* Route Selection Card */}
      <AppCard
        title="Find Optimal Bus Route"
        subtitle="Weights: Time 40% • Traffic 30% • Road 20% • Delay 10%"
      >
        <LocationSelector
          label="Starting Location"
          value={origin}
          options={LOCATIONS}
          disabledOption={destination}
          onSelect={setOrigin}
          icon="radio-button-on-outline"
        />

        <View style={styles.swapRow}>
          <Pressable style={styles.swapButton} onPress={handleSwap}>
            <Ionicons name="swap-vertical" size={16} color={COLORS.blue} />
            <Text style={styles.swapText}>Swap locations</Text>
          </Pressable>
        </View>

        <LocationSelector
          label="Destination"
          value={destination}
          options={LOCATIONS}
          disabledOption={origin}
          onSelect={setDestination}
          icon="location-outline"
        />

        <AppButton
          title="Optimize Route"
          icon="flash-outline"
          onPress={handleOptimize}
          style={styles.optimizeBtn}
        />
      </AppCard>

      {/* Recommended Route & Summary */}
      {recommended ? (
        <View>
          <Text style={styles.sectionTitle}>Recommended Option</Text>
          <AppCard style={styles.recommendedCard}>
            <View style={styles.recommendedBanner}>
              <View style={styles.bannerLeft}>
                <Ionicons name="trophy" size={15} color={COLORS.success} />
                <Text style={styles.bannerLabel}>Best Choice • Rank #1</Text>
              </View>
              <View style={styles.recommendedPill}>
                <Ionicons
                  name="checkmark-circle"
                  size={14}
                  color={COLORS.white}
                />
                <Text style={styles.recommendedText}>Recommended</Text>
              </View>
            </View>

            <View style={styles.cardHeader}>
              <View style={styles.routeTitleWrap}>
                <View style={styles.busBadge}>
                  <Ionicons name="bus" size={14} color={COLORS.white} />
                  <Text style={styles.busBadgeText}>
                    Bus {recommended.busNumber}
                  </Text>
                </View>
                <Text style={styles.corridorLabel} numberOfLines={1}>
                  {recommended.corridorType}
                </Text>
              </View>
            </View>

            <Text style={styles.routePath} numberOfLines={2}>
              {origin} → {destination}
            </Text>

            <View style={styles.scoreBanner}>
              <View>
                <Text style={styles.scoreLabel}>Optimization Score</Text>
                <Text style={styles.scoreHint}>Lower score = better route</Text>
              </View>
              <View style={styles.scoreValueRow}>
                <Text style={styles.scoreValue}>{recommended.score}</Text>
                <Text style={styles.scoreOutOf}>/100</Text>
              </View>
            </View>

            <RouteMetricsRow route={recommended} />

            {/* Explanation Box */}
            <View style={styles.reasonBox}>
              <View style={styles.reasonHeader}>
                <Ionicons name="bulb-outline" size={16} color={COLORS.navy} />
                <Text style={styles.reasonTitle}>Why this route?</Text>
              </View>
              <Text style={styles.reasonText}>{result.explanation}</Text>
            </View>
          </AppCard>

          {/* Before vs After Optimization Summary */}
          {baseline && baseline.id !== recommended.id ? (
            <View>
              <Text style={styles.sectionTitle}>Before vs After Summary</Text>
              <AppCard>
                <View style={styles.summaryGrid}>
                  <View style={[styles.summaryBox, styles.beforeBox]}>
                    <Text style={styles.summaryTagBefore}>BEFORE (HIGHEST COST)</Text>
                    <Text style={styles.summaryBus}>Bus {baseline.busNumber}</Text>
                    <Text style={styles.summaryStat}>
                      Est. {baselineTotalMin} min total
                    </Text>
                    <Text style={styles.summarySubStat}>
                      Score: {baseline.score} • {baseline.trafficLevel}
                    </Text>
                  </View>

                  <View style={[styles.summaryBox, styles.afterBox]}>
                    <Text style={styles.summaryTagAfter}>AFTER (OPTIMIZED)</Text>
                    <Text style={styles.summaryBus}>
                      Bus {recommended.busNumber}
                    </Text>
                    <Text style={styles.summaryStat}>
                      Est. {recommendedTotalMin} min total
                    </Text>
                    <Text style={styles.summarySubStat}>
                      Score: {recommended.score} • {recommended.trafficLevel}
                    </Text>
                  </View>
                </View>

                <View style={styles.savingsBanner}>
                  <Ionicons
                    name="trending-down-outline"
                    size={16}
                    color={COLORS.success}
                  />
                  <Text style={styles.savingsText}>
                    Estimated Time Saved: {estimatedTimeSaved} min  •  Cost reduced by{' '}
                    {scoreImprovement} pts
                  </Text>
                </View>
              </AppCard>
            </View>
          ) : null}

          {/* Side-by-Side Route Comparison Table */}
          <Text style={styles.sectionTitle}>Route Comparison</Text>
          <AppCard style={styles.comparisonCard}>
            <View style={styles.tableHeader}>
              <Text style={[styles.colBus, styles.tableHeaderText]}>Bus</Text>
              <Text style={[styles.colTime, styles.tableHeaderText]}>Time</Text>
              <Text style={[styles.colTraffic, styles.tableHeaderText]}>Traffic</Text>
              <Text style={[styles.colRoad, styles.tableHeaderText]}>Road</Text>
              <Text style={[styles.colScore, styles.tableHeaderText]}>Score</Text>
            </View>

            {result.routes.map((route, idx) => (
              <View
                key={route.id}
                style={[
                  styles.tableRow,
                  idx === 0 && styles.tableRowWinner,
                ]}
              >
                <Text
                  style={[styles.colBus, styles.tableCellBold]}
                  numberOfLines={1}
                >
                  #{idx + 1} ({route.busNumber})
                </Text>
                <Text style={[styles.colTime, styles.tableCell]} numberOfLines={1}>
                  {route.estimatedTimeMin}m
                </Text>
                <Text
                  style={[styles.colTraffic, styles.tableCell]}
                  numberOfLines={1}
                >
                  {route.trafficLevel}
                </Text>
                <Text style={[styles.colRoad, styles.tableCell]} numberOfLines={1}>
                  {route.roadCondition}
                </Text>
                <Text
                  style={[
                    styles.colScore,
                    styles.tableCellBold,
                    idx === 0 && { color: COLORS.success },
                  ]}
                  numberOfLines={1}
                >
                  {route.score}
                </Text>
              </View>
            ))}
          </AppCard>

          {/* Alternative Routes Detailed Cards */}
          <Text style={styles.sectionTitle}>
            Alternative Routes ({alternatives.length})
          </Text>

          {alternatives.map((route, index) => (
            <AppCard key={route.id} style={styles.altCard}>
              <View style={styles.cardHeader}>
                <View style={styles.routeTitleWrap}>
                  <View style={[styles.busBadge, styles.altBusBadge]}>
                    <Ionicons name="bus" size={14} color={COLORS.white} />
                    <Text style={styles.busBadgeText}>
                      Bus {route.busNumber}
                    </Text>
                  </View>
                  <Text style={styles.corridorLabel} numberOfLines={1}>
                    Option {index + 2} • {route.corridorType}
                  </Text>
                </View>

                <View style={styles.altScorePill}>
                  <Text style={styles.altScoreText}>Score: {route.score}</Text>
                </View>
              </View>

              <RouteMetricsRow route={route} />
            </AppCard>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}

/**
 * Shared metric strip for distance, travel time, traffic, road condition, and status.
 */
function RouteMetricsRow({ route }) {
  return (
    <View style={styles.metricsContainer}>
      <View style={styles.metricsTop}>
        <View style={styles.metricItem}>
          <Ionicons name="navigate-outline" size={15} color={COLORS.blue} />
          <Text style={styles.metricText} numberOfLines={1}>
            {route.distanceKm} km
          </Text>
        </View>
        <View style={styles.metricItem}>
          <Ionicons name="time-outline" size={15} color={COLORS.navyLight} />
          <Text style={styles.metricText} numberOfLines={1}>
            {route.estimatedTimeMin} min
          </Text>
        </View>
        <View style={styles.metricItem}>
          <Ionicons
            name="construct-outline"
            size={15}
            color={COLORS.textSecondary}
          />
          <Text style={styles.metricText} numberOfLines={1}>
            Road: {route.roadCondition}
          </Text>
        </View>
      </View>
      <View style={styles.metricsBottom}>
        <StatusBadge
          level={route.trafficLevel}
          label={`Traffic: ${route.trafficLevel}`}
        />
        <Text style={styles.delayText} numberOfLines={1}>
          {route.busStatus} •{' '}
          {route.delayMin > 0 ? `+${route.delayMin} min delay` : 'No delay'}
        </Text>
      </View>
    </View>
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
  segmentedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  segmentButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingVertical: 10,
    marginHorizontal: 3,
  },
  segmentDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  simStatusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  simStatusItem: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  simBold: {
    fontWeight: '700',
    color: COLORS.navy,
  },
  simNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 7,
    marginTop: 6,
  },
  simNoticeText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginLeft: 6,
    flex: 1,
  },
  swapRow: {
    alignItems: 'flex-end',
    marginBottom: SPACING.xs,
  },
  swapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 2,
  },
  swapText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.blue,
    marginLeft: 4,
  },
  optimizeBtn: {
    marginTop: SPACING.xs,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.navy,
    marginTop: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  recommendedCard: {
    borderColor: COLORS.success,
    borderWidth: 1.5,
  },
  recommendedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.successSoft,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
    marginBottom: SPACING.sm,
  },
  bannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.success,
    marginLeft: 6,
  },
  altCard: {
    marginBottom: SPACING.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  routeTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.xs,
  },
  busBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.navy,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 5,
    borderRadius: RADIUS.sm,
    marginRight: SPACING.xs,
  },
  altBusBadge: {
    backgroundColor: COLORS.navyLight,
  },
  busBadgeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
  corridorLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    flex: 1,
  },
  recommendedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.success,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.lg,
  },
  recommendedText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.white,
    marginLeft: 4,
  },
  altScorePill: {
    backgroundColor: COLORS.blueSoft,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.lg,
  },
  altScoreText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.navy,
  },
  routePath: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: SPACING.sm,
  },
  scoreBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  scoreLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navy,
  },
  scoreHint: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  scoreValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  scoreValue: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.success,
  },
  scoreOutOf: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginLeft: 2,
  },
  metricsContainer: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
  },
  metricsTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metricText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginLeft: 4,
  },
  metricsBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  delayText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    flexShrink: 1,
    marginLeft: SPACING.xs,
  },
  reasonBox: {
    backgroundColor: COLORS.blueSoft,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    marginTop: SPACING.sm,
  },
  reasonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  reasonTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navy,
    marginLeft: 6,
  },
  reasonText: {
    fontSize: 12,
    color: COLORS.textPrimary,
    lineHeight: 18,
  },
  summaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  summaryBox: {
    flex: 1,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    borderWidth: 1,
  },
  beforeBox: {
    backgroundColor: COLORS.dangerSoft,
    borderColor: '#FECACA',
  },
  afterBox: {
    backgroundColor: COLORS.successSoft,
    borderColor: '#BBF7D0',
  },
  summaryTagBefore: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.danger,
    marginBottom: 4,
  },
  summaryTagAfter: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.success,
    marginBottom: 4,
  },
  summaryBus: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.navy,
  },
  summaryStat: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  summarySubStat: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  savingsBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 8,
    marginTop: SPACING.sm,
  },
  savingsText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.success,
    marginLeft: 6,
    flex: 1,
  },
  comparisonCard: {
    paddingVertical: SPACING.sm,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tableHeaderText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tableRowWinner: {
    backgroundColor: COLORS.successSoft,
    borderRadius: RADIUS.sm,
    borderBottomWidth: 0,
    marginTop: 4,
  },
  tableCell: {
    fontSize: 12,
    color: COLORS.textPrimary,
  },
  tableCellBold: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.navy,
  },
  colBus: {
    flex: 1.5,
  },
  colTime: {
    flex: 0.9,
    textAlign: 'center',
  },
  colTraffic: {
    flex: 1.1,
    textAlign: 'center',
  },
  colRoad: {
    flex: 1.1,
    textAlign: 'center',
  },
  colScore: {
    flex: 0.9,
    textAlign: 'right',
  },
});
