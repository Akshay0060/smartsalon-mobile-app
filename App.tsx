import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Navigation from '@smartsalon/router';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {persistor} from '@smartsalon/redux/store';
import {store} from '@smartsalon/redux/store';
export default function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <Navigation />
      </PersistGate>
    </Provider>
  );
}

const styles = StyleSheet.create({});
