import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import AppCard from '../components/AppCard';
import AppButton from '../components/AppButton';
import { COLORS, SPACING } from '../utils/theme';

/**
 * Optimize screen: placeholder setup for dynamic bus route optimization.
 */
export default function OptimizeScreen({ navigation }) {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      <AppCard
        title="Route Optimization"
        subtitle="Dynamic headway and route balancing will run here in the next phase."
      >
        <Text style={styles.bodyText}>
          RouteWise will evaluate traffic conditions, road conditions, travel
          time, and delays to suggest route adjustments and prevent bus
          bunching.
        </Text>
        <AppButton
          title="Review Current Routes"
          icon="list-outline"
          variant="secondary"
          onPress={() => navigation.navigate('Routes')}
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
});
