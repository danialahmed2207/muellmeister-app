import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Calendar, Settings, Trash2 } from 'lucide-react-native';

import TermineScreen from './screens/TermineScreen';
import KalenderScreen from './screens/KalenderScreen';
import EinstellungenScreen from './screens/EinstellungenScreen';
import { EinstellungenProvider } from './components/EinstellungenContext';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <EinstellungenProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#10B981',
            tabBarInactiveTintColor: '#9CA3AF',
            tabBarStyle: {
              backgroundColor: '#FFFFFF',
              borderTopWidth: 1,
              borderTopColor: '#E5E7EB',
              paddingBottom: 8,
              paddingTop: 8,
              height: 64,
            },
            headerStyle: {
              backgroundColor: '#FFFFFF',
              elevation: 0,
              shadowOpacity: 0,
              borderBottomWidth: 1,
              borderBottomColor: '#E5E7EB',
            },
            headerTitleStyle: {
              fontWeight: '700',
              fontSize: 18,
              color: '#111827',
            },
          }}
        >
          <Tab.Screen
            name="Termine"
            component={TermineScreen}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Trash2 color={color} size={size} />
              ),
              title: 'Meine Termine',
            }}
          />
          <Tab.Screen
            name="Kalender"
            component={KalenderScreen}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Calendar color={color} size={size} />
              ),
              title: 'Kalender',
            }}
          />
          <Tab.Screen
            name="Einstellungen"
            component={EinstellungenScreen}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Settings color={color} size={size} />
              ),
              title: 'Einstellungen',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </EinstellungenProvider>
  );
}
