import React from 'react';
import MyTabs from './bottomtab';
import Cart from '@smartsalon/screens/cart';
import Address from '@smartsalon/screens/address';
import DrawerNavigation from './drawernavigator';
import Splash from '@smartsalon/screens/auth/splash';
import {Login} from '@smartsalon/screens/auth/login';
import {StyleSheet, Text, View} from 'react-native';
import EnterOtp from '@smartsalon/screens/auth/otp/EnterOtp';
import {NavigationContainer} from '@react-navigation/native';
import ReviewOrderDetails from '@smartsalon/screens/reviewOrder';
import SalonCategory from '@smartsalon/screens/saloncategory';
import SalonCartData from '@smartsalon/components/saloncartdata';
import Appointment from '@smartsalon/components/appoinement';
import ServiceAppointment from '@smartsalon/screens/serviceAppointment';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ViewAllProducts from '@smartsalon/components/viewAllProducts';
import FilterBy from '@smartsalon/screens/filterBy';
import ChangeAddress from '@smartsalon/screens/changeAddress';
import BookAppointmentPayment from '@smartsalon/screens/bookappointmentPayment';

export default function Navigation() {
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="splash">
        <Stack.Screen name="splash" component={Splash} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="EnterOtp" component={EnterOtp} />
        {/* <Stack.Screen name="MyTabs" component={MyTabs} /> */}
        <Stack.Screen name="Cart" component={Cart} />
        <Stack.Screen name="Address" component={Address} />
        <Stack.Screen
          name="ReviewOrderDetails"
          component={ReviewOrderDetails}
        />
        <Stack.Screen name="DrawerNavigation" component={DrawerNavigation} />
        <Stack.Screen name="SalonCategory" component={SalonCategory} />
        <Stack.Screen name="SalonCartData" component={SalonCartData} />
        <Stack.Screen name="Appointment" component={Appointment} />
        <Stack.Screen name="BookAppointmentPayment" component={BookAppointmentPayment} />
        <Stack.Screen
          name="ServiceAppointment"
          component={ServiceAppointment}
        />
        <Stack.Screen name="ViewAllProducts" component={ViewAllProducts} />
        <Stack.Screen name="FilterBy" component={FilterBy} />
        <Stack.Screen name ="ChangeAddress" component={ChangeAddress}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({});
