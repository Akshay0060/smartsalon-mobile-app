import ErrorText from '../errorText';
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import BackgroundTimer from 'react-native-background-timer';



import { TimerPropsType } from './@types';
// import { normalize, vh } from '@courier/utils/dimensions';
// import { FONTS } from '@courier/themes/fonts';
// import { STRING } from '@courier/utils/string';
import { STRING } from '@smartsalon/utils/string';
import { normalize,vh } from '@smartsalon/utils/dimenssion';
import { COLORS } from '@smartsalon/themes/colors';

function TimerComponent(props: TimerPropsType) {
  const { timer, message, data } = props;
  const [counter, setCounter] = useState(timer);
  const [errorMessage, setErrorMessage] = useState(message);

  useEffect(() => {
    setErrorMessage(message);
  }, [message]);

  useEffect(() => {
    startTimer();
    if (timer <= 0) {
      BackgroundTimer.stopBackgroundTimer();
    }
    return () => {
      BackgroundTimer.stopBackgroundTimer();
    };
  }, [timer]);

  const startTimer = () => {
    BackgroundTimer.runBackgroundTimer(() => {
      setCounter((time: number) => {
        if (time < 1) {
          return time;
        } else {
          return time - 1;
        }
      });
    }, 1000);
  };

  const handleReset = () => {
    setCounter(timer);
    setErrorMessage('');
  };

  return (
    <View style={styles.container}>
      <Text
        disabled={errorMessage?.includes('limit') || counter > 0 ? true : false}
        onPress={handleReset}
        style={[
          styles.resendtext,
          {
            color:
              errorMessage?.includes('limit') || counter > 0
                ? COLORS.MISTY_GREY
                : COLORS.BLACK,
          },
        ]}>
        {STRING.resendOtp}
      </Text>
      {errorMessage?.length > 0 ? (
        <ErrorText
          customStyle={{ marginTop: 0, marginHorizontal: 0 }}
          errorMessage={errorMessage?.length > 0 && errorMessage}
        />
      ) : (
        <Text style={styles.timerStyle}>{`${'00'}:${
          counter > 9 ? counter : `0${counter}`
        }`}</Text>
      )}
    </View>
  );
}

export default TimerComponent;

const styles = StyleSheet.create({
  container: {
    marginTop: vh(12),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: normalize(28),
    alignItems: 'center',
  },
  resendtext: {
    fontSize: normalize(15),
    textDecorationLine: 'underline',
    color: COLORS.BLACK,
    // fontFamily: FONTS.MEDIUM,
  },
  timerStyle: {
    color: COLORS.BLACK,
    lineHeight: normalize(18),
    fontSize: normalize(15),
    // fontFamily: FONTS.MEDIUM,
  },
});
