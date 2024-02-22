import React from 'react';
import { styles } from './styles';

import {
  Image,
  ImageSourcePropType,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { Icons } from '@courier/assets';

interface Props {
  rightText?: string;
  rightTextStyle?: TextStyle;
  errorMessage?: any;
  customStyle?: ViewStyle;
  onRightTextPress?: () => void;
}

const ErrorText = (props: Props) => {
  const {
    rightTextStyle,
    errorMessage,
    rightText,
    customStyle,
    onRightTextPress,
  } = props;

  return (
    <>
      <View style={[styles.errorContainerStyle, customStyle]}>
        <View style={styles.errorContainer}>
          {errorMessage && (
            <>
              {/* <Image style={styles.alertImageStyle} source={Icons.caution} /> */}
              <Text style={styles.errorMessageStyle}>{errorMessage}</Text>
            </>
          )}
        </View>

        <Text
          onPress={onRightTextPress}
          style={[styles.forgotTextStyle, rightTextStyle]}>
          {rightText}
        </Text>
      </View>
    </>
  );
};

export default React.memo(ErrorText);
