# RouteWise — Viva Preparation Guide

## 1. Project Explanation in Simple Words

**RouteWise** is a mobile app that helps solve bus delays and **bus bunching** (when buses get stuck in traffic and arrive in groups instead of evenly spaced). Instead of picking a route only by shortest distance, RouteWise scores available bus routes using four real-world factors—**travel time, traffic level, road condition, and delay**—and recommends the route with the lowest overall cost. It also includes a **Traffic Simulation** switch (`Low`, `Medium`, `High`) so you can demonstrate in real time how a direct route that wins in low traffic can lose to a smoother bypass route during heavy congestion.

---

## 2. Architecture Overview

RouteWise follows a clean, modular 4-folder React Native architecture inside `src/`:

- **Entry & Navigation (`App.js`)**: Sets up `SafeAreaProvider`, `NavigationContainer`, and a 3-tab bottom navigation bar (`Dashboard`, `Routes`, `Optimize`) using `@react-navigation/bottom-tabs`.
- **Screens (`src/screens/`)**: Hold screen layout, user interaction, and local UI state (`DashboardScreen.js`, `RoutesScreen.js`, `OptimizeScreen.js`).
- **Reusable Components (`src/components/`)**: Prevent repeated UI code (`AppCard.js`, `AppButton.js`, `StatCard.js`, `StatusBadge.js`, `RouteCard.js`, `LocationSelector.js`).
- **Local Data (`src/data/mockRoutes.js`)**: Stores `MOCK_ROUTES`, an array of 8 sample Delhi bus routes with all route attributes.
- **Utilities (`src/utils/`)**:
  - `theme.js`: Colors (navy `#0F2744`, blue `#2563EB`, white, light gray `#F4F6F9`), spacing, border radius, and `CARD_SHADOW`.
  - `formatters.js`: `getGreeting()` and `formatReadableDate()`.
  - `routeOptimizer.js`: Weighted scoring algorithm, normalization, route selection/sorting, and traffic simulation (`simulateTraffic`).

---

## 3. Explanation of Every Important Screen

### `DashboardScreen.js`
- Shows the **RouteWise** navy header with **Smart Transit Management**, a dynamic greeting (`Good Morning` / `Good Afternoon` / `Good Evening`), today's date, and overall network traffic badge.
- Calculates KPIs directly from `MOCK_ROUTES` using `.reduce()` and `.filter()`:
  - **Total buses:** `24`
  - **Active routes:** `8`
  - **Delayed buses:** `5`
  - **Congested routes:** `3`
- Displays **Traffic Overview** (counts of `Low`, `Moderate`, `High` routes), previews the first 3 **Active Bus Routes** using `RouteCard`, and provides a primary **Optimize Routes** button that navigates to the `Optimize` tab.

### `RoutesScreen.js`
- Uses `useState` for `searchQuery` and `selectedFilter` (`'All'`, `'Delayed'`, `'Congested'`).
- Filters `MOCK_ROUTES` by matching `busStatus` against the active filter chip and matching `busNumber`, `origin`, or `destination` against the search query.
- Renders results in a `FlatList` using `RouteCard`, and shows a helpful empty state with a **Reset Search & Filters** button when no routes match.

### `OptimizeScreen.js`
- Contains the **Traffic Simulation** card with `Low` (green), `Medium` (orange), and `High` (red) buttons.
- Lets users pick a **Starting Location** and **Destination** using `LocationSelector` (plus **Swap locations**), then tap **Optimize Route**.
- Calls `optimizeRoutes(origin, destination, simulatedRoutes)` from `src/utils/routeOptimizer.js` and displays:
  1. **Recommended Option** card (green border, `Recommended` badge, `/100` score, metrics, and **Why this route?** explanation).
  2. **Before vs After Summary** card comparing the highest-cost baseline route with the recommended route, including **Estimated Time Saved**.
  3. **Route Comparison** table ranking all candidate routes side-by-side (`#1` to `#4`).
  4. **Alternative Routes** cards for detailed inspection.

---

## 4. Algorithm Explanation (`src/utils/routeOptimizer.js`)

1. **Why normalize?**
   Travel time is in minutes (e.g., `28 min`), delay is in minutes (`12 min`), while traffic (`Low`/`Medium`/`High`) and road condition (`Good`/`Average`/`Poor`) are text categories. Normalization converts all four factors onto the same **0–100 cost scale** (where `0` is best and `100` is worst).
