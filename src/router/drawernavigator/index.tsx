import {Button, StyleSheet, Text, View} from 'react-native';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import MyTabs from '../bottomtab';

export default function DrawerNavigation() {
  const Drawer = createDrawerNavigator();
  function HomeScreen({navigation}: any) {
    return (
      <View>
        <Text>Home Screen</Text>
        {/* <Button onPress={() => navigation.toggleDrawer()} title="Open Drawer" /> */}
      </View>
    );
  }

  function NotificationsScreen({navigation}: any) {
    return (
      <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
        <Button onPress={() => navigation.goBack()} title="Go back home" />
      </View>
    );
  }
  return (
    <Drawer.Navigator
      // initialRouteName="Home"
      screenOptions={{headerShown: false}}
      >
      <Drawer.Screen
        name="MyTabs"
        component={MyTabs}
        //   options={{
        //     headerShown: false, // Hide the header for this screen
        //   }}
      />
      <Drawer.Screen
        name="Notifications"
        component={NotificationsScreen}
        //   options={{
        //     headerShown: false, // Hide the header for this screen
        //   }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({});
