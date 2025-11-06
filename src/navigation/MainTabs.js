import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import ScoringScreen from '../screens/ScoringScreen';
import LeaderboardScreen from '../screens/LeaderboardScreen';
import ProfileScreen from '../screens/ProfileScreen';
import colors from '../theme/colors';

const Tab = createBottomTabNavigator();

function CircleIcon({ name, focused }) {
  return (
    <View
      style={{
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: focused ? colors.accent + '33' : 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: focused ? 1 : 0,
        borderColor: colors.accent,
      }}
    >
      <Ionicons name={name} size={20} color={focused ? colors.accent : '#BBBBBB'} />
    </View>
  );
}

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.glass85,
          borderTopWidth: 1,
          borderTopColor: colors.borderLight,
          paddingBottom: 6,
          paddingTop: 6,
          height: 64,
        },
        tabBarShowLabel: true,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: '#BBBBBB',
        tabBarLabelStyle: {
          fontFamily: 'PoppinsRegular',
          fontSize: 11,
          marginTop: 2,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => <CircleIcon name="home" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Scoring"
        component={ScoringScreen}
        options={{
          tabBarIcon: ({ focused }) => <CircleIcon name="clipboard" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Leaderboard"
        component={LeaderboardScreen}
        options={{
          tabBarIcon: ({ focused }) => <CircleIcon name="trophy" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => <CircleIcon name="person" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

