// import { FONTS } from '@courier/themes/fonts';
import { normalize } from '@smartsalon/utils/dimenssion';
import React, { useRef, useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { OTPTextViewProps } from './@types';
import { COLORS } from '@smartsalon/themes/colors';

const getOTPTextChucks = (
  inputCount: number,
  inputCellLength: number,
  text: any,
) => {
  let otpText =
    text.match(new RegExp('.{1,' + inputCellLength + '}', 'g')) || [];

  otpText = otpText.slice(0, inputCount);

  return otpText;
};

const OTPTextView = ({
  defaultValue,
  inputCount,
  tintColor,
  offTintColor,
  keyboardType,
  inputCellLength,
  containerStyle,
  textInputStyle,
  handleTextChange,
  ...props
}: OTPTextViewProps) => {
  const [otpText, setOtpText] = useState(
    getOTPTextChucks(inputCount, inputCellLength, defaultValue),
  );
  const [focusedInput, setfocusedInput] = useState(0);
  const inputs: any = useRef<any>([]);

  const basicValidation = (text: string) => {
    const validText = /^[0-9]+$/;
    return validText.test(text);
  };

  const onTextChange = (text: string, i: number) => {
    if (text && !basicValidation(text)) {
      return;
    }
    otpText[i] = text;
    setOtpText(otpText);

    setOtpText((prevState: any) => {
      let newOtpText: any = [...prevState];
      newOtpText[i] = text;
      return newOtpText;
    });

    handleTextChange(otpText.join(''));

    if (text.length === inputCellLength && i !== inputCount - 1) {
      inputs.current[i + 1].focus();
    }
  };

  const onInputFocus = (i: number) => {
    const prevIndex = i - 1;

    if (prevIndex > -1 && !otpText[prevIndex] && !otpText.join('')) {
      inputs.current[prevIndex].focus();
      return;
    }
    setfocusedInput(i);
  };

  const onKeyPress = (e: { nativeEvent: { key: string } }, i: number) => {
    const val: string = otpText[i] || '';
    if (e.nativeEvent.key === 'Backspace' && i !== 0) {
      if (val?.length === 0) {
        if (otpText[i - 1]?.length === inputCellLength) {
          if (val?.length === 0) {
            if (otpText[i - 1]?.length === inputCellLength) {
              setOtpText((prevState: any) => {
                let newOtpText = [...prevState];
                newOtpText[i - 1] = newOtpText[i - 1]
                  .split('')
                  .splice(0, newOtpText[i - 1].length - 1)
                  .join('');
                return newOtpText;
              });

              handleTextChange(otpText.join(''));

              inputs?.current[i - 1].focus();
            }
          }
        }
      }
    }
  };

  const TextInputs: any = [];

  for (let i = 0; i < inputCount; i += 1) {
    const inputStyle = [
      styles.textInput,
      textInputStyle,
      { borderColor: offTintColor },
    ];

    if (focusedInput === i || otpText[i]) {
      inputStyle.push({ borderColor: tintColor });
    }

    TextInputs.push(
      <TextInput
        ref={(e: any) => {
          inputs.current[i] = e;
        }}
        key={i}
        multiline={false}
        style={inputStyle}
        autoCorrect={false}
        autoFocus={i === 0}
        value={otpText[i] || ''}
        maxLength={inputCellLength}
        keyboardType={keyboardType}
        selection={{ start: 1, end: 1 }}
        onFocus={() => onInputFocus(i)}
        onKeyPress={(e: any) => onKeyPress(e, i)}
        onChangeText={(text: any) => onTextChange(text, i)}
        {...props}
      />,
    );
  }

  return <View style={[styles.container, containerStyle]}>{TextInputs}</View>;
};

export default React.memo(OTPTextView);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    backgroundColor: COLORS.WHITE,
  },
  textInput: {
    textAlign: 'center',
    margin: normalize(5),
    color: COLORS.BLACK,
    width: normalize(50),
    height: normalize(50),
    fontSize: normalize(17),
    borderWidth: normalize(1),
    borderRadius: normalize(12),
    // fontFamily: FONTS.SEMIBOLD,
    backgroundColor: COLORS.WHITE,
  },
});
