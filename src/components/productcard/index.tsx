import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import FastImage from 'react-native-fast-image';
import {LOCAL_IMAGES} from '@smartsalon/utils/localImages';
import {useDispatch} from 'react-redux';
import {addProduct} from '@smartsalon/redux/actions';

export default function ProductCart({item, image, price, mrp, totalItem}: any) {
  const dispatch = useDispatch();
  const addtoBag = (totalItem: any) => {
    dispatch(addProduct(totalItem, 1));
  };
  return (
    <View
      style={{
        // backgroundColor: 'red',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <FastImage
        source={{uri: image}}
        style={{height: vh(190), width: vw(190), backgroundColor: ''}}
        resizeMode="contain"
      />
      <Text
        style={{
          color: 'black',
          width: vw(220),
          paddingHorizontal: 20,
          textAlign: 'center',
        }}>
        {item.slice(0, 20)}
      </Text>
      <View
        style={{
          flexDirection: 'row',
          backgroundColor: '',
          alignItems: 'center',
        }}>
        <FastImage
          source={LOCAL_IMAGES.rupeeIcon}
          style={{height: vh(15), width: vw(15)}}
        />

        <Text style={{color: 'black', fontSize: vw(15)}}>{price}</Text>

        <FastImage
          source={LOCAL_IMAGES.rupeeIcon}
          style={{height: vh(15), width: vw(15)}}
        />
        <Text style={{color: 'black', fontSize: vw(15)}}>{mrp}</Text>
      </View>
      <TouchableOpacity
        onPress={() => addtoBag(totalItem)}
        style={{
          backgroundColor: 'black',
          width: 180,
          paddingVertical: 10,
          justifyContent: 'center',
          alignItems: 'center',
          borderWidth: 1,
          borderRadius: 8,
          marginTop: 20,
        }}>
        <Text style={{color: 'white', textAlign: 'center'}}>Add To Bag</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({});
