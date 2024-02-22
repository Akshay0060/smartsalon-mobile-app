import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import {LOCAL_IMAGES} from '@smartsalon/utils/localImages';
import {COLORS} from '@smartsalon/themes/colors';
import Share from 'react-native-share';
import {Rating, AirbnbRating} from 'react-native-ratings';
import Custombutton from '../button';
import { useNavigation } from '@react-navigation/native';

export default function Appointment({route}: any) {
  const [rating, setRating] = useState(0);
  const salonsData = route.params.salonsData;
  console.log('salonsData', salonsData);
  const navigation=useNavigation<any>()
  const sharePress = (options: any) => {
    Share.open(options)
      .then(res => {
        console.log('shareresponse', res);
      })
      .catch(err => {
        err && console.log('shareError', err);
      });

    const ratingCompleted = (newRating: string) => {
      console.log('Rating is: ' + newRating);
      setRating(newRating);
    };
  };
  const bookAppointmentPress=()=>{
  
    navigation.navigate("ServiceAppointment")
  }
  return (
    <>
      <ScrollView>
        <View>
          <Image
            source={{uri: salonsData?.images[0]?.imageUrl}}
            style={styles.salonImg}
          />
          <TouchableOpacity style={styles.shareIconView} onPress={sharePress}>
            <Image
              source={LOCAL_IMAGES.shareIcon}
              style={styles.shareIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.salonName}>{salonsData.name}</Text>

          <View style={styles.ratingView}>
            <View style={{}}>
              {/* <Text style={styles.salonName}>{"2 Appointments"}</Text> */}
              <Text>
                {salonsData.address} {','}
              </Text>
              <Text>
                {' '}
                {salonsData.address2} {salonsData.stateName}
              </Text>
            </View>

            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: vh(50),
              }}>
              <AirbnbRating
                count={5}
                reviews={
                  [
                    // 'Terrible',
                    // 'Bad',
                    // 'OK',
                    // 'Good',
                    // 'Very Good',
                    // 'Hmm...',
                    // 'Very Good',
                    // 'Wow',
                    // 'Amazing',
                    // 'Unbelievable',
                    // 'Jesus',
                  ]
                }
                defaultRating={5}
                size={13}
              />
            </View>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            backgroundColor: '#f7f8fa',
            paddingVertical: vh(20),
            paddingHorizontal: vw(22),
            justifyContent: 'space-between',
          }}>
          <TouchableOpacity style={{alignItems: 'center'}}>
            <Image
              style={{height: 30, width: 30, tintColor: 'red'}}
              source={{
                uri: 'https://png.pngtree.com/png-clipart/20230320/original/pngtree-circle-phone-call-icon-in-black-color-png-image_8997757.png',
              }}
            />
            <Text>{'call'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{alignItems: 'center'}}>
            <Image
              style={{height: 30, width: 30, tintColor: 'red'}}
              source={{
                uri: 'https://cdn-icons-png.flaticon.com/128/792/792101.png',
              }}
            />
            <Text>{'Reviews'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{alignItems: 'center'}}>
            <Image
              style={{height: 30, width: 30, tintColor: 'blue', opacity: 0.6}}
              source={{
                uri: 'https://cdn-icons-png.flaticon.com/128/535/535239.png',
              }}
            />
            <Text>{'Direction'}</Text>
          </TouchableOpacity>
        </View>
        {/* <AirbnbRating /> */}
        <View style={styles.serviceContainer}>
          <Text>{'FREE WIFI'}</Text>
          <Text>{'Unavailable'}</Text>

          <View
            style={{
              paddingVertical: vh(10),
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: vh(20),
            }}>
            <View>
              <Text style={styles.departmentText}>{'departments'}</Text>
              <Text style={styles.service}>
                {'Hair, Beauty, Hand & Feet ,Makeup, Spa, Packages'}
              </Text>
            </View>

            <View>
              <Text style={styles.serviceText}>{'services'}</Text>
              <Text style={styles.unisexText}>{'UNISEX'}</Text>
            </View>
          </View>

          <Text style={styles.brandText}>{'brands'}</Text>
          <Text style={styles.brandText}>
            {' Loreal, o3 plus, inara, Argatin, Skinco'}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: vh(20),
            }}>
            <View>
              <Text style={styles.brandText}>{'Working Days'}</Text>
              <Text style={styles.brandText}>{' 7 Days A Week'}</Text>
            </View>
            <View>
              <Text>{'10:00AM-8:00PM'}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <Custombutton title="Book Appointment" buttonpress={bookAppointmentPress} />
    </>
  );
}

const styles = StyleSheet.create({
  salonImg: {
    height: vh(200),
    width: '100%',
  },
  shareIcon: {
    height: vh(28),
    width: vw(28),
    tintColor: 'grey',
  },
  shareIconView: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingRight: vw(20),
    marginTop: vh(20),
  },
  salonName: {
    textAlign: 'center',
    fontSize: vw(14),
    color: COLORS.BLACK,
    fontWeight: '400',
  },
  ratingView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: vw(16),
  },
  departmentText: {
    fontSize: vw(16),
    textTransform: 'uppercase',
  },

  service: {
    width: vw(150),
  },
  serviceContainer: {
    padding: vw(20),
  },
  serviceText: {
    textTransform: 'uppercase',
  },
  unisexText: {
    color: COLORS.BLACK,
    fontWeight: '500',
    fontSize: vw(17),
  },
  brandText: {
    textTransform: 'uppercase',
  },
});
