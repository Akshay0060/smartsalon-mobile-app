import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  Image,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import CustomHeader from '@smartsalon/components/customHeader';
import {COLORS} from '@smartsalon/themes/colors';
import FastImage from 'react-native-fast-image';
import {LOCAL_IMAGES} from '@smartsalon/utils/localImages';
import {getApiCall, postApiData} from '@smartsalon/utils/services';
import {
  calculateTotalMrp,
  calculateTotalPrice,
} from '@smartsalon/utils/commonFunction';
import RazorpayCheckout from 'react-native-razorpay';
import {useNavigation} from '@react-navigation/native';

export default function ReviewOrderDetails({route}: any) {
  const obj = route?.params?.itemData;
  console.log('routedata', route?.params?.itemData);
  const [orderDetailData, setorderDetailsData] = useState({});
  console.log('oreDetailsData', orderDetailData?._doc?._id);
  const paymentmethodsData = [
    {
      methodeIcon:
        'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1707912051/cash-on-delivery_k2am5u.png',
      methodText: 'Pay On Delivery',
      subMethodText: 'pay with cash on Delivery',
    },
    {
      methodeIcon:
        'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1707912205/cashless-payment_prauj8.png',
      methodText: 'Online Payment',
      subMethodText: 'Debit Card, Credit Card , Upi',
    },
  ];

  // const { itemData } = route?.params;
  const [deliveryPress, setDeliveryPress] = useState(false);
  const [totalproducts, setTotalProducts] = useState([]);
  const [latestAddress, setLatestAddress] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [totalAmountvalue, setTotalAmount] = useState('');
  const [cash, setCash] = useState(false);
  const [orderIdData, setOrderIdData] = useState('');

  console.log('latestAddress', currentIndex);
  const navigation = useNavigation<any>();
  const expectedDilveryPress = () => {
    setDeliveryPress(!deliveryPress);
  };
  const totalproducyQnty = totalproducts.reduce(
    (acc, item: any) => acc + item.quantity,
    0,
  );
  const totalMrp = calculateTotalMrp(totalproducts);
  const totalPrice = calculateTotalPrice(totalproducts);
  useEffect(() => {
    getApiCall(
      'user/getCartDetails',
      (callBack: any) => {
        setTotalProducts(callBack[0].products);
        console.log('navbar', callBack[0].products);
        if (callBack) {
          // setShimmerLoader(false);
        }
      },
      (error: any) => console.log('error', error),
    );
  }, []);
  useEffect(() => {
    getApiCall(
      'user/getUserAddress',
      (resp: any) => {
        const lastAddress = resp.addresses[resp.addresses.length - 1];
        console.log('resperror', lastAddress);
        setLatestAddress(lastAddress);
      },
      (error: any) => {
        console.log('error', error);
      },
    );
  }, []);
  
  
  const backpress = () => {
    navigation.goBack();
  };

  const renderItemorder = ({item, index}: any) => {
    return (
      <View style={styles.imageContainer}>
        <View
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            backgroundColor: '#eda99f',
            height: vh(19),
            width: vw(20),
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: vw(20),
          }}>
          <Text>{item.quantity}</Text>
        </View>
        <FastImage
          source={{uri: item.images[0]}}
          style={{height: vh(50), width: vw(130)}}
          resizeMode="contain"
        />
      </View>
    );
  };

  //   orderId ,
  //  orderAmount = req.body.orderAmount;
  //         let customerAmount = req.body.customerAmount;
  //         let paymentMethod = req.body.paymentMethod

  const captureOrderDetails = (razorpayid, orderData) => {
    const data = {
      orderId: (orderData._doc._id).toString(),
      orderAmount: orderData._doc.totalPayableAmount,
      paymentMethod: currentIndex == 1? 2 : 1,
      razorPayId: razorpayid,
    };
    postApiData(
      'user/captureProductOrder',
      data,
      (resp: any) => {
        console.log('respcoming', resp);
      },
      (error: any) => {
        console.log('error', error);
      },
    );
  };
  const handlePayment = () => {
    const data = {
      addresses:
        route?.params?.itemData && Object.keys(route.params.itemData).length > 0
          ? route?.params?.itemData
          : latestAddress,
      name: 'pushpraj',
      phoneNumber: '7905804993',
      paymentMethod: currentIndex + 1,
      orderAmount: totalPrice,
    };

    postApiData(
      'user/createProductOrder',
      data,
      (resp: any) => {
         var orderdata=resp
        // setorderDetailsData(resp);
        if(currentIndex ==1 && resp){
          console.log('responsecreateorder', resp._doc._id);
          let  options = {
            description: 'Credits towards consultation',
            image: 'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1707133149/smart_salon_logo_xictc0.png',
            currency: 'INR',
            key: 'rzp_live_ZmjmD6vtJZ9giq',
            amount: resp.amount,
            // orderDetailData?._doc?.totalPayableAmount,
            name: 'Smart Salon',
            order_id:resp.id, //Replace this with an order_id created using Orders API.
            prefill: {
              email: 'gaurav.kumar@example.com',
              contact: '9191919191',
              name: 'Gaurav Kumar',
            },
            theme: {color: '#000000'},
          };
          RazorpayCheckout.open(options)
            .then(response => {
              // handle success
              captureOrderDetails(response?.razorpay_payment_id, orderdata);
              alert(`Success: ${response?.razorpay_payment_id}`);
            })
            .catch(error => {
              // handle failure
              // console.log("handlererrorPayment",error.description)
              alert(`Error: ${error.description} `);
            });
        }
        else{
          Alert('order placed sucessfully')
          console.log("orderplaced",)

        }
        // if(currentIndex==0){
        //   captureOrderDetails(response?.razorpay_payment_id, orderdata);
        // }
      },
      (error: any) => console.log('error', error),
    );
  
  };
  const changePress = () => {
    navigation.navigate('ChangeAddress');
  };
  const paymentmethodeSelected = index => {
    setCurrentIndex(index);
  };
  const paymentRender = ({item, index}: any) => {
    return (
      <>
        <TouchableOpacity onPress={() => paymentmethodeSelected(index)}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: vh(20),
            }}>
            <View
              style={{display: 'flex', flexDirection: 'row', right: vw(35)}}>
              <FastImage
                source={{uri: item.methodeIcon}}
                style={{height: vh(30), width: vw(130)}}
                resizeMode="contain"
              />
              <View style={{backgroundColor: '', right: vw(28)}}>
                <Text>{item.methodText}</Text>
                <Text>{item.subMethodText}</Text>
              </View>
            </View>
            <View>
              <View
                style={{
                  height: 25,
                  width: 25,
                  borderWidth: 1,
                  borderRadius: 25,
                  borderColor: 'black',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                {currentIndex == index && (
                  <View
                    style={{
                      height: 20,
                      width: 20,
                      borderWidth: 1,
                      borderRadius: 25,
                      borderColor: 'black',
                      backgroundColor: 'black',
                    }}></View>
                )}
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </>
    );
  };
  return (
    <>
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

      <ScrollView>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: vw(20),
            paddingVertical: vh(10),
            alignItems: 'center',
          }}>
          <Text style={styles.Address}> Address </Text>
          <TouchableOpacity onPress={changePress}>
            <Text style={styles.change}>Change</Text>
          </TouchableOpacity>
        </View>
        {route?.params?.itemData &&
        Object.keys(route.params.itemData).length > 0 ? (
          <View style={{paddingHorizontal: vw(20), paddingVertical: vh(15)}}>
            <View style={{display: 'flex', flexDirection: 'row'}}>
              <Text>{route?.params?.itemData?.name}</Text>
              <Text>{route?.params?.itemData?.address1}</Text>
              <Text>{route?.params?.itemData.address2}</Text>
              <Text>{route?.params?.itemData.city}</Text>
              <Text>{route?.params?.itemData.state}</Text>
              <Text>{route?.params?.itemData.pincode}</Text>
            </View>
            <Text>
              <Text>mbile:</Text>
              {route?.params?.itemData?.phoneNumber}
            </Text>
          </View>
        ) : (
          <View style={{paddingHorizontal: vw(20), paddingVertical: vh(15)}}>
            <View style={{display: 'flex', flexDirection: 'row'}}>
              <Text>{latestAddress?.name}</Text>
              <Text>{latestAddress?.address1}</Text>
              <Text>{latestAddress?.address2}</Text>
              <Text>{latestAddress?.city}</Text>
              <Text>{latestAddress?.state}</Text>
              <Text>{latestAddress?.pincode}</Text>
            </View>
            <Text>
              <Text>mbile:</Text>
              {latestAddress?.phoneNumber}
            </Text>
          </View>
        )}
        <View style={styles.lineText} />

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: vw(20),
            paddingVertical: vh(15),
            backgroundColor: 'grey',
          }}>
          <Text style={styles.Address}> Payment Methode </Text>
        </View>

        <FlatList data={paymentmethodsData} renderItem={paymentRender} />

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: vw(20),
            paddingVertical: vh(15),
          }}>
          <Text style={styles.Address}> Expected Delivery </Text>
          <TouchableOpacity onPress={expectedDilveryPress}>
            <Text style={styles.change}>Select</Text>
          </TouchableOpacity>
        </View>
        {deliveryPress && (
          <>
            <FlatList
              data={totalproducts}
              renderItem={renderItemorder}
              numColumns={3}
              // contentContainerStyle={{backgroundColor:'green'}}
              ItemSeparatorComponent={() => {
                return <View style={{marginLeft: 20}}></View>;
              }}
            />
          </>
        )}
        <View style={styles.lineText} />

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
              <Text style={styles.mrpprice}>{totalMrp}</Text>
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
              <Text style={styles.discount}>{totalMrp-totalPrice} </Text>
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

        <View style={styles.lineTextbottom} />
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
        <Text style={styles.wowText}>{totalMrp-totalPrice} on this order</Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          // backgroundColor: 'red',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: vw(10),
        }}>
        <View>
          <Text>{'Total Amount '}</Text>
          <Text>{totalPrice}</Text>
        </View>

        <TouchableOpacity
          style={styles.checkoutButtonContainer}
          onPress={handlePayment}>
          <Text style={styles.checkout}>
            {currentIndex == 0 ? 'Place Order' : 'Continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  Address: {
    fontSize: vh(16),
    fontWeight: '500',
    color: COLORS.BLACK,
  },
  change: {
    fontSize: vh(16),
    fontWeight: '300',
    color: COLORS.BLACK,
  },
  priceText: {
    color: COLORS.BLACK,
    fontSize: vw(20),
  },
  totalpriceContainer: {
    marginHorizontal: vw(25),
    // backgroundColor:'red',
    marginTop: vh(20),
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
  lineText: {
    // borderBottomWidth:vh(5),
    backgroundColor: COLORS.MISTY_GREY,
    height: vh(4),
    opacity: 0.2,
  },
  lineTextbottom: {
    backgroundColor: COLORS.MISTY_GREY,
    height: vh(1),
    opacity: 0.2,
    marginTop: vh(18),
  },
  checkoutButtonContainer: {
    backgroundColor: COLORS.BLACK,
    // marginHorizontal: vw(22),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: vh(11),
    borderRadius: vw(11),
    borderWidth: 1,
    marginVertical: vh(14),
    width: vw(130),
  },
  checkout: {
    color: COLORS.WHITE,
    fontSize: vw(17),
    fontWeight: '500',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  imageContainer: {
    borderWidth: 1,
    borderColor: 'grey',
    height: vh(80),
    width: vw(100),
    borderRadius: vh(8),
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: vh(8),
    marginVertical: vh(8),
    // marginTop:vh(8)
  },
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
});
