import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import HomeScreen from '../screens/HomeScreen';
import NewIdeaScreen from '../screens/NewIdeaScreen';
import EditIdeaScreen from '../screens/EditIdeaScreen';
import ValidateScreen from '../screens/ValidateScreen';
import ResultsScreen from '../screens/ResultsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: '#4F46E5' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'My Ideas' }}
      />
      <Stack.Screen
        name="NewIdea"
        component={NewIdeaScreen}
        options={{ title: 'New Idea' }}
      />
      <Stack.Screen
        name="EditIdea"
        component={EditIdeaScreen}
        options={{ title: 'Edit Idea' }}
      />
      <Stack.Screen
        name="Validate"
        component={ValidateScreen}
        options={{ title: 'Validate' }}
      />
      <Stack.Screen
        name="Results"
        component={ResultsScreen}
        options={{ title: 'Results' }}
      />
    </Stack.Navigator>
  );
}
