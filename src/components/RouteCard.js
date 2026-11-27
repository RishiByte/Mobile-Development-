import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppCard from './AppCard';
import StatusBadge from './StatusBadge';
import { COLORS, RADIUS, SPACING } from '../utils/theme';

/**
 * Reusable card showing a bus route's traffic status, travel time, and delays.
 */
export default function RouteCard({ route }) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.routeIdentity}>
          <View style={styles.codePill}>
            <Text style={styles.codeText}>{route.code}</Text>
          </View>
          <View style={styles.nameWrap}>
            <Text style={styles.routeName} numberOfLines={1}>
              {route.name}
            </Text>
            <Text style={styles.roadText}>
              Road: {route.roadCondition} • {route.busesCount} buses
            </Text>
          </View>
        </View>
        <StatusBadge level={route.traffic} />
      </View>

      <View style={styles.divider} />

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Ionicons name="time-outline" size={15} color={COLORS.blue} />
          <Text style={styles.metaText}>{route.travelTimeMin} min</Text>
        </View>
        <View style={styles.metaItem}>
          <Ionicons
            name="alert-circle-outline"
            size={15}
            color={route.delayMin > 0 ? COLORS.warning : COLORS.success}
          />
          <Text style={styles.metaText}>
            {route.delayMin > 0 ? `${route.delayMin} min delay` : 'On time'}
          </Text>
        </View>
        <View style={styles.metaItem}>
          <Ionicons name="layers-outline" size={15} color={COLORS.navyLight} />
          <Text style={styles.metaText}>Bunching: {route.bunchingRisk}</Text>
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
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  routeIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.sm,
  },
  codePill: {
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
  },
  nameWrap: {
    flex: 1,
  },
  routeName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.navy,
  },
  roadText: {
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
    fontWeight: '500',
    marginLeft: 4,
  },
});
