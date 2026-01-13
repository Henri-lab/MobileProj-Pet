import React from 'react';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        // 隐藏顶部导航栏，实现全屏沉浸式体验
        headerShown: false,
        // 隐藏底部Tab栏
        tabBarStyle: { display: 'none' },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Settings',
          // 隐藏这个tab
          href: null,
        }}
      />
    </Tabs>
  );
}
