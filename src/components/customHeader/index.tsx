import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import FastImage from 'react-native-fast-image';
import {COLORS} from '@smartsalon/themes/colors';
import {useNavigation} from '@react-navigation/native';

export default function CustomHeader(props: any) {
  const {leftIcon, searchIcon, rightIcon, onpressButton, cartTotalqnt} = props;
  const navigation = useNavigation<any>();
  const cartpress = () => {
    navigation.navigate('Cart');
  };
  const backPress = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity onPress={onpressButton}>
        <FastImage
          source={leftIcon}
          style={styles.iconImg}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <View style={styles.rightIconView}>
        <TouchableOpacity>
          <FastImage
            source={searchIcon}
            style={{height: vh(30), width: vw(30)}}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Add the "12" text above the shopping bag icon */}
        <TouchableOpacity
          style={styles.shoppingBagContainer}
          onPress={cartpress}>
          <FastImage
            source={rightIcon}
            style={{height: vh(30), width: vw(30)}}
            resizeMode="contain"
          />
          <View style={styles.shoppingBagBadge}>
            <Text style={styles.shoppingBagText}>{cartTotalqnt}</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: COLORS.WHITE,
    height: vh(60),
    paddingHorizontal: vh(15),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rightIconView: {
    flexDirection: 'row',
    width: vw(88),
    justifyContent: 'space-between',
  },
  shoppingBagContainer: {
    position: 'relative',
    alignItems: 'center',
    marginRight: vw(12),
  },
  shoppingBagBadge: {
    position: 'absolute',
    top: -8,
    right: -10,
    paddingHorizontal: 4,
    paddingVertical: 2,
    backgroundColor: 'red',
    borderRadius: vw(30),
    borderWidth: vh(1),
    borderColor: 'red',
    width: vw(24),
    justifyContent: 'center',
    alignItems: 'center',
  },
  shoppingBagText: {
    fontSize: 12,
    color: COLORS.WHITE,
  },
  iconImg: {
    height: vh(30),
    width: vw(30),
  },
});
