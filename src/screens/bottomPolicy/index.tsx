import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {HomeapgePolicy} from '@smartsalon/utils/dummydata';
import FastImage from 'react-native-fast-image';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import {COLORS} from '@smartsalon/themes/colors';

export default function HomePolicy() {
  const HomeapgePolicy = [
    {
      image: 'https://cdn-icons-png.flaticon.com/128/7444/7444775.png',
      heading: '100% Athentic',
      subHeading: 'All our  products are directly sourced from brands',
    },
    {
      image: 'https://cdn-icons-png.flaticon.com/128/4947/4947265.png',
      heading: 'Free Shipping',
      subHeading: 'on all orders above rs 499',
    },
    {
      image: 'https://cdn-icons-png.flaticon.com/128/2763/2763384.png',
      heading: 'Certified Beauty Advisors',
      subHeading: 'Get expert consultations',
    },
    {
      image: 'https://cdn-icons-png.flaticon.com/128/11083/11083555.png',
      heading: 'Easy Returns',
      subHeading: 'Hassle-free pick-ups and refunds',
    },
  ];

  const onrenderData = ({item, index}: any) => {
    return (
      <View style={styles.policyItem}>
        <FastImage
          source={{uri: item.image}}
          style={{height: vh(27), width: vw(27)}}
          resizeMode="contain"
        />
        <View style={{marginLeft: vw(22)}}>
          <Text style={styles.headingText}>{item.heading}</Text>
          <Text style={styles.subHeading}>{item.subHeading}</Text>
        </View>
      </View>
    );
  };
  return (
    <View style={{backgroundColor: '#fce9e8', marginTop: vh(42)}}>
      <FlatList
        data={HomeapgePolicy}
        renderItem={onrenderData}
        contentContainerStyle={styles.containerStyle}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  policyItem: {
    flexDirection: 'row',
    // borderWidth:1,
    paddingHorizontal: vw(22),
    paddingVertical: vh(20),
    alignItems: 'center',
  },
  headingText: {
    color: COLORS.BLACK,
    fontSize: vw(18),
    fontWeight: '500',
  },
  subHeading: {
    color: COLORS.MISTY_GREY,
    fontSize: vw(14),
    fontWeight: '300',
    marginTop: vh(3),
  },
  containerStyle:{marginBottom: 60, paddingVertical: 20}
});
