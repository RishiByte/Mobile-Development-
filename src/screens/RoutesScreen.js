import React, { useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import RouteCard from '../components/RouteCard';
import { MOCK_ROUTES } from '../data/mockRoutes';
import { CARD_SHADOW, COLORS, RADIUS, SPACING } from '../utils/theme';

const FILTERS = ['All', 'Delayed', 'Congested'];

/**
 * Routes screen: search by bus number, origin, or destination,
 * and filter by All, Delayed, or Congested status.
 */
export default function RoutesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const query = searchQuery.trim().toLowerCase();

  const filteredRoutes = MOCK_ROUTES.filter((route) => {
    const matchesFilter =
      selectedFilter === 'All' || route.busStatus === selectedFilter;

    if (!matchesFilter) return false;
    if (!query) return true;

    return (
      route.busNumber.toLowerCase().includes(query) ||
      route.origin.toLowerCase().includes(query) ||
      route.destination.toLowerCase().includes(query)
    );
  });

  const getFilterCount = (filterName) => {
    if (filterName === 'All') return MOCK_ROUTES.length;
    return MOCK_ROUTES.filter((r) => r.busStatus === filterName).length;
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedFilter('All');
  };

  const emptyTitle = query
    ? `No routes match "${searchQuery.trim()}"`
    : `No ${selectedFilter.toLowerCase()} routes`;

  const emptySubtitle = query
    ? 'Try searching a different bus number, starting stop, or destination.'
    : `There are currently no routes marked as ${selectedFilter}.`;

  return (
    <View style={styles.screen}>
      {/* Search Bar & Filter Chips */}
      <View style={styles.controls}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={COLORS.textSecondary} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search bus number, origin, or destination"
            placeholderTextColor={COLORS.textSecondary}
            style={styles.searchInput}
            returnKeyType="search"
          />
          {searchQuery.length > 0 ? (
            <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={COLORS.textSecondary} />
            </Pressable>
          ) : null}
        </View>

        <View style={styles.filterRow}>
          {FILTERS.map((filter) => {
            const isActive = selectedFilter === filter;
            return (
              <Pressable
                key={filter}
                onPress={() => setSelectedFilter(filter)}
                style={[styles.filterChip, isActive && styles.filterChipActive]}
              >
                <Text
                  style={[
                    styles.filterText,
                    isActive && styles.filterTextActive,
                  ]}
                >
                  {filter} ({getFilterCount(filter)})
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.resultCount}>
          Showing {filteredRoutes.length} of {MOCK_ROUTES.length} routes
        </Text>
      </View>

      {/* Route List */}
      <FlatList
        data={filteredRoutes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RouteCard route={item} />}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <AppCard style={styles.emptyCard}>
            <View style={styles.emptyIconWrap}>
              <Ionicons
                name={query ? 'search-outline' : 'funnel-outline'}
                size={26}
                color={COLORS.blue}
              />
            </View>
            <Text style={styles.emptyTitle}>{emptyTitle}</Text>
            <Text style={styles.emptySubtitle}>{emptySubtitle}</Text>
            <AppButton
              title="Reset Search & Filters"
              icon="refresh-outline"
              variant="outline"
              onPress={handleResetFilters}
              style={styles.resetButton}
            />
          </AppCard>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  controls: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xs,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 10,
    marginBottom: SPACING.sm,
    ...CARD_SHADOW,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textPrimary,
    marginHorizontal: SPACING.xs,
    paddingVertical: 0,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: SPACING.sm,
  },
  filterChip: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  filterChipActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  filterTextActive: {
    color: COLORS.white,
  },
  resultCount: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  listContent: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.xs,
    paddingBottom: SPACING.xl,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    marginTop: SPACING.sm,
  },
  emptyIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.navy,
    textAlign: 'center',
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: SPACING.md,
  },
  resetButton: {
    alignSelf: 'stretch',
  },
});
