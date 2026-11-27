import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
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

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerStyle: { backgroundColor: COLORS.navy },
            headerTintColor: COLORS.white,
            headerTitleStyle: { fontWeight: '700' },
            tabBarActiveTintColor: COLORS.blue,
            tabBarInactiveTintColor: COLORS.textSecondary,
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '600',
            },
            tabBarStyle: {
              backgroundColor: COLORS.white,
              borderTopColor: COLORS.border,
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
          <Tab.Screen name="Routes" component={RoutesScreen} />
          <Tab.Screen name="Optimize" component={OptimizeScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
