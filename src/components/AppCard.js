import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CARD_SHADOW, COLORS, RADIUS, SPACING } from '../utils/theme';

/**
 * Reusable white card container with optional title and subtitle.
 */
export default function AppCard({ title, subtitle, children, style }) {
  return (
    <View style={[styles.card, style]}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...CARD_SHADOW,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.navy,
    letterSpacing: 0.1,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: SPACING.sm,
  },
});
