import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import CommonCarousel from '@smartsalon/components/carousel';
import CustomHeader from '@smartsalon/components/customHeader';
import {LOCAL_IMAGES} from '@smartsalon/utils/localImages';
import ProductCart from '@smartsalon/components/productcard';
import {postApiData} from '@smartsalon/utils/services';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import FastImage from 'react-native-fast-image';
import {COLORS} from '@smartsalon/themes/colors';
import CustomBottomSheet from '../customBottomSheet';
import { useNavigation } from '@react-navigation/native';


export default function Products() {
  const [productformdetail, setProductformdetail] = useState([]);
  const [visible, setVisible] = useState(false);
  const navigation=useNavigation<any>()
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
  const sortByPress=()=>{
    setVisible(!visible)
  }
  const filterBrand=()=>{
    navigation.navigate("FilterBy")
  }
  const cardRender = ({item, index}: any) => {
    // console.log("firstItem",item)
    return (
      // <View style={{borderWidth:1,}}>
      <>
        <ProductCart
          item={item.name}
          image={item.image_link}
          price={item.price}
          mrp={item.mrp}
          totalItem={item}
        />
      </>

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
        <FlatList
          data={productformdetail}
          renderItem={cardRender}
          numColumns={2}
          //  horizontal
          //  keyExtractor={}
          // style={{backgroundColor:'green'}}
        />
      </ScrollView>
      <View
        style={{
          height: vh(90),
          paddingVertical: vh(20),
          justifyContent: 'center',
        }}>
        <View
          style={{
            paddingHorizontal: vw(50),
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              width: 120,
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
            onPress={sortByPress}>
            <FastImage
              source={{
                uri: 'https://cdn-icons-png.flaticon.com/128/4662/4662255.png',
              }}
              style={styles.sortby}
            />
            <View>
              <Text style={styles.sortbyText}>{'Sort By'}</Text>
              <Text>{'Relevance'}</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              width: 120,
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
            onPress={filterBrand}>
            <FastImage
              source={{
                uri: 'https://cdn-icons-png.flaticon.com/128/8017/8017777.png',
              }}
              style={styles.sortby}
            />
            <View>
              <Text style={styles.sortbyText}>{'Filter'}</Text>
              <Text>{'Relevance'}</Text>
            </View>
          </TouchableOpacity>
         
        </View>
      
      </View>
      {
          visible && <CustomBottomSheet  visible={visible}  setVisible={setVisible} />
        }
    </>
  );
}

const styles = StyleSheet.create({
  sortby: {
    height: vh(20),
    width: vw(20),
  },
  sortbyText: {
    fontSize: vw(17),
    fontWeight: '400',
    color: COLORS.BLACK,
  },
});
