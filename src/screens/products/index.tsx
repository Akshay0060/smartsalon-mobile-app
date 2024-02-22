import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import CommonCarousel from '@smartsalon/components/carousel';
import CustomHeader from '@smartsalon/components/customHeader';
import {LOCAL_IMAGES} from '@smartsalon/utils/localImages';
import ProductCart from '@smartsalon/components/productcard';
import {postApiData} from '@smartsalon/utils/services';

export default function ViewAllProducts() {
  const [productformdetail, setProductformdetail] = useState([]);
  const apidata = {
    brand: '',
  };
  useEffect(() => {
    postApiData(
      'user/getAllProducts',
      apidata,
      (callBack: any) => {
        setProductformdetail(callBack);
        // console.log("navbar", callBack);
      },
      (error: any) => console.log('error', error),
    );
  }, []);
  const cartData = [
    {
      productname: 'argatin karatin',
      image: LOCAL_IMAGES.shopbagIcon,
    },
    {
      productname: 'argatin karatin',
      image: LOCAL_IMAGES.shopbagIcon,
    },
    {
      productname: 'argatin karatin',
      image: LOCAL_IMAGES.shopbagIcon,
    },
    {
      productname: 'argatin karatin',
      image: LOCAL_IMAGES.shopbagIcon,
    },
    {
      productname: 'argatin karatin',
      image: LOCAL_IMAGES.shopbagIcon,
    },
    {
      productname: 'argatin karatin',
      image: LOCAL_IMAGES.shopbagIcon,
    },
  ];
  const cardRender = ({item, index}: any) => {
    // console.log("firstItem",item)
    return (
      // <View style={{borderWidth:1,}}>
      <View style={{width: 200, marginTop: 10}}>
        <ProductCart
          item={item.name}
          image={item.image_link}
          price={item.price}
          mrp={item.mrp}
          totalItem={item}
        />
      </View>

      // </View>
    );
  };
  return (
    <>
      <CustomHeader
        leftIcon={LOCAL_IMAGES.backArrowIcon}
        searchIcon={LOCAL_IMAGES.searchIcon}
        rightIcon={LOCAL_IMAGES.shoppingIcon}
      />
      <ScrollView>
        <CommonCarousel />
        {/* <ProductCart/>
         */}
        <FlatList
          data={productformdetail}
          renderItem={cardRender}
          numColumns={2}
          //  horizontal
          //  keyExtractor={}
          // style={{backgroundColor:'green'}}
          contentContainerStyle={{}}
        />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({});
