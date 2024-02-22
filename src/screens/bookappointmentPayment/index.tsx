import * as React from 'react';
import {
  SafeAreaView,
  StatusBar,
  FlatList,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {useState} from 'react';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import FastImage from 'react-native-fast-image';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Custombutton from '@smartsalon/components/button';
import RazorpayCheckout from 'react-native-razorpay';
import {postApiData} from '@smartsalon/utils/services';
import {useSelector} from 'react-redux';
import {COLORS} from '@smartsalon/themes/colors';
import {radiobuttonData} from '@smartsalon/utils/dummydata';

const availableDates = [
  {
    slotTimes: '08:00-09:00',
  },
  {
    slotTimes: '9:00-10:00',
  },
  {
    slotTimes: '11:00-12:00',
  },
  {
    slotTimes: '12:00-01:00',
  },
  {
    slotTimes: '01:00-02:00',
  },
  {
    slotTimes: '02:00-03:00',
  },
  {
    slotTimes: '03:00-04:00',
  },
  {
    slotTimes: '04:00-05:00',
  },
  {
    slotTimes: '05:00-06:00',
  },
  {
    slotTimes: '06:00-07:00',
  },
  {
    slotTimes: '07:00-08:00',
  },
];

export default function BookAppointmentPayment() {
  const [bordercolor, setBorderColor] = useState(0);
  const [timeslot, setTimeslot] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [pickedDate, setPickedDate] = useState(null);
  const services = useSelector(store => store?.addServicesReducer?.serviceData);
  const [selectedOption, setSelectedOption] = useState(null);
  console.log('picked date ', pickedDate);
  console.log('picked date ', timeslot);

  const timeselectPress = (index: number, timeslot: any) => {
    setBorderColor(index);
    setTimeslot(timeslot);
  };
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const radioButtonPress = (paymentMethod: any) => {
    setSelectedOption(paymentMethod);
  };
  const handleConfirm = date => {
    // console.warn("A date has been picked: ", date);
    setPickedDate(date);
    hideDatePicker();
  };

  const bookAppointmentPress = () => {
    const data = {};
    postApiData(
      'user/bookAppointment',
      data,
      (resp: any) => {
        var orderdata = resp;
        // setorderDetailsData(resp);
        if (true) {
          console.log('responsecreateorder', resp._doc._id);
          let options = {
            description: 'Credits towards consultation',
            image:
              'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1707133149/smart_salon_logo_xictc0.png',
            currency: 'INR',
            key: 'rzp_live_ZmjmD6vtJZ9giq',
            amount: resp.amount,
            // orderDetailData?._doc?.totalPayableAmount,
            name: 'Smart Salon',
            order_id: resp.id, //Replace this with an order_id created using Orders API.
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
              alert(`Success: ${response?.razorpay_payment_id}`);
            })
            .catch(error => {
              // handle failure
              // console.log("handlererrorPayment",error.description)
              alert(`Error: ${error.description} `);
            });
        } else {
          Alert('order placed sucessfully');
          console.log('orderplaced');
        }
        // if(currentIndex==0){
        //   captureOrderDetails(response?.razorpay_payment_id, orderdata);
        // }
      },
      (error: any) => console.log('error', error),
    );
  };
  const timerRender = ({item, index}: any) => {
    return (
      <TouchableOpacity
        onPress={() => timeselectPress(index, item.slotTimes)}
        activeOpacity={0.6}>
        <View
          style={{
            backgroundColor: 'white',
            marginLeft: 10,
            marginTop: 20,
            paddingVertical: 8,
            paddingHorizontal: vw(48),
            borderRadius: vw(18),
            borderColor: bordercolor == index ? 'red' : 'white',
            borderWidth: 1,
          }}>
          <Text>{item.slotTimes}</Text>
        </View>
      </TouchableOpacity>
    );
  };
  const servicesRender = ({item, index}: any) => {
    // console.log('serviceRender',item)
    return (
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingHorizontal: vw(22),
          paddingTop: vh(20),
        }}>
        <Text style={styles.serviceText}>
          {item.gender}
          {'/'}
          {item.service}
          {item.subCategory}
        </Text>
        <Text style={styles.serviceText}>
          {'rs '}
          {item.price}
        </Text>
      </View>
    );
  };
  return (
    <SafeAreaView>
      <StatusBar backgroundColor="transparent" barStyle="dark-content" />
      {/* <Button title="Show Date Picker" onPress={showDatePicker} /> */}
      <FlatList data={services} renderItem={servicesRender} />
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: vh(20),
          marginLeft: vw(20),
        }}
        onPress={showDatePicker}>
        <FastImage
          source={{
            uri: 'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1708329795/calendar_x3xnal.png',
          }}
          style={{height: vh(25), width: vw(25)}}
          resizeMode="contain"
        />
        <Text style={{marginLeft: vw(10), color: '#000000', fontWeight: '500'}}>
          select Date
        </Text>
        {/* <Text style={{marginLeft: vw(10), color: '#000000', fontWeight: '500'}}>
        {pickedDate.toLocaleDateString() }
        </Text> */}
        <Text style={{marginLeft: vw(10), color: '#000000', fontWeight: '500'}}>
          {' '}
          {pickedDate ? pickedDate.toLocaleDateString() : 'No date  selected'}
        </Text>
      </TouchableOpacity>

      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: vh(20),
          marginLeft: vw(20),
        }}>
        <FastImage
          source={{
            uri: 'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1708328328/clock_uamloj.png',
          }}
          style={{height: vh(25), width: vw(25)}}
          resizeMode="contain"
        />
        <Text style={{marginLeft: vw(10), color: '#000000', fontWeight: '500'}}>
          select time
        </Text>
        <Text style={{marginLeft: vw(10), color: '#000000', fontWeight: '500'}}>
          {' '}
          {timeslot ? timeslot : 'No time  selected'}
        </Text>
      </View>

      <FlatList
        data={availableDates}
        renderItem={timerRender}
        horizontal={false} // Set horizontal to false
        numColumns={2} // Specify the number of columns
      />

      <View
        style={{
          flexDirection: 'row',
          marginTop: 20,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        {radiobuttonData.map((item, index) => {
          return (
            <TouchableOpacity
              style={{display: 'flex', flexDirection: 'row'}}
              onPress={() => radioButtonPress(item.paymentMethod)}>
              <View
                style={{
                  height: 20,
                  width: 20,
                  borderRadius: 20,
                  backgroundColor:
                    selectedOption === item.paymentMethod ? '#007bff' : '#ccc',
                  borderWidth: 1,
                }}
              />

              <Text style={styles.paymentMethodText}>{item.paymentMethod}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <Custombutton
        title={'BookAppointment'}
        buttonpress={bookAppointmentPress}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#eaeaea',
  },
  serviceText: {
    fontSize: vw(14),
    fontWeight: '500',
    color: COLORS.BLACK,
  },
  paymentMethodText: {
    fontWeight: '500',
    fontSize: vh(16),
    color: COLORS.BLACK,
  },
});
