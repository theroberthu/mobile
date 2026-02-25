import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { IdeasProvider } from './src/context/IdeasContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <IdeasProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <RootNavigator />
      </NavigationContainer>
    </IdeasProvider>
  );
}
