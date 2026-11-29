import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import DashboardScreen from './src/screens/DashboardScreen';
import RoutesScreen from './src/screens/RoutesScreen';
import OptimizeScreen from './src/screens/OptimizeScreen';
import { COLORS } from './src/utils/theme';

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Dashboard: { focused: 'grid', default: 'grid-outline' },
  Routes: { focused: 'bus', default: 'bus-outline' },
  Optimize: { focused: 'flash', default: 'flash-outline' },
};

function MainTabs() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 8);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: COLORS.navy,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: COLORS.white,
        headerTitleStyle: {
          fontSize: 18,
          fontWeight: '700',
          letterSpacing: 0.2,
        },
        tabBarActiveTintColor: COLORS.blue,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 2,
        },
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          paddingTop: 6,
          paddingBottom: bottomPadding,
          height: 56 + bottomPadding,
          elevation: 8,
          shadowColor: COLORS.navy,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.06,
          shadowRadius: 6,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const icons = TAB_ICONS[route.name];
          const iconName = focused ? icons.focused : icons.default;
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ headerShown: false, tabBarLabel: 'Dashboard' }}
      />
      <Tab.Screen
        name="Routes"
        component={RoutesScreen}
        options={{ headerTitle: 'Bus Routes', tabBarLabel: 'Routes' }}
      />
      <Tab.Screen
        name="Optimize"
        component={OptimizeScreen}
        options={{ headerTitle: 'Optimize Routes', tabBarLabel: 'Optimize' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor={COLORS.navy} />
        <MainTabs />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
