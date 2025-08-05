import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';
import React from 'react';
import { Platform, View } from 'react-native';

import { globalStyles } from '@/styles/global-styles';

const isAndroid = Platform.OS === 'android';

if (isAndroid) {
  // NavigationBar.setBackgroundColorAsync('black'); // Warning
}

const RootLayout = () => {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <View style={globalStyles.background}>
      <Slot />
    </View>
  );
};

export default RootLayout;
