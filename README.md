# RouteWise — Smart Bus Route Optimization System

RouteWise is a mobile application built with React Native and Expo for an Information Systems Design (ISD) college project. It monitors bus routes and dynamically recommends the best route option based on travel time, traffic congestion, road condition, and delays.

---

## Problem Statement

Urban bus networks frequently suffer from traffic bottlenecks, uneven road conditions, and unexpected delays. These issues lead to **bus bunching** (multiple buses arriving together after long gaps) and unnecessary passenger waiting times. Commuters and transit coordinators need a clear way to compare route conditions and pick less congested alternatives.

## Objective

- Provide a clean mobile dashboard summarizing fleet health, delays, and traffic status.
- Allow users to search and filter bus routes by status (`All`, `Delayed`, `Congested`).
- Implement a transparent, weighted scoring algorithm (without complex machine learning) to rank bus route options from best to worst.
- Demonstrate how route recommendations automatically adapt when traffic conditions change (`Low`, `Medium`, `High`).

---

## Features

1. **Transit Dashboard (`DashboardScreen`)**
   - Displays the **RouteWise** header, **Smart Transit Management** subtitle, time-of-day greeting, and current date.
   - Shows 4 summary KPI cards: **Total buses (24)**, **Active routes (8)**, **Delayed buses (5)**, and **Congested routes (3)**.
   - Includes a **Traffic Overview** breakdown (`Low`, `Moderate`, `High` counts) and an **Active Bus Routes** preview with quick navigation to **Routes** and **Optimize**.

2. **Bus Route Listing, Search & Filters (`RoutesScreen`)**
   - Lists 8 sample Delhi bus corridors (Connaught Place, Kashmere Gate, India Gate, Karol Bagh, Dwarka, Rohini, New Delhi Railway Station, AIIMS, Nehru Place, Lajpat Nagar).
   - Real-time search by bus number, starting stop, or destination.
   - Status filter chips for **All**, **Delayed**, and **Congested**, plus a contextual empty state with a **Reset Search & Filters** button.

3. **Dynamic Route Optimization & Traffic Simulation (`OptimizeScreen`)**
   - Interactive **Traffic Simulation** segmented control (**Low**, **Medium**, **High**) with green, orange, and red indicators.
   - Modal pickers for **Starting Location** and **Destination** (with a swap button).
   - Highlights the **#1 Recommended** route with a green badge, score out of 100, and a **Why this route?** explanation.
   - Displays a **Before vs After Summary** showing estimated time saved and cost score reduction, a ranked **Route Comparison** table, and detailed alternative route cards.

---

## Technologies Used

- **React Native** (`0.88.1`) & **React** (`19.3.0`)
- **Expo** (`~58.1.0`)
- **JavaScript** (ES6+, no TypeScript)
- **React Navigation** (`@react-navigation/native`, `@react-navigation/bottom-tabs`)
- **Expo Vector Icons** (`@expo/vector-icons` — `Ionicons`)
- **Safe Area & Screens** (`react-native-safe-area-context`, `react-native-screens`, `expo-status-bar`, `expo-font`)
- **Local Mock Data** (`src/data/mockRoutes.js`)

---

## How the Weighted Route Optimization Algorithm Works

The algorithm lives in [`src/utils/routeOptimizer.js`](src/utils/routeOptimizer.js). Because travel time (minutes), delay (minutes), traffic level (text), and road condition (text) use different units, each factor is first normalized onto a **0–100 cost scale** where **lower is better**:

1. **Travel Time Score (0–100)**: Normalized against a 60-minute reference cap using `(estimatedTimeMin / 60) * 100` (capped at `100`). Non-direct alternate corridors include a `6 min` detour overhead (`ALTERNATE_DETOUR_MIN`).
2. **Traffic Score (0–100)**: `Low = 20`, `Medium / Moderate = 55`, `High = 90`.
3. **Road Condition Score (0–100)**: `Good = 15`, `Average / Fair = 50`, `Poor = 90`.
4. **Delay Score (0–100)**: Normalized against a 20-minute reference cap using `(delayMin / 20) * 100` (capped at `100`).

### Algorithm Weights

| Factor | Weight |
| :--- | :---: |
| Travel Time | **40%** (`0.40`) |
| Traffic Congestion | **30%** (`0.30`) |
| Road Condition | **20%** (`0.20`) |
| Delay | **10%** (`0.10`) |

$$\text{Final Score} = (\text{Travel Time Score} \times 0.40) + (\text{Traffic Score} \times 0.30) + (\text{Road Score} \times 0.20) + (\text{Delay Score} \times 0.10)$$

Candidate routes are sorted from **lowest score to highest score**, and the route with the lowest score is marked as **Recommended**.

---

## Project Structure

```text
App.js                         # Bottom tab navigation (Dashboard, Routes, Optimize)
src/
  components/
    AppButton.js               # Reusable primary, secondary, and outline buttons
    AppCard.js                 # Reusable white card container with border & shadow
    LocationSelector.js        # Modal-based origin/destination picker
    RouteCard.js               # Reusable bus route card with traffic badge
    StatCard.js                # Reusable KPI metric card
    StatusBadge.js             # Colored Low / Medium / High status pill
  data/
    mockRoutes.js              # 8 sample Delhi bus routes (local mock data)
  screens/
    DashboardScreen.js         # Fleet KPIs, Traffic Overview, route preview
    RoutesScreen.js            # Searchable & filterable route directory
    OptimizeScreen.js          # Traffic simulator, optimizer, before/after & comparison
  utils/
    formatters.js              # Greeting and date formatting helpers
    routeOptimizer.js          # Normalization, weighted scoring, & traffic simulation
    theme.js                   # Navy, blue, white, gray colors, spacing, shadows
```

---

## How to Run the Project

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the Expo development server**:
   ```bash
   npx expo start
   ```
3. **Preview the app**:
   - Scan the QR code with **Expo Go** on an Android or iOS device, **or**
   - Press `a` to open on an Android Emulator / `i` to open on an iOS Simulator.

---

## Limitations

- Uses static local mock data (`MOCK_ROUTES`) instead of live GPS or transit agency feeds.
- Traffic simulation (`Low`, `Medium`, `High`) models congestion rules locally for demonstration rather than fetching live traffic APIs.
- No backend server, database persistence, or user authentication.
- Limited to 8 sample Delhi bus corridors.

## Future Scope

- Integrate real-time bus GPS locations and live traffic APIs.
- Add interactive map views showing bus stops, live vehicle positions, and detour paths.
- Store historical travel times and delays in a backend database to refine route weights.
- Send push notifications to commuters and dispatchers when bus bunching risk is detected.
