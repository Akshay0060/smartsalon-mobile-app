import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import FastImage from 'react-native-fast-image';
import {LOCAL_IMAGES} from '@smartsalon/utils/localImages';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import {COLORS} from '@smartsalon/themes/colors';
import {useNavigation} from '@react-navigation/native';
import {getApiCall, postApiData} from '@smartsalon/utils/services';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {useDispatch} from 'react-redux';
import {addProduct, removeProductCart} from '@smartsalon/redux/actions';
export default function Cart() {
  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

  const navigation = useNavigation<any>();
  const [productformdetail, setProductformdetail] = useState([]);
  const [shimmerLoader, setShimmerLoader] = useState(true);
  const [updateQnt, setUpdateQnt] = useState(false);
  const [visible, setVisible] = useState(true);
  const [savedAddress, setSavedAddress] = useState([]);
  console.log('savedAddress', savedAddress);

  const dispatch = useDispatch<any>();

  const totalMRP = productformdetail.reduce(
    (acc, item: any) => acc + item.mrp * item.quantity,
    0,
  );
  const totalPrice = productformdetail.reduce(
    (acc, item: any) => acc + item.price * item.quantity,
    0,
  );
  const totalproducyQnty = productformdetail.reduce(
    (acc, item: any) => acc + item.quantity,
    0,
  );

  //api for getting card details
  useEffect(() => {
    getApiCall(
      'user/getCartDetails',
      (callBack: any) => {
        setProductformdetail(callBack[0].products);
        console.log('navbar', callBack[0].products);
        if (callBack) {
          setShimmerLoader(false);
        }
      },
      (error: any) => console.log('error', error),
    );
  }, []);

  // for getting all address which are already saved
  useEffect(() => {
    getApiCall(
      'user/getUserAddress',
      (resp: any) => {
        console.log('user/getUserAddress', resp);
        setSavedAddress(resp.addresses);
      },
      (error: any) => {
        console.log('use Details', error);
      },
    );
  }, []);

  const backpress = () => {
    navigation.goBack();
  };
  const checkoutPress = () => {
    navigation.navigate('ReviewOrderDetails');
  };
  const addAdressPress = () => {
    navigation.navigate('Address');
  };
  const minusPress = (item: any, quantity: number) => {
    dispatch(addProduct(item, quantity, setProductformdetail));
    setUpdateQnt(true);
  };
  const plusIconPress = (item: any, quantity: number) => {
    dispatch(addProduct(item, quantity, setProductformdetail));
    setUpdateQnt(true);
  };
  const removeProduct = productId => {
    dispatch(removeProductCart(productId, setProductformdetail));
  };
  const renderItemData = ({item, index}: any) => {
    return (
      <>
        <View
          style={{
            backgroundColor: COLORS.WHITE,
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 10,
          }}>
          {/* <ShimmerPlaceholder
            style={{width: 80, height: 110}}
            // shimmerColors={["green","yellow"]}
          > */}
          <FastImage
            source={{uri: item?.images[0]}}
            style={{height: vh(80), width: vw(110)}}
            resizeMode="contain"
          />
          {/* </ShimmerPlaceholder> */}

          <View style={{backgroundColor: ''}}>
            {/* <ShimmerPlaceholder
              style={{width: 320, height: 10, borderRadius: 20}}
              // shimmerColors={["green","yellow"]}
            > */}
            <View
              style={{
                width: 250,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text style={styles.productName}>{item.name}</Text>
              <TouchableOpacity onPress={() => removeProduct(item._id)}>
                <FastImage
                  style={{height: 50, width: 20}}
                  resizeMode="contain"
                  source={{
                    uri: 'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1708510605/icons8-remove-30_vxfwbj.png',
                  }}
                />
              </TouchableOpacity>
            </View>

            {/* </ShimmerPlaceholder> */}
            {/* <ShimmerPlaceholder
              style={{width: 320, height: 10, borderRadius: 20, marginTop: 30}}
              // shimmerColors={["green","yellow"]}
            > */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: vh(13),
                width: vw(260),
                marginLeft: vw(5),
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <FastImage
                  source={LOCAL_IMAGES.rupeeIcon}
                  style={{height: 18, width: 20, top: 2}}
                />
                <Text
                  style={{
                    fontSize: vw(18),
                    fontWeight: '500',
                    color: COLORS.BLACK,
                  }}>
                  {item.price * item.quantity}
                </Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  borderWidth: 1,
                  width: 99,
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderRadius: vw(18),
                  paddingHorizontal: vw(13),
                  paddingVertical: vh(7),
                  borderColor: 'grey',
                  opacity: 0.5,
                }}>
                {
                  <TouchableOpacity
                    hitSlop={{top: 20, bottom: 20, left: 50, right: 50}}
                    onPress={() => minusPress(item, -1)}>
                    <FastImage
                      source={LOCAL_IMAGES.minusIcon}
                      style={{height: 13, width: 16}}
                    />
                  </TouchableOpacity>
                }

                <Text
                  style={{
                    fontSize: vw(18),
                    fontWeight: '500',
                    color: COLORS.BLACK,
                  }}>
                  {item?.quantity}
                  {console.log('itemqunatity', item.quantity)}
                </Text>
                <TouchableOpacity
                  hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}
                  onPress={() => plusIconPress(item, 1)}>
                  <FastImage
                    source={LOCAL_IMAGES.plusIcon}
                    style={{height: 13, width: 16}}
                    tintColor={'black'}
                  />
                </TouchableOpacity>
              </View>
            </View>
            {/* </ShimmerPlaceholder> */}
          </View>
        </View>
      </>
    );
  };
  const itemseparator = () => {
    return (
      <View
        style={{
          backgroundColor: 'grey',
          height: 1,
          marginHorizontal: 20,
          opacity: 0.1,
        }}
      />

      // </View>
    );
  };
  return (
    <View style={{backgroundColor: 'white', flex: 1}}>
      <View style={styles.headerContainerView}>
        <TouchableOpacity onPress={backpress}>
          <FastImage
            source={LOCAL_IMAGES.backArrowIcon}
            style={{height: vh(20), width: vw(20)}}
          />
        </TouchableOpacity>
        <Text style={styles.mybagText}>My Bag</Text>
        <Text>
          {'  '}(
          {totalproducyQnty === 1
            ? totalproducyQnty + ' item'
            : totalproducyQnty + ' items'}
          )
        </Text>
      </View>
      {productformdetail.length > 0 ? (
        <>
          <ScrollView>
            <FlatList
              data={productformdetail}
              renderItem={renderItemData}
              ItemSeparatorComponent={itemseparator}
              contentContainerStyle={styles.flatListContainer}
            />
            <View style={styles.totalpriceContainer}>
              <Text style={styles.priceText}>Price Details</Text>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <Text style={styles.totalmrp}>Total MRP</Text>
                <View style={{flexDirection: 'row'}}>
                  <FastImage
                    source={LOCAL_IMAGES.rupeeIcon}
                    style={{height: vh(20), width: vw(20)}}
                  />
                  <Text style={styles.mrpprice}>{totalMRP}</Text>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <Text style={styles.subTotal}>Subtotal</Text>
                <View style={{flexDirection: 'row', backgroundColor: ''}}>
                  <FastImage
                    source={LOCAL_IMAGES.rupeeIcon}
                    style={{height: vh(20), width: vw(20)}}
                  />
                  <Text style={styles.mrpprice}>{totalPrice}</Text>
                </View>
              </View>
              <View
                style={{
                  height: 1,
                  opacity: 0.3,
                  backgroundColor: 'grey',
                  marginVertical: vh(7),
                }}
              />
              {false && (
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <Text style={styles.discountText}>Discount </Text>
                  <View style={{flexDirection: 'row', backgroundColor: ''}}>
                    <FastImage
                      tintColor={'#388e3c'}
                      source={LOCAL_IMAGES.minusIcon}
                      resizeMode="contain"
                      style={{height: vh(20), width: vw(12)}}
                    />

                    <FastImage
                      source={LOCAL_IMAGES.rupeeIcon}
                      style={{height: vh(20), width: vw(20)}}
                      tintColor={'#388e3c'}
                    />
                    <Text style={styles.discount}>3,571.01</Text>
                  </View>
                </View>
              )}
              <View
                style={{
                  height: 1,
                  opacity: 0.3,
                  backgroundColor: 'grey',
                  marginVertical: vh(7),
                }}
              />

              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <Text style={styles.totalAmount}>Total Amount </Text>
                <View style={{flexDirection: 'row', backgroundColor: ''}}>
                  <FastImage
                    source={LOCAL_IMAGES.rupeeIcon}
                    style={{height: vh(20), width: vw(20)}}
                  />
                  <Text style={styles.totalAmount}>{totalPrice}</Text>
                </View>
              </View>
            </View>
          </ScrollView>
          <View
            style={{
              flexDirection: 'row',
              borderWidth: 1,
              paddingVertical: 7,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#fffbf6',
              borderColor: '#fffbf6',
              marginVertical: vh(13),
            }}>
            <FastImage
              source={LOCAL_IMAGES.fireIcon}
              style={{height: vh(20), width: vw(20)}}
              resizeMode="contain"
              tintColor={'#388e3c'}
            />
            <Text style={styles.wowText}> Wooho ! You save </Text>
            <FastImage
              source={LOCAL_IMAGES.rupeeIcon}
              style={{height: vh(20), width: vw(20)}}
              resizeMode="contain"
              tintColor={'#388e3c'}
            />
            <Text style={styles.wowText}>
              {totalMRP - totalPrice} on this order
            </Text>
          </View>
          {
            <>
              {savedAddress.length > 0 && (
                <TouchableOpacity
                  style={styles.checkoutButtonContainer}
                  onPress={checkoutPress}>
                  <Text style={styles.checkout}>Checkout</Text>
                </TouchableOpacity>
              )}

              {savedAddress.length === 0 && (
                <TouchableOpacity
                  style={styles.checkoutButtonContainer}
                  onPress={addAdressPress}>
                  <Text style={styles.checkout}>Add Address</Text>
                </TouchableOpacity>
              )}
            </>
          }
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainerView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: vh(19),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.37,
    shadowRadius: 0.49,
    elevation: 1,
    borderTopWidth: 0,
  },
  mybagText: {
    fontSize: vw(20),
    fontWeight: '500',
    color: COLORS.BLACK,
    marginLeft: vw(14),
  },
  signtext: {
    fontSize: vw(20),
    fontWeight: '500',
  },
  productName: {
    color: COLORS.BLACK,
    fontSize: vw(14),
    marginLeft: vw(5),
    // backgroundColor:'red',
    width: vw(210),
  },
  flatListContainer: {
    paddingHorizontal: 5,
    paddingBottom: vh(8),
  },
  priceText: {
    color: COLORS.BLACK,
    fontSize: vw(20),
  },
  totalpriceContainer: {
    marginHorizontal: vw(25),
  },
  checkoutButtonContainer: {
    backgroundColor: COLORS.BLACK,
    marginHorizontal: vw(22),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: vh(11),
    borderRadius: vw(11),
    borderWidth: 1,
    marginVertical: vh(14),
  },
  checkout: {
    color: COLORS.WHITE,
    fontSize: vw(17),
    fontWeight: '500',
    textAlign: 'center',
  },
  wowText: {
    color: '#388e3c',
    fontSize: vw(18),
  },
  totalmrp: {
    fontSize: vw(16),
    color: COLORS.BLACK,
    fontWeight: '400',
  },
  mrpprice: {
    fontSize: vw(16),
    color: COLORS.BLACK,
    fontWeight: '400',
  },
  subTotal: {
    fontSize: vw(16),
    color: COLORS.BLACK,
    fontWeight: '400',
  },
  totalAmount: {
    fontSize: vw(20),
    fontWeight: '600',
    color: COLORS.BLACK,
  },
  discount: {
    color: '#388e3c',
  },
  discountText: {
    fontSize: vw(10),
  },
});
