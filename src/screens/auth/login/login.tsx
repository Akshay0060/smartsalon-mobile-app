import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import ButtonText from '@smartsalon/components/button';
import CustomTextInput from '@smartsalon/components/customTextInput';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import LoginController from './LoginController';
import PrimaryButton from '@smartsalon/components/primaryButton';
import { COLORS } from '@smartsalon/themes/colors';
import { vh, vw } from '@smartsalon/utils/dimenssion';

export default function Login() {
  return (
    // <BackGroundWrapper backgroundImageSource={Images.backgroungImage}>
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{}}
      style={styles.container}>
      {/* <Text>love begins with you</Text> */}
      {/* <Image
      style={{height:"30%",width:"100%"}}
      resizeMode='contain'
        source={{
          uri: 'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1707712551/smart_salon_Logo_black-01_1_3x_ewjpv7.png',
        }}
      /> */}
      <LoginController>
        {(
          details,
          onEnterEmail,
          handleSubmit,
          // onEnterPassword,
          // handleSubmit,
          // onEyePress,
          // onForgotPasswordPress,
        ) => (
          <>
            <CustomTextInput
              value={details.email}
              placeHolderText={'Enter Email '}
              onChange={onEnterEmail}
              customTextInputStyle={styles.inputStyle}
            />
            {/* <CustomTextInput
              secure={!details.showPassword}
              value={details.password}
              placeHolderText={'Enter Password'}
              onChange={onEnterPassword}
              rightIconSource={
                details.showPassword ? Icons.openEye : Icons.closeEye
              }
              rightIconPress={onEyePress}
            /> */}
            {/* <ErrorText
              rightText={'Forgot Password'}
              onRightTextPress={onForgotPasswordPress}
            /> */}
            <PrimaryButton
              title={'Login'}
              loading={false}
              onPress={handleSubmit}
            />
            <View style={{flexDirection:'row'}}>

            <Text style={styles.privacy}>{"By continuing, you agree to our "}
          
            </Text>
            <TouchableOpacity>
              <Text style={styles.privacystyle}>{"privacy policy"}</Text>
            </TouchableOpacity>
            </View>

          </>
        )}
      </LoginController>
    </KeyboardAwareScrollView>
    // </BackGroundWrapper>
  );
}

const styles = StyleSheet.create({
  
  container: {marginTop: '78%', marginHorizontal: 20,},
  inputStyle:{
    
  },
  privacy:{
    fontWeight:"400",
    color:COLORS.BLACK,
    fontSize:vw(15),
    marginLeft:vw(42)
  },
  privacystyle:{
    fontWeight:"400",
    color:COLORS.BLACK,
    fontSize:vw(15),
  }
});
