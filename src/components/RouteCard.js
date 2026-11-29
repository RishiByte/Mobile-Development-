import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppCard from './AppCard';
import StatusBadge from './StatusBadge';
import { COLORS, RADIUS, SPACING } from '../utils/theme';

/**
 * Reusable card showing bus number, origin to destination, traffic badge,
 * distance, estimated travel time, delay info, road condition, and status.
 */
export default function RouteCard({ route }) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.routeIdentity}>
          <View style={styles.codePill}>
            <Ionicons name="bus" size={13} color={COLORS.white} />
            <Text style={styles.codeText}>{route.busNumber}</Text>
          </View>
          <View style={styles.nameWrap}>
            <Text style={styles.routeName} numberOfLines={2}>
              {route.origin} → {route.destination}
            </Text>
            <Text style={styles.subText} numberOfLines={1}>
              {route.id} • Road: {route.roadCondition} • {route.busStatus}
            </Text>
          </View>
        </View>
        <StatusBadge level={route.trafficLevel} label={route.trafficLevel} />
      </View>

      <View style={styles.divider} />

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Ionicons name="navigate-outline" size={15} color={COLORS.blue} />
          <Text style={styles.metaText} numberOfLines={1}>
            {route.distanceKm} km
          </Text>
        </View>
        <View style={styles.metaItem}>
          <Ionicons name="time-outline" size={15} color={COLORS.navyLight} />
          <Text style={styles.metaText} numberOfLines={1}>
            {route.estimatedTimeMin} min
          </Text>
        </View>
        <View style={styles.metaItem}>
          <Ionicons
            name="alert-circle-outline"
            size={15}
            color={route.delayMin > 0 ? COLORS.danger : COLORS.success}
          />
          <Text
            style={[
              styles.metaText,
              { color: route.delayMin > 0 ? COLORS.danger : COLORS.success },
            ]}
            numberOfLines={1}
          >
            {route.delayMin > 0 ? `+${route.delayMin} min delay` : 'No delay'}
          </Text>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: SPACING.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  routeIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.sm,
  },
  codePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.navy,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
    marginRight: SPACING.sm,
  },
  codeText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 4,
  },
  nameWrap: {
    flex: 1,
  },
  routeName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.navy,
    lineHeight: 19,
  },
  subText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textPrimary,
    fontWeight: '600',
    marginLeft: 4,
  },
});
