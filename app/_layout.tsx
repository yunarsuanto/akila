import { useFonts } from 'expo-font';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text } from 'react-native';
import 'react-native-reanimated';

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);

  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    'Avenir-Black': require('../assets/fonts/Avenir Black.ttf'),
    'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
    'Poppins-Medium': require('../assets/fonts/Poppins-Medium.ttf'),
    'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
    'Poppins-SemiBold': require('../assets/fonts/Poppins-SemiBold.ttf'),
    'Poppins-Italic': require('../assets/fonts/Poppins-Italic.ttf'),
  });

  useEffect(() => {
    const prepare = async () => {
      // Simulasi loading (font, API, dsb)
      await new Promise((resolve) => setTimeout(resolve, 3000));
      setIsReady(true);
    };
    prepare();
  }, []);

  // Jika belum siap, tampilkan custom loader
  if (!isReady || !loaded) {
    return (
      <LinearGradient
        colors={['rgb(222, 157, 73)', 'rgb(113, 126, 70)']}
        style={styles.container}
      >
        <Image 
          source={require('../assets/images/akila-bg-dark.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.loadingText}>Ayo Kita Sekolah</Text>
      </LinearGradient>
    );
  }

  return (
    <>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="light" />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    marginTop: 170,
  },
  loadingText: {
    marginTop: 230,
    color: 'rgb(242, 233, 202)',
    fontFamily: 'Avenir-Black',
    fontSize: 25,
  },
});