2. **How each factor is normalized (`calculateRouteScore`)**:
   - `travelTimeScore`: `normalizeToHundred(estimatedTimeMin, 60)` → `(time / 60) * 100`, capped at `100`.
   - `trafficScore`: `Low = 20`, `Medium / Moderate = 55`, `High = 90`.
   - `roadScore`: `Good = 15`, `Average / Fair = 50`, `Poor = 90`.
   - `delayScore`: `normalizeToHundred(delayMin, 20)` → `(delay / 20) * 100`, capped at `100`.
3. **Weighted sum**:
   ```js
   weightedScore =
     travelTimeScore * 0.4 +
     trafficScore * 0.3 +
     roadScore * 0.2 +
     delayScore * 0.1;
   ```
4. **Candidate selection & sorting (`optimizeRoutes`)**:
   - Collects direct routes first, then connected corridors, then fallback routes so at least 4 options are compared.
   - Adds a `6 min` detour (`ALTERNATE_DETOUR_MIN`) to non-direct alternate corridors.
   - Sorts routes ascending by `score` (`a.score - b.score`) so rank `#1` (`index === 0`) is marked `isRecommended: true`.
5. **Traffic simulation (`simulateTraffic`)**:
   - Central corridors (`R-101`, `R-204`, `R-412`) slow down heavily under `High` traffic (`busStatus: 'Congested'`, `delayMin: 14`), while outer/bypass corridors (like `R-515`) stay at `Medium` traffic (`delayMin: 6`). That is why **Bus 101** (`29.2`) wins under `Low` traffic for `Connaught Place → Kashmere Gate`, whereas **Bus 515** (`60.3`) overtakes Bus 101 (`69.2`) under `High` traffic.

---

## 5. React Native, Expo, Components, Props, State, `useState`, and `useEffect` in This Project

- **React Native**: A framework for building native Android and iOS mobile apps using JavaScript and React UI primitives like `View`, `Text`, `ScrollView`, `FlatList`, `TextInput`, `Pressable`, and `Modal`.
- **Expo**: A toolchain and runtime around React Native that simplifies setup, bundling (Metro), icons (`@expo/vector-icons`), safe-area handling (`react-native-safe-area-context`), and testing on physical phones via **Expo Go**.
- **Components**: Independent, reusable UI building blocks. In RouteWise, reusable components live in `src/components/` (`AppCard`, `AppButton`, `StatCard`, `StatusBadge`, `RouteCard`, `LocationSelector`) and screens live in `src/screens/`.
- **Props**: Read-only inputs passed from a parent component to a child component. Examples in this project:
  - `<StatCard icon="bus-outline" label="Total buses" value={totalBuses} />`
  - `<StatusBadge level={route.trafficLevel} label={route.trafficLevel} />`
  - `<AppButton title="Optimize Route" onPress={handleOptimize} />`
- **State**: Data that changes over time inside a component due to user interaction, causing the UI to re-render automatically when updated.
- **`useState` (used in 3 files in this project)**:
  - `RoutesScreen.js`: `searchQuery` and `selectedFilter` store the user's search text and active filter chip.
  - `OptimizeScreen.js`: `origin`, `destination`, `trafficLevel`, `simulatedRoutes`, and `result` store the selected stops, active simulation mode, updated route list, and ranked recommendation output.
  - `LocationSelector.js`: `visible` controls whether the location-picker `Modal` is open or closed.
- **`useEffect` (important accuracy note)**:
  - In React, `useEffect` is a hook used to run side effects after a component renders (such as fetching data from an API when a screen loads or setting up timers/subscriptions).
  - **Is `useEffect` used in RouteWise?** **No.** Because all route data comes synchronously from local `MOCK_ROUTES` and all calculations happen immediately inside `useState` initializers and event handlers (`handleTrafficChange`, `handleOptimize`, `handleSwap`), `useEffect` is not needed. If we connected a live traffic API in the future, `useEffect` would be used to fetch route updates on mount.

---

## 6. 20 Possible Viva Questions and Answers

