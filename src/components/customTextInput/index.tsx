import { View, TextInput, ActivityIndicator } from 'react-native';
import React from 'react';
import { styles } from './styles';
// import IconButton from '../buttons/iconButton';
// import { removeEmojis } from '@courier/utils/commonFunction';
// import { COLORS } from '@courier/themes/colors';
import { removeEmojis } from '@smartsalon/utils/commonFunction';
import { COLORS } from '@smartsalon/themes/colors';
import { TextInputProps } from './@types';

const CustomInput = React.forwardRef((props: TextInputProps, ref: any) => {
  const {
    value,
    secure,
    loader,
    onFocus,
    isError,
    onChange,
    multiline,
    maxLength,
    hideCaret,
    isEditable,
    keyboardType,
    returnKeyType,
    placeHolderText,
    rightIconSource,
    customTextInputStyle,
    containerCustomStyle,
    handleOnSubmitEditing,
    rightIconPress = () => {},
    onBlur,
    autoCapitalize,
  } = props;

  return (
      <View
        style={[
          styles.textInputContainer,
          { borderColor: isError ? COLORS.RUBY_RED : COLORS.MISTY_GREY },
          containerCustomStyle,
        ]}>
        <TextInput
          autoCorrect={false}
          style={[styles.textInputStyle, customTextInputStyle]}
          secureTextEntry={secure}
          placeholder={placeHolderText}
          placeholderTextColor={COLORS.PLACEHOLTEXTDEFAULT}
          value={!multiline ? removeEmojis(value) : value}
          ref={ref}
          onChangeText={onChange}
          onSubmitEditing={handleOnSubmitEditing}
          maxLength={maxLength}
          keyboardType={keyboardType}
          editable={isEditable}
          returnKeyType={returnKeyType}
          multiline={multiline}
          caretHidden={hideCaret}
          onFocus={onFocus}
          onBlur={onBlur}
          autoCapitalize={autoCapitalize ? 'words' : 'none'}
        />
        {/* {rightIconSource && !loader ? (
          <IconButton
            disabled={false}
            onPress={rightIconPress}
            imageSource={rightIconSource}
          />
        ) : (
          loader && <ActivityIndicator />
        )} */}
      </View>
  );
});

export default React.memo(CustomInput);