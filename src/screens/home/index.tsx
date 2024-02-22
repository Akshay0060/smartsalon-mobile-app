import React, {useEffect, useState} from 'react';
import FastImage from 'react-native-fast-image';
import {COLORS} from '@smartsalon/themes/colors';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import {categoryData} from '@smartsalon/utils/dummydata';
import {LOCAL_IMAGES} from '@smartsalon/utils/localImages';
import CustomHeader from '@smartsalon/components/customHeader';
import CustomHeading from '@smartsalon/components/customHeading';
import {DrawerActions, useNavigation} from '@react-navigation/native';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {getApiCall, postApiData} from '@smartsalon/utils/services';
import ProductCart from '@smartsalon/components/productcard';
import HomePolicy from '../bottomPolicy';
export default function Home() {
  const [productformdetail, setProductformdetail] = useState([]);
  ``;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cartTotalqnt, setCarttotalqnt] = useState([]);
  const totalproducyQnty = cartTotalqnt.reduce(
    (acc, item: any) => acc + item.quantity,
    0,
  );

  const navigation = useNavigation<any>();
  const topCategorydata = [
    {
      categoryName: 'Skincare',
      image:
        'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1707734110/face_care_1_3x_vimnkv.png',
    },
    {
      categoryName: 'Hair',
      image:
        'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1707733006/image_3_3x_uujmto.png',
    },
    {
      categoryName: 'Manicure-Pedicure',
      image:
        'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1707734432/Manicure_Pedicure_1_3x_vkmhkv.png',
    },
  ];
  const apidata = {
    brand: '',
  };
  useEffect(() => {
    postApiData(
      'user/getAllProducts',
      apidata,
      (callBack: any) => {
        setProductformdetail(callBack);
        console.log('navbar', callBack);
      },
      (error: any) => console.log('error', error),
    );
  }, []);
  useEffect(() => {
    getApiCall(
      'user/getCartDetails',
      (callBack: any) => {
        setCarttotalqnt(callBack[0].products);
        console.log('navbar', callBack[0].products);
        if (callBack) {
          // setShimmerLoader(false);
        }
      },
      (error: any) => console.log('error', error),
    );
  }, []);
  const drawerPress = () => {
    navigation.toggleDrawer()
  };
  const onpressMonson = () => {
    navigation.navigate('SalonCategory');
  };
  const categoryPress = (index: number, item: any) => {
    setCurrentIndex(index);
    // postApiData("")
  };
  const onpressViewAll = () => {
    navigation.navigate('ViewAllProducts');
  };
  const topCategoryItem = ({item, index}: any) => {
    return (
      <TouchableOpacity
        style={{marginLeft: vw(16), marginTop: vh(13)}}
        activeOpacity={0.6}>
        <FastImage
          source={{uri: item.image}}
          resizeMode="contain"
          style={{height: vh(130), width: vw(190), borderRadius: 10}}
        />
        <Text style={styles.nameText}>{item.categoryName}</Text>
      </TouchableOpacity>
    );
  };
  const cardRender = ({item, index}: any) => {
    return (
      <ProductCart
        item={item.name}
        image={item.image_link}
        price={item.price}
        mrp={item.mrp}
        totalItem={item}
      />
    );
  };
  const onCategoryRender = ({item, index}: any) => {
    return (
      <View
        style={
          index === currentIndex
            ? styles.categoryTextContainer
            : styles.categoryTextContainerbg
        }>
        <TouchableOpacity onPress={() => categoryPress(index, item)}>
          <Text
            style={
              index === currentIndex
                ? styles.itemname
                : styles.itemnamePresstext
            }>
            {item.categoryName}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <View>
      <CustomHeader
        leftIcon={LOCAL_IMAGES.backArrowIcon}
        searchIcon={LOCAL_IMAGES.searchIcon}
        rightIcon={LOCAL_IMAGES.shoppingIcon}
        onpressButton={drawerPress}
        cartTotalqnt={totalproducyQnty}
      />
      <ScrollView>
        <TouchableOpacity onPress={onpressMonson}>
          <FastImage
            source={{
              uri: 'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1703745872/Salon_Chain_off0dt.jpg',
            }}
            style={styles.banner}
          />
        </TouchableOpacity>
        <View style={styles.topCategory}>
          <CustomHeading title="Top Categories" />
        </View>
        <FlatList
          data={topCategorydata}
          renderItem={topCategoryItem}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
        <FastImage
          style={{
            height: vh(120),
            width: '100%',
            borderRadius: vw(12),
            marginTop: 10,
          }}
          source={{
            uri: 'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1707728100/banner_app_1_3x_j9zgos.png',
          }}
          resizeMode="contain"
        />
        <View style={styles.viewAllContianer}>
          <CustomHeading title="on our Rader" />
          <TouchableOpacity onPress={onpressViewAll}>
            <Text style={styles.viewAllText}>{'View All'}</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={categoryData}
          renderItem={onCategoryRender}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{marginLeft: vw(14)}}
        />

        <FlatList
          data={productformdetail.slice(8, 16)}
          renderItem={cardRender}
          horizontal
          contentContainerStyle={{marginTop: vh(18)}}
          showsHorizontalScrollIndicator={false}
        />
        <HomePolicy />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: vh(110),
    width: '100%',
  },
  viewAllContianer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: vw(22),
    marginVertical: vh(20),
    alignItems: 'center',
  },
  categoryTextContainer: {
    borderWidth: 1,
    padding: 8,
    marginHorizontal: 10,
    borderRadius: 5,
    borderColor: 'grey',
    backgroundColor: COLORS.BLACK,
  },
  itemname: {
    color: COLORS.WHITE,
    fontSize: vw(15),
    fontWeight: '400',
  },
  categoryTextContainerbg: {
    borderWidth: 1,
    padding: 8,
    marginHorizontal: 10,
    borderRadius: 5,
    borderColor: 'grey',
  },
  itemnamePresstext: {
    color: COLORS.BLACK,
    fontSize: vw(15),
    fontWeight: '400',
  },
  viewAllText: {
    color: COLORS.BLACK,
  },
  topCategory: {
    paddingHorizontal: vw(17),
    marginVertical: vh(20),
  },
  flatListContainer: {
    marginTop: vh(10),
    paddingVertical: 40,
  },
  nameText: {
    fontSize: vw(23),
    color: COLORS.BLACK,
    fontWeight: '400',
    lineHeight: vw(36),
    marginLeft: vw(6),
  },
});
