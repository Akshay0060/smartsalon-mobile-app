import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { COLORS } from '@smartsalon/themes/colors';
import { NavigationContainer } from '@react-navigation/native';
import { vh, vw } from '@smartsalon/utils/dimenssion';
import { LOCAL_IMAGES } from '@smartsalon/utils/localImages';
import Products from '@smartsalon/screens/products';
import Profile from '@smartsalon/screens/profile';
import Home from '@smartsalon/screens/home';

const Tab = createBottomTabNavigator();
function MyTabs() {
  return (
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: COLORS.RUBY_RED,
          headerShown:false,
          tabBarHideOnKeyboard: true,
          tabBarStyle: { height: vh(75) },
          tabBarLabelPosition: 'below-icon',
          tabBarLabelStyle: {
            fontSize: vw(12),
            marginBottom: vh(10)
          },
        }}
      >
        <Tab.Screen name="Home" component={Home}
          options={{
            tabBarLabel: "Home",
            tabBarIcon: ({ focused }) => (
              <Image
                resizeMode="contain"
                style={{
                  height: vw(25),
                  width: vw(25),
                  tintColor: focused ? COLORS.RUBY_RED : COLORS.MISTY_GREY,
                }}
                source={LOCAL_IMAGES.HomeIcon}
              />
            ),
          }} />
        <Tab.Screen name="Product" component={Products}
          options={{
            tabBarLabel: 'Product',
            tabBarIcon: ({ focused }) => (
              <Image
                resizeMode="contain"
                style={{
                  height: vw(25),
                  width: vw(25),
                  tintColor: focused ? COLORS.RUBY_RED : COLORS.MISTY_GREY,

                }}
                source={LOCAL_IMAGES.productIcon}
              />
            ),
          }} />
        <Tab.Screen name="Profile" component={Profile}
          options={{
            tabBarLabel: 'Profile',
            tabBarIcon: ({ focused }) => (
              <Image
                resizeMode="contain"
                style={{
                  height: vw(25),
                  width: vw(25),
                  tintColor: focused ? COLORS.RUBY_RED : COLORS.MISTY_GREY,

                }}
                source={LOCAL_IMAGES.userIcon}
              />
            ),
          }} />
      </Tab.Navigator>
  );
}
export default MyTabs;



