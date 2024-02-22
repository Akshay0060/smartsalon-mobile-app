import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {postApiData, setAuthorizationToken} from '@smartsalon/utils/services';
import {authActions, userAuthDetails} from '@smartsalon/redux/actions';
import {useDispatch} from 'react-redux';

export default function LoginController({children}: LoginControllerProps) {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [details, setDetails] = useState({
    phoneNo: '',
    // password: '',
    // showPassword: false,
  });
  console.log('email', details.phoneNo);
  const onEnterEmail = (text: string) => {
    setDetails({...details, phoneNo: text});
  };
  const handleSubmit = () => {
    console.log('handlddbb');
    // navigation.navigate('EnterOtp');

    const data = {
      phoneNumber: details.phoneNo,
    };
    // authActions(data)
    if (details.phoneNo) {
      // navigation.navigate('EnterOtp');

      postApiData(
        '/user/sendOtpForApp',
        data,
        (res: any) => {
          if (res) {
            console.log("token user",res)
            navigation.navigate('EnterOtp');
            // setAuthorizationToken()
            dispatch(userAuthDetails(data));
          }
        },
        (error: any) => {
          console.log('otpverification', error);
        },
      );
    }
  };
  return children(details, onEnterEmail, handleSubmit);
}

const styles = StyleSheet.create({});
