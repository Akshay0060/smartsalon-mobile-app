import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { COLORS } from '@smartsalon/themes/colors';
import { normalize } from '@smartsalon/utils/dimenssion';
type CustomButtonPropsType = {
    rest?: any;
    title: string;
    leftIcon?: any;
    disabled?: any;
    iconStyle?: any;
    rightIcon?: any;
    loading: boolean;
    onPress: any;
    titleStyle?: TextStyle;
    containerStyle?: ViewStyle;
  };

const PrimaryButton=(props:CustomButtonPropsType)=>{
    const {
        title = 'Submit',
        onPress,
        loading,
        leftIcon,
        disabled,
        iconStyle,
        rightIcon,
        titleStyle,
        containerStyle,
        ...rest
      } = props;
    
    return(
        <TouchableOpacity
        {...rest}
        onPress={onPress}
        activeOpacity={0.8}
        disabled={disabled || loading}
        style={[
          styles.contentContainer,
          containerStyle,
          disabled ? [styles.disableButtonStyle, containerStyle] : null,
        ]}>
        {leftIcon && <Image source={leftIcon} style={iconStyle} />}
        {loading ? (
          <ActivityIndicator color={COLORS.WHITE} size={'small'} />
        ) : (
          <Text style={[styles.title, titleStyle]}>{title}</Text>
        )}
        {rightIcon && <Image source={rightIcon} style={iconStyle} />}
      </TouchableOpacity>
    )
}
export default PrimaryButton;

const styles = StyleSheet.create({
    contentContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      height: normalize(56),
      justifyContent: 'center',
      borderRadius: normalize(14),
      marginTop: normalize(26),
      backgroundColor: COLORS.PRIMARYRED,
    },
    disableButtonStyle: {
      backgroundColor: COLORS.MISTY_GREY,
      marginTop: normalize(26),
    },
    title: {
      fontSize: normalize(18),
      color: COLORS.WHITE,
    //   fontFamily: FONTS.MEDIUM,
    },
  });
  