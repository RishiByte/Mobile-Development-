import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../utils/theme';

const STATUS_STYLES = {
  Low: { bg: COLORS.successSoft, color: COLORS.success },
  'On Time': { bg: COLORS.successSoft, color: COLORS.success },
  Medium: { bg: COLORS.warningSoft, color: COLORS.warning },
  Moderate: { bg: COLORS.warningSoft, color: COLORS.warning },
  Delayed: { bg: COLORS.warningSoft, color: COLORS.warning },
  High: { bg: COLORS.dangerSoft, color: COLORS.danger },
  Congested: { bg: COLORS.dangerSoft, color: COLORS.danger },
};

/**
 * Small status pill for traffic levels (Low, Medium, High) and bus statuses.
 */
export default function StatusBadge({ level = 'Low', label }) {
  const palette = STATUS_STYLES[level] || {
    bg: COLORS.blueSoft,
    color: COLORS.blue,
  };

  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <View style={[styles.dot, { backgroundColor: palette.color }]} />
      <Text style={[styles.text, { color: palette.color }]}>
        {label || level}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.lg,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 6,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
  },
});
