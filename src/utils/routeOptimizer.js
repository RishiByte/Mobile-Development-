// Weighted scoring algorithm and local traffic simulation (no ML/external APIs)
import { MOCK_ROUTES } from '../data/mockRoutes.js';

// Weights sum to 1.0 (100%)
export const WEIGHTS = {
  travelTime: 0.4,
  traffic: 0.3,
  roadCondition: 0.2,
  delay: 0.1,
};

// Reference maximum values used to normalize time and delay onto a 0-100 scale
const MAX_TRAVEL_TIME_MIN = 60;
const MAX_DELAY_MIN = 20;

// Detour overhead added when an alternate corridor is used instead of a direct route
const ALTERNATE_DETOUR_MIN = 6;

// High-density central corridors suffer steeper delays during peak congestion
const CENTRAL_CORRIDOR_IDS = new Set(['R-101', 'R-204', 'R-412']);

// Lookup tables convert text labels into a 0-100 cost (lower is better)
const TRAFFIC_COST = {
  Low: 20,
  Medium: 55,
  Moderate: 55,
  High: 90,
};

const ROAD_COST = {
  Good: 15,
  Average: 50,
  Fair: 50,
  Poor: 90,
};

/**
 * Simulates traffic conditions across sample routes for demonstration purposes.
 * Central corridors degrade sharply under High traffic, while outer/bypass
 * corridors remain less congested so alternate routes can win recommendations.
 */
export function simulateTraffic(routes = MOCK_ROUTES, simulatedLevel = 'Low') {
  return routes.map((route) => {
    const isCentral = CENTRAL_CORRIDOR_IDS.has(route.id);

    if (simulatedLevel === 'Low') {
      return {
        ...route,
        trafficLevel: 'Low',
        busStatus: 'On Time',
        delayMin: 0,
        estimatedTimeMin: Math.max(
          12,
          Math.round(route.estimatedTimeMin * (isCentral ? 0.72 : 0.85))
        ),
      };
    }

    if (simulatedLevel === 'Medium') {
      return {
        ...route,
        trafficLevel: 'Medium',
        busStatus: isCentral ? 'Delayed' : 'On Time',
        delayMin: isCentral ? 6 : 2,
        estimatedTimeMin: Math.round(
          route.estimatedTimeMin * (isCentral ? 1.0 : 0.95)
        ),
      };
    }

    // High traffic simulation: central corridors get heavily congested
    return {
      ...route,
      trafficLevel: isCentral ? 'High' : 'Medium',
      busStatus: isCentral ? 'Congested' : 'Delayed',
      delayMin: isCentral ? 14 : 6,
      estimatedTimeMin: Math.round(
        route.estimatedTimeMin * (isCentral ? 1.36 : 1.05)
      ),
    };
  });
}

/**
 * Normalizes a numeric value to a 0-100 scale using a simple reference cap.
 * Example: 30 min out of a 60 min reference = 50.
 */
function normalizeToHundred(value, maxReference) {
  if (value <= 0) return 0;
  const scaled = (value / maxReference) * 100;
  return Math.min(Math.round(scaled), 100);
}

/**
 * Calculates a 0-100 route cost score (lower score = better route).
 */
export function calculateRouteScore(route) {
  const travelTimeScore = normalizeToHundred(
    route.estimatedTimeMin,
    MAX_TRAVEL_TIME_MIN
  );
  const trafficScore = TRAFFIC_COST[route.trafficLevel] ?? 55;
  const roadScore = ROAD_COST[route.roadCondition] ?? 50;
  const delayScore = normalizeToHundred(route.delayMin, MAX_DELAY_MIN);

  const weightedScore =
    travelTimeScore * WEIGHTS.travelTime +
    trafficScore * WEIGHTS.traffic +
    roadScore * WEIGHTS.roadCondition +
    delayScore * WEIGHTS.delay;

  return {
    score: Number(weightedScore.toFixed(1)),
    breakdown: {
      travelTimeScore,
      trafficScore,
      roadScore,
      delayScore,
    },
  };
}

/**
 * Returns a sorted list of all unique locations from the local route dataset.
 */
export function getAvailableLocations(routes = MOCK_ROUTES) {
  const locationSet = new Set();
  routes.forEach((route) => {
    locationSet.add(route.origin);
    locationSet.add(route.destination);
  });
  return Array.from(locationSet).sort();
}

/**
 * Builds a plain-English explanation of why the lowest-scoring route won.
 */
function buildRecommendationReason(bestRoute, sortedRoutes) {
  const runnerUp = sortedRoutes[1];
  const scoreDiff = runnerUp
    ? Number((runnerUp.score - bestRoute.score).toFixed(1))
    : 0;

  const delayNote =
    bestRoute.delayMin === 0
      ? 'with no current delays'
      : `with only ${bestRoute.delayMin} min delay`;

  const comparisonNote =
    scoreDiff > 0
      ? ` It outperformed the next best option by ${scoreDiff} points.`
      : '';

  return (
    `Bus ${bestRoute.busNumber} achieved the lowest cost score (${bestRoute.score}/100) ` +
    `thanks to ${bestRoute.trafficLevel.toLowerCase()} traffic, ` +
    `${bestRoute.roadCondition.toLowerCase()} road condition, and a ` +
    `${bestRoute.estimatedTimeMin} min travel time ${delayNote}.${comparisonNote}`
  );
}

/**
 * Selects at least 4 candidate routes for the chosen origin and destination,
 * scores each one, and sorts them from lowest score (best) to highest score.
 */
export function optimizeRoutes(origin, destination, routes = MOCK_ROUTES) {
  if (!origin || !destination || origin === destination) {
    return { routes: [], explanation: '' };
  }

  // 1. Direct routes matching origin -> destination (or reverse direction)
  const directMatches = routes.filter(
    (r) =>
      (r.origin === origin && r.destination === destination) ||
      (r.origin === destination && r.destination === origin)
  );

  // 2. Feeder/corridor routes connected to either the origin or destination
  const connectedMatches = routes.filter(
    (r) =>
      !directMatches.includes(r) &&
      (r.origin === origin ||
        r.destination === destination ||
        r.origin === destination ||
        r.destination === origin)
  );

  // 3. Other corridors so we always present multiple alternative options
  const fallbackRoutes = routes.filter(
    (r) => !directMatches.includes(r) && !connectedMatches.includes(r)
  );

  const candidates = [...directMatches, ...connectedMatches, ...fallbackRoutes].slice(
    0,
    Math.max(4, directMatches.length + 3)
  );

  const scoredRoutes = candidates
    .map((route) => {
      const isDirect =
        (route.origin === origin && route.destination === destination) ||
        (route.origin === destination && route.destination === origin);

      const viaStop =
        route.origin !== origin && route.origin !== destination
          ? route.origin
          : route.destination;

      const adjustedRoute = {
        ...route,
        estimatedTimeMin: isDirect
          ? route.estimatedTimeMin
          : route.estimatedTimeMin + ALTERNATE_DETOUR_MIN,
      };

      const { score, breakdown } = calculateRouteScore(adjustedRoute);

      return {
        ...adjustedRoute,
        corridorType: isDirect ? 'Direct Route' : `Alternate via ${viaStop}`,
        score,
        breakdown,
      };
    })
    .sort((a, b) => a.score - b.score);

  const taggedRoutes = scoredRoutes.map((route, index) => ({
    ...route,
    isRecommended: index === 0,
  }));

  const explanation =
    taggedRoutes.length > 0
      ? buildRecommendationReason(taggedRoutes[0], taggedRoutes)
      : '';

  return {
    routes: taggedRoutes,
    explanation,
  };
}
