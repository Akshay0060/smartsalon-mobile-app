import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {LOCAL_IMAGES} from '@smartsalon/utils/localImages';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import {COLORS} from '@smartsalon/themes/colors';
import FastImage from 'react-native-fast-image';
import {useSelector} from 'react-redux';

export default function Profile() {
  const userdetails = useSelector(
    store => store.authReducer.userData.phoneNumber,
  );
  console.log('userDetails', userdetails);
  const proileData = [
    {
      image: LOCAL_IMAGES.orderIcon,
      heading: 'Orders',
      subHeading: 'View Past orders',
      rigthArrow: LOCAL_IMAGES.nextIcon,
    },
    {
      image: LOCAL_IMAGES.orderIcon,
      heading: 'Orders',
      subHeading: 'View Past orders',
      rigthArrow: LOCAL_IMAGES.nextIcon,
    },
    {
      image: LOCAL_IMAGES.orderIcon,
      heading: 'Orders',
      subHeading: 'View Past orders',
      rigthArrow: LOCAL_IMAGES.nextIcon,
    },
    {
      image: LOCAL_IMAGES.orderIcon,
      heading: 'Orders',
      subHeading: 'View Past orders',
      rigthArrow: LOCAL_IMAGES.nextIcon,
    },
    {
      image: LOCAL_IMAGES.orderIcon,
      heading: 'Orders',
      subHeading: 'View Past orders',
      rigthArrow: LOCAL_IMAGES.nextIcon,
    },
    {
      image: LOCAL_IMAGES.orderIcon,
      heading: 'Orders',
      subHeading: 'View Past orders',
      rigthArrow: LOCAL_IMAGES.nextIcon,
    },
    {
      image: LOCAL_IMAGES.orderIcon,
      heading: 'Orders',
      subHeading: 'View Past orders',
      rigthArrow: LOCAL_IMAGES.nextIcon,
    },
    {
      image: LOCAL_IMAGES.orderIcon,
      heading: 'Orders',
      subHeading: 'View Past orders',
      rigthArrow: LOCAL_IMAGES.nextIcon,
    },
    {
      image: LOCAL_IMAGES.orderIcon,
      heading: 'Order summery',
      subHeading: 'View Past orders',
      rigthArrow: LOCAL_IMAGES.nextIcon,
    },
    {
      image: LOCAL_IMAGES.orderIcon,
      heading: 'Orders',
      subHeading: 'View Past orders',
      rigthArrow: LOCAL_IMAGES.nextIcon,
    },
    {
      image: LOCAL_IMAGES.orderIcon,
      heading: 'Orders',
      subHeading: 'View Past orders',
      rigthArrow: LOCAL_IMAGES.nextIcon,
    },
    {
      image: LOCAL_IMAGES.orderIcon,
      heading: 'Orders',
      subHeading: 'View Past orders',
      rigthArrow: LOCAL_IMAGES.nextIcon,
    },
  ];
  const customData = [
    {
      settingScreen: 'home',
    },
    {
      settingScreen: 'home',
    },
    {},
  ];
  const onrenderItem = ({item}: any) => {
    return (
      <View
        style={{
          backgroundColor: '',
          justifyContent: 'space-between',
          display: 'flex',
          flexDirection: 'row',
          paddingVertical: vh(15),
        }}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Image source={item.image} style={{height: vh(30), width: vw(30)}} />
          <View style={{marginLeft: vw(10)}}>
            <Text
              style={{
                fontSize: vw(15),
                fontWeight: '600',
                color: COLORS.BLACK,
              }}>
              {item.heading}
            </Text>
            <Text>{item.subHeading}</Text>
          </View>
        </View>

        <View style={{alignItems: 'flex-end'}}>
          <Image
            source={LOCAL_IMAGES.nextIcon}
            style={{height: vh(30), width: vw(30)}}
          />
        </View>
      </View>
    );
  };
  return (
    <>
      <View style={styles.prifleMainContainer}>
        <View style={{ paddingHorizontal: 20,marginTop:10}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              borderRadius: 20,
              borderWidth: 1,
              borderColor: 'grey',
              paddingVertical: 10,
            }}>
            <FastImage
              resizeMode="contain"
              style={{height: vh(50), width: vw(70)}}
              source={{
                uri: 'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1708580507/user_tntkwh.png',
              }}
            />
            <Text style={styles.phoneNumber}>{userdetails}</Text>
          </View>
        </View>
        <View
          style={{
            paddingHorizontal: vh(20),
            backgroundColor: 'whitesmoke',
            borderRadius: vh(10),
            marginHorizontal: vw(14),
            marginTop:vh(10),
          }}>
          <FlatList
            data={proileData}
            renderItem={onrenderItem}
            scrollEnabled={false}
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  prifleMainContainer: {
    flex: 1,
    // backgroundColor: 'grey',
    // width:'100%'
  },
  phoneNumber: {
    fontSize: vw(16),
    fontWeight: '500',
    color: COLORS.BLACK,
  },
});
