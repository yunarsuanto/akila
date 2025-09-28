import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import FooterNav from '@/components/pages/FooterNav'; // Footer khusus navigasi
import Header from '@/components/pages/Header';

export default function TabLayout() {
  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.content}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: { display: 'none' },
            sceneStyle: { backgroundColor: 'transparent' },
          }}>
          <Tabs.Screen name="index" options={{ title: 'Home' }} />
        </Tabs>
      </View>
      <FooterNav />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1},
  content: { flex: 1 },
});
