import React from 'react';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'rgba(20, 20, 40, 0.95)',
          borderTopColor: 'rgba(0, 255, 255, 0.2)',
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 85 : 65,
          paddingBottom: Platform.OS === 'ios' ? 25 : 10,
          paddingTop: 10,
        },
        tabBarActiveTintColor: '#00ffff',
        tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.4)',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: '宠物',
          tabBarIcon: ({ color }) => (
            <TabIcon icon="🐱" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="memo"
        options={{
          title: '备忘录',
          tabBarIcon: ({ color }) => (
            <TabIcon icon="📝" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Settings',
          href: null,
        }}
      />
    </Tabs>
  );
}

// Tab图标组件
const TabIcon: React.FC<{ icon: string; color: string }> = ({ icon, color }) => {
  return (
    <span style={{ fontSize: 22, opacity: color === '#00ffff' ? 1 : 0.5 }}>
      {icon}
    </span>
  );
};
