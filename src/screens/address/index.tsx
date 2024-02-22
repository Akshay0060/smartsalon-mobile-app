import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import CustomTextInput from '@smartsalon/components/customTextInput';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import Custombutton from '@smartsalon/components/button';
import {useNavigation} from '@react-navigation/native';
import {getApiCall, postApiData} from '@smartsalon/utils/services';

export default function Address() {
  const [address, setAddress] = useState({
    name: '',
    phoneNumber: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    pincode: '',
  });
  console.log('address', address);

  //  ? "user/getUserAddress"

  const navigation = useNavigation<any>();
  const areAllFieldsFilled = () => {
    for (const key in address) {
      if (!address[key]) {
        return false; // Return false if any field is empty
      }
    }
    return true; // Return true if all fields are filled
  };
  const buttonpress = () => {
    if (areAllFieldsFilled()) {
      // All fields are filled, proceed with submission
      postApiData(
        'user/addAddressToUser',
        address,
        resp => {
          console.log('saved address', resp);
          navigation.navigate('ReviewOrderDetails');
        },
        error => {},
      );
      console.log('All fields are filled.');
      // Perform submission logic here
    } else {
      // Not all fields are filled, display an error message or handle appropriately
      console.log('Please fill in all fields.');
      // Optionally, display an error message to the user
    }
  };
  // const onchange=(text:string)=>{
  // //  setAddress({
  // //   ...address,name:text
  // //  })

  //  const    onName=(text:string)=>{
  //   setDetails({...details,email:text})

  // }
  // }
  const onchangeName = (text: string) => {
    console.log('image', text);
    setAddress({...address, name: text});
  };
  const onchangeNumber = (text: string) => {
    setAddress({...address, phoneNumber: text});
  };
  const onchangeEnterAddress = (text: string) => {
    setAddress({...address, address1: text});
  };
  const onchangeEnterAddress2 = (text: string) => {
    setAddress({...address, address2: text});
  };
  const onchangeCity = (text: string) => {
    setAddress({...address, city: text});
  };
  const onchangeState = (text: string) => {
    setAddress({...address, state: text});
  };
  const onchangePincode = (text: string) => {
    setAddress({...address, pincode: text});
  };
  return (
    <View style={{marginHorizontal: vw(20), marginTop: vh(30)}}>
      <CustomTextInput
        value={address.name}
        placeHolderText={'Full Name'}
        onChange={onchangeName}
      />
      <CustomTextInput
        value={address.phoneNumber}
        placeHolderText={'Phone Number'}
        onChange={onchangeNumber}
      />
      <CustomTextInput
        value={address.address1}
        placeHolderText={'Enter Address'}
        onChange={onchangeEnterAddress}
      />
      <CustomTextInput
        value={address.address2}
        placeHolderText={'Enter Address2'}
        onChange={onchangeEnterAddress2}
      />
      <CustomTextInput
        value={address.city}
        placeHolderText={'Enter City'}
        onChange={onchangeCity}
      />
      <CustomTextInput
        value={address.state}
        placeHolderText={'Enter State'}
        onChange={onchangeState}
      />
      <CustomTextInput
        value={address.pincode}
        placeHolderText={'Enter Pincode '}
        onChange={onchangePincode}
      />
      <Custombutton title={'Review Order Detail'} buttonpress={buttonpress} />
    </View>
  );
}

const styles = StyleSheet.create({});