1. **What problem does RouteWise solve?**
   It addresses bus delays and bus bunching by evaluating routes across travel time, traffic, road condition, and delay so passengers and operators can pick the least congested option.

2. **What is bus bunching?**
   Bus bunching happens when one bus is delayed by traffic and picks up more waiting passengers, causing the bus behind it to catch up so two buses arrive together after a long gap.

3. **Why did you use React Native and Expo?**
   React Native lets us build both Android and iOS UIs from one JavaScript codebase, and Expo provides fast setup, built-in icon libraries, and instant testing with Expo Go.

4. **Why did you choose React Navigation Bottom Tabs instead of Expo Router?**
   Bottom Tabs keeps all navigation configuration in a single readable file (`App.js`), which is simpler for a 3-tab mobile app (`Dashboard`, `Routes`, `Optimize`).

5. **Why didn't you use Machine Learning for route optimization?**
   A weighted scoring formula is transparent, deterministic, requires no training dataset or heavy dependencies, and every score can be explained mathematically.

6. **What are the four weights in your optimization algorithm?**
   Travel time = 40%, Traffic congestion = 30%, Road condition = 20%, and Delay = 10% (summing to 100%).

7. **Does a higher score mean a better route or a worse route?**
   A **lower** score means a better route, because every factor represents a cost (time taken, congestion, poor road, delay).

8. **Why do you normalize factors before multiplying by weights?**
   Because minutes (`28 min`) and categories (`High` traffic) cannot be added directly. Normalization converts all factors onto a common `0–100` scale.

9. **How is travel time normalized in `routeOptimizer.js`?**
   Using `normalizeToHundred(estimatedTimeMin, 60)`, which computes `(time / 60) * 100` capped at `100`.

10. **How are text values like `Traffic` and `Road Condition` converted to numbers?**
    Using simple lookup objects (`TRAFFIC_COST` and `ROAD_COST`), e.g., `Low = 20`, `Medium = 55`, `High = 90` and `Good = 15`, `Average = 50`, `Poor = 90`.

11. **Why do non-direct alternate routes get `+6 min` in `optimizeRoutes`?**
    `ALTERNATE_DETOUR_MIN = 6` models the extra travel/transfer time of taking a detour corridor instead of the direct route.

12. **How does the Traffic Simulation prove that optimization is dynamic?**
    For `Connaught Place → Kashmere Gate`, under `Low` traffic direct **Bus 101** wins (`29.2`), but under `High` traffic Bus 101 becomes congested (`69.2`) and bypass **Bus 515** becomes the **Recommended** route (`60.3`).

13. **Where does the app get its bus route data?**
    From a local JavaScript array `MOCK_ROUTES` inside `src/data/mockRoutes.js`—no backend, database, or paid API key is required.

14. **How are Dashboard statistics (`24`, `8`, `5`, `3`) calculated?**
    They are computed dynamically from `MOCK_ROUTES` using `.reduce()` (total buses and delayed buses) and `.filter()` (congested routes with `trafficLevel === 'High'`).

15. **How does the search bar in `RoutesScreen` work?**
    It stores text in `searchQuery` via `useState` and filters `MOCK_ROUTES` case-insensitively across `busNumber`, `origin`, and `destination`.

16. **What happens when a search or filter returns zero routes?**
    `FlatList`'s `ListEmptyComponent` renders a clear empty state with an icon, contextual message, and a **Reset Search & Filters** button.

17. **What is the difference between `props` and `state` in your app?**
    `props` pass read-only values into reusable components (like `title` and `onPress` on `AppButton`), while `state` (`useState`) holds mutable values like `trafficLevel` or `searchQuery` that trigger re-renders when updated.

18. **Why is `FlatList` used on `RoutesScreen` instead of `ScrollView`?**
    `FlatList` is designed for lists of items (`data`, `keyExtractor`, `renderItem`) and provides built-in `ListEmptyComponent` support and efficient rendering.

19. **Why is `useEffect` not used in your current code?**
    Because there are no asynchronous API calls or external subscriptions—all route updates and score recalculations run synchronously inside event handlers and `useState`.

20. **How would you extend RouteWise in the future?**
    Connect live GPS/GTFS feeds and traffic APIs using `useEffect` or a backend service, add an interactive map view of stops, and notify dispatchers when bunching risk crosses a threshold.
