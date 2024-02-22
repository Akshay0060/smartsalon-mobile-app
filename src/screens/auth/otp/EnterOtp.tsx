import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import OtpInputView from '@smartsalon/components/otp/OtpInputView';
import OtpController from './OtpController';
import {COLORS} from '@smartsalon/themes/colors';
import TimerComponent from '@smartsalon/components/otp/TimerComponent';
import PrimaryButton from '@smartsalon/components/primaryButton';
import {normalize} from '@smartsalon/utils/dimenssion';

export default function EnterOtp() {
  return (
    <View style={{flex: 1, justifyContent: 'center'}}>
      <OtpController>
        {(otp, onEnterotp, handleVerify, loading, error) => (
          <>
            <OtpInputView
              inputCount={4}
              keyboardType="numeric"
              inputCellLength={1}
              defaultValue={otp}
              handleTextChange={onEnterotp}
              tintColor={COLORS.YELLOW}
              offTintColor={COLORS.MISTY_GREY}
            />
            <TimerComponent timer={60} message={error} data />
            <PrimaryButton
              containerStyle={styles.button}
              title={'Verify'}
              loading={loading}
              onPress={handleVerify}
            />
          </>
        )}
      </OtpController>
      {/* <CommonCarousel/> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {marginTop: '50%', marginHorizontal: 20, flex: 1},
  button: {marginTop: normalize(60)},
});
