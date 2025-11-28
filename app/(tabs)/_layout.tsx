/**
 * Tab Layout - Bottom tabs navigation
 */

import React from 'react';
import { Tabs } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, semanticColors } from '../../src/constants/colors';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        headerShown: true,
        tabBarStyle: {
          backgroundColor: semanticColors.navBg,
          borderTopWidth: 1.5,
          borderTopColor: colors.gray300,
          paddingBottom: 8,
          paddingTop: 8,
          height: 75,
          shadowColor: colors.black,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 5,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 4,
          fontWeight: '600',
        },
        tabBarItemStyle: {
          paddingVertical: 8,
        },
        headerStyle: {
          backgroundColor: semanticColors.navBg,
          borderBottomWidth: 1.5,
          borderBottomColor: colors.gray300,
          shadowColor: colors.black,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 3,
        },
        headerTitleStyle: {
          fontSize: 18,
          fontWeight: '700',
          color: colors.primary,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Gallery',
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="collections" size={24} color={color} />
          ),
          headerTitle: 'Museo Virtual',
          headerTitleStyle: {
            fontSize: 20,
            fontWeight: '800',
            color: colors.primary,
          },
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="settings" size={24} color={color} />
          ),
          headerTitle: 'Settings',
          headerTitleStyle: {
            fontSize: 20,
            fontWeight: '800',
            color: colors.primary,
          },
        }}
      />
    </Tabs>
  );
}
