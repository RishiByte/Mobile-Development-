import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppCard from './AppCard';
import { COLORS, RADIUS, SPACING } from '../utils/theme';

/**
 * Reusable metric card for dashboard KPIs (icon, value, and label).
 */
export default function StatCard({
  icon,
  label,
  value,
  accentColor = COLORS.blue,
  tintColor = COLORS.blueSoft,
  style,
}) {
  return (
    <AppCard style={[styles.card, style]}>
      <View style={[styles.iconWrap, { backgroundColor: tintColor }]}>
        <Ionicons name={icon} size={18} color={accentColor} />
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    marginBottom: SPACING.sm,
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  value: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.navy,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});
