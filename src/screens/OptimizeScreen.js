import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppCard from '../components/AppCard';
import AppButton from '../components/AppButton';
import LocationSelector from '../components/LocationSelector';
import StatusBadge from '../components/StatusBadge';
import {
  getAvailableLocations,
  optimizeRoutes,
} from '../utils/routeOptimizer';
import { COLORS, RADIUS, SPACING } from '../utils/theme';

const LOCATIONS = getAvailableLocations();

/**
 * Optimize screen: lets users pick origin and destination, runs the
 * weighted scoring optimizer, highlights the recommended route, and compares alternatives.
 */
export default function OptimizeScreen() {
  const [origin, setOrigin] = useState('Connaught Place');
  const [destination, setDestination] = useState('Kashmere Gate');
  const [result, setResult] = useState(() =>
    optimizeRoutes('Connaught Place', 'Kashmere Gate')
  );

  const handleSwap = () => {
    setOrigin(destination);
    setDestination(origin);
    setResult(optimizeRoutes(destination, origin));
  };

  const handleOptimize = () => {
    setResult(optimizeRoutes(origin, destination));
  };

  const recommended = result.routes[0];
  const alternatives = result.routes.slice(1);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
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

      {/* Recommended Route Highlight */}
      {recommended ? (
        <View>
          <Text style={styles.sectionTitle}>Recommended Option</Text>
          <AppCard style={styles.recommendedCard}>
            <View style={styles.cardHeader}>
              <View style={styles.routeTitleWrap}>
                <View style={styles.busBadge}>
                  <Ionicons name="bus" size={14} color={COLORS.white} />
                  <Text style={styles.busBadgeText}>
                    Bus {recommended.busNumber}
                  </Text>
                </View>
                <Text style={styles.corridorLabel}>
                  {recommended.corridorType}
                </Text>
              </View>

              <View style={styles.recommendedPill}>
                <Ionicons
                  name="checkmark-circle"
                  size={14}
                  color={COLORS.success}
                />
                <Text style={styles.recommendedText}>Recommended</Text>
              </View>
            </View>

            <Text style={styles.routePath}>
              {origin} → {destination}
            </Text>

            <View style={styles.scoreBanner}>
              <View>
                <Text style={styles.scoreLabel}>Optimization Score</Text>
                <Text style={styles.scoreHint}>Lower score = better route</Text>
              </View>
              <Text style={styles.scoreValue}>{recommended.score}</Text>
            </View>

            <RouteMetricsRow route={recommended} />

            {/* Explanation Box */}
            <View style={styles.reasonBox}>
              <View style={styles.reasonHeader}>
                <Ionicons
                  name="bulb-outline"
                  size={16}
                  color={COLORS.navy}
                />
                <Text style={styles.reasonTitle}>Why this route?</Text>
              </View>
              <Text style={styles.reasonText}>{result.explanation}</Text>
            </View>
          </AppCard>

          {/* Alternative Routes Comparison */}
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
                  <Text style={styles.corridorLabel}>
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
 * Shared metric strip for distance, travel time, traffic, and road condition.
 */
function RouteMetricsRow({ route }) {
  return (
    <View style={styles.metricsContainer}>
      <View style={styles.metricsTop}>
        <View style={styles.metricItem}>
          <Ionicons name="navigate-outline" size={15} color={COLORS.blue} />
          <Text style={styles.metricText}>{route.distanceKm} km</Text>
        </View>
        <View style={styles.metricItem}>
          <Ionicons name="time-outline" size={15} color={COLORS.navyLight} />
          <Text style={styles.metricText}>{route.estimatedTimeMin} min</Text>
        </View>
        <View style={styles.metricItem}>
          <Ionicons name="construct-outline" size={15} color={COLORS.textSecondary} />
          <Text style={styles.metricText}>Road: {route.roadCondition}</Text>
        </View>
      </View>
      <View style={styles.metricsBottom}>
        <StatusBadge
          level={route.trafficLevel}
          label={`Traffic: ${route.trafficLevel}`}
        />
        <Text style={styles.delayText}>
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
    flexShrink: 1,
  },
  recommendedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.successSoft,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.lg,
  },
  recommendedText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.success,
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
  scoreValue: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.success,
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
});
