import { normalize } from '@smartsalon/utils/dimenssion';
import { COLORS } from '@smartsalon/themes/colors';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  forgotTextStyle: {
    textAlign: 'right',
    color: COLORS.RUBY_RED,
    fontSize: normalize(16),
    // fontFamily: FONTS.MEDIUM,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  errorContainerStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    height: normalize(20),
    justifyContent: 'space-between',
    marginHorizontal: normalize(10),
  },
  alertImageStyle: { height: normalize(14), width: normalize(14) },
  errorMessageStyle: {
    marginLeft: normalize(4),
    color: COLORS.RUBY_RED,
    fontSize: normalize(18),
    // fontFamily: FONTS.MEDIUM,
  },
});

export { styles };
